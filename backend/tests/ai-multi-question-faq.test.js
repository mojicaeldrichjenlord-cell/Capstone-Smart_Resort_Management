"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {splitGuestQuestions,multiQuestionFaq}=require("../controllers/ai/aiMultiQuestionFaq");
test("Mixed old and new verified FAQs are answered together",()=>{
 const result=multiQuestionFaq("May parking ba, pwede magdala ng pagkain, at hanggang anong oras pwede maligo sa dagat?","taglish");
 assert.ok(result);assert.match(result.reply,/free parking/i);assert.match(result.reply,/corkage/i);assert.match(result.reply,/6 AM hanggang 7 PM/);
 assert.equal((result.reply.match(/\?/g)||[]).length,1);
});
test("Separate pool and beach hours are not conflated",()=>{
 const result=multiQuestionFaq("Open ba ang swimming pool sa gabi? Hanggang anong oras puwede maligo sa dagat?","taglish");
 assert.ok(result);assert.match(result.reply,/swimming pool.*(?:anytime|gabi)/i);
 assert.match(result.reply,/6 AM hanggang 7 PM/);
});
test("Mixed meal, showers and towels facts retain every answer",()=>{
 const result=multiQuestionFaq("May free meal ba sa room? May public shower ba? May free towels ba?","taglish");
 assert.ok(result);assert.match(result.reply,/Hindi included.*free meals/);assert.match(result.reply,/2 public showers/);assert.match(result.reply,/Libre rin po ang additional towels/);
 assert.equal((result.reply.match(/\?/g)||[]).length,1);
});
test("English multi-question response retains verified price and qualifies birthday promotion inquiries",()=>{
 const result=multiQuestionFaq("How much is an extra mattress? Is there a birthday discount?","english");
 assert.ok(result);assert.match(result.reply,/₱200 per bed/);assert.match(result.reply,/promotion is not confirmed/);
});
test("Unverified recreation question is qualified without losing verified parking",()=>{
 const result=multiQuestionFaq("Do you have parking? Do you have kayak rentals?","english");
 assert.ok(result);assert.match(result.reply,/free parking/i);assert.match(result.reply,/not yet confirm.*kayak/i);
});
test("Do not split noun lists or hijack transaction and named inventory requests",()=>{
 assert.deepEqual(splitGuestQuestions("Can we bring our own food and drinks?"),[]);
 for(const q of ["May parking ba? Available ba Family Room A tomorrow?","How much are room rates? Do you have towels?","May parking ba? Write a program.","May towels ba? May kitchen ba sa Family Room A?"])assert.equal(multiQuestionFaq(q,"taglish"),null,q);
});
test("Controller invokes multi-question handling before single FAQ shortcuts",()=>{
 const s=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 assert.ok(s.indexOf("if(combinedFaq){")>s.indexOf("const knownScope ="));
 assert.ok(s.indexOf("if(combinedFaq){")<s.indexOf("if(confirmedGuestFacts.length){"));
 assert.match(s,/mode:"verified_multi_question_faq"/);
});
