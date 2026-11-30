/* Scoped Admin async controls. No retries, API calls or role changes. */
(() => {
 "use strict";
 const active=new Set();
 const get=id=>document.getElementById(id);
 function begin(key,{button=null,controls=[],forms=[],regions=[],status=null,label="Processing..."}={}){
  if(active.has(key))return null;
  active.add(key);
  const elements=new Set([...controls,...forms.flatMap(form=>Array.from(form?.elements||[])),button].filter(Boolean));
  const disabled=[...elements].map(el=>[el,el.disabled]);
  const inert=[...new Set(regions.filter(Boolean))].map(el=>[el,el.inert]);
  const busy=[...new Set([...forms,button,status,...regions].filter(Boolean))].map(el=>[el,el.getAttribute("aria-busy")]);
  const original=button?.textContent,hidden=status?.hidden;
  for(const [el] of disabled)el.disabled=true;
  for(const [el] of inert)el.inert=true;
  for(const [el] of busy)el.setAttribute("aria-busy","true");
  if(button)button.textContent=label;
  if(status)status.hidden=false;
  let finished=false;
  return ({keepLabel=false}={})=>{
   if(finished)return;
   finished=true;active.delete(key);
   for(const [el,value] of disabled)el.disabled=value;
   for(const [el,value] of inert)el.inert=value;
   for(const [el,value] of busy){if(value===null)el.removeAttribute("aria-busy");else el.setAttribute("aria-busy",value);}
   if(button&&!keepLabel)button.textContent=original;
   if(status)status.hidden=hidden;
  };
 }
 window.ArvicAdminLoading=Object.freeze({begin,isBusy:key=>active.has(key),byIds:ids=>ids.map(get).filter(Boolean)});
})();
