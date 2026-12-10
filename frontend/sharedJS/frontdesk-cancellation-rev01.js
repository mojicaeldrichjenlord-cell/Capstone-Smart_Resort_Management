(() => {
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
 const token=()=>sessionStorage.getItem("frontDeskToken")||sessionStorage.getItem("adminToken")||sessionStorage.getItem("managerToken");
 const reasons=["Customer requested cancellation","Guest no-show","Emergency","Reservation error","Other"];
 const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Manila",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 function canCancel(b){const date=String(b.earliest_checkin||b.check_in_date||b.check_in||"").slice(0,10);return String(b.status||b.reservation_status).toLowerCase()==="approved"&&!Number(b.is_checked_in)&&!b.checked_in_at&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&date>=today();}
 function cancelButton(b){return canCancel(b)?'<button type="button" class="rev01-cancel" data-cancel-id="'+Number(b.id)+'">Cancel Booking</button>':"";}
 function detailsButton(b){return String(b.status||b.reservation_status).toLowerCase()==="cancelled"?'<button type="button" class="rev01-details" data-cancellation-id="'+Number(b.id)+'">View Cancellation</button>':"";}
 function dialog(title){const d=document.createElement("dialog");d.className="rev01-dialog";d.innerHTML="<h2>"+esc(title)+"</h2><div class='rev01-content'></div>";document.body.append(d);d.addEventListener("close",()=>d.remove(),{once:true});d.showModal();return d;}
 async function request(id,action,body){const t=token();if(!t)throw Error("Please sign in again.");const r=await fetch(API_BASE+"/bookings/"+id+"/"+action,{method:body?"PUT":"GET",headers:{Authorization:"Bearer "+t,...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});const data=await r.json();if(!r.ok)throw Error(data.message||"Request failed.");return data;}
 document.addEventListener("click",async e=>{
 const btn=e.target.closest("[data-cancel-id],[data-cancellation-id]");if(!btn)return;
 const id=Number(btn.dataset.cancelId||btn.dataset.cancellationId);if(!Number.isSafeInteger(id)||id<=0)return;
 if(btn.dataset.cancelId){
  const d=dialog("Cancel Reservation?"),body=d.querySelector(".rev01-content");
  body.innerHTML='<p>Are you sure you want to cancel reservation #'+id+'? This releases the accommodation. Payments are retained and refunds are handled manually.</p><label>Cancellation reason<select class="rev01-reason"><option value="">Select reason</option>'+reasons.map(r=>'<option>'+esc(r)+'</option>').join("")+'</select></label><label>Additional details (required for Other)<textarea maxlength="300" rows="2"></textarea></label><p role="status"></p><div class="rev01-actions"><button type="button" data-back>Go Back</button><button type="button" class="rev01-cancel" data-confirm disabled>Confirm Cancellation</button></div>';
  const reason=body.querySelector("select"),detail=body.querySelector("textarea"),confirm=body.querySelector("[data-confirm]"),back=body.querySelector("[data-back]"),status=body.querySelector("[role=status]");
  const validate=()=>confirm.disabled=!reason.value||(reason.value==="Other"&&!detail.value.trim());
  reason.addEventListener("change",validate);detail.addEventListener("input",validate);back.onclick=()=>d.close();
  confirm.onclick=async()=>{confirm.disabled=true;back.disabled=true;reason.disabled=true;detail.disabled=true;const prevent=e=>e.preventDefault();d.addEventListener("cancel",prevent);try{const data=await request(id,"frontdesk-cancel",{reason:reason.value,detail:detail.value});status.textContent=data.message;confirm.hidden=true;back.textContent="Close & Refresh";back.onclick=()=>location.reload();back.disabled=false;}catch(error){status.textContent=error.message;reason.disabled=false;detail.disabled=false;back.disabled=false;validate();}finally{d.removeEventListener("cancel",prevent);}};
 }else{
 const d=dialog("Cancellation Information"),body=d.querySelector(".rev01-content");body.textContent="Loading cancellation information...";
 try{const {cancellation:a}=await request(id,"cancellation-information");body.innerHTML=a?'<dl>'+[["Cancelled By",a.staff_name],["Staff ID",a.staff_id],["Role","Front Desk"],["Previous Status",a.previous_status],["Cancelled At (PHT)",a.cancelled_at_ph],["Reason",a.reason],["Details",a.detail||"—"]].map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join("")+'</dl><p>Payment records are preserved. Refunds are handled separately.</p>':'<p>No Front Desk cancellation audit record is available for this reservation.</p>';}catch(error){body.textContent=error.message;}
 const close=document.createElement("button");close.textContent="Close";close.onclick=()=>d.close();body.append(close);
 }
 });
 window.ArvicCancellation={cancelButton,detailsButton,canCancel};
})();