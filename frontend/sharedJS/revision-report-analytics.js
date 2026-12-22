/* REV04: read-only; safe DOM render of aggregate counts/amounts, printable. */
"use strict";
(function () {
  const number = n => Number(n || 0).toLocaleString("en-PH",{maximumFractionDigits:0});
  const money = n => Number(n || 0).toLocaleString("en-PH",{style:"currency",currency:"PHP"});
  const byId = id => document.getElementById(id);
  const set = (id,value) => {const node=byId(id); if(node)node.textContent=value;};
  function make(tag,text,cls) {
    const node=document.createElement(tag);
    if(text!==undefined)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  }
  // Horizontal bar charts use the actual returned values, with readable labels.
  function draw(id, rows, format=number) {
    const el=byId(id);
    if(!el)return;
    el.replaceChildren();
    if(!rows){el.append(make("p","Unavailable for this period.","rev04-chart-state"));return;}
    const max=Math.max(1,...rows.map(row=>Number(row[1])||0));
    for(const [label,value] of rows){
      const row=make("div",undefined,"rev04-bar-row");
      const track=make("span",undefined,"rev04-bar-track");
      const fill=make("span",undefined,"rev04-bar-fill");
      fill.style.width=Math.max(0,Math.min(100,(Number(value)||0)/max*100))+"%";
      track.setAttribute("aria-hidden","true");
      track.append(fill);
      row.append(make("span",label),track,make("strong",format(value)));
      el.append(row);
    }
    if(!rows.length)el.append(make("p","No records for this period.","rev04-chart-state"));
  }
  function renderOperations(o) {
    const h=o?.housekeeping,c=o?.conversations;
    set("rev04CleaningTotal",h?number(h.total):"Unavailable");
    set("rev04UrgentTotal",h?number(h.priority.urgent):"Unavailable");
    set("rev04AvailableTotal",h?number(h.staff_now.available):"Unavailable");
    set("rev04ConversationTotal",c?number(c.total):"Unavailable");
    set("rev04StaffReplies",c?number(c.messages.staff):"Unavailable");
    draw("rev04CleaningChart",h?[
      ["Needs Cleaning",h.status.needs_cleaning],["Cleaning",h.status.in_progress],
      ["Cleaned — awaiting review",h.status.cleaned],["Verified Ready",h.status.verified_ready],
    ]:null);
    draw("rev04PriorityChart",h?[["Normal",h.priority.normal],["Urgent",h.priority.urgent]]:null);
    draw("rev04StaffChart",h?[["Available",h.staff_now.available],["Assigned",h.staff_now.assigned],["Cleaning",h.staff_now.cleaning]]:null);
    draw("rev04ConversationChart",c?[["AI",c.modes.ai],["Waiting for Staff",c.modes.waiting_staff],["Staff",c.modes.staff],["Closed",c.modes.closed]]:null);
    draw("rev04MessageChart",c?[["Customer messages",c.messages.customer],["AI replies",c.messages.ai],["Staff replies",c.messages.staff]]:null);
  }
  function renderFinance(f) {
    const p=f?.paypal;
    set("rev04PayPalAmount",p?money(p.amount):"Unavailable");
    set("rev04DemoAmount",p?money(p.demo_amount):"Unavailable");
    set("rev04FullCount",p?number(p.full):"Unavailable");
    set("rev04OnlineDiscountGuests",p?number(p.senior+p.pwd):"Unavailable");
    set("rev04OnlineDiscountAmount",p?money(p.discount_amount):"Unavailable");
    draw("rev04PaymentChart",p?[["50% downpayment",p.downpayment],["100% full",p.full],["Manual PayPal",p.manual],["Other PayPal",p.other]]:null);
    draw("rev04DemoChart",p?[["50% demo",p.demo_downpayment],["100% demo",p.demo_full],["Manual demo",p.demo_manual],["Other demo",p.demo_other]]:null);
    draw("rev04CaptureAmounts",p?[["Non-demo gross capture",p.amount],["Demo gross capture",p.demo_amount]]:null,money);
    draw("rev04OnlineDiscountChart",p?[["Senior",p.senior],["PWD",p.pwd],["Demo senior",p.demo_senior],["Demo PWD",p.demo_pwd]]:null);
    set("rev04DemoDiscountAmount",p?money(p.demo_discount_amount):"Unavailable");
    const names={senior:"Senior",pwd:"PWD",kid_free:"Qualified children"};
    draw("rev04AppliedDiscountChart",f?f.discounts.map(r=>[names[r.type]||r.type,r.guests]):null);
    set("rev04AppliedDiscountAmount",f?money(f.discounts.reduce((s,r)=>s+Number(r.amount),0)):"Unavailable");
  }
  function render(data) {renderOperations(data?.operations);if(byId("rev04PayPalAmount"))renderFinance(data?.finance);}
  window.ArvicRevisionReports={render,draw};
})();
