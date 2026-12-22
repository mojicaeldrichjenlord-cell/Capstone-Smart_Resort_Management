const {fullPaymentNote}=require("./aiOnlinePaymentPolicy");
"use strict";
// Narrow property FAQs only. No transaction amounts, no write operations.
const clean=v=>String(v||"").normalize("NFKC").toLowerCase().trim().replace(/[?!.]+$/,"");
function onlineBalanceMethodQuestion(message,turns=[]){
 const q=clean(message);
 if(!q||q.length>230||/\b(?:facebook|messenger|walk[ -]?in|refund|cancel|how much|magkano|how many|ilan|status|receipt|reference|compare|entrance fee|damage fee|extra guest)\b/i.test(q)||/₱|\bphp\s*\d/i.test(q))return false;
 const balance=/\b(?:remaining\s+(?:50\s*%|balance|payment|half)|other\s+50\s*%|second\s+50\s*%|balance|natitirang\s+(?:50\s*%|bayad|balanse|payment)|kulang\s+na\s+bayad|remaining|balanse)\b|(?:remaining|other|second|natitirang)\s+50\s*%/i;
 const method=/\b(?:cash|gcash|maya|paypal|card|payment methods?|payment options?|paano|how (?:can|do|should)|where|saan|pay|magbayad|bayaran|babayaran|ibabayad)\b/i;
 if(!balance.test(q)||!method.test(q))return false;
 if(/\b(?:online|website|paypal)\b/.test(q))return true;
 const prior=Array.isArray(turns)?turns.filter(x=>x?.role==="user").slice(-2).reverse().find(x=>/\b(?:online|website|paypal|facebook|messenger|walk[ -]?in)\b/i.test(x.text||"")):null;
 return Boolean(prior&&/\b(?:online|website|paypal)\b/i.test(prior.text)&&!/\b(?:facebook|messenger|walk[ -]?in)\b/i.test(prior.text));
}
function legacyDownpaymentBalanceReply(language="english"){
 return ({
  english:"For website bookings, the remaining 50% of the accommodation price must be paid in cash at the Front Desk. GCash and Maya are not accepted for this remaining balance. Entrance fees are separate. Would you like to know how online booking works?",
  taglish:"Cash po ang bayad sa remaining 50% ng online booking, personally sa Front Desk. Hindi puwede ang GCash o Maya para sa remaining balance na ito. Separate po ang entrance fees. Gusto niyo po bang malaman kung paano mag-book online?",
  tagalog:"Cash po ang kailangang ibayad sa Front Desk para sa natitirang 50% ng online booking. Hindi puwede ang GCash o Maya para sa balanseng ito. Hiwalay po ang entrance fees. Gusto po ba ninyong malaman kung paano magpareserba online?",
  bisaya:"Cash ang bayad sa nahibiling 50% sa online booking, sa Front Desk mismo. Dili pwede ang GCash o Maya para sa balance niini. Lahi ang entrance fee. Gusto ba nimo mahibalo unsaon pag-book online?",
  spanish:"El 50 % restante de la reserva web se paga en efectivo en recepción, no por GCash ni Maya. La entrada se cobra aparte. ¿Le gustaría saber cómo reservar en línea?",
  mandarin:"网站预订的剩余50%住宿费须在前台以现金支付，不接受GCash或Maya支付该余额。入场费另计。需要我介绍如何在线预订吗？"
 })[language]||"For website bookings, pay the remaining 50% of the accommodation price in cash at the Front Desk. GCash and Maya are not accepted for that balance.";
}
// Unconfirmed facility details must not trigger random accommodation cards.
// Named room amenities and multi-topic questions stay with their existing DB-grounded handlers.
function onlineBalanceMethodReply(language) { return legacyDownpaymentBalanceReply(language)+"\n"+fullPaymentNote(language); }
function unconfirmedPropertyDetail(message){
 const q=clean(message);
 if(!q||q.length>230||/\b(?:family|single|double)\s+room\b|\b(?:nipa hut|shade)\s+\d+\b|\b(?:recommend|suggest|compare|reserve|refund|booking status|downpayment)\b/i.test(q))return null;
 const topics=[
  ["pool_depth",/\b(?:pool depth|deep (?:is|ang|ba)|lalim|depth|gaano kalalim|kiddie pool|children'?s pool|kids'? pool)\b/i],
  ["washroom_details",/\b(?:hot water|hot shower|heated shower|water heater|mainit na tubig|(?:where|saan|location).{0,55}(?:public showers?|public crs?|public restrooms?|comfort rooms?))\b/i],
  ["guest_supplies",/\b(?:towels?|tuwalya|toiletries|shampoo|soap|sabon|toothbrush(?:es)?|toothpaste|complimentary water|bottled water|drinking water)\b/i],
  ["guest_services",/\b(?:grilling area|grill rental|ihawan|barbecue area|bbq area|luggage storage|baggage storage|first aid kit|medical clinic|generator|power backup|backup power|charging station|outside catering)\b/i]
 ].filter(([,r])=>r.test(q));
 if(topics.length!==1)return null;
 // Scope must be about the property, or a direct guest question phrased to the resort.
 if(!/\b(?:resort|hotel|rooms?|cottages?|pool|public|front desk|nyo|niyo|ninyo|kayo|do you|your|may|meron|kasama|included|provided|is there|are there|how deep|gaano|saan)\b/i.test(q))return null;
 // Separate verified topics remain handled together, rather than discarded.
 if(/\b(?:and|at|also|pati|tsaka)\b/i.test(q)&&/\b(?:parking|wifi|wi-fi|corkage|pets?|free meals?|entrance fees?|restobar|karaoke|speakers?)\b/i.test(q))return null;
 return topics[0][0];
}
module.exports={onlineBalanceMethodQuestion,onlineBalanceMethodReply,unconfirmedPropertyDetail};
