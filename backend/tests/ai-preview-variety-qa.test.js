"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {broadCatalogInquiry,buildCatalogTypeCards,directPhotoBrowse,directPhotoCards,diversePreviewRows}=require("../controllers/ai/aiCatalogTypeBrowse");
const {budgetRows,budgetIntent}=require("../controllers/ai/aiBudgetRecommendations");
const row=(id,room_name,category_name,price=800)=>({id,room_name,category_name,status:"available",capacity:10,day_price:price,overnight_price:price});
const rows=[row(1,"Small Nipa Hut 2","Cottage"),row(2,"Small Nipa Hut 3","Cottage"),row(3,"Small Nipa Hut 4","Cottage"),row(4,"Pool Shade A","Cottage"),row(5,"Pool Shade B","Cottage"),row(6,"Big Shade 1","Cottage",1500),row(7,"Single Room Cottage 1","Room",3000),row(8,"Family Room A","Room",3500),row(9,"Family Room B","Room",8000),row(10,"Pavilion","Function Area",9000),row(11,"TEST ROOM","Room",1)];
test("Natural all-type and other-cottage requests are catalog browse",()=>{
 assert.equal(broadCatalogInquiry("Pakita lahat ng types of accommodations ninyo.").category,"all");
 assert.equal(broadCatalogInquiry("Ano pang ibang cottages ang meron kayo?").category,"cottage");
 assert.equal(broadCatalogInquiry("Pakita lahat ng types of accommodations for 7 guests"),null);
 const cards=buildCatalogTypeCards(rows,"all");assert.deepEqual(new Set(cards.map(c=>c.catalog_group)),new Set(["Rooms","Cottages","Function Areas"]));assert.equal(cards.length,7);
 assert.ok(buildCatalogTypeCards(rows,"cottage").every(c=>c.category==="Cottage"));
});
test("Pool Shade photo request never uses Nipa Hut or prior date",()=>{
 const cards=directPhotoCards(rows,directPhotoBrowse("May preview ka ba ng Pool Shade?"));
 assert.deepEqual(cards.map(c=>c.id),[4]);assert.equal(cards[0].catalog_unit_count,2);
 assert.equal(cards[0].availability_verified,false);assert.equal(cards[0].booking_selection,undefined);
 assert.deepEqual(directPhotoCards(rows,directPhotoBrowse("May preview ka ba ng Pool Shade B?")).map(c=>c.id),[5]);
 assert.deepEqual(directPhotoCards(rows,directPhotoBrowse("May preview ka ba ng Pool Shade Z?")),[]);
 assert.equal(directPhotoBrowse("May preview ka ba ng Pool Shade for 7 guests?"),null);
});
test("Budget recommendations prioritize distinct eligible types",()=>{
 assert.deepEqual(budgetRows(rows,budgetIntent("10 pax day tour cottage budget 5k")).map(r=>r.id),[1,4,6]);
 assert.deepEqual(diversePreviewRows(rows,3).map(r=>r.id),[1,4,6]);
 assert.deepEqual(diversePreviewRows(rows.slice(0,4),4,true).map(r=>r.id),[1,4,2,3]);
});
test("Controller handles explicit browse before schedule flow",()=>{
 const source=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 assert.ok(source.indexOf("if(directPhoto &&")<source.indexOf("if (!simpleInventoryInquiry && scheduleTurn("));
 assert.match(source,/Number\(req\.body\.catalog_preview_version\)>=3 && explicitTypeBrowse/);
});