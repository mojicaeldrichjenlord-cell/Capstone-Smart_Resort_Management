"use strict";
document.addEventListener("DOMContentLoaded",()=>{
 const id=Number(new URLSearchParams(location.search).get("id"));
 const token=sessionStorage.getItem("customerToken");
 const status=document.getElementById("recoveryStatus"),reference=document.getElementById("recoveryReference"),amount=document.getElementById("recoveryAmount");
 const check=document.getElementById("recoveryCheck"),finalize=document.getElementById("recoveryFinalize"),pay=document.getElementById("recoveryPayPal");
 let state=null,session=null,setup=null,busy=false,holdDeadline=null;
 const holdClock=document.querySelector("[data-payment-hold-clock]");
 function holdEnded(){return holdDeadline!=null&&Date.now()>=holdDeadline;}
 function tickHold(){if(holdDeadline==null||!holdClock)return;const left=Math.max(0,Math.ceil((holdDeadline-Date.now())/1000));holdClock.textContent=left?"Payment hold: "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0")+" remaining":"Payment hold ended. Check existing payment before booking again.";if(!left&&!busy)sync();}
 setInterval(tickHold,1000);
 if(!token||!/^cus1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)){location.replace("../authHTML/login.html");return;}
 if(!Number.isSafeInteger(id)||id<=0){status.textContent="Invalid reservation.";check.disabled=true;return;}
 const base=API_BASE+"/paypal/reservations/"+id;
 function sync(){
  check.disabled=busy;finalize.disabled=busy;
  finalize.hidden=state!=="approved"||holdEnded();pay.hidden=state!=="ready"||!session||holdEnded();pay.setAttribute("aria-disabled",String(busy));
  status.setAttribute("aria-busy",String(busy));
 }
 async function call(path,body){
  const request=()=>fetch(path,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify(body)});
  // Only capture/recovery use the bounded busy retry. Order creation is never retried.
  const result=path===base+"/capture"||path===base+"/recover"
   ?await window.ArvicPayPalRetry.retryBusy(request,{onBusy:()=>{status.textContent="Verifying your existing PayPal payment… Please wait. Do not pay again.";}})
   :await (async()=>{const response=await request();return {response,data:await response.json()};})();
  const {response,data}=result;
  if(!response.ok||!data.success)throw Error(data.message||"Unable to verify payment. Do not pay again.");
  return data;
 }
 function apply(data,requestedAt){
  holdDeadline=data.paymentHoldSecondsRemaining!=null&&Number.isFinite(Number(data.paymentHoldSecondsRemaining))?requestedAt+Math.max(0,Number(data.paymentHoldSecondsRemaining))*1000:null;
  if(holdClock){holdClock.textContent="";tickHold();}
  reference.textContent="Reservation "+String(data.reservationCode||"#"+id);
  amount.textContent=Number.isFinite(Number(data.amount))?"₱"+Number(data.amount).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2}):"—";
  const label=document.getElementById("recoveryPaymentLabel");
  if(label)label.textContent=data.paymentFlow==="customer_online_full"?"Required full accommodation + initial entrance payment (100%)":"Required accommodation downpayment (50%)";
  state=data.state;
  status.textContent=data.message||"Payment status checked.";
  sync();
 }
 async function initializeSdk(){
  if(session)return;
  if(setup)return setup;
  setup=(async()=>{
   const response=await fetch(API_BASE+"/paypal/config",{cache:"no-store"}),config=await response.json();
   if(!response.ok||!config.clientId)throw Error("PayPal configuration unavailable.");
   const src=config.environment==="sandbox"?"https://www.sandbox.paypal.com/web-sdk/v6/core":"https://www.paypal.com/web-sdk/v6/core";
   if(!window.paypal?.createInstance)await new Promise((resolve,reject)=>{
    const script=document.createElement("script");script.src=src;script.onload=resolve;script.onerror=()=>{script.remove();reject(Error("PayPal SDK could not load."));};document.head.appendChild(script);
   });
   const sdk=await window.paypal.createInstance({clientId:config.clientId,components:["paypal-payments"],pageType:"checkout"});
   const methods=await sdk.findEligibleMethods({currencyCode:config.currency||"PHP"});
   if(!methods?.isEligible?.("paypal"))throw Error("PayPal is not eligible in this browser.");
   session=sdk.createPayPalOneTimePaymentSession({
    async onApprove(data){
     try{
      status.textContent="Verifying approved payment…";
      await call(base+"/capture",{orderId:data.orderId});
     }catch(error){status.textContent=error.message;}
     finally{busy=false;await refresh("status");}
    },
    onCancel(){busy=false;refresh("status");},
    onError(){busy=false;state=null;status.textContent="PayPal interrupted. Check Payment Status before retrying.";sync();}
   });
  })();
  try{await setup;}finally{setup=null;}
 }
 async function refresh(action){
  if(busy)return;
  busy=true;sync();status.textContent="Checking your existing PayPal payment…";
  try{
   const requestedAt=Date.now();
   const data=await call(base+"/recover",{action});
   apply(data,requestedAt);
   if(state==="ready")await initializeSdk();
  }catch(error){state=null;status.textContent=(error.message||"Payment status unresolved.")+" Do not pay again until verified.";}
  finally{busy=false;sync();}
 }
 check.addEventListener("click",()=>refresh("status"));
 finalize.addEventListener("click",()=>holdEnded()?refresh("status"):refresh("continue"));
 pay.addEventListener("click",async(event)=>{
  event.preventDefault();
  if(busy||state!=="ready"||!session||holdEnded())return;
  // An actual click authorizes starting only the existing reservation checkout.
  busy=true;sync();status.textContent="Opening existing PayPal checkout…";
  try{
   await session.start({presentationMode:"auto"},(async()=>{
    const order=await call(base+"/order",{});
    if(typeof order.orderId!=="string"||!order.orderId)throw Error("No PayPal order returned.");
    return {orderId:order.orderId};
   })());
  }catch(error){busy=false;state=null;status.textContent=(error.message||"Checkout interrupted.")+" Check Payment Status before trying again.";sync();}
 });
 refresh("status");
});

