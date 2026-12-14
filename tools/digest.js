const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push("jsdom: "+e.message)); vc.on("error",(...a)=>errs.push("console: "+a.join(" ")));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};
w.navigator.clipboard={writeText:t=>{w.__clip=t;return Promise.resolve();}};}});
const w=dom.window,d=w.document;
const set=(id,v)=>{const el=d.getElementById(id); if(!el) return console.log("MISSING",id); el.value=v; el.dispatchEvent(new w.Event("input",{bubbles:true}));};
setTimeout(()=>{
  w.__showTab("exam");
  console.log("empty digest:", d.getElementById("digest-card").textContent.replace(/\s+/g," ").slice(0,120));
  // The digest only draws rows once an exam is open; without this the tool
  // crashed on rows[0] in the empty state before it ever printed anything.
  w.__startExam("growth");
  w.__showTab("dating"); set("d-crl","62"); set("d-scandate","2026-06-01");
  w.__showTab("biometry"); set("b-ac","30.1"); set("b-fl","6.2"); set("b-bpd","8.2"); set("b-ofd","9.6"); set("b-estwk","32");
  w.__showTab("doppler"); set("dp-uapi","1.5"); set("dp-mcapi","1.1"); set("dp-mcapsv","45");
  w.__showTab("exam"); set("ex-cx","22");
  // The card only re-renders when the app's own part-renderer runs; ask for
  // the digest explicitly so the print below reads the rows, not the empty state.
  w.__mountDigest();
  console.log("DIGEST:", d.getElementById("digest-card").textContent.replace(/\s+/g," ").slice(0,400));
  const rows=[...d.querySelectorAll("#digest-card .digest-row")];
  console.log("rows:", rows.length, "| click first ->", rows[0] ? (rows[0].click(), w.__currentTab) : "no rows");
  console.log("gaW debug:", (function(){try{var G=w.assignGestationalAge();return JSON.stringify({method:G.method,days:G.preferredDays,edd:G.preferredEDD&&G.preferredEDD.toISOString().slice(0,10)});}catch(e){return "err "+e.message;}})());
  console.log("efw pct inputs:", d.getElementById("b-estwk").value, d.getElementById("b-estd").value);
  console.log("ERRORS:", errs.slice(0,4));
  process.exit(0);
},400);
