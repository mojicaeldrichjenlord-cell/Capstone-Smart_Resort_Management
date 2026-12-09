"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const source=fs.readFileSync(path.resolve(__dirname,"../controllers/ai/publicBlessicaVoice.js"),"utf8");
function mount(){
 const calls=[],module={exports:{}};
 new Function("require","module","exports",source)(name=>name==="node:crypto"?require(name):name==="./azureSpeechController"?{isConfigured:()=>true,synthesizeBlessica:(text,res)=>{calls.push(text);return res.json({ok:true});}}:require("../middleware/aiRateLimit"),module,module.exports);
 const res=()=>({code:200,set(){},status(c){this.code=c;return this;},json(p){this.body=p;return this;}});
 return {...module.exports,calls,res};
}
test("Public grant contains server-issued reply only and cannot be used by another client",()=>{
 const h=mount(),r=h.res(),req={ip:"test-a",body:{public_voice:true}};
 h.attachPublicVoiceGrant(req,r,()=>r.json({success:true,reply:"Parking is free."}));
 const grant=r.body.public_voice_grant;assert.match(grant,/^[A-Za-z0-9_-]{32}$/);
 const wrong=h.res();h.publicBlessica({ip:"test-b",body:{grant}},wrong);assert.equal(wrong.code,403);
 const injected=h.res();h.publicBlessica({ip:"test-a",body:{grant,text:"Arbitrary text"}},injected);assert.equal(injected.code,400);
 assert.equal(h.calls.length,0);
 const valid=h.res();h.publicBlessica({ip:"test-a",body:{grant}},valid);assert.deepEqual(h.calls,["Parking is free."]);
});
test("Reply grant allows only three syntheses and does not authorize off-topic replies",()=>{
 const h=mount(),req={ip:"test-a",body:{public_voice:true}},r=h.res();
 h.attachPublicVoiceGrant(req,r,()=>r.json({success:true,resort_scope_allowed:false,reply:"No"}));assert.equal(r.body.public_voice_grant,undefined);
 const grant=h.issuePublicVoiceGrant(req,"Walang corkage fee po.");
 for(let i=0;i<3;i++)h.publicBlessica({ip:"test-a",body:{grant}},h.res());
 const fourth=h.res();h.publicBlessica({ip:"test-a",body:{grant}},fourth);assert.equal(fourth.code,403);assert.equal(h.calls.length,3);
});
test("Public greeting is fixed and requires no customer token",()=>{
 const h=mount();h.publicBlessica({ip:"test-a",body:{greeting:true}},h.res());assert.match(h.calls[0],/^Magandang araw po!/);
});
test("Public Read Aloud requests a grant, not arbitrary text, plays MP3 and releases audio",async()=>{
 const chat=fs.readFileSync(path.resolve(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 const helpers=chat.slice(chat.indexOf("function selectPublicReadAloudVoice("),chat.indexOf("function formatAiReply("));
 const requests=[],audios=[],notes=[],revoked=[];let completed=0;
 class Audio{constructor(){audios.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const context={AI_IS_PUBLIC_LANDING:true,AI_API_BASE:"/api",window:{speechSynthesis:{getVoices:()=>[],speak(){throw Error("Unexpected device voice");}}},Audio,AbortController,setTimeout:()=>1,clearTimeout(){},URL:{createObjectURL:()=>"blob:voice",revokeObjectURL:v=>revoked.push(v)},fetch:async(url,opts)=>{requests.push({url,body:JSON.parse(opts.body)});return{ok:true,blob:async()=>({type:"audio/mpeg",size:500})};},appendAiSystemNote:t=>notes.push(t)};
 vm.createContext(context);vm.runInContext(helpers,context);
 context.speakText("Parking is free.",()=>completed++,"a".repeat(32),{});
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(requests,[{url:"/api/ai/voice-public",body:{grant:"a".repeat(32)}}]);
 assert.equal(audios[0].src,"blob:voice");audios[0].onended();
 assert.equal(completed,1);assert.deepEqual(revoked,["blob:voice"]);assert.deepEqual(notes,[]);
});
