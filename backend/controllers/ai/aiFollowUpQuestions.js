"use strict";
// Pure response-only helpers. Never generate facts, query a database, or call Gemini.
const TOPICS = {
  location: ["resort location","lokasyon ng resort","lokasyon ng resort","ubicación del resort","度假村地址","lokasyon sa resort"],
  parking: ["parking policy","parking","paradahan","estacionamiento","停车规定","parking"],
  pool: ["swimming pool rules","swimming pool rules","mga patakaran sa palanguyan","normas de la piscina","泳池规定","mga lagda sa swimming pool"],
  food: ["outside food and corkage policy","food at corkage policy","patakaran sa pagdadala ng pagkain","normas sobre comida de fuera","自带食物的规定","patakaran sa pagdala og pagkaon"],
  wifi: ["room Wi-Fi","Wi-Fi sa rooms","Wi-Fi sa mga kuwarto","Wi-Fi en las habitaciones","客房无线网络","Wi-Fi sa mga kuwarto"],
  entrance: ["entrance fees","entrance fees","bayad sa pagpasok","tarifas de entrada","入场费","entrance fee"],
  schedule: ["day tour and night schedules","Day Tour at Night schedules","mga oras ng day tour at overnight","horarios de día y noche","日间和夜间时段","oras sa day tour ug overnight"],
  refund: ["refund process","refund process","proseso ng refund","proceso de reembolso","退款流程","proseso sa refund"],
  contact: ["resort contact details","contact details ng resort","contact number ng resort","datos de contacto del resort","度假村联系方式","contact number sa resort"],
  payment: ["online booking payment and downpayment","online booking payment","paunang bayad sa online booking","pago y depósito de la reserva en línea","网上预订付款和订金","online booking payment"],
  booking: ["how to book online","paano mag-book online","paano magpareserba online","cómo reservar en línea","如何在线预订","unsaon pag-book online"],
  rooms: ["accommodation options","accommodation options","mga pagpipiliang accommodation","opciones de alojamiento","住宿选择","mga accommodation"],
  amenities: ["accommodation amenities","accommodation amenities","mga kasama sa accommodation","servicios del alojamiento","住宿设施","amenities sa accommodation"],
  rates: ["accommodation rates","accommodation rates","presyo ng accommodation","precios de alojamiento","住宿价格","presyo sa accommodation"],
  facilities: ["resort facilities","resort facilities","mga pasilidad ng resort","instalaciones del resort","度假村设施","pasilidad sa resort"],
  walkin: ["walk-in reservation policy","walk-in reservation policy","patakaran sa walk-in","normas de reserva sin cita","现场预订规定","walk-in policy"],
  cancellation: ["cancellation policy","cancellation policy","patakaran sa pagkansela","política de cancelación","取消预订规定","cancellation policy"]
};
const LANGS = ["english","taglish","tagalog","spanish","mandarin","bisaya"];
const normalize = v => String(v || "").normalize("NFKC").toLowerCase().replace(/\s+/g," ").trim();
const endQuestion = /[?？؟]\s*["'”’）)]*\s*$/u;
const terminal = /^(?:(?:no(?:,?\s+thanks)?|no\s+thank\s+you|not\s+now|that's\s+all|that is all|(?:thank you|thanks)(?:\s*,?\s*(?:that's all|that is all|i'm good|i am good))?|bye|goodbye|stop(?:\s+asking(?:\s+questions)?)?|okay\s+na|ok\s+na|tama\s+na|huwag\s+na|wag\s+na|ayoko\s+na|hindi\s+na|salamat|gracias|no\s+gracias|adiós|谢谢|不用了|再见|salamat\s+kaayo)(?:\s+po)?(?:[,\s]+(?:salamat(?:\s+po)?|okay\s+na(?:\s+po)?|ok\s+na(?:\s+po)?|muna(?:\s+po)?|thank you|thanks))*)[.!?,。！？，\s]*$/iu;
const greeting = /^(?:hi|hello|hey|good\s+(?:morning|afternoon|evening)|magandang\s+(?:umaga|hapon|gabi)|kumusta|kamusta|hola|你好|ni\s*hao|nihao|bonjour|guten\s+tag|こんにちは|안녕하세요|مرحبا|okay|ok|sige|yes|oo|opo|yes\s+po|no\s+po|hindi\s+po|xie\s*xie|merci|danke)(?:\s+po)?[.!?,。！？，\s]*$/iu;
const affirmative = /^(?:yes(?:\s+please)?|yes\s+po|oo|opo|sige(?:\s+po)?|sure|please|go ahead|paano(?:\s+po)?|how(?:\s+so)?|okay|ok|sí|si|claro|是的|可以|好|好的|oo\s+po|unsaon)[.!?,。！？，\s]*$/iu;
function question(key, language) {
  const i=LANGS.indexOf(language), label=TOPICS[key]?.[i];
  if (!label) return "";
  if (key==="booking") return [
    "Would you like me to explain how to book online?",
    "Gusto niyo po bang malaman kung paano mag-book online?",
    "Gusto po ba ninyong malaman kung paano magpareserba online?",
    "¿Le gustaría saber cómo reservar en línea?",
    "需要我介绍如何在线预订吗？",
    "Gusto ba nimo mahibalo unsaon pag-book online?"
  ][i];
  if (key==="location") return [
    "Would you like to know where we're located?",
    "Gusto niyo po bang malaman kung saan kami located?",
    "Gusto po ba ninyong malaman kung saan kami matatagpuan?",
    "¿Le gustaría conocer la ubicación del resort?",
    "想了解度假村的地址吗？",
    "Gusto ba nimo mahibalo sa lokasyon sa resort?"
  ][i];
  return [
    "Would you like to know about "+label+"?",
    "Gusto niyo po bang malaman ang "+label+"?",
    "Gusto po ba ninyong malaman ang "+label+"?",
    "¿Le gustaría conocer "+label+"?",
    "想了解"+label+"吗？",
    "Gusto ba nimo mahibalo bahin sa "+label+"?"
  ][i];
}
const patterns = {
  location:/\b(?:address|location|located|lokasyon|nasaan|ubicaci[oó]n)\b|地址|位置/iu,
  parking:/\b(?:parking|park|paradahan|estacionamiento|aparcamiento)\b|停车/iu,
  pool:/\b(?:pool(?![ -]?(?:shade|side|pavilion))|swimming|palanguyan|piscina)\b|泳池/iu,
  food:/\b(?:food|corkage|pagkain|pagkaon|comida)\b|食物/iu,
  wifi:/\bwi[ -]?fi\b|无线网络/iu,
  entrance:/\b(?:entrance|admission|entrada|bayad sa pagpasok)\b|入场费|门票/iu,
  schedule:/\b(?:day tour|overnight|night|schedule|check[ -]?(?:in|out)|oras|horarios)\b|时段|入住/iu,
  refund:/\b(?:refund|reembolso)\b|退款/iu,
  contact:/\b(?:contact|hotline|phone number|contacto|numero ng resort)\b|联系方式/iu,
  payment:/\b(?:paypal|payment|downpayment|deposit|paunang bayad|pago|depósito)\b|付款|订金/iu,
  booking:/\b(?:book(?:ing)? online|online (?:booking|reservation)|mag-?book|magpareserba|reservar en línea)\b|在线预订/iu,
  rooms:/\b(?:accommodations?|rooms?|cottages?|pavilions?|kuwarto|kwarto|alojamiento|habitaciones?)\b|住宿|客房/iu,
  amenities:/\b(?:amenities|aircon|bathroom|refrigerator|inclusions?|servicios del alojamiento)\b|住宿设施/iu,
  rates:/\b(?:rates?|prices?|presyo|magkano|precios?)\b|价格/iu,
  facilities:/\b(?:facilities|pasilidad|pasilidad|instalaciones|restobar|convenience store)\b|度假村设施/iu,
  walkin:/\b(?:walk[ -]?in|sin reserva)\b|现场预订/iu,
  cancellation:/\b(?:cancel(?:lation)?|kansela|pagkansela|cancelación)\b|取消/iu
};
const choices = {
  parking:["location","entrance","facilities"], location:["parking","contact","schedule"],
  pool:["entrance","facilities","schedule"], food:["facilities","schedule","pool"],
  wifi:["amenities","rooms","rates"], entrance:["schedule","rates","payment"],
  schedule:["rates","walkin","payment"], refund:["contact","cancellation"],
  cancellation:["refund","contact"], contact:["location","schedule","walkin"],
  payment:["booking","refund","walkin"], booking:["payment","schedule","walkin"],
  rooms:["amenities","rates","schedule"], amenities:["rates","rooms","facilities"],
  rates:["amenities","schedule","payment"], facilities:["pool","food","location"],
  walkin:["schedule","entrance","payment"], pets:["facilities","contact","food"],
  availability:["schedule","booking","amenities"], leisure:["facilities","food","pool"]
};
function topicFor(payload,message) {
  const topic=String(payload.inquiry_topic || payload.policy_topic || "");
  const mode=String(payload.mode || "");
  if (/cancellationRefund|refund/i.test(topic)) return "refund";
  if (/cancellation/i.test(topic)) return "cancellation";
  if (/parkingEntrance|entrance/i.test(topic)) return "entrance";
  if (/parking/i.test(topic)) return "parking";
  if (/wifi/i.test(topic)) return "wifi";
  if (/outside_food|corkage/i.test(topic)) return "food";
  if (/pool/i.test(topic)) return "pool";
  if (/pets/i.test(topic)) return "pets";
  if (/location/i.test(topic)) return "location";
  if (/openingHours|schedule/i.test(topic)) return "schedule";
  if (/contact/i.test(topic)) return "contact";
  if (/walkin/i.test(topic)) return "walkin";
  if (/booking/i.test(topic)) return "booking";
  if (/convenience_store|restobar|facilities/i.test(topic+" "+mode)) return "facilities";
  if (/leisure/i.test(mode)) return "leisure";
  if (/availability|invalid_window/i.test(mode)) return "availability";
  if (/payment|downpayment/i.test(mode)) return "payment";
  if (/amenit|details|overview/i.test(mode)) return "amenities";
  if (/rates|price|cheapest/i.test(mode)) return "rates";
  if (/recommendation|preview|comparison|count/i.test(mode)) return "rooms";
  // On model responses, prefer the actual customer topic over stale booking state.
  const t=normalize(message);
  for(const key of ["refund","cancellation","parking","wifi","food","pool","entrance","payment","booking","location","contact","walkin","schedule","amenities","rates","facilities","rooms"]) if(patterns[key].test(t)) return key;
  if(/\b(?:pets?|dogs?|cats?|aso|pusa)\b/iu.test(t)) return "pets";
  return "";
}
// Verified follow-up offers share one exact affirmative-to-inquiry mapping.
const SMART_OFFERS={
 beach:[/\b(?:beach|dagat|sea swimming|swim in the sea)\b/i,"Gusto niyo po bang malaman ang swimming hours sa dagat?","Hanggang anong oras puwede maligo sa dagat?","Would you like to know the beach swimming hours?","What time can we swim at the beach?"],
 poolDepth:[/\b(?:pool depth|kiddie pool|lalim|how deep|feet deep|ft deep|5–8 ft|5 ft)\b/i,"Gusto niyo po bang malaman kung gaano kalalim ang pools?","Gaano kalalim ang pool?","Would you like to know the pool depths?","How deep is the pool?"],
 safety:[/\b(?:lifeguards?|security guards?|bantay sa pool)\b/i,"Gusto niyo po bang malaman kung may lifeguard at security guard?","May lifeguard at security guard ba sa resort?","Would you like to know about our lifeguards and security guards?","Do you have lifeguards and security guards?"],
 grilling:[/\b(?:grilling|ihawan|mag-?ihaw|grill area)\b/i,"Gusto niyo po bang malaman kung libre ang grilling area?","May bayad ba sa grilling area ng cottage?","Would you like to know about the cottage grilling areas?","Is the cottage grilling area free?"],
 towels:[/\b(?:towels?|tuwalya)\b/i,"Gusto niyo po bang malaman kung may provided towels sa rooms?","May towels ba sa rooms?","Would you like to know if towels are provided?","Are towels provided in rooms?"],
 showers:[/\b(?:hot (?:and cold )?showers?|hot water|mainit na shower)\b/i,"Gusto niyo po bang malaman kung may hot and cold shower sa rooms?","May hot and cold shower ba sa rooms?","Would you like to know about hot and cold showers in the rooms?","Do the rooms have hot and cold showers?"],
 discounts:[/\b(?:pwd|senior citizen|3–10 years|below 3 ft|20% discount)\b/i,"Gusto niyo po bang malaman ang entrance discounts para sa bata, senior at PWD?","May entrance discount ba sa bata, senior at PWD?","Would you like to know about entrance discounts for children, seniors and PWD guests?","What entrance discounts are available for children, seniors and PWD guests?"],
 birthday:[/\b(?:birthday|celebrant|kaarawan)\b/i,"Gusto niyo po bang malaman ang birthday promo?","May birthday promo ba kayo?","Would you like to know about our birthday promotion?","Is there a birthday promo?"],
 meals:[/\b(?:free meals?|complimentary meals?|breakfast|almusal|lunch|dinner)\b/i,"Gusto niyo po bang malaman kung may free meals sa room?","May free meals ba sa rooms?","Would you like to know whether meals are included?","Are complimentary meals included in the room?"],
 bedding:[/\b(?:extra (?:bed|mattress)|additional mattress|kutson|extra bedding)\b/i,"Gusto niyo po bang malaman ang extra mattress fee?","Magkano ang extra mattress?","Would you like to know the extra mattress rate?","How much is an extra mattress?"],
 accommodationRequired:[/\b(?:entrance(?: fee)? (?:lang|only)|entrance-only|mandatory accommodation|required.*(?:room|accommodation)|accommodation.*required)\b/i,"Gusto niyo po bang malaman kung required ang accommodation booking?","Pwede ba entrance fee lang?","Would you like to know whether an accommodation booking is required?","Is accommodation booking required?"],
 rooms:[patterns.rooms,"Gusto niyo po bang makita ang mga accommodation options namin?","Anong mga accommodation meron kayo?","Would you like to see our accommodation options?","What accommodations do you have?"],
 restobar:[/\b(?:restobar|resto bar)\b/i,"Gusto niyo po bang malaman ang operating hours ng restobar?","Anong oras bukas ang restobar?","Would you like to know the restobar opening hours?","What are the restobar opening hours?"]
};
const SMART_CHOICES={
 poolDepth:["beach","safety","facilities","rooms"],beach:["poolDepth","safety","facilities","rooms"],
 grilling:["food","meals","rooms","facilities"],toiletries:["towels","showers","meals","amenities"],
 towels:["showers","bedding","meals","amenities"],showers:["towels","amenities","facilities"],
 water:["meals","towels","amenities"],generator:["facilities","contact","rooms"],
 safety:["poolDepth","beach","facilities"],accessibility:["contact","facilities"],
 bedding:["amenities","rates","schedule"],checkin:["schedule","booking","contact"],
 reschedule:["cancellation","refund","contact"],discounts:["birthday","accommodationRequired","booking"],
 birthday:["discounts","accommodationRequired","booking"],accommodationRequired:["rooms","rates","booking"],
 meals:["restobar","food","facilities"],washrooms:["showers","facilities","poolDepth"],
 balanceMethod:["booking","walkin","contact"],parking:["location","facilities","rooms"],
 food:["grilling","restobar","facilities"],pool:["poolDepth","beach","safety"],
 wifi:["towels","amenities","rooms"],pets:["facilities","food","contact"],
 store:["restobar","food","facilities"],restobar:["food","meals","facilities"]
};
function smartFollowUp(payload,{message,recentTurns=[],language,context={}}={}){
 const mode=String(payload.mode||"");
 if(!["verified_guest_facts","verified_multi_question_faq"].includes(mode))return null;
 const lang=language==="english"?"english":["taglish","tagalog"].includes(language)?"taglish":null;
 if(!lang)return null;
 const text=payload.reply.trim();
 // Only replace a known canned offer, never facts or a clarification question.
 const canned=[
  ["contact","Gusto niyo po ba ng Front Desk contact details?"],["contact","Would you like the Front Desk contact details?"],
  ["rooms","Gusto niyo po bang makita ang mga accommodation options namin?"],["rooms","Would you like to see our accommodation options?"]
 ].find(([,q])=>text.endsWith(q));
 if(!canned)return null;
 const body=text.slice(0,-canned[1].length).trimEnd();
 const topics=String(payload.inquiry_topic||"").split(",").filter(Boolean);
 const turns=Array.isArray(recentTurns)?recentTurns:[];
 const offered=new Set(turns.filter(t=>t.role==="assistant").map(t=>acceptedOffer("yes",[t])?.key).filter(Boolean));
 const asked=turns.filter(t=>t.role==="user").map(t=>t.text).join(" ");
 const saved={...context,...payload.extracted_context};
 const unknown=topics.some(t=>t.startsWith("unknown:"));
 if((unknown||topics.includes("accessibility")||topics.includes("accommodationRequired"))&&!offered.has(canned[0])&&!(canned[0]==="rooms"&&(saved.room_id||saved.room_name)))return null;
 const candidates=unknown?["contact"]:[...new Set([...topics].reverse().flatMap(t=>SMART_CHOICES[t]||[]).concat(["facilities","contact","rooms","booking"]))];
 for(const key of candidates){
  const q=SMART_OFFERS[key]?.[lang==="english"?3:1]||question(key,lang);
  const pattern=SMART_OFFERS[key]?.[0]||patterns[key];
  if(!q||offered.has(key)||topics.includes(key)||pattern?.test(body)||pattern?.test(message)||pattern?.test(asked)||
    (key==="rooms"&&(saved.room_id||saved.room_name))||
    (key==="schedule"&&(saved.slot_preference||(saved.check_in&&saved.check_out))))continue;
  return {...payload,reply:body+(mode==="verified_multi_question_faq"?"\n\n":" ")+q};
 }
 return {...payload,reply:body};
}
function closingReply(language) {
  return ({english:"You're welcome! We hope to see you at Arvic Seaside Resort.",taglish:"Walang anuman po! See you at Arvic Seaside Resort.",tagalog:"Walang anuman po! Sana ay makita namin kayo sa Arvic Seaside Resort.",spanish:"¡De nada! Esperamos verle en Arvic Seaside Resort.",mandarin:"不客气！期待您光临 Arvic Seaside Resort。",bisaya:"Walay sapayan! Hinaot magkita ta sa Arvic Seaside Resort.",japanese:"どういたしまして。ご来訪をお待ちしております。",korean:"천만에요! 방문을 기다리겠습니다.",french:"Avec plaisir ! Au plaisir de vous accueillir.",german:"Gern geschehen! Wir freuen uns auf Ihren Besuch.",arabic:"على الرحب والسعة! نتطلع إلى زيارتكم."})[language] || "You're welcome!";
}
function isClosing(message) { return terminal.test(normalize(message)); }
function acceptedOffer(message,turns) {
  if(!affirmative.test(normalize(message))) return null;
  const last=Array.isArray(turns)?turns.at(-1):null;
  if(last?.role!=="assistant") return null;
  const text=normalize(last.text);
  for(const [key,entry] of Object.entries(SMART_OFFERS))for(const [language,i] of [["taglish",1],["english",3]]){
    if(text.endsWith(normalize(entry[i])))return {key,language,message:entry[i+1]};
  }
  // Fixed natural variants used in verified facility and meal answers.
  const aliases=[
    ["rooms","taglish","Gusto niyo po bang makita ang mga accommodation options namin?","Anong mga accommodation meron kayo?"],
    ["rooms","english","Would you like to see our accommodation options?","What accommodations do you have?"],
    ["facilities","taglish","Gusto niyo po bang malaman ang iba pa naming facilities?","Ano po ang resort facilities?"],
    ["facilities","english","Would you like to know about our other facilities?","What should I know about resort facilities?"],
    ["facilities","tagalog","Gusto po ba ninyong malaman ang iba pa naming pasilidad?","Ano po ang mga pasilidad ng resort?"],
    ["facilities","bisaya","Gusto pa mo mahibalo sa ubang facilities?","Unsa ang pasilidad sa resort?"],
    ["facilities","spanish","¿Desea conocer otras instalaciones?","¿Qué debo saber sobre instalaciones del resort?"],
    ["facilities","mandarin","您想了解其他设施吗？","请介绍度假村设施？"],
    ["facilities","taglish","Gusto niyo po bang malaman ang resort facilities?","Ano po ang resort facilities?"],
    ["restobar","taglish","Gusto niyo po bang malaman ang tungkol sa restobar namin?","May restobar ba sa resort?"],
    ["restobar","english","Would you like to know about our restobar?","Do you have a restobar?"],
    ["contact","english","Would you like the Front Desk contact details?","What are the resort contact numbers?"],
    ["contact","taglish","Gusto niyo po ba ng Front Desk contact details?","Ano po ang contact number ng resort?"],
    ["contact","tagalog","Gusto po ba ninyo ang contact details ng Front Desk?","Ano po ang contact number ng resort?"],
    ["contact","english","Would you like the resort's official contact details?","What are the resort contact numbers?"],
    ["contact","taglish","Gusto niyo po bang malaman ang official contact details ng resort?","Ano po ang contact number ng resort?"],
    ["pool","english","Would you like to know about our swimming pool rules?","Is the swimming pool open at night?"],
    ["pool","taglish","Gusto niyo po bang malaman ang swimming pool rules?","Ano po ang swimming pool rules?"],
    ["booking","taglish","Gusto niyo po bang malaman ang booking process?","Paano po mag-book online?"],
    ["booking","english","Would you like to know the booking process?","How do I book online?"]
  ];
  for(const [key,language,q,inquiry] of aliases)if(text.endsWith(normalize(q)))return {key,language,message:inquiry};
  for(const key of Object.keys(TOPICS)) for(const language of LANGS) {
    const q=question(key,language);
    if(q && text.endsWith(normalize(q))) {
      const label=TOPICS[key][LANGS.indexOf(language)];
      const inquiry=key==="booking"
        ? ["How do I book online?","Paano po mag-book online?","Paano po magpareserba online?","¿Cómo reservar en línea?","怎么在线预订？","Unsaon pag-book online?"][LANGS.indexOf(language)]
        : ["What should I know about "+label+"?","Ano po ang "+label+"?","Ano po ang "+label+"?","¿Qué debo saber sobre "+label+"?","请介绍"+label+"？","Unsa ang "+label+"?"][LANGS.indexOf(language)];
      return {key,language,message:inquiry};
    }
  }
  return null;
}
// Invite a new topic when all relevant optional offers have been used.
// A generic invitation never resolves "yes" into a booking or navigation.
const openQuestions={
 english:["What else would you like to know about your stay?","Is there anything else about the resort I can help you with?"],
 taglish:["Ano pa po ang gusto niyong malaman tungkol sa stay niyo?","May iba pa po ba kayong gustong itanong tungkol sa resort?"],
 tagalog:["Ano pa po ang gusto ninyong malaman tungkol sa inyong pagbisita?","May iba pa po ba kayong tanong tungkol sa resort?"],
 spanish:["¿Qué más te gustaría saber sobre tu estancia?","¿Hay algo más sobre el resort en lo que pueda ayudarte?"],
 mandarin:["您还想了解住宿的哪些信息？","关于度假村，您还有其他问题吗？"],
 bisaya:["Unsa pa ang gusto ninyo mahibaloan bahin sa inyong stay?","Naa pa moy laing pangutana bahin sa resort?"]
};
function withFollowUp(payload,{message,recentTurns=[],language,context={}}={}) {
  if(!payload?.success || typeof payload.reply!=="string" || !payload.reply.trim()) return payload;
  let text=payload.reply.trim();
  const mode=String(payload.mode||"");
  const verified=/^(?:verified_|policy_answer|concierge_|database_fallback|reservation_context_recall)/.test(mode);
  if(payload.resort_scope_allowed===false || /^(?:resort_greeting|resort_scope_only|grounding_fallback|unverified_resort_service|unverified_resort_policy|invalid_window)$/.test(mode) || isClosing(message) || (greeting.test(normalize(message))&&!(verified&&affirmative.test(normalize(message))))) return payload;
  const lang=payload.extracted_context?.language_style || language || "taglish";
  const turns=Array.isArray(recentTurns)?recentTurns:[];
  const priorUsers=turns.filter(t=>t.role==="user").map(t=>t.text).join(" ");
  const priorAssistant=turns.filter(t=>t.role==="assistant").map(t=>normalize(t.text));
  const offered=new Set(turns.filter(t=>t.role==="assistant").map(t=>acceptedOffer("yes",[t])?.key).filter(Boolean));
  const smart=smartFollowUp(payload,{message,recentTurns,language:lang,context});
  if(smart){
    if(endQuestion.test(smart.reply))return smart;
    text=smart.reply.trim();
    payload=smart;
  }
  // Preserve every statement verbatim; move a single leading question to the end.
  // Do not rewrite multi-question replies, links, or clarification-only messages.
  const leading=text.match(/^([^\n.!。！？?؟]{1,200}[?？؟])\s+([\s\S]+)$/u);
  if(leading && !/[?？؟]/u.test(leading[2]) && /[.!。！]$/u.test(leading[2].trim()) && !/https?:\/\//i.test(leading[2])) {
    return {...payload,reply:leading[2].trim()+" "+leading[1].trim()};
  }
  // Only remove a repeated, recognized optional offer. Never remove actual
  // intake/clarification questions or a requested fact.
  if(endQuestion.test(text)){
    const offer=acceptedOffer("yes",[{role:"assistant",text}]);
    const tail=text.match(/(?:^|(?<=[.!。！\n])\s+)([^.!。！？?؟\n]+[?？؟])\s*$/u);
    if(!offer||!offered.has(offer.key)||!tail||tail.index===0)return payload;
    const body=text.slice(0,tail.index).trim();
    if(!body||/[?？؟]/u.test(body))return payload;
    text=body;
    payload={...payload,reply:body};
  }
  if(/[?？؟]/u.test(text))return payload;
  const evidence=Object.values(patterns).some(pattern=>pattern.test(text))||/₱|\b(?:php|pax|guests?|resort|pets?|dogs?|cats?)\b/iu.test(text);
  if(!verified&&!evidence)return payload;
  const topic=topicFor(payload,message) || topicFor(payload,text);
  const candidates=choices[topic] || (verified?["facilities","contact","schedule","walkin"]:[]);
  const current=normalize(message);
  const saved={...context,...payload.extracted_context};
  for(const key of candidates) {
    const q=question(key,lang);
    if(!q || offered.has(key) || patterns[key]?.test(current) || patterns[key]?.test(priorUsers) || patterns[key]?.test(text) ||
       priorAssistant.some(t=>t.includes(normalize(q))) ||
       (key==="schedule" && (saved.slot_preference || (saved.check_in && saved.check_out))) ||
       (key==="rooms" && (saved.room_id || saved.room_name))) continue;
    return {...payload,reply:text+" "+q};
  }
  if(verified&&evidence&&!/https?:\/\//i.test(text)){
    const q=openQuestions[lang]?.find(q=>!priorAssistant.some(t=>t.includes(normalize(q))));
    if(q)return {...payload,reply:text+" "+q};
  }
  return payload;
}
// UI-only suggestions derived from exact known questions, never model
// supplied actions or arbitrary links. Clicking submits ordinary chat text.
function withQuickReplies(payload,{message}={}){
 if(!payload?.success||typeof payload.reply!=="string"||payload.resort_scope_allowed===false||
   /^(?:resort_greeting|resort_scope_only|grounding_fallback|invalid_window)$/.test(String(payload.mode||""))||isClosing(message))return payload;
 const text=normalize(payload.reply),mode=String(payload.mode||"");
 const lang=payload.extracted_context?.language_style;
 const local=lang==="taglish"||lang==="tagalog";
 if(!local&&lang!=="english")return payload;
 const choice=(label,message)=>({label,message});
 let quick=[];
 if(mode==="verified_budget_recommendation"&&
   /(?:day tour or overnight for your accommodation budget|day tour o overnight po ba para sa accommodation budget ninyo)\?$/.test(text)){
   quick=[choice("Day Tour","Day Tour"),choice("Overnight","Overnight")];
 }else if(mode==="verified_budget_recommendation"&&
   /(?:which accommodation type fits your budget search|room, cottage, o function area po ba para sa budget ninyo)\?$/.test(text)){
   quick=[choice("Room","Room"),choice("Cottage","Cottage"),choice("Function area","Function area")];
 }else if(mode==="verified_live_availability"&&
   /(?:would you prefer day tour, overnight, or a day\/night extended stay|day tour, overnight, o day\/night extended stay po ang gusto ninyo)\?$/.test(text)){
   quick=[choice("Day Tour","Day Tour"),choice("Overnight","Overnight"),choice("Day Extended","Day Extended"),choice("Night Extended","Night Extended")];
 }else if(mode==="verified_live_availability"&&
   /(?:for the extended stay, would you prefer a morning or evening check-in|para sa extended stay, morning o evening check-in po ang gusto ninyo)\?$/.test(text)){
   quick=[choice("Morning","Morning"),choice("Evening","Evening")];
 }else{
   const offer=acceptedOffer("yes",[{role:"assistant",text:payload.reply}]);
   // Use a full, recognized resort inquiry rather than a bare "yes", so
   // a stale or modified conversation cannot redirect the user's request.
   if(offer){
     const labels={location:"Location",parking:"Parking",pool:"Pool rules",food:"Food & corkage",wifi:"Room Wi-Fi",entrance:"Entrance fees",schedule:"Stay schedules",refund:"Refund process",contact:"Contact details",payment:"Payment options",booking:"Booking process",rooms:"Accommodation options",amenities:"Amenities",rates:"Accommodation rates",facilities:"Resort facilities",walkin:"Walk-in policy",cancellation:"Cancellation policy",beach:"Beach hours",poolDepth:"Pool depths",safety:"Safety",grilling:"Grilling area",towels:"Towels",showers:"Showers",discounts:"Entrance discounts",birthday:"Birthday promo",meals:"Meals",bedding:"Extra mattress",accommodationRequired:"Booking requirement",restobar:"Restobar hours"};
     quick=[choice(labels[offer.key]||(local?"Oo, pakisabi":"Yes, please"),offer.message),choice(local?"Hindi muna":"Not now",local?"Hindi na po":"Not now")];
   }
 }
 return quick.length?{...payload,quick_replies:quick}:payload;
}
module.exports={withFollowUp,acceptedOffer,isClosing,closingReply,question,withQuickReplies};
