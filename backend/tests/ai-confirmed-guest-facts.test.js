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
test("No unverified mattress price, refund guarantee, child age or stacking promise",()=>{
 assert.match(confirmedGuestFactsReply(["bedding"],"taglish"),/additional charge.*exact charge/);
 assert.match(confirmedGuestFactsReply(["reschedule"],"taglish"),/within 24 hours.*bago ang scheduled check-in.*hindi automatic/);
 assert.match(confirmedGuestFactsReply(["discounts"],"taglish"),/20%.*entrance fee/);
 assert.match(confirmedGuestFactsPrompt(),/Exact child age criteria/);
});
test("New confirmed FAQ route precedes generic fallback and returns no accommodation cards",()=>{
 const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 const i=src.indexOf("if(confirmedGuestFacts.length){");
 assert.ok(i>src.indexOf("const knownScope =")&&i<src.indexOf("if(onlineBalanceMethod || unknownPropertyDetail)"));
 assert.match(src.slice(i,i+850),/recommendation_cards:\[\]/);
});
