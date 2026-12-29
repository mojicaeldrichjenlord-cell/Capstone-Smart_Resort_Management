// ============================================================
// ARVICSEASIDE BOOKING PAYMENT SCRIPT
// File: frontend/customerJS/booking-payment.js
// Purpose:
// - Read booking draft from sessionStorage
// - Show reservation summary and payment breakdown
// - Preserve GCash/Maya QR + proof verification flow
// - Add automated PayPal Sandbox checkout
// - Create PayPal reservation/order on the backend
// - Capture approved PayPal payment on the backend
// - Supports 4 slot types:
//   day_tour, night, day_extended, night_extended
// ============================================================

const BOOKING_DRAFT_KEY = "smartresort_booking_draft_v2";
const PAYPAL_PENDING_KEY = "smartresort_paypal_pending_v1";
const PAYPAL_SDK_SCRIPT_ID = "paypal-web-sdk-v6";
const PAYPAL_SANDBOX_SDK_URL =
  "https://www.sandbox.paypal.com/web-sdk/v6/core";
const PAYPAL_LIVE_SDK_URL =
  "https://www.paypal.com/web-sdk/v6/core";

const PAYMENT_DETAILS = {
  gcash: {
    label: "GCash",
    accountName: "Arvic Seaside Beach Resort and Hotel",
    accountNumber: "09XX XXX XXXX",
    qrImage: "../images/payments/gcash-qr.png",
  },
  paymaya: {
    label: "Maya / PayMaya",
    accountName: "Arvic Seaside Beach Resort and Hotel",
    accountNumber: "09XX XXX XXXX",
    qrImage: "../images/payments/maya-qr.png",
  },
};

let bookingDraft = null;
let availableAccommodations = [];
let currentDownpaymentAmount = 0;
let currentCheckoutAmount = 0;
let isSubmittingReservation = false;
let paypalApprovalObserved = false;

let paypalSdkInstance = null;
let paypalPaymentSession = null;
let paypalSetupPromise = null;
let paypalButtonBound = false;
let paypalReady = false;
let checkoutInitializing = true;
const BOOKING_TERMS_VERSION = "booking-2026-12-22-two-payment-options-v1";
// Display-only countdown. Backend always rechecks its own clock.
let paymentHoldDeadline=null,paymentHoldDisplayTimer=null;
function setPaymentHoldCountdown(seconds,requestStartedAt){
  if(seconds==null||!Number.isFinite(Number(seconds)))return;
  paymentHoldDeadline=requestStartedAt+Math.max(0,Number(seconds))*1000;
  const tick=()=>{
    const node=document.querySelector("[data-payment-hold-clock]");
    if(!node)return;
    const left=Math.max(0,Math.ceil((paymentHoldDeadline-Date.now())/1000));
    node.textContent=left>0?"Payment hold remaining: "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0"):"Payment hold ended. Check My Bookings before paying again.";
    if(!left){clearInterval(paymentHoldDisplayTimer);syncBookingConsent();}
  };
  clearInterval(paymentHoldDisplayTimer);paymentHoldDisplayTimer=setInterval(tick,1000);tick();
}
function paymentHoldEnded(){return paymentHoldDeadline!=null && Date.now()>=paymentHoldDeadline;}
function bookingTermsAccepted() {
  return document.getElementById("bookingTermsAccepted")?.checked === true;
}
let onlineIdClaims = [];
let idScanBusy = false;
let capturedIdFiles = {guest:1,front:null,back:null};
let idGuestDrafts = [capturedIdFiles];
let nextIdGuest = 2;
let idScanGeneration = 0;
const MAX_ONLINE_ID_CLAIMS=100; // Mirrors the server's entranceIdClaims limit.
let idCameraStream = null;
let idCameraSide = null;
let idCameraGeneration = 0;
let nativeCameraSide = null;
let idCameraShot = null;
let idCameraShotUrl = null;
let idEntryOpen = true;
// Only the currently selected guest has live image URLs. Photos remain in
// memory only and are never written to localStorage/sessionStorage.
const idPhotoPreviews={front:{file:null,url:null},back:{file:null,url:null}};
function getIdFile(side) {
  return capturedIdFiles[side];
}
function validIdPhoto(file) {
  return Boolean(file && ["image/jpeg","image/png"].includes(file.type) && file.size <= 3*1024*1024);
}
function clearIdPhotoPreview(side) {
  const entry=idPhotoPreviews[side];
  if(entry.url && typeof URL!=="undefined")URL.revokeObjectURL(entry.url);
  entry.file=null;
  entry.url=null;
  const suffix=side==="front"?"Front":"Back";
  const image=document.getElementById("discountId"+suffix+"PhotoPreview");
  const tile=document.getElementById("discountId"+suffix+"Tile");
  if(image){image.hidden=true;image.removeAttribute?.("src");}
  tile?.setAttribute?.("data-preview","false");
}
function clearIdPhotoPreviews() {
  for(const side of ["front","back"])clearIdPhotoPreview(side);
}
function renderIdPhotoPreview(side) {
  const file=getIdFile(side);
  const suffix=side==="front"?"Front":"Back";
  const image=document.getElementById("discountId"+suffix+"PhotoPreview");
  const tile=document.getElementById("discountId"+suffix+"Tile");
  const entry=idPhotoPreviews[side];
  if(!image || !validIdPhoto(file) || idScanBusy || !idEntryOpen ||
      !idGuestDrafts.includes(capturedIdFiles) || getOnlinePaymentType()!=="full" ||
      getPendingDraftPaymentType()){
    clearIdPhotoPreview(side);
    return;
  }
  if(entry.file===file && entry.url)return;
  clearIdPhotoPreview(side);
  if(typeof URL==="undefined" || typeof URL.createObjectURL!=="function")return;
  try {
    entry.url=URL.createObjectURL(file);
    entry.file=file;
    image.src=entry.url;
    image.hidden=false;
    tile?.setAttribute?.("data-preview","true");
  } catch (_) {
    clearIdPhotoPreview(side);
  }
}
function idCaptureStatus(side,message) {
  const el = document.getElementById(side === "front" ? "discountIdFrontCaptureStatus" : "discountIdBackCaptureStatus");
  if (el) el.textContent = message || "No photo";
  const ready = validIdPhoto(getIdFile(side));
  const suffix = side === "front" ? "Front" : "Back";
  const state = document.getElementById("discountId"+suffix+"State");
  const tile = document.getElementById("discountId"+suffix+"Tile");
  if (state) state.textContent = ready ? "Ready" : "Required";
  tile?.setAttribute?.("data-ready", String(ready));
  renderIdPhotoPreview(side);
  syncIdEntryReadiness();
}
function releaseIdCameraStream() {
  if (idCameraStream) for (const track of idCameraStream.getTracks()) track.stop();
  idCameraStream = null;
  const video=document.getElementById("discountIdCameraPreview");
  if (video) video.srcObject=null;
}
function setIdCameraReview(review) {
  const video=document.getElementById("discountIdCameraPreview");
  const preview=document.getElementById("discountIdCapturedPreview");
  const guide=document.getElementById("discountIdCameraGuide");
  if (video) video.hidden=review;
  if (preview) preview.hidden=!review;
  if (guide) guide.hidden=review;
  for (const id of ["retakeDiscountIdPhoto","useDiscountIdPhoto"]) {
    const button=document.getElementById(id);
    if (button) button.hidden=!review;
  }
  for (const id of ["takeDiscountIdPhoto","cancelDiscountIdCamera"]) {
    const button=document.getElementById(id);
    if (button) button.hidden=review;
  }
}
function clearIdCameraShot() {
  if (idCameraShotUrl) URL.revokeObjectURL(idCameraShotUrl);
  idCameraShotUrl=null;
  idCameraShot=null;
  const preview=document.getElementById("discountIdCapturedPreview");
  preview?.removeAttribute?.("src");
  setIdCameraReview(false);
}
function stopIdCamera(closeDialog=true) {
  idCameraGeneration++;
  releaseIdCameraStream();
  clearIdCameraShot();
  idCameraSide = null;
  const take=document.getElementById("takeDiscountIdPhoto");
  if (take) take.disabled=true;
  const dialog=document.getElementById("discountIdCameraDialog");
  if(closeDialog && dialog?.open) dialog.close();
}
function setCapturedIdFile(side,file) {
  if(idControlsDisabled() || !idGuestDrafts.includes(capturedIdFiles))return false;
  if (!["front","back"].includes(side) || !validIdPhoto(file)) {
    idStatus("Use a clear JPG/PNG photo up to 3 MB. You can also upload a photo.", "error");
    return false;
  }
  capturedIdFiles[side]=file;
  capturedIdFiles.rejected=false;
  resetIdProcessingConsent();
  const input=document.getElementById(side==="front"?"discountIdFront":"discountIdBack");
  if(input)input.value="";
  idCaptureStatus(side,"Photo captured");
  syncBookingConsent();
  return true;
}
async function openIdCamera(side) {
  if (idControlsDisabled() || !idEntryOpen || !idGuestDrafts.includes(capturedIdFiles)) return;
  stopIdCamera();
  const dialog=document.getElementById("discountIdCameraDialog");
  const video=document.getElementById("discountIdCameraPreview");
  const status=document.getElementById("discountIdCameraStatus");
  const take=document.getElementById("takeDiscountIdPhoto");
  // Mobile native camera fallback when a live preview is not available.
  if (!navigator.mediaDevices?.getUserMedia || !dialog?.showModal || !video) {
    nativeCameraSide=side;
    const native=document.getElementById("discountIdNativeCamera");
    if (native) { native.value=""; native.click(); }
    return;
  }
  idCameraSide=side;
  setIdCameraReview(false);
  const generation=idCameraGeneration;
  const title=document.getElementById("discountIdCameraTitle");
  if (title) title.textContent="Take photo — "+side+" of ID";
  if(status)status.textContent="Waiting for camera permission…";
  dialog.showModal();
  try {
    const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}}});
    if (generation!==idCameraGeneration || !dialog.open) { for(const track of stream.getTracks()) track.stop(); return; }
    idCameraStream=stream;video.srcObject=stream;
    await video.play();
    if(generation!==idCameraGeneration || !dialog.open)return;
    if(status)status.textContent="Position your ID and take a clear photo.";
    if(take)take.disabled=false;
  } catch (_) {
    if (generation!==idCameraGeneration) return;
    stopIdCamera();
    idStatus("Camera unavailable or permission denied. Please allow camera access or upload the ID photo instead.", "error");
  }
}
function takeIdCameraPhoto() {
  const video=document.getElementById("discountIdCameraPreview");
  const status=document.getElementById("discountIdCameraStatus");
  const take=document.getElementById("takeDiscountIdPhoto");
  const side=idCameraSide;const generation=idCameraGeneration;
  if(!side || !idCameraStream || !video?.videoWidth || !video.videoHeight) {
    if(status)status.textContent="Wait for the camera preview, then try again.";
    return;
  }
  if(take)take.disabled=true;
  const scale=Math.min(1,1920/Math.max(video.videoWidth,video.videoHeight));
  const canvas=document.createElement("canvas");
  canvas.width=Math.round(video.videoWidth*scale);canvas.height=Math.round(video.videoHeight*scale);
  const ctx=canvas.getContext("2d");
  if(!ctx){if(take)take.disabled=false;return;}
  ctx.drawImage(video,0,0,canvas.width,canvas.height);
  canvas.toBlob(blob=>{
    canvas.width=0;canvas.height=0;
    if(generation!==idCameraGeneration || side!==idCameraSide)return;
    const shot=blob ? new File([blob],"id-"+side+".jpg",{type:"image/jpeg"}) : null;
    if(!validIdPhoto(shot)) {
      if(status)status.textContent="Photo could not be captured. Try again or upload a JPG/PNG.";
      if(take)take.disabled=false;return;
    }
    // Keep the capture only in memory for review. Nothing is submitted until
    // the guest chooses Use Photo and later explicitly requests recognition.
    clearIdCameraShot();
    idCameraShot=shot;
    idCameraShotUrl=URL.createObjectURL(shot);
    const preview=document.getElementById("discountIdCapturedPreview");
    if(preview)preview.src=idCameraShotUrl;
    releaseIdCameraStream();
    setIdCameraReview(true);
    const title=document.getElementById("discountIdCameraTitle");
    if(title)title.textContent="Review photo — "+side+" of ID";
    if(status)status.textContent="Is the ID clear and readable? Retake or use this photo.";
    document.getElementById("useDiscountIdPhoto")?.focus?.();
  },"image/jpeg",0.9);
}
function useIdCameraPhoto() {
  const side=idCameraSide;
  if(!side || !idCameraShot || getOnlinePaymentType()!=="full" || getPendingDraftPaymentType() || isSubmittingReservation || idScanBusy)return;
  if(setCapturedIdFile(side,idCameraShot)) {
    stopIdCamera();
    idStatus("Photo added. Prepare both sides of each ID, then recognize.");
  }
}
function retakeIdCameraPhoto() {
  const side=idCameraSide;
  if(side && !getPendingDraftPaymentType())void openIdCamera(side);
}
function setupIdCamera() {
  for(const side of ["front","back"]) {
    const suffix=side==="front"?"Front":"Back";
    document.getElementById("discountId"+suffix+"PhotoPreview")?.addEventListener("error",()=>{
      if(!idPhotoPreviews[side].url)return;
      clearIdPhotoPreview(side);
      const status=document.getElementById("discountId"+suffix+"CaptureStatus");
      if(status)status.textContent="Preview unavailable";
      idStatus("The "+side+" photo could not be previewed. Try another JPG/PNG image.","error");
    });
    document.getElementById("captureDiscountId"+suffix)?.addEventListener("click",()=>openIdCamera(side));
    document.getElementById("uploadDiscountId"+suffix)?.addEventListener("click",()=>{
      const input=document.getElementById("discountId"+suffix);
      if(input && !input.disabled)input.click();
    });
    document.getElementById("discountId"+suffix)?.addEventListener("change",e=>{
      const file=e.target.files?.[0];
      e.target.value="";
      if(idControlsDisabled() || !idGuestDrafts.includes(capturedIdFiles) || !file)return;
      if(!validIdPhoto(file)) {
        idStatus("Use a clear JPG/PNG photo up to 3 MB.", "error");
        return;
      }
      capturedIdFiles[side]=file;
      capturedIdFiles.rejected=false;
      resetIdProcessingConsent();
      idStatus("");
      idCaptureStatus(side,"Photo uploaded");
      syncBookingConsent();
    });
  }
  document.getElementById("takeDiscountIdPhoto")?.addEventListener("click",takeIdCameraPhoto);
  document.getElementById("closeDiscountIdCamera")?.addEventListener("click",()=>stopIdCamera());
  document.getElementById("cancelDiscountIdCamera")?.addEventListener("click",()=>stopIdCamera());
  document.getElementById("retakeDiscountIdPhoto")?.addEventListener("click",retakeIdCameraPhoto);
  document.getElementById("useDiscountIdPhoto")?.addEventListener("click",useIdCameraPhoto);
  document.getElementById("discountIdConsent")?.addEventListener("change",syncIdEntryReadiness);
  document.getElementById("onlineIdDiscountToggle")?.addEventListener("click",()=>{
    const body=document.getElementById("onlineIdDiscountBody");
    if(body)setIdDiscountExpanded(body.hidden);
  });
  document.getElementById("addDiscountIdGuest")?.addEventListener("click",addIdGuestDraft);
  const dialog=document.getElementById("discountIdCameraDialog");
  dialog?.addEventListener("cancel",e=>{e.preventDefault();stopIdCamera();});
  dialog?.addEventListener("close",()=>{if(!dialog.open)stopIdCamera(false);});
  document.getElementById("discountIdNativeCamera")?.addEventListener("change",e=>{
    const side=nativeCameraSide;nativeCameraSide=null;
    if(side && !idControlsDisabled() && idGuestDrafts.includes(capturedIdFiles) && e.target.files?.[0])setCapturedIdFile(side,e.target.files[0]);
    e.target.value="";
  });
  window.addEventListener("pagehide",()=>{stopIdCamera();clearIdFiles(false);onlineIdClaims=[];});
}
function getChargeableIdGuests() {
  if (!bookingDraft) return 0;
  const guests = Number(bookingDraft.guest_count || 0);
  return Math.max(0, guests - getTotalFreeEntrancePax(bookingDraft.items || [], guests));
}
function getIdDiscountPreview(entranceFee) {
  const pending = getPendingDraftPaymentType() === "full" ? readPendingPayPalReservation() : null;
  if (pending && Number.isFinite(pending.onlineDiscountAmount)) return pending.onlineDiscountAmount;
  const chargeable = getChargeableIdGuests();
  return chargeable ? Math.round(entranceFee / chargeable * Math.min(chargeable, onlineIdClaims.length) * .2 * 100) / 100 : 0;
}
function idStatus(message,kind="info") {
  const el = document.getElementById("discountIdStatus");
  if (el) {
    el.textContent = message;
    el.setAttribute?.("data-status",kind);
  }
}
function resetIdProcessingConsent(resetTerms=true) {
  const consent=document.getElementById("discountIdConsent");
  if(consent)consent.checked=false;
  const terms=document.getElementById("bookingTermsAccepted");
  if(terms && resetTerms)terms.checked=false;
}
function clearIdFiles(withBlank=true,resetTerms=true) {
  idScanGeneration++;
  for(const draft of idGuestDrafts){draft.front=null;draft.back=null;}
  idGuestDrafts=[];
  nextIdGuest=1;
  capturedIdFiles={guest:nextIdGuest++,front:null,back:null};
  if(withBlank)idGuestDrafts.push(capturedIdFiles);
  idEntryOpen=withBlank;
  idScanBusy=false;
  resetIdProcessingConsent(resetTerms);
  refreshIdEditor();
}
function idGuestLimit() {
  return Math.min(MAX_ONLINE_ID_CLAIMS,getChargeableIdGuests());
}
function readyIdDraft(draft) {
  return validIdPhoto(draft.front) && validIdPhoto(draft.back);
}
function hasUnrecognizedIdPhotos() {
  return getOnlinePaymentType()==="full" && !getPendingDraftPaymentType() &&
    idGuestDrafts.some(draft=>draft.front || draft.back);
}
function refreshIdEditor() {
  clearIdPhotoPreviews();
  nativeCameraSide=null;
  for (const id of ["discountIdFront","discountIdBack"]) {
    const input=document.getElementById(id);
    if(input)input.value="";
  }
  const heading=document.getElementById("activeDiscountIdGuest");
  if(heading)heading.textContent="Guest "+capturedIdFiles.guest+" • ID photos";
  for(const side of ["front","back"])idCaptureStatus(side,validIdPhoto(getIdFile(side))?"Photo added":"");
}
function selectIdGuestDraft(draft) {
  if(idControlsDisabled() || !idGuestDrafts.includes(draft))return;
  stopIdCamera();
  capturedIdFiles=draft;
  idEntryOpen=true;
  refreshIdEditor();
  if(draft.rejected)idStatus("Guest "+draft.guest+": "+(draft.rejectionMessage || "Please add new photos."),"error");
  else idStatus("");
  syncIdDiscountUI();
  document.getElementById("uploadDiscountIdFront")?.focus?.();
}
function addIdGuestDraft() {
  if(idControlsDisabled() || onlineIdClaims.length+idGuestDrafts.length>=idGuestLimit())return;
  const draft={guest:nextIdGuest++,front:null,back:null};
  idGuestDrafts.push(draft);
  resetIdProcessingConsent();
  idStatus("");
  selectIdGuestDraft(draft);
  syncBookingConsent();
}
function removeIdGuestDraft(draft) {
  if(idControlsDisabled() || !idGuestDrafts.includes(draft))return;
  stopIdCamera();
  draft.front=null;draft.back=null;
  idGuestDrafts=idGuestDrafts.filter(item=>item!==draft);
  if(capturedIdFiles===draft){
    capturedIdFiles=idGuestDrafts[0] || {guest:nextIdGuest,front:null,back:null};
    refreshIdEditor();
  }
  idEntryOpen=idGuestDrafts.length>0;
  resetIdProcessingConsent();
  idStatus("");
  syncBookingConsent();
  document.getElementById("addDiscountIdGuest")?.focus?.();
}
function renderIdGuestDrafts() {
  const rows=document.getElementById("discountIdGuestDrafts");
  const count=document.getElementById("discountIdGuestCount");
  if(count)count.textContent=onlineIdClaims.length+" recognized · "+idGuestLimit()+" maximum";
  if(!rows)return;
  rows.textContent="";
  for(const draft of idGuestDrafts){
    const row=document.createElement("div");
    row.className="discount-id-draft-row";
    const edit=document.createElement("button");
    edit.type="button";
    edit.className="discount-id-draft-select";
    edit.setAttribute("aria-pressed",String(draft===capturedIdFiles));
    edit.disabled=idControlsDisabled();
    edit.textContent="Guest "+draft.guest+" · "+(readyIdDraft(draft)?"Ready":draft.front || draft.back?"1 of 2 photos":draft.rejected?"Needs new photos":"No photos");
    if(draft.rejected && draft.rejectionMessage)edit.title=draft.rejectionMessage;
    edit.addEventListener("click",()=>selectIdGuestDraft(draft));
    const remove=document.createElement("button");
    remove.type="button";
    remove.className="discount-id-remove";
    remove.textContent="Remove";
    remove.disabled=idControlsDisabled();
    remove.setAttribute("aria-label","Remove unrecognized guest "+draft.guest);
    remove.addEventListener("click",()=>removeIdGuestDraft(draft));
    row.appendChild(edit);row.appendChild(remove);
    if(draft.rejected && draft.rejectionMessage){
      const detail=document.createElement("small");
      detail.className="discount-id-draft-error";
      detail.textContent=draft.rejectionMessage;
      row.appendChild(detail);
    }
    rows.appendChild(row);
  }
}
function setIdDiscountExpanded(expanded) {
  const body=document.getElementById("onlineIdDiscountBody");
  const toggle=document.getElementById("onlineIdDiscountToggle");
  const text=document.getElementById("onlineIdDiscountToggleText");
  if(body)body.hidden=!expanded;
  toggle?.setAttribute?.("aria-expanded",String(expanded));
  if(text)text.textContent=expanded?"Hide ▴":"Apply ▾";
}
function idControlsDisabled() {
  return getOnlinePaymentType()!=="full" || Boolean(getPendingDraftPaymentType()) || idScanBusy || checkoutInitializing || isSubmittingReservation;
}
function syncIdEntryReadiness() {
  const scan=document.getElementById("scanDiscountId");
  if(!scan)return;
  const ready=idGuestDrafts.length>0 && idGuestDrafts.every(readyIdDraft) &&
    document.getElementById("discountIdConsent")?.checked === true;
  const count=idGuestDrafts.length;
  scan.disabled=idControlsDisabled() || !ready || onlineIdClaims.length+count>idGuestLimit();
  scan.textContent=idScanBusy?"Recognizing IDs...":count>1?"Recognize "+count+" IDs":"Recognize ID";
  scan.setAttribute?.("aria-busy",String(idScanBusy));
}
function syncIdDiscountUI() {
  const section = document.getElementById("onlineIdDiscountSection");
  if (!section) return;
  const full = getOnlinePaymentType() === "full";
  section.hidden = !full;
  section.style.display = full ? "" : "none";
  const locked = Boolean(getPendingDraftPaymentType());
  const disabled = idControlsDisabled();
  const limit=idGuestLimit();
  const roomForMore=onlineIdClaims.length<limit;
  if(!full || locked || !roomForMore || !idEntryOpen || idScanBusy)clearIdPhotoPreviews();
  const entry=document.getElementById("discountIdEntry");
  const editor=document.getElementById("discountIdGuestEditor");
  const actions=document.getElementById("discountIdBatchActions");
  const help=document.getElementById("discountIdUploadHelp");
  const noCharge=document.getElementById("discountIdNoCharge");
  const queue=document.getElementById("discountIdQueuePanel");
  const add=document.getElementById("addDiscountIdGuest");
  const unfinished=document.getElementById("discountIdUnrecognizedHint");
  if(unfinished)unfinished.hidden=!hasUnrecognizedIdPhotos();
  if(help)help.hidden=locked || !limit;
  if(noCharge)noCharge.hidden=locked || limit>0;
  if(queue)queue.hidden=locked || !limit;
  if(entry)entry.hidden=locked || !roomForMore || !idEntryOpen;
  if(editor)editor.hidden=!idEntryOpen;
  if(actions)actions.hidden=locked || !roomForMore || !idGuestDrafts.length;
  if(add){add.hidden=locked || !limit;add.disabled=disabled || onlineIdClaims.length+idGuestDrafts.length>=limit;}
  for (const id of ["discountIdFront","discountIdBack","discountIdConsent","captureDiscountIdFront","captureDiscountIdBack","uploadDiscountIdFront","uploadDiscountIdBack"]) {
    const input = document.getElementById(id);
    if (input) input.disabled = disabled || !roomForMore || !idEntryOpen;
  }
  if(!locked && limit)renderIdGuestDrafts();
  syncIdEntryReadiness();
  const list = document.getElementById("recognizedDiscountIds");
  const results=document.getElementById("recognizedDiscountSummary");
  const count=document.getElementById("recognizedDiscountTotal");
  const pwdCount=document.getElementById("recognizedPwdCount");
  const seniorCount=document.getElementById("recognizedSeniorCount");
  const pwd=onlineIdClaims.filter(claim=>claim.kind==="pwd").length;
  const senior=onlineIdClaims.filter(claim=>claim.kind==="senior").length;
  if(results)results.hidden=!full || locked || !onlineIdClaims.length;
  if(count)count.textContent=String(pwd+senior);
  if(pwdCount)pwdCount.textContent=String(pwd);
  if(seniorCount)seniorCount.textContent=String(senior);
  if (!list) return;
  list.textContent = "";
  if (locked) {
    const pending = readPendingPayPalReservation();
    list.textContent = "Payment already created. Recognized ID discounts: " + (Number(pending?.onlineClaimCount) || 0);
    return;
  }
  if(!full)return;
  const ordered=onlineIdClaims.map((claim,index)=>({claim,guest:claim.guest ?? index+1})).sort((a,b)=>a.guest-b.guest);
  ordered.forEach(({claim,guest}) => {
    const row = document.createElement("div");
    row.className="discount-id-claim";
    const label=document.createElement("div");
    label.className="discount-id-claim-label";
    const heading=document.createElement("strong");
    heading.textContent="Guest "+guest;
    const category=document.createElement("small");
    category.textContent=(claim.kind==="senior"?"Senior Citizen":"PWD")+" ID recognized";
    label.appendChild(heading);
    label.appendChild(category);
    const discount=document.createElement("span");
    discount.className="discount-id-claim-badge";
    discount.textContent="20% off";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className="discount-id-remove";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label","Remove ID discount for guest "+guest);
    remove.disabled = disabled;
    remove.addEventListener("click", () => {
      if (idControlsDisabled() || !onlineIdClaims.includes(claim)) return;
      onlineIdClaims=onlineIdClaims.filter(item=>item!==claim);
      // Remove only the signed claim; new photos are added explicitly with Add Guest ID.
      idStatus("");
      const terms = document.getElementById("bookingTermsAccepted");
      if (terms) terms.checked = false;
      renderDraftSummary();
      syncBookingConsent();
    });
    row.appendChild(label);
    row.appendChild(discount);
    row.appendChild(remove);
    list.appendChild(row);
  });
}
async function scanOnlineEntranceId() {
  if (idControlsDisabled()) return;
  if (!document.getElementById("discountIdConsent")?.checked) return idStatus("Please consent to ID processing first.", "error");
  if (!idGuestDrafts.length || !idGuestDrafts.every(readyIdDraft))
    return idStatus("Add both JPG/PNG photos for every guest ID, or remove unfinished guests.", "error");
  onlineIdClaims = onlineIdClaims.filter(c => c.expiresAt > Date.now());
  if (onlineIdClaims.length+idGuestDrafts.length>idGuestLimit())
    return idStatus("The number of IDs exceeds the chargeable guest or online claim limit.", "error");
  stopIdCamera();
  const generation=++idScanGeneration;
  const drafts=[...idGuestDrafts];
  idScanBusy = true;
  clearIdPhotoPreviews();
  resetIdProcessingConsent();
  syncBookingConsent();
  let success=0,failed=0,paused=false,lastRejected="";
  try {
    const authorization=getSignedCheckoutAuthorization();
    // Use the existing signed, single-pair endpoint sequentially. Every request
    // includes all earlier recognized claims, so duplicate-person rules still apply.
    for(let i=0;i<drafts.length;i++){
      if(generation!==idScanGeneration)return;
      const draft=drafts[i];
      if(onlineIdClaims.some(claim=>claim.expiresAt<=Date.now())){
        paused=true;idStatus("Recognition paused. An earlier ID claim expired. Remove it and scan again.","error");break;
      }
      idStatus("Recognizing ID "+(i+1)+" of "+drafts.length+" (Guest "+draft.guest+")...");
      try{
        const form = new FormData();
        form.append("front", draft.front);
        form.append("back", draft.back);
        form.append("payment_type", "full");
        form.append("consent", "true");
        form.append("existing_claims", JSON.stringify(onlineIdClaims.map(c => c.token)));
        const response=await fetch(API_BASE+"/bookings/entrance-id/recognize",{
          method:"POST",headers:{Authorization:authorization,Accept:"application/json"},body:form
        });
        const data=await safeReadJson(response);
        if(generation!==idScanGeneration)return;
        if(!response.ok){
          // Only a rejected photo pair is cleared. Rate limits, authentication or
          // provider failures pause the batch with unprocessed photos in memory.
          if(response.status===400 || response.status===409){
            const side=data?.photo_side;
            const sideSpecific=["ID_IMAGE_INVALID","ID_PHOTO_UNREADABLE","ID_UNSUPPORTED_TYPE","ID_BACK_NOT_RECOGNIZED"].includes(data?.error_code);
            if(sideSpecific && ["front","back"].includes(side))draft[side]=null;
            else {draft.front=null;draft.back=null;}
            draft.rejected=true;
            draft.rejectionMessage=String(data?.message || "ID not recognized.").slice(0,240);
            failed++;
            lastRejected="Guest "+draft.guest+": "+draft.rejectionMessage;
            idStatus(lastRejected,"error");
            continue;
          }
          paused=true;
          idStatus("Recognition paused after "+success+" ID(s). "+(data?.message || "Please try again later."),"error");
          break;
        }
        if(!data?.claim_token || !["senior","pwd"].includes(data.discount_type) || !Number.isFinite(data.expires_at)){
          paused=true;
          idStatus("Recognition paused. ID recognition is temporarily unavailable.","error");
          break;
        }
        onlineIdClaims.push({token:data.claim_token,kind:data.discount_type,expiresAt:data.expires_at,guest:draft.guest});
        draft.front=null;draft.back=null;
        idGuestDrafts=idGuestDrafts.filter(item=>item!==draft);
        success++;
      }catch(error){
        if(generation!==idScanGeneration)return;
        paused=true;
        idStatus("Recognition paused after "+success+" ID(s). Please try again later.","error");
        break;
      }
    }
    if(!paused)idStatus(failed?(drafts.length===1?lastRejected:success+" recognized; "+failed+" ID(s) need new photos. "+lastRejected):success+" ID(s) recognized. The 20% entrance discount has been included in your estimate.",failed?"error":"success");
  }catch(error){
    if(generation===idScanGeneration)idStatus(error.message || "Recognition temporarily unavailable.","error");
  }finally{
    if(generation===idScanGeneration){
      capturedIdFiles=idGuestDrafts[0] || {guest:nextIdGuest,front:null,back:null};
      idEntryOpen=idGuestDrafts.length>0;
      idScanBusy=false;
      refreshIdEditor();
      renderDraftSummary();
      syncBookingConsent();
    }
  }
}
function getOnlinePaymentType() {
  return document.getElementById("onlinePaymentType")?.value === "full" ? "full" : "downpayment";
}
function getPendingDraftPaymentType() {
  const pending = readPendingPayPalReservation();
  if (!bookingDraft || !pending?.bookingId) return null;
  if (pending.draftSignature === getPayPalDraftSignature("full")) return "full";
  if (pending.draftSignature === getPayPalDraftSignature("downpayment")) return "downpayment";
  return null;
}
function restorePendingPaymentType() {
  const select = document.getElementById("onlinePaymentType");
  const type = getPendingDraftPaymentType();
  if (select && type) select.value = type;
}
function syncPaymentOptionCards() {
  const select=document.getElementById("onlinePaymentType");
  if(!select)return;
  for(const [id,type] of [["paymentOptionDownpayment","downpayment"],["paymentOptionFull","full"]]) {
    const radio=document.getElementById(id);
    if(radio){radio.checked=select.value===type;radio.disabled=select.disabled;}
  }
}
function setupPaymentOptionCards() {
  const select=document.getElementById("onlinePaymentType");
  if(!select)return;
  for(const [id,type] of [["paymentOptionDownpayment","downpayment"],["paymentOptionFull","full"]]) {
    document.getElementById(id)?.addEventListener("change",event=>{
      if(!event.target.checked || select.disabled){syncPaymentOptionCards();return;}
      select.value=type;
      select.dispatchEvent(new Event("change",{bubbles:true}));
    });
  }
  syncPaymentOptionCards();
}
function syncBookingConsent() {
  const terms = document.getElementById("bookingTermsAccepted");
  const button = document.getElementById("paypalButton");
  const hint = document.getElementById("bookingConsentHint");
  if (terms) terms.disabled = isSubmittingReservation || checkoutInitializing || idScanBusy;
  const note=document.getElementById("paymentReminderNote");
  if(note)note.disabled=isSubmittingReservation || checkoutInitializing;
  const paymentType = document.getElementById("onlinePaymentType");
  if (paymentType) paymentType.disabled = isSubmittingReservation || checkoutInitializing || idScanBusy || Boolean(getPendingDraftPaymentType());
  syncPaymentOptionCards();
  if (button) {
    button.hidden = idScanBusy || hasUnrecognizedIdPhotos() || !paypalReady || !bookingTermsAccepted() || paymentHoldEnded();
    button.setAttribute("aria-disabled", String(isSubmittingReservation || idScanBusy || hasUnrecognizedIdPhotos() || !bookingTermsAccepted() || paymentHoldEnded()));
  }
  if (hint) hint.hidden = bookingTermsAccepted();
  const placeholder = document.getElementById("paypalConsentPlaceholder");
  if (placeholder) placeholder.hidden = paypalReady && bookingTermsAccepted() && !hasUnrecognizedIdPhotos();
  syncIdDiscountUI();
}
function setCheckoutBusy(value) {
  isSubmittingReservation = value;
  syncBookingConsent();
}

// Reservation creation and initial PayPal calls require the Customer's
// signed session. Never rely on bookingDraft.user_id for authorization.
function getSignedCheckoutAuthorization() {
  const token = sessionStorage.getItem("customerToken");
  if (!token || !/^cus1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) {
    throw new Error("Your secure Customer session is missing. Please log in again.");
  }
  return "Bearer " + token;
}

// ============================================================
// SECTION 1: Page startup
// ============================================================

document.addEventListener("DOMContentLoaded", async () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login first.");
    window.location.href = "../authHTML/login.html";
    return;
  }

  if (user.role === "admin" || user.role === "staff") {
    window.location.href = "../adminHTML/admin.html";
    return;
  }

  setupLogout();
  setupQrModal();
  setPayPalStatus("Loading reservation details...", "info", true);
  await loadAccommodations();
  checkoutInitializing=false;
  loadDraft();
  restorePendingPaymentType();
  renderDraftSummary();
  document.getElementById("onlinePaymentType")?.addEventListener("change", () => {
    restorePendingPaymentType();
    if (getOnlinePaymentType() !== "full") {
      onlineIdClaims = [];
      idEntryOpen=true;
      stopIdCamera();
      clearIdFiles();
      idStatus("");
      const consent = document.getElementById("discountIdConsent");
      if (consent) consent.checked = false;
    } else {
      setIdDiscountExpanded(true);
    }
    const terms = document.getElementById("bookingTermsAccepted");
    if (terms) terms.checked = false;
    renderDraftSummary();
    syncBookingConsent();
  });
  setupPaymentOptionCards();
  setupIdCamera();
  document.getElementById("scanDiscountId")?.addEventListener("click",scanOnlineEntranceId);
  setupPaymentForm();
  document.getElementById("bookingTermsAccepted")?.addEventListener("change", syncBookingConsent);
  syncBookingConsent();
  updateQrPlaceholder();
  updatePaymentReferenceUI();
  updatePaymentMethodUI();
});

// ============================================================
// SECTION 2: Logout
// ============================================================

function setupLogout() {
  const logoutBtns = [
    document.getElementById("logoutBtn"),
    document.getElementById("mobileLogoutBtn"),
  ].filter(Boolean);

  logoutBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("user");
      sessionStorage.removeItem("customerToken");

      if (typeof showToast === "function") {
        showToast("Logged out successfully.", "success");
      } else {
        alert("Logged out successfully.");
      }

      setTimeout(() => {
        window.location.href = "../authHTML/login.html";
      }, 700);
    });
  });
}

// ============================================================
// SECTION 3: QR modal
// ============================================================

function setupQrModal() {
  const openBtn = document.getElementById("openQrModalBtn");
  const closeBtn = document.getElementById("closeQrModalBtn");
  const modal = document.getElementById("qrPaymentModal");

  if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
      updateQrPlaceholder();
      modal.classList.add("show");
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("show");
    });
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.classList.remove("show");
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal) {
      modal.classList.remove("show");
    }
  });
}

// ============================================================
// SECTION 4: Load accommodations
// ============================================================

async function loadAccommodations() {
  try {
    const {response,data}=await window.ArvicLoading.requestJson(`${API_BASE}/rooms/available`);

    if (!response.ok) {
      throw new Error(data.message || "Failed to load accommodations.");
    }

    availableAccommodations = Array.isArray(data) ? data : data.rooms || [];
  } catch (error) {
    console.error("loadAccommodations error:", error);
    showMessage(error.message || "Failed to load accommodations.", "error");
  }
}

// ============================================================
// SECTION 5: Load booking draft
// ============================================================

function loadDraft() {
  const raw = sessionStorage.getItem(BOOKING_DRAFT_KEY);

  if (!raw) {
    alert(
      "No reservation draft found. Please fill up the reservation form first.",
    );
    window.location.href = "booking.html";
    return;
  }

  try {
    bookingDraft = JSON.parse(raw);
  } catch (error) {
    console.error("loadDraft error:", error);
    alert("Reservation draft is invalid. Please start again.");
    window.location.href = "booking.html";
  }
}

// ============================================================
// SECTION 6: Accommodation and slot helpers
// ============================================================

function getAccommodationById(id) {
  return (
    availableAccommodations.find((item) => Number(item.id) === Number(id)) ||
    null
  );
}

function getSlotOptions(accommodation) {
  if (!accommodation) return [];

  const category = String(accommodation.category_name || "").toLowerCase();

  const isRoom = category.includes("room");
  const isCottage =
    category.includes("cottage") ||
    category.includes("shade") ||
    category.includes("hut");
  const isFunction =
    category.includes("function") ||
    category.includes("pavilion");

  let dayStart = "08:00:00";
  let dayEnd = "18:00:00";
  let nightStart = "20:00:00";
  let nightEnd = "06:00:00";
  let dayExtendedEnd = "06:00:00";
  let nightExtendedEnd = "18:00:00";
  let extendedLabel = "23 Hours";

  if (isRoom) {
    dayStart = "07:00:00";
    dayEnd = "17:00:00";
    nightStart = "19:00:00";
    nightEnd = "05:00:00";
    dayExtendedEnd = "05:00:00";
    nightExtendedEnd = "17:00:00";
    extendedLabel = "22 Hours";
  } else if (isCottage) {
    dayStart = "06:00:00";
    dayEnd = "17:00:00";
    nightStart = "18:00:00";
    nightEnd = "05:00:00";
    dayExtendedEnd = "05:00:00";
    nightExtendedEnd = "17:00:00";
    extendedLabel = "23 Hours";
  } else if (isFunction) {
    dayStart = "08:00:00";
    dayEnd = "18:00:00";
    nightStart = "20:00:00";
    nightEnd = "06:00:00";
    dayExtendedEnd = "06:00:00";
    nightExtendedEnd = "18:00:00";
    extendedLabel = "23 Hours";
  }

  return [
    {
      value: "day_tour",
      label: "Day Tour",
      price: Number(accommodation.day_price || 0),
      start: dayStart,
      end: dayEnd,
    },
    {
      value: "night",
      label: "Night",
      price: Number(accommodation.overnight_price || 0),
      start: nightStart,
      end: nightEnd,
    },
    {
      value: "day_extended",
      label: `Day ${extendedLabel}`,
      price: Number(accommodation.extended_price || 0),
      start: dayStart,
      end: dayExtendedEnd,
    },
    {
      value: "night_extended",
      label: `Night ${extendedLabel}`,
      price: Number(accommodation.extended_price || 0),
      start: nightStart,
      end: nightExtendedEnd,
    },
  ];
}

function getStayDuration(item) {
  return Math.max(1, Math.min(5, Number(item?.stay_duration || 1)));
}

function isLongStaySlot(slotType) {
  return ["day_extended", "night_extended"].includes(String(slotType || ""));
}

function isOvernightStyleSlot(slotType) {
  // Final entrance-fee rule:
  // Day Tour and Day 22/23 Hours use DAY entrance rates.
  // Only Night and Night 22/23 Hours use OVERNIGHT entrance rates.
  return ["night", "night_extended"].includes(String(slotType || ""));
}

// ============================================================
// SECTION 7: Render draft summary and payment breakdown
// ============================================================

// Builds the readable reservation and payment breakdown from the customer's draft.
// The backend independently checks prices, dates and payment details on submission.
function renderDraftSummary() {
  if (!bookingDraft) return;

  const summaryList = document.getElementById("reservationSummaryList");
  if (!summaryList) return;

  const items = Array.isArray(bookingDraft.items) ? bookingDraft.items : [];
  let accommodationTotal = 0;

  summaryList.innerHTML = items
    .map((item, index) => {
      const accommodation = getAccommodationById(item.accommodation_id);

      if (!accommodation) {
        return `
          <div class="summary-item">
            <strong>Accommodation Item ${index + 1}</strong><br />
            Selected accommodation is unavailable or missing.
          </div>
        `;
      }

      const slotType = String(item.slot_type || "").toLowerCase();

      const slot = getSlotOptions(accommodation).find((s) => {
        return s.value === slotType;
      });

      const stayDuration = isLongStaySlot(slotType) ? getStayDuration(item) : 1;
      const slotPrice = Number(slot?.price || 0);
      const itemTotal = slotPrice * stayDuration;
      accommodationTotal += itemTotal;

      const checkOutDate = calculateCheckOutDate(
        item.check_in_date,
        slot?.start,
        slot?.end,
        stayDuration,
      );

      const durationLabel = isLongStaySlot(slotType)
        ? `${stayDuration} ${stayDuration === 1 ? "day" : "days"}`
        : "Fixed schedule only";

      return `
        <div class="summary-item">
          <div class="checkout-summary-item-head">
            <strong>${escapeHtml(accommodation.name)}</strong>
            <span class="checkout-summary-price">₱${formatMoney(itemTotal)}</span>
          </div>
          <div class="checkout-summary-meta">${escapeHtml(accommodation.category_name)} · ${escapeHtml(slot?.label || "-")}</div>
          <div class="checkout-summary-dates">
            <div><span>Check-in</span><strong>${formatDateDisplay(item.check_in_date)}</strong><span>${formatTimeDisplay(slot?.start)}</span></div>
            <div><span>Check-out</span><strong>${formatDateDisplay(checkOutDate)}</strong><span>${formatTimeDisplay(slot?.end)}</span></div>
          </div>
          <div class="checkout-summary-meta">Stay Duration: ${escapeHtml(durationLabel)} · Max Capacity: ${accommodation.max_capacity || 0} guest(s)${isLongStaySlot(slotType) ? ` · ₱${formatMoney(slotPrice)} × ${stayDuration}` : ""}</div>
        </div>
      `;
    })
    .join("");

  const isFull = getOnlinePaymentType() === "full";
  const pending = getPendingDraftPaymentType() === getOnlinePaymentType() ? readPendingPayPalReservation() : null;
  if (pending && Number.isFinite(pending.accommodationTotal)) accommodationTotal = pending.accommodationTotal;
  const entranceFee = pending && Number.isFinite(pending.estimatedEntranceFee) ? pending.estimatedEntranceFee : getEstimatedEntranceFee();
  // For a held reservation, use its server-confirmed snapshot, not edited catalog prices.
  const entranceBreakdown = getEntranceBreakdown(pending, entranceFee);
  renderEntranceBreakdown(entranceBreakdown, isFull);
  const downpayment = accommodationTotal * 0.5;
  const discount = isFull ? getIdDiscountPreview(entranceFee) : 0;
  const netEntranceFee = Math.max(0, entranceFee - discount);
  const discountRow = document.getElementById("paymentDiscountRow");
  if (discountRow) { discountRow.hidden = !isFull; discountRow.style.display = isFull ? "" : "none"; }
  const remainingRow=document.getElementById("paymentRemainingRow");
  if(remainingRow)remainingRow.hidden=isFull;
  const discountAmount = document.getElementById("paymentDiscountAmount");
  if (discountAmount) discountAmount.textContent = "−₱" + formatMoney(discount);
  const remaining = isFull ? 0 : accommodationTotal - downpayment;
  const onsiteEntrance = isFull ? 0 : entranceFee;
  currentDownpaymentAmount = downpayment;
  currentCheckoutAmount = isFull ? accommodationTotal + netEntranceFee : downpayment;
  const dueLabel = document.getElementById("paymentDueLabel");
  if (dueLabel) dueLabel.textContent = isFull ? "Full payment due now (100%)" : "Downpayment due now (50%)";

  const copy = document.getElementById("paypalPaymentCopy");
  if (copy) copy.textContent = isFull
    ? "Pay the full accommodation price and estimated initial entrance fee now. Actual guest adjustments and additional charges are finalized onsite."
    : "Pay the 50% accommodation downpayment now. Remaining accommodation balance, entrance fees and other charges are settled onsite.";

  document.getElementById("paymentAccommodationTotal").textContent =
    `₱${formatMoney(accommodationTotal)}`;

  document.getElementById("paymentDownpayment").textContent =
    `₱${formatMoney(currentCheckoutAmount)}`;

  document.getElementById("paymentRemaining").textContent =
    `₱${formatMoney(remaining)}`;

  document.getElementById("paymentEntranceFee").textContent =
    `₱${formatMoney(entranceFee)}`;

  document.getElementById("paymentFrontDeskReminder").textContent =
    `₱${formatMoney(remaining + onsiteEntrance)}`;

  const paypalDownpaymentAmount = document.getElementById(
    "paypalDownpaymentAmount",
  );

  if (paypalDownpaymentAmount) {
    paypalDownpaymentAmount.textContent = `₱${formatMoney(currentCheckoutAmount)}`;
  }

  updateQrPlaceholder();
}

// ============================================================
// SECTION 8: Entrance fee estimate
// ============================================================

function getDraftEntranceBreakdown() {
  if (!bookingDraft) return null;

  const guestCount = Number(bookingDraft.guest_count || 0);
  const entranceType = bookingDraft.entrance_type || "pool_beach";
  const items = Array.isArray(bookingDraft.items) ? bookingDraft.items : [];

  const hasOvernightStyle = items.some((item) => {
    return isOvernightStyleSlot(item.slot_type);
  });

  const totalFreeEntrancePax = getTotalFreeEntrancePax(items, guestCount);
  const chargeableGuests = Math.max(guestCount - totalFreeEntrancePax, 0);

  const rate =
    entranceType === "beach_only"
      ? hasOvernightStyle
        ? 200
        : 150
      : hasOvernightStyle
        ? 300
        : 250;

  return { guestCount, freeGuests: totalFreeEntrancePax, chargeableGuests, rate,
    entranceFee: chargeableGuests * rate };
}

function getEstimatedEntranceFee() {
  return getDraftEntranceBreakdown()?.entranceFee ?? 0;
}

function getEntranceBreakdown(pending, entranceFee) {
  if (!pending) {
    const items = Array.isArray(bookingDraft?.items) ? bookingDraft.items : [];
    // Do not present a fabricated free-entrance count for a missing catalog item.
    if (!items.length || items.some(item => !getAccommodationById(item.accommodation_id))) return null;
    return getDraftEntranceBreakdown();
  }
  const { totalFreeEntrancePax: freeGuests, chargeableEntranceGuests: chargeableGuests, entranceRate: rate } = pending;
  const guestCount = Number(bookingDraft?.guest_count || 0);
  // Old pending checkouts have no snapshot. Their saved entrance total remains
  // visible, but avoid inventing a deduction after catalog changes.
  if (![freeGuests, chargeableGuests, guestCount].every(n => Number.isSafeInteger(n) && n >= 0) ||
      !Number.isFinite(rate) || rate <= 0 || freeGuests + chargeableGuests !== guestCount ||
      Math.abs(chargeableGuests * rate - entranceFee) > 0.005) return null;
  return { guestCount, freeGuests, chargeableGuests, rate, entranceFee };
}

function renderEntranceBreakdown(quote, isFull) {
  for (const id of ["paymentEntranceGrossRow", "paymentFreeEntranceRow"]) {
    const row = document.getElementById(id);
    if (row) row.hidden = !quote;
  }
  const label = document.getElementById("paymentEntranceLabel");
  if (label) {
    const count = quote ? ` · ${quote.chargeableGuests} chargeable guest(s)` : "";
    label.textContent = (isFull ? "Estimated entrance fee before ID discount" : "Estimated entrance fee (onsite)") + count;
  }
  if (!quote) return;
  const { guestCount, freeGuests, rate } = quote;
  document.getElementById("paymentEntranceGrossLabel").textContent =
    `Entrance fee (${guestCount} guest(s) × ₱${formatMoney(rate)})`;
  document.getElementById("paymentEntranceGross").textContent = `₱${formatMoney(guestCount * rate)}`;
  document.getElementById("paymentFreeEntranceLabel").textContent = `Included free entrance (${freeGuests} guest(s))`;
  document.getElementById("paymentFreeEntranceAmount").textContent = `−₱${formatMoney(freeGuests * rate)}`;
}

function getTotalFreeEntrancePax(items, guestCount) {
  let total = 0;

  items.forEach((item) => {
    const accommodation = getAccommodationById(item.accommodation_id);
    if (!accommodation) return;

    total += Number(accommodation.free_entrance_pax || 0);
  });

  return Math.min(total, Number(guestCount || 0));
}

// ============================================================
// SECTION 9: Payment reference number helpers
// ============================================================

function normalizeReferenceNumber(value) {
  return String(value || "").replace(/\D/g, "");
}

function getReferenceMaxDigits(method) {
  const cleanMethod = String(method || "").toLowerCase();
  return cleanMethod === "gcash" ? 13 : 30;
}

function formatReferenceNumberForDisplay(value, method) {
  const maxDigits = getReferenceMaxDigits(method);
  const digits = normalizeReferenceNumber(value).slice(0, maxDigits);
  const groups = digits.match(/.{1,4}/g) || [];

  return groups.join("-");
}

function validateReferenceNumberByMethod(referenceNumber, method) {
  const cleanMethod = String(method || "").toLowerCase();
  const digits = normalizeReferenceNumber(referenceNumber);

  if (cleanMethod === "gcash") {
    return {
      valid: /^\d{13}$/.test(digits),
      message: "GCash reference number must be exactly 13 digits.",
      digits,
    };
  }

  if (cleanMethod === "paymaya") {
    return {
      valid: /^\d{6,30}$/.test(digits),
      message:
        "Maya / PayMaya reference number must be numbers only, 6 to 30 digits.",
      digits,
    };
  }

  return {
    valid: true,
    message: "",
    digits,
  };
}

// ============================================================
// SECTION 10: Payment form setup
// ============================================================

function setupPaymentForm() {
  const paymentMethod = document.getElementById("paymentMethod");
  const paymentProof = document.getElementById("paymentProof");
  const paymentReference = document.getElementById("paymentReference");
  const paymentForm = document.getElementById("paymentForm");

  if (paymentMethod) {
    paymentMethod.addEventListener("change", () => {
      updateQrPlaceholder();
      updatePaymentReferenceUI();
      updatePaymentMethodUI();
    });
  }

  if (paymentReference) {
    paymentReference.addEventListener("input", () => {
      paymentReference.value = formatReferenceNumberForDisplay(
        paymentReference.value,
        paymentMethod?.value || "gcash",
      );
    });

    paymentReference.addEventListener("paste", () => {
      setTimeout(() => {
        paymentReference.value = formatReferenceNumberForDisplay(
          paymentReference.value,
          paymentMethod?.value || "gcash",
        );
      }, 0);
    });
  }

  if (paymentProof) {
    paymentProof.addEventListener("change", updateProofPreview);
  }

  const submitReservationBtn = document.getElementById("submitReservationBtn");

  if (paymentForm) {
    paymentForm.setAttribute("novalidate", "novalidate");
    paymentForm.setAttribute("onsubmit", "return false;");

    paymentForm.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation?.();
        submitReservation(event);
        return false;
      },
      true,
    );
  }

  if (submitReservationBtn) {
    submitReservationBtn.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation?.();
        submitReservation(event);
        return false;
      },
      true,
    );
  }
}

// ============================================================
// SECTION 11: QR payment box
// ============================================================

function updateQrPlaceholder() {
  const method = document.getElementById("paymentMethod")?.value || "gcash";
  const box = document.getElementById("qrPlaceholderBox");
  const qrMethodPreview = document.getElementById("qrMethodPreview");

  const details = PAYMENT_DETAILS[method] || PAYMENT_DETAILS.gcash;

  if (qrMethodPreview) {
    qrMethodPreview.textContent = `Selected method: ${details.label}`;
  }

  if (!box) return;

  box.innerHTML = `
    <div class="qr-payment-badge">${escapeHtml(details.label)} Selected</div>

    <img
      src="${escapeHtml(details.qrImage)}"
      alt="${escapeHtml(details.label)} QR Code"
      onerror="this.src='../images/no-image.jpg'"
    />

    <div class="qr-payment-title">${escapeHtml(details.label)} Payment</div>

    <p class="qr-payment-detail">
      <strong>Account Name:</strong><br />
      ${escapeHtml(details.accountName)}
    </p>

    <p class="qr-payment-detail">
      <strong>Account Number:</strong><br />
      ${escapeHtml(details.accountNumber)}
    </p>

    <div class="qr-payment-amount">
      Amount to Pay: ₱${formatMoney(currentDownpaymentAmount)}
    </div>

    <div class="qr-payment-reminder">
      Scan the QR code using your selected payment app.
      After payment, enter your reference number and upload the transaction screenshot.
      Your reservation will remain pending until admin verifies your proof.
    </div>
  `;
}

function updatePaymentReferenceUI() {
  const method = document.getElementById("paymentMethod")?.value || "gcash";
  const referenceInput = document.getElementById("paymentReference");
  const helpText = document.getElementById("paymentReferenceHelp");

  if (method === "paypal") {
    if (referenceInput) {
      referenceInput.value = "";
      referenceInput.placeholder = "Not required for PayPal";
      referenceInput.removeAttribute("required");
    }

    if (helpText) {
      helpText.textContent =
        "PayPal payments are verified automatically. No reference number is required.";
    }

    return;
  }

  if (referenceInput) {
    referenceInput.placeholder =
      method === "gcash"
        ? "GCash: 1234-5678-9012-3"
        : "Maya: 1234-5678-9012";

    referenceInput.setAttribute("maxlength", method === "gcash" ? "16" : "37");
    referenceInput.setAttribute("required", "required");
    referenceInput.value = formatReferenceNumberForDisplay(
      referenceInput.value,
      method,
    );
  }

  if (helpText) {
    helpText.textContent =
      method === "gcash"
        ? "GCash reference number must be exactly 13 digits."
        : "Maya / PayMaya reference number must be numbers only, 6 to 30 digits.";
  }
}

// ============================================================
// SECTION 11B: Payment method UI + PayPal Sandbox
// ============================================================

function isPayPalSelected() {
  return (
    String(document.getElementById("paymentMethod")?.value || "").toLowerCase() ===
    "paypal"
  );
}

function setElementHidden(element, hidden) {
  if (!element) return;
  element.hidden = Boolean(hidden);
  element.style.display = hidden ? "none" : "";
}

function setPayPalStatus(message, type = "info", busy = false) {
  const status = document.getElementById("paypalSdkStatus");
  if (!status) return;

  status.textContent = message;
  status.setAttribute("aria-busy", String(busy));

  if (type === "error") {
    status.style.background = "#fef2f2";
    status.style.color = "#b91c1c";
  } else if (type === "success") {
    status.style.background = "#ecfdf5";
    status.style.color = "#047857";
  } else {
    status.style.background = "#f8fafc";
    status.style.color = "#475569";
  }
}

function updatePaymentMethodUI() {
  const method =
    String(document.getElementById("paymentMethod")?.value || "gcash").toLowerCase();

  const isPayPal = method === "paypal";

  const manualReferenceGroup = document.getElementById("manualReferenceGroup");
  const manualProofGroup = document.getElementById("manualProofGroup");
  const manualPaymentActions = document.getElementById("manualPaymentActions");
  const qrPaymentSection = document.getElementById("qrPaymentSection");
  const paypalPaymentSection = document.getElementById("paypalPaymentSection");
  const paymentProof = document.getElementById("paymentProof");
  const paymentReference = document.getElementById("paymentReference");
  const paymentPageIntro = document.getElementById("paymentPageIntro");
  const policyPaymentStatusText = document.getElementById(
    "policyPaymentStatusText",
  );

  setElementHidden(manualReferenceGroup, isPayPal);
  setElementHidden(manualProofGroup, isPayPal);
  setElementHidden(manualPaymentActions, isPayPal);
  setElementHidden(qrPaymentSection, isPayPal);
  setElementHidden(paypalPaymentSection, !isPayPal);

  if (paymentProof) {
    if (isPayPal) {
      paymentProof.removeAttribute("required");
    } else {
      paymentProof.setAttribute("required", "required");
    }
  }

  if (paymentReference) {
    if (isPayPal) {
      paymentReference.removeAttribute("required");
    } else {
      paymentReference.setAttribute("required", "required");
    }
  }

  if (paymentPageIntro) {
    paymentPageIntro.textContent = isPayPal
      ? "Review your reservation and choose a 50% downpayment or 100% payment through PayPal."
      : "Review your reservation, open the selected payment QR code, then upload your proof of transaction for admin verification.";
  }

  if (policyPaymentStatusText) {
    policyPaymentStatusText.textContent = isPayPal
      ? "For PayPal, the reservation is confirmed automatically only after PayPal reports a successful captured payment."
      : "For GCash/Maya, the reservation remains pending until the submitted payment proof is verified.";
  }

  if (isPayPal) {
    preparePayPalCheckout().catch((error) => {
      console.error("preparePayPalCheckout error:", error);
      setPayPalStatus(
        error.message || "Unable to prepare PayPal.",
        "error",
      );
    });
  }
}

function loadPayPalSdk(environment = "sandbox") {
  if (window.paypal?.createInstance) {
    return Promise.resolve();
  }

  const existingScript = document.getElementById(PAYPAL_SDK_SCRIPT_ID);

  if (existingScript) {
    return new Promise((resolve, reject) => {
      if (window.paypal?.createInstance) {
        resolve();
        return;
      }

      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Failed to load PayPal SDK.")),
        { once: true },
      );
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = PAYPAL_SDK_SCRIPT_ID;

    const normalizedEnvironment =
      String(environment || "")
        .trim()
        .toLowerCase();

    script.src =
      normalizedEnvironment === "live"
        ? PAYPAL_LIVE_SDK_URL
        : PAYPAL_SANDBOX_SDK_URL;

    script.async = true;

    script.onload = () => {
      if (window.paypal?.createInstance) {
        resolve();
      } else {
        reject(new Error("PayPal SDK loaded but createInstance is unavailable."));
      }
    };

    script.onerror = () => {
      reject(new Error("Failed to load PayPal SDK."));
    };

    document.head.appendChild(script);
  });
}

async function fetchPayPalClientConfig() {
  const {response,data}=await window.ArvicLoading.requestJson(`${API_BASE}/paypal/config`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok || !data?.success || !data?.clientId) {
    throw new Error(data?.message || "PayPal configuration is unavailable.");
  }

  const environment =
    String(data.environment || "")
      .trim()
      .toLowerCase();

  if (!["sandbox", "live"].includes(environment)) {
    throw new Error(
      "PayPal environment must be either sandbox or live.",
    );
  }

  data.environment = environment;

  return data;
}

function getPayPalDraftSignature(paymentType = getOnlinePaymentType()) {
  if (!bookingDraft) return "";

  const signatureSource = {
    user_id: bookingDraft.user_id || null,
    first_name: bookingDraft.first_name || "",
    middle_name: bookingDraft.middle_name || "",
    last_name: bookingDraft.last_name || "",
    contact_no: bookingDraft.contact_no || "",
    guest_count: Number(bookingDraft.guest_count || 0),
    entrance_type: bookingDraft.entrance_type || "",
    note: bookingDraft.note || "",
    items: Array.isArray(bookingDraft.items) ? bookingDraft.items : [],
  };

  // Preserve prior 50% pending signatures; a full intent cannot reuse them.
  if (paymentType === "full") signatureSource.payment_type = "full";
  return JSON.stringify(signatureSource);
}

function readPendingPayPalReservation() {
  const raw = sessionStorage.getItem(PAYPAL_PENDING_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (error) {
    sessionStorage.removeItem(PAYPAL_PENDING_KEY);
    return null;
  }
}

function savePendingPayPalReservation(data) {
  sessionStorage.setItem(PAYPAL_PENDING_KEY, JSON.stringify(data));
}

function clearPendingPayPalReservation() {
  sessionStorage.removeItem(PAYPAL_PENDING_KEY);
}

// Creates a reservation for PayPal checkout only if this draft has no matching pending one.
// Stores the draft signature so a changed booking cannot silently reuse an older reservation.
async function createPayPalReservationIfNeeded() {
  if (idScanBusy) throw new Error("Please wait for ID recognition to finish.");
  if (hasUnrecognizedIdPhotos()) throw new Error("Recognize or remove unfinished ID photos before payment.");
  if (!bookingTermsAccepted()) throw new Error("Please accept the booking terms and resort policies.");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user?.id) {
    throw new Error("User session is missing. Please login again.");
  }

  if (!bookingDraft) {
    throw new Error("Reservation draft is missing.");
  }

  const lockedType = getPendingDraftPaymentType();
  if (lockedType && lockedType !== getOnlinePaymentType()) {
    throw new Error("This reservation already has a payment option. Check My Bookings before changing payment.");
  }
  const currentSignature = getPayPalDraftSignature();
  const pending = readPendingPayPalReservation();

  if (
    pending?.bookingId &&
    pending?.draftSignature === currentSignature
  ) {
    return {
      bookingId: Number(pending.bookingId),
      reservationCode: pending.reservationCode || "",
      reused: true,
    };
  }

  // A different booking draft must not silently reuse an older PayPal
  // reservation from this browser tab.
  if (pending) {
    clearPendingPayPalReservation();
  }

  const paymentReminderNote = document
    .getElementById("paymentReminderNote")
    ?.value.trim();

  if (getOnlinePaymentType() === "full" && onlineIdClaims.some(c => c.expiresAt <= Date.now())) throw new Error("An ID claim expired. Remove it and scan the ID again before payment.");
  const payload = {
    ...bookingDraft,
    user_id: bookingDraft.user_id || user.id,
    payment_method: "paypal",
    payment_type: getOnlinePaymentType(),
    discount_claim_tokens: getOnlinePaymentType() === "full" ? onlineIdClaims.map(c=>c.token) : [],
    terms_accepted: true,
    terms_version: BOOKING_TERMS_VERSION,
    proof_reference: "",
    proof_image_data: null,
    note: [bookingDraft.note, paymentReminderNote].filter(Boolean).join(" | "),
  };

  setPayPalStatus("Creating your reservation securely...", "info", true);

  const holdRequestedAt=Date.now();
  const response = await fetch(`${API_BASE}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
        Authorization: getSignedCheckoutAuthorization(),
    },
    body: JSON.stringify(payload),
  });

  const data = await safeReadJson(response);

  if (!response.ok) {
    throw new Error(data?.message || "Failed to create PayPal reservation.");
  }

  setPaymentHoldCountdown(data.paymentHoldSecondsRemaining,holdRequestedAt);
  const bookingId = Number(
    data?.bookingId || data?.reservationId || data?.id || 0,
  );

  if (!bookingId) {
    throw new Error(
      "Reservation was created but the backend did not return a reservation ID.",
    );
  }

  const reservationCode = String(data?.reservationCode || "");

  savePendingPayPalReservation({
    bookingId,
    reservationCode,
    draftSignature: currentSignature,
    paymentType: getOnlinePaymentType(),
    accommodationTotal: Number(data.accommodationTotal),
    estimatedEntranceFee: Number(data.estimatedEntranceFee),
    totalFreeEntrancePax: data.totalFreeEntrancePax,
    chargeableEntranceGuests: data.chargeableEntranceGuests,
    entranceRate: data.entranceRate,
    onlineDiscountAmount: Number(data.onlineDiscountAmount || 0),
    onlineClaimCount: Number(data.onlineClaimCount || 0),
    createdAt: new Date().toISOString(),
  });
  onlineIdClaims = [];
  clearIdFiles(false,false);
  renderDraftSummary();
  syncBookingConsent();

  return {
    bookingId,
    reservationCode,
    reused: false,
  };
}

// Asks the backend to create an official PayPal order for the current reservation.
// Sends signed Customer authorization but never submits a client-calculated charge amount.
async function createPayPalOrderForCheckout() {
  const reservation = await createPayPalReservationIfNeeded();

  setPayPalStatus(
    reservation.reused
      ? "Reopening your existing PayPal checkout..."
      : "Creating PayPal order...",
    "info",
    true,
  );

  const holdRequestedAt=Date.now();
  const response = await fetch(
    `${API_BASE}/paypal/reservations/${reservation.bookingId}/order`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: getSignedCheckoutAuthorization(),
      },
      body: JSON.stringify({}),
    },
  );

  const data = await safeReadJson(response);

  if (!response.ok || !data?.orderId) {
    if(["PAYMENT_HOLD_EXPIRED","PAYMENT_CHECKOUT_CLOSED"].includes(data?.code)){
      setPaymentHoldCountdown(0,Date.now());
    }
    throw new Error(data?.message || "Failed to create PayPal order.");
  }

  setPaymentHoldCountdown(data.paymentHoldSecondsRemaining,holdRequestedAt);
  setPayPalStatus(
    data.demoPayment
      ? `DEMO: actual PayPal test charge ${data.currency || "PHP"} ${data.chargeAmount}; booking price ${data.currency || "PHP"} ${data.amount}.`
      : `PayPal order ready for ${data.currency || "PHP"} ${data.amount || formatMoney(currentCheckoutAmount)}.`,
    "success",
  );

  return {
    orderId: data.orderId,
  };
}

// After PayPal approval, requests a server-side capture using the returned order ID.
// Only the backend can verify the captured amount and update actual payment records.
async function capturePayPalOrderForCheckout(orderId) {
  const pending = readPendingPayPalReservation();

  if (!pending?.bookingId) {
    throw new Error(
      "Pending PayPal reservation information is missing. Please restart the reservation process.",
    );
  }

  setPayPalStatus("PayPal approved. Capturing your payment...", "info", true);

  const endpoint = `${API_BASE}/paypal/reservations/${pending.bookingId}/capture`;
  const body = JSON.stringify({orderId});
  const authorization = getSignedCheckoutAuthorization();
  const {response,data} = await window.ArvicPayPalRetry.retryBusy(
    () => fetch(endpoint, {
      method: "POST",
      cache: "no-store",
      headers: {"Content-Type":"application/json", Accept:"application/json", Authorization:authorization},
      body,
    }),
    {
      parse:safeReadJson,
      onBusy:()=>setPayPalStatus("Verifying your existing PayPal payment… Please wait. Do not pay again.", "info", true),
    },
  );
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || "PayPal payment could not yet be verified.");
  }
  return data;
}

// Initializes the PayPal SDK once and prevents overlapping initialization attempts.
// Checkout options are configured using the public client ID supplied by the backend.
async function preparePayPalCheckout() {
  if (paypalPaymentSession && paypalSdkInstance) {
    return;
  }

  if (paypalSetupPromise) {
    return paypalSetupPromise;
  }

  paypalSetupPromise = (async () => {
    setPayPalStatus("Loading PayPal...", "info", true);

    const config =
      await fetchPayPalClientConfig();

    await loadPayPalSdk(config.environment);

    if (!window.paypal?.createInstance) {
      throw new Error("PayPal SDK is unavailable.");
    }

    paypalSdkInstance = await window.paypal.createInstance({
      clientId: config.clientId,
      components: ["paypal-payments"],
      pageType: "checkout",
    });

    const paymentMethods = await paypalSdkInstance.findEligibleMethods({
      currencyCode: config.currency || "PHP",
    });

    if (!paymentMethods?.isEligible?.("paypal")) {
      throw new Error(
        "PayPal checkout is not eligible in this session.",
      );
    }

    paypalPaymentSession =
      paypalSdkInstance.createPayPalOneTimePaymentSession({
        async onApprove(data) {
          if (paypalApprovalObserved) return;
          paypalApprovalObserved = true;
          try {
            setCheckoutBusy(true);

            const captureResult = await capturePayPalOrderForCheckout(
              data.orderId,
            );

            setPayPalStatus(
              `Payment captured successfully. Reservation ${captureResult.reservationCode || ""} is confirmed.`,
              "success",
            );

            showMessage(
              "PayPal payment received. Your reservation is confirmed.",
              "success",
            );

            sessionStorage.removeItem(BOOKING_DRAFT_KEY);
            clearInterval(paymentHoldDisplayTimer);
            clearPendingPayPalReservation();

            setTimeout(() => {
              redirectToMyBookings();
            }, 900);
          } catch (error) {
            // Approval occurred; the browser cannot conclude that no money was
            // captured. Keep checkout disabled and preserve the pending booking.
            console.error("PayPal onApprove verification pending:", error?.name || "Error");
            setPayPalStatus(
              "PayPal payment verification is not yet complete. Do not pay again. Review the existing reservation in My Bookings.",
              "info",
              true,
            );
            setTimeout(() => redirectToMyBookings(), 1800);
          }
        },

        onCancel() {
          if (paypalApprovalObserved) return;
          setCheckoutBusy(false);

          setPayPalStatus(
            paymentHoldEnded()?"Payment hold ended. Check My Bookings for the existing payment.":"PayPal checkout was cancelled. Your reservation remains on hold subject to the payment deadline.",
            "info",
          );

          showMessage(
            paymentHoldEnded()?"Payment hold ended. Check My Bookings before paying again.":"PayPal checkout cancelled. You may continue within the payment hold.",
            "error",
          );
        },

        onError(error) {
          if (paypalApprovalObserved) return;
          setCheckoutBusy(false);
          console.error("PayPal payment session error:", error);

          setPayPalStatus(
            "PayPal encountered an error. Please try again.",
            "error",
          );

          showMessage(
            "PayPal encountered an error. Please try again.",
            "error",
          );
        },
      });

    const paypalButton = document.getElementById("paypalButton");

    if (!paypalButton) {
      throw new Error("PayPal button element is missing from the payment page.");
    }

    paypalReady = true;
    syncBookingConsent();

    if (!paypalButtonBound) {
      paypalButton.addEventListener("click", async (event) => {
        event.preventDefault();

        if(paymentHoldEnded()){showMessage("Payment hold ended. Check My Bookings before making another reservation.","error");return;}
        if (isSubmittingReservation || !bookingTermsAccepted()) {
          return;
        }

        try {
          setCheckoutBusy(true);

          setPayPalStatus(
            "Preparing PayPal checkout...",
            "info",
            true,
          );

          await paypalPaymentSession.start(
            {
              presentationMode: "auto",
            },
            createPayPalOrderForCheckout(),
          );
        } catch (error) {
          if (paypalApprovalObserved) return;
          setCheckoutBusy(false);
          console.error("PayPal checkout start error:", error);

          setPayPalStatus(
            error.message || "Unable to start PayPal checkout.",
            "error",
          );

          showMessage(
            error.message || "Unable to start PayPal checkout.",
            "error",
          );
        }
      });

      paypalButtonBound = true;
    }

    setPayPalStatus(
      "PayPal is ready. Review the terms before continuing.",
      "success",
    );
  })();

  try {
    await paypalSetupPromise;
  } catch (error) {
    paypalSetupPromise = null;
    throw error;
  }
}

// ============================================================
// SECTION 12: Proof preview and validation
// ============================================================

function updateProofPreview() {
  const input = document.getElementById("paymentProof");
  const preview = document.getElementById("proofPreview");

  if (!input || !preview) return;

  const file = input.files && input.files[0];

  if (!file) {
    preview.classList.remove("show");
    preview.textContent = "No screenshot selected yet.";
    return;
  }

  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
    "image/heic",
    "image/heif",
  ];
  const maxSize = 5 * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {
    input.value = "";
    preview.classList.add("show");
    preview.textContent =
      "Invalid file type. Please upload PNG, JPG, JPEG, WEBP, HEIC, or HEIF only.";
    return;
  }

  if (file.size > maxSize) {
    input.value = "";
    preview.classList.add("show");
    preview.textContent =
      "File is too large. Please upload an image below 5MB.";
    return;
  }

  preview.classList.add("show");
  preview.textContent = `Selected proof: ${file.name}`;
}

// ============================================================
// SECTION 13: Submit reservation
// ============================================================

// Handles the customer's selected non-PayPal payment/proof submission.
// Checks form fields before sending the reservation; final validation is done on the server.
async function submitReservation(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation?.();
  }

  if (isSubmittingReservation) {
    return false;
  }

  if (!bookingDraft) {
    showMessage("Reservation draft is missing.", "error");
    return false;
  }

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user?.id) {
    showMessage("User session is missing. Please login again.", "error");
    return false;
  }

  const paymentMethod =
    document.getElementById("paymentMethod")?.value || "gcash";

  if (String(paymentMethod).toLowerCase() === "paypal") {
    showMessage(
      "Use the PayPal button to complete your online payment.",
      "error",
    );
    preparePayPalCheckout().catch((error) => {
      console.error("preparePayPalCheckout error:", error);
    });
    return false;
  }
  const paymentReferenceInput = document.getElementById("paymentReference");
  const paymentReference = normalizeReferenceNumber(
    paymentReferenceInput?.value || "",
  );

  const paymentReminderNote = document
    .getElementById("paymentReminderNote")
    ?.value.trim();

  const paymentProofInput = document.getElementById("paymentProof");
  const paymentProofFile = paymentProofInput?.files?.[0];

  const referenceValidation = validateReferenceNumberByMethod(
    paymentReference,
    paymentMethod,
  );

  if (!referenceValidation.valid) {
    showMessage(referenceValidation.message, "error");
    paymentReferenceInput?.focus();
    return false;
  }

  if (!paymentProofFile) {
    showMessage("Please upload your proof of transaction screenshot.", "error");
    paymentProofInput?.focus();
    return false;
  }

  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
    "image/heic",
    "image/heif",
  ];
  const maxSize = 5 * 1024 * 1024;

  if (!allowedTypes.includes(paymentProofFile.type)) {
    showMessage(
      "Invalid proof image. Please upload PNG, JPG, JPEG, WEBP, HEIC, or HEIF only.",
      "error",
    );
    return false;
  }

  if (paymentProofFile.size > maxSize) {
    showMessage(
      "Proof image is too large. Please upload an image below 5MB.",
      "error",
    );
    return false;
  }

  const payload = {
    ...bookingDraft,
    user_id: bookingDraft.user_id || user.id,
    payment_method: paymentMethod,
    payment_type: "downpayment",
    proof_reference: paymentReference,
    note: [bookingDraft.note, paymentReminderNote].filter(Boolean).join(" | "),
  };

  const proofImageData = await fileToBase64(paymentProofFile);

  const jsonPayload = {
    ...payload,
    proof_image_data: proofImageData,
  };

  const submitBtn =
    document.getElementById("submitReservationBtn") ||
    document.querySelector('#paymentForm button[type="submit"]');
  const originalText = submitBtn ? submitBtn.textContent : "Submit Reservation";

  try {
    isSubmittingReservation = true;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
    }

    const response = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: getSignedCheckoutAuthorization(),
      },
      body: JSON.stringify(jsonPayload),
    });

    const responseText = await response.text();
    let data = {};

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (jsonError) {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data.message || responseText || "Reservation failed.");
    }

    sessionStorage.removeItem(BOOKING_DRAFT_KEY);

    showMessage(
      "Reservation submitted successfully. Redirecting to My Bookings...",
      "success",
    );

    redirectToMyBookings();
    return false;
  } catch (error) {
    isSubmittingReservation = false;
    console.error("submitReservation error:", error);
    showMessage(
      error.message || "Something went wrong. Please try again.",
      "error",
    );

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }

  return false;
}

// ============================================================
// SECTION 14: File and redirect helpers
// ============================================================

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve(null);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read proof image."));
    reader.readAsDataURL(file);
  });
}

function redirectToMyBookings() {
  const targetUrl = new URL("my-bookings.html", window.location.href).href;

  window.location.href = targetUrl;

  setTimeout(() => {
    window.location.assign(targetUrl);
  }, 200);

  setTimeout(() => {
    window.location.replace(targetUrl);
  }, 500);
}

// ============================================================
// SECTION 15: Safe JSON reader
// ============================================================

async function safeReadJson(response) {
  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error("Non-JSON response from server:", text);

    throw new Error(
      "Server returned HTML instead of JSON. Check if backend route /api/bookings is running correctly.",
    );
  }
}

// ============================================================
// SECTION 16: Date and format helpers
// ============================================================

function calculateCheckOutDate(
  checkInDate,
  startTime,
  endTime,
  stayDuration = 1,
) {
  if (!checkInDate || !startTime || !endTime) return checkInDate || "-";

  const startParts = String(startTime).split(":");
  const endParts = String(endTime).split(":");

  if (startParts.length < 2 || endParts.length < 2) return checkInDate;

  const startMinutes = Number(startParts[0]) * 60 + Number(startParts[1]);
  const endMinutes = Number(endParts[0]) * 60 + Number(endParts[1]);
  const cleanDuration = Math.max(1, Math.min(5, Number(stayDuration || 1)));
  const daysToAdd =
    cleanDuration > 1 ? cleanDuration : endMinutes <= startMinutes ? 1 : 0;

  if (daysToAdd > 0) {
    // Date-only resort calendar arithmetic; do not convert local midnight to UTC.
    const date = new Date(`${checkInDate}T00:00:00Z`);
    if (!Number.isFinite(date.getTime())) return checkInDate;
    date.setUTCDate(date.getUTCDate() + daysToAdd);
    return date.toISOString().slice(0, 10);
  }

  return checkInDate;
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatTimeDisplay(timeValue) {
  if (!timeValue) return "N/A";

  const timeText = String(timeValue).trim();
  const parts = timeText.split(":");

  if (parts.length < 2) return timeText;

  let hours = Number(parts[0]);
  const minutes = parts[1];

  if (Number.isNaN(hours)) return timeText;

  const suffix = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;

  if (hours === 0) {
    hours = 12;
  }

  return `${hours}:${minutes} ${suffix}`;
}

function formatDateDisplay(dateValue) {
  if (!dateValue) return "N/A";

  const date = new Date(`${String(dateValue).slice(0, 10)}T00:00:00`);

  if (Number.isNaN(date.getTime())) return dateValue;

  return date.toLocaleDateString();
}

function showMessage(message, type = "success") {
  const messageEl = document.getElementById("paymentMessage");

  if (messageEl) {
    messageEl.textContent = message;
    messageEl.style.color = type === "error" ? "red" : "green";
  }

  if (typeof showToast === "function") {
    showToast(message, type);
  }
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

