"use strict";
// Direct, read-only recommendations for an explicit accommodation budget.
// Never infer entrance charges or claim availability from listed status.
const {requestedCategory,categoryMatches,hasCompoundParty}=require("./aiVerifiedPreview");
const {explicitGuestCount,savedGuestCount}=require("./aiRecommendationIntake");
const {verifiedAccommodationCards}=require("./aiConversationStyle");
const {isTestListing}=require("./aiCatalogTypeBrowse");
const clean=v=>String(v||"").normalize("NFKC").trim();
const active=c=>["ask_recommendation","ask_availability"].includes(c.intent);
const money=n=>"₱"+Number(n).toLocaleString("en-PH",{maximumFractionDigits:2});
function budgetIntent(message,context={},turns=[]){
 const q=clean(message);
 if(!q||q.length>280||hasCompoundParty(q)||/\b(?:payment|deposit|downpayment|refund|cancel|booking status|discount|parking|wifi|aircon|amenities|breakfast|pool|compare|tomorrow|today|bukas|next week|extended|22 hours?|23 hours?|check[ -]?in|check[ -]?out|available on|availability)\b|\b\d{4}-\d{2}-\d{2}\b|\b(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+\d{1,2}\b/i.test(q))return null;
 // Preserve specific-unit and multi-category questions for their existing paths.
 if(/\b(?:family room|double room|single room(?: cottage)?|nipa hut|shade)\s+(?:[A-Z]|\d{1,3})\b/i.test(q)||/\b(?:rooms?|cottages?)\s+(?:and|or|at|o)\s+(?:rooms?|cottages?)\b/i.test(q))return null;
 const found=q.match(/\bbudget(?:\s+(?:of|is|na|ng|namin|ko))?\s*[:=]?\s*(?:₱|php\s*|p\s*)?(\d[\d,]*(?:\.\d{1,2})?)\s*(k\b)?(?:\s+pesos?)?/i)||q.match(/(?:₱|php\s*)?(\d[\d,]*(?:\.\d{1,2})?)\s*(k\b)?\s*(?:pesos?\s+)?(?:ang\s+|na\s+)?budget\b/i);
 const last=Array.isArray(turns)?turns.at(-1):null;
 const alternativePrompt=last?.role==="assistant"&&/(?:Would you consider another accommodation type\?|Okay po ba ang ibang accommodation type\?)$/i.test(last.text||"");
 const alternativeChoice=alternativePrompt&&active(context)&&Number(context.max_price)>0&&/^(?:yes|sure|okay|ok|opo|oo|sige|pwede|puwede|other options|ibang accommodation|(?:try |what about |paano kung )?(?:rooms?|cottages?|function area|pavilion|kwarto|kuwarto|kubo)(?:\s+(?:po|na lang|nalang|instead))?)[?!. ]*$/i.test(q);

 const continuation=active(context)&&Number(context.max_price)>0&&last?.role==="assistant"&&
   /(?:Day Tour or Overnight for your accommodation budget\?|Day Tour o Overnight po ba para sa accommodation budget ninyo\?|How many guests for your accommodation budget\?|Ilan po kayong guests para sa accommodation budget ninyo\?|Which accommodation type fits your budget search\?|Room, cottage, o function area po ba para sa budget ninyo\?)$/i.test(last.text||"");
 if(!found&&!continuation&&!alternativeChoice)return null;
 if(!found&&!alternativeChoice&& !/^(?:day tour|overnight|night|umaga|gabi|room|rooms|cottage|cottages|function area|pavilion|kwarto|kuwarto|kubo|\d{1,3}(?:\s+(?:po|kami|pax|guests?|tao)){0,3})[?!. ]*$/i.test(q))return null;
 const category=requestedCategory(q)||(alternativeChoice?"all":active(context)?context.recommendation_category:"")||(/\baccommodations?\b/i.test(q)?"all":"");
 if(!category&&!active(context)&&!/\b(?:resort|accommodations?|guests?|pax|kami|overnight|day tour)\b/i.test(q))return null;
 const amount=found?Number(found[1].replace(/,/g,""))*(found[2]?1000:1):Number(context.max_price);
 if(!Number.isFinite(amount)||amount<=0||amount>1000000)return null;
 const explicitSlot=/\b(?:overnight|night|gabi)\b/i.test(q)?"night":/\b(?:day tour|daytime|umaga)\b/i.test(q)?"day_tour":null;
 const slot=explicitSlot||(active(context)&&["day_tour","night"].includes(context.slot_preference)?context.slot_preference:null);
 const guests=explicitGuestCount(q)||(active(context)?savedGuestCount(context):0);
 const allIn=/\b(?:all[ -]?in|total budget|including entrance|kasama (?:na )?(?:ang )?(?:entrance|entrance fee|lahat)|including (?:all|food|fees)|overall budget)\b/i.test(q);
 return {category,amount,guests,slot,allIn,...(alternativeChoice?{alternative:true,excludedCategory:requestedCategory(q)?null:context.recommendation_category}: {})};
}
function budgetRows(catalog,intent){
 const key=intent.slot==="night"?"overnight_price":"day_price";
 const rows=(Array.isArray(catalog)?catalog:[]).filter(r=>{
  const cost=Number(r[key]);
  return String(r.status||"").trim().toLowerCase()==="available"&&!isTestListing(r.room_name)&&
   (intent.category==="all"||categoryMatches(r,intent.category))&&
   (!intent.excludedCategory||!categoryMatches(r,intent.excludedCategory))&&
   // A room named Single Room Cottage is still a Room.
   (intent.category!=="cottage"||!/^\s*rooms?\s*$/i.test(r.category_name||r.category||""))&&
   Number(r.capacity)>=intent.guests&&Number.isFinite(cost)&&cost>0&&cost<=intent.amount;
 });
 return require("./aiCatalogTypeBrowse").diversePreviewRows(rows.sort((a,b)=>Number(a[key])-Number(b[key])||Number(a.capacity)-Number(b.capacity)||Number(a.id)-Number(b.id)),3);
}
function budgetReply(intent,catalog,context={},language="taglish"){
 const en=language==="english",say=(a,b)=>en?a:b;
 const next={...context,intent:"ask_recommendation",language_style:language,recommendation_category:intent.category||null,
   guests:intent.guests||null,slot_preference:intent.slot||null,max_price:intent.amount,
   room_id:null,room_name:null,check_in:null,check_out:null,check_in_time:null,check_out_time:null,
   stay_duration:1,availability_pending:false,extended_pending:false,last_verified_room_ids:[]};
 const result=(reply,rows=[],state=next)=>({success:true,mode:"verified_budget_recommendation",reply,extracted_context:state,matched_rooms:[],catalog_recommendations:[],alternative_dates:[],booking_preview:null,recommendation_cards:rows});
 if(intent.allIn)return result(say("Entrance fees and other expenses are separate from accommodation rates. What portion of your total budget would you like to allocate to accommodation?","Separate po ang entrance fees at ibang expenses sa accommodation. Magkano po sa total budget ang gusto ninyong ilaan sa accommodation?"),[],context);
 if(!intent.category)return result(say("Which accommodation type fits your budget search?","Room, cottage, o function area po ba para sa budget ninyo?"));
 if(!intent.guests)return result(say("How many guests for your accommodation budget?","Ilan po kayong guests para sa accommodation budget ninyo?"));
 if(!intent.slot)return result(say("Day Tour or Overnight for your accommodation budget?","Day Tour o Overnight po ba para sa accommodation budget ninyo?"));
 const rows=budgetRows(catalog,intent),key=intent.slot==="night"?"overnight_price":"day_price",label=intent.slot==="night"?"Overnight":"Day Tour";
 const limit=money(intent.amount);
 if(!rows.length)return result(say("I couldn't find a listed "+label+" match for "+intent.guests+" guests within the "+limit+" accommodation budget. Would you consider another accommodation type?","Wala po akong nakitang listed "+label+" option para sa "+intent.guests+" guests na pasok sa "+limit+" accommodation budget. Okay po ba ang ibang accommodation type?"));
 const items=rows.map(r=>r.room_name+" ("+money(r[key])+", up to "+Number(r.capacity)+" pax)").join("; ");
 const cards=verifiedAccommodationCards(rows,false).map(card=>({...card,booking_selection:{slot_type:intent.slot,stay_duration:1,guests:intent.guests}}));
 next.last_verified_room_ids=rows.map(r=>Number(r.id)).filter(id=>Number.isSafeInteger(id)&&id>0);
 if(rows.length===1){next.room_id=Number(rows[0].id);next.room_name=rows[0].room_name;}
 return result(say("For "+intent.guests+" guests, these listed "+label+" options fit your "+limit+" accommodation budget: "+items+". Entrance fees and other charges are separate; date availability is not checked. What date would you like to visit?","Para sa "+intent.guests+" guests, pasok po sa "+limit+" accommodation budget ang listed "+label+" options na ito: "+items+". Separate po ang entrance fees at ibang charges; hindi pa checked ang date availability. Anong date po ang plan ninyong pumunta?"),cards);
}
module.exports={budgetIntent,budgetRows,budgetReply};
