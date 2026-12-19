"use strict";
// Public visitors may speak only a server-issued concierge reply, never
// arbitrary caller-supplied text. Capability and quotas are process-local.
const {randomBytes}=require("node:crypto");
const {synthesizeBlessica,isConfigured}=require("./azureSpeechController");
const {createAiRateLimiter}=require("../../middleware/aiRateLimit");
const GREETING="Magandang araw po! Welcome sa Arvic Seaside Beach Resort and Hotel. Tulungan ko kayong mag-check ng rooms, rates at booking options. Ano pong gusto niyong malaman?";
const TTL=30*60*1000, MAX_GRANTS=1500;
const grants=new Map();
const publicVoiceLimit=createAiRateLimiter({perMinute:4,perDay:20,globalMinute:12,globalDay:100});
const clientKey=req=>String(req.ip||req.socket?.remoteAddress||"unknown");
const validText=t=>typeof t==="string"&&t.trim()&&t.length<=2000;
function issuePublicVoiceGrant(req,text,{translatable=true,expiresAt=Infinity}={}){
 if(!isConfigured()||!validText(text))return null;
 const now=Date.now();
 for(const [key,value] of grants)if(value.expires<=now)grants.delete(key);
 if(grants.size>=MAX_GRANTS)return null;
 const id=randomBytes(24).toString("base64url");
 // Match public labels, not a client-supplied replacement.
 const spoken=text.replace(/\bView Details\b/gi,"Login for Details").replace(/\bBook This\b/gi,"Log In to Book This");
 grants.set(id,{text:spoken,client:clientKey(req),expires:Math.min(now+TTL,expiresAt),remaining:3,translations:translatable?new Map():null});
 return id;
}
function attachPublicVoiceGrant(req,res,next){
 if(req.body?.public_voice!==true)return next();
 const send=res.json.bind(res);
 res.json=payload=>{
   if(payload?.success===true&&payload.resort_scope_allowed!==false&&validText(payload.reply)){
     const grant=issuePublicVoiceGrant(req,payload.reply);
     if(grant)payload={...payload,public_voice_grant:grant};
   }
   return send(payload);
 };
 return next();
}
// Only translations of the exact server-issued reply may receive a new
// public capability. Each original grant permits one cached translation per
// language, with the same client, expiration and existing synthesis quotas.
function attachTranslatedPublicVoiceGrant(language){
 return (req,res,next)=>{
   const id=req.body?.public_voice_grant;
   if(typeof id!=="string"||!/^[A-Za-z0-9_-]{32}$/.test(id))return next();
   const source=grants.get(id);
   if(!source?.translations||source.client!==clientKey(req)||source.expires<=Date.now()||req.body?.text!==source.text)return next();
   const cached=source.translations.get(language);
   if(cached)return res.status(200).json(cached);
   const send=res.json.bind(res);
   res.json=payload=>{
     if(payload?.success===true&&validText(payload.translated_text)&&source.expires>Date.now()&&grants.get(id)===source){
       const existing=source.translations.get(language);
       if(existing)return send(existing);
       const child=issuePublicVoiceGrant(req,payload.translated_text,{translatable:false,expiresAt:source.expires});
       if(child){
         payload={...payload,public_voice_grant:child};
         source.translations.set(language,payload);
       }
     }
     return send(payload);
   };
   return next();
 };
}
function publicBlessica(req,res,next){
 res.set("Cache-Control","no-store");
 if(!isConfigured())return res.status(503).json({code:"AZURE_VOICE_NOT_CONFIGURED",message:"Blessica cloud voice is not configured."});
 const body=req.body||{};
 // Never synthesize text sent to this public endpoint.
 if(Object.keys(body).some(k=>!["grant","greeting"].includes(k)))return res.status(400).json({code:"PUBLIC_VOICE_INVALID_REQUEST"});
 let entry=null,text;
 if(body.greeting===true&&!body.grant)text=GREETING;
 else if(typeof body.grant==="string"&&/^[A-Za-z0-9_-]{32}$/.test(body.grant)){
   entry=grants.get(body.grant);
   if(entry&&entry.client===clientKey(req)&&entry.expires>Date.now()&&entry.remaining>0)text=entry.text;
 }
 if(!text)return res.status(403).json({code:"PUBLIC_VOICE_GRANT_REQUIRED",message:"Ask a new resort question to read its reply aloud."});
 return publicVoiceLimit.middleware(req,res,()=>{
   if(entry)entry.remaining--;
   return synthesizeBlessica(text,res);
 });
}
module.exports={attachPublicVoiceGrant,attachTranslatedPublicVoiceGrant,publicBlessica,issuePublicVoiceGrant};
