"use strict";
// Optional one-shot entry point for an approved always-available scheduler.
// Uses the same ledger, claims, and explicit enablement as the web worker.
require("dotenv").config();
const db=require("../config/db");
const {runBookingEmailCycle}=require("../services/reservationEmailService");
(async()=>{
 try{const result=await runBookingEmailCycle();console.log("Booking email cycle:",JSON.stringify(result));}
 catch(error){console.error("Booking email cycle failed:",error.code||error.name);process.exitCode=1;}
 finally{await db.promise().end();}
})();
