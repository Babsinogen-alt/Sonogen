const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push("jsdom: "+e.message)); vc.on("error",(...a)=>errs.push("console: "+a.join(" ")));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;
const set=(id,v)=>{const el=d.getElementById(id); if(!el) return console.log("MISSING",id); el.value=v; el.dispatchEvent(new w.Event("input",{bubbles:true})); el.dispatchEvent(new w.Event("change",{bubbles:true}));};
setTimeout(()=>{
  w.__showTab("doppler");
  set("dp-wk","32"); set("dp-d","0");
  set("dp-uapi","1.9"); set("dp-mcapi","1.1"); set("dp-mcapsv","1.55");
  console.log("DOPPLER:", d.getElementById("doppler-card").textContent.replace(/\s+/g," ").slice(0,900));
  const aedf=d.getElementById("dp-aedf"); if(aedf){aedf.checked=true;aedf.dispatchEvent(new w.Event("change",{bubbles:true}));}
  console.log("CRIT:", d.getElementById("crit-bar").textContent.replace(/\s+/g," ").slice(0,200));
  console.log("ERRORS:",errs.slice(0,5));
  process.exit(0);
},400);
