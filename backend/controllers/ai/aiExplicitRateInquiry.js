"use strict";
// A simple listed rate question is an informational read, not a booking,
// payment or date-specific availability search. Do not consult saved focus.
const {requestedCategory,categoryMatches,findExactNamedRoom}=require("./aiVerifiedPreview");
const {isTestListing}=require("./aiCatalogTypeBrowse");
function explicitRateInquiry(message){
 const q=String(message||"").normalize("NFKC").trim().toLowerCase().replace(/[?.!]+$/,"");
 if(!q||q.length>150||!/^(?:magkano|how much|what (?:is|are)|presyo|rates?|prices?)\b/.test(q))return null;
 const slots=[[/\b(?:overnight|night|gabi)\b/,"overnight_price","Overnight"],[/\b(?:day tour|daytime|umaga)\b/,"day_price","Day Tour"],[/\bextended(?: stay)?\b/,"extended_price","Extended Stay"]].filter(([pattern])=>pattern.test(q));
 if(slots.length!==1)return null;
 const category=requestedCategory(q);
 if(!category&&!/\baccommodations?\b/.test(q))return null;
 // Only simple rate language and known accommodation nouns; anything else
 // (date, deposit, quantity, amenity, comparison) stays in its original route.
 const rest=q.replace(/\b(?:magkano|how much|what is|what are|presyo|rates?|prices?|overnight|night|gabi|day tour|daytime|umaga|extended stay|extended|single room cottage|single room poolside|single room pool side|family rooms?|double rooms?|single rooms?|pool shades?|small nipa huts?|big nipa huts?|nipa huts?|big shades?|small shades?|shades?|rooms?|cottages?|accommodations?|function areas?|pavilions?|kwarto|kuwarto|kubo|po|ang|ng|mga|sa|ba|naman|niyo|ninyo|nyo|the|for|of|is|are|your|per|a|an)\b/g,"").replace(/\s+/g,"");
 if(rest&&!/^[a-z]$|^\d{1,3}[a-z]?$/.test(rest))return null;
 return {category:category||"all",key:slots[0][1],label:slots[0][2],target:q,named:Boolean(rest)};
}
function explicitRateReply(intent,catalog,language){
 const tl=["tagalog","taglish"].includes(language);
 const active=(Array.isArray(catalog)?catalog:[]).filter(r=>String(r.status||"").trim().toLowerCase()==="available"&&!isTestListing(r.room_name));
 const exact=findExactNamedRoom(active,intent.target);
 const valid=r=>Number(r[intent.key])>0&&Number.isFinite(Number(r[intent.key]));
 const matching=(exact?[exact]:intent.named?[]:active.filter(r=>(intent.category==="all"||categoryMatches(r,intent.category))&&(intent.category!=="cottage"||!/^rooms?$/i.test(String(r.category_name||"").trim())))).filter(valid);
 matching.sort((a,b)=>Number(a[intent.key])-Number(b[intent.key])||Number(a.id)-Number(b.id));
 const money=n=>"₱"+Number(n).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});
 if(!matching.length)return {rows:[],reply:tl?"Wala po akong makitang verified "+intent.label+" rate para sa hinahanap ninyong accommodation. Gusto niyo po bang makita ang ibang listed options?":"I couldn't verify a listed "+intent.label+" rate for that accommodation. Would you like to see other listed options?"};
 const low=Number(matching[0][intent.key]),high=Number(matching.at(-1)[intent.key]);
 const rate=low===high?money(low):money(low)+"–"+money(high);
 const rows=matching.slice(0,3);
 return {rows,reply:tl?"Ang listed "+intent.label+" rate "+(exact?"ng "+exact.room_name:"ng matching accommodations")+" ay "+rate+". Separate po ang entrance fees at hindi pa checked ang date availability. Anong date po ang balak ninyong pumunta?":"The listed "+intent.label+" rate "+(exact?"for "+exact.room_name:"for matching accommodations")+" is "+rate+". Entrance fees are separate, and date availability has not been checked. What date are you planning to visit?"};
}
module.exports={explicitRateInquiry,explicitRateReply};