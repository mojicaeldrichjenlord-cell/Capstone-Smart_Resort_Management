"use strict";
const db=require("../config/db");
const {readDemoAccountPolicy,positiveId}=require("../utils/paypalDemoAccounts");
const axios=require("axios");
const {buildReservationEmail}=require("../utils/reservationEmailTemplate");
const {buildReservationReceiptAttachment}=require("../utils/reservationEmailReceiptPdf");
const VALID_CAPTURE="p.provider='paypal' AND p.payment_purpose='reservation_payment' AND p.status='paid' AND p.currency='PHP' AND UPPER(p.paypal_capture_status)='COMPLETED' AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL AND p.paid_at IS NOT NULL";
const verifiedJoin=" JOIN (SELECT p.reservation_id,MAX(p.amount) AS capture_amount,MAX(p.paypal_capture_id) AS capture_id,MAX(p.paid_at) AS paid_at FROM payment_transactions p WHERE "+VALID_CAPTURE+" GROUP BY p.reservation_id HAVING COUNT(*)=1) v ON v.reservation_id=r.id ";
const dateJoin=" JOIN (SELECT reservation_id,MIN(check_in_date) AS arrival_date,MIN(TIMESTAMP(check_in_date,check_in_time)) AS arrival_at FROM reservation_items GROUP BY reservation_id HAVING COUNT(*)=COUNT(check_in_date) AND COUNT(*)=COUNT(check_in_time)) d ON d.reservation_id=r.id ";
// required_downpayment remains the 50% baseline even for full bookings.
const fullIntent="r.online_payment_type='full'";
const expectedCapture="(CASE WHEN "+fullIntent+" THEN r.online_accommodation_amount+r.online_entrance_amount ELSE r.required_downpayment END)";
const expectedAccommodation="(CASE WHEN "+fullIntent+" THEN r.online_accommodation_amount ELSE r.required_downpayment END)";
const noDemo="COALESCE(r.online_demo_capture,0)=0 AND COALESCE(r.note,'') NOT LIKE '%[PAYPAL DEMO]%'";
const realPayment="("+noDemo+" AND ABS(v.capture_amount-"+expectedCapture+")<0.01)";
const explicitDemo="r.online_demo_capture=1 AND COALESCE(r.note,'') LIKE '%[PAYPAL DEMO]%' AND r.user_id=? AND v.capture_amount=1.00";
const baseEligible=" r.booking_source='online' AND r.reservation_status='approved' AND r.payment_method='paypal' AND r.payment_status IN ('partially_paid','paid') AND COALESCE(r.is_checked_in,0)=0 AND r.checked_in_at IS NULL AND u.is_verified=1 AND u.account_status='active' AND LOWER(u.role)='customer' AND NULLIF(TRIM(u.email),'') IS NOT NULL AND v.capture_amount>0 AND "+expectedCapture+">0 AND r.paid_amount>="+expectedAccommodation+" AND (NOT ("+fullIntent+") OR (r.entrance_fee_paid=1 AND r.entrance_fee_collected>=r.online_entrance_amount)) AND d.arrival_at>DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR) ";
const from=" FROM reservations r JOIN users u ON u.id=r.user_id "+verifiedJoin+dateJoin;
// Explicit cancellations are recorded atomically by the three cancellation handlers.
// Automatic payment-hold expiry never sets this timestamp. No old records are backfilled.
const cancellationFrom=" FROM reservations r JOIN users u ON u.id=r.user_id ";
const cancellationEligible=" r.booking_source='online' AND r.reservation_status='cancelled' AND r.explicit_cancelled_at_utc IS NOT NULL AND COALESCE(r.is_checked_in,0)=0 AND r.checked_in_at IS NULL AND u.is_verified=1 AND u.account_status='active' AND LOWER(u.role)='customer' AND NULLIF(TRIM(u.email),'') IS NOT NULL ";
function demoPaymentScope(config){
 // Only audited, verified PHP 1 captures for explicitly designated accounts.
 const clauses=[],params=[];
 const demo=Number.isSafeInteger(config.demoUserId)&&config.demoUserId>0;
 const paidCutoff=config.demoActivation?" AND "+paidUtc+">=CAST(? AS DATETIME)":"";
 if(demo){
  clauses.push("("+explicitDemo+paidCutoff+")");
  params.push(config.demoUserId,...(config.demoActivation?[config.demoActivation]:[]));
 }
 const additional=demo&&Array.isArray(config.demoAdditionalUserIds)?config.demoAdditionalUserIds.filter(id=>positiveId(id)===id):[];
 for(const id of additional){
  const cutoff=config.demoAdditionalActivations?.[id]??(additional.length===1?config.demoAdditionalActivation:null);
  if(!cutoff)continue;
  const predicate=explicitDemo.replace("r.user_id=?","r.user_id IN (?)");
  clauses.push("("+predicate+" AND r.booking_terms_accepted_at>=CAST(? AS DATETIME)"+paidCutoff+")");
  params.push(id,cutoff,...(config.demoActivation?[config.demoActivation]:[]));
 }
 return {clauses,params};
}
function scope(kind,config){
 const demo=demoPaymentScope(config);
 if(kind==="cancellation"){
  // Ordinary cancellations (including unpaid bookings) retain their existing
  // status-only rules. Demo cancellations are separately activated and use
  // the same verified provider capture and account cutoffs as reminders.
  if(!config.demoCancellationActivation||!demo.clauses.length)
   return {from:cancellationFrom,eligible:cancellationEligible+" AND "+noDemo+" ",params:[]};
  return {
   from:cancellationFrom+verifiedJoin.replace(/^ JOIN /," LEFT JOIN "),
   eligible:cancellationEligible+" AND (("+noDemo+") OR (r.explicit_cancelled_at_utc>=CAST(? AS DATETIME) AND ("+demo.clauses.join(" OR ")+"))) ",
   params:[config.demoCancellationActivation,...demo.params]
  };
 }
 return {from,eligible:baseEligible+" AND ("+[realPayment,...demo.clauses].join(" OR ")+") ",params:demo.params};
}
const paidUtc="TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,NOW(),UTC_TIMESTAMP()),v.paid_at)";
const tomorrow="DATE_ADD(DATE(DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR)),INTERVAL 1 DAY)";
function readConfig(env=process.env){
 if(env.BOOKING_EMAIL_ENABLED!=="true")return null;
 const raw=String(env.BOOKING_EMAIL_ACTIVATE_AT_UTC||"");
 const parsed=new Date(raw);
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(raw)||!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,19)+"Z"!==raw)throw Error("BOOKING_EMAIL_ACTIVATE_AT_UTC must be an explicit UTC timestamp");
 const apiKey=env.BREVO_API_KEY,sender=env.BOOKING_EMAIL_FROM||env.EMAIL_FROM||env.EMAIL_USER,dbName=String(env.DB_NAME||"");
 if(!apiKey||!sender||!dbName)throw Error("Booking email configuration incomplete");
 const testDb=/(test|dev|local)/i.test(dbName);
 const mode=String(env.BOOKING_EMAIL_MODE||"");
 if(mode!==(testDb?"test":"production"))throw Error("Set explicit BOOKING_EMAIL_MODE matching the database environment");
 if(mode==="production"&&env.BOOKING_EMAIL_RELEASE_APPROVED!=="true")throw Error("Production booking emails require explicit release approval");
 const testRecipient=String(env.BOOKING_EMAIL_TEST_RECIPIENT||"").trim().toLowerCase();
 if(testDb&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(testRecipient))throw Error("Testing database requires explicit BOOKING_EMAIL_TEST_RECIPIENT");
 if(!testDb&&testRecipient)throw Error("Remove test recipient from production email configuration");
 let siteUrl="https://arvicseasideresort.com";
 if(testDb){
  const local=String(env.BOOKING_EMAIL_TEST_SITE_URL||"");
  if(!/^http:\/\/(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?(?:\/[A-Za-z0-9_-]+)*\/?$/.test(local))throw Error("Testing requires a local BOOKING_EMAIL_TEST_SITE_URL");
  siteUrl=local.replace(/\/$/,"");
 }
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender))throw Error("BOOKING_EMAIL_FROM (or existing EMAIL_FROM/EMAIL_USER) must be the verified Brevo sender address");
 let demoUserId=null,demoActivation=null,demoCancellationActivation=null,demoAdditionalUserIds=[],demoAdditionalActivation=null,demoAdditionalActivations={};
 if(env.BOOKING_EMAIL_INCLUDE_DEMO==="true"){
  const policy=readDemoAccountPolicy(env),id=policy.primaryId,amount=Number(env.PAYPAL_DEMO_AMOUNT||1);
  if(!policy.enabled||!Number.isSafeInteger(id)||id<=0||amount!==1)throw Error("Demo receipt email requires enabled PayPal demo mode, designated account and PHP 1.00 demo amount");
  const cutoff=String(env.BOOKING_EMAIL_DEMO_ACTIVATE_AT_UTC||"");
  const date=new Date(cutoff);
  if(mode==="production"||cutoff){
   if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(cutoff)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,19)+"Z"!==cutoff)throw Error("Demo receipt email requires BOOKING_EMAIL_DEMO_ACTIVATE_AT_UTC as an explicit UTC timestamp");
   demoActivation=cutoff.slice(0,19).replace("T"," ");
  }
  // New test-cancellation messages only. Leave unset to keep the previous
  // exclusion; never reuse the historical confirmation activation cutoff.
  const cancelledFrom=String(env.BOOKING_EMAIL_DEMO_CANCELLATION_ACTIVATE_AT_UTC||"");
  if(cancelledFrom){
   const date=new Date(cancelledFrom);
   if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(cancelledFrom)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,19)+"Z"!==cancelledFrom)throw Error("Demo cancellation email requires BOOKING_EMAIL_DEMO_CANCELLATION_ACTIVATE_AT_UTC as an explicit UTC timestamp");
   demoCancellationActivation=cancelledFrom.slice(0,19).replace("T"," ");
  }
  demoUserId=id;
  demoAdditionalUserIds=policy.additionalIds;
  demoAdditionalActivation=policy.additionalActivation;
  demoAdditionalActivations=policy.additionalActivations;
 }
 return {activation:raw.slice(0,19).replace("T"," "),apiKey,sender,dbName,mode,siteUrl,testRecipient:testDb?testRecipient:null,demoUserId,demoActivation,demoCancellationActivation,demoAdditionalUserIds,demoAdditionalActivation,demoAdditionalActivations,senderName:env.BOOKING_EMAIL_FROM_NAME||env.EMAIL_FROM_NAME||"Arvic Seaside Beach Resort and Hotel"};
}
function notificationCutoff(config,kind){
 if(kind==="cancellation")return {sql:"r.explicit_cancelled_at_utc>=CAST(? AS DATETIME) AND r.explicit_cancelled_at_utc<=UTC_TIMESTAMP()",params:[config.activation]};
 if(kind==="confirmation")return {sql:paidUtc+">=CAST(? AS DATETIME)",params:[config.activation]};
 if(kind==="checkin_reminder")return {sql:"d.arrival_date="+tomorrow+(config.testRecipient?" AND "+paidUtc+">=CAST(? AS DATETIME)":""),params:config.testRecipient?[config.activation]:[]};
 throw Error("INVALID_NOTIFICATION_KIND");
}
async function discover(pool,config,kind){
 const {sql:cutoff,params:cutoffParams}=notificationCutoff(config,kind);
 const rule=scope(kind,config),params=[...rule.params,...cutoffParams];
 const restriction=config.testRecipient?" AND LOWER(TRIM(u.email))=? ":"";
 if(config.testRecipient)params.push(config.testRecipient);
 params.push(kind);
 const [rows]=await pool.query("SELECT r.id "+rule.from+" WHERE "+rule.eligible+" AND "+cutoff+restriction+" AND NOT EXISTS (SELECT 1 FROM reservation_email_notifications n WHERE n.reservation_id=r.id AND n.kind=?) ORDER BY r.id LIMIT 50",params);
 for(const row of rows)await pool.query("INSERT INTO reservation_email_notifications (reservation_id,kind,status,created_at_utc) VALUES (?,?,'pending',UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE id=id",[row.id,kind]);
}
async function sendBrevo(config,recipient,template){
 const result=await axios.post("https://api.brevo.com/v3/smtp/email",{sender:{email:config.sender,name:config.senderName},to:[{email:recipient}],...template},{headers:{"api-key":config.apiKey,"Content-Type":"application/json",Accept:"application/json"},timeout:15000});
 if(typeof result.data?.messageId!=="string"||!result.data.messageId.trim())throw Error("NO_PROVIDER_ACK");
 return result.data.messageId.slice(0,255);
}
async function finish(pool,id,status,code,messageId=null){
 await pool.query("UPDATE reservation_email_notifications SET status=?,result_code=?,provider_message_id=?,sent_at_utc=CASE WHEN ?='sent' THEN UTC_TIMESTAMP() ELSE NULL END WHERE id=? AND status='sending'",[status,code,messageId,status,id]);
}
async function processJob(pool,config,job,deliver=sendBrevo){
 const [claim]=await pool.query("UPDATE reservation_email_notifications SET status='sending',claimed_at_utc=UTC_TIMESTAMP() WHERE id=? AND status='pending'",[job.id]);
 if(claim.affectedRows!==1)return;
 try{
  const {sql:cutoff,params:cutoffParams}=notificationCutoff(config,job.kind);
  const rule=scope(job.kind,config);
  const params=[...rule.params,job.reservation_id,...cutoffParams];
  const fields=job.kind==="cancellation"?"r.id,r.reservation_code,r.first_name,r.last_name,u.email":"r.id,r.user_id,r.reservation_code,r.first_name,r.middle_name,r.last_name,r.guest_count,r.accommodation_total,r.required_downpayment,r.paid_amount,r.remaining_balance,r.estimated_entrance_fee,r.entrance_fee_paid,r.entrance_fee_collected,r.online_payment_type,r.online_accommodation_amount,r.online_entrance_amount,r.online_discount_amount,r.online_demo_capture,(COALESCE(r.note,'') LIKE '%[PAYPAL DEMO]%') AS demo_audited,v.capture_amount,v.capture_id,u.email";
  const [rows]=await pool.query("SELECT "+fields+" "+rule.from+" WHERE "+rule.eligible+" AND r.id=? AND "+cutoff,params);
  const row=rows[0],recipient=String(row?.email||"").trim().toLowerCase();
  if(rows.length!==1||!row||!/^\S+@\S+\.\S+$/.test(recipient)||(config.testRecipient&&recipient!==config.testRecipient)){
   await finish(pool,job.id,"skipped","NOT_ELIGIBLE");return;
  }
  const [items]=job.kind==="cancellation"?[[]]:await pool.query("SELECT COALESCE(ri.receipt_catalog_name,a.name) AS accommodation_name,CASE WHEN ri.receipt_catalog_name IS NULL THEN a.amenities ELSE ri.receipt_catalog_amenities END AS amenities,CASE WHEN ri.receipt_catalog_name IS NULL THEN a.description ELSE ri.receipt_catalog_description END AS description,(ri.receipt_catalog_name IS NOT NULL) AS catalog_snapshot,ri.item_price,ri.slot_label,DATE_FORMAT(ri.check_in_date,'%Y-%m-%d') AS check_in_date,TIME_FORMAT(ri.check_in_time,'%H:%i:%s') AS check_in_time,DATE_FORMAT(ri.check_out_date,'%Y-%m-%d') AS check_out_date,TIME_FORMAT(ri.check_out_time,'%H:%i:%s') AS check_out_time FROM reservation_items ri LEFT JOIN accommodations a ON a.id=ri.accommodation_id WHERE ri.reservation_id=? ORDER BY ri.check_in_date,ri.check_in_time,ri.id",[row.id]);
  const options={siteUrl:config.siteUrl,isTest:config.mode==="test",demoUserId:config.demoUserId??null,demoUserIds:config.demoAdditionalUserIds??[]};
  const template=buildReservationEmail(job.kind,row,items,options);
  // A PDF is sent only to the already verified recipient, only for
  // captured-payment confirmation/reminder jobs. Cancellation is not a receipt.
  if(job.kind!=="cancellation"){
   template.attachment=[await buildReservationReceiptAttachment(row,items,options)];
  }
  // Only the claimed worker sends. Ambiguous provider or database failures
  // require manual review: never blindly retry a possibly accepted email.
  const messageId=await deliver(config,recipient,template);
  if(typeof messageId!=="string"||!messageId.trim())throw Error("NO_PROVIDER_ACK");
  await finish(pool,job.id,"sent","PROVIDER_ACCEPTED",messageId);
 }catch(error){
  const status=Number(error?.response?.status);
  try{await finish(pool,job.id,"review",Number.isInteger(status)&&status>0?"BREVO_HTTP_"+status:"DELIVERY_OR_DATA_REVIEW");}catch(_){}
  console.error("Booking email requires review; notification ID:",job.id);
 }
}
let busy=false;
async function runBookingEmailCycle({pool,config,deliver=sendBrevo}={}){
 if(busy)return {skipped:true};
 config=config||readConfig();if(!config)return {disabled:true};
 pool=pool||db.promise();busy=true;
 try{
  const [[row]]=await pool.query("SELECT DATABASE() AS schema_name,UTC_TIMESTAMP()>=CAST(? AS DATETIME) AS activated",[config.activation]);
  if(row.schema_name!==config.dbName)throw Error("Unexpected email database");
  if(Number(row.activated)!==1)return {notActivated:true};
  // Do not start the queue unless the unique reservation/kind constraint is present.
  const [indexes]=await pool.query("SELECT INDEX_NAME FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications' AND NON_UNIQUE=0 GROUP BY INDEX_NAME HAVING COUNT(*)=2 AND SUM(CASE WHEN SEQ_IN_INDEX=1 AND COLUMN_NAME='reservation_id' THEN 1 ELSE 0 END)=1 AND SUM(CASE WHEN SEQ_IN_INDEX=2 AND COLUMN_NAME='kind' THEN 1 ELSE 0 END)=1");
  if(!indexes.length)throw Error("BOOKING_EMAIL_LEDGER_MIGRATION_REQUIRED");
  // A crashed worker might have sent the message. Leave for human review.
  const filter=config.testRecipient?" AND EXISTS (SELECT 1 FROM reservations rr JOIN users uu ON uu.id=rr.user_id WHERE rr.id=reservation_email_notifications.reservation_id AND LOWER(TRIM(uu.email))=?)":"";
  const filterParams=config.testRecipient?[config.testRecipient]:[];
  await pool.query("UPDATE reservation_email_notifications SET status='review',result_code='STALE_CLAIM_REVIEW' WHERE status='sending' AND claimed_at_utc<UTC_TIMESTAMP()-INTERVAL 10 MINUTE"+filter,filterParams);
  await discover(pool,config,"confirmation");await discover(pool,config,"checkin_reminder");await discover(pool,config,"cancellation");
  const [jobs]=await pool.query("SELECT id,reservation_id,kind FROM reservation_email_notifications WHERE status='pending'"+filter+" ORDER BY id LIMIT 25",filterParams);
  for(const job of jobs)await processJob(pool,config,job,deliver);
  return {processed:jobs.length};
 }finally{busy=false;}
}
function startBookingEmailWorker(){
 let config;
 try{config=readConfig();}catch(e){console.error("Booking email worker disabled:",e.message);return;}
 if(!config)return;
 const tick=()=>runBookingEmailCycle({config}).catch(e=>console.error("Booking email worker:",e.code||e.name));
 tick();const timer=setInterval(tick,60000);timer.unref?.();return timer;
}
module.exports={readConfig,runBookingEmailCycle,startBookingEmailWorker,processJob};


