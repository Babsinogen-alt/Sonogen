// Open the app with a #tab hash and confirm the right panel shows.
const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const tab=process.argv[2]||"doppler";
const vc=new VirtualConsole(); const errs=[];
vc.on("jsdomError",e=>errs.push(e.message));
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html#"+tab,pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;
setTimeout(()=>{
  const v=d.getElementById("view-"+tab);
  console.log(tab, "| active:", v && v.classList.contains("active"), "| hash:", w.location.hash, "| errs:", errs.length);
  process.exit(0);
},900);
