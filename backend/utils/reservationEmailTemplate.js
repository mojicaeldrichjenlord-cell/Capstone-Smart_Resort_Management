"use strict";
const SITE="https://arvicseasideresort.com";
const LOGO=SITE+"/images/arvic-logo.png";
const RESORT="Arvic Seaside Beach Resort and Hotel";
const ADDRESS="17 Mahogany Street, Brgy. Bagong Karsada, Naic, Cavite";
const CONTACT="0956-912-5625 / 0967-817-0662";
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const {buildReceiptDetails,ONSITE,POLICY}=require("./reservationReceiptDetails");
function receiptFilename(row,isTest=false){
 const code=String(row.reservation_code||"").trim().replace(/[^A-Za-z0-9_-]/g,"_").slice(0,100)||String(row.id);
 return (isTest?"TEST_":"")+"Arvic_Reservation_Receipt_"+code+".pdf";
}
const table='role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';
const font="font-family:Arial,Helvetica,sans-serif;";
const p=(copy)=>`<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#273c4b;">${copy}</p>`;
const heading=(copy)=>`<h2 style="margin:0 0 12px;font-size:17px;line-height:1.35;color:#16364a;">${copy}</h2>`;
const section=(body)=>`<tr><td class="pad" bgcolor="#ffffff" style="background-color:#ffffff;padding:22px 28px 0 28px;">${body}</td></tr>`;
function notice(label,body,{warning=false}={}){
 const fill=warning?"#fff4e8":"#eff7f8",border=warning?"#e9c39b":"#c9e2e5",ink=warning?"#854313":"#164f5c";
 return `<table ${table} bgcolor="${fill}" style="background-color:${fill};border:1px solid ${border};border-radius:8px;"><tr><td style="padding:15px 16px;${font}color:${ink};font-size:14px;line-height:1.55;"><strong style="display:block;margin-bottom:5px;">${label}</strong>${body}</td></tr></table>`;
}
function reference(code,detail){
 return `<table ${table} bgcolor="#eff7f8" style="background-color:#eff7f8;border:1px solid #c9e2e5;border-radius:8px;"><tr><td style="padding:16px 18px;${font}color:#164f5c;"><div style="font-size:12px;letter-spacing:0.8px;text-transform:uppercase;font-weight:bold;margin-bottom:5px;">Reservation reference</div><div style="font-size:23px;line-height:1.3;font-weight:bold;overflow-wrap:anywhere;word-break:break-word;color:#16364a;">${esc(code)}</div><div style="margin-top:8px;font-size:14px;line-height:1.5;">${detail}</div></td></tr></table>`;
}
function shell({subject,preheader,label,title,heroColor="#173d53",testNotice,body,site}){
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(subject)}</title><style>
 body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
 table,td{mso-table-lspace:0pt;mso-table-rspace:0pt}
 img{-ms-interpolation-mode:bicubic;border:0}
 @media only screen and (max-width:620px){.outer{padding:8px!important}.pad{padding-left:18px!important;padding-right:18px!important}.hero-title{font-size:25px!important}.email-card{width:100%!important}}
 </style></head><body bgcolor="#edf3f5" style="margin:0;padding:0;background-color:#edf3f5;${font}color:#273c4b;">
 <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;">${esc(preheader)}</div>
 <table ${table} bgcolor="#edf3f5" style="background-color:#edf3f5;"><tr><td class="outer" align="center" style="padding:24px 12px;">
 <!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
 <table class="email-card" ${table} align="center" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #dce7ec;border-radius:12px;">
 <tr><td align="center" bgcolor="#ffffff" style="padding:20px 24px 16px;background-color:#ffffff;"><img src="${LOGO}" alt="Arvic Seaside Beach Resort and Hotel" width="160" style="display:block;width:160px;max-width:100%;height:auto;margin:0 auto 8px;"><div style="${font}color:#426173;font-size:12px;line-height:1.5;">Naic, Cavite, Philippines</div></td></tr>
 ${testNotice?`<tr><td align="center" bgcolor="#fff4e8" style="padding:10px 18px;background-color:#fff4e8;color:#854313;font-weight:bold;font-size:13px;line-height:1.5;">${esc(testNotice)}</td></tr>`:""}
 <tr><td class="pad" bgcolor="${heroColor}" style="padding:24px 28px;background-color:${heroColor};color:#ffffff;"><div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;font-weight:bold;color:#d7edf4;margin:0 0 8px;">${label}</div><h1 class="hero-title" style="margin:0;color:#ffffff;font-size:30px;line-height:1.2;">${title}</h1></td></tr>
 ${body}
 <tr><td class="pad" bgcolor="#ffffff" style="padding:22px 28px 26px;background-color:#ffffff;border-bottom:1px solid #dce7ec;"><p style="margin:0;text-align:center;font-size:13px;line-height:1.6;color:#496171;">Need assistance? Call ${CONTACT}.</p></td></tr>
 <tr><td class="pad" align="center" bgcolor="#f4f7f8" style="background-color:#f4f7f8;padding:20px 28px;color:#496171;font-size:12px;line-height:1.6;"><strong style="color:#16364a;">${RESORT}</strong><br>${ADDRESS}<br><span>${esc(site)}</span><br><span style="display:block;margin-top:10px;">This is an automated reservation notification.</span></td></tr>
 </table><!--[if mso]></td></tr></table><![endif]-->
 </td></tr></table></body></html>`;
}
// Share one allowlisted destination between email and the thermal PDF.
// Real emails ignore external site overrides; local QA can only use loopback.
function bookingEmailLinks({siteUrl=SITE,isTest=false}={}){
 const site=isTest?String(siteUrl):SITE;
 if(isTest&&!/^http:\/\/(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?(?:\/[A-Za-z0-9_-]+)*$/.test(site))throw Error("INVALID_TEST_SITE");
 return {site,myBookings:site+"/customerHTML/my-bookings.html"};
}
const bookingLinkInstruction="Tap the link below to check your reservation in My Bookings.";
const copyInstruction="If the link is not clickable, copy and paste the address into your browser.";
function bookingLinkNotice(url){
 // Keep the full address as visible text, not an HTML anchor, to avoid
 // provider-side URL rewriting. Email clients may make the address clickable.
 return notice("My Bookings",`<p style="margin:5px 0 9px;">${esc(bookingLinkInstruction)}</p><p style="margin:0;color:#0e6e73;font-size:15px;font-weight:bold;text-decoration:underline;line-height:1.5;overflow-wrap:anywhere;word-break:break-all;"><span>${esc(url)}</span></p><p style="margin:9px 0 0;font-size:12px;line-height:1.5;">${esc(copyInstruction)}</p>`);
}
function buildReservationEmail(kind,row,items,{siteUrl=SITE,isTest=false,demoUserId=null,demoUserIds=[]}={}){
 if(!Number.isSafeInteger(Number(row?.id))||Number(row.id)<=0)throw Error("INVALID_RECEIPT_DETAILS");
 const {site,myBookings}=bookingEmailLinks({siteUrl,isTest});
 const testNotice=isTest?"TEST BOOKING — For local QA only. Not a live reservation.":"";
 const code=String(row.reservation_code||"").trim();if(!code)throw Error("MISSING_REFERENCE");
 const safeSubject=code.replace(/[\r\n]/g," ").slice(0,100);
 const name=[row.first_name,row.middle_name,row.last_name].filter(Boolean).join(" ")||"Guest";
 if(kind==="cancellation"){
  const subject=(isTest?"[TEST] ":"")+"Reservation cancelled – "+safeSubject+" | Arvic Seaside";
  const refund="If you made a payment, cancellation does not automatically issue a refund. Eligibility is subject to the resort's cancellation and refund policy. Contact the resort via its official Facebook page or call "+CONTACT+" to request a manual review.";
  const body=section(p("Hello "+esc(name)+", your reservation has been cancelled and your stay is no longer scheduled.")+reference(code,"<strong>Status:</strong> Cancelled"))+
    section(notice("Refund information",esc(refund),{warning:true}))+
    section(bookingLinkNotice(myBookings)+`<p style="margin:14px 0 0;text-align:center;font-size:13px;line-height:1.6;color:#496171;">Log in to your own account to review the cancellation status. This email confirms cancellation only; it is not a refund receipt.</p>`);
  const htmlContent=shell({subject,preheader:"Your reservation has been cancelled. Review the details and refund information.",label:"Reservation update",title:"Reservation cancelled",heroColor:"#7d3940",testNotice,body,site});
  const textContent=[...(isTest?[testNotice]:[]),"Reservation cancelled",RESORT,"Hello "+name+", your reservation has been cancelled and your stay is no longer scheduled.","Reservation reference: "+code,"Status: Cancelled",refund,bookingLinkInstruction,"My Bookings (login required): "+myBookings,copyInstruction,"This email confirms cancellation only; it is not a refund receipt.","Website: "+site,"Contact: "+CONTACT,ADDRESS].join("\n");
  return {subject,htmlContent,textContent};
 }
 if(!["confirmation","checkin_reminder"].includes(kind))throw Error("INVALID_NOTIFICATION");
 const data=buildReceiptDetails(row,items,{demoUserId,demoUserIds});
 const {schedules}=data;
 const filename=receiptFilename(row,isTest);
 const isConfirmation=kind==="confirmation";
 const subject=(isTest?"[TEST] ":"")+(data.demo?"[TEST PAYMENT] ":"")+(isConfirmation?"Booking confirmed – ":"Check-in tomorrow – ")+safeSubject+" | Arvic Seaside";
 const rows=schedules.map((x,i)=>`<tr><td style="padding:12px 0;${i===schedules.length-1?"":"border-bottom:1px solid #dce7ec;"}font-size:14px;line-height:1.65;color:#273c4b;"><strong style="font-size:15px;color:#16364a;overflow-wrap:anywhere;">${esc(x.name)}</strong><br>${x.slot?"<strong>Time slot:</strong> "+esc(x.slot)+"<br>":""}<strong>Check-in:</strong> ${esc(x.arrival)}<br><strong>Check-out:</strong> ${esc(x.departure)}<br><strong>Booked price:</strong> ${esc(x.price)}<br><strong>Amenities / inclusions:</strong> ${esc(x.amenities)}${x.description?"<br><strong>Catalog details:</strong> "+esc(x.description):""}${x.snapshot?"":"<br><small>Catalog details at issue time; no booking-time snapshot.</small>"}</td></tr>`).join("");
 const paymentRow=(label,amount,emphasis=false)=>`<tr><td style="padding:11px 12px;border-bottom:1px solid #dce7ec;font-size:14px;line-height:1.4;color:#273c4b;${emphasis?"font-weight:bold;":""}">${label}</td><td align="right" style="padding:11px 12px;border-bottom:1px solid #dce7ec;font-size:14px;line-height:1.4;color:${emphasis?"#0e6e73":"#16364a"};font-weight:bold;">${amount}</td></tr>`;
 // Keep the actual provider capture and non-collected test credit explicit.
 // The compact email presentation does not alter the shared receipt model or PDF.
 const emailPaymentRows=data.demo?data.paymentRows.filter(r=>r.label!=="Simulated booking credit").map(r=>{
  if(r.label==="Original booking payment due")return {...r,label:data.full?"Initial full payment due":"50% accommodation downpayment due"};
  if(r.label==="Actual PayPal demo capture")return {...r,label:"Actual PayPal payment received (test)",strong:true};
  if(r.label==="Remaining accommodation balance (simulated)")return {...r,label:"Remaining accommodation balance (test calculation)"};
  return r;
 }):data.paymentRows;
 const testPaymentNote=data.demo?"Test transaction: only "+data.paid+" was collected. The "+data.expected+" booking credit is simulated, not collected; the displayed balance is a test calculation.":"";
 const onsite=data.demo?"For an ordinary reservation: "+data.onsite:data.onsite,policy=data.policy;
 const intro=data.demo?(isConfirmation?"your test reservation workflow is confirmed.":"your test reservation check-in is tomorrow."):isConfirmation?"your verified PayPal "+(data.full?"full payment for accommodation and initial entrance":"downpayment")+" has been received. Your reservation is confirmed.":"we look forward to welcoming you tomorrow. Please review your reservation details below.";
 const body=section(p("Hello "+esc(name)+", "+intro)+reference(code,"<strong>Guest count:</strong> "+esc(row.guest_count)))+
  section(heading("Your stay")+`<table ${table} style="border-top:1px solid #dce7ec;">${rows}</table>`)+
  section(heading("Payment summary")+p("Payment method: PayPal | "+esc(data.planLabel))+`<table ${table} style="border:1px solid #dce7ec;border-radius:8px;">${emailPaymentRows.map(r=>paymentRow(esc(r.label),esc((r.subtract?"- ":"")+r.amount),r.strong)).join("")}</table>`+(testPaymentNote?`<p style="margin:10px 0 14px;font-size:14px;line-height:1.55;color:#273c4b;"><strong>${esc(testPaymentNote)}</strong></p>`:"")+p("PayPal capture reference: "+esc(data.transaction)))+
  section(notice("On arrival at the resort",esc(onsite)))+
  section(heading("Your attached receipt")+p("Download <strong>"+esc(filename)+"</strong> from this email. Open the attached thermal-style PDF to view, save or print your copy.")+bookingLinkNotice(myBookings)+`<p style="margin:14px 0 0;text-align:center;font-size:13px;line-height:1.6;color:#496171;">Log in to your own account to review the latest reservation information.</p>`)+
  section(heading("Important information")+p(esc(policy))+`<p style="margin:0;color:#496171;font-size:13px;line-height:1.6;">This email reflects the payment information at the time it was sent; it is not a final onsite receipt.</p>`);
 const htmlContent=shell({subject,preheader:data.demo?"Test payment; see the actual capture and booking amounts.":isConfirmation?"Your PayPal payment was received and your reservation is confirmed.":"Your resort check-in is tomorrow. See your stay and payment details.",label:data.demo?(isConfirmation?"Test reservation confirmation":"Test check-in reminder"):(isConfirmation?"Reservation confirmation":"Check-in reminder"),title:isConfirmation?"Booking confirmed":"Your check-in is tomorrow",testNotice,body,site});
 const textContent=[...(isTest?[testNotice]:[]),...(data.demo?[testPaymentNote]:[]),isConfirmation?"Booking confirmed / Reservation receipt":"Your check-in is tomorrow",RESORT,"Hello "+name,"Reservation: "+code,"Guests: "+row.guest_count,
  ...schedules.map(x=>x.name+(x.slot?" — Time slot: "+x.slot:"")+" — Check-in: "+x.arrival+"; Check-out: "+x.departure+"; Booked price: "+x.price+"; Amenities / inclusions: "+x.amenities+(x.description?"; Catalog details: "+x.description:"")+(x.snapshot?"":"; Catalog details at issue time; no booking-time snapshot.")),
  "Payment method: PayPal",data.planLabel,...emailPaymentRows.map(r=>r.label+": "+(r.subtract?"- ":"")+r.amount),"PayPal capture reference: "+data.transaction,onsite,policy,
  "Receipt attachment: "+filename+" — Download the thermal-style PDF to view, save or print.",bookingLinkInstruction,"My Bookings (login required): "+myBookings,copyInstruction,"This email reflects the payment information at the time it was sent; it is not a final onsite receipt.","Website: "+site,"Contact: "+CONTACT,ADDRESS].join("\n");
 return {subject,htmlContent,textContent};
}
module.exports={bookingEmailLinks,buildReservationEmail,buildReceiptDetails,receiptFilename,RESORT,ADDRESS,CONTACT,ONSITE,POLICY};


