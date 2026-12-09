"use strict";
// Presentation-only browse of actual active catalog listings. Do not use for
// date-specific availability, targeted comparisons, or booking selections.
const {verifiedAccommodationCards}=require("./aiConversationStyle");
const {categoryMatches,requestedCategory,findExactNamedRoom}=require("./aiVerifiedPreview");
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
 const allTypes=q.match(/^(?:show me|show|list|pakita(?: po)?|ipakita(?: po)?|patingin(?: po)?)\s+(?:lahat ng|all(?: the)?)\s+(?:types? of|klase ng|uri ng)\s+(accommodations?|rooms?|cottages?|function areas?)(?:\s+(?:ninyo|niyo|nyo|namin|you have|at your resort))?$/i);
 const other=q.match(/^(?:ano(?:ng)?(?: pa(?:ng)?)?\s+(?:mga\s+)?ibang|what other)\s+(rooms?|cottages?|accommodations?|function areas?)(?:\s+(?:ang|meron|mayroon|kayo|ninyo|niyo|nyo|do|you|have|are|there|po)){0,8}$/i);
 const noun=(match||show||allTypes||other)?.[1];if(!noun)return null;
 const category=/^rooms?$|^(?:kwarto|kuwarto)$/.test(noun)?"room":/^cottages?$|^kubo$/.test(noun)?"cottage":/^function|^pavilion/.test(noun)?"function":"all";
 return {category,language:/^(?:ano|alin|pakita|ipakita|patingin)/.test(q)?"taglish":"english"};
}
function browseType(name){
 // Only known numbered/lettered inventory families are normalized. Family A/B
 // and unrelated custom listings remain separate.
 return String(name||"").trim()
 .replace(/^(Double Room|Single Room Cottage|Big Nipa Hut|Small Nipa Hut|Big Shade|Small Shade)\s+\d+[a-z]?$/i,"$1")
 .replace(/^(Single Room (?:\(?Pool\s*side\)?)|Pool Shade)\s+(?:[a-z]|\d+[a-z]?)$/i,"$1");
}
// Preserve actual unit IDs. Prioritize distinct accommodation types.
function diversePreviewRows(rows,limit=3,keepVariants=false){
 const seen=new Set(),ids=new Set(),first=[],rest=[];
 for(const row of Array.isArray(rows)?rows:[]){
   const id=Number(row?.id),name=String(row.room_name||row.name||"").trim();
   if(!Number.isSafeInteger(id)||id<=0||ids.has(id)||!name||isTestListing(name))continue;
   ids.add(id);
   const key=JSON.stringify([clean(row.category_name||row.category).replace(/s$/,""),clean(browseType(name))]);
   if(seen.has(key))rest.push(row);else{seen.add(key);first.push(row);}
 }
 return (keepVariants?first.concat(rest):first).slice(0,limit);
}
// Photo-only requests must not inherit old guest count, date or unit focus.
function directPhotoBrowse(message){
 const q=normalizeCatalogQuestion(message).replace(/[?!.,]+$/,"").trim();
 const m=q.match(/^(?:(?:may|meron)(?: po)?\s+(?:preview|photo|picture|image|litrato|larawan)\s+(?:ka|kayo)(?: po)?\s+ba\s+(?:ng|of|for)\s+|(?:show(?: me)?|pakita(?: po)?|ipakita(?: po)?|patingin(?: po)?)\s+(?:the |ng |mga )?(?:(?:preview|photos?|pictures?|images?|litrato|larawan)\s+(?:of|ng|for)\s+)?)(.+)$/i)||
   q.match(/^(.+?)\s+(?:preview|photos?|pictures?|images?)(?:\s+(?:please|po))?$/i);
 if(!m)return null;
 const target=m[1].replace(/\s+(?:please|po)$/i,"").trim(),category=requestedCategory(target);
 if(!category)return null;
 const tail=target.replace(/\b(?:single room cottage|single room \(?pool\s*side\)?|family rooms?|double rooms?|single rooms?|pool(?:side| side)? shades?|big nipa huts?|small nipa huts?|nipa huts?|big shades?|small shades?|shades?|pool pavilion|pavilions?|function areas?|rooms?|cottages?|kwarto|kuwarto|kubo)\b/gi,"").replace(/[()\s]/g,"");
 if(tail&&!/^(?:[a-z]|\d{1,3}[a-z]?)$/i.test(tail))return null;
 return {category,target,named:Boolean(tail)};
}
function directPhotoCards(catalog,intent){
 const active=(Array.isArray(catalog)?catalog:[]).filter(row=>clean(row.status)==="available"&&!isTestListing(row.room_name||row.name));
 const exact=findExactNamedRoom(active,intent.target);
 if(exact&&categoryMatches(exact,intent.category)&&(!intent.named||clean(exact.room_name||exact.name)===clean(intent.target)))return verifiedAccommodationCards([exact],false);
 if(intent.named)return [];
 return buildCatalogTypeCards(active,intent.category);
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
   if(category!=="all"&&(!categoryMatches(row,category)||(category==="cottage"&&browseGroup(row)==="Rooms")))continue;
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
// Capacity superlatives ask about inventory, not personal suitability.
function largestAccommodationInquiry(message){
 const q=normalizeCatalogQuestion(message).replace(/[?!.,]+$/,"").trim();
 if(!q||q.length>200)return null;
 const big=/\b(?:pinaka\s*malaki(?:ng)?|largest|biggest|highest capacity|maximum capacity|most guests|most people|most spacious)\b/;
 const category=q.match(/\b(?:rooms?|kwarto|kuwarto|cottages?|kubo|function areas?|pavilions?|accommodations?)\b/);
 if(!big.test(q)||!category)return null;
 const rest=q.replace(/\b(?:pinaka\s*malaki(?:ng)?|largest|biggest|highest capacity|maximum capacity|most guests|most people|most spacious|function areas?|rooms?|kwarto|kuwarto|cottages?|kubo|pavilions?|accommodations?|what|which|is|are|the|your|you|have|do|has|with|can|fit|hold|accommodate|at|resort|of|in|among|ano|anong|alin|aling|ang|ng|na|mga|po|ba|nyo|niyo|ninyo|nyong|niyong|ninyong|kayo|kayong|meron|mayroon|sa|yung)\b/g,"").replace(/\s+/g,"");
 if(rest)return null;
 const noun=category[0];
 return {category:/^rooms?$|^kwarto$|^kuwarto$/.test(noun)?"room":/^cottages?$|^kubo$/.test(noun)?"cottage":/^function|^pavilion/.test(noun)?"function":"all"};
}
function largestCatalogRows(rows,category){
 const eligible=(Array.isArray(rows)?rows:[]).filter(r=>Number.isSafeInteger(Number(r.id))&&Number(r.id)>0&&clean(r.status)==="available"&&!isTestListing(r.room_name||r.name)&&Number(r.capacity)>0&&(category==="all"||browseGroup(r)==={room:"Rooms",cottage:"Cottages",function:"Function Areas"}[category]));
 eligible.sort((a,b)=>Number(b.capacity)-Number(a.capacity)||Number(a.id)-Number(b.id));
 if(!eligible.length)return [];
 const seen=new Set();
 return eligible.filter(r=>Number(r.capacity)===Number(eligible[0].capacity)).filter(r=>{const key=clean(browseType(r.room_name||r.name));if(seen.has(key))return false;seen.add(key);return true;}).slice(0,3);
}
function largestCatalogReply(rows,language){
 const tl=language==="taglish"||language==="tagalog";
 if(!rows.length)return tl?"Wala po akong makitang matching listed capacity. Gusto niyo po bang tingnan ang ibang accommodation type?":"I couldn't find a matching listed capacity. Would you like to explore another accommodation type?";
 const names=rows.map(r=>browseType(r.room_name||r.name)).join(", "),capacity=Number(rows[0].capacity);
 return tl?(rows.length>1?"Ang may pinakamataas na capacity po ay ":"Ang may pinakamataas na capacity po ay ")+names+", up to "+capacity+" pax bawat accommodation. Anong date po ang balak ninyong mag-stay?":(rows.length>1?"The highest-capacity options are ":"Our highest-capacity option is ")+names+", with up to "+capacity+" guests per accommodation. When are you planning to visit?";
}
module.exports={directPhotoBrowse,directPhotoCards,diversePreviewRows,largestAccommodationInquiry,largestCatalogRows,largestCatalogReply,broadCatalogInquiry,buildCatalogTypeCards,browseType,normalizeCatalogQuestion,isTestListing,isGeneralPricingGuideQuestion,pricingGuideReply};
