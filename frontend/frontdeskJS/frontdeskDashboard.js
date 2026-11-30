// ============================================================
// ARVICSEASIDE FRONT DESK DASHBOARD
// File: frontend/frontdeskJS/frontdeskDashboard.js
// Logout security: clear both Front Desk authentication token and user session.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const user = getLoggedInUser();

  if (!user) {
    clearFrontDeskSession();
    window.location.href = "../authHTML/login.html";
    return;
  }

  const role = normalizeRole(user.role);

  if (role !== "frontdesk") {
    redirectToCorrectDashboard(role);
    return;
  }

  if (
    String(user.account_status || "active").toLowerCase() === "disabled"
  ) {
    clearFrontDeskSession();
    window.location.href = "../authHTML/login.html";
    return;
  }

  renderAccount(user);
  setupLogout();
  document.getElementById("fdDashboardRefresh")?.addEventListener("click", loadDashboardOverview);
  loadDashboardOverview();
});

function getLoggedInUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function normalizeRole(role) {
  const value = String(role || "").trim().toLowerCase();
  return value === "staff" ? "frontdesk" : value;
}

function renderAccount(user) {
  const name = document.getElementById("accountName");
  const email = document.getElementById("accountEmail");

  if (name) name.textContent = user.fullname || "Front Desk Staff";
  if (email) email.textContent = user.email || "-";
}

function clearFrontDeskSession() {
  sessionStorage.removeItem("frontDeskToken");
  localStorage.removeItem("user");
}

function setupLogout() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", (event) => {
    event.preventDefault();
    clearFrontDeskSession();

    if (typeof showToast === "function") {
      showToast("Logged out successfully.", "success");
    }

    setTimeout(() => {
      window.location.href = "../authHTML/login.html";
    }, 500);
  });
}

function redirectToCorrectDashboard(role) {
  const routes = {
    customer: "../customerHTML/index.html",
    admin: "../adminHTML/admin.html",
    manager: "../managerHTML/managerDashboard.html",
    housekeeping: "../housekeepingHTML/housekeepingDashboard.html",
  };

  window.location.href = routes[role] || "../authHTML/login.html";
}

/* UI-142: read-only operational dashboard. Dates are resort-local; no write APIs. */
const FD_CLOSED = new Set(["completed", "cancelled", "rejected", "no_show"]);
function fdDateTimeKey(now) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone:"Asia/Manila", year:"numeric", month:"2-digit", day:"2-digit",
    hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
  }).formatToParts(now).map(p => [p.type,p.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
}
function fdScheduleKey(date,time) {
  const d = /^(\d{4}-\d{2}-\d{2})(?:$|T| )/.exec(String(date || ""));
  const t = /^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?$/.exec(String(time || ""));
  if (!d || !t || Number(t[1])>23) return "";
  return d[1]+" "+t[1].padStart(2,"0")+":"+t[2]+":"+(t[3]||"00");
}
function fdSchedule(booking) {
  const items = Array.isArray(booking.items) && booking.items.length ? booking.items : [booking];
  const windows = items.map(item => ({
    start:fdScheduleKey(item.check_in_date || item.check_in,item.check_in_time),
    end:fdScheduleKey(item.check_out_date || item.check_out,item.check_out_time)
  }));
  if (windows.some(w=>!w.start || !w.end || w.end<=w.start)) return null;
  return {start:windows.map(w=>w.start).sort()[0],end:windows.map(w=>w.end).sort().at(-1)};
}
function fdBuildOverview(bookings, now = new Date()) {
  const key = fdDateTimeKey(now), today=key.slice(0,10);
  const result={today,active:0,expected:0,insideGuests:0,insideReservations:0,checkout:0,
    ready:0,later:0,pending:0,expired:0,online:0,manual:0,other:0,upcoming:[]};
  const seen=new Set();
  for(const booking of bookings) {
    if(!booking || typeof booking!=="object") continue;
    const id=String(booking.id??"");
    if(id && seen.has(id)) continue;
    if(id) seen.add(id);
    const status=String(booking.status || booking.reservation_status || "").toLowerCase();
    if(FD_CLOSED.has(status) || !["pending","approved"].includes(status)) continue;
    result.active++;
    const source=String(booking.booking_source||"").toLowerCase();
    result[source==="online"?"online":source==="manual"?"manual":"other"]++;
    const inside=booking.is_checked_in===true || Number(booking.is_checked_in||0)===1 || String(booking.is_checked_in).toLowerCase()==="true";
    const schedule=fdSchedule(booking);
    if(inside){
      result.insideReservations++;
      const pax=Number(booking.actual_guest_count??booking.actual_guests??booking.guest_count??booking.guests??0);
      if(Number.isFinite(pax)&&pax>=0)result.insideGuests+=pax;
      if(schedule && schedule.end.slice(0,10)<=today)result.checkout++;
      continue;
    }
    if(!schedule)continue;
    const confirmed=status==="approved" && ["paid","partially_paid"].includes(String(booking.payment_status||"").toLowerCase());
    if(schedule.start.slice(0,10)===today){
      if(schedule.end<=key)result.expired++;
      else if(!confirmed)result.pending++;
      else {
        result.expected++;
        if(schedule.start<=key)result.ready++;
        else result.later++;
      }
    }
    if(confirmed && schedule.start>key){
      result.upcoming.push({start:schedule.start,code:booking.reservation_code||("#"+id),
        guest:booking.fullname||[booking.first_name,booking.middle_name,booking.last_name].filter(Boolean).join(" ")||"Guest",
        accommodation:booking.room_name||booking.accommodation_name||"—"});
    }
  }
  result.upcoming.sort((a,b)=>a.start.localeCompare(b.start)||String(a.code).localeCompare(String(b.code)));
  return result;
}
const fdMetricIds={fdActiveCount:"active",fdArrivalsCount:"expected",fdInsideGuests:"insideGuests",
  fdInsideReservations:"insideReservations",fdCheckoutCount:"checkout",fdReadyCount:"ready",
  fdLaterCount:"later",fdPendingCount:"pending",fdExpiredCount:"expired",fdOnlineCount:"online",
  fdManualCount:"manual",fdOtherCount:"other",fdSourceTotal:"active"};
function fdSet(id,value){const el=document.getElementById(id);if(el)el.textContent=String(value);}
function fdShowRows(rows,message){
  const tbody=document.getElementById("fdUpcomingRows");
  if(!tbody)return;
  tbody.replaceChildren();
  if(!rows.length){
    const tr=document.createElement("tr"),td=document.createElement("td");
    td.colSpan=4;td.textContent=message;tr.appendChild(td);tbody.appendChild(tr);return;
  }
  for(const row of rows.slice(0,8)){
    const tr=document.createElement("tr");
    for(const value of [row.code,row.guest,row.accommodation,row.start.slice(0,16)]){
      const td=document.createElement("td");td.textContent=String(value);tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
}
function fdRenderOverview(data){
  for(const [id,key] of Object.entries(fdMetricIds))fdSet(id,data?data[key]:"—");
  const chart=document.getElementById("fdSourceDonut"),other=document.getElementById("fdOtherSourceRow");
  if(other)other.hidden=!data||!data.other;
  if(chart){
    const total=data?.active||0;
    const first=total?data.online/total*100:0;
    const second=total?(data.online+data.manual)/total*100:0;
    chart.style.background=total?`conic-gradient(var(--fd-chart-online) 0% ${first}%,var(--fd-chart-manual) ${first}% ${second}%,var(--fd-chart-other) ${second}% 100%)`:"var(--fd-chart-empty)";
    chart.setAttribute("aria-label",data?`Active reservations: ${data.online} online, ${data.manual} manual, ${data.other} other or unknown`:"Reservation breakdown unavailable");
  }
  fdShowRows(data?.upcoming||[],data?"No upcoming confirmed arrivals.":"Reservation data unavailable.");
}
let fdDashboardLoading=false;
async function loadDashboardOverview(){
  if(fdDashboardLoading)return;
  fdDashboardLoading=true;
  const button=document.getElementById("fdDashboardRefresh");
  const region=document.getElementById("fdDashboardData");
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),30000);
  if(button){button.disabled=true;button.textContent="Refreshing…";button.setAttribute("aria-busy","true");}
  region?.setAttribute("aria-busy","true");
  fdSet("fdDashboardStatus","Loading reservation overview...");
  try{
    const token=sessionStorage.getItem("frontDeskToken");
    if(!token)throw new Error("Session expired. Please log in again.");
    const response=await fetch(API_BASE+"/bookings?scope=all",{
      method:"GET",headers:{Authorization:"Bearer "+token,Accept:"application/json"},
      cache:"no-store",signal:controller.signal
    });
    if(!response.ok)throw new Error(response.status===401||response.status===403?"Session expired or access denied. Please log in again.":"Unable to load reservation overview.");
    const payload=await response.json();
    const bookings=Array.isArray(payload)?payload:payload?.bookings;
    if(!Array.isArray(bookings))throw new Error("Reservation data is unavailable.");
    const now=new Date(),data=fdBuildOverview(bookings,now);
    fdRenderOverview(data);
    fdSet("fdDashboardDate",new Intl.DateTimeFormat("en-PH",{dateStyle:"full",timeZone:"Asia/Manila"}).format(now)+" · PHT");
    fdSet("fdDashboardStatus","Updated "+new Intl.DateTimeFormat("en-PH",{timeStyle:"short",timeZone:"Asia/Manila"}).format(now)+" PHT");
  }catch(error){
    fdRenderOverview(null);
    fdSet("fdDashboardStatus",controller.signal.aborted?"Request timed out. Select Refresh to try again.":error.message||"Unable to load reservation overview.");
  }finally{
    clearTimeout(timer);fdDashboardLoading=false;
    region?.setAttribute("aria-busy","false");
    if(button){button.disabled=false;button.textContent="Refresh";button.removeAttribute("aria-busy");}
  }
}
