const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push("jsdom: "+e.message)); vc.on("error",(...a)=>errs.push("console: "+a.join(" ")));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{w.__printed=(w.__printed||0)+1};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};
 w.navigator.clipboard={writeText:t=>{w.__clip=t;return Promise.resolve();}};}});
const w=dom.window,d=w.document;
const set=(id,v)=>{const el=d.getElementById(id); if(!el) return console.log("MISSING",id); el.value=v; el.dispatchEvent(new w.Event("input",{bubbles:true}));};
setTimeout(()=>{
  w.__startExam("growth");
  set("ex-pid","F-77"); set("ex-indication","growth");
  w.__showTab("biometry"); set("b-bpd","8.4"); set("b-ofd","9.8"); set("b-ac","31"); set("b-fl","6.3"); set("b-estwk","32");
  w.__showTab("report");
  d.getElementById("ex-preview-btn").click();
  const pv=d.getElementById("report-preview");
  console.log("preview chars:", pv.textContent.length, "| head:", pv.textContent.replace(/\s+/g," ").slice(0,160));
  console.log("aria:", d.getElementById("ex-preview-btn").getAttribute("aria-expanded"));
  console.log("printed:", w.__printed||0);
  d.getElementById("ex-print").click();
  console.log("printed after print:", w.__printed||0);
  console.log("report-body head:", d.getElementById("report-body").textContent.replace(/\s+/g," ").slice(0,120));
  console.log("ERRORS:", errs.slice(0,5));
  process.exit(0);
},400);
