const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push("jsdom: "+e.message)); vc.on("error",(...a)=>errs.push("console: "+a.join(" ")));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;
const set=(id,v)=>{const el=d.getElementById(id); if(!el) return; el.value=v; el.dispatchEvent(new w.Event("input",{bubbles:true}));};
setTimeout(()=>{
  // seed two saved exams
  const store=[{date:"2026-11-01T09:00:00.000Z",exam:"growth",pid:"Z-9",efw:1200,gaLabel:"30w0d"},{date:"2026-11-20T09:00:00.000Z",exam:"growth",pid:"Z-9",efw:1500,gaLabel:"32w5d"}];
  w.localStorage.setItem("babsinogen.exams.v1",JSON.stringify(store));
  w.__showTab("log");
  setTimeout(()=>{
    const delBtns=[...d.querySelectorAll("[data-delete]")];
    console.log("delete buttons:", delBtns.length);
    if(delBtns.length){
      delBtns[0].click();
      console.log("after delete:", JSON.parse(w.localStorage.getItem("babsinogen.exams.v1")).length);
      console.log("toast:", d.getElementById("undo-toast").textContent.replace(/\s+/g," "));
      const u=d.getElementById("undo-now"); if(u) u.click();
      console.log("after undo:", JSON.parse(w.localStorage.getItem("babsinogen.exams.v1")).length);
    }
    console.log("ERRORS:",errs.slice(0,4));
    process.exit(0);
  },500);
},400);
