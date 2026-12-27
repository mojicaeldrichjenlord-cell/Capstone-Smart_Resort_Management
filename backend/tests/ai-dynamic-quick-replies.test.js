"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {withQuickReplies}=require("../controllers/ai/aiFollowUpQuestions");
const faq=(reply,mode="verified_guest_facts",language_style="taglish")=>({success:true,reply,mode,extracted_context:{language_style}});
test("Known follow-up maps to a concrete resort question, never a navigation action",()=>{
 const result=withQuickReplies(faq("May pool po. Gusto niyo po bang malaman ang swimming hours sa dagat?"),{message:"May pool ba?"});
 assert.deepEqual(result.quick_replies,[{label:"Beach hours",message:"Hanggang anong oras puwede maligo sa dagat?"},{label:"Hindi muna",message:"Hindi na po"}]);
 assert.equal(result.reply,"May pool po. Gusto niyo po bang malaman ang swimming hours sa dagat?");
});
test("Slot and category clarifications use exact contextual choices",()=>{
 assert.deepEqual(withQuickReplies(faq("Day Tour o Overnight po ba para sa accommodation budget ninyo?","verified_budget_recommendation")).quick_replies.map(x=>x.message),["Day Tour","Overnight"]);
 assert.deepEqual(withQuickReplies(faq("Room, cottage, o function area po ba para sa budget ninyo?","verified_budget_recommendation")).quick_replies.map(x=>x.message),["Room","Cottage","Function area"]);
 assert.equal(withQuickReplies(faq("Day tour, overnight, o day/night extended stay po ang gusto ninyo?","verified_live_availability")).quick_replies.length,4);
});
test("No chips for unrelated, closing or unsupported model-generated questions",()=>{
 for(const p of [faq("Would you like to transfer money?"),faq("Gusto niyo po bang malaman ang swimming hours sa dagat?","resort_scope_only"),faq("Ilan po kayong guests?"),{...faq("Gusto niyo po bang malaman ang swimming hours sa dagat?"),resort_scope_allowed:false}])assert.equal(withQuickReplies(p).quick_replies,undefined);
 assert.equal(withQuickReplies(faq("Gusto niyo po bang malaman ang swimming hours sa dagat?"),{message:"Salamat po"}).quick_replies,undefined);
});
test("Browser validates text chips, keeps ordinary send path and preserves drafts",()=>{
 const source=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 const sandbox={};vm.createContext(sandbox);
 vm.runInContext(source.slice(source.indexOf("function normalizeAiQuickReplies("),source.indexOf("function appendAiDynamicQuickReplies(")),sandbox);
 const data=sandbox.normalizeAiQuickReplies([{label:"Day Tour",message:"Day Tour"},{label:"Duplicate",message:"day tour"},{label:"Bad",message:"https://example.com"},{label:"<b>bad</b>",message:"x"}]);
 assert.equal(data.length,1);assert.equal(data[0].message,"Day Tour");
 assert.match(source,/sendAiMessage\(\{source:"quick_reply",message:item\.message\}\)/);
 assert.match(source,/if \(!isAccommodationAction && !isQuickReply\) input\.value = ""/);
 assert.match(source,/document\.getElementById\("aiDynamicQuickReplies"\)\?\.remove\(\);\s*optimistic=appendAiMessage\("user", message,!signedChat\)/);
 assert.doesNotMatch(source,/addToChatHistory\(\{[^}]*quick_replies/);
});
