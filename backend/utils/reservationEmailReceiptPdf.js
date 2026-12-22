"use strict";
const {bookingEmailLinks,receiptFilename,RESORT,ADDRESS,CONTACT}=require("./reservationEmailTemplate");
const {buildReceiptDetails}=require("./reservationReceiptDetails");

// Dependency-free PDF 1.4 using the PDF standard Courier fonts. Fixed 80 mm
// paper width with dynamic height and page breaks. Content is literal text;
// no customer HTML, file paths, URLs fetched from the network, JS, or scripts.
const WIDTH=80*72/25.4, MARGIN=12, BODY=9.4, LINE=13, MAX_HEIGHT=1350;
const contentWidth=WIDTH-MARGIN*2;
const normalize=text=>String(text??"").normalize("NFC")
 .replace(/[\u2010-\u2015]/g,"-").replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"')
 .replace(/\u2022/g,"-").replace(/\u2026/g,"...").replace(/\u20b1/g,"PHP ")
 .replace(/[\x00-\x1f\x7f]/g," ").replace(/\s+/gu," ").trim();
function printable(value){
 let lost=false;
 const result=Array.from(normalize(value),ch=>{
  const n=ch.codePointAt(0);
  if(n>=32&&n<=126||n>=160&&n<=255)return ch;
  const simple=ch.normalize("NFKD").replace(/\p{Mark}/gu,"");
  if(/^[\x20-\x7e]+$/.test(simple))return simple;
  lost=true;return "?";
 }).join("");
 return {text:result,lost};
}
function pdfLiteral(text){
 // ASCII octal escaping produces deterministic bytes and prevents injection
 // of PDF operators, including malicious names and catalog text.
 return "("+Array.from(text,c=>{
   const b=c.charCodeAt(0);
   if(b===40||b===41||b===92)return "\\"+c;
   if(b>126||b<32)return "\\"+b.toString(8).padStart(3,"0");
   return c;
 }).join("")+")";
}
const colCount=size=>Math.floor(contentWidth/(size*0.6));
function wrap(text,cols){
 const output=[];let line="";
 for(let word of text.split(" ")){
  if(!word)continue;
  if(line&&line.length+1+word.length>cols){output.push(line);line="";}
  while(word.length>cols){output.push(word.slice(0,cols));word=word.slice(cols);}
  if(word)line+=(line?" ":"")+word;
 }
 if(line)output.push(line);
 return output.length?output:[""];
}
function renderReceipt(row,items,options={}){
 const d=buildReceiptDetails(row,items,options);
 const {myBookings}=bookingEmailLinks(options);
 const stamp=new Intl.DateTimeFormat("en-PH",{timeZone:"Asia/Manila",dateStyle:"medium",timeStyle:"short"}).format(options.issuedAt||new Date());
 const pages=[];let lines=[],cursor=MARGIN,lostText=false;
 function nextPage(final=false){
  if(lines.length){pages.push({lines,height:Math.max(180,cursor+MARGIN+17)});if(pages.length>120)throw Error("RECEIPT_TOO_LONG");}
  lines=[];cursor=MARGIN;
  if(pages.length&&!final){
   raw("ARVIC SEASIDE RESORT",{bold:true,center:true});
   block("Reservation "+d.code,{size:8.5,center:true});raw("Continued",{size:8.5,center:true});rule();
  }
 }
 function convert(value){const p=printable(value);lostText ||= p.lost;return p.text;}
 function raw(text,{size=BODY,bold=false,center=false,right=false}={}){
  const value=convert(text),w=value.length*size*0.6;
  let x=center?(WIDTH-w)/2:right?WIDTH-MARGIN-w:MARGIN;
  // Normally text is already wrapped; this guard catches programming errors.
  if(w>contentWidth+0.15)throw Error("RECEIPT_LINE_OVERFLOW");
  lines.push({text:value,size,bold,x,top:cursor+size});cursor+=size+3.6;
 }
 function ensure(n){if(cursor+n>MAX_HEIGHT-MARGIN-22)nextPage();}
 function block(value,opts={}){
  const size=opts.size||BODY,wrapped=wrap(convert(value),colCount(size));
  // Keep short blocks together when possible; exceptionally long descriptions
  // may continue across pages, never overlap the footer or get clipped.
  if(wrapped.length*(size+3.6)<MAX_HEIGHT-110)ensure(wrapped.length*(size+3.6));
  for(const line of wrapped){ensure(size+3.6);raw(line,opts);}
 }
 function gap(n=5){ensure(n);cursor+=n;}
 function rule(){ensure(10);lines.push({rule:true,top:cursor+4});cursor+=10;}
 function heading(label){ensure(38);gap(4);block(label,{bold:true,size:10});gap(3);}
 function keyValue(label,amount,{strong=false,subtract=false}={}){
  const left=convert(label),right=(subtract?"- ":"")+convert(amount);
  const size=BODY,cols=colCount(size);
  if(left.length+right.length+2<=cols){
   ensure(LINE);raw(left+" ".repeat(cols-left.length-right.length)+right,{size,bold:strong});
  }else{
   const wrapped=wrap(left,cols);ensure((wrapped.length+1)*LINE);
   for(const line of wrapped){ensure(LINE);raw(line,{bold:strong});}
   block(right,{right:true,bold:strong});
  }
 }
 nextPage();
 block(RESORT,{size:11,bold:true,center:true});
 block(ADDRESS,{size:8.2,center:true});
 block(CONTACT,{size:8.2,center:true});
 rule();
 block("RESERVATION RECEIPT",{size:11.5,bold:true,center:true});
 block(d.title.toUpperCase(),{size:10,bold:true,center:true});
 if(options.isTest)block("TEST BOOKING - LOCAL QA",{bold:true,center:true});
 if(d.demo){
  rule();block("CAPSTONE DEMO ONLY",{size:11,bold:true,center:true});
  block("NOT PROOF OF FULL PAYMENT",{bold:true,center:true});rule();
 }
 gap(4);block("Reference: "+d.code,{bold:true});block("Guest: "+d.name);
 block("Guest count: "+d.guests);block("Method: PayPal");
 block("Issued: "+stamp+" (PH time)",{size:8.2});
 block("PayPal capture: "+d.transaction,{size:8.2});
 rule();heading("ACCOMMODATIONS");
 for(const item of d.schedules){
  ensure(74);
  block(item.name,{bold:true,size:10});
  if(item.slot)block(item.slot,{size:8.4});
  block("Check-in: "+item.arrival,{size:8.5});
  block("Check-out: "+item.departure,{size:8.5});
  keyValue("Booked price",item.price,{strong:true});
  block("Amenities / inclusions:",{bold:true});
  block(item.amenities);
  if(item.description){block("Catalog details:",{bold:true});block(item.description);}
  if(!item.snapshot)block("Catalog details at issue time; no booking-time snapshot.",{size:8.2});
  gap(5);rule();
 }
 heading("PAYMENT SUMMARY");
 block(d.planLabel,{size:8.7});gap(5);
 for(const p of d.paymentRows)keyValue(p.label,p.amount,p);
 if(d.demo){gap(4);block(d.demoNotice,{bold:true,size:8.7});}
 rule();heading("IMPORTANT INFORMATION");block(d.onsite,{size:8.7});gap(5);
 block(d.policy,{size:8.7});gap(5);
 block("Payment snapshot at issue time. Not a final onsite receipt, tax invoice or proof of refund.",{size:8.5});
 gap(4);block("My Bookings (sign in):",{bold:true,size:8.7});block(myBookings,{size:8.2});
 // Unsupported scripts cannot be drawn by standard WinAnsi Courier. Exact
 // UTF-8 guest names/catalog values remain in the companion email.
 if(lostText){gap(4);block("Some characters are not supported on this thermal receipt. See the email for the original text.",{size:8.2});}
 gap(5);rule();block("Thank you for choosing Arvic!",{center:true,bold:true,size:8.7});
 nextPage(true);
 if(!pages.length||pages.length>120)throw Error("INVALID_RECEIPT_PAGE_COUNT");
 // Object numbers: catalog 1, pages 2, regular font 3, bold font 4,
 // page and content pairs starting at 5. Every byte offset is measured.
 const objects=[
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Count "+pages.length+" /Kids ["+pages.map((_,i)=>(5+i*2)+" 0 R").join(" ")+"] >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>"
 ];
 for(let i=0;i<pages.length;i++){
  const {lines:pLines,height}=pages[i],num=5+i*2;
  const out=["0 g 0 G","0.45 w"];
  for(const line of pLines){
   const y=height-line.top;
   if(line.rule)out.push("[2 2] 0 d "+MARGIN+" "+y.toFixed(2)+" m "+(WIDTH-MARGIN).toFixed(2)+" "+y.toFixed(2)+" l S [] 0 d");
   else out.push("BT /"+(line.bold?"F2":"F1")+" "+line.size+" Tf 1 0 0 1 "+line.x.toFixed(2)+" "+y.toFixed(2)+" Tm "+pdfLiteral(line.text)+" Tj ET");
  }
  const footer="Page "+(i+1)+" / "+pages.length;
  out.push("BT /F1 8 Tf 1 0 0 1 "+((WIDTH-footer.length*4.8)/2).toFixed(2)+" "+MARGIN+" Tm "+pdfLiteral(footer)+" Tj ET");
  const stream=out.join("\n")+"\n";
  objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+WIDTH.toFixed(2)+" "+height.toFixed(2)+"] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(num+1)+" 0 R >>");
  objects.push("<< /Length "+Buffer.byteLength(stream,"ascii")+" >>\nstream\n"+stream+"endstream");
 }
 let doc="%PDF-1.4\n",offsets=[0];
 for(let i=0;i<objects.length;i++){offsets.push(Buffer.byteLength(doc,"ascii"));doc+=(i+1)+" 0 obj\n"+objects[i]+"\nendobj\n";}
 const xref=Buffer.byteLength(doc,"ascii");
 doc+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+
  "trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";
 const buffer=Buffer.from(doc,"ascii");
 if(buffer.length>1024*1024)throw Error("INVALID_RECEIPT_ATTACHMENT");
 return buffer;
}
async function buildReservationReceiptAttachment(row,items,options={}){
 return {name:receiptFilename(row,options.isTest),content:renderReceipt(row,items,options).toString("base64")};
}
module.exports={renderReceipt,buildReservationReceiptAttachment,printable,wrap};
