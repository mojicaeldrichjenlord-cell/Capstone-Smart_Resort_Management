(() => {
  "use strict";
  const role=document.body.dataset.role,respond=role==="frontdesk";
  const $=id=>document.getElementById(id);
  const account=window.ArvicAccountSession?.tabInfo()?.identity;
  const myId=Number(account?.split(":")[1]);
  const key={frontdesk:"frontDeskToken",manager:"managerToken",admin:"adminToken"}[role];
  const labels={ai:"AI Assistant",waiting_staff:"Waiting for Staff",staff:"Staff active",closed:"Closed"};
  const dates=value=>value?new Date(value).toLocaleString("en-PH",{timeZone:"Asia/Manila",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):"";
  let selected=null,thread=null,first=0,last=0,rows=[],more=false,listCursor=0,listVersion=0,version=0,busy=false,polling=false,retry=null;
  const status=(text,error=false)=>{$("inboxStatus").textContent=text;$("inboxStatus").classList.toggle("error",error);};
  async function api(path,body){
    const identity=window.ArvicAccountSession?.tabInfo()?.identity;
    const token=sessionStorage.getItem(key);
    if(identity!==account||!identity?.startsWith(role+":")||!token)throw Error("Please sign in again.");
    const res=await fetch(API_BASE+"/ai/conversations/staff"+path,{method:body===undefined?"GET":"POST",cache:"no-store",headers:{Authorization:"Bearer "+token,Accept:"application/json",...(body===undefined?{}:{"Content-Type":"application/json"})},...(body===undefined?{}:{body:JSON.stringify(body)})});
    const data=await res.json().catch(()=>({}));
    if(!res.ok||data.success!==true)throw Error(data.message||"Conversation service is unavailable. Please retry.");
    return data;
  }
  function el(tag,cls,content){
    const node=document.createElement(tag);if(cls)node.className=cls;if(content!==undefined)node.textContent=content;return node;
  }
  function renderList(){
    const root=$("threadList");root.replaceChildren();
    const q=$("threadSearch").value.trim().toLowerCase();
    for(const item of rows){
      if(q&&!((item.customer_name+" #"+item.id).toLowerCase().includes(q)))continue;
      const button=el("button","thread-item"+(item.id===selected?" active":""));button.type="button";
      button.setAttribute("aria-pressed",String(item.id===selected));
      button.append(el("strong","",item.customer_name),el("span","thread-meta","#"+item.id+" · "+dates(item.updated_at)),el("span","status-chip "+item.mode,labels[item.mode]));
      button.addEventListener("click",()=>{if(!busy)void select(item.id);});root.append(button);
    }
    if(!root.children.length)root.append(el("p","muted","No conversations match this filter."));
    $("moreThreads").hidden=!more;
  }
  async function list(append=false){
    const own=++listVersion;
    const filter=$("threadFilter").value,params=new URLSearchParams({mode:filter});
    if(append&&listCursor)params.set("before",String(listCursor));
    const data=await api("?"+params);
    if(own!==listVersion)return;
    const incoming=data.threads||[];
    rows=append?[...rows,...incoming.filter(t=>!rows.some(r=>r.id===t.id))]:incoming;
    listCursor=incoming.at(-1)?.id||0;more=data.has_more===true;renderList();
  }
  function controls(){
    const open=Boolean(thread),mine=thread?.mode==="staff"&&thread.assigned_staff_id===myId;
    $("threadTitle").textContent=open?thread.customer_name+" · #"+thread.id:"Select a conversation";
    $("threadState").textContent=open?(labels[thread.mode]+(thread.mode==="staff"?(mine?" · Assigned to you":" · Assigned to "+(thread.assigned_staff_id?"Staff #"+thread.assigned_staff_id:"no active account")):"")):"";
    if(!respond)return;
    $("responderActions").hidden=!open||thread.mode==="closed";
    $("takeover").hidden=!open||mine||thread.mode==="closed";
    $("takeover").textContent=thread?.mode==="staff"&&thread.assigned_staff_id?"Transfer to me":"Take over";
    $("release").hidden=!mine;$("resume").hidden=!mine;
    $("replyForm").hidden=!mine;
    for(const id of ["takeover","release","resume","staffReply","sendReply"])$(id).disabled=busy;
  }
  function addMessage(row,prepend=false){
    const node=el("article","chat-row "+row.sender_type);node.dataset.messageId=String(row.id);
    const line=el("div","message-meta");
    line.append(el("strong","",row.sender_label||"System"),el("time","",dates(row.created_at)));
    node.append(line,el("p","message-body",row.text||""));
    const root=$("messages");if(prepend)root.prepend(node);else root.append(node);
  }
  async function sync(){
    if(!selected)return;
    const id=selected,own=version;
    const data=await api("/"+id+"/messages"+(last?"?after="+last:""));
    if(own!==version||id!==selected)return;
    thread=data.thread;controls();
    const root=$("messages"),atBottom=root.scrollHeight-root.scrollTop-root.clientHeight<80;
    for(const row of data.messages||[]){if(row.id<=last)continue;addMessage(row);last=row.id;if(!first)first=row.id;}
    if(atBottom||!root.scrollTop)root.scrollTop=root.scrollHeight;
    if(!root.children.length)$("emptyThread").hidden=false;else $("emptyThread").hidden=true;
    if(!data.direction||data.direction==="older")$("olderMessages").hidden=!data.has_more;
  }
  async function select(id){
    selected=id;thread=null;first=0;last=0;retry=null;version++;
    $("messages").replaceChildren();$("emptyThread").hidden=true;$("olderMessages").hidden=true;
    $("staffReply").value="";renderList();controls();
    try{await sync();if(selected===id)status("Conversation loaded.");}catch(e){if(selected===id)status(e.message,true);}
  }
  async function older(){
    if(!selected||!first||busy)return;
    const own=version,id=selected,root=$("messages"),height=root.scrollHeight,top=root.scrollTop;
    busy=true;controls();
    try{
      const data=await api("/"+id+"/messages?before="+first);
      if(own!==version)return;
      for(const row of [...data.messages].reverse()){if(row.id>=first)continue;addMessage(row,true);first=row.id;}
      $("olderMessages").hidden=!data.has_more;root.scrollTop=top+root.scrollHeight-height;
    }catch(e){status(e.message,true);}finally{busy=false;controls();}
  }
  async function act(action){
    if(!respond||!selected||!thread||busy)return;
    if(action==="transfer"&&!confirm("Transfer the conversation from the current Front Desk responder to you?"))return;
    if(action==="resume_ai"&&!confirm("Return this conversation to AI Assistant? Your Staff reply controls will close."))return;
    if(action==="release"&&!confirm("Release this conversation to the Front Desk queue?"))return;
    busy=true;controls();
    try{const result=await api("/"+selected+"/mode",{action});thread=result.thread;await sync();await list();status("Conversation updated.");}
    catch(e){status(e.message,true);try{await sync();}catch(_){}}
    finally{busy=false;controls();}
  }
  $("logoutBtn")?.addEventListener("click", event => {
    event.preventDefault();
    window.ArvicAccountSession?.signOut();
    window.location.replace("../authHTML/login.html");
  });
  $("threadSearch").addEventListener("input",renderList);
  $("threadFilter").value=respond?"waiting_staff":"all";
  $("threadFilter").addEventListener("change",()=>{void list().catch(e=>status(e.message,true));});
  $("refreshInbox").addEventListener("click",()=>{void refresh(true);});
  $("moreThreads").addEventListener("click",()=>{void list(true).catch(e=>status(e.message,true));});
  $("olderMessages").addEventListener("click",()=>{void older();});
  if(respond){
    $("takeover").addEventListener("click",()=>{void act(thread?.mode==="staff"&&thread.assigned_staff_id?"transfer":"takeover");});
    $("release").addEventListener("click",()=>{void act("release");});
    $("resume").addEventListener("click",()=>{void act("resume_ai");});
    $("replyForm").addEventListener("submit",async e=>{
      e.preventDefault();if(busy||thread?.mode!=="staff"||thread.assigned_staff_id!==myId)return;
      const message=$("staffReply").value.trim();if(!message)return;
      const nonce=retry?.id===selected&&retry.message===message?retry.nonce:crypto.randomUUID();
      retry={id:selected,message,nonce};busy=true;controls();
      try{const result=await api("/"+selected+"/reply",{message,client_request_id:nonce});thread=result.thread;retry=null;$("staffReply").value="";await sync();await list();status("Staff reply sent.");}
      catch(error){status(error.message,true);try{await sync();}catch(_){}}
      finally{busy=false;controls();}
    });
  }else{$("monitorNote").hidden=false;}
  async function refresh(force=false){
    if(busy||polling)return;polling=true;
    try{if(force||rows.length<=40)await list();if(selected)await sync();status("Updated "+new Date().toLocaleTimeString("en-PH",{hour:"2-digit",minute:"2-digit"}));}
    catch(e){status(e.message,true);}finally{polling=false;}
  }
  controls();void refresh();
  setInterval(()=>{if(!document.hidden)void refresh();},4000);
})();
