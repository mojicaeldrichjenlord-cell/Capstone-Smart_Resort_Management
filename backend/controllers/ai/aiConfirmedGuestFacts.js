"use strict";
// Resort information confirmed by project owner 2026-12-08.
// Informational only: no pricing mutations, reservation writes or eligibility decisions.
const FACTS=Object.freeze({
 accommodationRequired:"Entrance-only visits are not allowed, including day tours and walk-ins. Guests must book an accommodation (such as a room, cottage or function area) before using the resort. Applicable entrance fees are separate from accommodation charges. Free or discounted entrance does not waive the mandatory accommodation booking.",
 poolDepth:"The kiddie pool is 3 ft deep. The main pool is one pool with a sloping depth of 5–8 ft, not separate 5-ft and 8-ft pools.",
 beach:"Sea swimming is restricted to the designated 6 AM–7 PM window; follow staff instructions and current safety conditions. This is separate from swimming pool hours.",
 grilling:"Each cottage has a grilling area that guests may use for free. Charcoal, equipment and other rules are not confirmed.",
 toiletries:"Toiletries are provided in rooms, not in public washrooms. Exact brands and quantities are not confirmed.",
 towels:"Towels are provided in rooms, and guests can request additional towels for free if needed.",
 showers:"Hot and cold showers are available in rooms only. Public showers do not have hot water.",
 water:"Drinking water is provided in rooms; quantity depends on room capacity. Exact bottle counts, size and refill terms are not confirmed.",
 generator:"A generator is available during power outages. Coverage and runtime are not confirmed.",
 safety:"The resort has lifeguards and security guards. Staffing hours and coverage are not confirmed; never promise constant supervision.",
 accessibility:"The resort does not have dedicated wheelchair-accessible facilities. Specific access conditions must be checked with Front Desk.",
 bedding:"Extra bedding can be requested. The extra mattress (Extra Bed) rate is ₱200 per bed, matching the Front Desk Extra Bed controller. Availability and pillow/blanket fees are not confirmed.",
 checkin:"Early check-in is permitted without an extra charge only if the accommodation is ready; it is not guaranteed. Late checkout is not allowed. Fixed booked schedules remain in effect.",
 reschedule:"Confirmed reservations cannot be rescheduled. Eligible pending or approved bookings can be cancelled in My Bookings within 24 hours from booking AND before scheduled check-in begins, if not checked in. Refunds are reviewed manually; no automatic refund.",
 discounts:"New reservations apply 20% off entrance only to each eligible chargeable child, senior citizen or PWD after complimentary entrance. Use current verified database-backed entrance rates and child criteria; if they are unavailable, refer to Front Desk. Senior/PWD ID photo recognition is optional with 100% online payment; it cannot verify authenticity. Children and additional discounts are handled onsite. One discount per person.",
 underThree:"Free entrance is not guaranteed for children based on height or age alone. Please confirm the applicable entrance rate and eligibility with Front Desk before booking.",
 birthday:"A birthday entrance promotion is not confirmed in the current resort information. Please contact the Front Desk to check whether any promotion applies. Regular accommodation booking and entrance fees apply unless the resort confirms otherwise."
});
const clean=v=>String(v||"").normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").trim();
// Identify child height/age-based exemption inquiries without confusing
// accommodation-included free entrance or questions about pool depth.
function isUnderThreeEntranceInquiry(message){
 const q=clean(message);
 const feeIntent=/\b(?:entrance|admission|free|libre|bayad|discount|pasok|fee|price|rate|cost|magkano|presyo)\b/i.test(q);
 const lowHeight=/\b(?:(?:below|under|less than|mas mababa(?: sa)?|lower than|up to|hanggang)\s*(?:3|three)\s*(?:ft|feet|foot)|(?:3|three)\s*(?:ft|feet|foot)\s*(?:and below|or below|or less|or shorter|pababa|paibaba|below)|(?:[012](?:\.\d+)?)\s*(?:ft|feet|foot))\b/i.test(q);
 return feeIntent&&lowHeight;
}
const rules={
 accommodationRequired:/\b(?:entrance(?: fee)? only|only (?:the )?entrance(?: fee)?|entrance(?: fee)? (?:lang|lamang|na lang|na lamang)|(?:entrance|admission)[ -]only|(?:without|no|not book(?:ing)?|not rent(?:ing)?)\s+(?:(?:booking|renting|reserving)\s+)?(?:an?\s+|any\s+|the\s+)?(?:accommodations?|rooms?|cottages?|kubo|kwarto|kuwarto)|(?:walang|hindi mag[ -]?(?:book|rent|reserve)|di mag[ -]?(?:book|rent|reserve)|kahit walang)\s+(?:ng\s+)?(?:accommodations?|rooms?|cottages?|kubo|kwarto|kuwarto)|(?:required|mandatory|necessary|kailangan|need to|have to|must)\b.{0,45}\b(?:accommodations?|rooms?|cottages?|kubo|kwarto|kuwarto)|(?:accommodations?|rooms?|cottages?|kubo|kwarto|kuwarto)\b.{0,30}\b(?:required|mandatory|necessary|kailangan|optional)|(?:swim(?:ming)?|pool|ligo|maligo)\s+(?:lang|lamang|only))\b/i,
 poolDepth:/\b(?:kidd?ie pool|kids?'? pool|children'?s pool|pool depth|pool.*(?:deep|depth|lalim)|(?:how deep|gaano kalalim|ilang feet|ilang ft|lalim|depth).*pool|(?:how many|ilan|ilang).*pools?)\b/i,
 beach:/\b(?:beach|sea|ocean|dagat)\b.*\b(?:swim|swimming|maligo|ligo|hours?|oras|open|allowed|pwede|puwede|bawal|until|hanggang)\b|\b(?:swim|swimming|maligo|ligo|hours?|oras|open|allowed|pwede|puwede|bawal|until|hanggang)\b.*\b(?:beach|sea|ocean|dagat)\b/i,
 grilling:/\b(?:grilling|grill(?:s|ing)? area|grill rental|ihawan|mag-?ihaw|barbecue area|bbq area)\b/i,
 toiletries:/\b(?:toiletries|shampoo|soap|sabon|toothbrush(?:es)?|toothpaste)\b/i,
 towels:/\b(?:towels?|tuwalya)\b/i,
 showers:/\b(?:hot (?:and cold )?(?:water|showers?)|cold showers?|hot shower|heated shower|water heater|mainit na tubig|mainit na shower)\b/i,
 water:/\b(?:drinking water|bottled water|complimentary water|free water|libreng tubig|tubig na inumin)\b/i,
 generator:/\b(?:generator|power backup|backup power|brownout|blackout|power outage)\b/i,
 safety:/\b(?:life[ -]?guards?|security guards?|security personnel|bantay sa pool|guard sa resort)\b/i,
 accessibility:/\b(?:wheelchair|wheel chair|accessible facilities|wheelchair.accessible|pwd access|accessible ramp)\b/i,
 bedding:/\b(?:extra (?:beds?|mattress(?:es)?|bedding|pillows?|blankets?)|additional (?:beds?|mattress(?:es)?|pillows?|blankets?)|dagdag(?: na)? (?:kama|kutson|unan|kumot)|(?:request|rent|hiram|rentahan).{0,25}(?:mattress|kutson|unan|kumot))\b|\b(?:magkano|how much|price|rate|fee|bayad).{0,35}(?:mattress|kutson|extra bed)\b|\b(?:mattress|kutson|extra bed).{0,25}(?:magkano|price|rate|fee|bayad)\b/i,
 checkin:/\b(?:early check[ -]?in|late check[ -]?out|check[ -]?in early|check[ -]?out late|(?:maaga|mas maaga|advance).{0,25}check[ -]?in|check[ -]?in.{0,25}(?:maaga|mas maaga)|(?:late|extend|ma[ -]?late).{0,25}check[ -]?out|check[ -]?out.{0,25}(?:late|extend))\b/i,
 reschedule:/\b(?:reschedul(?:e|ed|ing)|rebook(?:ing)?|(?:change|move|modify|adjust|lipat|ililipat|palit|palitan|baguhin).{0,40}(?:reservation|booking|booked date|schedule|booking date))\b/i,
 discounts:/\b(?:pwd|senior(?: citizen)?s?|children|kids?|bata|child)\b.*\b(?:discount|entrance|admission|off|libre|bayad|fee|magkano|presyo)\b|\b(?:discount|entrance|admission|off|libre|bayad|fee|magkano|presyo)\b.*\b(?:pwd|senior(?: citizen)?s?|children|kids?|bata|child)\b/i,
 birthday:/\b(?:birthday|bday|b-day|kaarawan|celebrant|may birthday)\b.*\b(?:free|libre|promo|discount|entrance|admission|fee|bayad|celebrant)\b|\b(?:free|libre|promo|discount|entrance|admission|fee|bayad)\b.*\b(?:birthday|bday|b-day|kaarawan|celebrant)\b|\b(?:birthday|bday|b-day|kaarawan|celebrant)\b.*\b(?:id|proof|requirements?|mismo|actual|valid)\b|\b(?:id|proof|requirements?|mismo|actual|valid)\b.*\b(?:birthday|bday|b-day|kaarawan|celebrant)\b/i
};
const TAGLISH={
 accommodationRequired:"Hindi po puwedeng entrance fee lang ang bayaran. Required po na mag-book muna ng accommodation, gaya ng room o cottage, kahit day tour o walk-in. Separate po ang applicable entrance fee.",
 poolDepth:"Ang kiddie pool po ay 3 ft deep. Ang main pool ay isang pool na pababa ang lalim, mula 5 ft hanggang 8 ft.",
 beach:"Pwede po maligo sa dagat sa designated 6 AM hanggang 7 PM na schedule. Sundin din po ang instructions ng resort staff at current safety conditions.",
 grilling:"Yes po, may grilling area sa bawat cottage at libre itong gamitin. Sa Front Desk po i-confirm kung may provided na charcoal o grilling equipment.",
 toiletries:"May provided toiletries po sa rooms, pero wala sa public CR. Sa Front Desk po i-confirm ang exact items at quantities.",
 towels:"Yes po, may provided towels sa rooms. Libre rin po ang additional towels kapag nag-request kayo.",
 showers:"Sa rooms lang po ang hot and cold showers. Walang hot water sa public showers.",
 water:"May provided drinking water po sa rooms. Depende sa room capacity ang dami; sa Front Desk po i-confirm ang exact quantity.",
 generator:"Yes po, may generator ang resort kapag brownout. Hindi pa confirmed ang coverage at gaano katagal ang operation nito.",
 safety:"May lifeguards at security guards po sa resort. Hindi pa confirmed ang staffing hours, kaya sundin pa rin po ang safety instructions ng staff.",
 accessibility:"Wala po kaming dedicated wheelchair-accessible facilities. Puwede pong magtanong sa Front Desk tungkol sa specific access needs ninyo.",
 bedding:"Pwede po mag-request ng extra bedding. Ang additional mattress ay ₱200 bawat isa, subject sa availability. Sa Front Desk po i-confirm ang charges kung may request na ibang bedding.",
 checkin:"Pwede po mag-early check-in nang walang additional charge basta ready na ang accommodation. Hindi ito guaranteed. Bawal po ang late checkout.",
 reschedule:"Hindi po puwedeng mag-reschedule ng confirmed booking. Puwede i-cancel ang eligible pending o approved booking sa My Bookings within 24 hours mula nang mag-book, bago ang scheduled check-in at kung hindi pa naka-check-in. Manual po ang refund review; hindi automatic.",
 discounts:"May 20% entrance discount po kada eligible chargeable bata, Senior Citizen o PWD, hindi sa accommodation. Sa 100% payment, optional ang Senior/PWD ID upload o camera capture. Isang discount lang kada tao; hindi verified ang authenticity ng ID. Sa Front Desk po ang adjustment kung hindi nakapag-upload, pati qualified children.",
 underThree:"Hindi po automatic na libre ang entrance dahil 3 ft pababa ang height ng bata. Sa Front Desk po i-confirm ang applicable entrance fee at eligibility bago mag-book.",
 birthday:"Wala po akong verified na birthday promo o libreng entrance para sa celebrants. Sa Front Desk po i-confirm kung may applicable na promotion. Regular accommodation at entrance fees po muna ang basehan."
};
function matchConfirmedGuestFacts(message){
 const q=clean(message);
 if(!q||q.length>300||/\b(?:recommend|suggest|compare|booking status|payment status|refund status|reserve for|book for|how to make|how to build)\b/i.test(q))return [];
 const topics=Object.keys(rules).filter(key=>rules[key].test(q));
 if(isUnderThreeEntranceInquiry(q))topics.unshift("underThree");
 if(!topics.length)return [];
 // Only resort questions; avoid turning unrelated consumer queries into FAQs.
 if(!/\b(?:resort|hotel|rooms?|cottages?|pool|beach|sea|dagat|public|front desk|nyo|niyo|ninyo|kayo|do you|your|may|meron|kasama|included|provided|is there|are there|how|what|which|where|gaano|saan|pwede|puwede|paano|bawal|libre|free|discount|can i|can we|is it|are|does|ilang|ilan|ano|anong|magkano|early|late|birthday|pwd|senior|bata|extra|entrance|admission|day tour|swimming|ligo|maligo|accommodation|accommodations|mandatory|required|kailangan)\b/i.test(q))return [];
 // Mixed verified policy or inventory questions not covered here retain
 // their normal complete-answer route with these facts in the model prompt.
 if(/\b(?:and|at|also|pati|tsaka|plus)\b/i.test(q)&&/\b(?:parking|wifi|wi-fi|corkage|pets?|free meals?|restobar|karaoke|speakers?|room rates?|room prices?)\b/i.test(q))return [];
 // Specific unconfirmed details should not be asserted (the answer qualifies these).
 if(topics.includes("showers")&&/\b(?:where|saan|location)\b/i.test(q))return [];
 // A question about public toilet supplies gets the toiletries policy.
 // A question about the beach's location, not swimming hours, stays outside this route.
 return topics;
}
function confirmedGuestFactsBody(topics,language="english"){
 const local=language==="taglish"||language==="tagalog";
 return topics.map(key=>local?TAGLISH[key]:FACTS[key]).filter(Boolean).join("\n\n");
}
function confirmedGuestFactsReply(topics,language="english"){
 const local=language==="taglish"||language==="tagalog";
 const body=confirmedGuestFactsBody(topics,language);
 if(!body)return "";
 if(topics.includes("accommodationRequired"))return body+(local?" Gusto niyo po bang makita ang mga accommodation options namin?":" Would you like to see our accommodation options?");
 return body+(local?" Gusto niyo po ba ng Front Desk contact details?":" Would you like the Front Desk contact details?");
}
function confirmedGuestFactsPrompt(){return Object.entries(FACTS).map(([key,value])=>"- "+key+": "+value).join("\n");}
module.exports={FACTS,isUnderThreeEntranceInquiry,matchConfirmedGuestFacts,confirmedGuestFactsBody,confirmedGuestFactsReply,confirmedGuestFactsPrompt};
