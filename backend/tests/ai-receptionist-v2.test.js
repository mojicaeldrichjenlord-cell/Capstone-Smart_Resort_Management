"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {closing,resolveReceptionistMessage,receptionistIntake,enhanceReceptionistReply}=require("../controllers/ai/aiReceptionistV2");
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
