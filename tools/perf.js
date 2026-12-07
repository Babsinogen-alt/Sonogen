const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole();
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};}});
const w=dom.window,d=w.document;
setTimeout(()=>{
  const t0=Date.now();
  w.__showTab("biometry");
  const t1=Date.now();
  const ac=d.getElementById("b-ac");
  for(let i=0;i<10;i++){ ac.value=String(20+i*0.5); ac.dispatchEvent(new w.Event("input",{bubbles:true})); }
  const t2=Date.now();
  console.log("showTab biometry ms:",t1-t0,"10 keystrokes ms:",t2-t1, "per keystroke:",((t2-t1)/10).toFixed(1));
  // exam tab render
  w.__showTab("exam");
  const t3=Date.now();
  for(let i=0;i<5;i++){ const el=d.getElementById("ex-indication"); el.value="growth "+i; el.dispatchEvent(new w.Event("input",{bubbles:true})); }
  console.log("exam 5 keystrokes ms:",Date.now()-t3);
  process.exit(0);
},400);
