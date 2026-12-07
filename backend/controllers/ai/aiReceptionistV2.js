"use strict";
// Receptionist v2 only: conversation preferences are untrusted; never use
// history as evidence for resort facts or bypass the existing scope guard.
const {explicitGuestCount}=require("./aiRecommendationIntake");
const {isExplicitlyUnrelated}=require("./aiResortScopeGuard");
const {normalizeRecentTurns}=require("./aiConversationStyle");
const {requestedCategory}=require("./aiVerifiedPreview");
const clean=v=>String(v||"").trim().replace(/[.!?。！？]+$/u,"").trim().toLowerCase();
const closing=v=>/^(?:thanks(?: so much| a lot)?|thank you(?: so much)?|salamat(?: po| nang marami| po nang marami)?|maraming salamat(?: po)?|okay na(?: po)?|ok na(?: po)?|no thanks|no thank you|hindi na(?: po)?|wala na(?: po)?|that's all|that is all|bye|goodbye|paalam(?: po)?)$/iu.test(clean(v));
const yes=v=>/^(?:yes(?: please| po)?|oo(?: po)?|opo|sige(?: po)?|sure(?: po)?|okay(?: po)?|ok(?: po)?)$/i.test(clean(v));
const how=v=>/^(?:paano(?: po)?|how(?: so)?|how does it work)$/i.test(clean(v));
const lastAssistant=turns=>normalizeRecentTurns(turns).at(-1)?.role==="assistant"?normalizeRecentTurns(turns).at(-1).text:"";
const questions=[
 {key:"booking",en:"Would you like me to explain the online booking steps?",ph:"Gusto niyo po bang malaman kung paano mag-book online?",query:"How do I book online?"},
 {key:"payment",en:"Would you like me to explain how the PayPal downpayment works?",ph:"Gusto niyo po bang ipaliwanag ko ang PayPal downpayment?",query:"How does the PayPal downpayment work?"},
 {key:"entrance",en:"Would you like to know how entrance fees are handled?",ph:"Gusto niyo po bang malaman kung paano ang entrance fees?",query:"How are entrance fees handled at the resort?"},
 {key:"contact",en:"Would you like the Front Desk contact details?",ph:"Gusto niyo po ba ng contact details ng Front Desk?",query:"What are the Front Desk contact details?"},
 {key:"schedule",en:"Would you like me to check your accommodation schedule?",ph:"Gusto niyo po bang i-check natin ang accommodation schedule?",query:"Can you check accommodation availability?"},
 {key:"inclusions",en:"Would you like to know what else is included in this accommodation?",ph:"Gusto niyo po bang malaman kung ano pa ang kasama sa accommodation?",query:"What else is included in this accommodation?"},
 {key:"amenities",en:"Would you like to see the accommodation amenities?",ph:"Gusto niyo po bang malaman ang amenities ng accommodation?",query:"What are the accommodation amenities?"},
 {key:"parking",en:"Would you like to know about parking at the resort?",ph:"Gusto niyo po bang malaman ang parking arrangements sa resort?",query:"Is parking available at the resort?"},
 {key:"food",en:"Would you like to know whether you can bring your own food?",ph:"Gusto niyo po bang malaman kung puwedeng magdala ng sariling food?",query:"Can we bring our own food and drinks?"},
 {key:"facilities",en:"Would you like to know about the resort's other facilities?",ph:"Gusto niyo po bang malaman ang iba pang facilities ng resort?",query:"What facilities does the resort have?"},
];
function languageFor(message,context={}){
 if(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af\u0600-\u06ff]/u.test(message))return context.language_style||"other";
 if(/\b(?:po|opo|oo|sige|kami|kayo|magkano|paano|ba|niyo|ninyo|yung|salamat|apat|bukas|ngayon|gabi)\b/i.test(message))return "taglish";
 if(yes(message)||how(message)||/^(?:how much|overnight|day tour|night)$/i.test(clean(message)))return context.language_style||"english";
 return context.language_style||"english";
}
function resolveReceptionistMessage(message,context={},turns=[]){
 if(isExplicitlyUnrelated(message)||closing(message))return message;
 const history=normalizeRecentTurns(turns);
 const previous=lastAssistant(history);
 const priorUser=history.slice(0,-1).reverse().find(t=>t.role==="user")?.text||"";
 if(!previous)return message;
 const raw=clean(message);
 const ph=["tagalog","taglish"].includes(languageFor(message,context));
 if(/^(?:how much|magkano|hm|presyo)(?:\s+po)?$/i.test(raw)){
   if(/\bentrance\s+fees?\b/i.test(priorUser)||questions.find(q=>q.key==="entrance"&&[q.en,q.ph].some(s=>previous.endsWith(s))))return ph?"Magkano po ang entrance fee?":"How much is the entrance fee?";
   if(/\b(?:paypal|downpayment|deposit)\b/i.test(priorUser))return ph?"Magkano po ang accommodation downpayment?":"How much is the accommodation downpayment?";
 }
 if(/^(?:what about|how about|paano (?:pag|kung))\s+(?:overnight|day tour)(?:\s+po)?$|^(?:overnight|day tour)\s+naman(?:\s+po)?$/i.test(raw)&&
    /\b(?:how much|magkano|presyo|rates?|prices?)\b/i.test(priorUser)&&!/\b(?:entrance|payment|deposit|downpayment|balance)\b/i.test(priorUser)&&!context.room_id){
   const category=requestedCategory(priorUser)||context.recommendation_category;
   const type=["cottage","shade","pool_shade","nipa_hut"].includes(category)?"cottages":category==="room"?"rooms":"";
   if(type)return ph?"Magkano po ang "+(/overnight/i.test(raw)?"overnight":"day tour")+" rates ng "+type+"?":"What are the "+(/overnight/i.test(raw)?"overnight":"day tour")+" rates for "+type+"?";
 }
 if(!yes(message)&&!how(message))return message;
 if(!previous)return message;
 const offered=questions.find(q=>previous.endsWith(q.en)||previous.endsWith(q.ph));
 const contactOffer=/(?:front desk contact details|contact details ng Front Desk|contact details ng front desk)\?$/i.test(previous);
 const bookingOffer=/(?:explain|show|guide|malaman|ipaliwanag|tulungan)[^?]{0,80}(?:booking steps|how to book|mag-book online)\?$/i.test(previous);
 const question=offered||(contactOffer?questions.find(q=>q.key==="contact"):bookingOffer?questions.find(q=>q.key==="booking"):null);
 if(!question)return message;
 const lang=languageFor(message,context);
 const filipino={booking:"Paano po mag-book online?",payment:"Paano po ang PayPal downpayment?",entrance:"Paano po ang entrance fees?",contact:"Ano po ang contact details ng Front Desk?",schedule:"I-check po ang accommodation availability",amenities:"Ano po ang accommodation amenities?",inclusions:"Ano pa po ang kasama sa accommodation?",parking:"May parking po ba sa resort?",food:"Pwede po bang magdala ng sariling pagkain?",facilities:"Ano po ang facilities ng resort?"};
 return ["tagalog","taglish"].includes(lang)?filipino[question.key]:question.query;
}
// A price comparison is not a new booking request. Keep a focused, freshly
// validated room and do not silently change the selected booking slot.
function focusedSlotRateRequest(message,context={},turns=[]){
 const q=clean(message);
 if(isExplicitlyUnrelated(message)||!Number.isSafeInteger(Number(context.room_id))||Number(context.room_id)<1||!context.room_name)return null;
 if(!/^(?:(?:what about|how about|paano (?:pag|kung))\s+)?(?:overnight|day tour|night)(?:\s+(?:naman|po)){0,2}$/i.test(q))return null;
 const history=normalizeRecentTurns(turns),previous=lastAssistant(history);
 const prior=history.slice(0,-1).reverse().find(t=>t.role==="user")?.text||"";
 if(!previous||!/\b(?:how much|magkano|presyo|rates?|prices?)\b/i.test(prior)||/\b(?:entrance|payment|deposit|downpayment|balance)\b/i.test(prior))return null;
 if(!previous.toLowerCase().includes(String(context.room_name).toLowerCase())&&!prior.toLowerCase().includes(String(context.room_name).toLowerCase()))return null;
 return {id:Number(context.room_id),name:String(context.room_name),slot:/\b(?:overnight|night)\b/i.test(q)?"night":"day_tour"};
}
function receptionistIntake(message,context={},turns=[]){
 if(isExplicitlyUnrelated(message)||context.availability_pending!==true)return null;
 const previous=lastAssistant(turns);
 const value=clean(message);
 if(/(?:how many guests|ilan po kayong guests|ilan po kayo|ilang guests|how many people)\?$/i.test(previous)&&/^(?:\d{1,3}|isa|dalawa|tatlo|apat|lima|anim|pito|walo|siyam|sampu)(?:\s+(?:po|kami|guests?|pax|tao|people|persons?|bisita)){0,3}$/i.test(value)){
   const guests=explicitGuestCount(message);
   if(guests)return {scope:"resort",intent:"ask_availability",guests,language_style:languageFor(message,context)};
 }
 if(/(?:day tour|overnight|stay|extended stay|check-in)(?:\s+po)?\?/i.test(previous)&&/^(?:overnight|night|day tour|umaga|gabi)(?:\s+po)?$/i.test(value)){
   const slot=/^(?:overnight|night|gabi)/i.test(value)?"night":"day_tour";
   return {scope:"resort",intent:"ask_availability",slot_preference:slot,language_style:languageFor(message,context)};
 }
 return null;
}
function closingReply(message,context={}){
 const lang=languageFor(message,context);
 const replies={english:"You're welcome! Have a wonderful day, and we hope to welcome you at Arvic Seaside.",tagalog:"Walang anuman po! Ingat kayo at sana makabisita kayo sa Arvic Seaside.",taglish:"Walang anuman po! Ingat kayo, and we hope to see you at Arvic Seaside.",spanish:"¡De nada! Que tenga un excelente día.",mandarin:"不客气！祝您愉快，期待您的光临。",bisaya:"Walay sapayan! Amping ug hinaot magkita ta sa resort."};
 return replies[lang]||replies.english;
}
function enhanceReceptionistReply(data,message,context={},turns=[]){
 if(!data||data.success!==true||typeof data.reply!=="string"||!data.reply.trim())return data;
 if(closing(message)||data.conversation_ended||data.resort_scope_allowed===false||data.mode==="resort_scope_only")return data;
 const lang=data.extracted_context?.language_style||languageFor(message,context);
 if(!["english","taglish","tagalog"].includes(lang))return data; // keep other languages' existing verified replies
 const ph=lang!=="english",next=data.extracted_context||context,reply=data.reply.trim(),mode=String(data.mode||"");
 const say=(en,tl)=>ph?tl:en;
 // In an undated availability intake, use the actual existing extracted
 // preferences and ask one missing detail. Never change a factual answer.
 if(mode==="verified_live_availability"&&!next.check_in&&!data.recommendation_cards?.length&&
    /^(?:What date are you planning to visit\?|Anong date po ang plan ninyong pumunta\?)$/.test(reply)){
   if(!Number(next.guests))return {...data,reply:say("I can help you check that. How many guests are coming?","Sige po, matutulungan ko kayo mag-check. Ilan po kayong guests?")};
   if(!next.slot_preference)return {...data,reply:say("For your group of "+next.guests+", would you prefer Day Tour or Overnight stay?","Noted po, "+next.guests+" guests. Day tour o overnight stay po?")};
 }
 if(/[?？]/u.test(reply))return data; // don't add a second question
 if(/(?:error|invalid|unavailable|quota|busy|fallback|clarification|scope_only)/i.test(mode)&&!/^verified_/.test(mode))return data;
 const topic=String(message)+" "+String(data.policy_topic||"")+" "+String(data.inquiry_topic||"")+" "+mode;
 const keys=[];
 if(/entrance|corkage|food|pagkain/.test(topic.toLowerCase()))keys.push("food","entrance","booking");
 if(/payment|paypal|downpayment|deposit|balance|bayad/i.test(topic))keys.push("entrance","booking");
 if(/booking|reservation|concierge_booking|mag.book/i.test(topic))keys.push("payment","schedule");
 if(/parking|location|address|directions|contact/i.test(topic))keys.push("parking","facilities");
 if(/hours|opening|open\s+(?:today|tomorrow)|operat(?:ing|ion)|check.in|check.out/i.test(topic))keys.push("facilities","schedule");
 if(/verified_accommodation_amenity|aircon|bathroom|(?:\bcr\b)/i.test(topic)&&(next.room_id||next.room_name))keys.push("inclusions");
 if(/pet|refund|cancel/i.test(topic))keys.push("contact");
 if(/pool|wifi|wi-fi|amenit|facilit|restobar|store|pet|aircon|bathroom|(?:\bcr\b)/i.test(topic))keys.push("facilities","food");
 if(/accommodation|room|cottage|pavilion|kwarto|rates?|price|magkano|availability|verified_live_availability/i.test(topic))keys.push("schedule","amenities","booking");
 if(/refund|cancel|special.event|unverified/i.test(topic))keys.push("contact");
 const recent=normalizeRecentTurns(turns).filter(t=>t.role==="assistant").map(t=>t.text).join("\n");
 const avoid={booking:/how (?:do|to) (?:i |we )?book|mag.book|booking steps/i,payment:/paypal|downpayment|deposit|payment/i,entrance:/entrance|admission/i,contact:/contact|hotline|phone/i,schedule:/availability|available|schedule|check.in|slot/i,amenities:/amenit|aircon|wifi|bathroom|(?:\bcr\b)/i,inclusions:/inclusions?|what else|ano pa|kasama/i,parking:/parking/i,food:/food|corkage|pagkain/i,facilities:/facilit/i};
 // Avoid asking for something already answered in this turn. For a verified
 // live slot, offer the secure booking handoff, not a duplicate date check.
 const answered={
   booking:/(?:\b(?:step|steps)\b.*\bbooking\b|\b1\.\s*(?:log|mag-login)|(?:here.s how|ganito|madali lang po).{0,40}(?:book|booking))/is,
   payment:/\b(?:50\s*%|50\s+percent|half)\b.{0,100}\b(?:paypal|deposit|downpayment)\b|\bpaypal\b.{0,100}\b50\s*%/is,
   entrance:/\bentrance\s+fees?\b.{0,90}\b(?:onsite|separate|hiwalay|resort|front desk)\b/is,
   contact:/\b09\d{2}[-\s]?\d{3}[-\s]?\d{4}\b|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i,
   schedule:/\bavailable\b.{0,100}\b(?:20\d{2}-\d{2}-\d{2}|at the time of checking|noong chineck)\b/is,
   parking:/\b(?:free|libre|complimentary)\b.{0,30}\bparking\b|\bparking\b.{0,30}\b(?:free|libre)\b/is,
   food:/\b(?:no|walang?)\s+corkage\b/i
 };
 if(mode==="verified_live_availability"&&data.recommendation_cards?.some(c=>c.availability_verified===true))keys.unshift("booking");
 const candidate=[...new Set(keys)].map(k=>questions.find(q=>q.key===k)).find(q=>q&&!avoid[q.key].test(String(message))&&!answered[q.key]?.test(reply)&&!recent.includes(q.en)&&!recent.includes(q.ph));
 if(!candidate)return data;
 return {...data,reply:reply+(reply.endsWith(".")||reply.endsWith("!")?" ":". ")+say(candidate.en,candidate.ph)};
}
module.exports={closing,closingReply,resolveReceptionistMessage,receptionistIntake,focusedSlotRateRequest,enhanceReceptionistReply};
