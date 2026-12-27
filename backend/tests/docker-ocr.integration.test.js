"use strict";

// Opt-in: this suite invokes the real, local Tesseract executable only.
// No server startup, database, actual IDs, provider credentials or HTTP calls.
const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const { recognizeIdPair } = require("../services/entranceIdOcr");
const claims = require("../utils/entranceIdClaims");
const key = "synthetic-ci-only-not-a-production-discount-secret";
const folder = process.env.ARVIC_OCR_TEST_FIXTURES;
assert.equal(process.env.ARVIC_ALLOW_LOCAL_OCR_TEST, "SYNTHETIC_LOCAL_OCR_ONLY");
assert.ok(folder, "Synthetic image fixture directory is required.");
const file = (name) => fs.readFileSync(path.join(folder, name + ".png"));
const pair = (id) => recognizeIdPair(file(id + "-front"), file(id + "-back"), key);
const safeResult = (result) => {
  assert.deepEqual(Object.keys(result).sort(), ["documentHash", "kind", "personHash"]);
  assert.match(result.personHash, /^[a-f0-9]{64}$/);
  assert.match(result.documentHash, /^[a-f0-9]{64}$/);
};
test("Real Tesseract: 3 Senior and 3 PWD front/back pairs yield six distinct signed discount claims", async () => {
  const recognized = [];
  for (let index = 1; index <= 6; index++) {
    const identity = await pair(index);
    safeResult(identity);
    const kind = index <= 3 ? "senior" : "pwd";
    assert.equal(identity.kind, kind);
    const expected = claims.fingerprintIdentity({
      kind, fullName: "SYNTHETIC " + ["ALPHA", "BRAVO", "CHARLIE", "DELTA", "ECHO", "FOXTROT"][index - 1],
      birthDate: (kind === "senior" ? "1950" : "1990") + "-01-02",
      idNumber: "QA-" + (71000 + index),
    }, key);
    assert.deepEqual(identity, expected, "Recognized fields must match the complete synthetic fixture.");
    recognized.push(identity);
  }
  claims.assertDistinctClaims(recognized);
  const tokens = recognized.map((identity) => claims.issueClaim(identity, 7, 1000, key).token);
  const decoded = claims.readClaimList(tokens, 7, 1001, key);
  assert.equal(decoded.length, 6);
  assert.equal(decoded.filter(c => c.kind === "senior").length, 3);
  assert.equal(decoded.filter(c => c.kind === "pwd").length, 3);
  assert.throws(() => claims.assertDistinctClaims([recognized[0], recognized[0]]), /already/);
});
test("Real Tesseract: readable non-ID front gets unsupported-type diagnostic", async () => {
  await assert.rejects(recognizeIdPair(file("non-id"), file("1-back"), key),
    e => e.idRecognitionCode === "ID_UNSUPPORTED_TYPE" && e.photoSide === "front");
});
test("Real Tesseract: readable non-ID back gets back-not-recognized diagnostic", async () => {
  await assert.rejects(recognizeIdPair(file("1-front"), file("non-id"), key),
    e => e.idRecognitionCode === "ID_BACK_NOT_RECOGNIZED" && e.photoSide === "back");
});
test("Real Tesseract: visibly blurred front gets unreadable-photo diagnostic", async () => {
  await assert.rejects(recognizeIdPair(file("blurred"), file("1-back"), key),
    e => e.idRecognitionCode === "ID_PHOTO_UNREADABLE" && e.photoSide === "front");
});
test("Real Tesseract: different person's back is rejected", async () => {
  await assert.rejects(recognizeIdPair(file("1-front"), file("2-back"), key),
    e => e.idRecognitionCode === "ID_SIDES_MISMATCH");
});
test("Real Tesseract: missing binary fails as service unavailable, not guest photo error", async () => {
  const previous = process.env.ID_OCR_BINARY;
  process.env.ID_OCR_BINARY = "/does-not-exist/arvic-ocr-test";
  try {
    await assert.rejects(pair(1), e => e.status === 503 && e.idRecognitionCode === "ID_OCR_UNAVAILABLE");
  } finally {
    if (previous === undefined) delete process.env.ID_OCR_BINARY;
    else process.env.ID_OCR_BINARY = previous;
  }
});
