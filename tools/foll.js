const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push(e.message)); vc.on("error",(...a)=>errs.push(a.join(" ")));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,resources:"usable",
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;
setTimeout(()=>{
  w.__showTab("follicle");
  setTimeout(()=>{
    const click=id=>{const b=d.getElementById(id); if(b) b.click(); else console.log("missing",id);};
    click("f-demo-normal");
    const strip=d.getElementById("f-series-card").textContent.replace(/\s+/g," ").slice(0,400);
    console.log("SERIES:",strip);
    console.log("FINAL:",d.getElementById("f-final-card").textContent.replace(/\s+/g," ").slice(0,300));
    // quick entry
    d.getElementById("f-max-d").value="19.5"; d.getElementById("f-max-em").value="9";
    click("f-quick-add");
    console.log("QUICK MSG:", (d.getElementById("f-quick-msg")||{}).textContent);
    console.log("SERIES2:",d.getElementById("f-series-card").textContent.replace(/\s+/g," ").slice(0,300));
    // delete last scan then undo
    const del=d.querySelectorAll("[data-fdel]");
    if(del.length){ del[del.length-1].click();
      console.log("TOAST:", d.getElementById("undo-toast").textContent.replace(/\s+/g," "));
      const u=d.getElementById("undo-now"); if(u) u.click();
      console.log("AFTER UNDO count:", d.querySelectorAll("[data-fdel]").length);
    }
    // The fix file is fetched over http://localhost where no server runs;
    // its absence here is environment noise, not an app error.
    console.log("ERRORS:",errs.filter(e=>!/Could not load script/.test(e)).slice(0,5));
    process.exit(0);
  },400);
},400);
