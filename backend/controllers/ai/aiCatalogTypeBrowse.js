"use strict";
// Presentation-only browse of actual active catalog listings. Do not use for
// date-specific availability, targeted comparisons, or booking selections.
const {verifiedAccommodationCards}=require("./aiConversationStyle");
const {categoryMatches}=require("./aiVerifiedPreview");
const clean=x=>String(x||"").normalize("NFKC").trim().replace(/\s+/g," ").toLowerCase();
function broadCatalogInquiry(message){
 const q=clean(message).replace(/[?!.,]+$/,"").trim();
 const match=q.match(/^(?:ano(?:ng)?|alin(?:g)?|what|which)(?:\s+(?:po|are|kind(?:s)?|type(?:s)?|of|the|mga|klase|ng|uri)){0,6}\s+(accommodations?|rooms?|cottages?|kwarto|kuwarto|kubo|function areas?|pavilions?)(?:\s+(?:ang|na|po|meron|mayroon|may|kayo|kayong|ninyo|niyo|nyo|do|you|have|are|there|available|at|your|resort|the)){0,8}$/i);
 const show=q.match(/^(?:show me|list|pakita(?: po)?|ipakita(?: po)?|patingin(?: po)?)(?:\s+(?:all|the|mga|ng|of|your|all the)){0,4}\s+(accommodations?|rooms?|cottages?|function areas?|pavilions?)$/i);
 const noun=(match||show)?.[1];if(!noun)return null;
 const category=/^rooms?$|^(?:kwarto|kuwarto)$/.test(noun)?"room":/^cottages?$|^kubo$/.test(noun)?"cottage":/^function|^pavilion/.test(noun)?"function":"all";
 return {category,language:/^(?:ano|alin|pakita|ipakita|patingin)/.test(q)?"taglish":"english"};
}
function browseType(name){
 // Only known numbered/lettered inventory families are normalized. Family A/B
 // and unrelated custom listings remain separate. Preserve differing specs.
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
   if(/^testing$/i.test(name))continue;
   if(category!=="all"&&!categoryMatches(row,category))continue;
   seen.add(id);
   const type=browseType(name),group=browseGroup(row);
   const amenities=typeof row.amenities==="string"?clean(row.amenities):JSON.stringify(row.amenities??null);
   const key=JSON.stringify([group,clean(type),Number(row.capacity)||0,...["day_price","overnight_price","extended_price"].map(k=>Number(row[k])||0),Number(row.free_entrance_pax)||0,amenities]);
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
module.exports={broadCatalogInquiry,buildCatalogTypeCards,browseType};
