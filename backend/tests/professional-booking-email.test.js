"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const {buildReservationEmail}=require("../utils/reservationEmailTemplate");
const row={id:12,reservation_code:"DEMO-12",first_name:'Name <&>',last_name:"Guest",guest_count:8,accommodation_total:4000,required_downpayment:2000,paid_amount:2000,capture_amount:2000,capture_id:"QA-CAPTURE-12",remaining_balance:2000,estimated_entrance_fee:600,online_payment_type:"downpayment",online_accommodation_amount:0,online_entrance_amount:0,online_discount_amount:0,online_demo_capture:0,demo_audited:0};
const items=[{accommodation_name:"Room & Cottage",item_price:2000,catalog_snapshot:1,check_in_date:"2026-12-18",check_in_time:"07:00:00",check_out_date:"2026-12-19",check_out_time:"05:00:00"},{accommodation_name:"Family Room A",item_price:2000,catalog_snapshot:1,check_in_date:"2026-12-18",check_in_time:"07:00:00",check_out_date:"2026-12-19",check_out_time:"05:00:00"}];
const prod="https://arvicseasideresort.com",local="http://127.0.0.1:5500/frontend";
const links=html=>[...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
for(const kind of ["confirmation","checkin_reminder","cancellation"]){
 test(kind+" full email structure, official logo and environment-safe action URLs",()=>{
  for(const isTest of [true,false]){
   const email=buildReservationEmail(kind,row,items,{isTest,siteUrl:isTest?local:"https://malicious.example"});
   const {htmlContent:html}=email,site=isTest?local:prod;
   assert.match(html,/^<!doctype html>/i);assert.match(html,/<meta name="viewport"/);assert.match(html,/<table role="presentation"/);
   assert.match(html,/src="https:\/\/arvicseasideresort\.com\/images\/arvic-logo\.png" alt="Arvic Seaside Beach Resort and Hotel" width="160"/);
   assert.ok(Buffer.byteLength(html)<100000);
   assert.doesNotMatch(html,/<(?:script|iframe|form|video|audio|object|embed|svg)\b|display\s*:\s*(flex|grid)|javascript:/i);
   assert.match(html,/Name &lt;&amp;&gt; Guest/);assert.doesNotMatch(html,/Name <&>/);
   const hrefs=links(html);assert.deepEqual(hrefs,[]);assert.doesNotMatch(html,/<a\b|<button\b/i);
   assert.equal(isTest,email.subject.startsWith("[TEST]"));
   assert.equal(isTest,html.includes("For local QA only"));
   assert.ok(email.textContent.includes(site+"/customerHTML/my-bookings.html"));
   assert.ok(html.includes("<span>"+site+"/customerHTML/my-bookings.html</span>"));
   assert.ok(html.includes("<span>"+site+"</span>"));
   assert.match(html,/Tap the link below to check your reservation in My Bookings\./);
   assert.match(email.textContent,/Tap the link below to check your reservation in My Bookings\./);
   assert.match(html,/If the link is not clickable, copy and paste the address into your browser\./);
   assert.match(email.textContent,/If the link is not clickable, copy and paste the address into your browser\./);
   assert.match(html,/font-size:15px;font-weight:bold;text-decoration:underline/);
   assert.equal(html.split(site+"/customerHTML/my-bookings.html").length,2);
   assert.equal(email.textContent.split(site+"/customerHTML/my-bookings.html").length,2);
   assert.doesNotMatch(html,/View My Bookings|If the button does not open/);
   assert.doesNotMatch(html,/malicious\.example/);
   if(kind==="cancellation"){
    assert.doesNotMatch(html,/booking-receipt|Remaining accommodation balance/);assert.match(html,/not a refund receipt/);
   }else{
    assert.ok(!hrefs.some(x=>x.includes("booking-receipt.html")));
    const filename=(isTest?"TEST_":"")+"Arvic_Reservation_Receipt_DEMO-12.pdf";
    assert.ok(html.includes(filename));assert.ok(email.textContent.includes(filename));assert.match(html,/thermal-style PDF to view, save or print/);assert.doesNotMatch(email.textContent,/\.docx|Microsoft Word|WPS Office/);
    assert.doesNotMatch(html,/View \/ Print Receipt/);
    assert.match(html,/Family Room A/);assert.match(html,/PHP 2,000.00/);assert.match(html,/Entrance fees are separate/);
   }
  }
 });
}
test("test email link rejects external, scheme, port/path injection and credential destinations",()=>{
 for(const siteUrl of ["https://arvicseasideresort.com","http://localhost.example","http://localhost:5500//other","http://127.0.0.1@evil.example","http://localhost?x=1","javascript:alert(1)"]){
  assert.throws(()=>buildReservationEmail("confirmation",row,items,{isTest:true,siteUrl}),/INVALID_TEST_SITE/);
 }
});
function memoryStorage(initial={}){
 const map=new Map(Object.entries(initial));return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k),key:i=>[...map.keys()][i]??null,get length(){return map.size;}};
}
function token(user){const prefix={customer:"cus1",admin:"adm1",frontdesk:"fd1"}[user.role];return prefix+"."+Buffer.from(JSON.stringify({sub:user.id,exp:Math.floor(Date.now()/1000)+1800})).toString("base64url")+".fake_signature";}
function boot(url,{user=null,signed=false}={}){
 const dest=[],loc=new URL(url,prod);const localStorage=memoryStorage(user?{user:JSON.stringify(user)}:{}),sessionStorage=memoryStorage(user&&signed?{[{customer:"customerToken",admin:"adminToken",frontdesk:"frontDeskToken"}[user.role]]:token(user)}:{});
 const location={pathname:loc.pathname,search:loc.search,hostname:loc.hostname,replace:x=>dest.push(x),reload:()=>dest.push("reload")};
 const document={documentElement:{style:{}},addEventListener(){},hidden:false};
 const window={location,crypto:{getRandomValues(bytes){bytes.fill(7);return bytes;}},addEventListener(){},setTimeout:()=>1,clearTimeout(){}};
 const context={window,location,document,localStorage,sessionStorage,navigator:{},URLSearchParams,atob:s=>Buffer.from(s,"base64").toString(),setTimeout,clearTimeout};
 vm.runInNewContext(read("frontend/sharedJS/api-config.js"),context);
 return {dest,session:window.ArvicAccountSession};
}
const flush=()=>new Promise(r=>setImmediate(r));
test("logged-out receipt and My Bookings retain their destination at login",async()=>{
 const receipt=boot("/customerHTML/booking-receipt.html?id=12");await flush();assert.deepEqual(receipt.dest,["../authHTML/login.html?booking_email=receipt&id=12"]);
 const bookings=boot("/customerHTML/my-bookings.html");await flush();assert.deepEqual(bookings.dest,["../authHTML/login.html?booking_email=bookings"]);
 const bad=boot("/customerHTML/booking-receipt.html?id=https://evil.example");await flush();assert.deepEqual(bad.dest,["../authHTML/login.html"]);
});
test("valid customer auth restores email destinations including same-tab auto routing",async()=>{
 const customer={id:2,role:"customer"};
 const fresh=boot("/authHTML/login.html?booking_email=receipt&id=12");assert.equal(fresh.session.bookingEmailDestination(customer),"../customerHTML/booking-receipt.html?id=12");
 const signed=boot("/authHTML/login.html?booking_email=bookings",{user:customer,signed:true});await flush();assert.deepEqual(signed.dest,["../customerHTML/my-bookings.html"]);
 const signedReceipt=boot("/authHTML/login.html?booking_email=receipt&id=12",{user:customer,signed:true});await flush();assert.deepEqual(signedReceipt.dest,["../customerHTML/booking-receipt.html?id=12"]);
 const direct=boot("/customerHTML/booking-receipt.html?id=12",{user:customer,signed:true});await flush();assert.equal(direct.dest.length,0);
});
test("email navigation rejects staff, external URLs, invalid IDs and unknown destinations",async()=>{
 const c={id:2,role:"customer"};
 for(const query of ["booking_email=receipt&id=0","booking_email=receipt&id=-1","booking_email=receipt&id=1e3","booking_email=receipt&id=1%2F..%2F2","booking_email=receipt&id=9007199254740992","booking_email=https://evil.example","returnUrl=https://evil.example"]){
  const b=boot("/authHTML/login.html?"+query);assert.equal(b.session.bookingEmailDestination(c),null);
 }
 const a={id:2,role:"admin"};const staff=boot("/authHTML/login.html?booking_email=receipt&id=12",{user:a,signed:true});await flush();assert.deepEqual(staff.dest,["../adminHTML/admin.html"]);assert.equal(staff.session.bookingEmailDestination(a),null);
 const unauthorized=boot("/customerHTML/booking-receipt.html?id=12",{user:a,signed:true});await flush();assert.deepEqual(unauthorized.dest,["../adminHTML/admin.html"]);
 assert.match(read("frontend/authJS/login.js"),/bookingEmailDestination\?\.\(\{role\}\) \|\| aiBookingDestination\(destination\)/);
 assert.match(read("frontend/customerJS/booking-receipt.js"),/headers: \{ Authorization: "Bearer " \+ receiptToken \}/);
});
test("cache versions updated only for affected email destination and sign-in pages",()=>{
 for(const p of ["frontend/authHTML/login.html","frontend/customerHTML/booking-receipt.html","frontend/customerHTML/my-bookings.html"])assert.match(read(p),/api-config\.js\?v=20261217-email-links/);
 assert.match(read("frontend/authHTML/login.html"),/login\.js\?v=20261217-email-links/);
});
