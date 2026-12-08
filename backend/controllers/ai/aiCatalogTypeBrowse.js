"use strict";
// Presentation-only browse of actual active catalog listings. Do not use for
// date-specific availability, targeted comparisons, or booking selections.
const {verifiedAccommodationCards}=require("./aiConversationStyle");
const {categoryMatches}=require("./aiVerifiedPreview");
const clean=x=>String(x||"").normalize("NFKC").trim().replace(/\s+/g," ").toLowerCase();
// Correct only known catalog terms; do not rewrite booking details or names.
function normalizeCatalogQuestion(message){
 return clean(message).replace(/\b(?:accomodations?|acommodations?|acomodations?|accommmodations?|accommadations?|accomodtions?|accommodtions?)\b/g,"accommodation").replace(/\b(?:cottges?|cottags?)\b/g,"cottages");
}
function isTestListing(name){return /^(?:testing|test(?:\s+(?:room|cottage|accommodation|listing))?(?:\s+\d+)?)$/i.test(String(name||"").trim());}
function isGeneralPricingGuideQuestion(message){
 const q=normalizeCatalogQuestion(message).replace(/[?!.,]+$/,"").trim();
 if(!q||q.length>250||/\d|₱|\b(?:budget|under|below|cheapest|lowest|recommend|suggest|compare|versus|vs|family|double|single|nipa|shade|pavilion|deposit|downpayment|payment|refund|cancel|entrance|balance|availability|available|tomorrow|today|bukas|date|slot|guests?|pax|people|tao|kami|overnight|extended|day tour)\b/i.test(q))return false;
 if(/^(?:pricing guide|price guide|rate guide|(?:show me|view|see|patingin(?: po)?|pakita(?: po)?)\s+(?:the |your |ng )?(?:pricing guide|price guide|rate guide))$/.test(q))return true;
 const hasRate=/\b(?:how much|magkano|presyo|rates?|prices?|pricing|costs?)\b/.test(q);
 const hasType=/\b(?:rooms?|cottages?|accommodations?|kwarto|kuwarto|kubo|function areas?)\b/.test(q);
 const leftover=q.replace(/\b(?:how much|function areas?|rooms?|cottages?|accommodations?|kwarto|kuwarto|kubo|magkano|presyo|rates?|prices?|pricing|costs?|are|is|do|does|the|a|an|of|for|and|or|your|you|at|resort|per|all|list|show|me|what|can|i|see|know|want|to|po|ang|ng|mga|naman|ninyo|niyo|nyo|kayo|sa|ba|yung|ung|ano|anong|patingin|pakita)\b/g,"").replace(/\s+/g,"");
 return hasRate&&hasType&&!leftover;
}
function pricingGuideReply(language){
 return ({english:"You can view our rates in the pricing guide below. Which accommodation would you like to know more about?",taglish:"Makikita niyo po ang rates sa pricing guide below. Aling accommodation po ang gusto niyong malaman pa?",tagalog:"Makikita po ninyo ang mga presyo sa pricing guide sa ibaba. Aling accommodation po ang nais ninyong malaman pa?",bisaya:"Makita ninyo ang rates sa pricing guide sa ubos. Unsang accommodation ang gusto ninyong mahibaloan?",spanish:"Puede consultar nuestras tarifas en la guía de precios. ¿Sobre qué alojamiento desea saber más?",mandarin:"您可以查看下方的价格指南。您想了解哪种住宿？"})[language]||"You can view our rates in the pricing guide below. Which accommodation would you like to know more about?";
}
function broadCatalogInquiry(message){
 const q=normalizeCatalogQuestion(message).replace(/[?!.,]+$/,"").trim();
 const match=q.match(/^(?:ano(?:ng)?|alin(?:g)?|what|which)(?:\s+(?:po|are|kind(?:s)?|type(?:s)?|of|the|mga|klase|ng|uri)){0,6}\s+(accommodations?|rooms?|cottages?|kwarto|kuwarto|kubo|function areas?|pavilions?)(?:\s+(?:ang|na|po|meron|mayroon|may|kayo|kayong|ninyo|niyo|nyo|do|you|have|are|there|available|at|your|resort|the)){0,8}$/i);
 const show=q.match(/^(?:show me|list|pakita(?: po)?|ipakita(?: po)?|patingin(?: po)?)(?:\s+(?:all|the|mga|ng|of|your|all the)){0,4}\s+(accommodations?|rooms?|cottages?|function areas?|pavilions?)$/i);
 const noun=(match||show)?.[1];if(!noun)return null;
 const category=/^rooms?$|^(?:kwarto|kuwarto)$/.test(noun)?"room":/^cottages?$|^kubo$/.test(noun)?"cottage":/^function|^pavilion/.test(noun)?"function":"all";
 return {category,language:/^(?:ano|alin|pakita|ipakita|patingin)/.test(q)?"taglish":"english"};
}
function browseType(name){
 // Only known numbered/lettered inventory families are normalized. Family A/B
 // and unrelated custom listings remain separate.
 return String(name||"").trim()
 .replace(/^(Double Room|Single Room Cottage|Big Nipa Hut|Small Nipa Hut|Big Shade|Small Shade)\s+\d+[a-z]?$/i,"$1")
 .replace(/^(Single Room (?:\(?Pool\s*side\)?)|Pool Shade)\s+[a-z]$/i,"$1");
}
function browseGroup(row){
 const c=clean(row.category_name||row.category);
 if(/function|pavilion|pavillion/.test(c))return "Function Areas";
 if(/^rooms?$/.test(c))return "Rooms";
 if(/cottage|shade|hut/.test(c))return "Cottages";
 return "Other";
}
function buildCatalogTypeCards(rows,category="all"){
 const groups=new Map(),seen=new Set();
 for(const row of (Array.isArray(rows)?rows:[])){
   const id=Number(row?.id),name=String(row?.room_name||row?.name||"").trim();
   if(!Number.isSafeInteger(id)||id<1||seen.has(id)||!name||clean(row.status)!=="available")continue;
   // A literal test-only label is excluded from general guest-facing browse;
   // no row is deleted and explicit unit-specific paths remain unchanged.
   if(isTestListing(name))continue;
   if(category!=="all"&&!categoryMatches(row,category))continue;
   seen.add(id);
   const type=browseType(name),group=browseGroup(row);
   // One exact representative unit per type, even when amenities differ.
   const key=JSON.stringify([group,clean(type)]);
   const prev=groups.get(key);
   if(prev){prev.count++;if(id<Number(prev.row.id))prev.row=row;}
   else groups.set(key,{row,type,group,count:1});
 }
 const order=["Rooms","Cottages","Function Areas","Other"];
 return [...groups.values()].sort((a,b)=>order.indexOf(a.group)-order.indexOf(b.group)||a.type.localeCompare(b.type,undefined,{numeric:true})||Number(a.row.id)-Number(b.row.id)).map(g=>{
   const card=verifiedAccommodationCards([g.row],false)[0];
   return card&&{...card,catalog_type:g.type,catalog_group:g.group,catalog_unit_count:g.count};
 }).filter(Boolean);
}
module.exports={broadCatalogInquiry,buildCatalogTypeCards,browseType,normalizeCatalogQuestion,isTestListing,isGeneralPricingGuideQuestion,pricingGuideReply};
