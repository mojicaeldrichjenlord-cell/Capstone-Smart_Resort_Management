// Fake clock and browser storage: no network, real sessions, or DB writes.
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const {webcrypto}=require("node:crypto");
const source=fs.readFileSync(path.resolve(__dirname,"../../frontend/sharedJS/api-config.js"),"utf8");
const META="arvic_active_account_v1",IDLE=15*60*1000;
const customer={id:12,role:"customer"},staff={id:15,role:"frontdesk"};
function store(seed={}){
 const m=new Map(Object.entries(seed));
 return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i]??null,get length(){return m.size;}};
}
function token(user,now){
 return (user.role==="customer"?"cus1":"fd1")+"."+Buffer.from(JSON.stringify({sub:String(user.id),exp:Math.floor(now/1000)+28800})).toString("base64url")+".mock";
}
function seed(user,clock,lastActivity=clock.now){
 return store({user:JSON.stringify(user),[META]:JSON.stringify({identity:user.role+":"+user.id,expires:clock.now+28800000,epoch:"epoch",lastActivity}),arvic_customer_remembered_email_v1:"saved@example.test"});
}
function mount(clock,local,session=store(),pathname="/customerHTML/index.html"){
 const events={},docEvents={},redirects=[],timers=new Map();let seq=0;
 const location={pathname,hostname:"localhost",replace:p=>redirects.push(p),reload:()=>redirects.push("reload")};
 const document={documentElement:{style:{}},hidden:false,addEventListener:(n,f)=>docEvents[n]=f};
 const window={location,crypto:webcrypto,addEventListener:(n,f)=>events[n]=f,
  setTimeout:(fn,ms)=>{const i=++seq;timers.set(i,{fn,at:clock.now+ms});return i;},
  clearTimeout:i=>timers.delete(i)};
 class FakeDate extends Date{static now(){return clock.now;}}
 vm.runInNewContext(source,{window,document,location,localStorage:local,sessionStorage:session,navigator:{},Date:FakeDate,
  atob:s=>Buffer.from(s,"base64").toString("binary"),setTimeout:window.setTimeout,clearTimeout:window.clearTimeout});
 return {api:window.ArvicAccountSession,events,docEvents,redirects,session,document,
  run(){for(const [i,t] of [...timers])if(t.at<=clock.now){timers.delete(i);t.fn();}}};
}
const clock=()=>({now:1_800_000_000_000});
test("Customer inactivity logs out after 15 minutes and preserves remembered email",()=>{
 const c=clock(),l=seed(customer,c),h=mount(c,l,store({customerToken:token(customer,c.now)}));
 c.now+=IDLE-1;h.run();assert.ok(h.session.getItem("customerToken"));
 c.now++;h.run();assert.equal(h.session.getItem("customerToken"),null);assert.equal(l.getItem("user"),null);
 assert.equal(l.getItem("arvic_customer_remembered_email_v1"),"saved@example.test");
 assert.deepEqual(h.redirects,["../authHTML/login.html"]);
});
test("Real activity in another customer tab extends the shared idle deadline",()=>{
 const c=clock(),l=seed(customer,c),a=mount(c,l,store({customerToken:token(customer,c.now)})),b=mount(c,l,store({customerToken:token(customer,c.now)}));
 c.now+=IDLE-2000;b.events.pointerdown({isTrusted:true});a.events.storage({key:META,newValue:l.getItem(META)});
 c.now+=2000;a.run();b.run();assert.ok(a.api.active());assert.ok(b.session.getItem("customerToken"));
 c.now+=IDLE-2000;a.run();b.events.storage({key:"user",newValue:null});
 assert.equal(a.session.getItem("customerToken"),null);assert.equal(b.session.getItem("customerToken"),null);
});
test("Returning after sleep expires before activity can renew the old session",()=>{
 const c=clock(),l=seed(customer,c),h=mount(c,l,store({customerToken:token(customer,c.now)}));
 c.now+=IDLE+1;h.events.pointerdown({isTrusted:true});assert.equal(h.session.getItem("customerToken"),null);assert.equal(l.getItem(META),null);
});
test("Opening login after a closed inactive customer tab releases stale account identity",async()=>{
 const c=clock(),l=seed(customer,c,c.now-IDLE),h=mount(c,l,store(),"/authHTML/login.html");
 assert.equal(l.getItem("user"),null);assert.equal(h.api.active(),null);
 await h.api.establish(staff,token(staff,c.now));assert.ok(h.session.getItem("frontDeskToken"));
});
test("Staff sessions and untrusted activity are not changed by customer idle policy",()=>{
 const c=clock(),l=seed(staff,c),h=mount(c,l,store({frontDeskToken:token(staff,c.now)}),"/frontdeskHTML/frontdeskDashboard.html");
 c.now+=IDLE+1;h.run();assert.ok(h.session.getItem("frontDeskToken"));assert.ok(h.api.active());
 const c2=clock(),l2=seed(customer,c2),b=mount(c2,l2,store({customerToken:token(customer,c2.now)}));
 c2.now+=IDLE-1000;b.events.click({isTrusted:false});c2.now+=1000;b.run();assert.equal(b.session.getItem("customerToken"),null);
});
test("Existing active customer timestamp survives navigation; returning tab checks expired deadline",()=>{
 const c=clock(),l=seed(customer,c,c.now-500000),h=mount(c,l,store({customerToken:token(customer,c.now)}));
 assert.equal(JSON.parse(l.getItem(META)).lastActivity,c.now-500000);
 c.now+=IDLE-500000;h.events.pageshow({persisted:true});assert.equal(l.getItem("user"),null);
});
