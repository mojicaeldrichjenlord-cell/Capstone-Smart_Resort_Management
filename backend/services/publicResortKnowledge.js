"use strict";
const {isUnderThreeEntranceInquiry,confirmedGuestFactsBody}=require("../controllers/ai/aiConfirmedGuestFacts");
const {REGULAR_RATES,CURRENT_DISCOUNT_PERCENT,getEntranceRates}=require("../utils/entrancePricing");

// Public resort facts only. Existing resort_settings is numeric; these keys
// are intentionally separate from staff-adjustable extra guest pricing.
// The baseline values mirror the deployed booking/payment rules. If a value
// drifts from those rules, do not advertise a conflicting policy or fee.
const DEFAULTS = Object.freeze({
  public_pool_beach_day: REGULAR_RATES.pool_beach.day,
  public_pool_beach_night: REGULAR_RATES.pool_beach.overnight,
  public_beach_only_day: REGULAR_RATES.beach_only.day,
  public_beach_only_night: REGULAR_RATES.beach_only.overnight,
  public_damage_responsibility: 1,
  public_onsite_balance_cash_only: 1,
  public_online_downpayment_pct: 50,
  public_no_reschedule: 1,
  public_cancellation_hours: 24,
  public_manual_refund: 1,
  public_payment_hold_minutes: 30,
  public_advance_booking_days: 2,
  // New policy keys; legacy fixed-rate settings are retained in the DB but no longer advertised.
  public_entrance_discount_pct: CURRENT_DISCOUNT_PERCENT,
  public_online_full_payment_pct: 100,
  public_online_id_discount_allowed: 1,
  public_child_min_age: 3,
  public_child_max_age: 10,
  public_child_min_height_ft: 3,
  public_child_max_height_ft: 4,
  public_entrance_only_allowed: 0,
  public_free_parking: 1,
  public_no_corkage: 1,
  public_pets_allowed: 0,
  public_room_wifi_only: 1,
  public_resort_open_hours: 24,
  public_succeeding_day_entrance_fee: 100,
  public_walkin_same_day_only: 1,
  public_walkin_full_payment_pct: 100,
  public_walkin_cash_wallet_allowed: 1,
  public_messenger_initial_dp_pct: 50,
  public_messenger_full_payment_allowed: 1,
  public_wallet_reference_proof_required: 1,
  public_fixed_schedule: 1,
  public_extended_max_days: 5,
  public_combined_capacity_limit: 1,
  public_paypal_capture_required: 1,
});
const KEYS = Object.keys(DEFAULTS);
const marks = KEYS.map(() => "?").join(",");
async function initializePublicKnowledge(executor) {
  // Idempotent additive data migration; never overwrite an existing setting.
  await executor.query(
    "INSERT INTO resort_settings (setting_key, setting_value) VALUES " +
    KEYS.map(() => "(?,?)").join(",") +
    " ON DUPLICATE KEY UPDATE setting_key = resort_settings.setting_key",
    KEYS.flatMap(key => [key, DEFAULTS[key]]),
  );
}
async function readPublicKnowledge(executor) {
  const [rows] = await executor.query(
    "SELECT setting_key, setting_value FROM resort_settings WHERE setting_key IN (" + marks + ")",
    KEYS,
  );
  const data = Object.create(null);
  for (const row of rows) {
    const key = row.setting_key;
    if (!Object.hasOwn(DEFAULTS, key) || row.setting_value === null || row.setting_value === "") continue;
    const value = Number(row.setting_value);
    // These policies/rates are fixed by the deployed workflows. A direct
    // database edit alone must not promise a fee/payment the UI cannot honor.
    if (Number.isFinite(value) && value === DEFAULTS[key]) data[key] = value;
  }
  return data;
}

const normalized = s => String(s || "").normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
// General requests for the published booking-policy list are not facility FAQs.
// Keep this narrow so specific policies, booking records, and unrelated topics
// retain their own routes.
function isPolicyOverviewQuestion(message) {
  const q=normalized(message).replace(/’/g,"'").replace(/[?!.]+$/g,"").replace(/\bpo\b/g," ").replace(/\s+/g," ").trim();
  const noun="(?:polic(?:y|ies)|rules(?: and regulations)?|regulations|patakaran|important reminders|booking reminders)";
  const subject="(?:arvic(?: seaside(?: beach resort(?: and hotel)?)?)?|resort|site|website|booking|reservation)";
  const phrase="(?:(?:all|the|your|our|lahat ng|lahat|ang|yung|mga)\\s+)*(?:"+subject+"(?:'s)?\\s+)?"+noun+"(?:\\s+(?:ng|sa|of|at|for|about|regarding|nila|natin)\\s+(?:the |ang )?"+subject+")?(?:\\s+(?:nyo|niyo|ninyo|kayo|namin|before booking|bago mag-book))?";
  const prefix="(?:(?:ano(?:[ -]+ano)?|anong|anu|what(?: are| is)?|which|list|show(?: me)?|tell me(?: about)?|give me|explain|pakilista|paki-list|paki-explain|can you (?:list|show me|tell me(?: about)?|explain))\\s+)?(?:please\\s+)?";
  return new RegExp("^"+prefix+phrase+"$","i").test(q) ||
    /^(?:what (?:should|do) i (?:know|need to know) before booking|ano (?:ang )?dapat kong malaman bago mag-book)$/i.test(q);
}
function isDiscountAmountFollowUp(message){
  const q=normalized(message).replace(/[?!.]+$/g,"").replace(/\bpo\b/g," ").replace(/\s+/g," ").trim();
  return /^(?:(?:so|then|at|and)\s+)?(?:gaano (?:kalaki|karami)|magkano|ilang (?:percent|porsyento)|how much|what (?:percentage|percent|amount))\s+(?:(?:ang|yung|the|is|is the|is your|ng)\s+)?(?:discount|bawas|off)(?:\s+(?:nya|niya|ninyo|nyo|niyo|rate))?$/i.test(q);
}
function publicKnowledgeIntent(message,recentTurns=[]) {
  const q = normalized(message);
  if (!q || q.length > 650) return null;
  // Never treat a request about a particular transaction or booking as a
  // generic public policy; use the authenticated reservation flow instead.
  if (/\b(?:dec|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov)-\d{1,2}-\d+\b|\b(?:payment|refund|reservation|booking)\s+status\b|\b(?:transaction|capture|order|reservation)\s+id\b/i.test(q)) return null;
  if(isDiscountAmountFollowUp(q)){
    // Use only the most recent relevant user question, never fees from an
    // assistant message or stale accommodation context.
    const previous=(Array.isArray(recentTurns)?recentTurns:[]).filter(t=>t?.role==="user").slice(-3).reverse().find(t=>!isDiscountAmountFollowUp(t.text));
    const prior=previous&&publicKnowledgeIntent(previous.text);
    const special=prior?.find(t=>t.kind==="discount");
    if(special)return [{...special,amountOnly:true}];
    if(prior?.some(t=>t.kind==="policies"||t.kind==="idDiscount"||(t.kind==="publishedPolicy"&&["onsite","discount"].includes(t.id))))return [{kind:"discount",type:"both",slots:["day","night"],amountOnly:true}];
    if(!previous)return [{kind:"discount",type:"both",slots:["day","night"],amountOnly:true}];
  }
  if (isPolicyOverviewQuestion(q)) return [{kind:"policies"}];
  // The section headings are also valid standalone questions. Answer the
  // full corresponding published policy, instead of guessing a facility FAQ.
  const heading=q.replace(/[?!.]+$/g,"").replace(/\bpo\b/g," ").replace(/\s+/g," ").trim()
    .replace(/^(?:(?:what (?:is|are)|ano|anong|tell me about|explain)\s+)(?:(?:the|ang|yung|mga)\s+)*/i,"")
    .replace(/\s+(?:policy|rules|nyo|niyo|ninyo)$/i,"");
  const headings={"advance booking":"advance","entrance admission":"entranceAdmission","entrance-only admission":"entranceAdmission","email notifications":"notifications","email notification":"notifications","booking emails":"notifications","booking email":"notifications","check-in reminder":"notifications","check in reminder":"notifications","stay schedule":"schedule","guest capacity":"capacity","online payment":"onlinePayment","entrance discount":"discount","id discount":"discount","30-minute payment hold":"hold","30 minute payment hold":"hold","no reschedule":"reschedule","24-hour cancellation":"cancel","24 hour cancellation":"cancel","refund":"refund","onsite payment":"onsite","on-site payment":"onsite","walk-in and messenger reservations":"walkinMessenger","walk in and messenger reservations":"walkinMessenger","additional charges":"charges"};
  // Existing explicit refund questions still use their original route.
  if(Object.hasOwn(headings,heading)&&heading!=="refund")return [{kind:"publishedPolicy",id:headings[heading]}];
  const topics = [];
  // Public notification workflow, never a claim about an individual email's delivery.
  if (/\b(?:email notifications?|booking emails?|confirmation emails?|cancellation emails?|check[ -]?in reminder)\b/i.test(q) &&
      /\b(?:booking|reservation|confirmation|cancel(?:lation|led)?|check[ -]?in|notification)\b/i.test(q))
    topics.push({kind:"publishedPolicy",id:"notifications"});
  if (isUnderThreeEntranceInquiry(q)) topics.push({kind:"underThree"});
  const amount = /\b(?:magkano|how much|how many|rate|rates|price|prices|cost|fee|fees|bayad|presyo|charge|charges)\b/.test(q);
  const entrance = /\b(?:entrance|admission|entry fee|pasok|pagpasok)\b/.test(q);
  const namedProperty = /\b(?:family room|single room|double room|function area|pavilion|cottage|nipa hut|pool shade|big shade|small shade|kubo|accommodation|room)\b/.test(q);
  const freeOrDiscount = /\b(?:free|libre|included|inclusion|kasama|discount|pwd|senior|kids|children|bata|birthday)\b/.test(q);
  const facility = /\b(?:pool|beach|swimming|dagat)\b/.test(q);
  // New bookings use the shared 20% entrance policy. Detect eligible groups in supported languages.
  const qualifiedGuest=/\b(?:pwd|senior(?: citizens?)?|kids?|children|child|bata|batang|disabilit(?:y|ies)|disabled|personas? con discapacidad|niñ[oa]s?|adultos? mayores?)\b/iu.test(q)||/儿童|小孩|孩子|老人|长者|老年人|残疾|残障/u.test(q);
  const discountCue=/\b(?:discounts?|special rates?|reduced rates?|off|descuentos?|tarifas? especiales?)\b/iu.test(q)||/优惠|折扣|特价|减免/u.test(q);
  const spanishOrChineseFee=/\b(?:cu[aá]nto|entrada|precio|tarifa|costo)\b/iu.test(q)||/门票|入场费|价格|多少钱|收费/u.test(q);
  const birthdayInquiry=/\b(?:birthday|celebrant|kaarawan|cumpleaños)\b/iu.test(q)||/生日/u.test(q);
  const explicitFlatPercent=/\b20\s*%\s*(?:discount|off)\b/i.test(q);
  const specialIntent=!birthdayInquiry && ((qualifiedGuest && (entrance||amount||discountCue||spanishOrChineseFee||/\b(?:eligible|eligibility|height|age|edad|altura)\b/.test(q)) && (!namedProperty||entrance||spanishOrChineseFee)) || (entrance&&discountCue) || explicitFlatPercent);
  const idCue=/\b(?:id\b|ids\b|identity card|identification card)/i.test(q);
  const photoCue=/\b(?:upload|picture|photo|camera|scan|recogniz\w*|verif\w*|front|back|kuha|kunan|larawan|litrato|paano|how|fake|peke|legit|doble|duplicate)\b/i.test(q);
  const priorId=(Array.isArray(recentTurns)?recentTurns:[]).filter(t=>t?.role==="user").at(-1);
  const idContext=priorId&&publicKnowledgeIntent(priorId.text)?.some(t=>["idDiscount","discount"].includes(t.kind));
  if (!birthdayInquiry && ((idCue&&(qualifiedGuest||discountCue||/\b(?:booking|entrance|100\s*%)/i.test(q))&&(photoCue||discountCue)) ||
      (idContext&&photoCue&&/\b(?:id|camera|upload|scan|front|back|picture|photo|fake|peke|doble)\b/i.test(q)))) topics.push({kind:"idDiscount"});
  const onlineChoice=!namedProperty && !/\b(?:facebook|messenger|walk[ -]?in|loan|tuition|bill|installment|shopping|subscription)\b/i.test(q) &&
    ((/\b(?:online|website|paypal)\b/i.test(q) && /\b(?:payment options?|payment methods?|full payment|pay in full|bayad nang buo|buong bayad|pay half)\b|(?:100|50)\s*%/i.test(q)) ||
      (/\b(?:full payment|pay in full|pay full|bayad nang buo|buong bayad)\b|100\s*%/i.test(q) && /\b(?:pwede|puwede|can|allowed|option|booking|reservation|need|required|kailangan|pay|payment)\b/i.test(q)));
  if (onlineChoice&&!topics.some(t=>t.kind==="idDiscount")&&!/\b(?:my|aking|status)\s+(?:payment|booking|reservation)\b/i.test(q)) topics.push({kind:"onlineOptions"});
  const wantsAdult=/\b(?:adults?|regular rate|standard rate|adultos?)\b/iu.test(q)||/成人/u.test(q);
  const chooseEntrance=()=>{
    const beachOnly=/\b(?:beach\s*(?:only|lang|lamang)|dagat\s*(?:lang|lamang)|only\s+(?:the\s+)?beach|solo\s+(?:la\s+)?playa)\b/iu.test(q)||/仅海滩|只去海滩/u.test(q);
    const pool=/\b(?:pool|swimming|piscina)\b/iu.test(q)||/泳池|游泳池/u.test(q);
    const beach=/\b(?:beach|dagat|playa)\b/iu.test(q)||/海滩|沙滩/u.test(q);
    const type=beachOnly&&pool?"both":beachOnly?"beach_only":pool?"pool_beach":beach?"beach_only":"both";
    const day=/\b(?:day|daytour|umaga|araw|daytime|morning|día|diurno)\b/iu.test(q)||/白天|日间/u.test(q);
    const night=/\b(?:night|overnight|gabi|gabing|evening|noche|nocturno)\b/iu.test(q)||/晚上|夜间|过夜/u.test(q);
    return {type,slots:day&&!night?["day"]:night&&!day?["night"]:["day","night"]};
  };
  const succeedingDay = /\b(?:succeeding|subsequent|additional|extra|second|2nd|third|3rd)\s+days?\b|\b(?:pangalawang|ikalawang|ikatlong)\s+(?:araw|day)\b|\b(?:following|next|sunod na|susunod na)\s+(?:day|araw)\s+(?:of (?:our |the |my )?stay|ng stay|namin sa stay)\b/.test(q) &&
      (entrance || facility);
  if (succeedingDay) topics.push({kind:"succeedingEntrance"});
  if (!succeedingDay && (!specialIntent || wantsAdult) && amount && (entrance || (facility && !namedProperty)) &&
      !(namedProperty && (freeOrDiscount || /\b(?:room|cottage|pavilion|accommodation)\s+(?:rate|price|cost)\b/.test(q))) && !/\b(?:total|all.in|overall|package total|subtotal|estimate)\b/.test(q) &&
      !/\b(?:free entrance pax|entrance only|entrance lang|entrance fee lang)\b/.test(q)) {
    topics.push({kind:"entrance",...chooseEntrance()});
  }
  if (/\b(?:damag(?:e|ed|es)|broken|breakage|break|nasira|masira|nabasag|mabasag|nawala|mawala|stain(?:ed|s)?|namantsahan|mamantsahan|missing items|lost items)\b/.test(q) &&
      /\b(?:room|kwarto|kuwarto|property|towel|towels|sheets|items|item|charge|charges|fee|fees|pay|paid|bayad|babayaran|bayaran|guest|namin|kami|resort)\b/.test(q))
    topics.push({kind:"damage"});
  if (/\b(?:remaining|natitirang|balance|balanse|other half|second half|kulang na bayad)\b/.test(q) &&
      /\b(?:cash|gcash|maya|paypal|card|payment method|payment option|payment|paano|where|how|saan|bayaran|babayaran|magbayad)\b/.test(q) &&
      !/\b(?:how much|magkano|ilan|receipt|reference|status)\b/.test(q) &&
      !/\b(?:facebook|messenger|walk[ -]?in)\b/.test(q)) topics.push({kind:"balance"});
  if (/\breschedul(?:e|ed|ing)|\b(?:change|move|modify|adjust|lipat|ilipat|palitan|baguhin)\b.{0,45}\b(?:booking|reservation|date|petsa|schedule|time slot)\b/.test(q)) topics.push({kind:"reschedule"});
  if (/\b(?:cancel(?:lation|led|ing)?|kansela|ikansela|magcancel|i-cancel|mag-cancel)\b/.test(q) &&
      !/\b(?:payment|checkout)\s+cancel/.test(q)) topics.push({kind:"cancel",after:/\b(?:after|lagpas|lampas|beyond|more than|past)\s+(?:the\s+)?24\b/.test(q)});
  if (/\b(?:refund|refunded|refunds|ibabalik|mababalik)\b/.test(q) && !/\b(?:cashback|refund status)\b/.test(q)) topics.push({kind:"refund"});
  if (/\b(?:payment hold|holding time|hold expired|expired hold|30\s*(?:minute|minuto)|payment timer)\b/.test(q)) topics.push({kind:"hold"});
  if (/\b(?:advance booking|book in advance|days in advance|advance reservation|ilang araw.*(?:book|reserve)|(?:book|reserve).*ilang araw)\b/.test(q)) topics.push({kind:"advance"});
  if (/\b(?:downpayment|down payment|deposit|paunang bayad)\b/.test(q) &&
      /\b(?:percentage|percent|ilang percent|ilang porsyento|50\s*%|how much|magkano|required|kailangan)\b/.test(q) &&
      !namedProperty && !/₱|\b(?:php|pesos?)\s*\d/.test(q) && !/\b(?:facebook|messenger|walk[ -]?in)\b/.test(q)) topics.push({kind:"downpayment"});
  if (specialIntent && !succeedingDay && !isUnderThreeEntranceInquiry(q) && !topics.some(t=>t.kind==="idDiscount")) topics.push({kind:"discount",...chooseEntrance()});
  if (/\bwalk[ -]?in\b/.test(q) && /\b(?:cash|gcash|maya|payment|pay|bayad|magbayad|deposit|full|same.day|today|tomorrow|advance|how|paano|pwede|puwede)\b/.test(q) &&
      !/\b(?:available|availability|vacancy)\b/.test(q)) topics.push({kind:"walkin"});
  if (/\b(?:facebook|messenger)\b/.test(q) && /\b(?:reservation|booking|reserve|book|payment|pay|gcash|maya|bayad|deposit|downpayment|down payment)\b/.test(q)) topics.push({kind:"messenger"});
  if (/\b(?:stay duration|how many days.*stay|ilang araw.*stay|ilang araw.*(?:tuloy|matutuloy)|maximum stay|extended stay|extend.*days|22.hours?|23.hours?|custom time slot|choose.*check.in time|fixed schedule)\b/.test(q) &&
      !/\b(?:available|availability|vacancy|room rate|room price|magkano|how much)\b/.test(q)) topics.push({kind:"schedule"});
  if (/\b(?:exceed|more than|over|lagpas|lampas|sobra|combined|combine|total)\b.{0,45}\b(?:capacity|pax|guests|guest count|tao)\b|\b(?:capacity|guest count)\b.{0,35}\b(?:exceed|more than|over|lagpas|lampas|sobra|combined|limit)\b/.test(q) &&
      !/\b(?:available|availability|vacancy)\b/.test(q)) topics.push({kind:"capacity"});
  if (/\b(?:paypal|online payment)\b/.test(q) && /\b(?:when.*confirmed|automatic(?:ally)? confirm|successful payment|capture|proof upload|upload.*(?:receipt|proof)|payment screenshot|confirmation)\b/.test(q) &&
      !/\b(?:my|aking)\s+(?:payment|booking|reservation)\b/.test(q)) topics.push({kind:"confirmation"});
  if (/\b(?:entrance(?: fee)? (?:only|lang|lamang|na lang)|(?:only|just) (?:the )?entrance(?: fee)?|without (?:an? )?(?:booking|accommodation)|no accommodation)\b/.test(q)) topics.push({kind:"entranceOnly"});
  if (/\bparking\b/.test(q) && /\b(?:free|libre|bayad|fee|fees|charge|charges|magkano|how much)\b/.test(q)) topics.push({kind:"parking"});
  if (topics.some(t=>t.kind==="parking") && entrance && /\b(?:free|libre)\b/.test(q) &&
      !topics.some(t=>["entrance","entranceOnly","discount","idDiscount"].includes(t.kind))) topics.push({kind:"entranceCharge"});
  if (/\bcorkage\b/.test(q)) topics.push({kind:"corkage"});
  if (/\b(?:pet|pets|dog|dogs|cat|cats|aso|pusa)\b/.test(q) && /\b(?:allowed|allow|puwede|pwede|bring|dalhin|makapasok|pet friendly)\b/.test(q)) topics.push({kind:"pets"});
  if (!namedProperty && /\b(?:wi-fi|wifi|internet)\b/.test(q) && !/\b(?:speed|password|mbps|signal)\b/.test(q) && /\b(?:free|libre|meron|may|available|offer)\b/.test(q)) topics.push({kind:"wifi"});
  if (/\b(?:resort|kayo)\b/.test(q) && /\b(?:opening hours|operating hours|open 24|24\/7|what time.*open|anong oras.*bukas)\b/.test(q)) topics.push({kind:"hours"});
  return topics.length ? topics : null;
}

// Every heading corresponds to one entry in landing.html #policies. Numeric
// claims come only from readPublicKnowledge, whose records must agree with the
// actual booking workflow. A missing/mismatched key fails closed per entry.
function publishedPoliciesReply(data,language,only) {
  const en=!["taglish","tagalog"].includes(language);
  const s=(english,taglish)=>en?english:taglish;
  const entries=[
    ["advance","Advance Booking",["public_advance_booking_days"],
      ()=>s(`Online: at least ${data.public_advance_booking_days} calendar days ahead (PH time), subject to availability.`,`Online: at least ${data.public_advance_booking_days} calendar days ahead (PH time), subject sa availability.`)],
    ["entranceAdmission","Entrance Admission",["public_entrance_only_allowed"],
      ()=>s("Accommodation required; no entrance-only visits.","Accommodation required; no entrance-only.")],
    ["schedule","Stay Schedule",["public_fixed_schedule","public_extended_max_days"],
      ()=>s(`Fixed Day Tour/Night; 22- or 23-hour stays up to ${data.public_extended_max_days} days by category.`,`Fixed Day Tour/Night; 22- o 23-hour stays hanggang ${data.public_extended_max_days} days by category.`)],
    ["capacity","Guest Capacity",["public_combined_capacity_limit"],
      ()=>s("Online: combined capacity limit; onsite changes at Front Desk.","Online: combined capacity limit; onsite changes at Front Desk.")],
    ["onlinePayment","Online Payment",["public_online_downpayment_pct","public_online_full_payment_pct","public_paypal_capture_required"],
      ()=>s("PayPal only: 50% accommodation downpayment OR 100% accommodation + estimated initial entrance. Capture confirms; no proof upload.","PayPal only: 50% accommodation downpayment O 100% accommodation + estimated initial entrance. Capture confirms; no proof upload.")],
    ["discount","Entrance Discount",["public_entrance_discount_pct","public_online_id_discount_allowed","public_online_full_payment_pct","public_child_min_age","public_child_max_age","public_child_min_height_ft","public_child_max_height_ft"],
      ()=>s("20% off chargeable entrance after complimentary pax: Senior/PWD, kids 3–10 yrs and 3–4 ft. 100% online: optional Senior/PWD front/back ID upload/camera; not authenticity verification. One/person; manual/child: Front Desk.","20% off chargeable entrance after complimentary pax: Senior/PWD, bata 3–10 yrs at 3–4 ft. 100% online: optional Senior/PWD front/back ID upload/camera; hindi verified ang authenticity. One/person; manual/bata: Front Desk.")],
    ["hold","30-Minute Payment Hold",["public_payment_hold_minutes"],
      ()=>s(`Hold: ${data.public_payment_hold_minutes} minutes from creation. Pay before expiry; check My Bookings before retry. Release unpaid only if no unresolved payment.`,`Hold: ${data.public_payment_hold_minutes} minutes mula creation. Pay before expiry; check My Bookings bago retry. Release unpaid only if no unresolved payment.`)],
    ["reschedule","No Reschedule Policy",["public_no_reschedule","public_manual_refund"],
      ()=>s("No date/slot changes. Eligible cancel/rebook if available; no automatic refund/transfer.","Bawal date/slot changes. Eligible cancel/rebook if available; no automatic refund/transfer.")],
    ["cancel","24-Hour Cancellation Policy",["public_cancellation_hours"],
      ()=>s(`Eligible cancellation via My Bookings within ${data.public_cancellation_hours} hours of booking, before check-in starts and if not checked in. Verify unresolved PayPal payments.`,`Eligible cancellation sa My Bookings within ${data.public_cancellation_hours} hours mula booking, bago scheduled check-in at if not checked in. Verify unresolved PayPal payments.`)],
    ["notifications","Email Notifications",["public_paypal_capture_required"],
      ()=>s("Eligible online: confirmation + printable PDF receipt, explicit cancellation email, check-in reminder day before. Check spam/My Bookings.","Eligible online: confirmation + printable PDF receipt, explicit cancellation email, check-in reminder day before. Check spam/My Bookings.")],
    ["refund","Refund Policy",["public_manual_refund"],
      ()=>s("Manual; not automatic/guaranteed. Official Facebook or call 0956-912-5625 / 0967-817-0662.","Manual; hindi automatic/guaranteed. Official Facebook o call 0956-912-5625 / 0967-817-0662.")],
    ["onsite","Onsite Payment",["public_onsite_balance_cash_only","public_succeeding_day_entrance_fee"],
      ()=>s(`Accommodation balance: cash only at Front Desk. 50%: entrance onsite; 100%: initial entrance estimate included. Later pool/beach may cost ₱${data.public_succeeding_day_entrance_fee}/guest/day.`,`Accommodation balance: cash only sa Front Desk. 50%: entrance onsite; 100%: initial entrance estimate included. Later pool/beach may cost ₱${data.public_succeeding_day_entrance_fee}/guest/day.`)],
    ["walkinMessenger","Walk-in and Messenger Reservations",["public_walkin_same_day_only","public_walkin_full_payment_pct","public_walkin_cash_wallet_allowed","public_messenger_initial_dp_pct","public_messenger_full_payment_allowed","public_wallet_reference_proof_required","public_onsite_balance_cash_only"],
      ()=>s(`Same-day walk-in if available: full cash/GCash/Maya. Staff Messenger: GCash/Maya ${data.public_messenger_initial_dp_pct}% downpayment or full payment; wallet reference/proof required.`,`Same-day walk-in if available: full cash/GCash/Maya. Staff Messenger: GCash/Maya ${data.public_messenger_initial_dp_pct}% downpayment o full payment; wallet reference/proof required.`)],
    ["charges","Additional Charges",["public_damage_responsibility","public_combined_capacity_limit","public_onsite_balance_cash_only"],
      ()=>s("Staff assesses damage, missing/stained items, extra guests/charges. Settle before checkout.","Staff assesses damage, missing/stained items, extra guests/charges. Settle bago checkout.")],
  ];
  const lines=entries.filter(e=>!only||e[0]===only).map(([,title,keys,body])=>{
    const verified=keys.every(key=>Object.hasOwn(data,key));
    return `- **${verified?title:title.replace(/^\d+-(?:Minute|Hour) /,"")}:** `+(verified?body():s("I can't verify this policy in the current resort records. Please confirm with Front Desk.","Hindi ko po ma-verify ang policy na ito sa current resort records. Pa-confirm po sa Front Desk."));
  });
  return (only?"":s("Here are the resort policies:","Narito po ang resort policies:")+"\n\n")+lines.join("\n");
}
function publicKnowledgeReply(intents, data, language) {
  if (!intents?.length) return null;
  const en = language === "english";
  const out = [];
  const has = (...keys) => keys.every(key => Object.hasOwn(data, key));
  const unavailable = en ? "I can't verify the current rate or policy right now. Please confirm with Front Desk before booking or paying." : "Hindi ko po ma-verify ang kasalukuyang rate o policy ngayon. Pa-confirm po muna sa Front Desk bago mag-book o magbayad.";
  const s = (english, taglish) => en ? english : taglish;
  const add = (keys, english, taglish) => out.push(has(...keys) ? s(english, taglish) : unavailable);
  for (const t of intents) {
    switch (t.kind) {
      case "policies": out.push(publishedPoliciesReply(data,language));break;
      case "publishedPolicy": out.push(publishedPoliciesReply(data,language,t.id));break;
      case "entrance": {
        const types = t.type === "both" ? ["pool_beach","beach_only"] : [t.type];
        const keys = types.flatMap(type => t.slots.map(slot => "public_"+type+"_"+slot));
        if (!has(...keys)) { out.push(unavailable); break; }
        const rates = types.map(type => (type === "pool_beach" ? "Pool & Beach" : "Beach Only") + ": " +
          t.slots.map(slot => (slot === "day" ? "Day" : "Night")+" ₱"+Number(data["public_"+type+"_"+slot]).toLocaleString("en-PH")+
            (en ? " per adult" : " bawat adult")).join("; "));
        out.push(rates.join(". ") + ". " + s("Entrance charges are separate from accommodation; 100% online payment includes the estimated initial entrance. Front Desk finalizes onsite adjustments.", "Separate po ang entrance fee sa accommodation; kasama ang estimated initial entrance sa 100% online payment. Front Desk ang magfi-finalize ng onsite adjustments."));
        break;
      }
      case "succeedingEntrance": add(["public_succeeding_day_entrance_fee"],"Use of the pool or beach on succeeding days may incur an additional entrance fee of ₱"+data.public_succeeding_day_entrance_fee+" per guest per day, subject to resort assessment. Front Desk confirms the actual charge onsite.","Sa succeeding days ng stay, maaaring may additional entrance fee na ₱"+data.public_succeeding_day_entrance_fee+" per guest per day kapag gagamit ng pool o beach, subject sa resort assessment. Front Desk po ang magko-confirm ng actual charge.");break;
      case "walkin": add(["public_walkin_same_day_only","public_walkin_full_payment_pct","public_walkin_cash_wallet_allowed","public_wallet_reference_proof_required"],"Walk-in reservations are same-day only, subject to availability, with "+data.public_walkin_full_payment_pct+"% accommodation payment by cash, GCash or Maya. Wallet payments require a valid transaction reference and payment proof. Entrance fees are separate.","Same-day lang po ang walk-in, subject to availability. Required ang "+data.public_walkin_full_payment_pct+"% accommodation payment via cash, GCash o Maya. Kailangan ng valid transaction reference at payment proof sa GCash/Maya. Separate ang entrance fees.");break;
      case "messenger": add(["public_messenger_initial_dp_pct","public_messenger_full_payment_allowed","public_wallet_reference_proof_required","public_onsite_balance_cash_only"],"Facebook/Messenger reservations are handled by resort staff. Initial payment can be "+data.public_messenger_initial_dp_pct+"% downpayment or full accommodation payment via GCash or Maya with valid reference and proof. Any remaining accommodation balance is paid in cash at Front Desk; entrance fees are separate.","Resort staff po ang humahandle ng Facebook/Messenger reservations. Puwede ang initial "+data.public_messenger_initial_dp_pct+"% downpayment o full payment via GCash o Maya, may valid transaction reference at payment proof. Cash po sa Front Desk ang remaining accommodation balance, kung meron; hiwalay ang entrance fees.");break;
      case "schedule": add(["public_fixed_schedule","public_extended_max_days"],"Day Tour and Night check-in/out slots are fixed. Depending on accommodation category, extended 22- or 23-hour slots support up to "+data.public_extended_max_days+" days, subject to availability. Check the selected accommodation's available schedule.","Fixed po ang Day Tour at Night check-in/out slots. Depende sa accommodation category, ang extended 22- o 23-hour slots ay hanggang "+data.public_extended_max_days+" days, subject to availability. I-check po ang available schedule ng accommodation.");break;
      case "capacity": add(["public_combined_capacity_limit"],"Online guest count cannot exceed the combined capacity of the selected accommodations. Front Desk assesses any permitted onsite guest adjustments and applicable charges.","Hindi po puwedeng lumampas ang online guest count sa combined capacity ng selected accommodations. Front Desk ang mag-a-assess ng anumang allowed onsite guest adjustments at applicable charges.");break;
      case "confirmation": add(["public_paypal_capture_required","public_online_downpayment_pct","public_online_full_payment_pct"],"An online booking is automatically confirmed only after successful PayPal capture of the chosen 50% downpayment or full payment. No payment proof upload is required. Check My Bookings for actual status.","Automatic lang po ang online booking confirmation matapos ang successful PayPal capture ng piniling 50% downpayment o full payment. Walang payment proof upload. I-check ang actual status sa My Bookings.");break;
      case "damage": add(["public_damage_responsibility"],"Yes. Guests are responsible for damaged, missing or stained resort property. Staff assesses applicable charges, which are settled before check-out. The exact amount depends on the assessment.","Opo. Responsible po ang guests sa nasira, nawala o namantsahang resort property. Resort staff ang mag-a-assess ng applicable charges, na ise-settle bago mag-check-out. Depende po sa assessment ang exact amount.");break;
      case "balance": add(["public_onsite_balance_cash_only","public_online_downpayment_pct","public_online_full_payment_pct"],"With the 50% website downpayment, the remaining 50% of accommodation is cash only at Front Desk. GCash and Maya are not accepted for that balance; entrance is separate. With 100% online payment, accommodation and estimated initial entrance are already included; only adjustments/charges, if any, remain onsite.","Kung 50% downpayment ang pinili, cash only po ang remaining 50% accommodation balance sa Front Desk. Hindi puwede ang GCash o Maya para rito; separate ang entrance. Sa 100% online payment, kasama na ang accommodation at estimated initial entrance; onsite adjustments/charges na lang kung meron.");break;
      case "reschedule": add(["public_no_reschedule"],"No rescheduling is allowed after booking. Dates and booked time slots cannot be changed. If eligible, cancel and make a new reservation subject to availability; payments are not automatically transferred or refunded.","Hindi po allowed ang reschedule pagkatapos mag-book. Hindi mababago ang reservation date o time slot. Kung eligible, puwedeng mag-cancel at mag-book ulit subject to availability; hindi automatic ang payment transfer o refund.");break;
      case "cancel": add(["public_cancellation_hours","public_manual_refund"],(t.after?"No. ":"")+"You may cancel an eligible pending or approved reservation in My Bookings within "+data.public_cancellation_hours+" hours of booking, before scheduled check-in begins and if you have not checked in. Unresolved PayPal payments must first be verified. Cancellation does not automatically issue a refund.",(t.after?"Hindi na po. ":"")+"Puwede pong i-cancel ang eligible pending o approved reservation sa My Bookings within "+data.public_cancellation_hours+" hours mula sa booking, bago scheduled check-in at kung hindi pa naka-check-in. Kapag unverified ang PayPal payment, kailangang ma-verify muna. Hindi automatic ang refund.");break;
      case "refund": add(["public_manual_refund"],"Refunds are reviewed manually, not automatically issued upon cancellation, and are not guaranteed. Contact the official resort Facebook page or call 0956-912-5625 / 0967-817-0662 with your reservation and payment details.","Manual po ang refund review; hindi automatic o guaranteed pag nag-cancel. Mag-message sa official resort Facebook page o tumawag sa 0956-912-5625 / 0967-817-0662 dala ang reservation at payment details.");break;
      case "hold": add(["public_payment_hold_minutes"],"The PayPal payment hold lasts "+data.public_payment_hold_minutes+" minutes. If expired, check the existing payment status before making a new booking; unresolved payments must be reconciled before the accommodation is released.","May "+data.public_payment_hold_minutes+"-minute payment hold po. Kapag expired, i-check muna ang existing PayPal payment status bago mag-book ulit; kailangan ma-reconcile muna ang unresolved payment bago ma-release ang accommodation.");break;
      case "advance": add(["public_advance_booking_days"],"Online reservations require at least "+data.public_advance_booking_days+" calendar days of advance booking, subject to availability.","At least "+data.public_advance_booking_days+" calendar days in advance po ang online booking, subject to availability.");break;
      case "downpayment":
      case "onlineOptions": {
        if(!has("public_online_downpayment_pct","public_online_full_payment_pct","public_onsite_balance_cash_only","public_paypal_capture_required")){out.push(unavailable);break;}
        out.push(s("- **50% downpayment:** Pay 50% of the final accommodation price via PayPal; remaining 50% in cash at Front Desk and entrance fee onsite.\n- **100% full payment:** Pay full accommodation + estimated initial entrance via PayPal. Only onsite adjustments/other charges may remain.\n- Confirmation follows successful capture; final amount is shown on the payment page.","- **50% downpayment:** 50% ng final accommodation price via PayPal; remaining 50% cash sa Front Desk at entrance fee onsite.\n- **100% full payment:** Buong accommodation + estimated initial entrance via PayPal. Onsite adjustments/other charges na lang kung meron.\n- Automatic confirmation kapag successful ang capture; final amount sa payment page."));break;
      }
      case "idDiscount": {
        if(!has("public_entrance_discount_pct","public_online_full_payment_pct","public_online_id_discount_allowed")){out.push(unavailable);break;}
        out.push(s("- **20% entrance discount:** For each recognized eligible chargeable Senior Citizen or PWD guest, if you choose 100% online payment.\n- On the payment page, upload or take clear front and back JPG/PNG ID photos (up to 3 MB each), consent, then recognize the ID. Name, ID number and birth date must be readable.\n- One discount per person; no stacking. Recognition cannot verify whether an ID is genuine.\n- If unclear or unavailable, retake the photos or continue without online discount. Front Desk still handles eligible manual adjustments, including children.","- **20% entrance discount:** Para sa bawat recognized eligible chargeable Senior Citizen o PWD kapag 100% online payment ang pinili.\n- Sa payment page, mag-upload o gumamit ng camera para sa malinaw na front at back JPG/PNG ID photos (hanggang 3 MB bawat isa), mag-consent, at i-recognize ang ID. Dapat mabasa ang name, ID number at birth date.\n- Isang discount lang kada tao; bawal doble. Hindi garantisadong nave-verify kung legit o fake ang ID.\n- Kung malabo o unavailable, kumuha ulit ng larawan o magpatuloy nang walang online discount. Available pa rin ang manual adjustments sa Front Desk, kasama ang qualified children."));break;
      }
      case "underThree": out.push(confirmedGuestFactsBody(["underThree"],en?"english":"taglish"));break;
      case "discount": {
        const types=t.type==="both"||!t.type?["pool_beach","beach_only"]:[t.type];
        const slots=t.slots||["day","night"];
        const baseKeys=types.flatMap(type=>slots.map(slot=>"public_"+type+"_"+slot));
        const criteriaKeys=["public_child_min_age","public_child_max_age","public_child_min_height_ft","public_child_max_height_ft"];
        const spanish=language==="spanish",mandarin=language==="mandarin";
        const localized=(english,taglish,es,zh)=>spanish?es:mandarin?zh:s(english,taglish);
        if(!has(...baseKeys,...criteriaKeys,"public_entrance_discount_pct")){
          out.push(localized("I can't verify the current entrance discount or eligibility in the resort records. Please confirm with Front Desk.","Hindi ko po ma-verify ang current entrance discount o eligibility sa resort records. Pa-confirm po muna sa Front Desk.","No puedo verificar el descuento ni los requisitos actuales. Consulte con recepción.","我目前无法核实入场优惠或资格。请向前台确认。"));break;
        }
        const pct=data.public_entrance_discount_pct;
        const ages=data.public_child_min_age+"–"+data.public_child_max_age;
        const heights=data.public_child_min_height_ft+"–"+data.public_child_max_height_ft;
        const intro=localized("**"+pct+"% entrance discount** per eligible chargeable guest (senior citizen, PWD, or child aged "+ages+" years with height "+heights+" ft). Entrance only, not accommodation.", "**"+pct+"% entrance discount** po bawat eligible chargeable guest (Senior Citizen, PWD, o batang "+ages+" years old na "+heights+" ft ang height). Entrance fee lang, hindi accommodation.", "**"+pct+"% de descuento en la entrada** por persona elegible: adultos mayores, personas con discapacidad y niños de "+ages+" años con altura de "+heights+" pies. No aplica al alojamiento.", "**"+pct+"% 入场折扣**，适用于符合条件的老人、残障游客和年龄 "+ages+" 岁且身高 "+heights+" 英尺的儿童。不适用于住宿。");
        const lines=types.map(type=>"- "+localized(type==="pool_beach"?"Pool & Beach":"Beach Only",type==="pool_beach"?"Pool & Beach":"Beach Only",type==="pool_beach"?"Piscina y playa":"Solo playa",type==="pool_beach"?"泳池和海滩":"仅海滩")+": "+
          slots.map(slot=>localized(slot==="day"?"Day":"Night",slot==="day"?"Day":"Night",slot==="day"?"Día":"Noche",slot==="day"?"白天":"夜间")+" ₱"+getEntranceRates(type,slot==="night").special.toLocaleString("en-PH")).join("; "));
        const rules=localized("One discount per person; complimentary entrance applies first. With 100% online payment, eligible Senior/PWD ID photos can be uploaded or captured; other eligible discounts are handled at Front Desk.","Isang discount lang kada tao; complimentary entrance muna. Sa 100% online payment, puwedeng i-upload o kunan ang Senior/PWD ID; ibang eligible discounts sa Front Desk.","Un descuento por persona; primero se aplica la entrada incluida. Con pago completo en línea se pueden cargar fotos de identificación de adultos mayores o personas con discapacidad; otros descuentos se gestionan en recepción.","每人仅享一次优惠，先扣除免费入场名额。全额在线付款可上传老人或残障证件照片，其他优惠由前台处理。");
        out.push(intro+(t.amountOnly?"":"\n"+lines.join("\n"))+"\n- "+rules);
        break;
      }
      case "parking": add(["public_free_parking"],"Parking is free for all vehicle types, including vans and buses.","Walang parking fee po para sa van, bus, o iba pang sasakyan.");break;
      case "entranceCharge": add(["public_entrance_only_allowed","public_online_downpayment_pct","public_online_full_payment_pct"],"Entrance fees are separate from parking and accommodation. Complimentary entrance depends on the accommodation; chargeable guests have entrance fees. With 50% downpayment they are paid onsite; 100% online payment includes estimated initial entrance.","Separate po ang entrance fee sa parking at accommodation. Depende sa accommodation ang included free entrance; may entrance fee ang chargeable guests. Sa 50% downpayment, onsite ang entrance; kasama ang estimated initial entrance sa 100% online payment.");break;
      case "corkage": add(["public_no_corkage"],"There is no corkage fee for bringing your own food and drinks.","Wala pong corkage fee. Puwede pong magdala ng sariling food at drinks.");break;
      case "pets": add(["public_pets_allowed"],"Pets are not allowed at the resort.","Hindi po allowed ang pets sa resort.");break;
      case "wifi": add(["public_room_wifi_only"],"Free Wi-Fi is available in rooms only, not in cottages or public areas.","May free Wi-Fi po sa rooms lang, hindi sa cottages o public areas.");break;
      case "hours": add(["public_resort_open_hours"],"The resort is open "+data.public_resort_open_hours+" hours daily. Accommodation check-in and check-out follow fixed schedules.","Open po ang resort "+data.public_resort_open_hours+" hours araw-araw. Fixed pa rin ang accommodation check-in at check-out schedules.");break;
      case "entranceOnly": add(["public_entrance_only_allowed"],"Entrance-only visits are not allowed. An accommodation booking is required; entrance fees are separate.","Hindi po allowed ang entrance-only. Required pong mag-book ng accommodation; separate ang entrance fee.");break;
    }
  }
  return [...new Set(out)].join("\n");
}
module.exports = {DEFAULTS,initializePublicKnowledge,readPublicKnowledge,publicKnowledgeIntent,publicKnowledgeReply};
