"use strict";
// Offline fixture only: no DB import, credentials, HTTP, delivery or reservation changes.
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const {buildReservationEmail}=require("../utils/reservationEmailTemplate");
const folder=fs.mkdtempSync(path.join(os.tmpdir(),"arvic-email-preview-"));
const row={id:1,reservation_code:"QA-PREVIEW",first_name:"Sample",last_name:"Guest",guest_count:6,accommodation_total:3000,capture_amount:1500,remaining_balance:1500};
const items=[{accommodation_name:"Sample Accommodation A",check_in_date:"2030-06-15",check_in_time:"07:00:00",check_out_date:"2030-06-16",check_out_time:"05:00:00"}];
for(const kind of ["confirmation","checkin_reminder","cancellation"]){
 const email=buildReservationEmail(kind,row,items,{isTest:true,siteUrl:"http://127.0.0.1:5500/frontend"});
 const file=path.join(folder,kind+".html");
 fs.writeFileSync(file,"<!doctype html><html lang='en'><meta charset='utf-8'><title>"+email.subject+"</title><body>"+email.htmlContent+"</body></html>");
 console.log(kind+": "+file);
}
console.log("Preview only. No emails sent. Receipt link is a sample; do not use it for a real booking.");
