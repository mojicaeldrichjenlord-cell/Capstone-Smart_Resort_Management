"use strict";
// Private conversation data. All callers use a server-authenticated actor.
// Database row locks serialize mode changes, customer turns and staff replies.
const MODES = new Set(["ai","waiting_staff","staff","closed"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const STAFF_ROLES = new Set(["frontdesk","manager","admin"]);
const MAX_TEXT = 2000;
const PAGE = 100;
function problem(status,code,message){return Object.assign(new Error(message),{status,code});}
function integer(value,optional=false){
  if(optional&&(value===undefined||value===null||value===""))return null;
  const v=Number(value);
  if(!Number.isSafeInteger(v)||v<=0||String(v)!==String(value))throw problem(400,"INVALID_ID","Invalid conversation or cursor.");
  return v;
}
function requestId(value){
  if(typeof value!=="string"||!UUID.test(value))throw problem(400,"INVALID_REQUEST_ID","Invalid message request. Refresh and try again.");
  return value.toLowerCase();
}
function messageText(value){
  if(typeof value!=="string"||!value.trim()||value.length>MAX_TEXT)throw problem(400,"INVALID_MESSAGE","Write a message of up to 2,000 characters.");
  return value.trim();
}
function assertCustomer(actor){
  if(actor?.role!=="customer"||!Number.isSafeInteger(actor.id)||actor.id<=0)throw problem(403,"CUSTOMER_REQUIRED","Customer account required.");
}
function assertStaff(actor,write=false){
  if(!STAFF_ROLES.has(actor?.role)||!Number.isSafeInteger(actor.id)||actor.id<=0||(write&&actor.role!=="frontdesk"))
    throw problem(403,"ROLE_REQUIRED",write?"Only Front Desk may respond.":"Authorized staff account required.");
}
function ensureOwner(row,actor){
  if(!row||Number(row.customer_id)!==actor.id)throw problem(404,"CONVERSATION_NOT_FOUND","Conversation not found.");
}
function publicThread(row,staff=false){
  if(!row)return null;
  return {id:Number(row.id),mode:row.mode,ai_epoch:Number(row.ai_epoch),created_at:row.created_iso||null,updated_at:row.updated_iso||null,
    ...(staff?{customer_id:Number(row.customer_id),customer_name:String(row.customer_name||"Customer"),assigned_staff_id:row.assigned_staff_id==null?null:Number(row.assigned_staff_id)}:{})};
}
function publicMessage(row,staff=false){
  return {id:Number(row.id),sender_type:row.sender_type,
    sender_label:({customer:"Customer",ai:"AI Assistant",staff:"Staff",system:"System"})[row.sender_type]||"System",
    text:String(row.body),created_at:row.created_iso||null,
    ...(staff?{sender_user_id:row.sender_user_id==null?null:Number(row.sender_user_id)}:{})};
}
const THREAD_COLUMNS="c.id,c.customer_id,c.mode,c.assigned_staff_id,c.ai_epoch,c.pending_message_id,(c.pending_until>UTC_TIMESTAMP(3)) AS pending_active,DATE_FORMAT(c.created_at,'%Y-%m-%dT%H:%i:%sZ') AS created_iso,DATE_FORMAT(c.updated_at,'%Y-%m-%dT%H:%i:%sZ') AS updated_iso";
const MESSAGE_COLUMNS="id,sender_type,sender_user_id,body,ai_epoch,client_request_id,reply_to_id,DATE_FORMAT(created_at,'%Y-%m-%dT%H:%i:%sZ') AS created_iso";
function createConversationService(pool){
  async function transaction(fn){
    const conn=await pool.getConnection();
    try {await conn.beginTransaction();const result=await fn(conn);await conn.commit();return result;}
    catch(error){try{await conn.rollback();}catch(_){}throw error;}finally{conn.release();}
  }
  async function rows(conn,sql,params=[]){const [r]=await conn.query(sql,params);return r;}
  async function lock(conn,id){
    const result=await rows(conn,"SELECT "+THREAD_COLUMNS+" FROM ai_conversations c WHERE c.id=? FOR UPDATE",[id]);
    return result[0]||null;
  }
  async function current(conn,id,staff=false){
    const result=await rows(conn,"SELECT "+THREAD_COLUMNS+(staff?",u.fullname AS customer_name":"")+" FROM ai_conversations c"+(staff?" LEFT JOIN users u ON u.id=c.customer_id":"")+" WHERE c.id=?",[id]);
    return result[0]||null;
  }
  async function add(conn,threadId,type,actorId,text,epoch=null,nonce=null,replyTo=null){
    const [r]=await conn.query("INSERT INTO ai_conversation_messages (conversation_id,sender_type,sender_user_id,body,ai_epoch,client_request_id,reply_to_id,created_at) VALUES (?,?,?,?,?,?,?,UTC_TIMESTAMP(3))",
      [threadId,type,actorId,text,epoch,nonce,replyTo]);
    await conn.query("UPDATE ai_conversations SET updated_at=UTC_TIMESTAMP(3) WHERE id=?",[threadId]);
    return Number(r.insertId);
  }
  async function duplicate(conn,id,nonce){
    const result=await rows(conn,"SELECT "+MESSAGE_COLUMNS+" FROM ai_conversation_messages WHERE conversation_id=? AND client_request_id=? LIMIT 1",[id,nonce]);
    return result[0]||null;
  }
  function validateDuplicate(existing,actor,type,text){
    if(existing&&(existing.sender_type!==type||Number(existing.sender_user_id)!==actor.id||existing.body!==text))
      throw problem(409,"REQUEST_CONFLICT","Message request already exists. Refresh the chat.");
  }
  async function listCustomer(actor,before){
    assertCustomer(actor);const cursor=integer(before,true);
    const result=await rows(pool,"SELECT "+THREAD_COLUMNS+" FROM ai_conversations c WHERE c.customer_id=?"+(cursor?" AND c.id<?":"")+" ORDER BY c.id DESC LIMIT 31",cursor?[actor.id,cursor]:[actor.id]);
    return {threads:result.slice(0,30).map(r=>publicThread(r)),has_more:result.length>30};
  }
  async function listStaff(actor,mode,before){
    assertStaff(actor);const cursor=integer(before,true);
    if(mode&&mode!=="all"&&!MODES.has(mode))throw problem(400,"INVALID_MODE","Invalid conversation filter.");
    const filter=mode&&mode!=="all";const args=[];
    if(filter)args.push(mode);if(cursor)args.push(cursor);
    const result=await rows(pool,"SELECT "+THREAD_COLUMNS+",u.fullname AS customer_name FROM ai_conversations c LEFT JOIN users u ON u.id=c.customer_id WHERE 1=1"+(filter?" AND c.mode=?":"")+(cursor?" AND c.id<?":"")+" ORDER BY c.id DESC LIMIT 41",args);
    return {threads:result.slice(0,40).map(r=>publicThread(r,true)),has_more:result.length>40};
  }
  async function messages(actor,id,options={}){
    id=integer(id);const staff=actor?.role!=="customer";
    if(staff)assertStaff(actor);else assertCustomer(actor);
    const after=integer(options.after,true),before=integer(options.before,true);
    if(after&&before)throw problem(400,"INVALID_CURSOR","Choose one message cursor.");
    const thread=await current(pool,id,staff);
    if(!thread)throw problem(404,"CONVERSATION_NOT_FOUND","Conversation not found.");
    if(!staff)ensureOwner(thread,actor);
    const cursor=after||before;const ascending=Boolean(after);
    const result=await rows(pool,"SELECT "+MESSAGE_COLUMNS+" FROM ai_conversation_messages WHERE conversation_id=?"+(after?" AND id>?":before?" AND id<?":"")+" ORDER BY id "+(ascending?"ASC":"DESC")+" LIMIT "+(PAGE+1),cursor?[id,cursor]:[id]);
    const page=result.slice(0,PAGE);if(!ascending)page.reverse();
    return {thread:publicThread(thread,staff),messages:page.map(r=>publicMessage(r,staff)),has_more:result.length>PAGE,direction:ascending?"newer":"older"};
  }
  // Account row lock prevents two active conversations after simultaneous starts.
  // A retry with the same nonce returns the same conversation, never closes the new one.
  async function start(actor,replace,nonce){
    assertCustomer(actor);nonce=requestId(nonce);
    return transaction(async conn=>{
      const users=await rows(conn,"SELECT id FROM users WHERE id=? FOR UPDATE",[actor.id]);
      if(!users.length)throw problem(404,"CUSTOMER_NOT_FOUND","Customer account not found.");
      const existing=await rows(conn,"SELECT "+THREAD_COLUMNS+" FROM ai_conversations c WHERE c.customer_id=? AND c.start_request_id=?",[actor.id,nonce]);
      if(existing.length)return publicThread(existing[0]);
      const active=await rows(conn,"SELECT "+THREAD_COLUMNS+" FROM ai_conversations c WHERE c.customer_id=? AND c.mode<>'closed' ORDER BY c.id DESC LIMIT 1 FOR UPDATE",[actor.id]);
      if(active.length&&!replace)return publicThread(active[0]);
      if(active.length&&replace){
        // Keep every prior transcript for history. End the active conversation,
        // including any in-flight AI turn; the finalizer must discard it.
        await conn.query("UPDATE ai_conversations SET mode='closed',assigned_staff_id=NULL,pending_message_id=NULL,pending_until=NULL,updated_at=UTC_TIMESTAMP(3) WHERE id=?",[active[0].id]);
        await add(conn,active[0].id,"system",actor.id,"Customer started a new conversation. This conversation is closed.");
      }
      const [created]=await conn.query("INSERT INTO ai_conversations (customer_id,mode,start_request_id,created_at,updated_at) VALUES (?,'ai',?,UTC_TIMESTAMP(3),UTC_TIMESTAMP(3))",[actor.id,nonce]);
      return publicThread(await current(conn,created.insertId));
    });
  }
  async function beginTurn(actor,id,nonce,text){
    assertCustomer(actor);id=integer(id);nonce=requestId(nonce);text=messageText(text);
    return transaction(async conn=>{
      const thread=await lock(conn,id);ensureOwner(thread,actor);
      const existing=await duplicate(conn,id,nonce);validateDuplicate(existing,actor,"customer",text);
      if(existing)return {kind:"duplicate",thread:publicThread(thread),message_id:Number(existing.id)};
      if(thread.mode==="closed")throw problem(409,"CONVERSATION_CLOSED","This conversation is closed. Start a new chat.");
      if(thread.mode==="ai"&&thread.pending_message_id&&Number(thread.pending_active)===1)
        throw problem(409,"AI_TURN_PENDING","A reply is already being generated. Please wait.");
      const useAi=thread.mode==="ai";
      const messageId=await add(conn,id,"customer",actor.id,text,useAi?Number(thread.ai_epoch):null,nonce);
      if(!useAi)return {kind:"staff",thread:publicThread(await current(conn,id)),message_id:messageId};
      await conn.query("UPDATE ai_conversations SET pending_message_id=?,pending_until=DATE_ADD(UTC_TIMESTAMP(3),INTERVAL 3 MINUTE) WHERE id=?",[messageId,id]);
      const prior=await rows(conn,"SELECT sender_type,body FROM ai_conversation_messages WHERE conversation_id=? AND ai_epoch=? AND id<? AND sender_type IN ('customer','ai') ORDER BY id DESC LIMIT 6",[id,thread.ai_epoch,messageId]);
      return {kind:"ai",thread:publicThread(thread),message_id:messageId,
        recent_turns:prior.reverse().map(r=>({role:r.sender_type==="ai"?"assistant":"user",text:String(r.body)}))};
    });
  }
  async function finishTurn(actor,id,messageId,reply){
    assertCustomer(actor);id=integer(id);messageId=integer(messageId);
    return transaction(async conn=>{
      const thread=await lock(conn,id);ensureOwner(thread,actor);
      // No response can survive a takeover, close, expired/replaced lease or
      // return to AI after an intervening human session.
      if(thread.mode!=="ai"||Number(thread.pending_message_id)!==messageId||Number(thread.pending_active)!==1){
        return {accepted:false,thread:publicThread(thread)};
      }
      let assistantId=null;
      if(typeof reply==="string"&&reply.trim()){
        // TEXT is 65,535 bytes. Keep the delivered/stored response identical.
        const body=reply.trim().slice(0,12000);
        assistantId=await add(conn,id,"ai",null,body,Number(thread.ai_epoch),null,messageId);
      }
      await conn.query("UPDATE ai_conversations SET pending_message_id=NULL,pending_until=NULL WHERE id=?",[id]);
      return {accepted:true,thread:publicThread(await current(conn,id)),assistant_message_id:assistantId};
    });
  }
  async function changeMode(actor,id,action){
    id=integer(id);const customer=actor?.role==="customer";
    if(customer)assertCustomer(actor);else assertStaff(actor,true);
    return transaction(async conn=>{
      const t=await lock(conn,id);if(customer)ensureOwner(t,actor);
      else if(!t)throw problem(404,"CONVERSATION_NOT_FOUND","Conversation not found.");
      if(t.mode==="closed")throw problem(409,"CONVERSATION_CLOSED","This conversation is closed.");
      let next=t.mode,assignee=t.assigned_staff_id==null?null:Number(t.assigned_staff_id),epoch=Number(t.ai_epoch),note=null;
      if(customer&&action==="request_staff"){
        if(t.mode==="ai"){next="waiting_staff";assignee=null;note="Customer requested Staff assistance. AI replies are paused.";}
      }else if(customer&&action==="resume_ai"){
        if(t.mode!=="ai"){next="ai";assignee=null;epoch++;note="Customer returned to AI Assistant. Staff replies are paused.";}
      }else if(!customer&&["takeover","transfer"].includes(action)){
        if(t.mode==="staff"&&assignee!==null&&assignee!==actor.id&&action!=="transfer")
          throw problem(409,"STAFF_ASSIGNED","Another Front Desk account is handling this conversation.");
        if(t.mode!=="staff"||assignee!==actor.id){next="staff";assignee=actor.id;note=t.mode==="staff"?"Conversation transferred to another Staff responder.":"Staff has joined. AI replies are paused.";}
      }else if(!customer&&["resume_ai","release"].includes(action)){
        if(t.mode!=="staff"||assignee!==actor.id)throw problem(409,"STAFF_ASSIGNED","Only the assigned Staff responder may change this conversation.");
        if(action==="resume_ai"){next="ai";assignee=null;epoch++;note="Staff returned the conversation to AI Assistant.";}
        else {next="waiting_staff";assignee=null;note="Staff released the conversation to the Front Desk queue.";}
      }else throw problem(403,"ACTION_NOT_ALLOWED","This action is not allowed.");
      if(note){
        await conn.query("UPDATE ai_conversations SET mode=?,assigned_staff_id=?,ai_epoch=?,pending_message_id=NULL,pending_until=NULL,updated_at=UTC_TIMESTAMP(3) WHERE id=?",[next,assignee,epoch,id]);
        await add(conn,id,"system",actor.id,note);
      }
      return publicThread(await current(conn,id,!customer),!customer);
    });
  }
  async function staffReply(actor,id,nonce,text){
    assertStaff(actor,true);id=integer(id);nonce=requestId(nonce);text=messageText(text);
    return transaction(async conn=>{
      const t=await lock(conn,id);if(!t)throw problem(404,"CONVERSATION_NOT_FOUND","Conversation not found.");
      const existing=await duplicate(conn,id,nonce);validateDuplicate(existing,actor,"staff",text);
      if(existing)return {thread:publicThread(await current(conn,id,true),true),message_id:Number(existing.id),duplicate:true};
      if(t.mode!=="staff"||Number(t.assigned_staff_id)!==actor.id)
        throw problem(409,"STAFF_ASSIGNED","Take over the conversation before replying.");
      const messageId=await add(conn,id,"staff",actor.id,text,null,nonce);
      return {thread:publicThread(await current(conn,id,true),true),message_id:messageId};
    });
  }
  return {listCustomer,listStaff,messages,start,beginTurn,finishTurn,changeMode,staffReply};
}
module.exports={createConversationService,problem,assertCustomer,assertStaff,integer,requestId,messageText,publicMessage,publicThread};
