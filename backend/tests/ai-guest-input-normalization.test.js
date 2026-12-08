"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {normalizeGuestInput}=require("../controllers/ai/aiGuestInputNormalization");
const {broadCatalogInquiry,isGeneralPricingGuideQuestion}=require("../controllers/ai/aiCatalogTypeBrowse");
const {matchConfirmedGuestFacts}=require("../controllers/ai/aiConfirmedGuestFacts");
const {matchComplimentaryMeals,matchPublicWashrooms}=require("../controllers/ai/resortInquiryKnowledge");
const cases=[
 ["anu mga accomodation meron kau?","ano mga accommodation meron kayo?"],
 ["mgkano cottges nyu","magkano cottages nyo"],
 ["what rooms u have?","what rooms do you have?"],
 ["ano ano mga accomodations meron kayo?","anong mga accommodations meron kayo?"],
 ["may free meel ba sa room?","may free meal ba sa room?"],
 ["pde ba entrnce fee lang?","pwede ba entrance fee lang?"],
 ["may shwer ba sa resort?","may shower ba sa resort?"],
 ["may free towles ba sa rooms?","may free towels ba sa rooms?"],
 ["magkno extra matress?","magkano extra mattress?"],
 ["may birhtday promo ba?","may birthday promo ba?"],
 ["availble Family Room B sa Dec 18, 2026 for 7 pax?","available Family Room B sa Dec 18, 2026 for 7 pax?"],
 ["hm Family Room A","how much Family Room A"],
 ["may availble room for 4 pax on 2026-12-18?","may available room for 4 pax on 2026-12-18?"]
];
for(const [input,expected] of cases)test("Normalize: "+input,()=>assert.equal(normalizeGuestInput(input),expected));
test("Preserve numbers, names, codes, negation and unrelated vocabulary",()=>{
 for(const input of ["Family Room A 2 pax ₱3500","Family Room B","Room-101","ABC123","https://example.com/availble","do not cancel my booking","may rum ba?","preservation","write a program","\"accomodation\""])assert.equal(normalizeGuestInput(input),input);
});
test("Normalized FAQ reaches the same grounded handlers",()=>{
 assert.equal(broadCatalogInquiry(normalizeGuestInput("anu mga accomodation meron kau?"))?.category,"all");
 assert.equal(broadCatalogInquiry(normalizeGuestInput("what rooms u have?"))?.category,"room");
 assert.ok(isGeneralPricingGuideQuestion(normalizeGuestInput("mgkano cottges nyu")));
 assert.ok(matchComplimentaryMeals(normalizeGuestInput("may free meel ba sa room?")));
 assert.ok(matchPublicWashrooms(normalizeGuestInput("may shwer ba sa resort?")));
 for(const [q,key] of [["pde ba entrnce fee lang?","accommodationRequired"],["magkno extra matress?","bedding"],["may birhtday promo ba?","birthday"]])assert.ok(matchConfirmedGuestFacts(normalizeGuestInput(q)).includes(key),q);
});
test("Normalization precedes deterministic routing without bypassing the original off-topic guard",()=>{
 const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 assert.ok(src.indexOf("if(!isExplicitlyUnrelated(originalGuestMessage))message=normalizeGuestInput(originalGuestMessage);")<src.indexOf("const knownScope ="));
 assert.match(src,/if \(!knownScope && !orphanNumeric && !isExplicitlyUnrelated\(message\)\)/);
});
