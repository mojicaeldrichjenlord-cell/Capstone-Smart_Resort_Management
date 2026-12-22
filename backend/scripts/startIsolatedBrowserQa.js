"use strict";
// Initial browser QA only: no provider calls, no production env, loopback listeners.
const path=require("node:path"),fs=require("node:fs"),crypto=require("node:crypto");
const {safeConfig}=require("./finalRevisionLocalQa");
const OS_ENV=new Set(["PATH","SYSTEMROOT","WINDIR","COMSPEC","TEMP","TMP","TMPDIR","USERPROFILE","HOME","APPDATA","LOCALAPPDATA","PATHEXT","SYSTEMDRIVE","PROGRAMFILES","PROGRAMFILES(X86)","PROGRAMDATA","NUMBER_OF_PROCESSORS","PROCESSOR_ARCHITECTURE","OS"]);
function offlineEnvironment(env){
 const config=safeConfig(env);
 if(config.host!=="127.0.0.1"||!config.ssl?.ca||!config.password)throw Error("Use the dedicated loopback MySQL instance with its local CA and nonempty password.");
 // This intentionally excludes the ordinary .env and every inherited provider key.
 const clean={};for(const [key,val] of Object.entries(env))if(OS_ENV.has(key.toUpperCase()))clean[key]=val;
 return {config,env:{...clean,NODE_ENV:"development",TZ:"Asia/Manila",PORT:"5000",DB_HOST:config.host,DB_PORT:String(config.port),DB_NAME:config.database,DB_USER:config.user,DB_PASSWORD:config.password,DB_SSL:"true",BOOKING_EMAIL_ENABLED:"false",PAYMENT_HOLD_WORKER_ENABLED:"false",PAYPAL_DEMO_MODE:"false",PAYPAL_BASE_URL:"https://api-m.sandbox.paypal.com",FRONTDESK_TOKEN_SECRET:crypto.randomBytes(48).toString("hex"),DISCOUNT_ID_HMAC_SECRET:crypto.createHmac("sha256",config.password).update("arvic-offline-qa-only:"+config.database).digest("hex"),GEMINI_API_KEY:"QA_OFFLINE_PLACEHOLDER"}};
}
function denyProvider(){const error=Error("External provider calls are disabled during initial local browser QA.");error.code="QA_OFFLINE_PROVIDER";throw error;}
async function start(){
 const {config,env}=offlineEnvironment(process.env),root=path.resolve(__dirname,"../..");
 for(const key of Object.keys(process.env))delete process.env[key];Object.assign(process.env,env);
 const dotenv=require("dotenv");dotenv.config=dotenv.configDotenv=()=>({parsed:{}});
 const http=require("node:http"),https=require("node:https");
 // All outgoing HTTP/API calls are blocked at the Node transport boundary.
 // This does not prevent inbound local browser requests or local MySQL.
 http.request=http.get=https.request=https.get=denyProvider;
 globalThis.fetch=async()=>denyProvider();
 const mysql=require("mysql2");const original=mysql.createPool.bind(mysql);
 // Check the actual selected database before loading the application.
 const probe=original({...config,connectionLimit:1});
 try{const [rows]=await probe.promise().query("SELECT DATABASE() AS name, @@port AS port, @@event_scheduler AS events");if(rows[0]?.name!==config.database||Number(rows[0]?.port)!==config.port||String(rows[0]?.events).toUpperCase()!=="DISABLED")throw Error("Unexpected local DB or event scheduler is not DISABLED.");}finally{await probe.promise().end();}
 mysql.createPool=(options)=>{if(!options||options.host!==config.host||Number(options.port)!==config.port||options.database!==config.database||options.user!==config.user)throw Error("Refused non-QA database pool.");return original({...options,ssl:config.ssl});};
 const express=require("express"),listen=express.application.listen;
 express.application.listen=function(port,...args){if(Number(port)!==5000)throw Error("Unexpected backend port in local QA.");return listen.call(this,5000,"127.0.0.1",...args);};
 const frontend=path.join(root,"frontend");if(!fs.existsSync(path.join(frontend,"customerHTML","landing.html")))throw Error("Frontend checkout is incomplete.");
 process.chdir(path.join(root,"backend"));
 require("../server");
 const ui=express();ui.get("/",(_req,res)=>res.redirect("/customerHTML/landing.html"));ui.use(express.static(frontend));
 listen.call(ui,5500,"127.0.0.1",()=>{console.log("LOCAL QA FRONTEND: http://127.0.0.1:5500/");console.log("QA safety: production .env ignored; live HTTP providers and background workers disabled. Do not enter real ID images.");});
}
if(require.main===module)start().catch(err=>{console.error("LOCAL BROWSER QA BLOCKED:",String(err.code||err.message).replace(/mysql:\/\/[^\s]+/gi,"[redacted]"));process.exit(1);});
module.exports={offlineEnvironment,denyProvider};
