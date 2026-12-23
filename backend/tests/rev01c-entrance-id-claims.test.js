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
 for(const [f,b,code] of [[front,"","ID_PHOTO_UNREADABLE"],[front.replace("SENIOR CITIZEN ID","OTHER DOCUMENT"),back,"ID_UNSUPPORTED_TYPE"],[front.replace("1950-01-02","unknown"),back,"ID_DETAILS_MISSING"],[front,back.replace("12345","99999"),"ID_SIDES_MISMATCH"],[front,back+"\nName: OTHER PERSON","ID_SIDES_MISMATCH"]])
  assert.throws(()=>o.extractIdentity(f,b),err=>err.idRecognitionCode===code);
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

function fakePng(marker){
 const png=Buffer.alloc(30);
 Buffer.from([137,80,78,71,13,10,26,10]).copy(png);png.write("IHDR",12);png.writeUInt32BE(800,16);png.writeUInt32BE(500,20);png[29]=marker;
 return png;
}
function tsv(text,confidence=91){
 const head="level\tpage_num\tblock_num\tpar_num\tline_num\tword_num\tleft\ttop\twidth\theight\tconf\ttext";
 return [head,...text.split("\n").flatMap((line,i)=>line.split(/\s+/).filter(Boolean).map((word,j)=>[5,1,1,1,i+1,j+1,10,10,20,20,confidence,word].join("\t")))].join("\n");
}
test("REV01I TSV OCR reconstructs field lines and measures readable word confidence without returning PII",async()=>{
 const f=o.parseOcrTsv(tsv(front)),b=o.parseOcrTsv(tsv(back));
 assert.equal(f.text,front);assert.equal(f.confidence,91);assert.equal(f.reliableFraction,1);
 let calls=0;
 const result=await o.recognizeIdPair(fakePng(1),fakePng(2),undefined,async()=>++calls===1?f:b);
 assert.equal(result.kind,"senior");assert.equal(calls,2);
 assert.doesNotMatch(JSON.stringify(result),/TEST PERSON|TEST-12345|1950-01-02|confidence/);
});
test("REV01I low confidence/empty OCR output identifies affected unreadable side, not a wrong ID",async()=>{
 const good=o.parseOcrTsv(tsv(front)),low=o.parseOcrTsv(tsv(front,25)),empty=o.parseOcrTsv(tsv(""));
 let calls=0;
 await assert.rejects(o.recognizeIdPair(fakePng(1),fakePng(2),undefined,async()=>{calls++;return low;}),e=>e.status===400&&e.idRecognitionCode==="ID_PHOTO_UNREADABLE"&&e.photoSide==="front"&&/blurry or unreadable/.test(e.message));
 assert.equal(calls,1);
 calls=0;
 await assert.rejects(o.recognizeIdPair(fakePng(1),fakePng(2),undefined,async()=>++calls===1?good:empty),e=>e.idRecognitionCode==="ID_PHOTO_UNREADABLE"&&e.photoSide==="back");
 assert.equal(calls,2);
});
test("REV01I readable non-ID on either side gets a different actionable diagnostic",async()=>{
 const wrong=o.parseOcrTsv(tsv("SYNTHETIC SOFTWARE REPORT\nComputer maintenance update\nRestart the application"));
 const good=o.parseOcrTsv(tsv(front));
 let calls=0;
 await assert.rejects(o.recognizeIdPair(fakePng(1),fakePng(2),undefined,async()=>{calls++;return wrong;}),e=>e.idRecognitionCode==="ID_UNSUPPORTED_TYPE"&&e.photoSide==="front"&&/supported Senior Citizen or PWD ID/.test(e.message));
 assert.equal(calls,1);
 calls=0;
 await assert.rejects(o.recognizeIdPair(fakePng(1),fakePng(2),undefined,async()=>++calls===1?good:wrong),e=>e.idRecognitionCode==="ID_BACK_NOT_RECOGNIZED"&&e.photoSide==="back");
 assert.doesNotThrow(()=>o.extractIdentity(front,"If found, return this card to the issuing office.")); // Legitimate back with card terms, no matching fields printed.
});
test("REV01I unavailable OCR binary and invalid TSV remain service failures, never falsely blamed on guest photo",async()=>{
 const prev=process.env.ID_OCR_BINARY;
 process.env.ID_OCR_BINARY="arvic-nonexistent-ocr-binary-for-test";
 try{
   await assert.rejects(o.recognizeIdPair(fakePng(1),fakePng(2)),e=>e.status===503&&e.idRecognitionCode==="ID_OCR_UNAVAILABLE"&&!e.photoSide);
 }finally{if(prev===undefined)delete process.env.ID_OCR_BINARY;else process.env.ID_OCR_BINARY=prev;}
 assert.throws(()=>o.parseOcrTsv("not TSV"),e=>e.status===503&&e.idRecognitionCode==="ID_OCR_UNAVAILABLE");
});
test("REV01I diagnostic metadata exposes only whitelisted reason and photo side",()=>{
 assert.deepEqual(o.publicIdDiagnostic({idRecognitionCode:"ID_PHOTO_UNREADABLE",photoSide:"back",rawText:front}),{error_code:"ID_PHOTO_UNREADABLE",photo_side:"back"});
 assert.deepEqual(o.publicIdDiagnostic({idRecognitionCode:"TEST SECRET",photoSide:front}),{});
 assert.deepEqual(o.publicIdDiagnostic({idRecognitionCode:"ID_OCR_UNAVAILABLE",photoSide:null}),{error_code:"ID_OCR_UNAVAILABLE"});
});
