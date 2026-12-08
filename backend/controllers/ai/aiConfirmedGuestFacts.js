"use strict";
// Resort information confirmed by project owner 2026-12-08.
// Informational only: no pricing mutations, reservation writes or eligibility decisions.
const FACTS=Object.freeze({
 poolDepth:"The kiddie pool is 3 ft deep. The main pool is one pool with a sloping depth of 5–8 ft, not separate 5-ft and 8-ft pools.",
 beach:"Sea swimming is restricted to the designated 3 PM–7 PM window; follow staff instructions and current safety conditions. This is separate from swimming pool hours.",
 grilling:"Each cottage has a grilling area. Grill-use fees, charcoal, equipment and other rules are not confirmed.",
 toiletries:"Toiletries are provided in rooms, not in public washrooms. Exact brands and quantities are not confirmed.",
 towels:"Towels are provided in rooms, and guests can request additional towels if needed. Additional towel charges are not confirmed.",
 showers:"Hot and cold showers are available at the resort. Which specific showers have hot water is not confirmed.",
 water:"Drinking water is provided in rooms; quantity depends on room capacity. Exact bottle counts, size and refill terms are not confirmed.",
 generator:"A generator is available during power outages. Coverage and runtime are not confirmed.",
 safety:"The resort has lifeguards and security guards. Staffing hours and coverage are not confirmed; never promise constant supervision.",
 accessibility:"The resort does not have dedicated wheelchair-accessible facilities. Specific access conditions must be checked with Front Desk.",
 bedding:"Extra bedding can be requested; extra mattresses have an additional charge. Exact mattress charge, availability and pillow/blanket fees are not confirmed.",
 checkin:"Early check-in is permitted without an extra charge only if the accommodation is ready; it is not guaranteed. Late checkout is not allowed. Fixed booked schedules remain in effect.",
 reschedule:"Confirmed reservations cannot be rescheduled. Eligible pending or approved bookings can be cancelled in My Bookings within 24 hours from booking AND before scheduled check-in begins, if not checked in. Refunds are reviewed manually; no automatic refund.",
 discounts:"Children, senior citizens and PWD guests receive a 20% discount on entrance fees only. Exact child age criteria, required proof and discount stacking are not confirmed; Front Desk verifies eligibility and final charges.",
 birthday:"The birthday celebrant receives free entrance. This does not waive accommodation fees or other guests' entrance fees. Proof requirements, valid dates and combination with other discounts are not confirmed."
});
const clean=v=>String(v||"").normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").trim();
const rules={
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
 bedding:/\b(?:extra (?:beds?|mattress(?:es)?|bedding|pillows?|blankets?)|additional (?:beds?|mattress(?:es)?|pillows?|blankets?)|dagdag(?: na)? (?:kama|kutson|unan|kumot)|(?:request|rent|hiram|rentahan).{0,25}(?:mattress|kutson|unan|kumot))\b/i,
 checkin:/\b(?:early check[ -]?in|late check[ -]?out|check[ -]?in early|check[ -]?out late|(?:maaga|mas maaga|advance).{0,25}check[ -]?in|check[ -]?in.{0,25}(?:maaga|mas maaga)|(?:late|extend|ma[ -]?late).{0,25}check[ -]?out|check[ -]?out.{0,25}(?:late|extend))\b/i,
 reschedule:/\b(?:reschedul(?:e|ed|ing)|rebook(?:ing)?|(?:change|move|modify|adjust|lipat|ililipat|palit|palitan|baguhin).{0,40}(?:reservation|booking|booked date|schedule|booking date))\b/i,
 discounts:/\b(?:pwd|senior(?: citizen)?s?|children|kids?|bata|child)\b.*\b(?:discount|entrance|admission|off|libre|bayad|fee|magkano|presyo)\b|\b(?:discount|entrance|admission|off|libre|bayad|fee|magkano|presyo)\b.*\b(?:pwd|senior(?: citizen)?s?|children|kids?|bata|child)\b/i,
 birthday:/\b(?:birthday|bday|b-day|kaarawan|celebrant|may birthday)\b.*\b(?:free|libre|promo|discount|entrance|admission|fee|bayad|celebrant)\b|\b(?:free|libre|promo|discount|entrance|admission|fee|bayad)\b.*\b(?:birthday|bday|b-day|kaarawan|celebrant)\b/i
};
const TAGLISH={
 poolDepth:"Ang kiddie pool po ay 3 ft deep. Ang main pool ay isang pool na pababa ang lalim, mula 5 ft hanggang 8 ft.",
 beach:"Pwede po maligo sa dagat sa designated 3 PM hanggang 7 PM na schedule. Sundin din po ang instructions ng resort staff at current safety conditions.",
 grilling:"Yes po, may grilling area sa bawat cottage. Sa Front Desk po i-confirm kung may bayad o kung may provided na grilling equipment.",
 toiletries:"May provided toiletries po sa rooms, pero wala sa public CR. Sa Front Desk po i-confirm ang exact items at quantities.",
 towels:"Yes po, may provided towels sa rooms at puwede kayong mag-request ng dagdag kung kulang. Sa Front Desk po i-confirm kung may charge ang dagdag.",
 showers:"May hot and cold showers po sa resort. Sa Front Desk po i-confirm kung aling shower ang may hot water.",
 water:"May provided drinking water po sa rooms. Depende sa room capacity ang dami; sa Front Desk po i-confirm ang exact quantity.",
 generator:"Yes po, may generator ang resort kapag brownout. Hindi pa confirmed ang coverage at gaano katagal ang operation nito.",
 safety:"May lifeguards at security guards po sa resort. Hindi pa confirmed ang staffing hours, kaya sundin pa rin po ang safety instructions ng staff.",
 accessibility:"Wala po kaming dedicated wheelchair-accessible facilities. Puwede pong magtanong sa Front Desk tungkol sa specific access needs ninyo.",
 bedding:"Pwede po mag-request ng extra bedding, pero may additional charge ang extra mattress. Sa Front Desk po i-confirm ang availability at exact charge.",
 checkin:"Pwede po mag-early check-in nang walang additional charge basta ready na ang accommodation. Hindi ito guaranteed. Bawal po ang late checkout.",
 reschedule:"Hindi po puwedeng mag-reschedule ng confirmed booking. Puwede i-cancel ang eligible pending o approved booking sa My Bookings within 24 hours mula nang mag-book, bago ang scheduled check-in at kung hindi pa naka-check-in. Manual po ang refund review; hindi automatic.",
 discounts:"May 20% discount po sa entrance fee ng bata, senior citizen at PWD. Entrance fee lang po ito, hindi accommodation. Sa Front Desk po iko-confirm ang eligibility at final amount.",
 birthday:"Libre po ang entrance fee ng birthday celebrant. Hindi po kasama sa libre ang accommodation o entrance ng ibang guests. Sa Front Desk po i-confirm ang eligibility requirements."
};
function matchConfirmedGuestFacts(message){
 const q=clean(message);
 if(!q||q.length>300||/\b(?:recommend|suggest|compare|booking status|payment status|refund status|reserve for|book for|how to make|how to build)\b/i.test(q))return [];
 const topics=Object.keys(rules).filter(key=>rules[key].test(q));
 if(!topics.length)return [];
 // Only resort questions; avoid turning unrelated consumer queries into FAQs.
 if(!/\b(?:resort|hotel|rooms?|cottages?|pool|beach|sea|dagat|public|front desk|nyo|niyo|ninyo|kayo|do you|your|may|meron|kasama|included|provided|is there|are there|how|what|which|where|gaano|saan|pwede|puwede|paano|bawal|libre|free|discount|can i|can we|is it|are|does|ilang|ilan|ano|anong|early|late|birthday|pwd|senior|bata|extra)\b/i.test(q))return [];
 // Mixed verified policy or inventory questions not covered here retain
 // their normal complete-answer route with these facts in the model prompt.
 if(/\b(?:and|at|also|pati|tsaka|plus)\b/i.test(q)&&/\b(?:parking|wifi|wi-fi|corkage|pets?|free meals?|restobar|karaoke|speakers?|room rates?|room prices?)\b/i.test(q))return [];
 // Specific unconfirmed details should not be asserted (the answer qualifies these).
 if(topics.includes("showers")&&/\b(?:where|saan|location)\b/i.test(q))return [];
 // A question about public toilet supplies gets the toiletries policy.
 // A question about the beach's location, not swimming hours, stays outside this route.
 return topics;
}
function confirmedGuestFactsReply(topics,language="english"){
 const local=language==="taglish"||language==="tagalog";
 const body=topics.map(key=>local?TAGLISH[key]:FACTS[key]).filter(Boolean).join("\n\n");
 if(!body)return "";
 return body+(local?" Gusto niyo po ba ng Front Desk contact details?":" Would you like the Front Desk contact details?");
}
function confirmedGuestFactsPrompt(){return Object.entries(FACTS).map(([key,value])=>"- "+key+": "+value).join("\n");}
module.exports={FACTS,matchConfirmedGuestFacts,confirmedGuestFactsReply,confirmedGuestFactsPrompt};
