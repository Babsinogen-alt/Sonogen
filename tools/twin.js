const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push("jsdom: "+e.message)); vc.on("error",(...a)=>errs.push("console: "+a.join(" ")));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;
const set=(id,v)=>{const el=d.getElementById(id); if(!el) return console.log("MISSING",id); el.value=v; el.dispatchEvent(new w.Event("input",{bubbles:true})); el.dispatchEvent(new w.Event("change",{bubbles:true}));};
setTimeout(()=>{
  w.__startExam("twins");
  setTimeout(()=>{
    console.log("active exam:", (w.__showTab("exam"), d.getElementById("exam-bar").textContent.replace(/\s+/g," ").slice(0,80)));
    const fet=d.getElementById("ex-fetuses"); fet.value="Twins"; fet.dispatchEvent(new w.Event("change",{bubbles:true}));
    set("ex-chorion","MCDA");
    w.__showTab("biometry");
    set("twA-label","presenting"); set("twA-ac","28"); set("twA-fl","5.6"); set("twA-bpd","7.6"); set("twA-hc","27"); set("twA-ua","AEDF");
    set("twB-label","upper"); set("twB-ac","26"); set("twB-fl","5.2"); set("twB-bpd","7.2"); set("twB-hc","25.5");
    set("b-estwk","30");
    const multi=d.getElementById("multi-out");
    console.log("MULTI:", multi.textContent.replace(/\s+/g," ").slice(0,700));
    console.log("TWIN CARD:", d.getElementById("twin-card").textContent.replace(/\s+/g," ").slice(0,300));
    console.log("CRIT:", d.getElementById("crit-bar").textContent.replace(/\s+/g," ").slice(0,200));
    console.log("ERRORS:", errs.slice(0,6));
    process.exit(0);
  },300);
},400);
