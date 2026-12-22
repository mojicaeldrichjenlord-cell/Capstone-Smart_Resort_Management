"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),os=require("node:os"),path=require("node:path"),tls=require("node:tls");
const {offlineEnvironment,denyProvider}=require("../scripts/startIsolatedBrowserQa");
test("local browser launcher refuses cloud DBs, absent CA/password and strips production provider settings",()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),"arvic-browser-ca-")),ca=path.join(dir,"ca.pem");
 try{
  fs.writeFileSync(ca,tls.rootCertificates[0]);
  const env={QA_DB_HOST:"127.0.0.1",QA_DB_NAME:"arvic_qa_20261222",QA_DB_PORT:"3308",QA_DB_USER:"root",QA_DB_PASSWORD:"local-only",QA_DB_TLS_CA:ca,DB_HOST:"production",BREVO_API_KEY:"live",PAYPAL_CLIENT_ID:"live",PAYPAL_SECRET:"live",AZURE_SPEECH_KEY:"live",GEMINI_API_KEY:"live",FRONTDESK_TOKEN_SECRET:"live",BOOKING_EMAIL_ENABLED:"true",PAYMENT_HOLD_WORKER_ENABLED:"true",PATH:"test"};
  const out=offlineEnvironment(env);
  assert.equal(out.env.DB_HOST,"127.0.0.1");assert.equal(out.env.DB_PORT,"3308");assert.equal(out.env.DB_NAME,"arvic_qa_20261222");
  for(const key of ["BREVO_API_KEY","PAYPAL_CLIENT_ID","PAYPAL_SECRET","AZURE_SPEECH_KEY"])assert.equal(out.env[key],undefined);
  assert.equal(out.env.GEMINI_API_KEY,"QA_OFFLINE_PLACEHOLDER");assert.notEqual(out.env.FRONTDESK_TOKEN_SECRET,"live");assert.equal(out.env.BOOKING_EMAIL_ENABLED,"false");assert.equal(out.env.PAYMENT_HOLD_WORKER_ENABLED,"false");assert.equal(out.config.ssl.rejectUnauthorized,true);
  assert.throws(()=>offlineEnvironment({...env,QA_DB_HOST:"prod.example.com"}),/loopback/);
  assert.throws(()=>offlineEnvironment({...env,QA_DB_NAME:"defaultdb"}),/dedicated/);
  assert.throws(()=>offlineEnvironment({...env,QA_DB_TLS_CA:""}),/local CA/);
  assert.throws(()=>offlineEnvironment({...env,QA_DB_PASSWORD:""}),/nonempty password/);
  assert.throws(denyProvider,e=>e.code==="QA_OFFLINE_PROVIDER");
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
