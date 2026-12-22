"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {randomUUID}=require("node:crypto"),fs=require("node:fs"),path=require("node:path");
const {createConversationService,assertCustomer,assertStaff,integer,messageText,requestId}=require("../services/aiConversationService");
const {createConversationHandlers}=require("../controllers/ai/aiConversationController");
const customer={id:1,role:"customer"},other={id:2,role:"customer"},fd={id:3,role:"frontdesk"},fd2={id:4,role:"frontdesk"},mgr={id:5,role:"manager"},admin={id:6,role:"admin"};
// SQL-shaped test adapter: models rows, write semantics, cursor order and pending
// leases. It is not a substitute for testing actual MySQL locks/migration.
function model(){
  const threads=[],messages=[];let clock=0;
  const now=()=>new Date(Date.UTC(2026,11,22,0,0,clock++)).toISOString();
  const find=id=>threads.find(t=>t.id==id);
  const query=async(sql,params=[])=>{
    let r;const [a,b,c,d,e,f,g]=params;
    if(sql.startsWith("SELECT id FROM users"))r=[{id:a}];
    else if(sql.startsWith("INSERT INTO ai_conversations")){const t={id:threads.length+1,customer_id:a,mode:"ai",assigned_staff_id:null,ai_epoch:1,pending_message_id:null,pending_active:0,start_request_id:b,created_iso:now(),updated_iso:now(),customer_name:"Customer "+a};threads.push(t);r={insertId:t.id};}
    else if(sql.startsWith("INSERT INTO ai_conversation_messages")){const m={id:messages.length+1,conversation_id:a,sender_type:b,sender_user_id:c,body:d,ai_epoch:e,client_request_id:f,reply_to_id:g,created_iso:now()};messages.push(m);r={insertId:m.id};}
    else if(sql.startsWith("UPDATE ai_conversations SET mode='closed'")){Object.assign(find(a),{mode:"closed",assigned_staff_id:null,pending_message_id:null,pending_active:0,updated_iso:now()});r={};}
    else if(sql.startsWith("UPDATE ai_conversations SET mode=?")){Object.assign(find(d),{mode:a,assigned_staff_id:b,ai_epoch:c,pending_message_id:null,pending_active:0,updated_iso:now()});r={};}
    else if(sql.startsWith("UPDATE ai_conversations SET pending_message_id=?")){Object.assign(find(b),{pending_message_id:a,pending_active:1});r={};}
    else if(sql.startsWith("UPDATE ai_conversations SET pending_message_id=NULL")){Object.assign(find(a),{pending_message_id:null,pending_active:0});r={};}
    else if(sql.startsWith("UPDATE ai_conversations SET updated_at")){Object.assign(find(a),{updated_iso:now()});r={};}
    else if(sql.includes("FROM ai_conversations c")){
      r=[...threads];
      if(sql.includes("WHERE c.id=?"))r=r.filter(t=>t.id==a);
      else if(sql.includes("c.customer_id=?")){
        r=r.filter(t=>t.customer_id==a);
        if(sql.includes("c.start_request_id=?"))r=r.filter(t=>t.start_request_id===b);
        if(sql.includes("c.mode<>'closed'"))r=r.filter(t=>t.mode!=="closed");
        if(sql.includes("c.id<?"))r=r.filter(t=>t.id<b);
      }else if(sql.includes("WHERE 1=1")){
        if(sql.includes("c.mode=?"))r=r.filter(t=>t.mode===a);
        if(sql.includes("c.id<?"))r=r.filter(t=>t.id<(sql.includes("c.mode=?")?b:a));
      }
      r.sort((x,y)=>y.id-x.id);
    }else if(sql.includes("FROM ai_conversation_messages")){
      r=messages.filter(m=>m.conversation_id==a);
      if(sql.includes("client_request_id=?"))r=r.filter(m=>m.client_request_id===b);
      if(sql.includes("ai_epoch=?"))r=r.filter(m=>m.ai_epoch===b&&m.id<c&&["customer","ai"].includes(m.sender_type));
      else if(sql.includes("id>?"))r=r.filter(m=>m.id>b);
      else if(sql.includes("id<?"))r=r.filter(m=>m.id<b);
      r.sort((x,y)=>sql.includes("ORDER BY id ASC")?x.id-y.id:y.id-x.id);
    }else throw Error("Unexpected SQL: "+sql);
    if(Array.isArray(r)){const limit=Number(sql.match(/LIMIT (\d+)/)?.[1]);if(limit)r=r.slice(0,limit);r=r.map(x=>({...x}));}
    return [r];
  };
  const pool={query,getConnection:async()=>({query,beginTransaction:async()=>{},commit:async()=>{},rollback:async()=>{},release:()=>{}})};
  return {s:createConversationService(pool),threads,messages};
}
const start=s=>s.start(customer,false,randomUUID());
const send=(s,id,text,nonce=randomUUID())=>s.beginTurn(customer,id,nonce,text);
function response(){return {statusCode:200,body:null,set(){return this;},status(n){this.statusCode=n;return this;},json(b){this.body=b;return b;}};}
const rejects=(promise,code)=>assert.rejects(promise,e=>e.code===code);
test("REV02 signed roles use strict numeric actors and validated input",()=>{
  assert.throws(()=>assertCustomer(fd));assert.throws(()=>assertCustomer({role:"customer",id:"1"}));assert.throws(()=>assertStaff(customer));assert.throws(()=>assertStaff(mgr,true));assert.throws(()=>assertStaff(admin,true));assert.throws(()=>assertStaff({role:"housekeeping",id:7}));assert.throws(()=>integer("01"));assert.throws(()=>messageText(" "));assert.throws(()=>messageText("x".repeat(2001)));assert.throws(()=>requestId("bad"));assert.equal(messageText(" hi "),"hi");
});
test("REV02 customer scope, private history and role-filtered staff list",async()=>{
  const {s}=model(),t=await start(s),otherThread=await s.start(other,false,randomUUID());
  assert.deepEqual((await s.listCustomer(customer)).threads.map(x=>x.id),[t.id]);
  await rejects(s.messages(other,t.id),"CONVERSATION_NOT_FOUND");await rejects(s.beginTurn(other,t.id,randomUUID(),"bad"),"CONVERSATION_NOT_FOUND");
  assert.equal((await s.listStaff(mgr,"all")).threads.length,2);assert.equal((await s.messages(admin,otherThread.id)).thread.customer_name,"Customer 2");await rejects(s.listStaff(customer,"all"),"ROLE_REQUIRED");
});
test("REV02 AI conversation saves labeled turns, rejects duplicate and concurrent generation",async()=>{
  const {s}=model(),t=await start(s),nonce=randomUUID(),turn=await send(s,t.id,"Room rates?",nonce);
  assert.equal(turn.kind,"ai");assert.equal((await send(s,t.id,"Room rates?",nonce)).kind,"duplicate");
  await rejects(send(s,t.id,"modified",nonce),"REQUEST_CONFLICT");
  await rejects(send(s,t.id,"second"),"AI_TURN_PENDING");
  assert.equal((await s.finishTurn(customer,t.id,turn.message_id,"Here are our rates.")).accepted,true);
  const ms=(await s.messages(customer,t.id)).messages;
  assert.deepEqual(ms.map(m=>m.sender_label),["Customer","AI Assistant"]);assert.ok(!("sender_user_id" in ms[0]));
  assert.equal((await s.finishTurn(customer,t.id,turn.message_id,"duplicate")).accepted,false);
  const follow=await send(s,t.id,"Which is cheapest?");
  assert.deepEqual(follow.recent_turns,[{role:"user",text:"Room rates?"},{role:"assistant",text:"Here are our rates."}]);
});
test("REV02 takeover invalidates in-flight AI and human messages bypass AI",async()=>{
  const {s}=model(),t=await start(s),turn=await send(s,t.id,"Hello");
  await s.changeMode(customer,t.id,"request_staff");assert.equal((await s.listStaff(fd,"waiting_staff")).threads.length,1);
  await s.changeMode(fd,t.id,"takeover");assert.equal((await s.finishTurn(customer,t.id,turn.message_id,"Late AI")).accepted,false);
  assert.equal((await send(s,t.id,"Please help")).kind,"staff");
  await s.staffReply(fd,t.id,randomUUID(),"Staff answer");
  assert.deepEqual((await s.messages(customer,t.id)).messages.map(m=>m.sender_label),["Customer","System","System","Customer","Staff"]);
  assert.equal((await s.messages(fd,t.id)).messages.at(-1).sender_user_id,fd.id);
});
test("REV02 only assigned Front Desk can reply; explicit transfer moves authority",async()=>{
  const {s}=model(),t=await start(s);
  await rejects(s.staffReply(fd,t.id,randomUUID(),"premature"),"STAFF_ASSIGNED");await rejects(s.changeMode(mgr,t.id,"takeover"),"ROLE_REQUIRED");
  await s.changeMode(fd,t.id,"takeover");await rejects(s.changeMode(fd2,t.id,"takeover"),"STAFF_ASSIGNED");
  await rejects(s.staffReply(fd2,t.id,randomUUID(),"not assigned"),"STAFF_ASSIGNED");await rejects(s.staffReply(admin,t.id,randomUUID(),"not responder"),"ROLE_REQUIRED");
  await s.changeMode(fd2,t.id,"transfer");await rejects(s.staffReply(fd,t.id,randomUUID(),"after transfer"),"STAFF_ASSIGNED");
  const n=randomUUID(),r=await s.staffReply(fd2,t.id,n,"Confirmed");
  assert.equal((await s.staffReply(fd2,t.id,n,"Confirmed")).message_id,r.message_id);assert.equal((await s.staffReply(fd2,t.id,n,"Confirmed")).duplicate,true);
  await rejects(s.staffReply(fd2,t.id,n,"different"),"REQUEST_CONFLICT");
});
test("REV02 AI resumes in fresh epoch, prior staff content and stale turns excluded",async()=>{
  const {s}=model(),t=await start(s),late=await send(s,t.id,"Old question");
  await s.changeMode(fd,t.id,"takeover");await send(s,t.id,"Private staff question");await s.staffReply(fd,t.id,randomUUID(),"Human-only answer");
  await s.changeMode(fd,t.id,"release");assert.equal((await s.messages(customer,t.id)).thread.mode,"waiting_staff");
  const resumed=await s.changeMode(customer,t.id,"resume_ai");assert.equal(resumed.ai_epoch,2);
  assert.equal((await s.finishTurn(customer,t.id,late.message_id,"Old reply")).accepted,false);
  assert.deepEqual((await send(s,t.id,"New AI question")).recent_turns,[]);
});
test("REV02 new chat archives previous and repeated start request is idempotent",async()=>{
  const {s}=model(),t=await start(s),r=await send(s,t.id,"question");
  const nonce=randomUUID(),fresh=await s.start(customer,true,nonce);
  assert.equal((await s.start(customer,true,nonce)).id,fresh.id);assert.equal((await start(s)).id,fresh.id);
  assert.equal((await s.messages(customer,t.id)).thread.mode,"closed");
  await rejects(send(s,t.id,"after closed"),"CONVERSATION_CLOSED");assert.equal((await s.finishTurn(customer,t.id,r.message_id,"late")).accepted,false);
});
test("REV02 message pagination preserves chronological ordering",async()=>{
  const {s}=model(),t=await start(s);await s.changeMode(fd,t.id,"takeover");
  for(let i=0;i<110;i++)await send(s,t.id,"msg "+i);
  const latest=await s.messages(customer,t.id);assert.equal(latest.messages.length,100);assert.ok(latest.has_more);
  const old=await s.messages(customer,t.id,{before:latest.messages[0].id});assert.equal(old.messages.length,11);assert.ok(!old.has_more);
  const after=await s.messages(customer,t.id,{after:latest.messages.at(-2).id});assert.equal(after.messages.length,1);
  await rejects(s.messages(customer,t.id,{before:2,after:1}),"INVALID_CURSOR");
});
test("REV02 controller routes staff mode without calling AI or AI rate guard",async()=>{
  const {s}=model(),t=await start(s);await s.changeMode(customer,t.id,"request_staff");
  let calls=0;const h=createConversationHandlers(s,()=>{calls++;},()=>{calls++;});
  const res=response();await h.send({customerUser:customer,params:{id:t.id},body:{message:"Help please",client_request_id:randomUUID()}},res);
  assert.equal(res.body.mode,"conversation_staff");assert.equal(calls,0);
});
test("REV02 controller discards generated answer after staff takes over",async()=>{
  const {s}=model(),t=await start(s);let done,entered;
  const ready=new Promise(r=>entered=r),pending=new Promise(r=>done=r);
  const h=createConversationHandlers(s,async(req,res)=>{entered(req);await pending;return res.json({success:true,reply:"AI answer"});},(_req,_res,next)=>next());
  const res=response(),request=h.send({customerUser:customer,params:{id:t.id},body:{message:"question",client_request_id:randomUUID(),conversation_epoch:1}},res);
  await ready;await s.changeMode(fd,t.id,"takeover");done();await request;
  assert.equal(res.body.mode,"conversation_changed");assert.ok(!("reply" in res.body));assert.ok(!(await s.messages(customer,t.id)).messages.some(m=>m.sender_type==="ai"));
});
test("REV02 controller uses stored epoch history and returns rich AI metadata unchanged",async()=>{
  const {s}=model(),t=await start(s);const turn=await send(s,t.id,"Earlier");
  await s.finishTurn(customer,t.id,turn.message_id,"Prior answer");
  let body;const h=createConversationHandlers(s,async(req,res)=>{body=req.body;res.json({success:true,reply:"Available",recommendation_cards:[{id:4}],extracted_context:{room_id:4}});},(_req,_res,next)=>next());
  const res=response();await h.send({customerUser:customer,params:{id:t.id},body:{message:"Follow up",client_request_id:randomUUID(),conversation_epoch:2,context:{room_id:99},recent_turns:[{role:"user",text:"Forged"}],input_source:"voice"}},res);
  assert.deepEqual(body.recent_turns,[{role:"user",text:"Earlier"},{role:"assistant",text:"Prior answer"}]);assert.deepEqual(body.context,{});assert.equal(body.input_source,"voice");assert.equal(res.body.reply,"Available");assert.ok(res.body.assistant_message_id);assert.equal(res.body.recommendation_cards[0].id,4);
});
test("REV02 failed AI call releases pending claim while preserving customer message",async()=>{
  const {s}=model(),t=await start(s);
  const h=createConversationHandlers(s,async()=>{throw Object.assign(Error("failed"),{code:"TEST"});},(_req,_res,next)=>next());
  const res=response();await h.send({customerUser:customer,params:{id:t.id},body:{message:"Hello",client_request_id:randomUUID()}},res);
  assert.equal(res.statusCode,503);assert.equal((await s.messages(customer,t.id)).messages.length,1);assert.equal((await send(s,t.id,"Retry")).kind,"ai");
});
test("REV02 route source preserves public path and enforces responder permissions",()=>{
  const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
  const routes=read("backend/routes/aiConversationRoutes.js"),ai=read("backend/routes/aiRoutes.js"),client=read("frontend/js/ai-chat.js"),inbox=read("frontend/sharedJS/ai-conversation-inbox.js");
  assert.match(routes,/router\.post\("\/staff\/:id\/reply",requireConversationResponder/);
  assert.match(routes,/router\.get\("\/staff",requireConversationStaff/);
  assert.match(ai,/router\.use\("\/conversations"/);assert.match(ai,/router\.post\("\/chat"/);
  assert.match(client,/AI_IS_PUBLIC_LANDING/);assert.match(client,/\/ai\/conversations\/customer/);
  assert.match(client,/assistant:"AI Assistant",staff:"Staff"/);
  assert.match(inbox,/if\(respond\)/);assert.match(inbox,/node\.textContent=content/);
  for(const file of ["frontend/frontdeskHTML/frontdeskDashboard.html","frontend/managerHTML/managerDashboard.html","frontend/adminHTML/admin.html"])assert.match(read(file),/>Conversations<\/a>/);
});
