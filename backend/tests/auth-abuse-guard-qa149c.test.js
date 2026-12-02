"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {createAuthGuard}=require("../middleware/authAbuseGuard");
function harness(maxBuckets){
 let clock=1000000,calls=0;
 const g=createAuthGuard({now:()=>clock,maxBuckets});
 const next=e=>{throw e;};
 function request(email,headers={}){return {body:{email},socket:{remoteAddress:"127.0.0.1"},headers};}
 function response(){return {statusCode:200,headers:{},set(k,v){this.headers[k]=v;},status(n){this.statusCode=n;return this;},json(data){this.data=data;return this;}};}
 async function call(name,email,status=400,headers={}){
  const res=response();
  await g.protect(name,async(_,r)=>{calls++;r.status(status).json({success:status===200});})(request(email,headers),res,next);
  return res;
 }
 return {g,call,request,response,next,advance:ms=>clock+=ms,get calls(){return calls;}};
}
test("QA-149C registration and resend share server cooldown; reset is separately limited",async()=>{
 const h=harness();
 assert.equal((await h.call("register"," A@example.invalid ",201)).statusCode,201);
 const blocked=await h.call("resendRegistrationOtp","a@example.invalid",200,{"x-forwarded-for":"8.8.8.8"});
 assert.equal(blocked.statusCode,429);assert.equal(blocked.headers["Retry-After"],"60");assert.equal(blocked.data.retryAfterSeconds,60);
 assert.equal((await h.call("requestPasswordResetOtp","a@example.invalid",200)).statusCode,200);
 assert.equal((await h.call("register","b@example.invalid",201)).statusCode,201);
 h.advance(60000);
 assert.equal((await h.call("resendRegistrationOtp","a@example.invalid",200)).statusCode,200);
 for(let i=0;i<3;i++){h.advance(60000);assert.equal((await h.call("resendRegistrationOtp","a@example.invalid",200)).statusCode,200);}
 h.advance(60000);assert.equal((await h.call("resendRegistrationOtp","a@example.invalid",200)).statusCode,429);
 h.advance(15*60000);assert.equal((await h.call("resendRegistrationOtp","a@example.invalid",200)).statusCode,200);
});
test("QA-149C OTP five failed attempts per 10 minutes; resending cannot clear budget",async()=>{
 const h=harness();
 for(let i=0;i<5;i++)assert.equal((await h.call("verifyRegistrationOtp","a@example.invalid")).statusCode,400);
 assert.equal((await h.call("resendRegistrationOtp","a@example.invalid",200)).statusCode,200);
 assert.equal((await h.call("verifyRegistrationOtp","A@example.invalid",200)).statusCode,429);
 assert.equal((await h.call("resetPasswordWithOtp","a@example.invalid",200)).statusCode,200);
 h.advance(10*60000);
 assert.equal((await h.call("verifyRegistrationOtp","a@example.invalid",200)).statusCode,200);
 for(let i=0;i<5;i++)assert.equal((await h.call("resetPasswordWithOtp","b@example.invalid")).statusCode,400);
 assert.equal((await h.call("resetPasswordWithOtp","b@example.invalid",200)).statusCode,429);
});
test("QA-149C login ten attempts, success refunds only its own slot, normalization and time expiry",async()=>{
 const h=harness();
 for(let i=0;i<9;i++)assert.equal((await h.call("login","a@example.invalid",401)).statusCode,401);
 assert.equal((await h.call("login"," A@example.invalid ",200)).statusCode,200);
 assert.equal((await h.call("login","a@example.invalid",401)).statusCode,401);
 assert.equal((await h.call("login","a@example.invalid",200,{"x-forwarded-for":"1.2.3.4"})).statusCode,429);
 assert.equal((await h.call("login","b@example.invalid",200)).statusCode,200);
 h.advance(15*60000);assert.equal((await h.call("login","a@example.invalid",200)).statusCode,200);
});
test("QA-149C concurrent send and verify are serialized per account; provider failure retains cooldown",async()=>{
 const h=harness();let finish;
 const first=h.g.protect("register",async(_,r)=>{await new Promise(resolve=>{finish=resolve;});r.status(500).json({success:false});})(h.request("a@example.invalid"),h.response(),h.next);
 assert.equal((await h.call("verifyRegistrationOtp","a@example.invalid",200)).statusCode,429);
 assert.equal((await h.call("register","b@example.invalid",201)).statusCode,201);
 finish();await first;
 assert.equal((await h.call("resendRegistrationOtp","a@example.invalid",200)).statusCode,429);
 h.advance(60000);assert.equal((await h.call("resendRegistrationOtp","a@example.invalid",200)).statusCode,200);
});
test("QA-149C peer rate cap ignores spoofed forwarded IP; bounded cache fails closed and recovers",async()=>{
 const h=harness();for(let i=0;i<300;i++)assert.equal((await h.call("login","a@example.invalid",200,{"x-forwarded-for":String(i)})).statusCode,200);
 assert.equal((await h.call("login","b@example.invalid",200)).statusCode,429);
 const small=harness(3);assert.equal((await small.call("register","a@example.invalid",201)).statusCode,201);
 assert.equal((await small.call("register","b@example.invalid",201)).statusCode,429);
 small.advance(15*60000);assert.equal((await small.call("register","b@example.invalid",201)).statusCode,201);
});
const source=fs.readFileSync(path.join(__dirname,"../controllers/auth/authController.js"),"utf8");
test("QA-149C OTP generation is cryptographic and six-digit",()=>{
 const part=source.slice(source.indexOf("function generateOtp()"),source.indexOf("// SECTION 3: Brevo"));
 assert.doesNotMatch(part,/Math\.random/);
 const generated=vm.runInNewContext(part+";Array.from({length:100},generateOtp)",{randomInt:require("node:crypto").randomInt});
 assert.ok(generated.every(x=>/^[1-9]\d{5}$/.test(x)));
});
test("QA-149C public authentication routes all use guard; profile routes preserve signed access",()=>{
 const routes=fs.readFileSync(path.join(__dirname,"../routes/authRoutes.js"),"utf8");
 assert.equal((routes.match(/router\.post\([^,]+, protect\(/g)||[]).length,6);
 assert.equal((routes.match(/requireOwnProfileAuth,/g)||[]).length,3);
});
test("QA-149C password reset consumes matching OTP atomically, denies disabled/replayed/changed OTP",async()=>{
 const start=source.indexOf("exports.resetPasswordWithOtp = async"),end=source.indexOf("// SECTION 10:",start);
 assert.ok(start>=0&&end>start);
 for(const scenario of ["valid","changed","disabled","expired","malformed"]){
  const user={id:1,reset_otp_hash:"hash",reset_otp_expires:new Date(Date.now()+600000),account_status:scenario==="disabled"?"disabled":"active"};
  if(scenario==="expired")user.reset_otp_expires=new Date(0);
  let writes=0;
  const ctx={exports:{},normalizeEmail:v=>v,isValidNewPasswordLength:()=>true,bcrypt:{compare:async()=>true,hash:async()=>"newhash"},console:{error(){}},db:{promise:()=>({query:async(sql,params)=>{
   if(/SELECT/i.test(sql))return [[{...user}]];
   assert.match(sql,/AND reset_otp_hash = \?/);
   assert.deepEqual(Array.from(params),["newhash",1,"hash"]);
   if(scenario==="changed"||user.reset_otp_hash!==params[2])return [{affectedRows:0}];
   writes++;user.reset_otp_hash=null;return [{affectedRows:1}];
  }})}};
  vm.runInNewContext(source.slice(start,end),ctx);
  const invoke=async()=>{const res={status(n){this.code=n;return this},json(d){this.data=d;return this}};await ctx.exports.resetPasswordWithOtp({body:{email:"a@example.invalid",otp:scenario==="malformed"?"abc":"123456",newPassword:"GoodPass1!"}},res);return res.code;};
  assert.equal(await invoke(),{valid:200,changed:409,disabled:403,expired:400,malformed:400}[scenario]);
  assert.equal(writes,scenario==="valid"?1:0);
  if(scenario==="valid"){assert.equal(await invoke(),400);assert.equal(writes,1);}
 }
});
