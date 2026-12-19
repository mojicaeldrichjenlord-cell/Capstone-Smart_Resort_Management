"use strict";

// Public resort facts only. Existing resort_settings is numeric; these keys
// are intentionally separate from staff-adjustable extra guest pricing.
// The baseline values mirror the deployed booking/payment rules. If a value
// drifts from those rules, do not advertise a conflicting policy or fee.
const DEFAULTS = Object.freeze({
  public_pool_beach_day: 250,
  public_pool_beach_night: 300,
  public_beach_only_day: 150,
  public_beach_only_night: 200,
  public_damage_responsibility: 1,
  public_onsite_balance_cash_only: 1,
  public_online_downpayment_pct: 50,
  public_no_reschedule: 1,
  public_cancellation_hours: 24,
  public_manual_refund: 1,
  public_payment_hold_minutes: 30,
  public_advance_booking_days: 2,
  public_entrance_discount_pct: 20,
  public_entrance_only_allowed: 0,
  public_free_parking: 1,
  public_no_corkage: 1,
  public_pets_allowed: 0,
  public_room_wifi_only: 1,
  public_resort_open_hours: 24,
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
function publicKnowledgeIntent(message) {
  const q = normalized(message);
  if (!q || q.length > 650) return null;
  // Never treat a request about a particular transaction or booking as a
  // generic public policy; use the authenticated reservation flow instead.
  if (/\b(?:dec|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov)-\d{1,2}-\d+\b|\b(?:payment|refund|reservation|booking)\s+status\b|\b(?:transaction|capture|order|reservation)\s+id\b/i.test(q)) return null;
  const topics = [];
  const amount = /\b(?:magkano|how much|how many|rate|rates|price|prices|cost|fee|fees|bayad|presyo|charge|charges)\b/.test(q);
  const entrance = /\b(?:entrance|admission|entry fee|pasok|pagpasok)\b/.test(q);
  const namedProperty = /\b(?:family room|single room|double room|function area|pavilion|cottage|kubo|accommodation|room)\b/.test(q);
  const freeOrDiscount = /\b(?:free|libre|included|inclusion|kasama|discount|pwd|senior|kids|children|bata|birthday)\b/.test(q);
  const facility = /\b(?:pool|beach|swimming|dagat)\b/.test(q);
  if (amount && (entrance || (facility && !namedProperty)) &&
      !(namedProperty && (freeOrDiscount || /\b(?:room|cottage|pavilion|accommodation)\s+(?:rate|price|cost)\b/.test(q))) && !/\b(?:total|all.in|overall|package total|subtotal|estimate)\b/.test(q) &&
      !/\b(?:free entrance pax|entrance only|entrance lang|entrance fee lang)\b/.test(q)) {
    const beachOnly = /\b(?:beach\s*(?:only|lang|lamang)|dagat\s*(?:lang|lamang)|only\s+(?:the\s+)?beach)\b/.test(q);
    const pool = /\b(?:pool|swimming)\b/.test(q);
    const beach = /\b(?:beach|dagat)\b/.test(q);
    let type = beachOnly && pool ? "both" : beachOnly ? "beach_only" : pool ? "pool_beach" : beach ? "beach_only" : "both";
    const day = /\b(?:day|daytour|umaga|araw|daytime|morning)\b/.test(q);
    const night = /\b(?:night|overnight|gabi|gabing|evening)\b/.test(q);
    topics.push({kind:"entrance", type, slots:day && !night?["day"]:night && !day?["night"]:["day","night"]});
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
  if (entrance && /\b(?:pwd|senior|kids|children|bata|discount)\b/.test(q) && !/\b(?:birthday|celebrant)\b/.test(q)) topics.push({kind:"discount"});
  if (/\b(?:entrance(?: fee)? (?:only|lang|lamang|na lang)|(?:only|just) (?:the )?entrance(?: fee)?|without (?:an? )?(?:booking|accommodation)|no accommodation)\b/.test(q)) topics.push({kind:"entranceOnly"});
  if (/\bparking\b/.test(q) && /\b(?:free|libre|bayad|fee|fees|charge|charges|magkano|how much)\b/.test(q)) topics.push({kind:"parking"});
  if (/\bcorkage\b/.test(q)) topics.push({kind:"corkage"});
  if (/\b(?:pet|pets|dog|dogs|cat|cats|aso|pusa)\b/.test(q) && /\b(?:allowed|allow|puwede|pwede|bring|dalhin|makapasok|pet friendly)\b/.test(q)) topics.push({kind:"pets"});
  if (!namedProperty && /\b(?:wi-fi|wifi|internet)\b/.test(q) && !/\b(?:speed|password|mbps|signal)\b/.test(q) && /\b(?:free|libre|meron|may|available|offer)\b/.test(q)) topics.push({kind:"wifi"});
  if (/\b(?:resort|kayo)\b/.test(q) && /\b(?:opening hours|operating hours|open 24|24\/7|what time.*open|anong oras.*bukas)\b/.test(q)) topics.push({kind:"hours"});
  return topics.length ? topics : null;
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
      case "entrance": {
        const types = t.type === "both" ? ["pool_beach","beach_only"] : [t.type];
        const keys = types.flatMap(type => t.slots.map(slot => "public_"+type+"_"+slot));
        if (!has(...keys)) { out.push(unavailable); break; }
        const rates = types.map(type => (type === "pool_beach" ? "Pool & Beach" : "Beach Only") + ": " +
          t.slots.map(slot => (slot === "day" ? "Day" : "Night")+" ₱"+Number(data["public_"+type+"_"+slot]).toLocaleString("en-PH")+
            (en ? " per adult" : " bawat adult")).join("; "));
        out.push(rates.join(". ") + ". " + s("Entrance fees are separate from accommodation; final guest counts and eligible discounts are verified onsite.", "Separate po ang entrance fee sa accommodation. Sa Front Desk ive-verify ang actual guests at eligible discounts."));
        break;
      }
      case "damage": add(["public_damage_responsibility"],"Yes. Guests are responsible for damaged, missing or stained resort property. Staff assesses applicable charges, which are settled before check-out. The exact amount depends on the assessment.","Opo. Responsible po ang guests sa nasira, nawala o namantsahang resort property. Resort staff ang mag-a-assess ng applicable charges, na ise-settle bago mag-check-out. Depende po sa assessment ang exact amount.");break;
      case "balance": add(["public_onsite_balance_cash_only","public_online_downpayment_pct"],"For website reservations, the remaining "+(100-data.public_online_downpayment_pct)+"% accommodation balance must be paid in cash at Front Desk. GCash and Maya are not accepted for that balance. Entrance fees are separate.","Para sa online reservations, cash only po ang remaining "+(100-data.public_online_downpayment_pct)+"% accommodation balance sa Front Desk. Hindi puwede ang GCash o Maya para rito. Separate po ang entrance fees.");break;
      case "reschedule": add(["public_no_reschedule"],"No rescheduling is allowed after booking. Dates and booked time slots cannot be changed. If eligible, cancel and make a new reservation subject to availability; payments are not automatically transferred or refunded.","Hindi po allowed ang reschedule pagkatapos mag-book. Hindi mababago ang reservation date o time slot. Kung eligible, puwedeng mag-cancel at mag-book ulit subject to availability; hindi automatic ang payment transfer o refund.");break;
      case "cancel": add(["public_cancellation_hours","public_manual_refund"],(t.after?"No. ":"")+"You may cancel an eligible pending or approved reservation in My Bookings within "+data.public_cancellation_hours+" hours of booking, before scheduled check-in begins and if you have not checked in. Unresolved PayPal payments must first be verified. Cancellation does not automatically issue a refund.",(t.after?"Hindi na po. ":"")+"Puwede pong i-cancel ang eligible pending o approved reservation sa My Bookings within "+data.public_cancellation_hours+" hours mula sa booking, bago scheduled check-in at kung hindi pa naka-check-in. Kapag unverified ang PayPal payment, kailangang ma-verify muna. Hindi automatic ang refund.");break;
      case "refund": add(["public_manual_refund"],"Refunds are reviewed manually, not automatically issued upon cancellation. Contact the official resort Facebook page or call 0956-912-5625 / 0967-817-0662 with your reservation and payment details.","Manual po ang refund review, hindi automatic pag nag-cancel. Mag-message sa official resort Facebook page o tumawag sa 0956-912-5625 / 0967-817-0662 dala ang reservation at payment details.");break;
      case "hold": add(["public_payment_hold_minutes"],"The PayPal payment hold lasts "+data.public_payment_hold_minutes+" minutes. If expired, check the existing payment status before making a new booking; unresolved payments must be reconciled before the accommodation is released.","May "+data.public_payment_hold_minutes+"-minute payment hold po. Kapag expired, i-check muna ang existing PayPal payment status bago mag-book ulit; kailangan ma-reconcile muna ang unresolved payment bago ma-release ang accommodation.");break;
      case "advance": add(["public_advance_booking_days"],"Online reservations require at least "+data.public_advance_booking_days+" calendar days of advance booking, subject to availability.","At least "+data.public_advance_booking_days+" calendar days in advance po ang online booking, subject to availability.");break;
      case "downpayment": add(["public_online_downpayment_pct","public_onsite_balance_cash_only"],"Online reservations require "+data.public_online_downpayment_pct+"% of the final accommodation total through PayPal. The remaining accommodation balance is cash only at Front Desk; entrance fees are separate.","Required po ang "+data.public_online_downpayment_pct+"% downpayment ng final accommodation total via PayPal. Cash only po ang remaining accommodation balance sa Front Desk; separate ang entrance fees.");break;
      case "discount": add(["public_entrance_discount_pct"],data.public_entrance_discount_pct+"% entrance fee discount applies to qualified PWD, senior citizens and children aged 3–10 with height 3–4 ft; children below 3 ft have free entrance. Front Desk verifies eligibility.",data.public_entrance_discount_pct+"% entrance fee discount po para sa qualified PWD, seniors at batang 3–10 years old na 3–4 ft ang height; free entrance ang batang below 3 ft. Front Desk ang magve-verify ng eligibility.");break;
      case "parking": add(["public_free_parking"],"Parking is free for all vehicle types.","Libre po ang parking para sa lahat ng sasakyan.");break;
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
