"use strict";
// Immutable initial PayPal payment allocations and the same verified provider
// capture feed both the PDF and email. Never infer a payment from browser
// input, the current catalog price, or the simulated booking credit.
function cents(value,label="amount"){
 if(value==null||typeof value==="boolean"||String(value).trim()===""||!Number.isFinite(Number(value))||Number(value)<0)throw Error("INVALID_RECEIPT_"+label.toUpperCase());
 const n=Math.round(Number(value)*100);
 if(!Number.isSafeInteger(n)||n>999999999999||Math.abs(Number(value)-n/100)>0.000001)throw Error("INVALID_RECEIPT_"+label.toUpperCase());
 return n;
}
function money(value){return "PHP "+(cents(value)/100).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});}
const fmt=n=>money(n/100);
function schedule(date,time){
 const d=String(date||"").slice(0,10),t=String(time||"").slice(0,5);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!/^\d{2}:\d{2}$/.test(t))throw Error("INVALID_SCHEDULE");
 const [h,m]=t.split(":").map(Number);if(h>23||m>59)throw Error("INVALID_SCHEDULE");
 return d+" "+(h%12||12)+":"+String(m).padStart(2,"0")+(h<12?" AM":" PM")+" (PH time)";
}
function clean(value,max=4000){
 const text=String(value??"").replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g,"").replace(/[\r\n\t]+/g," ").replace(/\s+/gu," ").trim();
 const chars=Array.from(text);
 return chars.length>max?chars.slice(0,max).join("")+" ... (see catalog for full listing)":text;
}
function catalogText(value){
 if(typeof value==="string"&&value.trim().startsWith("[")){
  try {const a=JSON.parse(value);if(Array.isArray(a)&&a.every(x=>typeof x==="string"))return clean(a.join("; "));}catch(_){}
 }
 return clean(value);
}
const POLICY="Present your reservation reference upon arrival. Reservation dates and time slots cannot be rescheduled. Cancellation is allowed within 24 hours of booking and before scheduled check-in begins, provided you have not checked in. After the window closes, online cancellation is no longer allowed. Unresolved PayPal payments must be verified before cancellation. Refunds are not automatic or guaranteed; eligible requests require manual review.";
const ONSITE="The remaining accommodation balance is payable in cash at Front Desk. Entrance fees are separate from the downpayment; applicable discounts and guest adjustments are finalized onsite.";
const FULL_ONSITE="Initial estimated entrance is included in full payment. Additional entrance on succeeding days, guest count changes and other onsite charges are assessed separately by Front Desk. Any remaining accommodation balance is payable in cash.";
const DEMO_NOTICE="CAPSTONE DEMO ONLY - The actual PayPal capture was PHP 1.00. Original booking prices are shown; workflow credit is simulated for the demonstration. This is not proof that the full reservation amount was collected.";
function buildReceiptDetails(row,items,{demoUserId=null,demoUserIds=[]}={}){
 if(!Number.isSafeInteger(Number(row?.id))||Number(row.id)<=0)throw Error("INVALID_RECEIPT_DETAILS");
 const code=clean(row.reservation_code,100);
 if(!code||!Array.isArray(items)||!items.length||items.length>200)throw Error("INVALID_RECEIPT_DETAILS");
 if(!Number.isSafeInteger(Number(row.guest_count))||Number(row.guest_count)<=0)throw Error("INVALID_RECEIPT_DETAILS");
 const type=row.online_payment_type??"downpayment";
 if(!["downpayment","full"].includes(type))throw Error("INVALID_PAYMENT_PLAN");
 const full=type==="full",demo=Number(row.online_demo_capture)===1;
 const capture=cents(row.capture_amount,"capture"),currentTotal=cents(row.accommodation_total,"total"),balance=cents(row.remaining_balance,"balance");
 const originalAccommodation=full?cents(row.online_accommodation_amount,"accommodation"):currentTotal;
 const accommodationCredit=full?originalAccommodation:cents(row.required_downpayment,"downpayment");
 const netEntrance=full?cents(row.online_entrance_amount,"entrance"):0;
 const discount=full?cents(row.online_discount_amount,"discount"):0;
 const entranceGross=full?netEntrance+discount:cents(row.estimated_entrance_fee,"estimate");
 const expected=accommodationCredit+netEntrance;
 if(!originalAccommodation||!expected||accommodationCredit>currentTotal||cents(row.paid_amount,"paid")<accommodationCredit||
    (full&&(Number(row.entrance_fee_paid)!==1||cents(row.entrance_fee_collected,"entrance_collected")<netEntrance))||
    (!full&&(Number(row.online_entrance_amount||0)!==0||Number(row.online_discount_amount||0)!==0)))throw Error("INVALID_PAYMENT_ALLOCATION");
 if(demo){
  const allowed=[demoUserId,...(Array.isArray(demoUserIds)?demoUserIds:[])].filter(id=>Number.isSafeInteger(id)&&id>0);
  if(!allowed.includes(Number(row.user_id))||Number(row.demo_audited)!==1||capture!==100)throw Error("UNAUTHORIZED_DEMO_RECEIPT");
 } else if(Number(row.demo_audited)===1||capture!==expected)throw Error("CAPTURE_AMOUNT_MISMATCH");
 const transaction=clean(row.capture_id,128);
 if(!transaction)throw Error("INVALID_CAPTURE_REFERENCE");
 const schedules=items.map(x=>({
  name:clean(x.accommodation_name,255)||"Accommodation",
  arrival:schedule(x.check_in_date,x.check_in_time),departure:schedule(x.check_out_date,x.check_out_time),
  slot:clean(x.slot_label,120),price:money(x.item_price),
  amenities:catalogText(x.amenities)||"No amenities listed.",
  description:catalogText(x.description),
  snapshot:Number(x.catalog_snapshot)===1
 }));
 const total=fmt(originalAccommodation),paid=fmt(capture);
 const paymentRows=[
  {label:"Accommodation total",amount:total,...(demo?{strong:true}:{})},
  ...(full?[
    {label:"Initial entrance before discount",amount:fmt(entranceGross)},
    {label:"20% eligible entrance discount",amount:fmt(discount),subtract:true},
    {label:"Initial entrance after discount",amount:fmt(netEntrance)}
  ]:[]),
  {label:demo?"Original booking payment due":full?"Initial full payment due":"50% accommodation downpayment due",amount:fmt(expected),...(demo?{strong:true}:{})},
  ...(demo?[{label:"Simulated booking credit",amount:fmt(expected),strong:true}]:[]),
  {label:demo?"Actual PayPal demo capture":"Verified PayPal capture",amount:paid,strong:!demo},
  ...(originalAccommodation!==currentTotal?[{label:"Current accommodation total",amount:fmt(currentTotal)}]:[]),
  {label:"Remaining accommodation balance"+(demo?" (simulated)":""),amount:fmt(balance),strong:true},
  ...(!full?[{label:"Estimated entrance (onsite)",amount:fmt(entranceGross)}]:[])
 ];
 return {
  code,name:[row.first_name,row.middle_name,row.last_name].map(x=>clean(x,100)).filter(Boolean).join(" ")||"Guest",guests:Number(row.guest_count),
  type,full,demo,total,paid,balance:fmt(balance),expected:fmt(expected),transaction,
  title:demo?(full?"Full payment demo":"Downpayment demo"):(full?"Full payment receipt":"Downpayment receipt"),
  planLabel:full?"100% payment (accommodation + initial entrance)":"50% accommodation downpayment",
  schedules,paymentRows,onsite:full?FULL_ONSITE:ONSITE,policy:POLICY,
  demoNotice:demo?DEMO_NOTICE:""
 };
}
module.exports={buildReceiptDetails,money,schedule,ONSITE,FULL_ONSITE,POLICY,DEMO_NOTICE};


