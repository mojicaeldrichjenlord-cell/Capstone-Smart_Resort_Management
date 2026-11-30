"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
test("UI-146 Housekeeping preview and upload card have scoped compact bounds without cropping or stretching",()=>{
 const css=read("housekeepingCSS/housekeepingProof.css"),html=read("housekeepingHTML/housekeepingDashboard.html");
 const scope='body[data-ops-ui143d="housekeeping"] .hk-task-list-table';
 const rule=selector=>{const start=css.indexOf(scope+" "+selector+" {");assert.ok(start>=0,selector);return css.slice(start,css.indexOf("}",start));};
 const preview=rule(".hk-proof-upload .hk-proof-preview");
 assert.match(preview,/width: min\(100%, 180px\)/);assert.match(preview,/height: 120px/);assert.match(preview,/object-fit: contain/);assert.match(preview,/align-self: flex-start/);
 assert.match(rule(".hk-proof-upload"),/width: min\(100%, 260px\)/);
 assert.match(rule(".hk-proof-upload .hk-proof-preview[hidden]"),/display: none !important/);
 assert.match(rule(".hk-task-action-cell::before"),/flex: 0 0 auto/);
 assert.match(html,/housekeepingProof\.css\?v=20261130-hkpreview/);
 assert.doesNotMatch(preview,/object-fit: (?:fill|cover)/);
});
test("UI-146 preview sizing does not alter upload optimization or Manager proof viewer",()=>{
 const js=read("housekeepingJS/housekeepingTasks.js"),manager=read("managerJS/managerHousekeeping.js");
 assert.match(js,/img.hidden = true/);assert.match(js,/img.hidden = false/);assert.match(js,/data.append\("proof", optimized, optimized.name\)/);
 assert.match(js,/2 \* 1024 \* 1024/);assert.match(manager,/URL.createObjectURL\(blob\)/);
});

test("UI-146B Manager protected photo viewer is compact, centered and proportional on desktop and mobile",()=>{
 const css=read("managerCSS/managerHousekeeping-review.css"),html=read("managerHTML/managerHousekeeping.html");
 const scope='body.hk-manager-layout[data-ops-ui143d="manager"]';
 const rule=selector=>{const start=css.indexOf(scope+" "+selector+" {");assert.ok(start>=0,selector);return css.slice(start,css.indexOf("}",start));};
 const dialog=rule(".hk-manager-proof-dialog"),image=rule(".hk-manager-proof-image");
 assert.match(dialog,/width: min\(540px, calc\(100% - 24px\)\)/);
 assert.match(dialog,/overflow-y: auto/);
 assert.match(image,/width: auto/);assert.match(image,/height: auto/);
 assert.match(image,/max-width: min\(100%, 440px\)/);assert.match(image,/max-height: min\(45dvh, 320px\)/);
 assert.match(image,/object-fit: contain/);assert.match(image,/margin: 8px auto/);
 assert.match(rule(".hk-manager-proof-image[hidden]"),/display: none !important/);
 assert.match(css,/max-height: min\(38dvh, 260px\)/);
 assert.match(css,/min-height: 44px/);assert.match(html,/managerHousekeeping-review\.css\?v=20261130-managerproof/);
 assert.doesNotMatch(image,/object-fit: (?:fill|cover)/);
});
