"use strict";
const {Document,Packer,Paragraph,TextRun,ExternalHyperlink,Table,TableRow,TableCell,WidthType,AlignmentType,BorderStyle}=require("docx");
const {bookingEmailLinks,buildReceiptDetails,receiptFilename,RESORT,ADDRESS,CONTACT,ONSITE,POLICY}=require("./reservationEmailTemplate");

// Plain text only: strip XML-invalid controls/unpaired surrogates. No HTML,
// remote images, macros, embedded objects, or customer-supplied file paths.
// The sole external relationship is the allowlisted, login-protected My Bookings hyperlink.
function cleanText(value){
 return Array.from(String(value??"")).filter(ch=>{
  const cp=ch.codePointAt(0);
  return cp===9||cp===10||cp===13||(cp>=32&&cp<=0xD7FF)||(cp>=0xE000&&cp<=0xFFFD)||(cp>=0x10000&&cp<=0x10FFFF);
 }).join("").replace(/[\r\n\t]+/g," ");
}
const ink="16364A",teal="0E6E73",muted="496171";
function para(text,{size=22,bold=false,color=ink,alignment,after=120,keepNext=false}={}){
 return new Paragraph({alignment,spacing:{after},keepNext,children:[new TextRun({text:cleanText(text),font:"Arial",size,bold,color})]});
}
function section(label){return para(label,{size:24,bold:true,color:teal,after:110,keepNext:true});}
const align=AlignmentType;
function paymentRow(label,value,strong=false){
 const cell=(text,isValue)=>new TableCell({
  width:{size:isValue?2500:6200,type:WidthType.DXA},
  shading:strong?{fill:"E8F4F3"}:undefined,
  margins:{top:110,bottom:110,left:150,right:150},
  children:[para(text,{bold:strong||isValue,color:strong?teal:ink,alignment:isValue?align.RIGHT:align.LEFT,after:0})]
 });
 return new TableRow({cantSplit:true,children:[cell(label,false),cell(value,true)]});
}
async function buildReservationReceiptAttachment(row,items,{isTest=false,siteUrl,issuedAt=new Date()}={}){
 const data=buildReceiptDetails(row,items);
 const {myBookings}=bookingEmailLinks({siteUrl,isTest});
 const stamp=new Intl.DateTimeFormat("en-PH",{timeZone:"Asia/Manila",dateStyle:"medium",timeStyle:"short"}).format(issuedAt);
 const children=[
  para(RESORT,{size:28,bold:true,alignment:align.CENTER,after:60}),
  para(ADDRESS,{size:18,color:muted,alignment:align.CENTER,after:40}),
  para("Reservation Receipt — PayPal Downpayment",{size:32,bold:true,color:teal,alignment:align.CENTER,after:200}),
  ...(isTest?[para("TEST BOOKING — For local QA only. Not a live reservation.",{bold:true,color:"854313",alignment:align.CENTER})]:[]),
  para("Reservation reference: "+data.code,{bold:true,size:24,after:60}),
  para("Guest: "+data.name+"   |   Guests: "+data.guests,{after:80}),
  para("Reservation status: Confirmed   |   Payment method: PayPal",{after:80}),
  para("Payment information as of: "+stamp+" (PH time)",{size:19,color:muted,after:220}),
  section("Your stay"),
  ...data.schedules.flatMap((item,index)=>[
   para((index+1)+". "+item.name,{bold:true,after:45,keepNext:true}),
   para("Check-in: "+item.arrival,{after:35,keepNext:true}),
   para("Check-out: "+item.departure,{after:150})
  ]),
  section("Payment summary"),
  new Table({
   width:{size:8700,type:WidthType.DXA},
   columnWidths:[6200,2500],
   borders:{top:{style:BorderStyle.SINGLE,size:5,color:"DCE7EC"},bottom:{style:BorderStyle.SINGLE,size:5,color:"DCE7EC"},left:{style:BorderStyle.SINGLE,size:5,color:"DCE7EC"},right:{style:BorderStyle.SINGLE,size:5,color:"DCE7EC"},insideHorizontal:{style:BorderStyle.SINGLE,size:5,color:"DCE7EC"},insideVertical:{style:BorderStyle.NONE}},
   rows:[paymentRow("Accommodation total",data.total),paymentRow("Verified PayPal downpayment",data.paid),paymentRow("Remaining accommodation balance",data.balance,true)]
  }),
  para("",{after:30}),
  section("On arrival at the resort"),
  para(ONSITE,{size:20,after:120}),
  para(POLICY,{size:20,after:120}),
  para("This document reflects the payment information at the time the email was sent. It is not a final onsite receipt, tax invoice or proof of a refund. Review the latest status in My Bookings.",{size:19,color:muted,after:70}),
  new Paragraph({spacing:{after:80},children:[new ExternalHyperlink({link:myBookings,children:[new TextRun({text:"View My Bookings (login required)",font:"Arial",size:20,color:teal,bold:true,underline:{}})]})]}),
  para("Need assistance? Call "+CONTACT+".",{size:19,color:muted,after:0})
 ];
 const doc=new Document({
  creator:RESORT,title:"Reservation Receipt — "+cleanText(data.code),
  description:"Reservation payment snapshot (verified PayPal downpayment).",
  sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:920,bottom:920,left:1100,right:1100}}},children}]
 });
 const buffer=await Packer.toBuffer(doc);
 // Conservative bound below Brevo limits; prevent oversized unexpected payloads.
 if(!Buffer.isBuffer(buffer)||buffer.length<4||buffer.length>1024*1024||buffer.subarray(0,2).toString()!=="PK")throw Error("INVALID_RECEIPT_ATTACHMENT");
 return {name:receiptFilename(row,isTest),content:buffer.toString("base64")};
}
module.exports={buildReservationReceiptAttachment};
