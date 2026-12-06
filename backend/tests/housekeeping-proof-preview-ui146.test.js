"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
test("UI-147 Housekeeping task cards contain no inline image and photo viewer stays compact",()=>{
 const css=read("housekeepingCSS/housekeepingProof.css"),html=read("housekeepingHTML/housekeepingDashboard.html"),js=read("housekeepingJS/housekeepingTasks.js");
 const start=js.indexOf("function proofUploadControls("),end=js.indexOf("function draw(",start);
 assert.doesNotMatch(js.slice(start,end),/createElement\("img"\)|appendChild\(img\)/);
 assert.match(js.slice(start,end),/View Photo/);
 assert.match(js,/button.textContent="View Proof"/);
 assert.match(html,/<dialog id="hkStaffProofDialog"/);assert.match(html,/<img id="hkStaffProofImage"[^>]* hidden/);
 const rule=css.slice(css.indexOf(".hk-staff-proof-image {"),css.indexOf("}",css.indexOf(".hk-staff-proof-image {")));
 assert.match(rule,/width:auto/);assert.match(rule,/height:auto/);assert.match(rule,/object-fit:contain/);
 assert.match(css,/\.hk-staff-proof-image\[hidden\]/);assert.match(html,/housekeepingProof\.css\?v=20261130-ui147/);
 assert.match(css,/width:min\(320px, calc\(100% - 24px\)\)/);
});
test("UI-147 proof viewing preserves upload optimization, signed reads, stale request cleanup and Manager proof viewer",()=>{
 const js=read("housekeepingJS/housekeepingTasks.js"),manager=read("managerJS/managerHousekeeping.js");
 assert.match(js,/data.append\("proof", optimized, optimized.name\)/);
 assert.match(js,/2 \* 1024 \* 1024/);assert.match(js,/proofRequest\?\.abort\(\)/);assert.match(js,/URL.revokeObjectURL\(proofUrl\)/);
 assert.match(js,/generation!==proofGeneration/);assert.match(js,/Authorization:"Bearer "\+token/);
 assert.match(manager,/URL.createObjectURL\(blob\)/);assert.match(manager,/View Proof & Verify/);
 assert.doesNotThrow(()=>new (require("node:vm").Script)(js));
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

test("Compact upload dialog stays outside task rows and preserves proof gating",()=>{
 const html=read("housekeepingHTML/housekeepingDashboard.html"),js=read("housekeepingJS/housekeepingTasks.js"),css=read("housekeepingCSS/housekeepingProof.css");
 assert.match(html,/<dialog id="hkUploadProofDialog"/);
 assert.ok(html.indexOf('<dialog id="hkUploadProofDialog"')>html.indexOf('id="hkTaskRows"'));
 assert.match(js,/action\.appendChild\(proofUploadButton\(task\)\)/);
 assert.doesNotMatch(js,/action\.appendChild\(proofUploadControls\(task\)\)/);
 assert.match(js,/uploadBody\.replaceChildren\(proofUploadControls\(task\)\)/);
 assert.match(js,/uploadDialog\.showModal\(\)/);
 assert.match(js,/if\(uploaded\)\{\s*uploadDialog\.close\(\);\s*await refresh\(feedback\)/);
 assert.match(js,/if\(busy\)event\.preventDefault\(\)/);
 assert.match(js,/task\.status === "in_progress" && task\.has_proof/);
 assert.match(js,/data\.append\("version", String\(task\.version\)\)/);
 assert.match(css,/width:min\(320px, calc\(100% - 24px\)\)/);
 assert.match(css,/data-ops-theme="dark"[^\n]+\.hk-upload-proof-dialog/);
 assert.doesNotThrow(()=>new (require("node:vm").Script)(js));
});
