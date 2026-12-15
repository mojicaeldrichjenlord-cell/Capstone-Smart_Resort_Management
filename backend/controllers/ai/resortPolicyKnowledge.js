// STAGE 85-B: verified resort policy facts and conservative FAQ matching.
// These answers are intentionally data-independent, never booking confirmations.
// Based on current implemented policies. For customer-specific transactions,
// available room slots, refunds or prices, direct guests to authorized staff
// and the secure booking page; do NOT invent financial outcomes.
// Same official Facebook page linked from the signed-in Customer Home page.
// Keep this contact URL in sync with frontend/customerHTML/index.html.
const OFFICIAL_RESORT_FACEBOOK_URL = "https://www.facebook.com/share/1E1kZLtrV4/?mibextid=wwXIfr";
 // Phone numbers match the contact cards on Customer Home and public Landing.
const OFFICIAL_RESORT_PHONE_PRIMARY = "0956-912-5625";
const OFFICIAL_RESORT_PHONE_ALTERNATIVE = "0967-817-0662";

const CANCELLATION_GUIDANCE = Object.freeze({
  "english": "You can cancel an eligible pending or approved booking in My Bookings within 24 hours of making the booking and before scheduled check-in begins, provided you have not checked in. Cancellation does not automatically refund a payment.",
  "tagalog": "Puwede po ninyong i-cancel sa My Bookings ang eligible na pending o approved reservation sa loob ng 24 oras mula nang mag-book at bago magsimula ang scheduled check-in. Dapat hindi pa kayo naka-check-in. Hindi po automatic ang refund.",
  "taglish": "Puwede po kayong mag-cancel ng eligible pending or approved booking sa My Bookings within 24 hours of booking at bago magsimula ang scheduled check-in. Dapat hindi pa kayo naka-check-in. Hindi automatic ang refund.",
  "spanish": "Puede cancelar una reserva pendiente o aprobada que cumpla los requisitos en My Bookings dentro de las 24 horas posteriores a la reserva y antes del inicio del check-in programado, si aún no ha ingresado. Cancelar no genera un reembolso automático.",
  "mandarin": "符合条件且尚未入住的待处理或已批准订单，可在预订后24小时内且在预定入住时间开始前通过 My Bookings 取消。取消预订不会自动退款。"
});
const CANCELLATION_REFUND_GUIDANCE = Object.freeze({
  "english": "You can cancel an eligible pending or approved booking in My Bookings within 24 hours of making the booking and before scheduled check-in begins, provided you have not checked in. Cancellation does not automatically refund a payment. Refund requests are reviewed manually by resort management; contact them about your specific case.",
  "tagalog": "Puwede po ninyong i-cancel sa My Bookings ang eligible na pending o approved reservation sa loob ng 24 oras mula nang mag-book at bago magsimula ang scheduled check-in. Dapat hindi pa kayo naka-check-in. Hindi po automatic ang refund. Sinusuri nang manual ng resort management ang refund requests. Puwede po kayong makipag-usap sa kanila.",
  "taglish": "Puwede po kayong mag-cancel ng eligible pending or approved booking sa My Bookings within 24 hours of booking at bago magsimula ang scheduled check-in. Dapat hindi pa kayo naka-check-in. Hindi automatic ang refund. Manual po itong nire-review ng resort management; contact them for your specific case.",
  "spanish": "Puede cancelar una reserva pendiente o aprobada que cumpla los requisitos en My Bookings dentro de las 24 horas posteriores a la reserva y antes del inicio del check-in programado, si aún no ha ingresado. Cancelar no genera un reembolso automático. La administración revisa manualmente las solicitudes de reembolso; consulte su caso con el resort.",
  "mandarin": "符合条件且尚未入住的待处理或已批准订单，可在预订后24小时内且在预定入住时间开始前通过 My Bookings 取消。取消预订不会自动退款。 退款申请由度假村管理人员人工审核，请联系度假村了解具体情况。"
});

const POLICY_FACTS = Object.freeze({
  cancellation: "Customers may cancel their own pending/approved reservations in My Bookings within 24 hours of making the booking and before scheduled check-in begins, provided they have not checked in. Front Desk handles checked-in reservations. After the cancellation window closes, the downpayment is non-refundable. Guest no-show is non-refundable. Staff cancellation never automatically creates a refund. Cancelling does not automatically reverse any payment.",
  refund: `Eligible paid customer cancellations automatically create a Pending Refund record for the actual verified payment; unpaid reservations have no refund due. The money is returned manually outside the system and Admin records completion. After 24 hours or scheduled check-in begins, the downpayment is non-refundable; no-show is non-refundable. Unresolved payments require reconciliation and staff cancellations do not automatically generate a refund. Do not promise a refund, claim automatic money transfer, or invent amounts or personal statuses. Direct customers to My Bookings for their actual status. After explaining the manual process, suggest contacting the resort using its official Facebook page (${OFFICIAL_RESORT_FACEBOOK_URL}), Front Desk (${OFFICIAL_RESORT_PHONE_PRIMARY}), or alternative number (${OFFICIAL_RESORT_PHONE_ALTERNATIVE}).`,
  entrance: "Entrance fees are separate from the 50% online accommodation downpayment. The booking page may show an estimate; actual entrance fees, guest adjustments and applicable verified discounts are finalized and collected onsite by Front Desk. Do not quote a fixed entrance price.",
  walkin: "Front Desk can create same-day manual walk-in reservations. Full accommodation payment is handled onsite for walk-ins using Cash, GCash or Maya. Actual slots and charges must be checked before confirming. Facebook/Messenger manual reservations accept GCash or Maya with 50% accommodation downpayment or full payment. Manual wallet payments require valid transaction reference and proof. Entrance fees are separate.",
  booking: "Customer online reservations require at least two calendar days ahead in Asia/Manila, fixed slot validation, and a 50% accommodation downpayment through PayPal only. Successful capture confirms the booking. The remaining 50% accommodation balance from website bookings is paid in cash at Front Desk only (not GCash or Maya); separate entrance fees are paid onsite. The AI provides information and preliminary suggestions only; it cannot confirm or pay for bookings.",
  paymentHold: "New online PayPal reservations have a 30-minute payment hold starting from reservation creation. After the deadline, no new payment can be initiated. An unpaid hold is released only after payment safety checks; unresolved orders remain blocked for reconciliation and a verified completed capture can still confirm the same reservation. Check My Bookings; do not pay twice. Older reservations are not automatically expired by this rule.",
  schedule: "Customer booking uses preset Day Tour and Night slots rather than custom check-in or checkout times. Rooms: Day 7 AM-5 PM, Night 7 PM-5 AM; cottages/huts/shades: Day 6 AM-5 PM, Night 6 PM-5 AM; pavilions/function areas: Day 8 AM-6 PM, Night 8 PM-6 AM. Day/Night 22- or 23-hour extended slots are separate fixed options by category. The secure booking page shows final times and availability.",
});

const ANSWERS = Object.freeze({
  paymentHold: {
    english:"New online reservations have a 30-minute payment hold. After that, new payment attempts are blocked. The accommodation is released only if the payment is safely confirmed unpaid; unresolved PayPal orders remain held until reconciled. Check My Bookings before paying again.",
    tagalog:"May 30 minutong payment hold po ang bagong online reservation. Pagkatapos nito, hindi na maaaring magsimula ng bagong bayad. Mare-release lang ang accommodation kapag siguradong walang bayad; kung hindi pa malinaw ang PayPal transaction, kailangan muna itong ma-verify. Tingnan po ang My Bookings.",
    taglish:"May 30-minute payment hold po ang new online reservation. After expiry, blocked na ang new payment. Mare-release lang ang accommodation kapag confirmed na walang bayad; unresolved PayPal orders remain on hold for reconciliation. Check My Bookings po bago magbayad ulit."
  },
  cancellation: CANCELLATION_GUIDANCE,
  refund: {
    english: "Refund money is not transferred automatically. The resort handles the actual return manually and reviews any unresolved payment or dispute.",
    tagalog: "Hindi po automatic ang pagbalik ng pera. Manual po itong ginagawa ng resort; nire-review muna ang unresolved payment o dispute.",
    taglish: "Hindi po automatic ang pag-transfer ng refund. Manual po ang pagbalik ng pera ng resort; nire-review ang unresolved payments o disputes.",
    spanish: "El dinero no se devuelve automáticamente. El resort realiza la devolución manualmente y revisa los pagos sin resolver.",
    mandarin: "系统不会自动转账退款。度假村人工退还款项，并审核未解决的付款或争议。",
  },
  cancellationRefund: CANCELLATION_REFUND_GUIDANCE,
  entrance: {
    english: "The entrance fee is separate from the accommodation downpayment. The booking page shows an estimate, while Front Desk finalizes entrance fees, guest adjustments and applicable discounts onsite. Please check your booking details for the estimate; I cannot quote one fixed entrance price.",
    tagalog: "Hiwalay po ang entrance fee sa accommodation downpayment. Estimate lang po ang nasa booking page. Sa Front Desk po malalaman ang final entrance fee batay sa actual guests at applicable discounts. Pakitingnan po ang estimate sa booking details.",
    taglish: "Separate po ang entrance fee sa accommodation downpayment. Estimate lang po ang nasa booking page; Front Desk ang magfi-finalize ng entrance fee, actual guests at applicable discounts onsite. Please check your booking details po.",
    spanish: "La entrada se cobra por separado del anticipo del alojamiento. El importe mostrado al reservar es una estimación; recepción confirma cargos y descuentos aplicables al llegar.",
    mandarin: "入场费不包含在住宿订金中。预订页面显示的为预估金额，前台会在现场根据实际人数和适用优惠确定费用。",
  },
  walkin: {
    english: "Yes, Front Desk can assist with same-day walk-in reservations. The accommodation is subject to availability, and full accommodation payment is handled onsite by Cash, GCash or Maya. Please contact Front Desk to confirm the slot and charges.",
    tagalog: "Opo, tumatanggap po ang Front Desk ng same-day walk-in reservations, depende sa availability. Onsite po ang full accommodation payment gamit ang Cash, GCash o Maya. I-confirm po muna sa Front Desk ang schedule at total charges.",
    taglish: "Yes po, puwedeng same-day walk-in sa Front Desk, subject to availability. Onsite po ang full accommodation payment via Cash, GCash or Maya. Please confirm the available slot and charges with Front Desk.",
    spanish: "Sí, recepción puede asistir con reservas presenciales para el mismo día, sujetas a disponibilidad. El pago completo del alojamiento se realiza en el resort en efectivo, por GCash o Maya.",
    mandarin: "可以，前台可协助办理当天现场预订，但须确认房源和时段。可在现场使用现金、GCash 或 Maya 支付全额住宿费，请先向前台确认。",
  },
  booking: {
    english: "I can help you explore accommodations and check preliminary availability, but I cannot confirm or pay for a reservation in chat. To book, choose your accommodation and dates on the Customer booking page, then complete the secure payment steps.",
    tagalog: "Matutulungan ko po kayong pumili ng accommodation at tingnan ang preliminary availability, pero hindi po ako makakapag-confirm o magbayad ng booking sa chat. Gamitin po ang Customer booking page para sa schedule at secure payment.",
    taglish: "I can help po sa accommodation suggestions at preliminary availability, pero hindi ako puwedeng mag-confirm ng booking sa chat. Continue po sa Customer booking page para sa schedule at secure payment.",
    spanish: "Puedo orientar sobre alojamientos y disponibilidad preliminar, pero el chat no confirma ni paga reservas. Utilice la página segura de reservas.",
    mandarin: "我可以提供住宿建议和初步可用性信息，但不能在聊天中确认预订或付款。请通过客户预订页面完成。",
  },
  schedule: {
    english: "Arvic Seaside Resort uses fixed booking slots, not custom check-in or check-out times. Choose Day Tour (morning/daytime) or Night (evening/overnight). Rooms: Day 7 AM-5 PM, Night 7 PM-5 AM; cottages/huts/shades: Day 6 AM-5 PM, Night 6 PM-5 AM; pavilions/function areas: Day 8 AM-6 PM, Night 8 PM-6 AM. Extended slots depend on the accommodation. The booking page shows exact times and availability. Do you prefer Day Tour or Night?",
    tagalog: "Fixed schedule po ang booking sa Arvic Seaside Resort; hindi puwedeng custom na oras. Piliin po ang Day Tour (umaga) o Night (gabi). Rooms: 7 AM-5 PM o 7 PM-5 AM; cottages/huts: 6 AM-5 PM o 6 PM-5 AM; pavilions/function areas: 8 AM-6 PM o 8 PM-6 AM. May hiwalay na extended slots. Ang eksaktong oras at availability ay nasa booking page. Day Tour po ba o Night ang gusto ninyo?",
    taglish: "Fixed slots po ang booking sa Arvic Seaside Resort, hindi customizable ang check-in/check-out time. Day Tour (umaga) o Night (gabi) po ang pipiliin ninyo. Rooms: 7 AM-5 PM o 7 PM-5 AM; cottages/huts: 6 AM-5 PM o 6 PM-5 AM; pavilions/function areas: 8 AM-6 PM o 8 PM-6 AM. May separate extended slots. Exact schedule and availability po sa booking page. Day Tour po ba o Night?",
    spanish: "Arvic Seaside Resort usa turnos fijos, no horarios personalizados. Elija estancia de día o de noche. Habitaciones: 7:00-17:00 o 19:00-05:00; cabañas: 6:00-17:00 o 18:00-05:00; pabellones: 8:00-18:00 o 20:00-06:00. Los turnos prolongados son diferentes. Consulte el horario exacto al reservar.",
    mandarin: "Arvic Seaside Resort 采用固定日间或夜间预订时段，不能自行选择入住或退房时间。客房：日间7点至17点、夜间19点至次日5点；小屋：日间6点至17点、夜间18点至次日5点；活动场地：日间8点至18点、夜间20点至次日6点。延长时段另有规定，请以预订页面为准。",
  },
});

// Short natural responses for common customer FAQs. Keep the long reference
// POLICY_FACTS unchanged for reasoning and safety; speak concisely by default.
const NATURAL_POLICY_REPLIES = Object.freeze({
  booking: {
    english: "I can help you choose a room, but I cannot confirm or pay for a reservation in chat. Please use the secure booking page to complete it.",
    tagalog: "Matutulungan ko po kayong pumili. Sa booking page po ang final reservation at payment. Anong date po ang balak ninyo?",
    taglish: "Tulungan ko po kayong pumili! Sa booking page po ang actual reservation at payment. Anong date po ang balak ninyo?",
  },
  schedule: {
    // Show the actual verified slot hours when a guest asks about schedules.
    // A vague "depends on the room" answer misses the customer's question.
    // Do not change booking slot calculation or promise live availability here.
    english: "We have fixed Day Tour and Night slots, not custom check-in times. Rooms: 7 AM-5 PM or 7 PM-5 AM; cottages/huts/shades: 6 AM-5 PM or 6 PM-5 AM; function areas: 8 AM-6 PM or 8 PM-6 AM. Extended slots are separate. Exact options depend on your accommodation and the booking page.",
    tagalog: "Fixed Day Tour at Night slots po, hindi custom ang check-in time. Sa rooms: 7 AM-5 PM o 7 PM-5 AM; cottages/huts/shades: 6 AM-5 PM o 6 PM-5 AM; function areas: 8 AM-6 PM o 8 PM-6 AM. May separate extended slots din po. Check niyo lang ang exact schedule sa booking page.",
    taglish: "Fixed Day Tour at Night slots po tayo, hindi custom ang check-in time. Rooms: 7 AM-5 PM o 7 PM-5 AM; cottages/huts/shades: 6 AM-5 PM o 6 PM-5 AM; function areas: 8 AM-6 PM o 8 PM-6 AM. May separate extended slots din. Exact options po sa booking page.",
  },
  entrance: {
    english: "Entrance fees are separate from the accommodation downpayment. The booking page shows an estimate; Front Desk confirms the final entrance amount onsite.",
    tagalog: "Hiwalay po ang entrance fee sa 50% accommodation downpayment. Estimate muna ang nasa booking page; sa Front Desk po ang final amount.",
    taglish: "Separate po ang entrance fee sa 50% accommodation downpayment. Estimate muna sa booking page; Front Desk po ang magko-confirm onsite.",
  },
  walkin: {
    english: "Yes, Front Desk handles same-day walk-ins, subject to availability. Full accommodation payment is settled onsite by Cash, GCash or Maya; please confirm the slot with Front Desk.",
    tagalog: "Opo, puwedeng same-day walk-in basta may available na slot. Sa Front Desk po ang accommodation payment: buong bayad gamit ang Cash, GCash o Maya.",
    taglish: "Yes po, puwedeng same-day walk-in, subject to availability. Onsite po ang accommodation payment sa Front Desk: full payment via Cash, GCash or Maya; pa-confirm po muna ang slot.",
  },
  cancellation: CANCELLATION_GUIDANCE,
});

// Fixed-policy language correction: a prior English conversation preference
// must not override an explicitly Filipino new question. Voice language wins.
function inferPolicyLanguage(message) {
  const t = String(message || "").normalize("NFKC").toLowerCase();
  if (/[\u3400-\u9fff]/u.test(t)) return "mandarin";
  if (/\b(?:reembolso|reembolsos|cancelar|cancelaci[oó]n|entrada|reserva|reservaci[oó]n|alojamiento|puedo|c[oó]mo)\b/iu.test(t) &&
      /[¿áéíóúñ]|\b(?:reembolso|cancelar|cancelaci[oó]n)\b/iu.test(t)) return "spanish";
  const filipino = /\b(?:magkano|paano|pwede|puwede|maaari|kansela|kanselahin|bayad|po|opo|ninyo|tumatanggap|paki|bakit|anong|oras|umaga|gabi)\b/i.test(t);
  if (!filipino) return null;
  const englishMix = /\b(?:entrance|fee|booking|cancel|refund|walk[\s-]?in|online|check[\s-]?in|downpayment|payment)\b/i.test(t);
  return englishMix ? "taglish" : "tagalog";
}

// Refund questions include a practical contact next step, NOT a refund promise.
// The verified Home page uses the exact same URL. All five language variants
// keep policy answers local (zero Gemini calls, zero database queries).
const REFUND_PHONE_GUIDANCE = Object.freeze({
  english: "Or contact the resort by phone:",
  tagalog: "Maaari rin po kayong tumawag sa resort:",
  taglish: "Pwede rin po kayong tumawag sa resort:",
  spanish: "O contacte con el resort por teléfono:",
  mandarin: "您也可以拨打度假村联系电话：",
});

const REFUND_FACEBOOK_GUIDANCE = Object.freeze({
  english: "For help with your refund request, please message the resort's official Facebook page:",
  tagalog: "Para sa tulong sa refund request, puwede po kayong mag-message sa official Facebook page ng resort:",
  taglish: "Para po sa refund assistance, mag-message lang sa official Facebook page ng resort:",
  spanish: "Para recibir ayuda con su solicitud de reembolso, escriba a la página oficial de Facebook del resort:",
  mandarin: "如需退款申请方面的协助，请向度假村官方 Facebook 页面发送消息：",
});

const REFUND_POLICY_UPDATE = Object.freeze({
  "english": "After the cancellation window closes, the downpayment is non-refundable. Guest no-shows are non-refundable. An eligible paid customer cancellation creates a Pending Refund record for the verified payment; the resort returns the money manually. Unpaid reservations have no refund due. Check My Bookings for your actual refund status; I cannot verify a personal refund here.",
  "tagalog": "Kapag lumampas na sa cancellation window, hindi na refundable ang downpayment. Hindi rin refundable ang no-show. Kung eligible ang cancellation at verified ang bayad, may Pending Refund record; manual po ang pagbabalik ng pera ng resort. Kung walang bayad, walang refund. Tingnan po ang My Bookings para sa aktuwal na status.",
  "taglish": "After the cancellation window, non-refundable na po ang downpayment. Non-refundable din ang guest no-show. Eligible paid cancellations create a Pending Refund record based on verified payment, pero manual po ang pagbalik ng pera ng resort. Kung walang bayad, walang refund due. Check po ang My Bookings para sa actual refund status.",
  "spanish": "Después del plazo de cancelación, el anticipo no es reembolsable. La no presentación tampoco es reembolsable. Una cancelación elegible con pago verificado crea un registro de reembolso pendiente; el resort devuelve el dinero manualmente. Sin pago no hay reembolso. Consulte My Bookings para conocer el estado real.",
  "mandarin": "超过取消期限后订金不可退还，未到店也不予退款。符合条件且已核实付款的客户取消会创建待退款记录，由度假村人工退款。未付款则无需退款。请在 My Bookings 查看实际退款状态。"
});

function getPolicyReply(kind, language) {
  const locale = ["english","tagalog","taglish","spanish","mandarin"].includes(language)
    ? language : "english";
  let answer = NATURAL_POLICY_REPLIES[kind]?.[locale] || ANSWERS[kind]?.[locale] || null;
  if (answer && ["cancellation","refund","cancellationRefund"].includes(kind)) {
    if(kind==="refund") answer = ANSWERS.refund[locale] + " " + CANCELLATION_GUIDANCE[locale];
    answer += " " + REFUND_POLICY_UPDATE[locale];
  }
  if (!answer) return null;
  if (kind === "refund" || kind === "cancellationRefund") {
    return answer + "\n\n" + REFUND_FACEBOOK_GUIDANCE[locale] +
      "\n" + OFFICIAL_RESORT_FACEBOOK_URL +
      "\n\n" + REFUND_PHONE_GUIDANCE[locale] +
      "\nFront Desk: " + OFFICIAL_RESORT_PHONE_PRIMARY +
      "\nAlternative: " + OFFICIAL_RESORT_PHONE_ALTERNATIVE;
  }
  return answer;
}

// Only route clear, general FAQ questions locally. Numerical booking codes,
// named accommodations, account/payment status and exact rate requests are
// always handled through the normal data-aware pipeline.
function matchGeneralPolicyQuestion(message) {
  const t = String(message || "").normalize("NFKC").trim().toLowerCase();
  if (!t || t.length > 350) return null;
  if(!/\b(?:booking code|reference|receipt|already paid|payment status|my booking|my reservation)\b|\d{4,}/i.test(t) && /\b(?:payment hold|reservation hold|hold timer|30[ -]minute|30\s*(?:minutes?|minuto)|payment deadline|unpaid reservation expir)/i.test(t))return "paymentHold";
  // A duration of 24 hours in a generic cancellation FAQ is not a booking ID.
  const scopeText = /cancel|refund|no[ -]?show|kansela|取消|退订|退款/i.test(t)
    ? t.replace(/\b24\s*(?:hours?|hrs?|h|oras|horas)\b|24\s*小时/gi, "") : t;
  if (/\b\d{2,}\b|₱|\bphp\b|\b(?:nipa|hut|villa|pavilion|cottages?|rooms?|accommodation\s+(?:a|b|c)|transaction|receipt|reference|booking\s+code|status\s+of|already\s+paid|paid\s+already|payment\s+status|available\s+(?:on|for)|price\s+of)\b/i.test(scopeText)) return null;
  const refund = /\b(?:refunds?|refundable|money back|refund\s+request|return.*payment|reembolsos?)\b|ibalik.*(?:pera|bayad)|balik.*(?:pera|bayad)|marefund|ma-refund|退款|退费/i.test(t);
  const cancel = /\b(?:cancel|cancellation|cancelled|canceled|cancelling|cancelar|cancelaci[oó]n|no[ -]?show)\b|(?:i|mag|pa)?kansela|mag-?cancel|取消|退订/i.test(t);
  const entrance = /\bentrance(?:\s+fees?|\s+payment|\s+charges?)?\b|bayad.*(?:entrance|pasok)|\b(?:tarifa\s+de\s+entrada|precio\s+de\s+entrada)\b|入场费|门票/i.test(t);
  const walkin = /\bwalk[\s-]?ins?\b|\b(?:sin\s+reserva|sin\s+reservaci[oó]n)\b|现场预订|到店预订/i.test(t);
  const question = /[?？¿]|吗|可以|多少|怎么|\b(?:how|what|where|when|can|may|do|does|is|are|allowed|policy|paano|pwede|puwede|maaari|magkano|kailangan|saan|ilan|ano|anong|tumatanggap|may|puedo|c[oó]mo|cu[aá]nto)\b/i.test(t);
  if (!question) return null;
  if (refund && cancel) return "cancellationRefund";
  if (refund) return "refund";
  if (cancel) return "cancellation";
  if (walkin && !entrance) return "walkin";
  if (entrance && !/\b(?:downpayments?|deposits?|advance)\b|paunang\s+bayad/i.test(t)) return "entrance";
  // Timing questions are fixed resort FAQs, not suggestions of custom hours.
  const asksFixedSchedule = /\b(?:check[\s-]?in|check[\s-]?out)\s+(?:times?|hours?|schedules?|slots?)\b|\b(?:times?|hours?|schedules?|slots?)\s+(?:for\s+)?(?:check[\s-]?in|check[\s-]?out)\b|\b(?:what\s+time|anong\s+oras)\b.*\b(?:check[\s-]?in|check[\s-]?out)\b|\b(?:fixed|custom)\s+(?:times?|hours?|schedules?|slots?|check[\s-]?in|check[\s-]?out)\b|\b(?:booking|reservation)\s+(?:times?|schedules?|slots?)\b|\b(?:oras|schedule)\s+(?:ng\s+)?(?:check[\s-]?in|check[\s-]?out|booking)\b|\b(?:can|may|pwede|puwede)\b.*\bcheck[\s-]?in\s+(?:at|ng)\b/i.test(t);
  if (asksFixedSchedule) return "schedule";
  // Avoid a broad 'how do I book' match: such questions may contain
  // accommodation names/dates that need live DB verification.
  if (/^(?:can|may)\s+(?:you|the\s+ai)\s+(?:book|reserve|confirm)\s+(?:for\s+me|my\s+reservation)|^(?:pwede|puwede)\s+(?:ka|ba\s+ang\s+ai)\s+mag-?book/i.test(t)) return "booking";
  return null;
}

function policyPromptLines() {
  return Object.entries(POLICY_FACTS).map(([k,v]) => "- " + k + ": " + v).join("\n");
}

module.exports = { POLICY_FACTS, matchGeneralPolicyQuestion, inferPolicyLanguage, getPolicyReply, policyPromptLines };
