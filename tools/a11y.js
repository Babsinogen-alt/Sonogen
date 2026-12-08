const fs=require("fs"),path=require("path"),{JSDOM,VirtualConsole}=require("jsdom");
const { installBanksReader } = require("./banks-helper");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const vc=new VirtualConsole();
const dom=new JSDOM(html,{runScripts:"dangerously",url:"http://localhost/index.html",pretendToBeVisual:true,virtualConsole:vc,
beforeParse(w){
    installBanksReader(w);w.matchMedia=q=>({matches:false,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(Date.now()),0);w.confirm=()=>true;w.print=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;
setTimeout(()=>{
  // 1. every form control has an accessible name
  const bad=[];
  d.querySelectorAll("input,select,textarea").forEach(el=>{
    if(el.type==="hidden"||el.type==="file") return;
    let name="";
    if(el.id){const l=d.querySelector('label[for="'+el.id+'"]'); if(l) name=l.textContent;}
    if(!name){ const p=el.closest("label"); if(p) name=p.textContent; }
    if(!name) name=el.getAttribute("aria-label")||"";
    if(!name.trim()) bad.push((el.id||el.name||el.className||el.tagName)+" type="+el.type);
  });
  console.log("unnamed controls:", bad.length, bad.slice(0,12));
  // 2. buttons without text
  const btns=[...d.querySelectorAll("button")].filter(b=>!b.textContent.trim() && !b.getAttribute("aria-label"));
  console.log("empty buttons:", btns.length, btns.slice(0,5).map(b=>b.id||b.className));
  // 3. duplicate ids
  const ids={}, dup=[];
  d.querySelectorAll("[id]").forEach(e=>{ if(ids[e.id]) dup.push(e.id); ids[e.id]=1; });
  console.log("duplicate ids:", dup.length, dup.slice(0,10));
  // 4. heading order
  console.log("h1:", d.querySelectorAll("h1").length, "h2:", d.querySelectorAll("h2").length, "h3:", d.querySelectorAll("h3").length);
  // 5. lang + title
  console.log("lang:", d.documentElement.lang, "| title:", d.title.slice(0,40));
  // 6. keyboard: press / opens search
  const ev=new w.KeyboardEvent("keydown",{key:"/",bubbles:true}); d.body.dispatchEvent(ev);
  console.log("search open after /:", !d.getElementById("jump-overlay").hidden);
  const esc=new w.KeyboardEvent("keydown",{key:"Escape",bubbles:true}); d.body.dispatchEvent(esc);
  console.log("search closed after Esc:", d.getElementById("jump-overlay").hidden);
  process.exit(0);
},2600);
