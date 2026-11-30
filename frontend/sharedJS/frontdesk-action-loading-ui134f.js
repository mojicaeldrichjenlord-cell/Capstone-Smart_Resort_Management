/* UI-134F: scoped async UI lock. Never retries a transaction. */
(() => {
 "use strict";
 const active=new Set();
 const ids=names=>names.map(id=>document.getElementById(id)).filter(Boolean);
 function begin(key,button,label,controls=[]){
  if(active.has(key))return null;
  active.add(key);
  const saved=[...new Set([...controls,button].filter(Boolean))].map(el=>[el,el.disabled]);
  const text=button?.textContent,aria=button?.getAttribute("aria-busy");
  for(const [el] of saved)el.disabled=true;
  if(button){button.textContent=label;button.setAttribute("aria-busy","true");}
  let ended=false;
  return ()=>{
   if(ended)return;
   ended=true;active.delete(key);
   for(const [el,disabled] of saved)el.disabled=disabled;
   if(button){button.textContent=text;if(aria==null)button.removeAttribute("aria-busy");else button.setAttribute("aria-busy",aria);}
  };
 }
 window.ArvicFDLoading=Object.freeze({begin,ids,isBusy:key=>active.has(key)});
})();
