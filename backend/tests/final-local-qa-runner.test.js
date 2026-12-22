"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const {safeConfig,safeStatements,checkedMigration,migrationState,MIGRATIONS}=require("../scripts/finalRevisionLocalQa");
const env={QA_DB_NAME:"arvic_restore_test_20261020",QA_DB_USER:"root"};
test("QA runner refuses non-loopback and unsafe names before loading mysql2",()=>{
 for(const host of ["prod.example.com","192.168.0.1","localhost.example.com","127.0.0.2"])assert.throws(()=>safeConfig({...env,QA_DB_HOST:host}),/loopback/);
 for(const name of ["arvic","production","smart_resort","arvic_qa","arvic_qa_x;DROP DATABASE x"])assert.throws(()=>safeConfig({...env,QA_DB_NAME:name}),/dedicated/);
 assert.throws(()=>safeConfig({QA_DB_NAME:env.QA_DB_NAME}),/QA_DB_USER/);
 assert.throws(()=>safeConfig({...env,QA_DB_PORT:"abc"}),/port/i);
 assert.equal(safeConfig(env).host,"127.0.0.1");
});
test("QA runner requires explicit matching backup confirmation for write/rollback mode",()=>{
 assert.throws(()=>safeConfig(env,true),/QA_DB_CONFIRM/);
 assert.throws(()=>safeConfig({...env,QA_DB_CONFIRM:"wrong"},true),/QA_DB_CONFIRM/);
 assert.equal(safeConfig({...env,QA_DB_CONFIRM:env.QA_DB_NAME},true).database,env.QA_DB_NAME);
 assert.equal(safeConfig(env).multipleStatements,false);
});
test("QA actual seven migration files match pinned checksums and supported statements",()=>{
 assert.equal(MIGRATIONS.length,7);
 assert.deepEqual(MIGRATIONS.map(m=>checkedMigration(m).length),[1,1,2,1,2,1,1]);
 assert.throws(()=>safeStatements("DROP TABLE reservations"),/Unexpected/);
 assert.throws(()=>safeStatements("USE production; ALTER TABLE reservations ADD COLUMN x INT"),/Unexpected/);
 assert.throws(()=>safeStatements("DELETE FROM reservations"),/Unexpected/);
});
const empty=()=>({cols:new Map(),tbl:new Map(),indexes:new Map(),settings:new Map()});
test("QA migration metadata distinguishes all absent, all present, partial and conflicting keys",()=>{
 const s=empty(),m=MIGRATIONS[1],policy=MIGRATIONS[3];
 assert.equal(migrationState(s,m),"PENDING");
 s.cols.set("reservations.online_payment_type",{});assert.equal(migrationState(s,m),"PARTIAL");
 for(const [t,c] of m.columns)s.cols.set(t+"."+c,{});
 assert.equal(migrationState(s,m),"APPLIED");
 s.settings.set("public_entrance_discount_pct",10);assert.equal(migrationState(s,policy),"CONFLICT");
 s.settings.set("public_entrance_discount_pct",20);assert.equal(migrationState(s,policy),"PENDING");
 for(const [k,v] of policy.settings)s.settings.set(k,v);
 assert.equal(migrationState(s,policy),"APPLIED");
});

test("QA runner supports a trusted local CA without allowing untrusted key retrieval",()=>{
 const fs=require("node:fs"),os=require("node:os"),path=require("node:path"),tls=require("node:tls");
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),"arvic-qa-ca-")),ca=path.join(dir,"ca.pem");
 try{
  fs.writeFileSync(ca,tls.rootCertificates[0]);
  const config=safeConfig({...env,QA_DB_TLS_CA:ca});
  assert.equal(config.ssl.rejectUnauthorized,true);
  assert.equal(config.ssl.verifyIdentity,false);
  assert.equal(config.ssl.ca.toString(),tls.rootCertificates[0]);
  assert.equal(config.allowPublicKeyRetrieval,undefined);
  assert.throws(()=>safeConfig({...env,QA_DB_HOST:"example.com",QA_DB_TLS_CA:ca}),/loopback/);
  fs.writeFileSync(ca,"not a certificate");
  assert.throws(()=>safeConfig({...env,QA_DB_TLS_CA:ca}));
  assert.equal(safeConfig(env).ssl,undefined);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
