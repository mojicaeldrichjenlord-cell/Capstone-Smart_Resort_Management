"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../../frontend");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const html=read("customerHTML/booking-payment.html"),css=read("customerCSS/booking-payment-id-ui.css"),source=read("customerJS/booking-payment.js");
function fixture(){
 const nodes=new Map(),store=new Map(),requests=[],revoked=[],urls=[],tracks={stopped:0},stream={getTracks:()=>[{stop(){tracks.stopped++;}}]};
 function node(id){if(!nodes.has(id)){
   const item={id,style:{},hidden:false,disabled:false,checked:false,files:[],open:false,events:{},children:[],srcObject:null,attrs:{},value:"",
      setAttribute(k,v){this.attrs[k]=String(v)},removeAttribute(k){delete this.attrs[k];if(k==="src")this.src=""},
      addEventListener(k,fn){this.events[k]=fn},dispatchEvent(e){this.events[e.type]?.({target:this,type:e.type,preventDefault(){}})},
      appendChild(child){this.children.push(child)},click(){this.clicked=true;this.dispatchEvent({type:"click"})},focus(){this.focused=true},
      showModal(){this.open=true},close(){this.open=false},play:async()=>{}};
   nodes.set(id,item);
 }return nodes.get(id);}
 const sandbox={document:{getElementById:node,addEventListener(){},createElement(tag){if(tag==="canvas")return {width:0,height:0,getContext:()=>({drawImage(){}}),toBlob(cb){cb(new Blob(["synthetic-only"],{type:"image/jpeg"}));}};return {tag,children:[],setAttribute(){},addEventListener(){},appendChild(v){this.children.push(v)}};}},
   window:{addEventListener(){}},navigator:{mediaDevices:{getUserMedia:async()=>stream}},
   sessionStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},Event,File,Blob,FormData,
   URL:{createObjectURL(file){urls.push(file);return "blob:synthetic-"+urls.length},revokeObjectURL:url=>revoked.push(url)},
   API_BASE:"http://localhost:5000/api",fetch:async(url,opts)=>{requests.push({url,opts});return {ok:true,text:async()=>JSON.stringify({claim_token:"synthetic-token",discount_type:"senior",expires_at:Date.now()+60000})};}};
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
