"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../..",p),"utf8");
const {verifiedAccommodationCards}=require("../controllers/ai/aiConversationStyle");
const {selectVerifiedPreviews}=require("../controllers/ai/aiVerifiedPreview");
test("Checkout return preserves the complete draft; leaving for other pages still clears it",()=>{
 const html=read("frontend/customerHTML/booking-payment.html");
 const script=html.slice(html.indexOf("      let pendingExitUrl = null;"),html.indexOf("</script>",html.indexOf("      let pendingExitUrl = null;")));
 for(const href of ["booking.html","index.html"]){
  const callbacks={},draft=JSON.stringify({guest_count:27,items:[{accommodation_id:1},{accommodation_id:2}]}),storage=new Map([["smartresort_booking_draft_v2",draft]]);
  const link={getAttribute:()=>href,addEventListener:(_,fn)=>callbacks.link=fn};
  const ctx={document:{querySelectorAll:()=>[link]},cancelTransactionModal:null,continueBookingBtn:null,confirmCancelTransactionBtn:{addEventListener:(_,fn)=>callbacks.confirm=fn},sessionStorage:{removeItem:k=>storage.delete(k)},window:{location:{href:""}}};
  vm.runInNewContext(script,ctx);callbacks.link({preventDefault(){}});callbacks.confirm();
  assert.equal(ctx.window.location.href,href);
  assert.equal(storage.get("smartresort_booking_draft_v2"),href==="booking.html"?draft:undefined);
 }
});
test("Undated guest-qualified AI previews carry the requested guest count into their own booking URL",()=>{
 const rows=[{id:1,room_name:"Family Room A",category_name:"Room",capacity:7,status:"available"},{id:2,room_name:"Family Room B",category_name:"Room",capacity:20,status:"available"}];
 const selection=selectVerifiedPreviews(rows,"Recommend a room for 10 guests");
 const cards=verifiedAccommodationCards(selection.rows,false,selection.requestedGuests);
 assert.equal(cards.length,1);assert.equal(cards[0].id,2);assert.deepEqual(cards[0].booking_selection,{guests:10});
 assert.equal(verifiedAccommodationCards(rows,false)[0].booking_selection,undefined);
 assert.equal(verifiedAccommodationCards(rows,false,10)[0].booking_selection,undefined);
 const chat=read("frontend/js/ai-chat.js"),ctx={URLSearchParams,AI_IS_PUBLIC_LANDING:false};
 vm.createContext(ctx);vm.runInContext(chat.slice(chat.indexOf("function aiBookingUrl("),chat.indexOf("function setAiFocusedAccommodation(")),ctx);
 assert.equal(ctx.aiBookingUrl(cards[0].id,cards[0].booking_selection),"booking.html?room_id=2&guests=10");
 const controller=read("backend/controllers/ai/geminiChatController.js");
 assert.equal((controller.match(/verifiedAccommodationCards\(selection\.rows, false, selection\.requestedGuests\)/g)||[]).length,2);
});
test("Customer booking restoration and AI prefill retain capacity checks",()=>{
 const source=read("frontend/customerJS/booking.js");
 const restore=source.slice(source.indexOf("function restoreDraftIfAny()"),source.indexOf('console.error("restoreDraftIfAny error:'));
 assert.ok(restore.indexOf("draft.items.forEach")<restore.indexOf("if (draft.guest_count)"));
 assert.match(source,/function updateSummary\(\)\s*\{\s*syncGuestCapacityLimit\(\)/);
 assert.match(source,/guest_count > getSelectedGuestCapacity\(\)/);
});
test("Pricing guide is viewport centered and scrollable",()=>{
 const css=read("frontend/sharedCSS/ai-chat-airy.css");
 assert.match(css,/dialog#aiPricingGuideDialog\.ai-pricing-guide-dialog\s*\{[^}]*position: fixed;[^}]*inset: 0;[^}]*margin: auto;[^}]*overflow: auto;/);
});
