"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {broadCatalogInquiry,buildCatalogTypeCards}=require("../controllers/ai/aiCatalogTypeBrowse");
const row=(id,name,cat="Room",extra={})=>({id,room_name:name,category_name:cat,status:"available",capacity:4,day_price:3000,overnight_price:3000,extended_price:4000,amenities:"Aircon",...extra});
test("General accommodation browsing recognizes Taglish/English without intercepting specific bookings",()=>{
 assert.equal(broadCatalogInquiry("Anong mga accommodations ang meron kayo?").category,"all");
 assert.equal(broadCatalogInquiry("What types of rooms do you have?").category,"room");
 assert.equal(broadCatalogInquiry("Show me all cottages").category,"cottage");
 for(const q of ["Are rooms available tomorrow?","What rooms for 4 guests?","How much are the rooms and cottages?","Tell me more about Double Room 2","What rooms with aircon?"])assert.equal(broadCatalogInquiry(q),null);
});
test("All real types are represented, identical numbered units grouped, distinct specs retained",()=>{
 const rows=[row(1,"Double Room 1"),row(2,"Double Room 2"),row(3,"Double Room 3","Room",{capacity:6}),row(4,"Family Room A"),row(5,"Family Room B"),row(6,"Single Room Cottage 1"),row(7,"Small Nipa Hut 2","Cottage"),row(8,"Small Nipa Hut 3","Cottage"),row(9,"Big Nipa Hut 1","Cottage"),row(10,"Pool Shade A","Cottage"),row(11,"Beach Pavilion","Function Area"),row(12,"TESTING","Cottage"),row(13,"Small Shade 1","Cottage",{status:"maintenance"})];
 const cards=buildCatalogTypeCards(rows);
 assert.equal(cards.length,9);assert.equal(cards.find(c=>c.id===1).catalog_unit_count,2);
 assert.ok(cards.some(c=>c.id===3&&c.capacity===6));assert.ok(cards.some(c=>c.name==="Family Room A"));assert.ok(cards.some(c=>c.name==="Family Room B"));
 assert.equal(cards.find(c=>c.id===7).catalog_unit_count,2);assert.ok(cards.some(c=>c.catalog_group==="Function Areas"));
 assert.ok(cards.every(c=>!c.availability_verified&&!c.booking_selection));
 assert.ok(!cards.some(c=>[12,13].includes(c.id)));
 assert.ok(buildCatalogTypeCards(rows,"room").every(c=>c.catalog_group==="Rooms"));
});
test("Pricing guide uses fixed local asset, type browser keeps all cards and exact-unit booking links",()=>{
 const frontend=path.join(__dirname,"../../frontend"),js=fs.readFileSync(path.join(frontend,"js/ai-chat.js"),"utf8"),css=fs.readFileSync(path.join(frontend,"sharedCSS/ai-chat-airy.css"),"utf8");
 assert.ok(fs.existsSync(path.join(frontend,"images/arvic-price-guide.png")));
 assert.match(js,/shouldAttachAiPricingGuide\(message,data\)/);assert.match(js,/img\.src=prefix\+"images\/arvic-price-guide\.png"/);
 assert.match(js,/dialog\.showModal/);assert.match(js,/type: "recommendations", cards/);
 assert.match(js,/valid\.slice\(0, typeBrowse \? 150 : 3\)/);assert.match(js,/aiBookingUrl\(room\.id,room\.booking_selection\)/);
 assert.match(css,/grid-auto-flow:column/);assert.match(css,/@media\(max-width:767px\)/);assert.match(css,/ai-type-browser .ai-recommendation-card\[hidden\]/);
});

test("On-demand gallery verifies exact listing identity and keeps booking/login actions",()=>{
 const js=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 assert.match(js,/openAiAccommodationGallery\(room,photoButton\)/);
 assert.match(js,/Number\(latest\?\.id\)!==id\|\|String\(latest\?\.name\|\|""\)\.trim\(\)!==name/);
 assert.match(js,/latest\.gallery_images/);
 assert.match(js,/AI_IS_PUBLIC_LANDING \? "Login for Details" : "View Details"/);
 assert.match(js,/aiBookingUrl\(room\.id,room\.booking_selection\)/);
});
