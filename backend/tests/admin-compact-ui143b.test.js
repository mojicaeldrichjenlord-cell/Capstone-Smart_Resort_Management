const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"../../frontend");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const css=read("adminCSS/admin-compact-ui143b.css");
test("UI-143B compact styling is scoped to five active Admin pages and screen only",()=>{
 for(const name of ["admin","admin-staff","admin-profile","admin-map-editor","admin-reports"]){
  const html=read("adminHTML/"+name+".html");
  assert.match(html,/<body class="[^"]*\badmin-compact-ui143b\b[^"]*"/);
  assert.equal((html.match(/admin-compact-ui143b\.css/g)||[]).length,1);
  assert.ok(html.indexOf("admin-compact-ui143b.css")>html.indexOf("admin-manager-tone.css"));
 }
 assert.match(css,/@media screen\s*\{/);
 assert.doesNotMatch(css,/@media print|\.map-editor-wrap|#mapMarkersLayer|\.chart-canvas-wrap/);
});
test("UI-143B retains form controls and existing access boundaries",()=>{
 for(const [name,ids] of Object.entries({
  "admin":["statusFilter","paymentStatusFilter","paymentMethodFilter","refreshBtn"],
  "admin-staff":["staffForm","staffResetForm","staffRole","staffInitialPassword","confirmAdminPassword","selectedStaffActions"],
  "admin-profile":["extraGuestRateForm","adminExtraGuestRate","changePasswordForm","currentPassword","newPassword","confirmNewPassword"],
  "admin-map-editor":["moveMarkerBtn","markerColor","linkedAccommodation","saveLayoutBtn","mapMarkersLayer"],
  "admin-reports":["reportStartDate","reportEndDate","printReportBtn","reportActivityMetric"]
 })){
  const html=read("adminHTML/"+name+".html");
  for(const id of ids)assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 }
 assert.match(read("adminCSS/admin-staff.css"),/\.staff-card \[hidden\] \{ display:none !important; \}/);
 assert.match(css,/#staffForm,body\.admin-compact-ui143b #staffResetForm/);
 assert.match(css,/max-height:420px;overflow:auto/);
});
