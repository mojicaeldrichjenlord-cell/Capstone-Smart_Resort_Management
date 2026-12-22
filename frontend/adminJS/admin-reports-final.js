/* DEV-FINAL-02: UI-only report sections and live Chart.js palette.
 * Existing report presenter owns data, print tables, and metric selection. */
"use strict";
(function(){
  const groups = {
    overview:["bookingStatusChart","bookingSourceChart","popularRoomsChart","peakReservationDaysChart"],
    accommodation:["popularRoomsChart","slotUsageChart","salesByCategoryChart"],
    activity:["peakReservationDaysChart","monthlyCancellationChart","slotUsageChart"],
    collections:["salesByCategoryChart"],
  };
  const ids=["bookingStatusChart","bookingSourceChart","popularRoomsChart","salesByCategoryChart","guestsPerRoomChart","slotUsageChart","peakReservationDaysChart","guestVolumeTrendChart","monthlyCancellationChart"];
  const root=document.documentElement;
  const presenter=window.ArvicReportPresentation;
  if(!presenter||!document.body.classList.contains("reports-minimal-page"))return;
  let charts={},active="overview";
  const cards=new Map();
  // Grouped metric cards remain intact: never duplicate a canvas or data ID.
  for(const id of ids){
    const canvas=document.getElementById(id);
    const card=canvas?.closest(".report-chart-group")||canvas?.closest(".chart-box");
    if(card&&!cards.has(card))cards.set(card,id);
    const legend=document.getElementById(id+"Legend");
    if(legend&&canvas){
      const wrap=canvas.closest(".chart-canvas-wrap");
      if(wrap&&wrap.parentNode===legend.parentNode){
        const layout=document.createElement("div");
        layout.className="report-donut-layout";
        wrap.parentNode.insertBefore(layout,wrap);
        layout.append(wrap,legend);
      }
    }
  }
  function palette(){
    const dark=root.getAttribute("data-admin-theme")==="dark";
    return dark
      ? {ink:"#f1f5f9",muted:"#c5d2df",grid:"#526779",tooltip:"#101e2d",tooltipInk:"#f1f5f9",line:"#5eead4"}
      : {ink:"#14283a",muted:"#52657b",grid:"#dce5ec",tooltip:"#14283a",tooltipInk:"#ffffff",line:"#0f766e"};
  }
  function recolor(chart,p){
    if(!chart?.config?.options||typeof chart.update!=="function")return;
    const options=chart.config.options;
    options.color=p.ink;
    for(const scale of Object.values(options.scales||{})){
      scale.ticks={...scale.ticks,color:p.muted};
      scale.grid={...scale.grid,color:p.grid};
      scale.border={...scale.border,color:p.grid};
    }
    const plugins=options.plugins||(options.plugins={});
    if(plugins.legend!==false){
      const legend=plugins.legend||(plugins.legend={});
      legend.labels={...legend.labels,color:p.ink};
    }
    if(plugins.tooltip!==false){
      const tooltip=plugins.tooltip||(plugins.tooltip={});
      Object.assign(tooltip,{backgroundColor:p.tooltip,titleColor:p.tooltipInk,bodyColor:p.tooltipInk,footerColor:p.tooltipInk,borderColor:p.grid,borderWidth:1});
    }
    if(chart.config.type==="line"){
      for(const dataset of chart.data.datasets){
        dataset.borderColor=p.line;
        dataset.pointBackgroundColor=p.line;
        dataset.pointBorderColor=p.line;
      }
    }
    chart.update("none");
  }
  function refreshTheme(){
    const p=palette();
    for(const chart of Object.values(charts))recolor(chart,p);
  }
  function resizeVisible(){
    requestAnimationFrame(()=>{
      for(const id of ids){
        const canvas=document.getElementById(id);
        if(canvas?.getClientRects().length&&canvas.clientWidth>0&&canvas.clientHeight>0){
          charts[id]?.resize?.();
          charts[id]?.draw?.();
        }
      }
    });
  }
  const buttons=Array.from(document.querySelectorAll("[data-report-section]"));
  function select(section){
    if(!Object.prototype.hasOwnProperty.call(groups,section))return;
    active=section;
    for(const button of buttons)button.setAttribute("aria-pressed",String(button.dataset.reportSection===active));
    for(const [card,id] of cards)card.toggleAttribute("data-report-tab-hidden",!groups[active].includes(id));
    resizeVisible();
  }
  for(const button of buttons)button.addEventListener("click",()=>select(button.dataset.reportSection));
  for (const link of document.querySelectorAll("[data-report-jump]")) {
    link.addEventListener("click", () => {
      select(link.dataset.reportJump);
      if (link.dataset.reportMetric) {
        const metric=document.getElementById("reportActivityMetric");
        if(metric){metric.value=link.dataset.reportMetric;metric.dispatchEvent(new Event("change"));}
      }
      // Native hash navigation then moves to the newly visible chart.
    });
  }
  for(const id of ["reportAccommodationMetric","reportActivityMetric"])document.getElementById(id)?.addEventListener("change",resizeVisible);
  const note=document.getElementById("reportAccountingNote");
  const noteButton=document.getElementById("reportNotesToggle");
  if(note&&noteButton){
    note.setAttribute("data-report-collapsed","");
    noteButton.addEventListener("click",()=>{
      const expanded=noteButton.getAttribute("aria-expanded")==="true";
      noteButton.setAttribute("aria-expanded",String(!expanded));
      note.toggleAttribute("data-report-collapsed",expanded);
    });
  }
  const originalUpdate=presenter.update;
  presenter.update=function(bookings,instances){
    originalUpdate.call(presenter,bookings,instances);
    charts=instances||{};
    refreshTheme();
    select(active);
  };
  // The existing sun/moon toggle updates this exact attribute, including
  // cross-tab storage events. Redraw existing charts, no fetch or page reload.
  new MutationObserver(refreshTheme).observe(root,{attributes:true,attributeFilter:["data-admin-theme"]});
  select(location.hash === "#collectionCategoryDetails" ? "collections" : active);
})();
