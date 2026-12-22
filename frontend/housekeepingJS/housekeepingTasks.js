// Assigned turnover tasks. Distinct from schedule and never changes booking status.
document.addEventListener("DOMContentLoaded", () => {
  // Task access uses the same signed hk1 token as the daily schedule.
  const token = sessionStorage.getItem("housekeepingToken");
  if (!token || !/^hk1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) return;
  const tbody = document.getElementById("hkTaskRows");
  const status = document.getElementById("hkTaskStatus");
  const date = document.getElementById("hkDate");
  const refreshButton = document.getElementById("hkRefreshTasks");
  let busy = false;
  let proofSetupRequired = false;
  let availability=null;
  const availabilityStatus=document.getElementById("hkMyAvailability");
  const proofDialog=document.getElementById("hkStaffProofDialog");
  const proofTitle=document.getElementById("hkStaffProofTitle");
  const proofStatus=document.getElementById("hkStaffProofStatus");
  const proofImage=document.getElementById("hkStaffProofImage");
  const uploadDialog=document.getElementById("hkUploadProofDialog");
  const uploadRoom=document.getElementById("hkUploadProofRoom");
  const uploadBody=document.getElementById("hkUploadProofBody");
  const uploadClose=document.getElementById("hkUploadProofClose");
  uploadClose.addEventListener("click",()=>{if(!busy)uploadDialog.close();});
  uploadDialog.addEventListener("cancel",event=>{if(busy)event.preventDefault();});
  uploadDialog.addEventListener("close",()=>{if(!uploadDialog.open)uploadBody.replaceChildren();});
  let proofUrl=null,proofRequest=null,proofGeneration=0;
  function releaseProofViewer(){
    proofGeneration++;
    proofRequest?.abort();proofRequest=null;
    proofImage.onload=null;proofImage.onerror=null;
    proofImage.removeAttribute("src");proofImage.hidden=true;
    if(proofUrl)URL.revokeObjectURL(proofUrl);
    proofUrl=null;proofStatus.removeAttribute("aria-busy");
  }
  document.getElementById("hkStaffProofClose").addEventListener("click",()=>proofDialog.close());
  proofDialog.addEventListener("close",releaseProofViewer);
  function displayProofBlob(blob,generation){
    if(generation!==proofGeneration||!proofDialog.open)return;
    if(!["image/jpeg","image/png","image/webp"].includes(blob?.type))throw new Error("Unsupported cleaning photo.");
    proofUrl=URL.createObjectURL(blob);
    proofImage.onload=()=>{
      if(generation!==proofGeneration||!proofDialog.open)return;
      proofImage.hidden=false;proofStatus.removeAttribute("aria-busy");
      proofStatus.textContent="Full photo shown without cropping.";
    };
    proofImage.onerror=()=>{
      if(generation!==proofGeneration)return;
      proofImage.hidden=true;proofStatus.removeAttribute("aria-busy");
      proofStatus.textContent="The photo could not be displayed.";
    };
    proofImage.src=proofUrl;
  }
  async function openProofViewer(task,file=null){
    if(busy||proofDialog.open)return;
    releaseProofViewer();
    const generation=proofGeneration;
    proofTitle.textContent=(file?"Selected Photo: ":"Saved Proof: ")+task.accommodation;
    proofStatus.textContent=file?"Opening selected photo...":"Loading saved cleaning proof...";
    proofStatus.setAttribute("aria-busy","true");
    proofDialog.showModal();
    try{
      if(file){displayProofBlob(file,generation);return;}
      const controller=new AbortController();proofRequest=controller;
      const timer=setTimeout(()=>controller.abort(),20000);
      try{
        const response=await fetch(API_BASE+"/housekeeping/tasks/"+encodeURIComponent(task.id)+"/proof",{
          cache:"no-store",headers:{Authorization:"Bearer "+token},signal:controller.signal
        });
        if(generation!==proofGeneration||!proofDialog.open)return;
        if(response.status===401||response.status===403){signOut();throw new Error("Housekeeping access expired.");}
        if(!response.ok){
          const data=await response.json().catch(()=>({}));
          throw new Error(data.message||"Unable to load saved cleaning proof.");
        }
        const blob=await response.blob();
        displayProofBlob(blob,generation);
      }finally{clearTimeout(timer);if(proofRequest===controller)proofRequest=null;}
    }catch(error){
      if(generation!==proofGeneration||!proofDialog.open)return;
      proofStatus.removeAttribute("aria-busy");
      proofStatus.textContent=error.name==="AbortError"?"Photo request timed out. Close and try again.":error.message||"Unable to display photo.";
    }
  }
  function savedProofButton(task){
    const button=document.createElement("button");
    button.type="button";button.className="hk-action hk-view-proof";
    button.textContent="View Proof";
    button.setAttribute("aria-label","View saved proof for "+task.accommodation);
    button.addEventListener("click",()=>openProofViewer(task));
    return button;
  }
  // Disable visible actions while a request is running, avoiding repeated clicks.
  // The server still validates assignment, status and optimistic version.
  let releaseBusy=null;
  function setBusy(next,button=refreshButton,label="Processing...",feedback=status) {
    if(next===busy)return;
    busy=next;
    if(next){
      releaseBusy=window.ArvicHKLoading.begin("tasks",{button,status:feedback,region:tbody,controls:[date,refreshButton,...tbody.querySelectorAll("button, input[type=file]"),...uploadDialog.querySelectorAll("button, input[type=file]")],label});
    }else{
      releaseBusy?.();releaseBusy=null;
    }
  }
  // Revoked or expired session: clear local auth and return to the login page.
  function signOut(event) {
    if (event?.type === "click") window.ArvicAccountSession.signOut();
    else window.ArvicAccountSession.endTab();
    window.location.replace("../authHTML/login.html");
  }
  // Every GET/PUT request is authorized server-side, not by this UI alone.
  async function request(path, options = {}) {
    const response = await fetch(API_BASE + "/housekeeping/" + path, {
      ...options, cache: "no-store",
      headers: {
        Authorization: "Bearer " + token,
        ...(options.body && !(options.body instanceof FormData)
          ? { "Content-Type": "application/json" } : {}),
      },
    });
    if (response.status === 401 || response.status === 403) {
      signOut();
      throw new Error("Housekeeping access expired.");
    }
    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || "Housekeeping task unavailable.");
    }
    return data;
  }
  // Display all database values as plain text, never as executable HTML.
  function cell(tr, text, label = "") {
    const el = document.createElement("td");
    el.dataset.label = label;
    el.textContent = String(text ?? "—");
    tr.appendChild(el);
    return el;
  }
  // Color is a visual hint; text status remains available for accessibility.
  function statusBadge(tr, value, priority) {
    const td = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "hk-pill";
    badge.textContent = String(value || "").replace(/_/g, " ");
    badge.dataset.status = value;
    td.appendChild(badge);
    const urgency=document.createElement("span");urgency.className="hk-rev05-priority";urgency.dataset.priority=priority==="urgent"?"urgent":"normal";
    urgency.textContent=priority==="urgent"?"Urgent":"Normal";td.appendChild(urgency);
    td.dataset.label = "Cleaning Status";
    tr.appendChild(td);
  }
  // Large phone photos are optimized in-browser; server ALWAYS validates the
  // actual bytes again and caps uploads at 2 MB. Never store proofs on the
  // public page or Render's ephemeral filesystem.
  async function prepareProofImage(file) {
    const valid = ["image/jpeg", "image/png", "image/webp"].includes(file?.type);
    if (!valid) throw new Error("Select a JPEG, PNG or WebP cleaning photo.");
    if (file.size > 12 * 1024 * 1024) {
      throw new Error("Original photo is too large (12 MB maximum).");
    }
    if (file.size <= 2 * 1024 * 1024) return file;
    const image = await createImageBitmap(file);
    try {
      const ratio = Math.min(1, 1400 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * ratio));
      canvas.height = Math.max(1, Math.round(image.height * ratio));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      let blob = null;
      for (const quality of [0.8, 0.68, 0.55]) {
        blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", quality));
        if (blob && blob.size <= 2 * 1024 * 1024) break;
      }
      if (!blob || blob.size > 2 * 1024 * 1024) {
        throw new Error("Photo is still too large after resizing. Choose a smaller photo.");
      }
      return new File([blob], "cleaning-proof.jpg", { type:"image/jpeg" });
    } finally { image.close?.(); }
  }

  function proofUploadControls(task) {
    const wrap = document.createElement("div");
    wrap.className = "hk-proof-upload";
    const label = document.createElement("label");
    label.textContent = "Choose photo";
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/jpeg,image/png,image/webp";
    // Leave capture optional so phones can choose Camera OR Photo Library.
    input.setAttribute("aria-label", "Choose cleaning proof photo for " + task.accommodation);
    label.appendChild(input);
    wrap.appendChild(label);
    const guidance = document.createElement("span");
    guidance.className = "hk-proof-help";
    guidance.textContent = "JPG, PNG or WebP · Up to 2 MB after optimization.";
    wrap.appendChild(guidance);
    const viewBtn=document.createElement("button");
    viewBtn.type="button";viewBtn.className="hk-action hk-view-proof";
    viewBtn.textContent="View Photo";viewBtn.disabled=true;
    viewBtn.setAttribute("aria-label","View selected cleaning photo for "+task.accommodation);
    const actions=document.createElement("div");
    actions.className="hk-proof-actions";
    viewBtn.addEventListener("click",()=>{if(!busy&&input.files?.length)openProofViewer(task,input.files[0]);});
    actions.appendChild(viewBtn);
    const note = document.createElement("span");
    note.className = task.has_proof ? "hk-proof-submitted" : "hk-proof-help";
    note.setAttribute("role","status");
    note.setAttribute("aria-live","polite");
    note.textContent = task.has_proof ? "Existing proof remains saved until replaced." : "";
    const uploadBtn = document.createElement("button");
    uploadBtn.type = "button"; uploadBtn.className = "hk-action";
    uploadBtn.textContent = task.has_proof ? "Replace Proof" : "Upload Proof";
    uploadBtn.disabled=true;
    input.addEventListener("change",()=>{
      const selected=Boolean(input.files?.length);
      viewBtn.disabled=!selected;uploadBtn.disabled=!selected;
      note.textContent="";
    });
    uploadBtn.addEventListener("click", async () => {
      if (busy) return;
      if (!input.files?.length) {
        note.textContent = "Choose a photo first."; return;
      }
      const file=input.files[0];
      setBusy(true,uploadBtn,"Preparing Photo...",note);
      note.textContent = "Preparing photo…";
      let feedback = "", uploaded = false, requestStarted = false;
      try {
        const optimized = await prepareProofImage(file);
        uploadBtn.textContent="Uploading Proof...";
        note.textContent="Uploading photo proof…";
        const data = new FormData();
        data.append("version", String(task.version));
        data.append("proof", optimized, optimized.name);
        requestStarted = true;
        const result = await request("tasks/" + task.id + "/proof", {
          method:"POST", body:data,
        });
        feedback = result.message;
        uploaded = true;
      } catch(error) {
        note.textContent = (error.message || "Photo upload failed.") +
          (requestStarted ? " Close and refresh tasks before retrying if the task changed." : "");
      } finally {
        setBusy(false);
        if(uploaded){
          uploadDialog.close();
          await refresh(feedback);
        }
      }
    });
    actions.appendChild(uploadBtn);
    wrap.appendChild(actions);
    if(task.has_proof)wrap.appendChild(savedProofButton(task));
    wrap.appendChild(note);
    return wrap;
  }

  // Only the compact launcher belongs in the table; the native dialog
  // owns the file input, previews and upload controls outside the row.
  function proofUploadButton(task){
    const button=document.createElement("button");
    button.type="button";button.className="hk-action hk-proof-launch";
    button.textContent=task.has_proof?"Replace Proof":"Upload Proof";
    button.setAttribute("aria-label",button.textContent+" for "+task.accommodation);
    button.setAttribute("aria-haspopup","dialog");
    button.addEventListener("click",()=>{
      if(busy||uploadDialog.open||proofDialog.open)return;
      uploadRoom.textContent=task.accommodation;
      uploadBody.replaceChildren(proofUploadControls(task));
      uploadDialog.showModal();
    });
    return button;
  }
  // The available button depends on task status: Start, then Mark Cleaned.
  // Only the Manager may perform the later Verify Ready action.
  function draw(tasks) {
    if(proofDialog.open)proofDialog.close();
    if(uploadDialog.open)uploadDialog.close();
    releaseProofViewer();
    tbody.replaceChildren();
    if (!tasks.length) {
      const tr = document.createElement("tr");
      cell(tr, "No assigned tasks for this date or overdue backlog.").colSpan = 5;
      tbody.appendChild(tr);
    }
    for (const task of tasks) {
      const tr = document.createElement("tr");tr.dataset.priority=task.priority||"normal";tr.dataset.status=task.status;
      cell(tr, task.accommodation, "Accommodation");
      cell(tr, task.reservation_code || "Routine cleaning", "Reservation");
      cell(tr, task.task_date, "Cleaning Date");
      statusBadge(tr, task.status,task.priority);
      const action = cell(tr, "", "Next Action");
      action.classList.add("hk-task-action-cell");
      if (task.status === "in_progress" && !proofSetupRequired) {
        action.appendChild(proofUploadButton(task));
      }
      let endpoint, label;
      if (task.status === "needs_cleaning") {
        endpoint = "start"; label = "Start Cleaning";
      } else if (task.status === "in_progress" && task.has_proof) {
        endpoint = "cleaned"; label = "Mark Cleaned";
      }
      if (endpoint) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "hk-action";
        button.textContent=label;
        button.disabled=endpoint==="start"&&(availability==null||Number(availability.cleaning_count)>0);
        button.setAttribute("aria-label", label + " " + task.accommodation);
        if(button.disabled){const hint=document.createElement("small");hint.className="hk-start-blocked";hint.textContent=availability==null?"Refresh workload before starting.":"Finish the current cleaning task first.";action.appendChild(hint);}
        // Confirm, submit current version, and refresh to show conflicts or success.
        button.addEventListener("click", async () => {
          if (busy||button.disabled||(endpoint==="start"&&(availability==null||Number(availability.cleaning_count)>0))) return;
          await window.ArvicConfirm.run({
            title: label + "?",
            message: endpoint === "start"
              ? "Start the assigned cleaning task for " + task.accommodation + "."
              : "Mark " + task.accommodation + " as cleaned and submit the existing photo proof for Manager review.",
            confirmLabel: label,
            action: async () => {
              if (busy) throw new Error("Tasks are refreshing. Review the current task before retrying.");
              setBusy(true,button,endpoint==="start"?"Starting Cleaning...":"Marking Cleaned...");
              status.textContent = "Updating assigned task…";
              let feedback = "";
              try {
                const result = await request("tasks/" + task.id + "/" + endpoint, {
                  method: "PUT", body: JSON.stringify({ version: task.version }),
                });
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
        });
        action.appendChild(button);
      } else if (task.status === "in_progress") {
        if(!proofSetupRequired){tbody.appendChild(tr);continue;}
        const hint = document.createElement("span");
        hint.className = "hk-proof-error";
        hint.textContent = "Photo proof upload is paused until the cleaning-proof database migration is approved.";
        action.appendChild(hint);
      } else {
        action.textContent = task.status === "cleaned" ?
          "Photo submitted — awaiting Manager review" : "Manager verified";
        if(task.has_proof && !proofSetupRequired && ["cleaned","verified_ready"].includes(task.status))action.appendChild(savedProofButton(task));
      }
      tbody.appendChild(tr);
    }
  }
  // Refresh includes this staff member's outstanding older tasks as well.
  async function refresh(feedback = "") {
    if (busy) return;
    setBusy(true,refreshButton,"Refreshing Tasks...");
    status.textContent = "Loading assigned cleaning tasks…";
    try {
      const tasks = await request("tasks?date=" + encodeURIComponent(date.value));
      proofSetupRequired=Boolean(tasks.proof_setup_required);
      availability=tasks.availability||null;
      availabilityStatus.dataset.availability=availability?.availability||"unknown";
      availabilityStatus.textContent=availability?.availability==="cleaning"?"Work status: Cleaning — finish the current task first.":availability?.availability==="assigned"?"Work status: Assigned — start your assigned task.":availability?.available===true?"Work status: Available for a new assignment.":"Work status unavailable — refresh tasks.";
      if(Number(availability?.active_task_count)>1)availabilityStatus.textContent+=" Outstanding assignments: "+availability.active_task_count+" (finish one at a time).";
      draw(tasks.tasks || []);
      status.textContent = (feedback ? feedback + " " : "") +
        "Showing " + (tasks.tasks || []).length + " assigned task(s), including open backlog." +
        (proofSetupRequired
          ? " Cleaning photo completion is paused until the database migration is approved."
          : "");
    } catch (error) {
      availability=null;availabilityStatus.dataset.availability="unknown";availabilityStatus.textContent="Workload unavailable — refresh tasks.";
      // Keep last shown proof/history but do not allow a stale start.
      for(const button of tbody.querySelectorAll("button"))if(button.textContent==="Start Cleaning")button.disabled=true;
      status.textContent = (feedback ? feedback + " " : "") + error.message;
    } finally {
      setBusy(false);
    }
  }
  refreshButton.addEventListener("click", () => refresh());
  document.getElementById("hkScheduleFilters")?.addEventListener("submit", () => refresh());
  refresh();
  // Refresh urgency and workload on idle visible tabs. Never close a photo
  // upload/viewer, confirmation, or interrupt a task action just to poll.
  const refreshIfIdle=()=>{if(!busy&&!document.hidden&&!document.querySelector("dialog[open]")&&!tbody.contains(document.activeElement)&&document.activeElement!==date)refresh();};
  window.addEventListener("focus",refreshIfIdle);
  window.setInterval(refreshIfIdle,20000);
});
