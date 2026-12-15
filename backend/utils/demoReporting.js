"use strict";
// Read-only report simulation. Never used to authorize a payment or refund.
function demoNominalAmount(row,accountId=Number(process.env.PAYPAL_DEMO_USER_ID||0)){
 if(!Number.isSafeInteger(accountId)||accountId<=0||Number(row.user_id)!==accountId||row.booking_source!=="online"||Number(row.capture_count)!==1)return null;
 const marks=[...String(row.note||"").matchAll(/(?:^| \| )\[PAYPAL DEMO\] Actual PayPal capture: PHP (\d+\.\d{2}); workflow credited official reservation payment: PHP (\d+\.\d{2})\.(?= \| |$)/g)];
 if(marks.length!==1)return null;
 const actual=Number(row.actual_capture),nominal=Number(marks[0][2]),recordedActual=Number(marks[0][1]);
 if(!Number.isFinite(actual)||actual<=0||actual!==recordedActual||!Number.isFinite(nominal)||nominal<=actual||nominal!==Number(row.required_downpayment))return null;
 return nominal;
}
function applyDemoAdjustments(collections,rows,accountId){
 const byId=new Map(collections.map(r=>[Number(r.id),r]));
 for(const row of rows){
  const nominal=demoNominalAmount(row,accountId),target=byId.get(Number(row.booking_id));
  if(nominal===null||!target)continue;
  const actual=Number(row.actual_capture),delta=Math.round((nominal-actual)*100);
  const add=(key,amount)=>{target[key]=(Math.round(Number(target[key])*100)+amount)/100;};
  if(Number(row.capture_in_range)===1){add("dated_payment_amount",delta);add("gross_collection_amount",delta);}
  if(Number(row.linked_refund_amount)===actual){
   if(Number(row.refund_in_range)===1)add("completed_refund_amount",delta);
   if(row.refund_status==="pending")add("pending_refund_amount",delta);
  }
  target.collection_amount=(Math.round(target.gross_collection_amount*100)-Math.round(target.completed_refund_amount*100))/100;
 }
 return collections;
}
module.exports={demoNominalAmount,applyDemoAdjustments};
