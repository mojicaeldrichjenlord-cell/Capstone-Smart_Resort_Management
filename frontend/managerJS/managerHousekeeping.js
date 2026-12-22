// Manager-operated housekeeping task assignment and verification.
// All requests use mgr1 signed token; no Admin, reservation or payment writes.
document.addEventListener("DOMContentLoaded", () => {
  // Only an authenticated Manager can assign, reassign, or verify tasks.
  const token = sessionStorage.getItem("managerToken");
  const message = document.getElementById("hkManagerMessage");
  const dayInput = document.getElementById("hkManagerDate");
  const eligible = document.getElementById("hkEligibleItem");
  const staffSelect = document.getElementById("hkAssignee");
  const prioritySelect=document.getElementById("hkTaskPriority");
  const staffRoster=document.getElementById("hkStaffRoster");
  const staffSummary=document.getElementById("hkStaffSummary");
  const staffSection=document.getElementById("hkStaffSection");
  const categoryFilter=document.getElementById("hkAccommodationCategory");
  let accommodationOptions=[];
  let assignmentReady=false;
  const checkoutList=document.getElementById("hkCheckoutList");
  const priorityPanel=document.getElementById("hkPriorityPanel");
  const tbody = document.getElementById("hkManagerRows");
  const filter = document.getElementById("hkManagerFilter");
  const createForm = document.getElementById("hkCreateForm");
  const statusFilter = document.getElementById("hkManagerStatusFilter");
  const proofDialog = document.getElementById("hkManagerProofDialog");
  const proofImage = document.getElementById("hkProofImage");
  const proofTitle = document.getElementById("hkProofTitle");
  const proofMessage = document.getElementById("hkProofMessage");
  const verifyProof = document.getElementById("hkProofVerifyBtn");
  let staff = [];
  let taskRows = [];
  let proofSetupRequired = false;
  let selectedTask = null;
  let proofBlobUrl = null;
  let busy = false;
  let mode="today";
  let dailyFocus="";
  const statActions=[...document.querySelectorAll("[data-hk-stat]")];
  const todayTab=document.getElementById("hkTodayTab"),historyTab=document.getElementById("hkHistoryTab");
  const stats=document.getElementById("hkDailyStats"),dateLabel=document.getElementById("hkTodayLabel"),historyDateWrap=document.getElementById("hkHistoryDateWrap"),assignSection=document.getElementById("hkAssignSection");

  // Disable task actions while the browser waits for a response.
  // The backend remains the source of truth for task permissions.
  let releaseBusy=null;
  function setBusy(next,label="Processing...") {
    if(next===busy)return;
    busy=next;
    if(next){
      releaseBusy=window.ArvicManagerLoading.begin("housekeeping",{button:filter.querySelector('button[type="submit"]'),status:message,controls:[todayTab,historyTab,...statActions,dayInput,eligible,staffSelect,prioritySelect,categoryFilter,statusFilter,...tbody.querySelectorAll("button,select"),createForm.querySelector('button[type="submit"]'),document.getElementById("hkProofClose"),document.getElementById("hkProofCancelBtn")],region:tbody,label});
    }else{
      releaseBusy?.();releaseBusy=null;syncAssignmentDate();if(mode==="today")drawCheckoutQueue();
    }
    verifyProof.disabled=next||proofImage.hidden||!selectedTask||mode!=="today"||selectedTask.status!=="cleaned";
  }

  // Invalid role/session: stop accessing this Manager-only screen.
  function signOut(event) {
    if (event?.type === "click") window.ArvicAccountSession.signOut();
    else window.ArvicAccountSession.endTab();
    window.location.replace("../authHTML/login.html");
  }
  document.getElementById("logoutBtn")?.addEventListener("click", signOut);
  if (!token || !/^mgr1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) {
    signOut(); return;
  }
  // Align date filters with the Aiven server's Asia/Manila calendar day.
  function manilaToday() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Manila", year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return p.year + "-" + p.month + "-" + p.day;
  }
  let today = manilaToday();
  dayInput.value = today;
  dayInput.max=today;

  // Shared Manager task API helper with signed authorization and error handling.
  async function request(path, options = {}) {
    const response = await fetch(API_BASE + "/manager/housekeeping/" + path, {
      ...options,
      cache: "no-store",
      headers: {
        Authorization: "Bearer " + token,
        ...(options.body ? { "Content-Type": "application/json" } : {}),
      },
    });
    if (response.status === 401 || response.status === 403) {
      signOut();
      throw new Error("Manager access is no longer authorized.");
    }
    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || "Housekeeping operation failed.");
    }
    return result;
  }
  // Always use textContent for names and reservation codes to avoid XSS.
  function td(tr, value, label = "") {
    const cell = document.createElement("td");
    cell.dataset.label = label;
    cell.textContent = String(value ?? "—");
    tr.appendChild(cell);
    return cell;
  }
  // Dropdown options come from the authenticated API, not browser role flags.
  function option(text, value) {
    const el = document.createElement("option");
    el.textContent = text; el.value = String(value);
    return el;
  }
  function syncAssignmentDate(){
    const isToday=mode==="today";
    createForm.querySelector('button[type="submit"]').disabled=busy||!isToday||!assignmentReady||!staff.some(person=>person.available===true);
    document.getElementById("hkAssignmentDateNote").textContent="New assignments are for "+today+" (Philippine time).";
  }
  function syncMode(){
    const daily=mode==="today";
    todayTab.setAttribute("aria-pressed",String(daily));historyTab.setAttribute("aria-pressed",String(!daily));
    stats.hidden=!daily;priorityPanel.hidden=!daily;assignSection.hidden=!daily;staffSection.hidden=!daily;historyDateWrap.hidden=daily;dateLabel.hidden=!daily;dayInput.required=!daily;
    dateLabel.textContent="Today: "+today+" (Philippine time)";
    const verifiedOption=statusFilter.querySelector('option[value="verified_ready"]');verifiedOption.hidden=false;verifiedOption.disabled=false;verifiedOption.textContent=daily?"Verified today":"Verified";
    document.querySelector("#hkDateSection .hk-section-copy h2").textContent=daily?"Daily Cleaning Tasks":"Cleaning History";
    document.querySelector("#hkDateSection .hk-section-copy p").textContent=daily?"Today’s operations and refresh controls.":"Filter records by their original cleaning date.";
    syncStatActions();
    syncAssignmentDate();
  }
  function syncStatActions(){
    for(const button of statActions)button.setAttribute("aria-pressed",String(mode==="today"&&dailyFocus===button.dataset.hkStat));
  }
  function priorityItems(){
    return accommodationOptions.filter(x=>x.awaiting_assignment).sort((a,b)=>String(b.checkout_manila||"").localeCompare(String(a.checkout_manila||""))||a.accommodation.localeCompare(b.accommodation));
  }
  function drawCheckoutQueue(){
    const isToday=mode==="today",awaiting=isToday?priorityItems():[];
    document.getElementById("hkCountCheckout").textContent=isToday&&assignmentReady?String(awaiting.length):"—";
    const previousScroll=checkoutList.scrollTop;
    checkoutList.replaceChildren();
    if(!assignmentReady){const note=document.createElement("p");note.className="hk-priority-empty";note.textContent=busy?"Checking checkout records…":"Priority list unavailable. Refresh Tasks.";checkoutList.appendChild(note);return;}
    if(!awaiting.length){const note=document.createElement("p");note.className="hk-priority-empty";note.textContent="No checked-out accommodations awaiting assignment today.";checkoutList.appendChild(note);return;}
    const table=document.createElement("table");table.className="hk-priority-table";table.setAttribute("aria-label","Priority cleaning checkout records");
    const head=document.createElement("thead"),heading=document.createElement("tr");
    for(const label of ["Accommodation","Reservation","Actual checkout (PH time)","Action"]){const th=document.createElement("th");th.scope="col";th.textContent=label;heading.appendChild(th);}
    head.appendChild(heading);table.appendChild(head);
    const rows=document.createElement("tbody");
    for(const item of awaiting){
      const line=document.createElement("tr");line.className="hk-priority-row";
      const room=td(line,item.accommodation,"Accommodation");room.className="hk-priority-room";
      if(item.occupied){const note=document.createElement("small");note.textContent="Occupied — coordinate with guest";room.appendChild(note);}
      const ref=td(line,item.checkout_reservation_code||"—","Reservation");ref.className="hk-priority-ref";
      const time=td(line,item.checkout_manila||"Recently checked out","Actual checkout (PH time)");time.className="hk-priority-time";
      const assign=document.createElement("button");assign.type="button";assign.className="hk-proof-view";assign.textContent="Assign";assign.disabled=busy;
      assign.setAttribute("aria-label","Assign priority cleaning for "+item.accommodation);
      assign.addEventListener("click",()=>{if(busy||mode!=="today")return;categoryFilter.value=/room/i.test(item.category)?"room":"cottage";drawAccommodationOptions();eligible.value=String(item.accommodation_id);prioritySelect.value="normal";assignSection.querySelector("details").open=true;staffSelect.focus();});
      td(line,"","Action").appendChild(assign);rows.appendChild(line);
    }
    table.appendChild(rows);checkoutList.appendChild(table);checkoutList.scrollTop=previousScroll;
  }
  function drawAccommodationOptions(){
    const before=eligible.value,category=categoryFilter.value;
    eligible.replaceChildren(option("Select a room or cottage",""));
    const priority=priorityItems();const priorityIds=new Set(priority.map(x=>x.accommodation_id));
    for(const item of [...priority,...accommodationOptions.filter(x=>!priorityIds.has(x.accommodation_id))]){
      const group=/room/i.test(item.category)?"room":"cottage";
      if(category!=="all"&&group!==category)continue;
      const opt=option((item.awaiting_assignment?"PRIORITY — ":"")+item.category+" — "+item.accommodation+(item.occupied?" (Occupied — coordinate with guest)":"")+(item.listing_status==="unavailable"?" (Not listed)":"")+(item.active_task_id?" (Active task — "+(item.active_task_date||"assigned")+")":""),item.accommodation_id);
      opt.disabled=Boolean(item.active_task_id);eligible.appendChild(opt);
    }
    if([...eligible.options].some(o=>o.value===before&&!o.disabled))eligible.value=before;syncAssignmentDate();drawCheckoutQueue();
  }
  categoryFilter.addEventListener("change",drawAccommodationOptions);
  function availabilityLabel(person){
    return person?.availability==="cleaning"?"Cleaning":person?.availability==="assigned"?"Assigned":person?.available===true?"Available":"Unavailable";
  }
  function priorityPill(value){
    const badge=document.createElement("span");
    badge.className="hk-rev05-priority";badge.dataset.priority=value==="urgent"?"urgent":"normal";
    badge.textContent=value==="urgent"?"Urgent":"Normal";return badge;
  }
  function drawStaff(){
    staffRoster.replaceChildren();
    const available=staff.filter(person=>person.available===true).length;
    staffSummary.textContent=available+" of "+staff.length+" active housekeeper(s) available"+(staff.length>=100?" (first 100 shown)":"")+".";
    if(!staff.length){const note=document.createElement("p");note.textContent="No active verified Housekeeping accounts.";staffRoster.append(note);}
    for(const person of staff){
      const row=document.createElement("div");row.className="hk-staff-card";
      const name=document.createElement("strong");name.textContent=person.fullname;
      const badge=document.createElement("span");badge.className="hk-rev05-availability";badge.dataset.availability=person.availability||"unknown";badge.textContent=availabilityLabel(person);
      const count=document.createElement("small");
      count.textContent=person.active_task_count>0?person.active_task_count+" active task(s)":"No active assignments";
      if(person.pending_review_count>0)count.textContent+=" · "+person.pending_review_count+" awaiting review";
      row.append(name,badge,count);staffRoster.append(row);
    }
  }
  function drawAssignmentStaff(){
    const previous=staffSelect.value;
    staffSelect.replaceChildren(option(staff.some(p=>p.available===true)?"Select an available staff member":"No available staff — refresh later",""));
    for(const person of staff){
      const opt=option(person.fullname+" — "+availabilityLabel(person),person.id);
      opt.disabled=person.available!==true;staffSelect.appendChild(opt);
    }
    if([...staffSelect.options].some(o=>o.value===previous&&!o.disabled))staffSelect.value=previous;
    drawStaff();
  }
  // Reassignment available only before work begins; disabled busy targets.
  function staffDropdown(task) {
    const dropdown=document.createElement("select");
    dropdown.setAttribute("aria-label","Reassign Housekeeping staff");
    const current=option((task.assigned_name||"Current staff")+" — current assignment",task.assigned_to);
    dropdown.appendChild(current);
    for(const person of staff){
      if(person.id===task.assigned_to)continue;
      const opt=option(person.fullname+" — "+availabilityLabel(person),person.id);
      opt.disabled=person.available!==true;dropdown.appendChild(opt);
    }
    dropdown.value=String(task.assigned_to);
    return dropdown;
  }
  // Different statuses show different actions: Reassign, Verify, or read-only.
  function drawTasks(rows) {
    const chosen = statusFilter.value;
    const activeRows=mode==="today"?rows.filter(task=>task.status!=="verified_ready"):rows;
    const viewRows=mode==="today"&&dailyFocus==="verified_ready"?rows.filter(task=>task.status==="verified_ready"):activeRows;
    const visible = dailyFocus==="verified_ready"&&mode==="today"?viewRows:chosen==="all"?viewRows:chosen==="urgent"?viewRows.filter(task=>task.priority==="urgent"&&(mode==="history"||["needs_cleaning","in_progress"].includes(task.status))):viewRows.filter(task=>task.status===chosen);
    tbody.replaceChildren();
    if (!visible.length) {
      const tr = document.createElement("tr");
      td(tr, mode==="today"&&dailyFocus==="verified_ready"?"No tasks verified today.":activeRows.length ? "No tasks match the selected status." :
        mode==="today"?"No current or outstanding cleaning tasks.":"No cleaning tasks for this date.").colSpan = 6;
      tbody.appendChild(tr);
    }
    for (const task of visible) {
      const tr = document.createElement("tr");
      tr.dataset.status = task.status;tr.dataset.priority=task.priority||"normal";
      td(tr, task.accommodation, "Accommodation");
      td(tr, task.reservation_code || "Routine cleaning", "Reservation");
      const dateCell=td(tr, task.task_date, "Cleaning Date");
      if(mode==="today"&&task.task_date<today&&task.status!=="verified_ready"){const note=document.createElement("small");note.className="hk-backlog-label";note.textContent="Outstanding";dateCell.appendChild(note);}
      const assigned = td(tr, task.assigned_name, "Assigned Staff");
      const status = td(tr, "", "Cleaning Status");
      const badge = document.createElement("span");
      badge.className = "manager-status-pill";
      badge.dataset.status = task.status;
      badge.textContent = String(task.status || "").replace(/_/g, " ");
      status.appendChild(badge);
      status.appendChild(priorityPill(task.priority));
      const actions = td(tr, "", "Actions");
      const controls = document.createElement("div");
      controls.className = "manager-row-actions";
      if(mode==="history"||task.status==="verified_ready"){
        controls.textContent=task.status==="verified_ready"?"Verified":"Historical record";
        if(task.has_proof&&["cleaned","verified_ready"].includes(task.status)){
          const view=document.createElement("button");view.type="button";view.className="hk-proof-view";view.textContent="View Proof";view.addEventListener("click",()=>openProof(task));controls.appendChild(view);
        }
      } else if (task.status === "needs_cleaning") {
        assigned.replaceChildren();
        const select = staffDropdown(task);
        assigned.appendChild(select);
        const assign = document.createElement("button");
        assign.type = "button"; assign.className = "manager-inventory-edit";
        assign.textContent = "Reassign";
        assign.disabled=true;
        select.addEventListener("change",()=>{assign.disabled=busy||Number(select.value)===task.assigned_to||!staff.some(p=>p.id===Number(select.value)&&p.available===true);});
        assign.setAttribute("aria-label", "Reassign " + task.accommodation);
        assign.addEventListener("click", () => {if(!assign.disabled)perform(
          "tasks/" + task.id + "/assign",
          { assigned_to: Number(select.value), version: task.version },
          "Reassign cleaning task for " + task.accommodation + "?");});
        controls.appendChild(assign);
      } else if (task.status === "cleaned") {
        if (task.has_proof) {
          const view = document.createElement("button");
          view.type = "button"; view.className = "hk-proof-view";
          view.textContent = "View Proof & Verify";
          view.setAttribute("aria-label", "View cleaning photo proof for " + task.accommodation);
          view.addEventListener("click", () => openProof(task));
          controls.appendChild(view);
        } else {
          const pending = document.createElement("span");
          pending.className = "hk-proof-pending";
          pending.textContent = proofSetupRequired
            ? "Photo verification pending database setup"
            : "Legacy task: photo needed";
          controls.appendChild(pending);
          const returnButton = document.createElement("button");
          returnButton.type = "button"; returnButton.className = "manager-inventory-edit";
          const ownerAvailable=staff.some(p=>p.id===task.assigned_to&&p.available===true);
          returnButton.disabled=proofSetupRequired||!ownerAvailable;
          if(!ownerAvailable&&!proofSetupRequired){pending.textContent="Photo needed — wait until assigned staff is available";}
          returnButton.textContent = "Request Photo";
          returnButton.addEventListener("click", () => perform(
            "tasks/" + task.id + "/request-proof", {version:task.version},
            "Return " + task.accommodation + " to the assigned Housekeeping staff for photo proof?"));
          controls.appendChild(returnButton);
        }
      } else {
        controls.textContent = task.status === "verified_ready" ?
          "Verified" : "Cleaning in progress";
      }
      if(mode==="today"&&["needs_cleaning","in_progress"].includes(task.status)){
        const next=task.priority==="urgent"?"normal":"urgent";
        const priorityButton=document.createElement("button");priorityButton.type="button";priorityButton.className="manager-inventory-edit hk-priority-toggle";
        priorityButton.textContent=next==="urgent"?"Set Urgent":"Set Normal";
        priorityButton.setAttribute("aria-label",priorityButton.textContent+" for "+task.accommodation);
        priorityButton.addEventListener("click",()=>perform("tasks/"+task.id+"/priority",{priority:next,version:task.version},"Set "+task.accommodation+" to "+next+" cleaning priority?"));
        controls.appendChild(priorityButton);
      }
      actions.appendChild(controls);
      tbody.appendChild(tr);
    }
  }
  // Proof bytes are fetched with the signed Manager token, never in an
  // unauthenticated <img src> or public accommodation-gallery link.
  function releaseProof() {
    if (proofBlobUrl) URL.revokeObjectURL(proofBlobUrl);
    proofBlobUrl = null;
    proofImage.removeAttribute("src");
    proofImage.hidden = true;
    verifyProof.disabled = true;verifyProof.hidden=true;
    selectedTask = null;
    proofMessage.removeAttribute("aria-busy");
  }
  function closeProof(force=false) {
    if(busy&&force!==true)return;
    if (proofDialog.open) proofDialog.close();
    releaseProof();
  }
  document.getElementById("hkProofClose").addEventListener("click", closeProof);
  document.getElementById("hkProofCancelBtn").addEventListener("click", closeProof);
  proofDialog.addEventListener("cancel",event=>{if(busy)event.preventDefault();});
  proofDialog.addEventListener("close", releaseProof);

  async function openProof(task) {
    if (busy || !task?.has_proof) return;
    releaseProof();
    selectedTask = task;
    proofTitle.textContent = "Cleaning Proof: " + task.accommodation;
    proofMessage.textContent = "Loading protected cleaning photo…";
    proofDialog.showModal();
    setBusy(true,"Loading Proof...");
    proofMessage.classList.add("action-loading-status");proofMessage.setAttribute("aria-busy","true");
    try {
      const result = await fetch(API_BASE + "/manager/housekeeping/tasks/" +
        encodeURIComponent(task.id) + "/proof", {
        cache: "no-store", headers: {Authorization:"Bearer " + token},
      });
      if (result.status === 401 || result.status === 403) {
        signOut(); throw new Error("Manager session expired.");
      }
      if (!result.ok) {
        const error = await result.json().catch(() => ({}));
        throw new Error(error.message || "Could not load cleaning photo.");
      }
      const blob = await result.blob();
      if (selectedTask?.id !== task.id || !proofDialog.open) return;
      if (!["image/jpeg","image/png","image/webp"].includes(blob.type)) {
        throw new Error("The cleaning proof is not a supported image.");
      }
      proofBlobUrl = URL.createObjectURL(blob);
      proofImage.alt = "Housekeeping cleaning photo for " + task.accommodation;
      proofImage.onload = () => {
        if (selectedTask?.id !== task.id) return;
        proofMessage.removeAttribute("aria-busy");
        proofImage.hidden = false;
        verifyProof.disabled = busy||mode!=="today"||task.status!=="cleaned";
        verifyProof.hidden=mode!=="today"||task.status!=="cleaned";
        proofMessage.textContent = verifyProof.hidden?"Saved cleaning photo proof.":"Inspect the entire photo, then verify only if the accommodation is clean.";
      };
      proofImage.onerror = () => {
        proofMessage.removeAttribute("aria-busy");
        verifyProof.disabled = true;
        proofMessage.textContent = "The photo could not be displayed. Verification is disabled.";
      };
      proofImage.src = proofBlobUrl;
    } catch(error) {
      proofMessage.removeAttribute("aria-busy");
      proofMessage.textContent = error.message;
      verifyProof.disabled = true;
    } finally { setBusy(false); }
  }

  verifyProof.addEventListener("click", async () => {
    const task = selectedTask;
    if (!task || busy || mode!=="today" || task.status!=="cleaned" || proofImage.hidden || verifyProof.disabled) return;
    await window.ArvicConfirm.run({
      title: "Verify accommodation as ready?",
      message: "Have you checked the cleaning photo for " + task.accommodation +
        "? Confirm only if clean. This will NOT change booking availability.",
      confirmLabel: "Verify Ready",
      action: async () => {
        if (busy || selectedTask !== task || proofImage.hidden || verifyProof.disabled) {
          throw new Error("The task or photo has changed. Reopen the proof before verifying.");
        }
        setBusy(true);
        verifyProof.disabled = true;
        proofMessage.setAttribute("aria-busy","true");
        proofMessage.textContent = "Saving your photo review and Manager verification…";
        try {
          await request("tasks/" + task.id + "/proof/review", {
            method:"POST", body:JSON.stringify({version:task.version}),
          });
          const verified = await request("tasks/" + task.id + "/verify", {
            method:"PUT", body:JSON.stringify({version:task.version}),
          });
          closeProof(true);
          setBusy(false);
          await refresh(verified.message);
        } catch(error) {
          proofMessage.removeAttribute("aria-busy");
          proofMessage.textContent = error.message + " Refresh the task before retrying.";
          setBusy(false);
          verifyProof.disabled = true;
          throw error;
        }
      }
    });
  });

  // Fetch staff, eligible completed checkouts, and existing tasks together.
  // Always rebuild dropdowns from fresh DB results after an update.
  async function refresh(feedback = "") {
    if (busy) return;
    setBusy(true,"Refreshing Tasks...");
    message.textContent = "Loading Housekeeping tasks…";
    try {
      const daily=mode==="today";
      if(daily)assignmentReady=false;
      const date=daily?manilaToday():dayInput.value;
      const response=daily?await Promise.all([request("staff"),request("eligible-items"),request("tasks?mode=today")]):[null,null,await request("tasks?mode=history&date="+encodeURIComponent(date))];
      if(daily){
        today=response[2].date;dayInput.max=today;
        staff=response[0].staff||[];
        drawAssignmentStaff();
        accommodationOptions=response[1].items||[];assignmentReady=true;drawAccommodationOptions();
      }
      const tasks=response[2].tasks||[];taskRows=tasks;
      proofSetupRequired=Boolean(response[2].proof_setup_required);
      if(daily){
        for(const [element,field] of [["hkCountNeeds","needs_cleaning"],["hkCountProgress","in_progress"],["hkCountReview","cleaned"],["hkCountVerified","verified_ready"]]){
          document.getElementById(element).textContent=String(tasks.filter(item=>item.status===field).length);
        }
      }
      syncMode();drawTasks(tasks);
      message.textContent=(feedback?feedback+" ":"")+(daily?"Showing "+tasks.filter(item=>item.status!=="verified_ready").length+" current and outstanding task(s). Available for assignment: "+accommodationOptions.filter(item=>!item.active_task_id).length+". Housekeepers available: "+staff.filter(person=>person.available===true).length+".":"Showing "+tasks.length+" record(s) assigned on "+date+".")+
        (tasks.length>=200?" Showing first 200 records.":"")+(proofSetupRequired?" Photo proof review is paused until the approved database migration is applied.":"");
    } catch (error) {
      assignmentReady=false;taskRows=[];drawTasks([]);
      if(mode==="today"){staff=[];staffRoster.replaceChildren();staffSummary.textContent="Availability unavailable — refresh tasks.";staffSelect.replaceChildren(option("Refresh to load staff",""));accommodationOptions=[];eligible.replaceChildren(option("Refresh to load accommodations",""));for(const id of ["hkCountNeeds","hkCountProgress","hkCountReview","hkCountVerified"])document.getElementById(id).textContent="—";}
      message.textContent = (feedback ? feedback + " " : "") +
        error.message + " If migration is pending, the cleaning task module is not active yet.";
    } finally {
      setBusy(false);
    }
  }
  // Version check stops one Manager action overwriting another's update.
  async function perform(path, body, confirmation) {
    if (busy) return;
    const reassignment = path.endsWith("/assign"),priorityChange=path.endsWith("/priority");
    await window.ArvicConfirm.run({
      title: priorityChange?"Change cleaning priority?":reassignment?"Reassign cleaning task?":"Request cleaning photo?",
      message: confirmation + " Booking availability will not change.",
      confirmLabel: priorityChange?"Save Priority":reassignment?"Reassign Task":"Request Photo",
      action: async () => {
        if (busy) throw new Error("Tasks are refreshing. Review the current task before retrying.");
        setBusy(true,"Saving Task...");
        message.textContent = "Saving Housekeeping task…";
        let feedback = "";
        try {
          const result = await request(path, { method: "PUT", body: JSON.stringify(body) });
          feedback = result.message;
        } catch (error) {
          feedback = error.message;
          throw error;
        } finally {
          setBusy(false);
          await refresh(feedback);
        }
      }
    });
  }
  statusFilter.addEventListener("change", () => {dailyFocus=mode==="today"&&statusFilter.value!=="all"?statusFilter.value:"";syncStatActions();drawTasks(taskRows);});
  for(const button of statActions)button.addEventListener("click",()=>{
    if(busy||mode!=="today"||proofDialog.open)return;
    const key=button.dataset.hkStat;
    dailyFocus=dailyFocus===key?"":key;
    statusFilter.value=["needs_cleaning","in_progress","cleaned","verified_ready"].includes(dailyFocus)?dailyFocus:"all";
    syncStatActions();drawTasks(taskRows);
    if(dailyFocus==="priority")priorityPanel.scrollIntoView({block:"nearest"});
    else if(dailyFocus)document.getElementById("hkTasksSection").scrollIntoView({block:"nearest"});
  });
  function switchMode(next){if(busy||proofDialog.open||mode===next)return;mode=next;dailyFocus="";statusFilter.value="all";taskRows=[];drawTasks([]);syncMode();refresh();}
  todayTab.addEventListener("click",()=>switchMode("today"));
  historyTab.addEventListener("click",()=>switchMode("history"));
  syncMode();
  filter.addEventListener("submit", event => {
    event.preventDefault(); refresh();
  });
  // Task creation never edits the reservation or accommodation booking status.
  createForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (busy || mode!=="today" || !assignmentReady || !createForm.reportValidity()) return;
    const body = {accommodation_id:Number(eligible.value),assigned_to:Number(staffSelect.value),task_date:today,priority:prioritySelect.value};
    if(!staff.some(p=>p.id===body.assigned_to&&p.available===true))return;
    const chosen=accommodationOptions.find(x=>x.accommodation_id===body.accommodation_id);if(!chosen||chosen.active_task_id)return;
    await window.ArvicConfirm.run({
      title: "Assign cleaning task?",
      message: "Assign "+body.priority+" cleaning for "+chosen.accommodation+" on "+body.task_date+". If occupied, coordinate with the guest before entry. Booking availability will not change.",
      confirmLabel: "Assign Cleaning",
      action: async () => {
        if (busy||mode!=="today") throw new Error("Return to Today’s Tasks before assigning.");
        setBusy(true,"Creating Task...");
        message.textContent = "Creating cleaning task…";
        let feedback = "";
        try {
          const result = await request("tasks", {
            method: "POST",
            body: JSON.stringify(body),
          });
          feedback = result.message;prioritySelect.value="normal";staffSelect.value="";dailyFocus="";statusFilter.value="all";syncStatActions();
        } catch (error) {
          feedback = error.message;
          throw error;
        } finally {
          setBusy(false);
          await refresh(feedback);
        }
      }
    });
  });
  // Check Manager identity first; the backend also enforces this on every route.
  (async () => {
    try {
      // Shared Manager session validation before task discovery.
      const response = await fetch(API_BASE + "/manager/me", {
        cache: "no-store",
        headers: { Authorization: "Bearer " + token },
      });
      if (response.status === 401 || response.status === 403) {
        signOut(); return;
      }
      if (!response.ok || !(await response.json()).success) {
        message.textContent = "Could not verify Manager account."; return;
      }
      await refresh();
      // Refresh real checkout events when returning to this tab; avoid interrupting proof review or form selection.
      const refreshIfIdle=()=>{if(!busy&&!proofDialog.open&&!document.querySelector('dialog[open]')&&!createForm.contains(document.activeElement)&&!filter.contains(document.activeElement)&&document.visibilityState==="visible"&&mode==="today"&&!priorityPanel.contains(document.activeElement)&&!tbody.contains(document.activeElement))refresh();};
      window.addEventListener("focus",refreshIfIdle);
      window.setInterval(refreshIfIdle,30000);
    } catch (error) {
      message.textContent = error.message || "Could not load Housekeeping tasks.";
    }
  })();
});
