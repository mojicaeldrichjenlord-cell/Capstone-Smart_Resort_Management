"use strict";
/*
 * AI-47 | Source-of-truth response safeguards.
 * These helpers are pure: no API calls, database writes, credentials or billing.
 * Admin-managed accommodation prices and the verified resort policy knowledge
 * are the only sources for factual monetary claims; never trust conversation
 * history as rate evidence. The secure booking/payment page remains final.
 */
const UNKNOWN_REPLIES = Object.freeze({
  english: "Sorry, that information isn't confirmed in our current resort records. Would you like the Front Desk contact details?",
  tagalog: "Pasensya na po, wala pang kumpirmadong detalye tungkol diyan sa kasalukuyang records ng resort. Gusto po ba ninyo ang contact details ng Front Desk?",
  taglish: "Pasensya na po, hindi pa confirmed sa current resort records yung information na 'yan. Gusto niyo po ba ng Front Desk contact details?",
  bisaya: "Pasayloa ko, wala pa na nakumpirma sa kasamtangang records sa resort. Gusto nimo nga ihatag nako ang contact details sa Front Desk?",
  spanish: "Lo siento, esa información no está confirmada en los registros actuales del resort. ¿Quieres los datos de contacto de recepción?",
  mandarin: "抱歉，度假村目前的记录中没有已核实的相关信息。您需要前台的联系方式吗？",
  japanese: "申し訳ありません。その情報は現在のリゾートの記録では確認できません。フロントの連絡先をご案内しましょうか？",
  korean: "죄송합니다. 현재 리조트 기록에서 해당 정보를 확인할 수 없습니다. 프런트 데스크 연락처를 알려드릴까요?",
  french: "Désolé, cette information n'est pas confirmée dans les dossiers actuels du complexe. Souhaitez-vous les coordonnées de la réception ?",
  german: "Entschuldigung, diese Information ist in unseren aktuellen Resort-Unterlagen nicht bestätigt. Möchten Sie die Kontaktdaten der Rezeption?",
  arabic: "عذرًا، هذه المعلومة غير مؤكدة في سجلات المنتجع الحالية. هل ترغب في معلومات التواصل مع الاستقبال؟",
});


// A genuinely underspecified resort inquiry deserves ONE simple follow-up,
// rather than a guess, a scripted multi-question form or an off-topic refusal.
// No model tokens or database queries are needed for these bare prompts.
function clarifyAmbiguousResortQuestion(message, language = "english") {
  const text = String(message || "").normalize("NFKC").trim().toLowerCase()
    .replace(/[?!。！？.,]+$/gu, "").trim();
  const price = /^(?:magkano|hm|how\s+much|what(?:'s|\s+is)\s+(?:the\s+)?price|price|presyo|tagpila|pila\s+(?:ang\s+)?presyo)(?:\s+po|\s+please|\s+pls)?$/iu.test(text);
  const suggestion = /^(?:ano(?:ng)?\s+ma-?suggest\s+mo|ano\s+ma-?recommend\s+mo|what\s+do\s+you\s+recommend|any\s+recommendation|recommend\s+something|suggest\s+something|unsa\s+imong\s+ma-?recommend)(?:\s+po|\s+please|\s+pls)?$/iu.test(text);
  if (!price && !suggestion) return null;
  const replies = suggestion ? {
    english: "Sure! How many guests are you booking for?",
    tagalog: "Sige po! Ilan po kayong bisita?",
    taglish: "Sure po! Ilan po kayong guests?",
    bisaya: "Sige! Pila mo kabuok nga guests?",
    spanish: "¡Claro! ¿Para cuántas personas buscas alojamiento?",
    mandarin: "当然可以！请问有几位客人？",
  } : {
    english: "Which accommodation would you like the rate for?",
    tagalog: "Aling accommodation po ang gusto ninyong malaman ang presyo?",
    taglish: "Aling room o cottage po ang gusto niyong malaman ang rate?",
    bisaya: "Unsang kwarto o cottage ang gusto ninyong pangutan-on og presyo?",
    spanish: "¿De qué alojamiento quieres saber el precio?",
    mandarin: "您想了解哪间客房或哪种住宿的价格？",
  };
  return replies[language] || replies.english;
}

function unknownRecordReply(language = "english") {
  return UNKNOWN_REPLIES[language] || UNKNOWN_REPLIES.english;
}

// Only one clearly unknown resort service. Multi-topic questions must be
// answered with verified facts PLUS an explicit unknown qualifier by Gemini.
function matchUnverifiedServiceQuestion(message) {
  const text = String(message || "").normalize("NFKC").trim().toLowerCase();
  if (!text || text.length > 240) return null;
  const topics = [
    ["promotions", /\b(?:promos?|promo\s+codes?|vouchers?|coupons?|special\s+offers?|discount\s+codes?|promociones?|descuentos?|promosyon)\b/i],
    ["transport", /\b(?:shuttle|airport\s+transfer|pick[\s-]?up\s+service|sund[oô]|hatid\s+service|van\s+transfer|transporte\s+gratuito)\b/i],
    ["recreation", /\b(?:kayaks?|jet\s+skis?|boat\s+rentals?|parasailing|banana\s+boat|scuba\s+diving)\b/i],
    ["other", /\b(?:lifeguards?|security\s+guards?|cctv\s+coverage|wheelchair\s+accessibility|ev\s+chargers?|pet\s+deposits?)\b/i],
  ].filter(([,re]) => re.test(text));
  if (topics.length !== 1) return null;
  // Don't intercept a question with a separate clearly verified topic.
  if (/\b(?:rates?\s+for\s+(?:rooms?|cottages?)|room\s+price|free\s+parking|paypal|downpayment|check[\s-]?in|check[\s-]?out|booking\s+status|refund)\b/i.test(text)) return null;
  return topics[0][0];
}

// Verify any literal PHP currency claims against current DB numeric rates.
// We do NOT validate currency against previous turns, guesses, user budget or
// model-generated examples. Other, non-currency facts remain governed by the
// strict evidence-only prompt and deterministic FAQ/DB fast paths.
function extractPesoAmounts(text) {
  const values = [];
  const raw = String(text || "");
  // Accept common peso spellings and shorthand, but not a bare guest
  // count, date or time. Match full decimals rather than truncating them.
  const regex = /(?:₱\s*|\b(?:PHP|PhP|P)\s*)(\d[\d,]*(?:\.\d+)?)(?:\s*([kK])\b)?|(?<![\w.,])(\d[\d,]*(?:\.\d+)?)(?:\s*([kK])\b)?\s*(?:pesos?|PHP|PhP)\b/gi;
  for (const m of raw.matchAll(regex)) {
    const value = Number((m[1]||m[3]).replace(/,/g, "")) * ((m[2]||m[4])?1000:1);
    if (Number.isFinite(value) && value >= 0) values.push(value);
  }
  return values;
}

function verifiedMoneyAmounts(records = [], approvedPolicyText = "") {
  const amounts = new Set(extractPesoAmounts(approvedPolicyText).map(n => n.toFixed(2)));
  const keys = ["day_price", "overnight_price", "extended_price",
    "accommodation_total", "total_price", "total_amount",
    "required_downpayment", "paid_amount", "remaining_balance"];
  for (const record of records.filter(Boolean)) {
    for (const key of keys) {
      const raw = record[key];
      if (raw == null || String(raw).trim() === "") continue;
      const amount = Number(raw);
      if (!Number.isFinite(amount) || amount <= 0) continue;
      amounts.add(amount.toFixed(2));
      amounts.add((Math.round(amount * 50) / 100).toFixed(2)); // 50% deposit
    }
  }
  return amounts;
}

function guardUnsupportedPesoClaims(reply, { language = "english", records = [], policyText = "" } = {}) {
  const text = String(reply || "").trim();
  if (!text) return unknownRecordReply(language);
  const amounts = extractPesoAmounts(text);
  if (!amounts.length) return text;
  const verified = verifiedMoneyAmounts(records, policyText);
  if (amounts.some(n => !verified.has(n.toFixed(2)))) {
    return unknownRecordReply(language);
  }
  return text;
}

// Only the booking/payment endpoint can create a reservation or accept a
// payment. Model-generated success claims are never evidence of a write.
function unsupportedTransactionClaim(text){
 const sentences=String(text||"").split(/(?<=[.!?。！？])\s+|\n+/);
 const negated=/\b(?:not|never|cannot|can't|can’t|no|hindi|walang|wala pang|not yet|if|once|after|when|until)\b/i;
 const claim=/\b(?:(?:your|the) (?:booking|reservation|payment|refund) (?:is|has been|was) (?:successfully )?(?:confirmed|completed|processed|received|approved|paid|refunded|cancelled|canceled)|(?:i|we) (?:have )?(?:successfully )?(?:booked|reserved|confirmed|processed|cancelled|canceled|refunded) (?:your|the) (?:room|booking|reservation|payment|refund)|(?:booking|reservation|payment|refund) (?:confirmed|successful|completed)|(?:confirmed|approved|processed|cancelled|canceled|paid|refunded) na (?:po )?(?:ang|yung|iyong) (?:booking|reservation|payment|refund)|(?:naka-book|nakapag-book|na-book|na-reserve|na-confirm|nakumpirma|na-process|na-refund|nakansela|nabayaran) na (?:po )?(?:ang|yung|iyong|kayo|ninyo|niyo|na))\b/i;
 return sentences.some(s=>{const m=claim.exec(s);return m&&!negated.test(s.slice(Math.max(0,m.index-45),m.index));});
}
function unsupportedAvailabilityClaim(text,verifiedAvailability){
 if(verifiedAvailability)return false;
 const sentences=String(text||"").split(/(?<=[.!?。！？])\s+|\n+/);
 return sentences.some(s=>{
   const m=/\b(?:guaranteed (?:availability|room availability|booking)|(?:availability|room availability|slot availability) (?:is |has been )?confirmed|(?:room|cottage|slot|accommodation) is definitely available|(?:confirmed|verified) na (?:po )?(?:ang|yung) availability|sure na (?:po )?(?:available|bakante))\b/i.exec(s);
   return m&&!/\b(?:not|never|cannot|can't|no|hindi|wala pang|if|once|until)\b/i.test(s.slice(Math.max(0,m.index-45),m.index));
 });
}
// Validate explicit named-room single-slot quotes against THAT record, not
// just another room's equal numeric rate. Compound quotes remain governed
// by the existing money guard and source-only prompt.
function unsupportedNamedRate(text,records=[]){
 const rooms=records.filter(r=>r&&typeof (r.room_name||r.name)==="string"&&(r.room_name||r.name).trim().length>=5);
 for(const sentence of String(text||"").split(/\n+|(?<=[!?。！？])\s+|\.(?=\s+[A-Z]|$)/)){
   const lowered=sentence.toLowerCase();
   const matched=rooms.filter(r=>lowered.includes(String(r.room_name||r.name).toLowerCase()));
   const names=new Set(matched.map(r=>String(r.room_name||r.name).toLowerCase()));
   const amounts=extractPesoAmounts(sentence);
   if(names.size!==1||amounts.length!==1||/\b(?:deposit|downpayment|down payment|balance|50%|half|total|budget|discount|entrance|per guest|per person|mattress|extra bed)\b/i.test(sentence))continue;
   const slotKeys=[[/\b(?:day tour|day rate|day price|daytime)\b/i,"day_price"],[/\b(?:overnight|night rate|night price|nightly)\b/i,"overnight_price"],[/\b(?:extended|22 hours?|23 hours?)\b/i,"extended_price"]].filter(([re])=>re.test(sentence));
   if(slotKeys.length!==1)continue;
   const key=slotKeys[0][1];
   if(!matched.some(r=>Number(r[key])>0&&Number(r[key]).toFixed(2)===amounts[0].toFixed(2)))return true;
 }
 return false;
}
function guardGroundedModelReply(reply,{language="english",records=[],policyText="",verifiedAvailability=false}={}){
 const text=guardUnsupportedPesoClaims(reply,{language,records,policyText});
 if(text!==String(reply||"").trim())return text;
 if(unsupportedTransactionClaim(text)||unsupportedAvailabilityClaim(text,verifiedAvailability)||unsupportedNamedRate(text,records))return unknownRecordReply(language);
 return text;
}

module.exports = {
  unknownRecordReply, clarifyAmbiguousResortQuestion, matchUnverifiedServiceQuestion, extractPesoAmounts,
  verifiedMoneyAmounts, guardUnsupportedPesoClaims, guardGroundedModelReply,
};
