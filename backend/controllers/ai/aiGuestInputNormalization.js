"use strict";
// Conservative, local corrections for established resort FAQ vocabulary.
// No arbitrary autocorrect, no guessing named units, amounts, codes or dates.
const groups={
 accommodation:["accomodation","acommodation","acomodation","accommmodation","accommodtion","accomodtion","accommadation"],
 accommodations:["accomodations","acommodations","acomodations","accommmodations","accommodtions","accomodtions","accommadations"],
 cottage:["cotage","cottge","cottgae","cottagge"],
 cottages:["cotages","cottges","cottags","cottgaes"],
 availability:["availabilty","availablity","availibility"],
 available:["availble","avaiable","avialable","availabe","avalaible"],
 reservation:["resrvation","reservaton","resrevation"],
 reservations:["resrvations","reservatons","resrevations"],
 booking:["bokking","bookng","bokking","boooking"],
 amenities:["ameneties","amenetys","amenitiese","amenties","aminities","amenitis"],
 facilities:["facilites","facilties","facillities"],
 entrance:["entrnce","entrace","entance"],
 payment:["paymnt","paymet","paymnet"],
 downpayment:["downpaymnt","downpaymet","downpaymnet"],
 parking:["parkng","parkinng"],
 shower:["shwer","showr","shwoer"],
 showers:["shwers","showrs","shwoers"],
 swimming:["swiming","swimmng","swmming"],
 pool:["pooll","poool"],
 breakfast:["brekfast","breakfst","breakfest"],
 meal:["meel","meall"],
 mattress:["matress","mattres","matrress"],
 towels:["towles","towells","towls"],
 shampoo:["shampo","shampu"],
 birthday:["birhtday","birtday","birthdy","bday"],
 discount:["discout","dicsount","discont"],
 generator:["genarator","genrator","generater"],
 lifeguard:["lifegaurd","lifegard"],
 wheelchair:["wheelchar","wheelchiar"],
 refund:["refnd","refunnd"],
 cancellation:["cancelation","cancellaton"],
 reschedule:["rescedule","reshedule","reschdule"],
 overnight:["overnigt","overnigth"],
 magkano:["magkno","mgkano","magkanu"],
 pwede:["pede","pwde","puwde","pde","pwed"],
 meron:["merun","meronn"],
 ano:["anu"],
 anong:["anung"],
 kayo:["kau","kayoo"],
 nyo:["nyu","niyu"],
 paano:["pano","paanu"],
 ilan:["ilann"],
 libre:["libree"]
};
const aliases=new Map();
for(const [canonical,variants] of Object.entries(groups))for(const word of variants)if(word!==canonical)aliases.set(word,canonical);
function normalizeGuestInput(value){
 if(typeof value!=="string"||!value||value.length>600)return value;
 // Preserve machine-like inputs, links and quoted text exactly.
 if(/https?:\/\/|www\.|@|[\x60"“”]|[A-Za-z][A-Za-z0-9]*[-_]\d|(?:\b[A-Z]{2,}\d{2,}\b)/u.test(value))return value;
 let q=value.replace(/\b[A-Za-z]+\b/g,(word,offset,whole)=>{
   // Never modify an alphanumeric identifier or a hyphenated token fragment.
   if(/[\w-]/.test(whole[offset-1]||"")||/[\w-]/.test(whole[offset+word.length]||""))return word;
   return aliases.get(word.toLowerCase())||word;
 });
 q=q.replace(/^\s*hm(?=\s|[?!]|$)/i,"how much")
   .replace(/\b(?:do|can|would|will) u\b/gi,m=>m.slice(0,-1)+"you")
   .replace(/\bu have\b/gi,"you have")
   .replace(/\bmg\s+kano\b/gi,"magkano")
   .replace(/\bdaytour\b/gi,"day tour")
   .replace(/\bcheckin\b/gi,"check-in")
   .replace(/\bcheckout\b/gi,"check-out")
   .replace(/^(?:ano[ -]+ano)(?: po)?(?: ang)?(?: mga)? (?=(?:accommodations?|rooms?|cottages?)\b)/i,"anong mga ")
   .replace(/^(?:what|which) (accommodations?|rooms?|cottages?) (?:you|you guys) have\b/i,"what $1 do you have");
 return q;
}
module.exports={normalizeGuestInput};
