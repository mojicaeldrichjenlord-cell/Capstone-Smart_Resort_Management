"use strict";
// Explicit corrections to the current search, never changes to an existing reservation.
const {correctedGuestCount}=require("./aiRecommendationIntake");
const {requestedCategory,categoryMatches,findExactNamedRoom}=require("./aiVerifiedPreview");
const {validDate}=require("./aiLiveAvailability");
const {verifiedAccommodationCards}=require("./aiConversationStyle");
const {isTestListing}=require("./aiCatalogTypeBrowse");
const slots={night:"Overnight",day_tour:"Day Tour",day_extended:"Day Extended",night_extended:"Night Extended"};
const clean=q=>String(q||"").normalize("NFKC").trim().replace(/[.!?]+$/,"").trim();
const correctionWord=/\b(?:pala|na lang|nalang|instead|actually|correction|make it|change to|switch to|rather|ay|sorry|oops)\b/i;
function parsePreferenceCorrection(message,turns=[],context={}){
 const q=clean(message);
 if(!q||q.length>100||!correctionWord.test(q)||!["ask_recommendation","ask_availability"].includes(context.intent))return null;
 if(!context.room_id&&!context.room_name&&!context.recommendation_category)return null;
 if(!Array.isArray(turns)||turns.at(-1)?.role!=="assistant"||!turns.slice(-6).some(t=>t.role==="user"&&/\b(?:room|rooms|cottage|cottages|kwarto|kuwarto|kubo|accommodation|accommodations|overnight|day tour|pax|guests|kami|availability|budget|recommend)\b/i.test(t.text)))return null;
 if(/\b(?:confirmed|existing booking|my reservation|my booking|reschedule|refund|cancel|payment|deposit|entrance|discount|parking|food|wifi|school|salary|loan|rent|shopping|phone)\b/i.test(q))return null;
 const stripped=q.replace(/^(?:(?:ay|actually|sorry|oops|correction|make it|change to|switch to)[,\s]+)+/i,"").replace(/\s+(?:pala|na lang|nalang|instead|rather)(?:\s+po)?$/i,"").trim();
 const budget=stripped.match(/^(?:accommodation\s+)?budget(?:\s+(?:is|of|namin|ko|na|ng))?\s*(?:₱|php\s*)?(\d{1,7}(?:,\d{3})*(?:\.\d{1,2})?)(k)?(?:\s+pesos?)?(?:\s+(?:for|sa)\s+(?:the\s+)?accommodation)?$/i);
 if(budget){
   const amount=Number(budget[1].replace(/,/g,""))*(budget[2]?1000:1);
   if(!Number.isFinite(amount)||amount<=0||amount>1000000)return null;
   const clear=/accommodation/i.test(stripped)||Number(context.max_price)>0;
   return {kind:"budget",amount,needsBudgetScope:!clear};
 }
 const guests=correctedGuestCount(q.replace(/^(ay|sorry|actually|oops),\s*/i,"$1 "));
 if(guests&&/\b(?:kami|tayo|pax|guests?|people|tao|pala|instead|actually)\b/i.test(q)){
   // Bare numbers may only follow the original verified preview route.
   // For explicit group corrections require a recent accommodation answer,
   // not an unrelated parking/policy reply from a stale search.
   if(!/\b(?:kami|tayo|pax|guests?|people|tao)\b/i.test(q))return null;
   if(!/\b(?:rooms?|cottages?|accommodations?|kwarto|kuwarto|kubo|options?|guests?|pax|availability|schedule|preview)\b/i.test(turns.at(-1).text))return null;
   return {kind:"guests",guests};
 }
 const date=stripped.match(/^(?:date\s*(?:is|to|na)?\s*)?(\d{4}-\d{2}-\d{2})$/i);
 if(date)return {kind:"date",date:date[1],invalid:!validDate(date[1])};
 if(/^(?:day tour|daytime|umaga|overnight|night|gabi|day extended|night extended)$/i.test(stripped)){
   const slot=/^day extended$/i.test(stripped)?"day_extended":/^night extended$/i.test(stripped)?"night_extended":/^(?:day tour|daytime|umaga)$/i.test(stripped)?"day_tour":"night";
   return {kind:"slot",slot};
 }
 const category=requestedCategory(stripped);
 if(category&&/^(?:(?:a|the|mga)\s+)?(?:rooms?|kwarto|kuwarto|cottages?|kubo|family rooms?|single rooms?|double rooms?|single room cottage|single room poolside|single room pool side|(?:big |small )?nipa huts?|(?:big |small |pool )?shades?|pavilions?|function areas?)(?:\s+[A-Z0-9]{1,4})?$/i.test(stripped))return {kind:"category",category,target:stripped};
 return null;
}
function correctionContext(context,change){
 const next={...context,check_out:null,check_in_time:null,check_out_time:null,last_verified_room_ids:[],intent:"ask_recommendation",availability_pending:false};
 if(change.kind==="guests")next.guests=change.guests;
 if(change.kind==="budget")next.max_price=change.amount;
 if(change.kind==="date")next.check_in=change.date;
 if(change.kind==="slot"){next.slot_preference=change.slot;next.stay_duration=1;next.extended_pending=false;}
 if(change.kind==="category")next.recommendation_category=change.category;
 if(["guests","budget","category"].includes(change.kind)){next.room_id=null;next.room_name=null;}
 return next;
}
function correctionCandidates(catalog,next,change){
 const rows=(Array.isArray(catalog)?catalog:[]).filter(r=>String(r.status||"").trim().toLowerCase()==="available"&&!isTestListing(r.room_name));
 const exact=change.kind==="category"?findExactNamedRoom(rows,change.target):rows.find(r=>Number(r.id)===Number(next.room_id)&&(!next.room_name||r.room_name===next.room_name));
 const namedRequest=change.kind==="category"&&/\s[A-Z0-9]{1,4}$/i.test(change.target)&&!/\b(?:room|rooms|cottage|cottages|kubo|hut|huts|shade|shades|area|areas|pavilion|pavilions)$/i.test(change.target);
 const category=next.recommendation_category||requestedCategory(next.room_name||"");
 const budget=Number(next.max_price)||0,guests=Number(next.guests)||0;
 const slot=next.slot_preference;
 const rate=r=>Number(slot==="day_tour"?r.day_price:slot==="night"?r.overnight_price:r.extended_price);
 const hasSlot=Boolean(slots[slot]);
 const priceOK=r=>hasSlot?rate(r)>0&&(!budget||rate(r)*(slot.endsWith("extended")?(Number(next.stay_duration)||1):1)<=budget):[Number(r.day_price),Number(r.overnight_price)].some(v=>v>0&&(!budget||v<=budget));
 const eligible=rows.filter(r=>(exact?Number(r.id)===Number(exact.id):!namedRequest&&categoryMatches(r,category))&&(!guests||Number(r.capacity)>=guests)&&priceOK(r));
 return {rows:eligible.sort((a,b)=>Number(a.capacity)-Number(b.capacity)||Number(a.id)-Number(b.id)),exact,namedRequest,category};
}
function correctionReply({message,context,change,catalog,language}){
 const local=language!=="english",say=(en,ph)=>local?ph:en;
 const result=(reply,next,cards=[])=>({success:true,mode:"verified_preference_correction",reply,extracted_context:{...next,language_style:language},matched_rooms:[],catalog_recommendations:[],alternative_dates:[],booking_preview:null,recommendation_cards:cards});
 if(change.invalid)return result(say("Please provide a valid date in YYYY-MM-DD format.","Paki-enter po ang valid date sa YYYY-MM-DD format."),context);
 if(change.needsBudgetScope)return result(say("Is that budget for the accommodation only, or does it include entrance fees and other expenses?","Accommodation lang po ba ang budget na iyon, o kasama na ang entrance fees at ibang expenses?"),context);
 const next=correctionContext(context,change);
 const heading=change.kind==="guests"?say("Noted, "+next.guests+" guests.","Noted po, "+next.guests+" guests na."):change.kind==="budget"?say("Noted, your accommodation budget is now ₱"+next.max_price.toLocaleString("en-PH")+".","Noted po, ₱"+next.max_price.toLocaleString("en-PH")+" na ang accommodation budget."):change.kind==="date"?say("Noted, your preferred date is "+next.check_in+".","Noted po, "+next.check_in+" na ang preferred date."):change.kind==="slot"?say("Noted, "+slots[next.slot_preference]+" instead.","Noted po, "+slots[next.slot_preference]+" na."):say("Noted, I'll check "+change.target+".","Noted po, "+change.target+" na ang i-check natin.");
 if(!next.guests)return result(heading+" "+say("How many guests will be staying?","Ilan po kayong guests?"),next);
 const selected=correctionCandidates(catalog,next,change);
 if(selected.namedRequest&&!selected.exact)return result(heading+" "+say("I couldn't verify that exact accommodation name. Which listed accommodation did you mean?","Hindi ko po ma-verify ang exact accommodation name. Alin po sa listed accommodations ang ibig ninyong sabihin?"),next);
 if(selected.exact){next.room_id=Number(selected.exact.id);next.room_name=selected.exact.room_name;}
 if(next.max_price&&!slots[next.slot_preference])return result(heading+" "+say("Is this for Day Tour or Overnight? Entrance fees are separate.","Day Tour o Overnight po ba? Separate pa po ang entrance fees."),next);
 if(next.check_in&&slots[next.slot_preference]&&selected.rows.length)return {live:true,next,rows:selected.rows,heading};
 if(!selected.rows.length){next.room_id=null;next.room_name=null;return result(heading+" "+say("I couldn't find a currently listed match for your updated requirements. Would you like to try a different accommodation type?","Wala po akong makitang listed match sa updated requirements ninyo. Gusto niyo po bang tumingin ng ibang accommodation type?"),next);}
 const rows=require("./aiCatalogTypeBrowse").diversePreviewRows(selected.rows,3);
 if(rows.length===1){next.room_id=Number(rows[0].id);next.room_name=rows[0].room_name;}
 return result(heading+" "+say("Here are matching listed options. Entrance fees are separate; date and slot availability are not yet verified. "+(next.check_in?"Which stay schedule would you prefer?":"What date would you like to visit?"),"Ito po ang matching listed options. Separate ang entrance fees; hindi pa verified ang date at slot availability. "+(next.check_in?"Anong stay schedule po ang gusto ninyo?":"Anong date po ang plan ninyong pumunta?")),next,verifiedAccommodationCards(rows,false));
}
module.exports={parsePreferenceCorrection,correctionContext,correctionCandidates,correctionReply};
