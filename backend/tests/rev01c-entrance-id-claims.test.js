"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
process.env.DISCOUNT_ID_HMAC_SECRET="local-synthetic-test-secret-not-production-20261222";
const c=require("../utils/entranceIdClaims");
const o=require("../services/entranceIdOcr");
const front="SYNTHETIC TEST DOCUMENT\nSENIOR CITIZEN ID\nName: TEST PERSON\nID No: TEST-12345\nDate of Birth: 1950-01-02";
const back="SYNTHETIC TEST BACK PAGE\nID No: TEST-12345\nFictional data only";
const one=()=>o.extractIdentity(front,back);
const samePwd=()=>c.fingerprintIdentity({kind:"pwd",fullName:"PERSON TEST",birthDate:"1950-01-02",idNumber:"TEST-56789"});
const other=()=>c.fingerprintIdentity({kind:"pwd",fullName:"SYNTHETIC OTHER",birthDate:"1990-02-03",idNumber:"TEST-56789"});
test("recognizes senior and PWD keywords on readable synthetic ID text",()=>{
 assert.equal(one().kind,"senior");
 assert.equal(o.extractIdentity(front.replace("SENIOR CITIZEN ID","PWD ID"),back).kind,"pwd");
 assert.equal(c.fingerprintIdentity({kind:"senior",fullName:"PERSON TEST",birthDate:"1950-01-02",idNumber:"TEST12345"}).personHash,one().personHash);
});
test("rejects absent back, missing keyword, unclear fields and mismatched numbers",()=>{
 for(const [f,b] of [[front,""],[front.replace("SENIOR CITIZEN ID","OTHER DOCUMENT"),back],[front.replace("1950-01-02","unknown"),back],[front,back.replace("12345","99999")],[front,back+"\nName: OTHER PERSON"]])
  assert.throws(()=>o.extractIdentity(f,b),/clear photos/);
});
test("recognition does not expose raw ID fields",()=>{
 assert.deepEqual(Object.keys(one()).sort(),["documentHash","kind","personHash"]);
 assert.doesNotMatch(JSON.stringify(one()),/TEST PERSON|TEST-12345|1950-01-02/);
});
test("same card and same person with PWD and senior IDs cannot stack",()=>{
 assert.throws(()=>c.assertDistinctClaims([one(),one()]),/already/);
 assert.throws(()=>c.assertDistinctClaims([samePwd()], [one()]),/already/);
 assert.doesNotThrow(()=>c.assertDistinctClaims([other()], [one()]));
});
test("signed claims expire, are bound to authenticated user and reject tampering",()=>{
 const {token,claim}=c.issueClaim(one(),7,1000);
 assert.equal(c.readClaim(token,7,1001).jti,claim.jti);
 assert.throws(()=>c.readClaim(token,8,1001),/another customer/);
 assert.throws(()=>c.readClaim(token,7,1900),/expired/);
 assert.throws(()=>c.readClaim(token.slice(0,-1)+(token.endsWith("0")?"1":"0"),7,1001),/Invalid/);
 assert.throws(()=>c.readClaimList([token,token],7,1001),/already/);
});
test("only full payments and chargeable guest count accept claims",()=>{
 const token=c.issueClaim(one(),7).token;
 assert.throws(()=>c.claimsForReservation({tokens:[token],userId:7,fullPayment:false,chargeableGuests:1}),/100%/);
 assert.throws(()=>c.claimsForReservation({tokens:[token],userId:7,fullPayment:true,chargeableGuests:0}),/chargeable/);
 assert.equal(c.claimsForReservation({tokens:[token],userId:7,fullPayment:true,chargeableGuests:1}).length,1);
 assert.deepEqual(c.claimsForReservation({tokens:[],userId:7,fullPayment:false,chargeableGuests:1}),[]);
});
test("claim rows and booking discount rows use hashed identifiers only",async()=>{
 const claim=c.issueClaim(one(),7).claim,queries=[];
 await c.saveOnlineClaims({query:async (...args)=>queries.push(args)},42,[claim],{deductionPerPax:60});
 assert.equal(queries.length,2);assert.equal(queries[0][1][1],42);
 assert.equal(queries[1][1][3],60);
 assert.doesNotMatch(JSON.stringify(queries),/TEST PERSON|TEST-12345|1950-01-02/);
 await assert.rejects(c.saveOnlineClaims({query:async()=>{throw Object.assign(new Error("private duplicate"),{code:"ER_DUP_ENTRY"});}},42,[claim],{deductionPerPax:60}),/already been used/);
});
test("Front Desk retains manual discount but locks online claims and rejects same person",()=>{
 const online=[one()],locked=c.onlineClaimCounts(online,2).effective;
 assert.throws(()=>c.validateStaffAdditionalClaims(online,locked,{senior:0,pwd:1,kid_free:0},[]),/locked/);
 assert.throws(()=>c.validateStaffAdditionalClaims(online,locked,{senior:1,pwd:1,kid_free:0},[]),/every additional/);
 assert.throws(()=>c.validateStaffAdditionalClaims(online,locked,{senior:1,pwd:1,kid_free:0},[{kind:"pwd",fullName:"PERSON TEST",birthDate:"1950-01-02",idNumber:"TEST-55555"}]),/already/);
 assert.doesNotThrow(()=>c.validateStaffAdditionalClaims(online,locked,{senior:1,pwd:1,kid_free:0},[{kind:"pwd",fullName:"SYNTHETIC OTHER",birthDate:"1990-02-03",idNumber:"TEST-55555"}]));
 assert.doesNotThrow(()=>c.validateStaffAdditionalClaims([],{}, {senior:1,pwd:0,kid_free:0},null));
 assert.deepEqual(c.onlineClaimCounts(online,0).effective,{senior:0,pwd:0,kid_free:0});
});
test("image validation rejects invalid data or duplicate photos",()=>{
 const png=Buffer.alloc(30);Buffer.from([137,80,78,71,13,10,26,10]).copy(png);png.write("IHDR",12);png.writeUInt32BE(800,16);png.writeUInt32BE(500,20);
 assert.equal(o.validateImage(png),"image/png");
 assert.throws(()=>o.validateImage(Buffer.from("not image")));
 assert.throws(()=>o.validatePair(png,png),/separate pictures/);
 const huge=Buffer.from(png);huge.writeUInt32BE(99999,16);assert.throws(()=>o.validateImage(huge));
});
test("source enforces signed customer authentication before memory upload",()=>{
 const fs=require("node:fs"),path=require("node:path");
 const route=fs.readFileSync(path.join(__dirname,"../routes/bookingRoutes.js"),"utf8");
 assert.match(route,/router\.post\("\/entrance-id\/recognize",\s*requireCustomerAuth,\s*limitEntranceIdScans,\s*uploadEntranceId,\s*recognizeEntranceId/);
 const migration=fs.readFileSync(path.join(__dirname,"../../database/migrations/2026-12-22_online_entrance_id_claims.sql"),"utf8");
 assert.match(migration,/UNIQUE KEY uq_online_claim_person/);
 assert.match(migration,/PRIMARY KEY \(claim_id\)/);
});
