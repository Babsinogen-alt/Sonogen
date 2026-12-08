const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const { installBanksReader } = require("./banks-helper");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push("jsdom: "+e.message)); vc.on("error",(...a)=>errs.push("console: "+a.join(" ")));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){
    installBanksReader(w);w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{w.__printed=(w.__printed||0)+1};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};
 w.navigator.clipboard={writeText:t=>{w.__clip=t;return Promise.resolve();}};}});
const w=dom.window,d=w.document;
const set=(id,v)=>{const el=d.getElementById(id); if(!el) return console.log("MISSING",id); el.value=v; el.dispatchEvent(new w.Event("input",{bubbles:true})); el.dispatchEvent(new w.Event("change",{bubbles:true}));};
setTimeout(async()=>{
  // walk every exam in the catalog
  w.__showTab("home");
  const groups=[...d.querySelectorAll("[data-home-group]")].map(b=>b.getAttribute("data-home-group"));
  let started=0;
  for(const g of groups){
    const gb=d.querySelector('[data-home-group="'+g+'"]');
    if(!gb) { console.log("no group btn",g); continue; }
    gb.click();
    const exams=[...d.querySelectorAll("[data-exam]")].map(b=>b.getAttribute("data-exam"));
    for(const id of exams){ w.__startExam(id); started++; }
    const back=d.querySelector("[data-home-back]"); if(back) back.click();
  }
  console.log("Exams started:",started);
  // heavy workflow: growth scan with values
  w.__startExam("growth");
  set("ex-pid","T-001"); set("ex-indication","growth"); set("ex-approach","transvaginal");
  w.__showTab("biometry"); set("b-bpd","8.2"); set("b-ofd","9.6"); set("b-ac","30.1"); set("b-fl","6.2"); set("b-estwk","32");
  w.__showTab("doppler"); set("dp-uapi","1.42"); set("dp-mcapi","1.30"); set("dp-mcapsv","1.6");
  w.__showTab("anomaly");
  const secs=[...d.querySelectorAll("#anomaly-picker button, .chips button")].map(b=>b.getAttribute("data-section")).filter(Boolean);
  for(const s of secs.slice(0,6)){ const b=d.querySelector(`[data-section="${s}"]`); if(b) b.click(); }
  w.__showTab("organ");
  const osecs=[...d.querySelectorAll("[data-section]")].map(b=>b.getAttribute("data-section"));
  for(const s of osecs.slice(0,8)){ const b=d.querySelector(`[data-section="${s}"]`); if(b) b.click(); }
  w.__showTab("impress");
  w.__showTab("report");
  d.getElementById("ex-copy-full").click(); await new Promise(r=>setTimeout(r,60));
  console.log("clipboard len:", (w.__clip||"").length, "printed before:", w.__printed||0);
  d.getElementById("ex-print").click();
  console.log("print calls:", w.__printed||0);
  // save exam with consent
  d.getElementById("ex-consent").checked=true;
  d.getElementById("ex-save").click(); await new Promise(r=>setTimeout(r,80));
  console.log("save msg:", d.getElementById("ex-save-msg").textContent.slice(0,90));
  console.log("archive count:", JSON.parse(w.localStorage.getItem("babsinogen.exams.v1")||"[]").length);
  w.__showTab("log");
  await new Promise(r=>setTimeout(r,200));
  console.log("timeline:", d.getElementById("exam-timeline").textContent.replace(/\s+/g," ").slice(0,120));
  console.log("storage msg:", d.getElementById("storage-health").textContent.replace(/\s+/g," ").slice(0,120));
  // quiz — the home page needs the banks, which are fetched, so wait for them
  for (let i = 0; i < 40 && !d.querySelector(".topic-card"); i++) await new Promise(r=>setTimeout(r,100));
  w.__showTab("quiz");
  const t=[...d.querySelectorAll(".topic-card")][0]; if(t) t.click();
  await new Promise(r=>setTimeout(r,60));
  const opt=d.querySelector(".quiz-option"); if(opt) opt.click();
  await new Promise(r=>setTimeout(r,60));
  const sub=d.getElementById("quiz-submit"); if(sub) sub.click();
  await new Promise(r=>setTimeout(r,120));
  console.log("quiz:", d.getElementById("quiz-area").textContent.replace(/\s+/g," ").slice(0,120));
  console.log("ERRORS:", errs.slice(0,8));
  process.exit(0);
},400);
