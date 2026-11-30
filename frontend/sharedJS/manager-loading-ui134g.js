/* UI-134G: scoped loading feedback, restoring pre-existing restrictions. */
(() => {
 "use strict";
 const active=new Set();
 function begin(key,{button,status,controls=[],region,label="Loading..."}={}){
  if(active.has(key))return null;
  active.add(key);
  const elements=[...new Set([button,...controls].filter(Boolean))].map(el=>[el,el.disabled]);
  const prior=[...new Set([button,status,region].filter(Boolean))].map(el=>[el,el.getAttribute("aria-busy")]);
  const text=button?.textContent,inert=region?.inert;
  for(const [el] of elements)el.disabled=true;
  for(const [el] of prior)el.setAttribute("aria-busy","true");
  status?.classList.add("action-loading-status");
  if(button)button.textContent=label;
  if(region)region.inert=true;
  let done=false;
  return ()=>{
   if(done)return;
   done=true;active.delete(key);
   for(const [el,value] of elements)el.disabled=value;
   for(const [el,value] of prior){if(value===null)el.removeAttribute("aria-busy");else el.setAttribute("aria-busy",value);}
   if(button)button.textContent=text;
   if(region)region.inert=inert;
  };
 }
 window.ArvicManagerLoading=Object.freeze({begin});
})();
