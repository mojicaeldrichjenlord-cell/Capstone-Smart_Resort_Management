"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const {DEFAULTS,initializePublicKnowledge,readPublicKnowledge,publicKnowledgeIntent,publicKnowledgeReply} = require("../services/publicResortKnowledge");
const {normalizeGuestInput} = require("../controllers/ai/aiGuestInputNormalization");
const {isExplicitlyUnrelated} = require("../controllers/ai/aiResortScopeGuard");

const rows = Object.entries(DEFAULTS).map(([setting_key,n])=>({setting_key,setting_value:n.toFixed(2)}));
async function reply(q, language="taglish", records=rows) {
  assert.equal(isExplicitlyUnrelated(q),false,q);
  const intent=publicKnowledgeIntent(normalizeGuestInput(q));
  assert.ok(intent,q);
  const data=await readPublicKnowledge({query:async(sql,params)=>{
    assert.match(sql,/^SELECT setting_key, setting_value FROM resort_settings WHERE setting_key IN/);
    assert.ok(params.every(key=>Object.hasOwn(DEFAULTS,key)));
    return [records];
  }});
  return publicKnowledgeReply(intent,data,language);
}
test("exact customer question: damaged room property, no invented fixed amount", async()=>{
  const r=await reply("paano kapag may nasira kami sa kwarto babayaran ba namin?");
  assert.match(r,/Responsible/);assert.match(r,/assess/);assert.doesNotMatch(r,/₱\d/);
});
test("exact customer question: GCash on remaining balance", async()=>{
  const r=await reply("pwede ba gcash payment yung remaining 50% na babayaran ko?");
  assert.match(r,/cash only/);assert.match(r,/50%/);assert.match(r,/Hindi puwede ang GCash/);
});
test("exact customer question: pool and beach night rate",async()=>{
  const r=await reply("magkano yung pool and beach entrance fee pag gabi?");
  assert.match(r,/Pool & Beach: Night ₱300 bawat adult/);assert.doesNotMatch(r,/₱250|₱200|₱150/);
});
test("day and night rates, beach only vs pool and beach",async()=>{
  assert.match(await reply("How much is the beach only entrance fee on a day tour?","english"),/Beach Only: Day ₱150 per adult/);
  assert.match(await reply("How much is the beach only entrance fee at night?","english"),/Beach Only: Night ₱200 per adult/);
  assert.match(await reply("How much is the pool and beach entrance fee for day tour?","english"),/Pool & Beach: Day ₱250 per adult/);
  assert.match(await reply("magkano ang entrance fee sa gabi?"),/₱300.*₱200/);
});
test("compound parking and entrance rate",async()=>{
  const r=await reply("Is parking free and how much is entrance fee?","english");
  assert.match(r,/Parking is free/);assert.match(r,/₱300/);assert.match(r,/₱150/);
});
test("no reschedule, cancellation, refund, hold",async()=>{
  assert.match(await reply("Can I reschedule my reservation?","english"),/No rescheduling/);
  assert.match(await reply("Can I cancel my reservation after 24 hours?","english"),/^No\..*24 hours.*before scheduled check-in/);
  assert.match(await reply("Will I receive a refund?","english"),/reviewed manually/);
  assert.match(await reply("What happens when the payment hold expires?","english"),/30 minutes.*existing payment status/);
});
test("missing or conflicting DB fact fails closed without a numeric quote",async()=>{
  const r=await reply("magkano yung pool and beach entrance fee pag gabi?","taglish",[]);
  assert.match(r,/Hindi ko po ma-verify/);assert.doesNotMatch(r,/₱/);
  const wrong=rows.map(row=>row.setting_key==="public_pool_beach_night"?{...row,setting_value:"999"}:row);
  const r2=await reply("magkano yung pool and beach entrance fee pag gabi?","taglish",wrong);
  assert.doesNotMatch(r2,/₱/);assert.match(r2,/Hindi ko po ma-verify/);
});
test("initialization adds only public keys and preserves existing rows",async()=>{
  let calls=0;
  await initializePublicKnowledge({query:async(sql,params)=>{
    calls++;assert.match(sql,/^INSERT INTO resort_settings/);assert.match(sql,/ON DUPLICATE KEY UPDATE setting_key = resort_settings.setting_key/);
    assert.equal(params.length,Object.keys(DEFAULTS).length*2);assert.ok(params.filter((_,i)=>i%2===0).every(k=>k.startsWith("public_")));
    assert.doesNotMatch(sql,/DELETE|ALTER|DROP|payment_transactions|reservations/i);
  }});
  assert.equal(calls,1);
});
test("named accommodation, transaction-specific and actual booking status stay in existing handlers",()=>{
  for(const q of ["How much is Family Room A?", "How many free entrance pax are included in Family Room A?", "Payment status DEC-19-002", "Can I see my reservation status?", "What is my remaining balance amount? How much?"])
    assert.equal(publicKnowledgeIntent(q),null,q);
});
test("compound questions preserve other verified facts and separate day/night types",async()=>{
  const {multiQuestionFaq,mixedQuestionPlan}=require("../controllers/ai/aiMultiQuestionFaq");
  const d=await readPublicKnowledge({query:async()=>[rows]});
  const resolver=q=>{const i=publicKnowledgeIntent(q);return i?{keys:i.map(x=>x.kind+":"+x.type+":"+x.slots),answer:publicKnowledgeReply(i,d,"english")}:null;};
  const multi=multiQuestionFaq("How much is Pool & Beach entrance fee at night? How much is Beach Only entrance fee during the day?","english",[],resolver);
  assert.match(multi.reply,/Night ₱300/);assert.match(multi.reply,/Day ₱150/);
  const plan=mixedQuestionPlan("How much is Family Room A? How much is Pool & Beach entrance fee at night?",{language:"english",isPrimary:q=>/Family Room A/i.test(q),publicPolicyResolver:resolver});
  assert.match(plan.primary,/Family Room A/);assert.match(plan.answers.join(" "),/Night ₱300/);
});
test("succeeding-days entrance fee is conditional and not confused with base fee",async()=>{
  const r=await reply("magkano ang pool and beach entrance fee sa second day?");
  assert.match(r,/₱100 per guest per day/);assert.match(r,/maaaring/);assert.doesNotMatch(r,/₱300|₱250/);
});
test("walk-in and Messenger policies distinguish initial payment from balance",async()=>{
  const r=await reply("Can I pay walk-in reservations with GCash?","english");
  assert.match(r,/same-day only/);assert.match(r,/100%/);assert.match(r,/proof/);
  const m=await reply("Can I book through Messenger with GCash?","english");
  assert.match(m,/50%/);assert.match(m,/full accommodation payment/);assert.match(m,/remaining accommodation balance is paid in cash/);
});
test("stay schedule, combined capacity, and payment capture",async()=>{
  assert.match(await reply("How many days can I stay with the 23 hours schedule?","english"),/up to 5 days/);
  assert.match(await reply("Can we exceed the combined capacity of the rooms?","english"),/cannot exceed/);
  assert.match(await reply("Is online payment automatically confirmed after successful payment capture?","english"),/successful PayPal capture/);
});
test("tomorrow or next day inquiry does not imply a succeeding day of stay",async()=>{
  const r=await reply("How much is pool and beach entrance fee the next day?","english");
  assert.doesNotMatch(r,/₱100/);assert.match(r,/₱250/);
});

test("Child height inquiries receive a qualified answer and never promise free admission",async()=>{
 for(const q of ["Libre ba ang entrance ng batang 3ft pababa?","Libre ba ang below 3 ft?","Is entrance free for a child under three feet?","Magkano entrance fee ng batang 2.5 ft?"]){
  const r=await reply(q,"english");assert.match(r,/Free entrance is not guaranteed/);assert.doesNotMatch(r,/children below 3 ft have free entrance/i);
 }
 for(const lang of ["english","taglish"]){const r=await reply("May entrance discount ba sa bata, senior at PWD?",lang);assert.doesNotMatch(r,/below 3 ft have free entrance|free entrance ang batang below/i);}
 assert.equal(publicKnowledgeIntent("How deep is the 3 ft kiddie pool?"),null);
});

test("Database special entrance rates match the actual Front Desk tariff and do not use the legacy flat percent",async()=>{
 const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
 const src=fs.readFileSync(path.join(__dirname,"../controllers/shared/bookingDiscountController.js"),"utf8");
 const tariff=vm.runInNewContext(src.match(/const ENTRANCE_RATES = (\{[\s\S]*?\n\});/)[1].replace(/^/,"(").concat(")"));
 for(const type of ["pool_beach","beach_only"])for(const slot of ["day","night"]){const actual=tariff[type][slot==="night"?"overnight":"day"];assert.equal(DEFAULTS["public_"+type+"_"+slot],actual.adult);assert.equal(DEFAULTS["public_"+type+"_"+slot+"_special"],actual.special);}
 assert.equal(Object.hasOwn(DEFAULTS,"public_entrance_discount_pct"),false);
 const generic=await reply("May discount ba sa senior citizen?","english");assert.match(generic,/aged 3–10 years with height 3–4 ft/);assert.match(generic,/Pool & Beach: Day ₱200; Night ₱250/);assert.match(generic,/Beach Only: Day ₱100; Night ₱150/);assert.doesNotMatch(generic,/20%/);
 const night=await reply("Magkano ang pool and beach entrance fee ng senior pag gabi?");assert.match(night,/Pool & Beach: Night ₱250/);assert.doesNotMatch(night,/₱300|₱200|Beach Only:/);
 const beach=await reply("How much is the beach only PWD entrance fee during the day?","english");assert.match(beach,/Beach Only: Day ₱100/);assert.doesNotMatch(beach,/₱150|Pool & Beach:/);
 const bilingual=await reply("How much is pool and beach entrance fee for adults and children at night?","english");assert.match(bilingual,/Night ₱300 per adult/);assert.match(bilingual,/Night ₱250/);
 const stale=rows.filter(x=>x.setting_key!=="public_pool_beach_day_special");assert.match(await reply("May discount ba sa senior citizen?","taglish",stale),/Hindi ko po ma-verify/);
 const changed=rows.map(x=>x.setting_key==="public_child_min_age"?{...x,setting_value:"2"}:x);const unavailable=await reply("May discount ba sa senior citizen?","english",changed);assert.match(unavailable,/can't verify/);assert.doesNotMatch(unavailable,/₱/);
 const d=await readPublicKnowledge({query:async()=>[rows]});assert.match(publicKnowledgeReply(publicKnowledgeIntent("¿Cuánto cuesta la entrada para niños?"),d,"spanish"),/tarifas especiales fijas/);assert.match(publicKnowledgeReply(publicKnowledgeIntent("儿童门票多少钱？"),d,"mandarin"),/固定优惠门票/);
 assert.equal(publicKnowledgeIntent("How deep is the kiddie pool?"),null);
});
