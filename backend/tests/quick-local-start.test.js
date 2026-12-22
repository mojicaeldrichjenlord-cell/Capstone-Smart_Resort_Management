"use strict";
const {test}=require("node:test"), assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path");
const {startupMode,qaEnvironment,DATA_DIR}=require("../scripts/start");
const {verifyDatabaseRow}=require("../scripts/startIsolatedBrowserQa");
test("Windows npm start always chooses isolated QA even with inherited production flags",()=>{
 assert.equal(startupMode("win32",{RENDER:"true",NODE_ENV:"production"}),"qa");
 assert.equal(startupMode("win32",{}),"qa");
 assert.equal(startupMode("linux",{RENDER:"true",NODE_ENV:"production"}),"production");
 assert.throws(()=>startupMode("linux",{NODE_ENV:"production"}),/explicit deployment/);
 assert.throws(()=>startupMode("linux",{RENDER:"true"}),/explicit deployment/);
});
test("quick QA pins exact existing schema, port, local account and TLS CA",()=>{
 const env=qaEnvironment({QA_DB_HOST:"production",QA_DB_PORT:"3306",QA_DB_NAME:"defaultdb",QA_DB_USER:"avnadmin",QA_DB_PASSWORD:"live",QA_DB_TLS_CA:"live-ca"},"local-only");
 assert.equal(env.QA_DB_HOST,"127.0.0.1");
 assert.equal(env.QA_DB_PORT,"3308");
 assert.equal(env.QA_DB_NAME,"arvic_qa_20261222");
 assert.equal(env.QA_DB_USER,"root");
 assert.equal(env.QA_DB_PASSWORD,"local-only");
 assert.equal(env.QA_DB_TLS_CA,path.win32.join(DATA_DIR,"ca.pem"));
 assert.throws(()=>qaEnvironment({DB_PASSWORD:"live"},""),/missing/);
});
test("QA verifies actual MySQL directory, schema, port, bind address and disabled scheduler",()=>{
 const config={database:"arvic_qa_20261222",port:3308};
 const row={name:config.database,port:3308,events:"DISABLED",bind_address:"127.0.0.1",data_dir:"C:\\ArvicResort-QA\\mysql-data-20261222\\"};
 assert.doesNotThrow(()=>verifyDatabaseRow(row,config,DATA_DIR));
 assert.doesNotThrow(()=>verifyDatabaseRow({...row,data_dir:"c:/arvicresort-qa/mysql-data-20261222/"},config,DATA_DIR));
 for(const bad of [{name:"defaultdb"},{port:3306},{events:"ON"},{events:"OFF"},{bind_address:"0.0.0.0"},{data_dir:"C:\\mysql\\data\\"}])assert.throws(()=>verifyDatabaseRow({...row,...bad},config,DATA_DIR));
});
test("npm scripts keep explicit production path and reuse protected launcher for Windows backend only",()=>{
 const pkg=require("../package.json");
 assert.equal(pkg.scripts.start,"node scripts/start.js");
 assert.equal(pkg.scripts["start:production"],"node server.js");
 assert.match(pkg.scripts["setup:local"],/setup-local-qa\.ps1/);
 const src=fs.readFileSync(path.join(__dirname,"../scripts/start.js"),"utf8");
 assert.match(src,/serveFrontend:false/);
 assert.match(src,/Import-Clixml/);
 assert.match(src,/result\.stdout/);
 assert.doesNotMatch(src,/console\.log\(result\.stdout/);
});
test("setup registers a distinct limited Windows service, verifies credentials and preserves preferences",()=>{
 const ps=fs.readFileSync(path.join(__dirname,"../../scripts/setup-local-qa.ps1"),"utf8");
 assert.match(ps,/\$ServiceName = "ArvicResortQA"/);
 assert.match(ps,/port=3308[\s\S]*bind-address=127\.0\.0\.1[\s\S]*event-scheduler=DISABLED/);
 assert.match(ps,/--install \$ServiceName "--defaults-file=\$Config" --local-service/);
 assert.match(ps,/-StartupType Automatic/);
 assert.match(ps,/Get-NetTCPConnection -LocalPort 3308 -State Listen/);
 assert.match(ps,/Get-CimInstance Win32_Process/);
 assert.match(ps,/Read-Host "Enter LOCAL MySQL root password \(port 3308\) once" -AsSecureString/);
 assert.ok(ps.indexOf("& node $Runner --check-only")<ps.indexOf("Export-Clixml"));
 assert.match(ps,/if \(!\(Test-Path -LiteralPath \$Settings\)\)/);
 assert.doesNotMatch(ps,/--initialize|--skip-grant-tables|DROP DATABASE|Stop-Service|Remove-Item/i);
});
