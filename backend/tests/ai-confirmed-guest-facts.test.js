"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {matchConfirmedGuestFacts,confirmedGuestFactsReply,confirmedGuestFactsPrompt}=require("../controllers/ai/aiConfirmedGuestFacts");
const cases=[
 ["Gaano kalalim ang pool?","poolDepth"],["May kiddie pool ba?","poolDepth"],["Ilang swimming pools meron?","poolDepth"],
 ["Pwede ba maligo sa dagat?","beach"],["What time can we swim at the beach?","beach"],
 ["May ihawan ba sa cottage?","grilling"],["May shampoo sa room?","toiletries"],["May sabon ba sa public CR?","toiletries"],
 ["May towels ba sa rooms?","towels"],["Does Family Room A have towels?","towels"],
 ["May hot shower ba sa resort?","showers"],["May libreng tubig na inumin ba?","water"],
 ["May generator ba kayo?","generator"],["May lifeguard at security guard ba?","safety"],
 ["Wheelchair accessible ba ang resort?","accessibility"],["Pwede ba mag-request ng extra mattress?","bedding"],
 ["Pwede early check-in?","checkin"],["Can I check out late?","checkin"],["Pwede ba mag-reschedule ng booking?","reschedule"],
 ["May discount ba sa senior citizen?","discounts"],["Magkano entrance fee ng bata?","discounts"],
 ["May birthday promo ba kayo?","birthday"],["Libre entrance ng celebrant?","birthday"]
];
for(const [q,key] of cases)test("Confirmed guest FAQ: "+q,()=>{assert.ok(matchConfirmedGuestFacts(q).includes(key));assert.ok(confirmedGuestFactsReply([key],"taglish").endsWith("?"));});
test("Multi-fact questions preserve both confirmed topics",()=>assert.deepEqual(matchConfirmedGuestFacts("May towel at shampoo ba sa rooms?").sort(),["toiletries","towels"]));
test("Do not hijack independent room searches or unrelated topics",()=>{
 for(const q of ["Recommend a room for 7 guests","May parking at towels ba?","How much is my remaining balance?","May free meal ba sa rooms?","Where are the public showers?","What is the biggest room?","How to build a generator?","May shower ba sa resort?"])assert.deepEqual(matchConfirmedGuestFacts(q),[],q);
});
test("Verified mattress price and child criteria; no refund guarantee or stacking promise",()=>{
 assert.match(confirmedGuestFactsReply(["bedding"],"taglish"),/₱200 bawat isa/);
 assert.match(confirmedGuestFactsReply(["reschedule"],"taglish"),/within 24 hours.*bago ang scheduled check-in.*hindi automatic/);
 assert.match(confirmedGuestFactsReply(["discounts"],"taglish"),/20% entrance discount|20% off entrance/);
 assert.match(confirmedGuestFactsPrompt(),/current verified database-backed entrance rates and child criteria/);
});
test("New confirmed FAQ route precedes generic fallback and returns no accommodation cards",()=>{
 const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 const i=src.indexOf("if(confirmedGuestFacts.length){");
 assert.ok(i>src.indexOf("const knownScope =")&&i<src.indexOf("if(onlineBalanceMethod || unknownPropertyDetail)"));
 assert.match(src.slice(i,i+850),/recommendation_cards:\[\]/);
});

test("Additional confirmed facts match the latest resort policy",()=>{
 const checks=[["beach",/6 AM hanggang 7 PM/],["grilling",/libre itong gamitin/],["towels",/Libre rin po ang additional towels/],["showers",/Sa rooms lang.*Walang hot water sa public showers/],["discounts",/20% entrance discount|20% off entrance/],["birthday",/Wala po akong verified na birthday promo/],["bedding",/₱200 bawat isa/]];
 for(const [key,pattern] of checks)assert.match(confirmedGuestFactsReply([key],"taglish"),pattern,key);
 assert.doesNotMatch(confirmedGuestFactsPrompt(),/3 PM–7 PM|Additional towel charges are not confirmed|Exact mattress charge/);
 for(const [q,key] of [["Magkano mattress?","bedding"],["How much is a mattress?","bedding"],["May hot shower sa public CR?","showers"],["Libre ba ang below 3 ft?","underThree"],["Need valid ID ba sa birthday?","birthday"]])assert.ok(matchConfirmedGuestFacts(q).includes(key),q);
});
test("Chatbot mattress rate stays aligned with actual Front Desk rate",()=>{
 const src=fs.readFileSync(path.join(__dirname,"../controllers/frontdesk/frontdeskExtraBedController.js"),"utf8");
 const rate=Number(src.match(/const EXTRA_BED_RATE\s*=\s*(\d+)\s*;/)?.[1]);
 assert.equal(rate,200);
 assert.ok(confirmedGuestFactsReply(["bedding"],"english").includes("₱"+rate+" per bed"));
});

test("Mandatory accommodation policy answers entrance-only and walk-in inquiries",()=>{
 const questions=["Pwede ba entrance fee lang?","Entrance only","Can we swim without booking a room?","Pwede ba kahit walang accommodation?","Required ba mag-book ng cottage?","Can we visit without a cottage?","Is accommodation mandatory?","Pwede ba maligo lang?"];
 for(const q of questions)assert.ok(matchConfirmedGuestFacts(q).includes("accommodationRequired"),q);
 assert.match(confirmedGuestFactsReply(["accommodationRequired"],"taglish"),/Hindi po puwedeng entrance fee lang.*Required po.*kahit day tour o walk-in/);
 assert.match(confirmedGuestFactsReply(["accommodationRequired"],"english"),/Entrance-only visits are not allowed/);
 assert.match(confirmedGuestFactsPrompt(),/Free or discounted entrance does not waive the mandatory accommodation booking/);
 for(const q of ["Magkano entrance fee?","May discount ba sa senior citizen?","Anong room ang meron kayo?","How much is Family Room A?","May free meal ba sa rooms?","Day tour lang pwede ba?"])assert.ok(!matchConfirmedGuestFacts(q).includes("accommodationRequired"),q);
 const {acceptedOffer}=require("../controllers/ai/aiFollowUpQuestions");
 assert.equal(acceptedOffer("oo",[{role:"assistant",text:confirmedGuestFactsReply(["accommodationRequired"],"taglish")}])?.message,"Anong mga accommodation meron kayo?");
});

test("Birthday promotions are not advertised or promised",()=>{
 for(const q of ["May birthday promo ba kayo?","Libre entrance ng celebrant?","Is there a birthday discount?"]){
  assert.ok(matchConfirmedGuestFacts(q).includes("birthday"),q);
  assert.match(confirmedGuestFactsReply(["birthday"],"english"),/promotion is not confirmed/);
  assert.match(confirmedGuestFactsReply(["birthday"],"taglish"),/Wala po akong verified na birthday promo/);
 }
 assert.doesNotMatch(confirmedGuestFactsPrompt(),/celebrant receives free entrance/i);
 const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 assert.match(src,/Do not advertise or promise any birthday promotion/);
 assert.doesNotMatch(src,/confirmed birthday celebrant free entrance/i);
});

test("Child height-based free entrance is not advertised or guaranteed",()=>{
 for(const q of ["Libre ba ang below 3 ft?","Libre ba ang 3ft pababa na bata?","Is a child under three feet free?","May bayad ang 2.5 ft na bata?"]){assert.ok(matchConfirmedGuestFacts(q).includes("underThree"),q);}
 assert.match(confirmedGuestFactsReply(["underThree"],"english"),/not guaranteed/);
 assert.match(confirmedGuestFactsReply(["underThree"],"taglish"),/Hindi po automatic na libre/);
 assert.doesNotMatch(confirmedGuestFactsReply(["discounts"],"english"),/children below 3 ft have free entrance/i);
 assert.doesNotMatch(confirmedGuestFactsReply(["discounts"],"taglish"),/Libre po ang entrance ng batang below/i);
 assert.doesNotMatch(confirmedGuestFactsPrompt(),/children below 3 ft have free entrance/i);
 const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");assert.match(src,/Never promise automatic free entrance for children/);
});

test("Static guest FAQ matches current policy without quoting unsupported amounts or stacking",()=>{
 for(const language of ["english","taglish"]){const body=confirmedGuestFactsReply(["discounts"],language);assert.match(body,/20% entrance discount|20% off entrance/);assert.doesNotMatch(body,/₱|3–10 years|3–4 ft|fixed special entrance rates/);}
 assert.match(confirmedGuestFactsPrompt(),/20% off entrance/);
});
