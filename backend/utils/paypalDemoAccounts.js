"use strict";

// The legacy account retains its existing eligibility. New accounts are opt-in
// for reservations created after a fixed UTC boundary, so outstanding ordinary
// orders never change their expected capture amount when the allowlist expands.
function positiveId(value) {
 const raw=String(value??"").trim();
 if(!/^[1-9]\d*$/.test(raw))return null;
 const id=Number(raw);
 return Number.isSafeInteger(id)?id:null;
}
function explicitUtc(value) {
 const raw=String(value??"");
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(raw))return null;
 const date=new Date(raw);
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,19)+"Z"===raw
  ?raw.slice(0,19).replace("T"," "):null;
}
function reservationUtc(value) {
 // mysql2 uses dateStrings:true; the booking terms column is written in UTC.
 if(value instanceof Date&&Number.isFinite(value.getTime()))return value.toISOString().slice(0,19).replace("T"," ");
 const raw=String(value??"");
 if(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d{1,6})?$/.test(raw))return explicitUtc(raw.slice(0,19).replace(" ","T")+"Z");
 return explicitUtc(raw);
}
function readDemoAccountPolicy(env=process.env) {
 const enabled=["1","true","yes","on"].includes(String(env.PAYPAL_DEMO_MODE||"").trim().toLowerCase());
 const primaryId=positiveId(env.PAYPAL_DEMO_USER_ID);
 if(!enabled)return {enabled,primaryId,additionalIds:[],additionalActivation:null};
 if(env.PAYPAL_DEMO_USER_IDS==null)return {enabled,primaryId,additionalIds:[],additionalActivation:null};
 const raw=String(env.PAYPAL_DEMO_USER_IDS).split(",");
 const ids=raw.map(positiveId);
 if(raw.length>25||ids.includes(null)||!primaryId||!ids.includes(primaryId))throw Error("Invalid PAYPAL_DEMO_USER_IDS: include the legacy account and only positive integer IDs");
 const additionalIds=[...new Set(ids)].filter(id=>id!==primaryId);
 const additionalActivation=additionalIds.length?explicitUtc(env.PAYPAL_DEMO_ADDITIONAL_ACTIVATE_AT_UTC):null;
 if(additionalIds.length&&!additionalActivation)throw Error("PAYPAL_DEMO_ADDITIONAL_ACTIVATE_AT_UTC must be an explicit UTC timestamp");
 return {enabled,primaryId,additionalIds,additionalActivation};
}
function isDemoReservation(reservation,policy) {
 if(!policy.enabled||String(reservation?.booking_source||"").trim().toLowerCase()!=="online")return false;
 const id=positiveId(reservation?.user_id);
 if(id===null)return false;
 if(id===policy.primaryId)return true;
 const accepted=reservationUtc(reservation.booking_terms_accepted_at);
 return policy.additionalIds.includes(id)&&!!accepted&&!!policy.additionalActivation&&accepted>=policy.additionalActivation;
}
module.exports={readDemoAccountPolicy,isDemoReservation,positiveId};
