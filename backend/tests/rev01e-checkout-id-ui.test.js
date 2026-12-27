"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../../frontend");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const html=read("customerHTML/booking-payment.html"),css=read("customerCSS/booking-payment-id-ui.css"),source=read("customerJS/booking-payment.js");
function fixture(recognize){
 const nodes=new Map(),store=new Map(),requests=[],revoked=[],urls=[],tracks={stopped:0},stream={getTracks:()=>[{stop(){tracks.stopped++;}}]};
 function node(id){if(!nodes.has(id)){
   const item={id,style:{},hidden:false,disabled:false,checked:false,files:[],open:false,events:{},children:[],srcObject:null,attrs:{},value:"",
      setAttribute(k,v){this.attrs[k]=String(v)},removeAttribute(k){delete this.attrs[k];if(k==="src")this.src=""},
      addEventListener(k,fn){this.events[k]=fn},dispatchEvent(e){this.events[e.type]?.({target:this,type:e.type,preventDefault(){}})},
      appendChild(child){this.children.push(child)},click(){this.clicked=true;this.dispatchEvent({type:"click"})},focus(){this.focused=true},
      showModal(){this.open=true},close(){this.open=false},play:async()=>{}};
   nodes.set(id,item);
 }return nodes.get(id);}
 const sandbox={document:{getElementById:node,addEventListener(){},createElement(tag){if(tag==="canvas")return {width:0,height:0,getContext:()=>({drawImage(){}}),toBlob(cb){cb(new Blob(["synthetic-only"],{type:"image/jpeg"}));}};return {tag,children:[],attrs:{},events:{},setAttribute(k,v){this.attrs[k]=String(v)},addEventListener(k,fn){this.events[k]=fn},appendChild(v){this.children.push(v)}};}},
   window:{addEventListener(){}},navigator:{mediaDevices:{getUserMedia:async()=>stream}},
   sessionStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},Event,File,Blob,FormData,
   URL:{createObjectURL(file){urls.push(file);return "blob:synthetic-"+urls.length},revokeObjectURL:url=>revoked.push(url)},
   API_BASE:"http://localhost:5000/api",fetch:async(url,opts)=>{requests.push({url,opts});if(recognize)return recognize(url,opts,requests.length);return {ok:true,text:async()=>JSON.stringify({claim_token:"synthetic-token",discount_type:"senior",expires_at:Date.now()+60000})};}};
 vm.createContext(sandbox);vm.runInContext(source,sandbox);
 vm.runInContext('checkoutInitializing=false; bookingDraft={user_id:9,guest_count:2,items:[]}; updateQrPlaceholder=()=>{};',sandbox);
 node("onlinePaymentType").value="full";
 node("discountIdCameraPreview").videoWidth=1280;node("discountIdCameraPreview").videoHeight=720;
 const run=code=>vm.runInContext(code,sandbox);
 return {node,run,store,requests,revoked,urls,tracks};
}
test("REV01E checkout cards retain the original select, PayPal SDK and terms gate",()=>{
 assert.match(html,/id="onlinePaymentType" hidden/);
 for(const id of ["paymentOptionDownpayment","paymentOptionFull","onlineIdDiscountToggle","onlineIdDiscountBody","discountIdFront","discountIdBack","uploadDiscountIdFront","uploadDiscountIdBack","scanDiscountId","discountIdConsent","paypalButton","bookingTermsAccepted"])assert.equal(html.split('id="'+id+'"').length-1,1,id);
 assert.match(html,/id="paymentOptionDownpayment" value="downpayment" checked disabled/);
 assert.match(html,/id="discountIdFront" accept="image\/jpeg,image\/png"[^>]*hidden/);
 assert.match(html,/id="discountIdNativeCamera"[^>]*capture="environment"/);
 assert.match(html,/id="discountIdCameraDialog" class="discount-id-camera-dialog"/);
 assert.ok(html.indexOf('id="discountIdCameraDialog"')>html.indexOf("</main>"));
 assert.match(css,/#discountIdCameraDialog\s*\{[\s\S]*?position:fixed; inset:0; margin:auto;/);
 assert.match(css,/#discountIdCameraDialog::backdrop/);
 assert.match(css,/discount-id-camera-guide[\s\S]*?aspect-ratio:1\.586/);
 assert.match(css,/html\[data-customer-theme="dark"\]/);
 assert.match(css,/@media\(max-width: 360px\)/);
});
test("REV01E payment cards write the existing selection but obey pending and busy locks",()=>{
 const {node,run,store}=fixture(),select=node("onlinePaymentType");
 let changes=0;select.addEventListener("change",()=>changes++);
 run("setupPaymentOptionCards(); syncBookingConsent()");
 assert.equal(node("paymentOptionFull").checked,true);
 const down=node("paymentOptionDownpayment");down.checked=true;down.dispatchEvent({type:"change"});
 assert.equal(select.value,"downpayment");assert.equal(changes,1);
 const sig=run('getPayPalDraftSignature("full")');store.set("smartresort_paypal_pending_v1",JSON.stringify({bookingId:7,draftSignature:sig}));
 run("restorePendingPaymentType(); syncBookingConsent()");
 assert.equal(select.value,"full");assert.equal(down.disabled,true);assert.equal(node("paymentOptionFull").checked,true);
 down.checked=true;down.dispatchEvent({type:"change"});
 assert.equal(select.value,"full");assert.equal(changes,1);
});
test("REV01E camera capture stages only a review photo; Use Photo approves it and releases object URL",async()=>{
 const {node,run,tracks,revoked,requests}=fixture();await run('openIdCamera("front")');
 run("takeIdCameraPhoto()");
 assert.equal(node("discountIdCameraDialog").open,true);
 assert.equal(node("discountIdCapturedPreview").hidden,false);
 assert.equal(node("retakeDiscountIdPhoto").hidden,false);
 assert.equal(node("takeDiscountIdPhoto").hidden,true);
 assert.equal(tracks.stopped,1);
 assert.equal(run("capturedIdFiles.front"),null);
 assert.equal(requests.length,0);
 run("useIdCameraPhoto()");
 assert.equal(node("discountIdCameraDialog").open,false);
 assert.equal(run("capturedIdFiles.front.name"),"id-front.jpg");
 assert.equal(node("discountIdFrontTile").attrs["data-ready"],"true");
 assert.deepEqual(revoked,["blob:synthetic-1"]);
 assert.equal(node("discountIdCapturedPreview").src,"");
 assert.equal(requests.length,0);
});
test("REV01E retake or cancel drops unaccepted photo and stops camera without a recognition request",async()=>{
 const {node,run,tracks,revoked,requests}=fixture();await run('openIdCamera("back")');
 run("takeIdCameraPhoto()");
 await run('openIdCamera("back")');
 assert.equal(node("discountIdCapturedPreview").hidden,true);assert.equal(run("capturedIdFiles.back"),null);
 assert.deepEqual(revoked,["blob:synthetic-1"]);
 run("takeIdCameraPhoto(); stopIdCamera()");
 assert.equal(run("capturedIdFiles.back"),null);assert.equal(tracks.stopped,2);assert.equal(node("discountIdCameraDialog").open,false);
 assert.deepEqual(revoked,["blob:synthetic-1","blob:synthetic-2"]);assert.equal(requests.length,0);
});
test("REV01E upload, camera and consent readiness gate recognition and hide unused ID controls",()=>{
 const {node,run}=fixture();
 run("setupIdCamera(); syncIdDiscountUI()");
 assert.equal(node("scanDiscountId").disabled,true);
 node("uploadDiscountIdFront").click();assert.equal(node("discountIdFront").clicked,true);
 node("discountIdFront").files=[new File(["x"],"front.jpg",{type:"image/jpeg"})];
 node("discountIdFront").dispatchEvent({type:"change"});
 assert.equal(node("discountIdFrontTile").attrs["data-ready"],"true");
 run('setCapturedIdFile("back",new File(["y"],"back.png",{type:"image/png"}))');
 assert.equal(node("scanDiscountId").disabled,true);
 node("discountIdConsent").checked=true;node("discountIdConsent").dispatchEvent({type:"change"});
 assert.equal(node("scanDiscountId").disabled,false);
 node("onlineIdDiscountToggle").click();assert.equal(node("onlineIdDiscountBody").hidden,true);
 node("onlineIdDiscountToggle").click();assert.equal(node("onlineIdDiscountBody").hidden,false);
 node("onlinePaymentType").value="downpayment";run("syncIdDiscountUI()");
 assert.equal(node("onlineIdDiscountSection").hidden,true);assert.equal(node("scanDiscountId").disabled,true);
});
test("REV01E recognized claims require explicit signed recognition and allow another eligible guest",async()=>{
 const {node,run,store,requests}=fixture();
 store.set("customerToken","cus1.synthetic.signature");
 run("setupIdCamera()");
 run('setCapturedIdFile("front",new File(["f"],"f.jpg",{type:"image/jpeg"})); setCapturedIdFile("back",new File(["b"],"b.jpg",{type:"image/jpeg"}))');
 node("discountIdConsent").checked=true;
 await run("scanOnlineEntranceId()");
 assert.equal(requests.length,1);
 assert.equal(requests[0].url,"http://localhost:5000/api/bookings/entrance-id/recognize");
 assert.equal(requests[0].opts.headers.Authorization,"Bearer cus1.synthetic.signature");
 assert.equal(requests[0].opts.body.get("consent"),"true");
 assert.equal(requests[0].opts.body.get("payment_type"),"full");
 assert.equal(run("onlineIdClaims.length"),1);assert.equal(run("capturedIdFiles.front"),null);
 assert.equal(node("discountIdEntry").hidden,true);assert.equal(node("addDiscountIdGuest").hidden,false);
 assert.equal(node("discountIdConsent").checked,false);assert.equal(node("bookingTermsAccepted").checked,false);
 node("addDiscountIdGuest").click();assert.equal(node("discountIdEntry").hidden,false);assert.equal(node("scanDiscountId").disabled,true);
});

function recognized(index,kind="senior"){
 return {ok:true,status:200,text:async()=>JSON.stringify({claim_token:"synthetic-"+index,discount_type:kind,expires_at:Date.now()+60000})};
}
function rejected(status,message){
 return {ok:false,status,text:async()=>JSON.stringify({message})};
}
function preparePair(run,n){
 run(`setCapturedIdFile("front",new File(["synthetic-front-${n}"],"front-${n}.jpg",{type:"image/jpeg"}));setCapturedIdFile("back",new File(["synthetic-back-${n}"],"back-${n}.png",{type:"image/png"}));`);
}
test("REV01F six staged guest IDs, three Senior and three PWD, are recognized sequentially with prior claims",async()=>{
 const {node,run,store,requests}=fixture((url,opts,n)=>recognized(n,n<=3?"pwd":"senior"));
 store.set("customerToken","cus1.synthetic.signature");
 run("bookingDraft.guest_count=6;setupIdCamera();syncBookingConsent()");
 assert.equal(node("addDiscountIdGuest").hidden,false);
 for(let i=1;i<=6;i++){
   if(i>1)node("addDiscountIdGuest").click();
   preparePair(run,i);
 }
 assert.equal(run("idGuestDrafts.length"),6);
 assert.equal(node("addDiscountIdGuest").disabled,true);
 assert.equal(requests.length,0);
 run("selectIdGuestDraft(idGuestDrafts[0])");
 assert.equal(run("capturedIdFiles.front.name"),"front-1.jpg");
 assert.equal(run("capturedIdFiles.back.name"),"back-1.png");
 assert.equal(node("scanDiscountId").disabled,true);
 node("discountIdConsent").checked=true;
 run("syncIdEntryReadiness()");
 assert.equal(node("scanDiscountId").textContent,"Recognize 6 IDs");
 assert.equal(node("scanDiscountId").disabled,false);
 await run("scanOnlineEntranceId()");
 assert.equal(requests.length,6);
 for(let i=0;i<6;i++){
   const opts=requests[i].opts;
   assert.equal(opts.headers.Authorization,"Bearer cus1.synthetic.signature");
   assert.equal(opts.body.get("front").name,`front-${i+1}.jpg`);
   assert.equal(opts.body.get("back").name,`back-${i+1}.png`);
   assert.equal(opts.body.get("consent"),"true");
   assert.deepEqual(JSON.parse(opts.body.get("existing_claims")),Array.from({length:i},(_,j)=>"synthetic-"+(j+1)));
 }
 assert.equal(run('onlineIdClaims.filter(c=>c.kind==="pwd").length'),3);
 assert.equal(run('onlineIdClaims.filter(c=>c.kind==="senior").length'),3);
 assert.equal(run("getIdDiscountPreview(1800)"),360);
 assert.equal(run("idGuestDrafts.length"),0);
 assert.equal(run("capturedIdFiles.front"),null);
 assert.equal(node("addDiscountIdGuest").disabled,true);
 assert.equal(node("discountIdEntry").hidden,true);
 assert.equal(node("bookingTermsAccepted").checked,false);
});
test("REV01F rejection keeps successful discounts, clears rejected image pair, and continues remaining guest IDs",async()=>{
 const {node,run,store,requests}=fixture((url,opts,n)=>n===2?rejected(409,"Duplicate identity."):recognized(n));
 store.set("customerToken","cus1.synthetic.signature");
 run("bookingDraft.guest_count=3;setupIdCamera();syncBookingConsent()");
 for(let i=1;i<=3;i++){if(i>1)node("addDiscountIdGuest").click();preparePair(run,i);}
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(requests.length,3);
 assert.deepEqual(JSON.parse(requests[2].opts.body.get("existing_claims")),["synthetic-1"]);
 assert.equal(run("onlineIdClaims.length"),2);
 assert.equal(run("idGuestDrafts.length"),1);
 assert.equal(run("capturedIdFiles.guest"),2);
 assert.equal(run("capturedIdFiles.front"),null);
 assert.equal(run("capturedIdFiles.rejected"),true);
 assert.match(node("discountIdStatus").textContent,/2 recognized; 1 ID/);
 assert.equal(node("scanDiscountId").disabled,true);
 run("removeIdGuestDraft(capturedIdFiles)");
 assert.equal(run("idGuestDrafts.length"),0);
 assert.equal(run("onlineIdClaims.length"),2);
});
test("REV01F throttle pauses the batch without resending or discarding unprocessed pairs",async()=>{
 const {node,run,store,requests}=fixture((url,opts,n)=>n===2?rejected(429,"Please wait a minute."):recognized(n));
 store.set("customerToken","cus1.synthetic.signature");
 run("bookingDraft.guest_count=3;setupIdCamera();syncBookingConsent()");
 for(let i=1;i<=3;i++){if(i>1)node("addDiscountIdGuest").click();preparePair(run,i);}
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(requests.length,2);
 assert.equal(run("onlineIdClaims.length"),1);assert.equal(run("idGuestDrafts.length"),2);
 assert.equal(run("idGuestDrafts.every(readyIdDraft)"),true);
 assert.equal(node("discountIdConsent").checked,false);
 assert.match(node("discountIdStatus").textContent,/Please wait a minute/);
 assert.equal(node("scanDiscountId").disabled,true);
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(requests.length,4);
 assert.equal(requests[2].opts.body.get("front").name,"front-2.jpg");
 assert.equal(requests[3].opts.body.get("front").name,"front-3.jpg");
 assert.equal(run("onlineIdClaims.length"),3);
});
test("REV01F missing photo or consent prevents sending any ID, and unfinished photos prevent payment",async()=>{
 const {node,run,store,requests}=fixture();
 store.set("customerToken","cus1.synthetic.signature");
 run("setupIdCamera();syncBookingConsent();paypalReady=true");
 preparePair(run,1);node("addDiscountIdGuest").click();
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(requests.length,0);
 assert.match(node("discountIdStatus").textContent,/both JPG\/PNG photos/);
 node("bookingTermsAccepted").checked=true;run("syncBookingConsent()");
 assert.equal(node("paypalButton").hidden,true);
 await assert.rejects(run("createPayPalReservationIfNeeded()"),/Recognize or remove unfinished ID photos/);
 run("removeIdGuestDraft(capturedIdFiles);removeIdGuestDraft(capturedIdFiles)");
 node("bookingTermsAccepted").checked=true;run("syncBookingConsent()");
 assert.equal(node("paypalButton").hidden,false);
});
test("REV01F no chargeable guests shows free-entrance explanation and prevents staging",()=>{
 const {node,run}=fixture();
 run("getChargeableIdGuests=()=>0;setupIdCamera();syncBookingConsent()");
 assert.equal(node("discountIdNoCharge").hidden,false);
 assert.equal(node("discountIdEntry").hidden,true);
 assert.equal(node("addDiscountIdGuest").hidden,true);
 node("addDiscountIdGuest").click();assert.equal(run("idGuestDrafts.length"),1);
});
test("REV01F navigation during recognition discards staged files and ignores delayed signed response",async()=>{
 let reply;
 const {node,run,store,requests}=fixture(()=>new Promise(resolve=>{reply=resolve;}));
 store.set("customerToken","cus1.synthetic.signature");
 run("setupIdCamera();syncBookingConsent()");preparePair(run,1);
 node("discountIdConsent").checked=true;
 const pending=run("scanOnlineEntranceId()");
 assert.equal(requests.length,1);
 run("clearIdFiles(false);onlineIdClaims=[]");
 reply(recognized(1));await pending;
 assert.equal(run("onlineIdClaims.length"),0);
 assert.equal(run("idGuestDrafts.length"),0);
 assert.equal(run("capturedIdFiles.front"),null);
});

test("REV01G photo preview markup is scoped, uncropped, initially hidden and has no remote image URL",()=>{
 for(const side of ["Front","Back"]){
   const tag=html.match(new RegExp('<img[^>]*id="discountId'+side+'PhotoPreview"[^>]*>'))?.[0];
   assert.ok(tag);assert.match(tag,/\bhidden\b/);assert.doesNotMatch(tag,/\bsrc=/);
   assert.equal(html.split('id="discountId'+side+'PhotoPreview"').length-1,1);
 }
 assert.match(css,/\.discount-id-photo-preview\s*\{[\s\S]*?object-fit:contain/);
 assert.match(css,/\.discount-id-photo-preview\[hidden\]\s*\{\s*display:none !important/);
});
test("REV01G file upload displays selected front and back previews and replaces only the changed side",()=>{
 const {node,run,urls,revoked,requests}=fixture();
 run("setupIdCamera();refreshIdEditor();syncBookingConsent()");
 const front=node("discountIdFront");
 front.files=[new File(["synthetic-front"],"original-front.jpg",{type:"image/jpeg"})];
 front.dispatchEvent({type:"change"});
 const frontImage=node("discountIdFrontPhotoPreview"),backImage=node("discountIdBackPhotoPreview");
 assert.equal(frontImage.hidden,false);assert.equal(frontImage.src,"blob:synthetic-1");
 assert.equal(backImage.hidden,true);
 run('setCapturedIdFile("back",new File(["synthetic-back"],"back.png",{type:"image/png"}))');
 assert.equal(backImage.hidden,false);assert.equal(backImage.src,"blob:synthetic-2");
 front.files=[new File(["replacement"],"replacement.jpg",{type:"image/jpeg"})];
 front.dispatchEvent({type:"change"});
 assert.equal(frontImage.src,"blob:synthetic-3");
 assert.equal(backImage.src,"blob:synthetic-2");
 assert.deepEqual(revoked,["blob:synthetic-1"]);
 assert.deepEqual(urls.map(f=>f.name),["original-front.jpg","back.png","replacement.jpg"]);
 assert.equal(requests.length,0);
});
test("REV01G approved camera photo appears in its tile, while abandoning a retake preserves the original",async()=>{
 const {node,run,revoked}=fixture();
 run("refreshIdEditor()");
 await run('openIdCamera("front")');
 run("takeIdCameraPhoto()");
 const image=node("discountIdFrontPhotoPreview");
 assert.equal(image.hidden,true);
 run("useIdCameraPhoto()");
 assert.equal(image.hidden,false);
 assert.equal(image.src,"blob:synthetic-2");
 assert.deepEqual(revoked,["blob:synthetic-1"]);
 await run('openIdCamera("front")');run("takeIdCameraPhoto();stopIdCamera()");
 assert.equal(image.src,"blob:synthetic-2");
 assert.deepEqual(revoked,["blob:synthetic-1","blob:synthetic-3"]);
});
test("REV01G changing guest, removing guest and clearing checkout revoke previews without mixing photos",()=>{
 const {node,run,urls,revoked,store}=fixture();
 run("setupIdCamera();syncBookingConsent()");preparePair(run,1);
 const front=node("discountIdFrontPhotoPreview"),back=node("discountIdBackPhotoPreview");
 assert.equal(front.src,"blob:synthetic-1");assert.equal(back.src,"blob:synthetic-2");
 node("addDiscountIdGuest").click();
 assert.equal(front.hidden,true);assert.equal(back.hidden,true);
 assert.deepEqual(revoked,["blob:synthetic-1","blob:synthetic-2"]);
 preparePair(run,2);
 assert.equal(urls[2].name,"front-2.jpg");
 run("selectIdGuestDraft(idGuestDrafts[0])");
 assert.equal(front.src,"blob:synthetic-5");assert.equal(back.src,"blob:synthetic-6");
 assert.equal(urls[4].name,"front-1.jpg");assert.equal(urls[5].name,"back-1.png");
 run("removeIdGuestDraft(capturedIdFiles)");
 assert.equal(urls[6].name,"front-2.jpg");
 run("clearIdFiles(false)");
 assert.equal(front.hidden,true);assert.equal(back.hidden,true);
 assert.equal(front.src,"");assert.equal(back.src,"");
 assert.equal(revoked.length,urls.length);
 assert.equal(store.size,0);
});
test("REV01G recognition revokes preview before upload and never recreates it for a recognized pair",async()=>{
 let reply;
 const {node,run,store,requests,urls,revoked}=fixture(()=>new Promise(resolve=>{reply=resolve;}));
 store.set("customerToken","cus1.synthetic.signature");
 run("setupIdCamera();syncBookingConsent()");preparePair(run,1);
 node("discountIdConsent").checked=true;
 const pending=run("scanOnlineEntranceId()");
 assert.equal(requests.length,1);
 assert.equal(node("discountIdFrontPhotoPreview").hidden,true);
 assert.equal(node("discountIdBackPhotoPreview").hidden,true);
 assert.deepEqual(revoked,["blob:synthetic-1","blob:synthetic-2"]);
 reply(recognized(1));await pending;
 assert.equal(run("onlineIdClaims.length"),1);
 assert.equal(run("capturedIdFiles.front"),null);
 assert.equal(urls.length,2);
});

test("REV01G preview error falls back safely and non-full checkout releases remaining previews",()=>{
 const {node,run,revoked}=fixture();
 run("setupIdCamera();syncBookingConsent()");preparePair(run,1);
 const front=node("discountIdFrontPhotoPreview"),back=node("discountIdBackPhotoPreview");
 front.dispatchEvent({type:"error"});
 assert.equal(front.hidden,true);assert.equal(front.src,"");
 assert.equal(node("discountIdFrontCaptureStatus").textContent,"Preview unavailable");
 assert.equal(back.hidden,false);
 node("onlinePaymentType").value="downpayment";run("syncBookingConsent()");
 assert.equal(back.hidden,true);assert.equal(back.src,"");
 assert.deepEqual(revoked,["blob:synthetic-1","blob:synthetic-2"]);
});

test("REV01H recognized results use server categories and preserve guest slot numbers despite rejection, retry and removal",async()=>{
 const {node,run,store,requests}=fixture((url,opts,n)=>n===2?rejected(409,"Duplicate identity.") : recognized(n,n===1?"pwd":"senior"));
 store.set("customerToken","cus1.synthetic.signature");
 run("bookingDraft.guest_count=3;setupIdCamera();syncBookingConsent()");
 assert.equal(node("recognizedDiscountSummary").hidden,true);
 for(let i=1;i<=3;i++){if(i>1)node("addDiscountIdGuest").click();preparePair(run,i);}
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(requests.length,3);
 assert.equal(node("recognizedDiscountSummary").hidden,false);
 assert.equal(node("recognizedPwdCount").textContent,"1");
 assert.equal(node("recognizedSeniorCount").textContent,"1");
 assert.equal(node("recognizedDiscountTotal").textContent,"2");
 assert.equal(run("onlineIdClaims.map(c=>c.guest).join(',')"),"1,3");
 let rows=node("recognizedDiscountIds").children.slice(-2);
 assert.equal(rows[0].children[0].children[0].textContent,"Guest 1");
 assert.equal(rows[0].children[0].children[1].textContent,"PWD ID recognized");
 assert.equal(rows[1].children[0].children[0].textContent,"Guest 3");
 assert.equal(rows[1].children[0].children[1].textContent,"Senior Citizen ID recognized");
 assert.equal(rows[1].children[1].textContent,"20% off");
 preparePair(run,2);node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(node("recognizedDiscountTotal").textContent,"3");
 assert.equal(node("recognizedSeniorCount").textContent,"2");
 rows=node("recognizedDiscountIds").children.slice(-3);
 assert.deepEqual(rows.map(row=>row.children[0].children[0].textContent),["Guest 1","Guest 2","Guest 3"]);
 assert.equal(rows[1].children[2].attrs["aria-label"],"Remove ID discount for guest 2");
 rows[1].children[2].events.click();
 assert.equal(node("recognizedDiscountTotal").textContent,"2");
 assert.equal(node("recognizedSeniorCount").textContent,"1");
 assert.equal(run("onlineIdClaims.map(c=>c.guest).join(',')"),"1,3");
 const tokens=run("onlineIdClaims.map(c=>c.token).join(',')");
 assert.equal(tokens,"synthetic-1,synthetic-3");
});
test("REV01H pending checkout never invents category details from an aggregate claim count",()=>{
 const {node,run,store}=fixture();
 const sig=run('getPayPalDraftSignature("full")');
 store.set("smartresort_paypal_pending_v1",JSON.stringify({bookingId:7,draftSignature:sig,onlineClaimCount:6}));
 run("syncBookingConsent()");
 assert.equal(node("recognizedDiscountSummary").hidden,true);
 assert.match(node("recognizedDiscountIds").textContent,/Recognized ID discounts: 6/);
});

test("REV01I targeted unreadable-photo error is visible and preserves the other side for retry",async()=>{
 const {node,run,store,requests}=fixture((url,opts,n)=>n===1?{ok:false,status:400,text:async()=>JSON.stringify({message:"Back photo appears blurry or unreadable. Retake a clear photo.",error_code:"ID_PHOTO_UNREADABLE",photo_side:"back"})}:recognized(n,"pwd"));
 store.set("customerToken","cus1.synthetic.signature");
 run("setupIdCamera();syncBookingConsent()");preparePair(run,1);
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(run("capturedIdFiles.front.name"),"front-1.jpg");
 assert.equal(run("capturedIdFiles.back"),null);
 assert.equal(node("discountIdFrontPhotoPreview").hidden,false);
 assert.equal(node("discountIdBackPhotoPreview").hidden,true);
 assert.match(node("discountIdStatus").textContent,/Guest 1: Back photo appears blurry or unreadable/);
 const row=node("discountIdGuestDrafts").children.at(-1);
 assert.match(row.children[2].textContent,/Back photo appears blurry/);
 assert.equal(node("scanDiscountId").disabled,true);
 run('setCapturedIdFile("back",new File(["new"],"replacement-back.jpg",{type:"image/jpeg"}))');
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(requests[1].opts.body.get("front").name,"front-1.jpg");
 assert.equal(requests[1].opts.body.get("back").name,"replacement-back.jpg");
 assert.equal(run("onlineIdClaims.length"),1);
});
test("REV01I unavailable scanner preserves both photos and displays service error rather than wrong document",async()=>{
 const {node,run,store}=fixture(()=>({ok:false,status:503,text:async()=>JSON.stringify({message:"ID recognition service is currently unavailable.",error_code:"ID_OCR_UNAVAILABLE"})}));
 store.set("customerToken","cus1.synthetic.signature");run("setupIdCamera();syncBookingConsent()");preparePair(run,1);
 node("discountIdConsent").checked=true;await run("scanOnlineEntranceId()");
 assert.equal(run("idGuestDrafts.every(readyIdDraft)"),true);
 assert.match(node("discountIdStatus").textContent,/service is currently unavailable/);
 assert.equal(run("onlineIdClaims.length"),0);
});


// REV01J: complimentary entrance is deducted once, before any eligible ID discount.
function freeEntranceFixture(guestCount=20, freePax=8, slotType="day_tour", entranceType="pool_beach") {
  const f=fixture();
  f.run(`availableAccommodations=[{id:1,name:"Family Room B",category_name:"Room",max_capacity:20,free_entrance_pax:${freePax},day_price:8000,overnight_price:8000,extended_price:12000}];
    bookingDraft={user_id:9,guest_count:${guestCount},entrance_type:${JSON.stringify(entranceType)},items:[{accommodation_id:1,slot_type:${JSON.stringify(slotType)},check_in_date:"2026-12-29"}]};`);
  return f;
}
test("REV01J shows the included entrance deduction in both modes and preserves the server payment rule",()=>{
  const {node,run}=freeEntranceFixture();
  for(const id of ["paymentEntranceGrossRow","paymentFreeEntranceRow","paymentEntranceGross","paymentFreeEntranceAmount"]) assert.equal(html.split('id="'+id+'"').length-1,1,id);
  node("onlinePaymentType").value="downpayment";run("renderDraftSummary()");
  assert.equal(node("paymentFreeEntranceRow").hidden,false);
  assert.equal(node("paymentEntranceGross").textContent,"₱5,000.00");
  assert.equal(node("paymentFreeEntranceLabel").textContent,"Included free entrance (8 guest(s))");
  assert.equal(node("paymentFreeEntranceAmount").textContent,"−₱2,000.00");
  assert.match(node("paymentEntranceLabel").textContent,/12 chargeable/);
  assert.equal(node("paymentEntranceFee").textContent,"₱3,000.00");
  assert.equal(node("paymentDownpayment").textContent,"₱4,000.00");
  assert.equal(node("paymentFrontDeskReminder").textContent,"₱7,000.00");
  assert.equal(node("paymentDiscountRow").hidden,true);
  node("onlinePaymentType").value="full";run("renderDraftSummary()");
  assert.equal(node("paymentFreeEntranceRow").hidden,false);
  assert.equal(node("paymentDownpayment").textContent,"₱11,000.00");
  assert.equal(node("paymentFrontDeskReminder").textContent,"₱0.00");
  run("onlineIdClaims=Array.from({length:6},(_,i)=>({token:String(i)}));renderDraftSummary()");
  assert.equal(node("paymentDiscountAmount").textContent,"−₱300.00");
  assert.equal(node("paymentDownpayment").textContent,"₱10,700.00");
  assert.equal(node("paypalDownpaymentAmount").textContent,"₱10,700.00");
});
test("REV01J the visible amounts match server pricing for all four rate families",()=>{
  const {calculateEntranceQuote}=require("../utils/entrancePricing");
  for(const entranceType of ["pool_beach","beach_only"]) for(const slotType of ["day_tour","day_extended","night","night_extended"]){
    const {run}=freeEntranceFixture(10,3,slotType,entranceType);
    const q=calculateEntranceQuote({entranceType,hasOvernight:slotType.startsWith("night"),guestCount:10,includedFreeEntrancePax:3,eligibleGuestCount:2});
    assert.equal(run("getEstimatedEntranceFee()"),q.grossEntranceFee);
    assert.equal(run("getDraftEntranceBreakdown().rate"),q.adult);
    assert.equal(run("getChargeableIdGuests()"),q.chargeableGuests);
    run("onlineIdClaims=[{token:'a'},{token:'b'}]");
    assert.equal(run("getIdDiscountPreview(getEstimatedEntranceFee())"),q.discountAmount);
  }
});
test("REV01J free entrance is capped at actual guests; multiple accommodation allowances are combined",()=>{
  const {node,run}=freeEntranceFixture(3,8);
  run("renderDraftSummary()");
  assert.equal(node("paymentFreeEntranceAmount").textContent,"−₱750.00");
  assert.equal(node("paymentEntranceFee").textContent,"₱0.00");
  assert.equal(node("paymentDownpayment").textContent,"₱8,000.00");
  assert.equal(run("getChargeableIdGuests()"),0);
  run("bookingDraft.guest_count=12; availableAccommodations.push({id:2,free_entrance_pax:2}); bookingDraft.items.push({accommodation_id:2,slot_type:'day_tour'});");
  assert.equal(run("getDraftEntranceBreakdown().freeGuests"),10);
  assert.equal(run("getEstimatedEntranceFee()"),500);
});
test("REV01J held checkout uses the original server snapshot rather than changed catalog allowances",()=>{
  for(const paymentType of ["full","downpayment"]){
    const {node,run,store}=freeEntranceFixture();
    node("onlinePaymentType").value=paymentType;
    const sig=run(`getPayPalDraftSignature(${JSON.stringify(paymentType)})`);
    store.set("smartresort_paypal_pending_v1",JSON.stringify({bookingId:7,draftSignature:sig,accommodationTotal:8000,estimatedEntranceFee:3000,totalFreeEntrancePax:8,chargeableEntranceGuests:12,entranceRate:250,onlineDiscountAmount:paymentType==="full"?300:0}));
    run("availableAccommodations[0].free_entrance_pax=0;availableAccommodations[0].day_price=9000;renderDraftSummary()");
    assert.equal(node("paymentFreeEntranceAmount").textContent,"−₱2,000.00");
    assert.equal(node("paymentEntranceFee").textContent,"₱3,000.00");
    assert.equal(node("paymentDownpayment").textContent,paymentType==="full"?"₱10,700.00":"₱4,000.00");
    assert.equal(node("paymentFrontDeskReminder").textContent,paymentType==="full"?"₱0.00":"₱7,000.00");
    store.set("smartresort_paypal_pending_v1",JSON.stringify({bookingId:7,draftSignature:sig,accommodationTotal:8000,estimatedEntranceFee:3000,onlineDiscountAmount:0}));
    run("renderDraftSummary()");
    assert.equal(node("paymentFreeEntranceRow").hidden,true);
    assert.equal(node("paymentEntranceFee").textContent,"₱3,000.00");
  }
});
