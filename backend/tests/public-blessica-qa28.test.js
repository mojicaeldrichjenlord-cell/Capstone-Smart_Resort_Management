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

test("Public translated reply grants are bound to the exact original reply and language",()=>{
 const h=mount(),ip="test-a",original="El estacionamiento es gratuito. View Details";
 const source=h.issuePublicVoiceGrant({ip},original),visible="El estacionamiento es gratuito. Login for Details";
 const translate=(language,body,client=ip,translated="Libre ang paradahan.")=>{
   const res=h.res();
   h.attachTranslatedPublicVoiceGrant(language)({ip:client,body},res,()=>res.json({success:true,translated_text:translated}));
   return res.body;
 };
 for(const [body,client] of [[{text:visible},ip],[{text:"arbitrary input",public_voice_grant:source},ip],[{text:visible,public_voice_grant:source},"test-b"]]){
   assert.equal(translate("tagalog",body,client).public_voice_grant,undefined);
 }
 const body={text:visible,public_voice_grant:source};
 const tagalog=translate("tagalog",body);assert.match(tagalog.public_voice_grant,/^[A-Za-z0-9_-]{32}$/);
 const english=translate("english",body,ip,"Parking is free.");assert.notEqual(english.public_voice_grant,tagalog.public_voice_grant);
 assert.deepEqual(translate("tagalog",body,ip,"Different translation"),tagalog);
 assert.equal(translate("tagalog",{text:tagalog.translated_text,public_voice_grant:tagalog.public_voice_grant}).public_voice_grant,undefined);
 const other=h.res();h.publicBlessica({ip:"test-b",body:{grant:tagalog.public_voice_grant}},other);assert.equal(other.code,403);
 h.publicBlessica({ip,body:{grant:tagalog.public_voice_grant}},h.res());
 h.publicBlessica({ip,body:{grant:english.public_voice_grant}},h.res());
 h.publicBlessica({ip,body:{grant:source}},h.res());
 assert.deepEqual(h.calls,["Libre ang paradahan.","Parking is free.",visible]);
});
test("Translation failure or oversized response never receives a public voice grant",()=>{
 const h=mount(),ip="test-a",text="Hola, tenemos estacionamiento.";
 const grant=h.issuePublicVoiceGrant({ip},text),req={ip,body:{text,public_voice_grant:grant}};
 for(const payload of [{success:false,translated_text:"text"},{success:true,translated_text:" "},{success:true,translated_text:"a".repeat(2001)}]){
   let r=h.res();h.attachTranslatedPublicVoiceGrant("tagalog")(req,r,()=>r.json(payload));assert.equal(r.body.public_voice_grant,undefined);
 }
});
test("Rendered translation plays its own grant, cached translation and Show Original use the matching grant",async()=>{
 const chat=fs.readFileSync(path.resolve(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 const helpers=chat.slice(chat.indexOf("function isSpanishOrMandarinAiReply("),chat.indexOf("function appendAiSystemNote("));
 const original="Hola, tenemos estacionamiento gratuito.",originGrant="o".repeat(32),tagGrant="t".repeat(32),engGrant="e".repeat(32);
 const reads=[],requests=[],notes=[],buttons=[],bubble={dataset:{currentText:original},innerHTML:original};
 const wrapper={querySelector:()=>bubble,appendChild(){}};
 function element(tag){const el={tag,style:{},appendChild(){},setAttribute(){},listeners:{},addEventListener(name,cb){this.listeners[name]=cb;},click(){return this.listeners.click?.();}};if(tag==="button")buttons.push(el);return el;}
 const context={AI_IS_PUBLIC_LANDING:true,AI_API_BASE:"/api",document:{createElement:element},activeReadAloud:null,stopActiveReadAloud(){},formatAiReply:t=>t,toggleReadAloud:(b,text,grant,mode)=>reads.push({text,grant,mode}),appendAiSystemNote:t=>notes.push(t),fetch:async(url,opts)=>{requests.push({url,body:JSON.parse(opts.body)});const english=url.endsWith("-english");return{ok:true,json:async()=>({translated_text:english?"Parking is free.":"Libre ang paradahan.",public_voice_grant:english?engGrant:tagGrant})};}};
 vm.createContext(context);vm.runInContext(helpers,context);context.appendReplyActions(wrapper,original,originGrant);
 const [speak,english,tagalog]=buttons;
 speak.click();await tagalog.click();speak.click();await english.click();speak.click();await english.click();speak.click();await tagalog.click();speak.click();
 assert.deepEqual(reads,[{text:original,grant:originGrant,mode:"original"},{text:"Libre ang paradahan.",grant:tagGrant,mode:"tagalog"},{text:"Parking is free.",grant:engGrant,mode:"english"},{text:original,grant:originGrant,mode:"original"},{text:"Libre ang paradahan.",grant:tagGrant,mode:"tagalog"}]);
 assert.equal(requests.length,2);for(const req of requests)assert.deepEqual(req.body,{text:original,public_voice_grant:originGrant});
 assert.deepEqual(notes,[]);
});
test("Explicit translated language uses public Blessica even with retained original language words",async()=>{
 const chat=fs.readFileSync(path.resolve(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 const helpers=chat.slice(chat.indexOf("function selectPublicReadAloudVoice("),chat.indexOf("function formatAiReply("));
 const requests=[],notes=[];let audio;
 class Audio{constructor(){audio=this;}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const context={AI_IS_PUBLIC_LANDING:true,AI_API_BASE:"/api",window:{speechSynthesis:{getVoices:()=>[],speak(){throw Error("Unexpected device voice");}}},Audio,AbortController,setTimeout:()=>1,clearTimeout(){},URL:{createObjectURL:()=>"blob:voice",revokeObjectURL(){}},fetch:async(url,opts)=>{requests.push(JSON.parse(opts.body));return{ok:true,blob:async()=>({type:"audio/mpeg",size:500})};},appendAiSystemNote:t=>notes.push(t)};
 vm.createContext(context);vm.runInContext(helpers,context);context.speakText("Libre ang parking sa 海滨.",()=>{},"t".repeat(32),{},"tagalog");
 await new Promise(resolve=>setImmediate(resolve));assert.deepEqual(requests,[{grant:"t".repeat(32)}]);audio.onended();assert.deepEqual(notes,[]);
});
