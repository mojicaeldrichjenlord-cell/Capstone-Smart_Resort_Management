"use strict";
// QA-149C — bounded, process-local public authentication abuse protection.
// Do not trust client-supplied forwarding headers. A reverse proxy may share
// the peer bucket; account budgets remain separate. See deployment notes.
const {createHash}=require("node:crypto");
const MINUTE=60000;
const policies=Object.freeze({
 register:{send:"register",lock:"register"},
 resendRegistrationOtp:{send:"register",lock:"register"},
 verifyRegistrationOtp:{attempt:"register",lock:"register"},
 requestPasswordResetOtp:{send:"reset",lock:"reset"},
 resetPasswordWithOtp:{attempt:"reset",lock:"reset"},
 login:{attempt:"login"},
});
function createAuthGuard({now=Date.now,maxBuckets=30000}={}){
 const buckets=new Map(),active=new Set();
 let nextSweep=0;
 function sweep(time){
  if(time<nextSweep&&buckets.size<maxBuckets)return;
  for(const [key,b] of buckets)if(b.until<=time)buckets.delete(key);
  nextSweep=time+MINUTE;
 }
 function digest(value){return createHash("sha256").update(value).digest("hex");}
 function reserve(specs,time){
  sweep(time);
  let retry=0,missing=0;
  for(const spec of specs){
   let bucket=buckets.get(spec.key);
   if(bucket&&bucket.until<=time){buckets.delete(spec.key);bucket=null;}
   if(!bucket)missing++;
   else if(bucket.count>=spec.max)retry=Math.max(retry,bucket.until-time);
  }
  if(retry>0)return {retry};
  // Fail closed at the memory cap rather than evicting a live security budget.
  if(buckets.size+missing>maxBuckets)return {retry:MINUTE};
  const reservations=specs.map(spec=>{
   let b=buckets.get(spec.key);
   if(!b){b={count:0,until:time+spec.ms};buckets.set(spec.key,b);}
   b.count++;
   return {key:spec.key,b};
  });
  return {reservations};
 }
 function limited(res,ms,message){
  const seconds=Math.max(1,Math.ceil(ms/1000));
  res.set("Retry-After",String(seconds));
  return res.status(429).json({success:false,message:message+" Please try again in "+seconds+" second"+(seconds===1?"":"s")+".",retryAfterSeconds:seconds});
 }
 function protect(name,handler){
  const policy=policies[name];if(!policy)throw new Error("Unknown auth policy");
  return async function guardedAuth(req,res,next){
   const time=now();
   const peer=digest(String(req.socket?.remoteAddress||"unknown"));
   const broad=reserve([{key:"peer:"+peer,max:300,ms:MINUTE}],time);
   if(broad.retry)return limited(res,broad.retry,"Too many authentication requests.");
   // Normalize the same way as the controller; refuse non-string email
   // values before a malformed request can reach the email-keyed budget.
   const input=req.body?.email;
   if(typeof input!=="string"||!input.trim()||input.trim().length>254){
    return res.status(400).json({success:false,message:"A valid email is required."});
   }
   const email=digest(input.trim().toLowerCase());
   const lock=policy.lock?policy.lock+":"+email:null;
   if(lock&&active.has(lock))return limited(res,1000,"An authentication request is already processing.");
   const specs=[];
   if(policy.send){
    specs.push({key:"cooldown:"+policy.send+":"+email,max:1,ms:MINUTE});
    specs.push({key:"send:"+policy.send+":"+email,max:5,ms:15*MINUTE});
   }
   if(policy.attempt){
    const login=policy.attempt==="login";
    specs.push({key:"attempt:"+policy.attempt+":"+email,max:login?10:5,ms:login?15*MINUTE:10*MINUTE});
   }
   const admission=reserve(specs,time);
   if(admission.retry)return limited(res,admission.retry,policy.send?"Too many OTP requests.":"Too many authentication attempts.");
   if(lock)active.add(lock);
   try{
    await handler(req,res,next);
    // Refund only this successful attempt (not the entire failure budget).
    // OTP resend never resets a verification budget. Send attempts keep the
    // cooldown even on provider failure to avoid uncontrolled retries.
    if(policy.attempt&&res.statusCode>=200&&res.statusCode<300){
     for(const {key,b} of admission.reservations){
      if(buckets.get(key)===b)b.count=Math.max(0,b.count-1);
     }
    }
   }catch(error){next(error);}
   finally{if(lock)active.delete(lock);}
  };
 }
 return {protect};
}
const {protect}=createAuthGuard();
module.exports={createAuthGuard,protect};
