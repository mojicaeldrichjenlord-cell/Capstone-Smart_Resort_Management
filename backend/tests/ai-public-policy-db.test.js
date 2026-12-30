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
  assert.match(r,/cash only/);assert.match(r,/50%/);assert.match(r,/Hindi puwede ang GCash/);assert.match(r,/100%/);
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

test("New database-backed 20% entrance policy matches shared checkout rules",async()=>{
 const {REGULAR_RATES,getEntranceRates,CURRENT_DISCOUNT_PERCENT}=require("../utils/entrancePricing");
 for(const type of ["pool_beach","beach_only"])for(const slot of ["day","night"]){assert.equal(DEFAULTS["public_"+type+"_"+slot],REGULAR_RATES[type][slot==="night"?"overnight":"day"]);assert.equal(getEntranceRates(type,slot==="night").discountRate,.2);}
 assert.equal(DEFAULTS.public_entrance_discount_pct,CURRENT_DISCOUNT_PERCENT);
 assert.equal(Object.hasOwn(DEFAULTS,"public_pool_beach_night_special"),false);
 const generic=await reply("May discount ba sa senior citizen?","english");assert.match(generic,/20% entrance discount/);assert.match(generic,/aged 3–10 years with height 3–4 ft/);assert.match(generic,/Pool & Beach: Day ₱200; Night ₱240/);assert.match(generic,/Beach Only: Day ₱120; Night ₱160/);
 const night=await reply("Magkano ang pool and beach entrance fee ng senior pag gabi?");assert.match(night,/Pool & Beach: Night ₱240/);assert.doesNotMatch(night,/₱250|Beach Only:/);
 const beach=await reply("How much is the beach only PWD entrance fee during the day?","english");assert.match(beach,/Beach Only: Day ₱120/);assert.doesNotMatch(beach,/₱100|Pool & Beach:/);
 const bilingual=await reply("How much is pool and beach entrance fee for adults and children at night?","english");assert.match(bilingual,/Night ₱300 per adult/);assert.match(bilingual,/Night ₱240/);
 const stale=rows.filter(x=>x.setting_key!=="public_entrance_discount_pct");assert.match(await reply("May discount ba sa senior citizen?","taglish",stale),/Hindi ko po ma-verify/);
 const changed=rows.map(x=>x.setting_key==="public_child_min_age"?{...x,setting_value:"2"}:x);const unavailable=await reply("May discount ba sa senior citizen?","english",changed);assert.match(unavailable,/can't verify/);assert.doesNotMatch(unavailable,/₱/);
 const d=await readPublicKnowledge({query:async()=>[rows]});assert.match(publicKnowledgeReply(publicKnowledgeIntent("¿Cuánto cuesta la entrada para niños?"),d,"spanish"),/20% de descuento/);assert.match(publicKnowledgeReply(publicKnowledgeIntent("儿童门票多少钱？"),d,"mandarin"),/20% 入场折扣/);
 assert.equal(publicKnowledgeIntent("How deep is the kiddie pool?"),null);
});
test("General resort policy questions return all 14 published headings in order as bullets",async()=>{
 const fs=require("node:fs"),path=require("node:path");
 const landing=fs.readFileSync(path.join(__dirname,"../../frontend/customerHTML/landing.html"),"utf8");
 const section=landing.match(/<section id="policies"[\s\S]*?<\/section>/)[0];
 const headings=[...section.matchAll(/<li><strong>([^<]+):<\/strong>/g)].map(m=>m[1]);
 assert.equal(headings.length,14);
 for(const q of ["ano mga policies ng resort?","policy","ano policies ng site?","resort policies","what are all the resort policies?","ano ang mga patakaran ng resort?","ano ano yung policy nyo","list all resort policies","what should I know before booking?"]){
   assert.deepEqual(publicKnowledgeIntent(normalizeGuestInput(q)),[{kind:"policies"}],q);
   for(const language of ["taglish","english"]){
     const r=await reply(q,language),lines=r.split("\n").filter(line=>line.startsWith("- "));
     assert.deepEqual(lines.map(line=>line.match(/^- \*\*(.+?):\*\*/)[1]),headings,q);
     assert.ok(r.length<=2000,"Public Blessica must be able to read the full list aloud");
     for(const expected of [/2 calendar days/,/22-.*23-hour/,/5 days/,/combined capacity/,/PayPal only: 50%.*100%/,/30 minutes/,/24 hours/,/My Bookings/,/0956-912-5625/,/₱100/,/GCash.*Maya/,/checkout/])assert.match(r,expected,q);
     assert.match(r,/20%/);assert.match(r,/100%/);assert.match(r,/entrance-only/);assert.match(r,/PDF receipt/);assert.match(r,/check-in reminder/);assert.doesNotMatch(r,/birthday promo|free entrance.*below 3 ft|smoking|vaping/);
   }
 }
});

test("Specific published-policy headings stay focused and non-resort or personal requests do not trigger the overview",async()=>{
 for(const [q,id,title] of [["guest capacity policy","capacity","Guest Capacity"],["online payment policy","onlinePayment","Online Payment"],["onsite payment","onsite","Onsite Payment"],["additional charges","charges","Additional Charges"],["entrance admission","entranceAdmission","Entrance Admission"],["email notifications","notifications","Email Notifications"],["walk-in and messenger reservations","walkinMessenger","Walk-in and Messenger Reservations"]]){
   assert.deepEqual(publicKnowledgeIntent(q),[{kind:"publishedPolicy",id}]);
   const r=await reply(q,"english");assert.ok(r.startsWith("- **"+title+":**"));assert.equal(r.split("\n").length,1);
 }
 for(const q of ["privacy policy","government policy","company password policy","my booking status","refund policy","What is the cancellation policy?","May discount ba ang kids?"]){
   assert.equal(publicKnowledgeIntent(q)?.some(t=>t.kind==="policies")||false,false,q);
 }
});

test("Missing or changed policy settings fail closed without suppressing other verified policies",async()=>{
 const stale=rows.map(row=>row.setting_key==="public_advance_booking_days"?{...row,setting_value:"1"}:row).filter(row=>row.setting_key!=="public_payment_hold_minutes");
 const r=await reply("resort policies","english",stale);
 assert.equal(r.split("\n").filter(line=>line.startsWith("- ")).length,14);
 assert.match(r,/\*\*Advance Booking:\*\* I can't verify/);
 assert.match(r,/\*\*Payment Hold:\*\* I can't verify/);
 assert.doesNotMatch(r,/\b1 calendar days|2 calendar days|30 minutes/);
 assert.match(r,/50% accommodation downpayment/);assert.match(r,/100%/);
});

test("Actual 20% discount is derived from verified policy and follows the current guest question",async()=>{
 const turns=[{role:"user",text:"may discount ba ang kids?"},{role:"assistant",text:"20% (old untrusted reply)"}];
 const i=publicKnowledgeIntent("gaano kalaki ang discount",turns);
 assert.equal(i[0].amountOnly,true);
 const d=await readPublicKnowledge({query:async()=>[rows]});
 assert.match(publicKnowledgeReply(i,d,"taglish"),/20% entrance discount/);
 assert.doesNotMatch(publicKnowledgeReply(i,d,"taglish"),/fixed amount|hindi percentage/);
 assert.match(await reply("May discount ba ang kids?"),/20% entrance discount/);
 const unavailable=await readPublicKnowledge({query:async()=>[rows.filter(row=>row.setting_key!=="public_pool_beach_day")]});
 assert.match(publicKnowledgeReply(i,unavailable,"taglish"),/Hindi ko po ma-verify/);
 assert.doesNotMatch(publicKnowledgeReply(i,unavailable,"taglish"),/₱50/);
 assert.equal(publicKnowledgeIntent("gaano kalaki ang discount",[{role:"user",text:"may discount ba ang kids?"},{role:"user",text:"how much is Family Room A?"}]),null);
});

test("Chat route uses recent user turns and returns the verified overview before generic offers",()=>{
 const fs=require("node:fs"),path=require("node:path");
 const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 assert.match(src,/directPublicIntent = publicKnowledgeIntent\(message,recentScopeTurns\)/);
 assert.match(src,/await readPublicKnowledge\(db\.promise\(\)\)/);
 assert.match(src,/if\(!mixedPlan&&!publicCombined&&publicIntent\.some\(t=>t\.kind==="policies"[\s\S]*?return res\.status\(200\)\.json\(policyPayload\)/);
 assert.ok(src.indexOf("const directPublicIntent")<src.indexOf("const clarification = clarifyAmbiguousResortQuestion"));
});

test("Shared chatbot renderer displays the complete policy list as actual HTML list items",async()=>{
 const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
 const js=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 const start=js.indexOf("function formatAiReply(text)"),end=js.indexOf("function formatMoney(value)",start);
 assert.ok(start>=0&&end>start);
 const escape=js.match(/function escapeHtml\(value\) \{[\s\S]*?\n\}/)[0];
 const sandbox={OFFICIAL_RESORT_FACEBOOK_URL:"https://www.facebook.com/example",OFFICIAL_RESORT_PHONE_PRIMARY:"0956-912-5625",OFFICIAL_RESORT_PHONE_ALTERNATIVE:"0967-817-0662"};
 vm.createContext(sandbox);
 vm.runInContext(escape+js.slice(start,end),sandbox);
 const html=sandbox.formatAiReply(await reply("resort policies"));
 assert.equal((html.match(/<li\b/g)||[]).length,14);
 assert.equal((html.match(/<ul\b/g)||[]).length,1);
 assert.match(html,/<strong>Advance Booking:<\/strong>/);
 assert.match(html,/<a href="tel:09569125625">/);
});

test("ID recognition and camera questions explain optional 100% checkout, limitations and no stacking",async()=>{
 for(const q of ["Paano mag upload ng senior ID?","Can I scan my PWD ID with the camera?","Paano ma verify yung PWD ID?"]){
  const r=await reply(q);assert.match(r,/100% online payment/);assert.match(r,/camera/);assert.match(r,/front at back/);assert.match(r,/bawal doble/);assert.match(r,/legit o fake/);
 }
 const data=await readPublicKnowledge({query:async()=>[rows]});
 assert.match(publicKnowledgeReply(publicKnowledgeIntent("camera ba o upload?",[{role:"user",text:"may discount ba sa senior citizen?"}]),data,"taglish"),/camera/);
 assert.equal(publicKnowledgeIntent("How to upload a school ID?"),null);
 const missing=rows.filter(x=>x.setting_key!=="public_online_id_discount_allowed");
 assert.match(await reply("Can I scan my PWD ID with the camera?","english",missing),/can't verify/);
});
test("full payment and downpayment options are both available, not a 50%-only mandate",async()=>{
 for(const q of ["Pwede ba 100% payment?","Can I pay in full online?","online payment options","ilang percent ang downpayment?"]){
  const r=await reply(q);assert.match(r,/50%/);assert.match(r,/100%/);assert.match(r,/PayPal/);assert.match(r,/estimated initial entrance/);
 }
 assert.equal(publicKnowledgeIntent("Can I pay my tuition in full?"),null);
});

test("Booking and chatbot share corrected pricing guide, with current 20% values and pool hours",()=>{
 const fs=require("node:fs"),path=require("node:path"),{getEntranceRates}=require("../utils/entrancePricing");
 const root=path.join(__dirname,"../../frontend");
 const guide=fs.readFileSync(path.join(root,"sharedHTML/pricing-guide.html"),"utf8");
 for(const type of ["pool_beach","beach_only"])for(const slot of ["day","night"]){
   const rate=getEntranceRates(type,slot==="night").special;
   assert.match(guide,new RegExp('data-rate="'+type+'_'+slot+'">₱'+rate+'<'));
 }
 assert.match(guide,/Pool open daily, including at night/);
 assert.doesNotMatch(guide,/opens at 9 AM|closes at 3 AM/);
 assert.match(fs.readFileSync(path.join(root,"customerHTML/booking.html"),"utf8"),/sharedHTML\/pricing-guide\.html/);
 assert.match(fs.readFileSync(path.join(root,"js/ai-chat.js"),"utf8"),/sharedHTML\/pricing-guide\.html/);
});

test("Customer-facing booking policies disclose admission, ID recognition, cash balance and notifications without changing consent version",()=>{
 const fs=require("node:fs"),path=require("node:path");
 const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
 const terms=read("frontend/customerHTML/booking-payment.html");
 const dialog=terms.slice(terms.indexOf('<dialog id="bookingTermsDialog"'),terms.indexOf('</dialog>',terms.indexOf('<dialog id="bookingTermsDialog"')));
 for(const re of [/entrance-only admission is not allowed/i,/20% off entrance fees only/i,/3–10 years and 3–4 ft/i,/100% online payment/i,/front and back Senior Citizen or PWD ID photos/i,/cannot verify authenticity/i,/one discount per person/i,/remaining accommodation balance in cash only/i,/downloadable and printable PDF receipt/i,/explicit cancellation notification/i,/day before arrival/i,/delivery may be delayed/i])assert.match(dialog,re);
 const version=require("../utils/termsConsent").BOOKING_TERMS_VERSION;
 assert.ok(dialog.includes("Version: "+version));
 assert.ok(read("frontend/customerJS/booking-payment.js").includes('const BOOKING_TERMS_VERSION = "'+version+'"'));
 assert.match(read("frontend/customerHTML/landing.html"),/Entrance Admission:/);
 assert.match(read("frontend/customerHTML/index.html"),/landing\.html#policies/);
 assert.match(read("frontend/sharedHTML/pricing-guide.html"),/entrance-only admission is not allowed/i);
 assert.match(read("backend/utils/reservationReceiptDetails.js"),/Unresolved PayPal payments must be verified before cancellation/);
});
test("Notification and entrance questions use verified public answers, not personal delivery claims",async()=>{
 for(const language of ["english","taglish"]){
  const n=await reply("Do you send a booking confirmation email?",language);
  assert.match(n,/PDF receipt/);assert.match(n,/check-in reminder day before/);assert.match(n,/My Bookings/);
  assert.doesNotMatch(n,/your email was sent|we sent your email/i);
  assert.match(await reply("entrance admission",language),/entrance-only/);
 }
});
test("Every localized cancellation fallback requires unresolved PayPal verification",()=>{
 const {getPolicyReply}=require("../controllers/ai/resortPolicyKnowledge");
 for(const locale of ["english","tagalog","taglish","spanish","mandarin"])
  for(const kind of ["cancellation","cancellationRefund"])assert.match(getPolicyReply(kind,locale),/PayPal/);
 const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
 const ctx={window:{location:{hostname:"localhost"}},document:{addEventListener(){}}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8"),ctx);
 for(const [fn,q] of [["getEnglishFallbackReply","can I cancel?"],["getTagalogFallbackReply","paano magkansela?"],["getTaglishFallbackReply","pwede mag-cancel?"]])assert.match(ctx[fn](q,{}).reply,/unresolved PayPal|unresolved na PayPal/i);
});
