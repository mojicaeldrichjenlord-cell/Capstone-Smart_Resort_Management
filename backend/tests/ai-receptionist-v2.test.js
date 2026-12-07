"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {closing,resolveReceptionistMessage,receptionistIntake,focusedSlotRateRequest,enhanceReceptionistReply}=require("../controllers/ai/aiReceptionistV2");
const turns=text=>[{role:"assistant",text}];
test("Receptionist resolves only a specific immediate affirmative offer",()=>{
 assert.equal(resolveReceptionistMessage("Oo",{language_style:"taglish"},turns("Gusto niyo po bang malaman kung paano mag-book online?")),"Paano po mag-book online?");
 assert.equal(resolveReceptionistMessage("Paano?",{},turns("Would you like me to explain the online booking steps?")),"Paano po mag-book online?");
 assert.equal(resolveReceptionistMessage("How?",{},turns("Would you like me to explain the online booking steps?")),"How do I book online?");
 assert.equal(resolveReceptionistMessage("Yes",{},turns("Day Tour or Overnight?")),"Yes");
 assert.equal(resolveReceptionistMessage("Explain history",{},turns("Would you like me to explain the online booking steps?")),"Explain history");
});
test("Receptionist retains availability preferences across guest count and slot",()=>{
 let ctx={availability_pending:true,recommendation_category:"room",language_style:"taglish"};
 const response={success:true,mode:"verified_live_availability",reply:"Anong date po ang plan ninyong pumunta?",extracted_context:ctx,recommendation_cards:[]};
 const first=enhanceReceptionistReply(response,"May available ba kayong room?",ctx);
 assert.match(first.reply,/Ilan po kayong guests\?/);
 const count=receptionistIntake("Apat kami",ctx,turns(first.reply));assert.equal(count.guests,4);
 ctx={...ctx,...count};
 const second=enhanceReceptionistReply({...response,extracted_context:ctx},"Apat kami",ctx);
 assert.match(second.reply,/4 guests/);assert.match(second.reply,/overnight stay po\?/i);
 const slot=receptionistIntake("Overnight",ctx,turns(second.reply));assert.equal(slot.slot_preference,"night");
 ctx={...ctx,...slot};
 const third=enhanceReceptionistReply({...response,extracted_context:ctx},"Overnight",ctx);
 assert.match(third.reply,/Anong date/);assert.equal(third.extracted_context.guests,4);
});
test("Receptionist appends a relevant question without changing verified facts or repeating",()=>{
 const data={success:true,mode:"policy_answer",reply:"50% accommodation downpayment via PayPal.",extracted_context:{language_style:"taglish"}};
 const next=enhanceReceptionistReply(data,"Pwede PayPal po?");
 assert.ok(next.reply.startsWith(data.reply));assert.match(next.reply,/entrance fees\?/);
 assert.notEqual(enhanceReceptionistReply(data,"Pwede PayPal po?",{},turns(next.reply)).reply,next.reply);
 const scoped={...data,resort_scope_allowed:false};assert.deepEqual(enhanceReceptionistReply(scoped,"unrelated"),scoped);
 const already={...data,reply:"50% via PayPal. May date na po ba kayo?"};assert.deepEqual(enhanceReceptionistReply(already,"PayPal"),already);
 assert.equal(closing("Salamat po!"),true);assert.equal(closing("Sige"),false);assert.deepEqual(enhanceReceptionistReply(data,"Salamat po"),data);
});
test("Voice review, quiet gap, replay isolation and bounded WAV remain wired",()=>{
 const v=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-voice.js"),"utf8");
 const s=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiSpeechController.js"),"utf8");
 const chat=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 assert.match(chat,/conversation_style: "receptionist_v2"/);
 assert.match(v,/body\.needs_confirmation === true \|\| clipped/);assert.match(v,/reviewLiveTranscript\(utterance, session\)/);
 assert.match(v,/elapsed - active\.lastSpeech >= 2\.2/);assert.match(v,/state\.finalText = final/);
 assert.match(v,/if\(!text\|\|state\.live\)return/);assert.match(v,/retryEmptyLive\(session\)/);
 assert.match(s,/UNCERTAIN_SPEECH/);assert.match(s,/never fill in missing words/);assert.match(s,/500 \* 1024/);
});

test("Short price and overnight questions inherit the actual previous topic",()=>{
 const t=[{role:"user",text:"Pwede po bang magbayad through PayPal?"},{role:"assistant",text:"Yes po, 50% accommodation downpayment via PayPal. Gusto niyo po bang malaman kung paano ang entrance fees?"}];
 assert.equal(resolveReceptionistMessage("How much?",{language_style:"taglish"},t),"Magkano po ang entrance fee?");
 const p=[{role:"user",text:"How much is day tour for Family Room A?"},{role:"assistant",text:"The listed rate for Family Room A is ₱2,000."}];
 const context={room_id:5,room_name:"Family Room A",slot_preference:"day_tour"};
 assert.equal(focusedSlotRateRequest("What about overnight?",context,p).slot,"night");
 assert.equal(focusedSlotRateRequest("What about overnight?",context,turns("We have a pool.")),null);
 assert.equal(context.slot_preference,"day_tour");
});
test("Actual chat controller carries four guests and overnight to the verified slot check",async()=>{
 const vm=require("node:vm"),{createRequire}=require("node:module");
 const controllerPath=path.join(__dirname,"../controllers/ai/geminiChatController.js");
 const localRequire=createRequire(controllerPath);
 const rooms=[{id:5,room_name:"Family Room A",status:"available",category_name:"Room",capacity:4,day_price:2000,overnight_price:3000,extended_price:4000}];
 const checked=[],queries=[];
 const stubRequire=id=>{
   if(id==="@google/genai")return {GoogleGenAI:class{}};
   if(id==="../../config/db")return {promise:()=>({query:async(sql)=>{assert.match(sql,/^\s*SELECT\b/i);queries.push(sql);return [rooms];}})};
   if(id==="./geminiResilience")return {generateGemini:async(_client,prompt)=>({text:JSON.stringify(String(prompt).includes('"Who was Napoleon?"')?{scope:"unrelated",intent:"general_question",language_style:"english"}:{scope:"resort",intent:"ask_availability",recommendation_category:"room",language_style:"taglish"})}),geminiPublicError:()=>({status:500,body:{success:false}}),geminiErrorStatus:()=>500};
   if(id==="../shared/bookingController")return {checkItemAvailability:async(req,res)=>{checked.push(req.body);return res.status(200).json({available:true,schedule:{check_out_date:req.body.check_in_date,check_in_time:"19:00:00",check_out_time:"05:00:00"}});}};
   return localRequire(id);
 };
 const exports={};
 vm.runInNewContext(fs.readFileSync(controllerPath,"utf8"),{require:stubRequire,exports,process:{env:{GEMINI_API_KEY:"mock-key"}},console,Date,Intl},{filename:controllerPath});
 let ctx={},history=[];
 async function turn(message){
   let data,code;
   const res={status(n){code=n;return this;},json(v){data=v;return this;}};
   await exports.chatWithGemini({body:{message,context:ctx,recent_turns:history,conversation_style:"receptionist_v2"}},res);
   assert.equal(code,200);assert.equal(data.success,true);
   ctx=JSON.parse(JSON.stringify(data.extracted_context||{}));
   history.push({role:"user",text:message},{role:"assistant",text:data.reply});return data;
 }
 let r=await turn("May available ba kayong room?");
 assert.match(r.reply,/Ilan po kayong guests\?/);assert.equal(r.recommendation_cards.length,0);
 r=await turn("Apat kami");assert.equal(ctx.guests,4);assert.match(r.reply,/overnight stay po\?/i);
 r=await turn("Overnight");assert.equal(ctx.slot_preference,"night");assert.equal(ctx.guests,4);assert.match(r.reply,/Anong date/);
 const date=new Date(Date.now()+7*86400000).toISOString().slice(0,10);
 r=await turn(date);assert.equal(ctx.guests,4);assert.equal(ctx.slot_preference,"night");assert.equal(ctx.check_in,date);
 assert.equal(checked.length,1);assert.equal(checked[0].slot_type,"night");assert.equal(r.recommendation_cards[0].availability_verified,true);
 const before=queries.length;
 r=await turn("Salamat po!");assert.equal(r.conversation_ended,true);assert.doesNotMatch(r.reply,/\?/);assert.equal(queries.length,before);
 r=await turn("Who is Jose Rizal?");assert.equal(r.resort_scope_allowed,false);
 r=await turn("Who was Napoleon?");assert.equal(r.resort_scope_allowed,false);
});
test("Transcription endpoint preserves eight user examples and flags uncertain speech",async()=>{
 const {createTranscribeVoice}=require("../controllers/ai/geminiSpeechController");
 const examples=["Magkano po ang entrance fee?","May available ba kayong room for tomorrow?","Good for ten persons po sana.","Paano mag-book ng overnight accommodation?","Pwede bang magbayad through PayPal?","Apat na adults at dalawang bata.","How much yung cottage kapag day tour?","May available ba sa December eighteen?"];
 const old=process.env.GEMINI_API_KEY;process.env.GEMINI_API_KEY="mock-key";
 try{
   const audio=Buffer.alloc(64);audio.write("RIFF",0);audio.write("WAVE",8);
   for(const spoken of [...examples,"UNCERTAIN_SPEECH: December eight","NO_SPEECH"]){
     let calls=0,data,code;
     const transcribe=createTranscribeVoice({client:()=>({}),generate:async(_client,payload)=>{calls++;assert.match(payload[0].parts[0].text,/preserve original words and meaningful code-switching/);assert.match(payload[0].parts[0].text,/dates, amounts, negation/);assert.equal(payload[0].parts[1].inlineData.mimeType,"audio/wav");return {text:spoken};}});
     await transcribe({body:audio,get:h=>h.toLowerCase()==="content-type"?"audio/wav":"booking"},{set(){},status(n){code=n;return this;},json(v){data=v;return this;}});
     assert.equal(code,200);assert.equal(calls,1);
     if(spoken.startsWith("UNCERTAIN")){assert.equal(data.needs_confirmation,true);assert.equal(data.transcript,"December eight");}
     else if(spoken==="NO_SPEECH")assert.equal(data.transcript,"");
     else assert.equal(data.transcript,spoken);
   }
 }finally{if(old===undefined)delete process.env.GEMINI_API_KEY;else process.env.GEMINI_API_KEY=old;}
});

test("A verified availability reply offers booking guidance rather than rechecking the same slot",()=>{
 const result={success:true,mode:"verified_live_availability",reply:"Available po ang Family Room A sa 2026-12-18 noong chineck ko.",extracted_context:{language_style:"taglish",guests:4,check_in:"2026-12-18",slot_preference:"night"},recommendation_cards:[{id:5,availability_verified:true}]};
 const next=enhanceReceptionistReply(result,"December 18",{},[]);
 assert.match(next.reply,/mag-book online\?$/);assert.ok(next.reply.startsWith(result.reply));
 const fees={success:true,mode:"policy_answer",reply:"Entrance fees are separate and payable onsite. The accommodation downpayment is 50% via PayPal.",extracted_context:{language_style:"english"}};
 const further=enhanceReceptionistReply(fees,"How do I pay?");
 assert.doesNotMatch(further.reply,/Would you like to know how entrance fees are handled\?/);
});
