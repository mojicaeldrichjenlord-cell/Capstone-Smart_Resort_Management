"use strict";
const crypto = require("node:crypto");
const CLAIM_TTL_SECONDS = 15 * 60;
const MAX_CLAIMS = 100;
const HASH = /^[a-f0-9]{64}$/;
const UUID = /^[a-f0-9-]{36}$/;
const RECOGNITION_ERROR = "We couldn't recognize the required ID details. Please upload clear photos of the front and back of your Senior Citizen or PWD ID, including the name, ID number and birth date.";

function claimError(message = RECOGNITION_ERROR, status = 400) {
  return Object.assign(new Error(message), { status });
}
function secret() {
  const key = String(process.env.DISCOUNT_ID_HMAC_SECRET || "");
  if (key.length < 32) throw claimError("Online ID recognition is temporarily unavailable. You may proceed without an online discount.", 503);
  return key;
}
function hash(scope, value, key = secret()) {
  return crypto.createHmac("sha256", key).update(scope + "\0" + value, "utf8").digest("hex");
}
function nameKey(value) {
  if (typeof value !== "string" || value.length > 160) throw claimError();
  const words = value.normalize("NFKD").replace(/\p{M}/gu, "").toUpperCase()
    .replace(/[^\p{L}\s]/gu, " ").trim().split(/\s+/).filter(Boolean);
  if (words.length < 2 || words.join("").length < 4) throw claimError();
  return words.sort().join(" ");
}
function idKey(value) {
  if (typeof value !== "string" || value.length > 80) throw claimError();
  const normalized = value.normalize("NFKC").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (normalized.length < 4 || normalized.length > 40 || (normalized.match(/\d/g)||[]).length < 3) throw claimError();
  return normalized;
}
function birthKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw claimError();
  const parsed = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10) !== value ||
      +value.slice(0,4) < 1900 || parsed.getTime() > Date.now()) throw claimError();
  return value;
}
function fingerprintIdentity({kind,fullName,birthDate,idNumber}, key = secret()) {
  if (!["senior","pwd","kid_free"].includes(kind)) throw claimError();
  const personHash = hash("person-v1", nameKey(fullName) + "|" + birthKey(birthDate), key);
  const documentHash = kind === "kid_free" ? null : hash("document-v1",kind + "|" + idKey(idNumber),key);
  return {kind,personHash,documentHash};
}
function issueClaim(identity, userId, now = Math.floor(Date.now()/1000), key = secret()) {
  if (!Number.isSafeInteger(userId) || userId <= 0 || !["senior","pwd"].includes(identity.kind) ||
      !HASH.test(identity.personHash) || !HASH.test(identity.documentHash)) throw claimError();
  const payload = {v:1,sub:userId,jti:crypto.randomUUID(),kind:identity.kind,personHash:identity.personHash,
    documentHash:identity.documentHash,iat:now,exp:now+CLAIM_TTL_SECONDS};
  const encoded = Buffer.from(JSON.stringify(payload),"utf8").toString("base64url");
  const signature = hash("online-entrance-claim-v1",encoded,key);
  return {token:encoded+"."+signature,claim:payload};
}
function readClaim(token,userId,now=Math.floor(Date.now()/1000),key=secret()) {
  if (typeof token !== "string" || token.length > 1500 || !/^[A-Za-z0-9_-]+\.[a-f0-9]{64}$/.test(token)) throw claimError("Invalid online discount claim. Please scan the ID again.");
  const [encoded,signature]=token.split(".");
  const expected=hash("online-entrance-claim-v1",encoded,key);
  if (!crypto.timingSafeEqual(Buffer.from(signature,"hex"),Buffer.from(expected,"hex"))) throw claimError("Invalid online discount claim. Please scan the ID again.");
  let claim;try{claim=JSON.parse(Buffer.from(encoded,"base64url").toString("utf8"));}catch{throw claimError();}
  if (claim.v!==1||claim.sub!==userId||!UUID.test(claim.jti)||!["senior","pwd"].includes(claim.kind)||
      !HASH.test(claim.personHash)||!HASH.test(claim.documentHash)||!Number.isInteger(claim.iat)||
      !Number.isInteger(claim.exp)||claim.iat>now+30||claim.exp<=now||claim.exp!==claim.iat+CLAIM_TTL_SECONDS)
    throw claimError("Online discount claim is expired or belongs to another customer. Scan the ID again.");
  return claim;
}
function assertDistinctClaims(claims, existing = []) {
  const people = new Set(existing.map(x=>x.personHash));
  const documents = new Set(existing.map(x=>x.documentHash).filter(Boolean));
  for (const claim of claims) {
    if (people.has(claim.personHash) || (claim.documentHash && documents.has(claim.documentHash)))
      throw claimError("This guest already has an entrance discount. Only one discount per person is allowed.",409);
    people.add(claim.personHash); if(claim.documentHash)documents.add(claim.documentHash);
  }
}
function readClaimList(tokens,userId,now=Math.floor(Date.now()/1000),key) {
  if (tokens == null) return [];
  if (!Array.isArray(tokens)||tokens.length>MAX_CLAIMS) throw claimError("Invalid number of online discount claims.");
  if (!tokens.length) return [];
  const configuredKey=key??secret();
  const claims=tokens.map(t=>readClaim(t,userId,now,configuredKey));
  assertDistinctClaims(claims);
  return claims;
}
function claimsForReservation({tokens,userId,fullPayment,chargeableGuests}) {
  if (tokens != null && (!Array.isArray(tokens)||(!fullPayment&&tokens.length)))
    throw claimError("Online ID discounts are available only with 100% online payment.");
  const claims=fullPayment?readClaimList(tokens,userId):[];
  if (claims.length>chargeableGuests) throw claimError("Eligible online discounts cannot exceed the number of chargeable entrance guests.");
  return claims;
}
async function saveOnlineClaims(connection,reservationId,claims,quote) {
  if (!claims.length) return;
  try {
    for (const c of claims) {
      await connection.query(
        "INSERT INTO reservation_online_discount_claims (claim_id,reservation_id,discount_type,person_hash,document_hash) VALUES (?,?,?,?,?)",
        [c.jti,reservationId,c.kind,c.personHash,c.documentHash]
      );
    }
    for (const kind of ["senior","pwd"]) {
      const count=claims.filter(c=>c.kind===kind).length;
      if (!count) continue;
      await connection.query(
        "INSERT INTO booking_discounts (booking_id,discount_type,qualified_pax,discount_amount,discount_note) VALUES (?,?,?,?,?)",
        [reservationId,kind,count,quote.deductionPerPax*count,"Online ID recognition (authenticity not verified)"]
      );
    }
  } catch(error) {
    if(error?.code==="ER_DUP_ENTRY")throw claimError("An online ID claim has already been used. Check My Bookings before creating another reservation.",409);
    // Never propagate database errors containing identity fingerprints.
    throw claimError("Unable to save the online discount safely. Please try again.",503);
  }
}
function onlineClaimCounts(claims,chargeableGuests=Infinity) {
  const original={senior:0,pwd:0,kid_free:0};
  const effective={senior:0,pwd:0,kid_free:0};
  for(const c of claims)original[c.kind]++;
  // Current capacity may fall after onsite guest adjustment. History remains
  // immutable; cap the effective allocation, which has the same per-person rate.
  let available=Math.max(0,chargeableGuests);
  for(const kind of ["senior","pwd"]){effective[kind]=Math.min(original[kind],available);available-=effective[kind];}
  return {original,effective};
}
function validateStaffAdditionalClaims(onlineClaims,effective,requested,additional) {
  if(!onlineClaims.length)return;
  const counts={senior:0,pwd:0,kid_free:0};
  for(const kind of Object.keys(counts)){
    if(!Number.isSafeInteger(requested[kind])||requested[kind]<effective[kind])
      throw claimError("Online ID discounts are locked. Only additional eligible guests may be adjusted.");
    counts[kind]=requested[kind]-effective[kind];
  }
  const total=Object.values(counts).reduce((a,b)=>a+b,0);
  if(!Array.isArray(additional)||additional.length!==total||total>MAX_CLAIMS)
    throw claimError("Enter identity details for every additional discounted guest to prevent repeat discounts.");
  const actual={senior:0,pwd:0,kid_free:0};
  const identified=additional.map(x=>{const f=fingerprintIdentity(x);actual[f.kind]++;return f;});
  for(const kind of Object.keys(counts))if(actual[kind]!==counts[kind])throw claimError("Additional guest details do not match the discount quantities.");
  assertDistinctClaims(identified,onlineClaims);
}
module.exports={CLAIM_TTL_SECONDS,MAX_CLAIMS,RECOGNITION_ERROR,claimError,secret,fingerprintIdentity,issueClaim,readClaim,readClaimList,assertDistinctClaims,claimsForReservation,saveOnlineClaims,onlineClaimCounts,validateStaffAdditionalClaims,birthKey};
