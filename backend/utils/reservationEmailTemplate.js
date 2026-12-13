"use strict";
const SITE="https://arvicseasideresort.com";
const MY_BOOKINGS=SITE+"/customerHTML/my-bookings.html";
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function money(x){const n=Number(x);if(x==null||!Number.isFinite(n)||n<0)throw Error("INVALID_RECEIPT_AMOUNT");return "PHP "+n.toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});}
function schedule(date,time){
 const d=String(date||"").slice(0,10),t=String(time||"").slice(0,5);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!/^\d{2}:\d{2}$/.test(t))throw Error("INVALID_SCHEDULE");
 const [h,m]=t.split(":").map(Number);if(h>23||m>59)throw Error("INVALID_SCHEDULE");
 return d+" "+(h%12||12)+":"+String(m).padStart(2,"0")+(h<12?" AM":" PM")+" (PH time)";
}
function buildReservationEmail(kind,row,items){
 if(!["confirmation","checkin_reminder"].includes(kind)||!items.length)throw Error("INVALID_NOTIFICATION");
 const code=String(row.reservation_code||"").trim();if(!code)throw Error("MISSING_REFERENCE");
 const safeSubject=code.replace(/[\r\n]/g," ").slice(0,100);
 const name=[row.first_name,row.last_name].filter(Boolean).join(" ")||"Guest";
 const total=money(row.accommodation_total),paid=money(row.capture_amount),balance=money(row.remaining_balance);
 const schedules=items.map(x=>({name:String(x.accommodation_name||"Accommodation"),arrival:schedule(x.check_in_date,x.check_in_time),departure:schedule(x.check_out_date,x.check_out_time)}));
 const isConfirmation=kind==="confirmation";
 const subject=(isConfirmation?"Booking confirmed – ":"Check-in tomorrow – ")+safeSubject+" | Arvic Seaside";
 const receiptUrl=SITE+"/customerHTML/booking-receipt.html?id="+encodeURIComponent(String(row.id));
 const rows=schedules.map(x=>"<tr><td style='padding:8px;border-bottom:1px solid #dbe4e8'><strong>"+esc(x.name)+"</strong><br>Check-in: "+esc(x.arrival)+"<br>Check-out: "+esc(x.departure)+"</td></tr>").join("");
 const htmlContent="<div style='font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#172554;line-height:1.55;padding:22px;border:1px solid #dbe4e8;border-radius:12px'>"+
 "<h2 style='color:#0f766e;margin:0'>Arvic Seaside Beach Resort and Hotel</h2><p>17 Mahogany Street, Brgy. Bagong Karsada, Naic, Cavite</p>"+
 "<h3>"+(isConfirmation?"Booking confirmed / Reservation receipt":"Your check-in is tomorrow")+"</h3><p>Hello "+esc(name)+", "+(isConfirmation?"your verified PayPal downpayment has been received. Your reservation is confirmed.":"we look forward to welcoming you tomorrow. Please review your reservation details below.")+"</p>"+
 "<p><strong>Reservation reference:</strong> "+esc(code)+"<br><strong>Guest count:</strong> "+esc(row.guest_count)+"</p><table role='presentation' style='width:100%;border-collapse:collapse'>"+rows+"</table>"+
 "<p><strong>Accommodation total:</strong> "+total+"<br><strong>Verified PayPal downpayment:</strong> "+paid+"<br><strong>Remaining accommodation balance:</strong> "+balance+"</p>"+
 "<p>The remaining accommodation balance is payable in cash at Front Desk. Entrance fees are separate and settled onsite; applicable special entrance rates are finalized by Front Desk.</p>"+
 "<p>Present your reservation reference upon arrival. Cancellation is allowed within 24 hours of booking and before scheduled check-in begins, provided you have not checked in. After the window closes, the downpayment is non-refundable. Eligible refunds are processed manually. Guest no-shows are non-refundable.</p>"+
 "<p><a style='display:inline-block;background:#0f766e;color:white;padding:11px 15px;border-radius:7px;text-decoration:none' href='"+esc(receiptUrl)+"'>View / Print Receipt</a></p>"+
 "<p>Log in to your own account, then open <a href='"+MY_BOOKINGS+"'>My Bookings</a> to view the latest receipt and refund status. This email reflects the payment information at the time it was sent; it is not a final onsite receipt.</p>"+
 "<p>Website: <a href='"+SITE+"'>"+SITE+"</a><br>Contact: 0956-912-5625 / 0967-817-0662</p></div>";
 const textContent=[isConfirmation?"Booking confirmed / Reservation receipt":"Your check-in is tomorrow","Arvic Seaside Beach Resort and Hotel","Hello "+name,"Reservation: "+code,"Guests: "+row.guest_count,...schedules.map(x=>x.name+" — Check-in: "+x.arrival+"; Check-out: "+x.departure),"Accommodation total: "+total,"Verified PayPal downpayment: "+paid,"Remaining accommodation balance: "+balance,"Remaining accommodation balance is paid in cash at Front Desk. Entrance fees and special rates are finalized and settled onsite.","Cancellation within 24 hours of booking and before scheduled check-in begins, provided you have not checked in. Downpayment non-refundable after cutoff; no-shows non-refundable. Eligible refunds processed manually.","Receipt (login required): "+receiptUrl,"My Bookings: "+MY_BOOKINGS,"Website: "+SITE,"Contact: 0956-912-5625 / 0967-817-0662"].join("\n");
 return {subject,htmlContent,textContent};
}
module.exports={buildReservationEmail};
