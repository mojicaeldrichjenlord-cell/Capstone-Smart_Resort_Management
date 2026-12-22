"use strict";
const {normalizeRecentTurns}=require("./aiConversationStyle");
const {problem}=require("../../services/aiConversationService");

function sendError(res,error){
  const known=Number.isInteger(error?.status)&&[400,401,403,404,409,413,429,503].includes(error.status);
  if(!known)console.warn("AI conversation operation failed:",String(error?.code||"INTERNAL"));
  return res.status(known?error.status:503).json({success:false,code:known?(error.code||"CONVERSATION_ERROR"):"CONVERSATION_UNAVAILABLE",
    message:known?error.message:"Conversation service is temporarily unavailable. Please try again."});
}
function captureReply(realResponse){
  let status=200,body=null;
  const fake={
    status(value){status=value;return fake;},
    json(value){body=value;return value;},
    set(...args){realResponse.set(...args);return fake;}
  };
  return {response:fake,result:()=>({status,body})};
}
// Existing chat controller is reused with its established response contract.
// There is no alternate Gemini generation path and no model call while Staff
// handles a thread. Persist and check the mode BEFORE delivering any AI reply.
function createConversationHandlers(service,aiHandler,aiGuard){
  const wrap=fn=>async(req,res)=>{
    res.set("Cache-Control","no-store");
    try {return res.json({success:true,...await fn(req)});}
    catch(error){return sendError(res,error);}
  };
  const handlers={
    customerList:wrap(req=>service.listCustomer(req.customerUser,req.query.before)),
    customerMessages:wrap(req=>service.messages(req.customerUser,req.params.id,req.query)),
    start:wrap(async req=>({thread:await service.start(req.customerUser,req.body.replace===true,req.body.client_request_id)})),
    customerMode:wrap(async req=>({thread:await service.changeMode(req.customerUser,req.params.id,req.body.action)})),
    staffList:wrap(req=>service.listStaff(req.conversationActor,req.query.mode,req.query.before)),
    staffMessages:wrap(req=>service.messages(req.conversationActor,req.params.id,req.query)),
    staffMode:wrap(async req=>({thread:await service.changeMode(req.conversationActor,req.params.id,req.body.action)})),
    staffReply:wrap(req=>service.staffReply(req.conversationActor,req.params.id,req.body.client_request_id,req.body.message)),
    send:async(req,res)=>{
      res.set("Cache-Control","no-store");
      let started,finished=false;
      try{
        const body=req.body||{};
        if(JSON.stringify(body).length>12000)throw problem(413,"AI_INPUT_TOO_LONG","Message or context is too long.");
        started=await service.beginTurn(req.customerUser,req.params.id,body.client_request_id,body.message);
        const meta={thread:started.thread,customer_message_id:started.message_id};
        if(started.kind!=="ai")return res.json({success:true,mode:started.kind==="duplicate"?"conversation_duplicate":"conversation_staff",...meta});
        // Existing Gemini rate limiter applies only to actual AI processing.
        // Messages in the Staff queue use a separately rate-limited write path.
        const guardCapture=captureReply(res);let allowed=false;
        aiGuard(req,guardCapture.response,()=>{allowed=true;});
        if(!allowed){
          const result=await service.finishTurn(req.customerUser,req.params.id,started.message_id,null);finished=true;
          const blocked=guardCapture.result();
          return res.status(blocked.status).json({...blocked.body,thread:result.thread,customer_message_id:started.message_id});
        }
        // Only the confirmed AI epoch's actual persisted prior AI turns are
        // used. Human transcript and old epoch context must not reach Gemini.
        const epochMatches=Number(body.conversation_epoch)===started.thread.ai_epoch;
        const safeBody={message:body.message.trim(),recent_turns:normalizeRecentTurns(started.recent_turns),
          context:epochMatches&&body.context&&typeof body.context==="object"&&!Array.isArray(body.context)?body.context:{},
          catalog_preview_version:3};
        for(const key of ["check_in","check_out","check_in_time","check_out_time","guests"]){
          if(typeof body[key]==="string"||typeof body[key]==="number")safeBody[key]=body[key];
        }
        if(body.input_source==="voice")safeBody.input_source="voice";
        const aiCapture=captureReply(res);
        await aiHandler({body:safeBody},aiCapture.response);
        const generated=aiCapture.result(),payload=generated.body;
        const answer=generated.status===200&&payload?.success===true&&typeof payload.reply==="string"&&payload.reply.trim()?payload.reply.trim().slice(0,12000):null;
        const result=await service.finishTurn(req.customerUser,req.params.id,started.message_id,answer);finished=true;
        const finalMeta={thread:result.thread,customer_message_id:started.message_id};
        // Front Desk may have taken over while Gemini was generating, or the
        // customer may have started a new chat. Never deliver the stale reply.
        if(!result.accepted)return res.json({success:true,mode:"conversation_changed",...finalMeta});
        if(!answer||!result.assistant_message_id){
          const status=generated.status>=400&&generated.status<=599?generated.status:503;
          return res.status(status).json({success:false,code:String(payload?.code||"AI_TEMPORARILY_UNAVAILABLE"),
            message:status>=500?"Your message was saved, but the AI assistant is temporarily unavailable. Try again or request Staff.":String(payload?.message||"AI reply unavailable."),...finalMeta});
        }
        return res.json({...payload,reply:answer,assistant_message_id:result.assistant_message_id,...finalMeta});
      }catch(error){
        if(started?.kind==="ai"&&!finished){
          try{await service.finishTurn(req.customerUser,req.params.id,started.message_id,null);}catch(_){}
        }
        return sendError(res,error);
      }
    }
  };
  return handlers;
}
module.exports={createConversationHandlers,sendError};
