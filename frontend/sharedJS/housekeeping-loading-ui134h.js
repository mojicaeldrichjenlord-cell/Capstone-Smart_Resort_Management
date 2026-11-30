/* UI-134H: scoped async states; shared date input can have concurrent readers. */
(() => {
 "use strict";
 const keys=new Set(),locks=new WeakMap();
 function hold(el){
  let state=locks.get(el);
  if(!state){state={count:0,disabled:el.disabled};locks.set(el,state);}
  state.count++;el.disabled=true;
  return ()=>{if(--state.count===0){el.disabled=state.disabled;locks.delete(el);}};
 }
 function begin(key,{button,status,region,controls=[],label="Loading..."}={}){
  if(keys.has(key))return null;
  keys.add(key);
  const releases=[...new Set([button,...controls].filter(Boolean))].map(hold);
  const prior=[...new Set([button,status,region].filter(Boolean))].map(el=>[el,el.getAttribute("aria-busy")]);
  const oldText=button?.textContent,oldInert=region?.inert;
  for(const [el] of prior)el.setAttribute("aria-busy","true");
  status?.classList.add("action-loading-status");
  if(button)button.textContent=label;
  if(region)region.inert=true;
  let finished=false;
  return ()=>{
   if(finished)return;finished=true;keys.delete(key);
   for(const release of releases)release();
   for(const [el,value] of prior){if(value===null)el.removeAttribute("aria-busy");else el.setAttribute("aria-busy",value);}
   if(button)button.textContent=oldText;
   if(region)region.inert=oldInert;
  };
 }
 window.ArvicHKLoading=Object.freeze({begin});
})();
