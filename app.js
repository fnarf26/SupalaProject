"use strict";
const projects=[
 {id:"auroka",name:"Auro",accent:"ka",short:"Auroka",category:"Personal finance",group:"systems",status:"Web app",color:"#2563eb",dark:"#004ac6",kind:"finance",iconImg:"assets/auroka-icon.svg",desc:"A personal finance web app with ledger balance calculation, monthly budget charts, and granular expense tracking.",detail:"Built with Next.js, TypeScript, and 4-tier Clean Architecture to help users understand money, manage wallets, and track spending through a centralized ledger system.",features:["Dynamic ledger balance calculation across wallets","100% monthly income budget allocation donut chart","Header-detail transactions, friend orders, and worthiness ratings"],tags:["Next.js","Finance"],link:"https://github.com/mazkama/auroka",linkLabel:"View on GitHub"},
 {id:"megawe",name:"Me",accent:"gawe",short:"Megawe",category:"Career workflow",group:"tools",status:"In development",color:"#68a5ff",dark:"#205ec8",kind:"jobs",desc:"An application to record your job applications and assist throughout the hiring process.",detail:"Megawe organizes every job application you submit in one place—tracking companies, positions, application stages, and key steps so you stay prepared from submission to interview.",features:["Structured log of all active and past job applications","Stage tracking across applied, screening, interview, and offer","Guided workflow tools to assist the application process"],tags:["Productivity","Career"]},
 {id:"ranu",name:"Danau ",accent:"Ranu",short:"Danau Ranu",category:"Interactive game",group:"experiences",status:"Playable experiment",color:"#4fd5af",dark:"#08765c",kind:"lake",desc:"A multiplayer fishing-world experiment set beside a scenic lake.",detail:"An interactive browser game built around fishing, exploration, and meeting other players in a shared world.",features:["Shared fishing-world concept","Exploration and collection","Designed for desktop and mobile play"],tags:["Web","Game"],link:"https://mancing.kuloalan.online/",linkLabel:"Open project"},
 {id:"papamer",name:"Galeri ",accent:"Papamer",short:"Galeri Papamer",category:"Media gallery",group:"experiences",status:"Flutter app",color:"#ff995e",dark:"#9e3418",kind:"gallery",desc:"A sleek, high-performance Flutter photo and video gallery inspired by modern One UI design.",detail:"Built with Flutter, Riverpod, and Clean Architecture featuring real device media storage access, free pinch-to-zoom, chronological grouping, smart album exploration, and slide-up file details.",features:["Full device media access with live loading progress","Free 2-finger pinch-to-zoom, double-tap zoom, and file details","Dynamic album covers, customizable grids, and fast scrollbar"],tags:["Flutter","Android"],link:"https://github.com/fnarf26/Galeri-Papamer",linkLabel:"View on GitHub"},
 {id:"rikra",name:"Rikra ",accent:"Carik Wicara",short:"Rikra Wicara",category:"Encrypted messaging",group:"systems",status:"Flutter + Go",color:"#177263",dark:"#5c0d09",kind:"chat",iconImg:"assets/rikra-icon.png",desc:"An end-to-end encrypted private chat app with Liquid Glass Bali aesthetics and a zero-knowledge relay.",detail:"Rikra (Carik Wicara) combines client-side X25519 and AES-256-GCM cryptography with a Golang and PostgreSQL zero-knowledge relay for private chats, groups, voice/video calls, and encrypted backups.",features:["Client-side X25519 + AES-256-GCM end-to-end encryption","Zero-knowledge Golang + PostgreSQL offline message relay","Liquid Glass Bali palette with light/dark modes and local preview"],tags:["E2EE","Flutter","Go"],link:"https://github.com/fnarf26/rikra-carik-wicara",linkLabel:"View on GitHub"},
 {id:"pdf",name:"Supala ",accent:"PDF",short:"Supala PDF",category:"Document suite",group:"tools",status:"Cross-platform",color:"#b194ff",dark:"#6535b5",kind:"pdf",desc:"A cross-platform desktop and mobile app for opening, reading, and editing PDF files on Windows, Linux, macOS, and Android.",detail:"A unified PDF reader and editor designed to run smoothly across PC (Windows, Linux, macOS) and Android—making viewing, annotating, and editing documents effortless on any device.",features:["Runs across Windows, Linux, macOS, and Android","Fast PDF rendering with smooth navigation and search","Built-in tools to annotate, organize, and edit PDF pages"],tags:["Desktop","Android","PDF"]},
 {id:"wgarage",name:"W",accent:"Garage",short:"WGarage",category:"POS & Inventory",group:"systems",status:"Web app",color:"#f97316",dark:"#9a3412",kind:"pos",iconImg:"assets/wgarage-icon.png",desc:"A full-stack stock management and Point of Sale (POS) system for motorcycle parts and workshop stores.",detail:"Built with Next.js, TypeScript, Prisma, and MySQL—featuring role-based access for admins and cashiers, SKU/barcode POS checkout, stock mutation audits, and 58mm/80mm thermal receipt printing.",features:["Fast POS checkout with SKU/barcode search and Rupiah calculation","Real-time stock tracking, restock, opname, and StockMovement audit","58mm & 80mm thermal receipt printing with transaction history"],tags:["Next.js","POS","MySQL"],link:"https://github.com/fnarf26/WGarage",linkLabel:"View on GitHub"}
];
const icons={
 finance:'<rect x="4" y="8" width="23" height="18" rx="3"/><path d="M7 8V6a2 2 0 012-2h14a2 2 0 012 2v2"/><path d="M21 15h7v6h-7a3 3 0 010-6z"/><circle cx="22" cy="18" r=".8"/>',
 jobs:'<rect x="4" y="10" width="25" height="17" rx="3"/><path d="M12 10V7a2 2 0 012-2h5a2 2 0 012 2v3"/><path d="M4 16h25"/><path d="M13 21l2.5 2.5L20 19"/>',
 lake:'<path d="M4 15c7-8 14-8 22-3-8 9-15 9-22 3zm18-2 7-6 1 13-8-5M7 15h.1M3 23c6-2 9 2 14 0s8-2 13 0"/><circle cx="9" cy="15" r="1"/>',
 gallery:'<rect x="4" y="6" width="21" height="21" rx="3"/><path d="M25 10h2a2 2 0 012 2v13a3 3 0 01-3 3H11a2 2 0 01-2-2v-1"/><path d="M6 23l6-6 4 4 3-3 6 5"/><circle cx="19" cy="12" r="2"/>',
 chat:'<path d="M5 7a3 3 0 013-3h17a3 3 0 013 3v13a3 3 0 01-3 3H13l-6 5v-5H8a3 3 0 01-3-3V7z"/><rect x="13" y="13" width="7" height="5.5" rx="1"/><path d="M14.5 13v-2a2 2 0 014 0v2"/>',
 pdf:'<path d="M7 4h12l6 6v19H7z"/><path d="M19 4v6h6"/><path d="M11 15h8M11 20h5"/><path d="M19 25l6.5-6.5 2.5 2.5L21.5 27.5 18 28.5z"/>'
};
const byId=id=>document.getElementById(id);
const icon=p=>'<span class="app-icon'+(p.iconImg?' has-img':'')+'" style="--app:'+p.color+'">'+(p.iconImg?'<img src="'+p.iconImg+'" alt="">':'<svg viewBox="0 0 33 33" aria-hidden="true">'+icons[p.kind]+'</svg>')+'</span>';
function graph(p){
 if(p.kind==="finance")return '<svg class="mock-graph" viewBox="0 0 180 90"><circle cx="46" cy="46" r="25" fill="none" stroke="#2c323d" stroke-width="11"/><circle cx="46" cy="46" r="25" fill="none" stroke="#f0c951" stroke-width="11" stroke-dasharray="78 158" transform="rotate(-90 46 46)"/><circle cx="46" cy="46" r="25" fill="none" stroke="#4fd5af" stroke-width="11" stroke-dasharray="48 158" stroke-dashoffset="-78" transform="rotate(-90 46 46)"/><circle cx="46" cy="46" r="25" fill="none" stroke="#68a5ff" stroke-width="11" stroke-dasharray="32 158" stroke-dashoffset="-126" transform="rotate(-90 46 46)"/><text x="46" y="49" fill="#f7e6a3" font-size="8" font-family="monospace" text-anchor="middle">100%</text><rect x="88" y="14" width="82" height="22" rx="3" fill="#232830" stroke="#f0c95155"/><rect x="94" y="20" width="28" height="4" rx="1" fill="#f0c951"/><rect x="94" y="27" width="46" height="4" rx="1" fill="#7c8798"/><rect x="88" y="42" width="82" height="36" rx="3" fill="#1e232a"/><path d="M96 70 112 60 128 64 146 50 162 54" fill="none" stroke="#f0c951" stroke-width="2"/><circle cx="146" cy="50" r="2.5" fill="#4fd5af"/><circle cx="162" cy="54" r="2.5" fill="#f0c951"/></svg>';
 if(p.kind==="jobs")return '<svg class="mock-graph" viewBox="0 0 180 90"><g fill="#222731"><rect x="6" y="10" width="52" height="72" rx="4"/><rect x="64" y="10" width="52" height="72" rx="4"/><rect x="122" y="10" width="52" height="72" rx="4"/></g><g fill="#8ea4c8" font-size="5.5" font-family="monospace"><text x="12" y="20">APPLIED</text><text x="70" y="20">INTERVIEW</text><text x="128" y="20">OFFER</text></g><rect x="11" y="26" width="42" height="15" rx="2.5" fill="#2f3949"/><rect x="15" y="30" width="22" height="3" rx="1" fill="#68a5ff"/><rect x="15" y="35" width="30" height="2.5" rx="1" fill="#6e7c91"/><rect x="11" y="45" width="42" height="15" rx="2.5" fill="#2f3949"/><rect x="15" y="49" width="26" height="3" rx="1" fill="#9cc2ff"/><rect x="15" y="54" width="20" height="2.5" rx="1" fill="#6e7c91"/><rect x="69" y="26" width="42" height="18" rx="2.5" fill="#263b57" stroke="#68a5ff"/><rect x="73" y="31" width="24" height="3" rx="1" fill="#eef5ff"/><rect x="73" y="37" width="30" height="2.5" rx="1" fill="#68a5ff"/><rect x="127" y="26" width="42" height="18" rx="2.5" fill="#1e3c38" stroke="#4fd5af"/><path d="M142 35l3.5 3.5 7-7" fill="none" stroke="#4fd5af" stroke-width="2" stroke-linecap="round"/></svg>';
 if(p.kind==="lake")return '<svg class="mock-landscape" viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s'+p.id+'" x2="0" y2="1"><stop stop-color="#96bdc5"/><stop offset="1" stop-color="#d3c7a9"/></linearGradient></defs><path fill="url(#s'+p.id+')" d="M0 0h200v110H0z"/><path fill="#526f71" d="M0 61 43 19 75 52 117 12 155 51 175 24 200 52v58H0z"/><path fill="#304e46" d="M0 67 35 36 83 68 131 40 180 70 200 45v65H0z"/><path fill="#578f91" d="M0 73q90-15 200 0v37H0z"/><path stroke="#adcaca" d="M0 82h86m28-3h70m-111 16h107" opacity=".7"/><path fill="#8e805b" d="M0 110h38l54-23-9-8-56 15H0z"/><path stroke="#d9e6df" stroke-width="1.2" d="M90 84l12-22 23 16"/><circle cx="104" cy="62" r="3" fill="#f6db92"/></svg>';
 if(p.kind==="gallery")return '<svg class="mock-graph" viewBox="0 0 180 90"><defs><linearGradient id="gp1" x2="1" y2="1"><stop stop-color="#ff995e"/><stop offset="1" stop-color="#5d2326"/></linearGradient><linearGradient id="gp2" x2="1" y2="1"><stop stop-color="#68a5ff"/><stop offset="1" stop-color="#223557"/></linearGradient></defs><rect x="8" y="8" width="76" height="74" rx="5" fill="url(#gp1)"/><circle cx="62" cy="26" r="8" fill="#ffe1b0"/><path d="M8 70 30 46 47 61 63 44 84 68v14H8z" fill="#3a171c"/><rect x="14" y="69" width="38" height="4" rx="2" fill="#ffe7d6"/><rect x="92" y="8" width="37" height="34" rx="4" fill="url(#gp2)"/><path d="M92 35 106 23 116 31 129 21v21H92z" fill="#18263d"/><rect x="135" y="8" width="37" height="34" rx="4" fill="#3b4d46"/><circle cx="154" cy="24" r="9" fill="#9dd5b8"/><rect x="92" y="48" width="37" height="34" rx="4" fill="#46374b"/><rect x="102" y="57" width="17" height="15" rx="2" fill="#e991b9"/><rect x="135" y="48" width="37" height="34" rx="4" fill="#2c333f"/><circle cx="152" cy="63" r="6" fill="none" stroke="#ff995e" stroke-width="2"/><path d="M157 68l5 5" stroke="#ff995e" stroke-width="2" stroke-linecap="round"/></svg>';
 if(p.kind==="chat")return '<svg class="mock-graph" viewBox="0 0 180 90"><rect x="46" y="7" width="88" height="14" rx="7" fill="#1b343b" stroke="#65cddd88"/><rect x="55" y="13" width="6" height="5" rx="1" fill="#65cddd"/><path d="M56.5 13v-1.8a1.5 1.5 0 013 0V13" fill="none" stroke="#65cddd" stroke-width="1.2"/><text x="95" y="16.5" fill="#b6f6e8" font-size="6" font-family="monospace" text-anchor="middle">E2EE · X25519</text><rect x="12" y="28" width="96" height="18" rx="6" fill="#26313a" stroke="#dbc6ae44"/><rect x="20" y="34" width="54" height="3" rx="1.5" fill="#d8e3e8"/><rect x="20" y="40" width="36" height="2.5" rx="1.2" fill="#8fa3ad"/><rect x="72" y="52" width="96" height="18" rx="6" fill="#177263" stroke="#52c0a788"/><rect x="82" y="58" width="58" height="3" rx="1.5" fill="#eefcf9"/><rect x="82" y="64" width="38" height="2.5" rx="1.2" fill="#9de5d5"/><rect x="12" y="75" width="156" height="9" rx="4.5" fill="#202830" stroke="#65cddd33"/><circle cx="161" cy="79.5" r="3" fill="#d44601"/></svg>';
 if(p.kind==="pos")return '<svg class="mock-graph" viewBox="0 0 180 90"><rect x="8" y="8" width="102" height="74" rx="3" fill="#1e222b"/><rect x="14" y="14" width="42" height="26" rx="2.5" fill="#292f3b" stroke="#f9731666"/><rect x="19" y="19" width="20" height="3.5" rx="1" fill="#f97316"/><rect x="19" y="26" width="28" height="3" rx="1" fill="#9aa3b2"/><rect x="62" y="14" width="42" height="26" rx="2.5" fill="#292f3b"/><rect x="67" y="19" width="22" height="3.5" rx="1" fill="#fb923c"/><rect x="67" y="26" width="26" height="3" rx="1" fill="#9aa3b2"/><rect x="14" y="46" width="42" height="26" rx="2.5" fill="#292f3b"/><rect x="19" y="51" width="24" height="3.5" rx="1" fill="#4fd5af"/><rect x="19" y="58" width="20" height="3" rx="1" fill="#9aa3b2"/><rect x="62" y="46" width="42" height="26" rx="2.5" fill="#292f3b"/><rect x="67" y="51" width="18" height="3.5" rx="1" fill="#68a5ff"/><rect x="67" y="58" width="28" height="3" rx="1" fill="#9aa3b2"/><rect x="116" y="8" width="56" height="74" rx="3" fill="#252933" stroke="#f9731655"/><text x="144" y="19" fill="#fed7aa" font-size="5.5" font-family="monospace" text-anchor="middle">POS RECEIPT</text><path d="M123 26h42M123 34h30M123 41h36M123 48h26M123 56h42" stroke="#646d7d" stroke-width="2" stroke-linecap="round"/><rect x="122" y="64" width="44" height="12" rx="2" fill="#f97316"/><text x="144" y="72" fill="#fff" font-size="6" font-family="monospace" text-anchor="middle">BAYAR</text></svg>';
 return '<svg class="mock-graph" viewBox="0 0 180 90"><rect x="8" y="8" width="28" height="74" rx="3" fill="#22252f"/><rect x="13" y="14" width="18" height="22" rx="1.5" fill="#323645" stroke="#b194ff"/><rect x="13" y="42" width="18" height="22" rx="1.5" fill="#2b2f3d"/><rect x="44" y="8" width="128" height="14" rx="3" fill="#242733"/><circle cx="54" cy="15" r="2.5" fill="#b194ff"/><rect x="62" y="13" width="24" height="4" rx="1.5" fill="#464b5e"/><rect x="92" y="13" width="20" height="4" rx="1.5" fill="#b194ff88"/><text x="145" y="17" fill="#c7b3ff" font-size="5.5" font-family="monospace" text-anchor="middle">PDF EDIT</text><rect x="58" y="27" width="100" height="44" rx="2.5" fill="#eceaf2"/><rect x="66" y="34" width="44" height="4" rx="1" fill="#2a2d3a"/><rect x="66" y="42" width="82" height="3" rx="1" fill="#9a9db0"/><rect x="66" y="48" width="64" height="5" rx="1" fill="#b194ff66"/><path d="M68 62q10-6 18 0t18-2" fill="none" stroke="#6535b5" stroke-width="1.8" stroke-linecap="round"/><text x="108" y="82" fill="#999eb0" font-size="5.5" font-family="monospace" text-anchor="middle">WIN · LINUX · MAC · ANDROID</text></svg>';
}
const preview=p=>'<div class="preview" style="--app:'+p.color+';background:linear-gradient(140deg,'+p.dark+',#232630 75%)"><div class="mock-window"><div class="mock-bar"><i></i><i></i><i></i><span>'+p.short.toUpperCase()+' / '+p.status.toUpperCase()+'</span></div><div class="mock-layout"><div class="mock-aside"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="mock-content">'+graph(p)+'</div></div></div></div>';
byId("appGrid").innerHTML=projects.map(p=>'<button class="app-shortcut" data-detail="'+p.id+'" aria-label="Explore '+p.short+'">'+icon(p)+'<span>'+p.short+'</span></button>').join("");
const heroOrbits=[
 {deg:-152,rx:.46,ry:.40,r:-8},
 {deg:176,rx:.45,ry:.36,r:6},
 {deg:136,rx:.39,ry:.36,r:-4},
 {deg:-92,rx:.36,ry:.36,r:5},
 {deg:-28,rx:.46,ry:.40,r:7},
 {deg:4,rx:.45,ry:.36,r:-6},
 {deg:44,rx:.39,ry:.36,r:4}
];
const heroSection=byId("home"),heroApps=byId("heroApps"),orbit1=byId("orbit1"),orbit2=byId("orbit2"),orbit3=byId("orbit3");
heroApps.innerHTML=projects.map((p,i)=>{const s=heroOrbits[i%heroOrbits.length];return '<button class="hero-app" tabindex="-1" data-detail="'+p.id+'" aria-label="Explore '+p.short+'" style="--app:'+p.color+'"><span class="hero-bob" style="--r:'+s.r+'deg;--d:'+(i*-1.1)+'s">'+icon(p)+'</span></button>'}).join("");
const heroAppEls=[...heroApps.querySelectorAll(".hero-app")];
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
let orbitAngle=0,scrollVel=0,scrollDir=1,lastScrollY=window.scrollY,lastOrbitTime=0,orbitRaf=0;
function positionHeroOrbit(){
 const w=heroSection.clientWidth,h=heroSection.clientHeight;
 const maxRx=Math.min(w*0.45,640),maxRy=Math.min((h-60)*0.39,335);
 heroAppEls.forEach((el,i)=>{
  const s=heroOrbits[i%heroOrbits.length];
  const rad=(s.deg+orbitAngle)*Math.PI/180;
  const rx=maxRx*(s.rx/0.46),ry=maxRy*(s.ry/0.36);
  el.style.setProperty("--ox",(Math.cos(rad)*rx).toFixed(1)+"px");
  el.style.setProperty("--oy",(Math.sin(rad)*ry).toFixed(1)+"px");
 });
 if(orbit1)orbit1.style.setProperty("--rot",(orbitAngle*0.9).toFixed(2)+"deg");
 if(orbit2)orbit2.style.setProperty("--rot",(orbitAngle*-0.65).toFixed(2)+"deg");
 if(orbit3)orbit3.style.setProperty("--rot",(orbitAngle*0.42).toFixed(2)+"deg");
}
function stepOrbit(now){
 const dt=Math.min(0.05,Math.max(0,(now-lastOrbitTime)/1000));
 lastOrbitTime=now;
 if(reduceMotion.matches){orbitRaf=0;return}
 const idleSpeed=3.6*scrollDir;
 orbitAngle+=(idleSpeed+scrollVel)*dt;
 scrollVel*=Math.exp(-5.5*dt);
 if(Math.abs(scrollVel)<0.08)scrollVel=0;
 if(window.scrollY<heroSection.offsetHeight+120)positionHeroOrbit();
 orbitRaf=requestAnimationFrame(stepOrbit);
}
function startOrbit(){
 if(reduceMotion.matches||orbitRaf)return;
 lastOrbitTime=performance.now();
 orbitRaf=requestAnimationFrame(stepOrbit);
}
function onOrbitScroll(){
 const y=window.scrollY,dy=y-lastScrollY;
 lastScrollY=y;
 if(dy!==0&&!reduceMotion.matches){
  scrollDir=dy>0?1:-1;
  scrollVel=Math.max(-720,Math.min(720,scrollVel+dy*2.2));
 }
}
positionHeroOrbit();
startOrbit();
window.addEventListener("scroll",onOrbitScroll,{passive:true});
window.addEventListener("resize",positionHeroOrbit);
reduceMotion.addEventListener?.("change",()=>{if(reduceMotion.matches){cancelAnimationFrame(orbitRaf);orbitRaf=0;scrollVel=0}else{startOrbit()}});
const waterMap=document.querySelector("#water feDisplacementMap"),waterNoise=document.querySelector("#water feTurbulence"),studioOrb=byId("studioOrb");
let waterRaf=0;
function splash(host,surface,e){
 if(reduceMotion.matches||!surface)return;
 const r=surface.getBoundingClientRect(),x=(e.clientX||r.left+r.width/2)-r.left,y=(e.clientY||r.top+r.height/2)-r.top;
 [0,170,340].forEach(delay=>setTimeout(()=>{const s=document.createElement("i");s.className="ripple";s.style.left=x+"px";s.style.top=y+"px";surface.append(s);s.addEventListener("animationend",()=>s.remove())},delay));
 document.querySelectorAll(".water").forEach(b=>b.classList.remove("water"));
 host.classList.add("water");cancelAnimationFrame(waterRaf);
 const t0=performance.now();
 const tick=now=>{const t=(now-t0)/1150;if(t>=1){waterMap.setAttribute("scale","0");host.classList.remove("water");return}const amp=(1-t)*(1-t)*18;waterMap.setAttribute("scale",(amp*Math.sin(t*20)).toFixed(2));waterNoise.setAttribute("baseFrequency",(0.015+t*0.02).toFixed(4)+" "+(0.05-t*0.025).toFixed(4));waterRaf=requestAnimationFrame(tick)};
 waterRaf=requestAnimationFrame(tick);
}
heroApps.addEventListener("pointerover",e=>{const b=e.target.closest(".hero-app");if(b&&!b.contains(e.relatedTarget))splash(b,b.querySelector(".app-icon"),e)});
heroApps.addEventListener("pointerdown",e=>{const b=e.target.closest(".hero-app");if(b)splash(b,b.querySelector(".app-icon"),e)});
if(studioOrb){
 const orbSurface=studioOrb.querySelector(".orb-surface");
 studioOrb.addEventListener("pointerover",e=>{if(!studioOrb.contains(e.relatedTarget))splash(studioOrb,orbSurface,e)});
 studioOrb.addEventListener("pointerdown",e=>splash(studioOrb,orbSurface,e));
}
function renderCards(filter="all"){
 const visible=projects.filter(p=>filter==="all"||p.group===filter);
 byId("cards").innerHTML=visible.map(p=>'<article class="card" style="--app:'+p.color+';--app-dark:'+p.dark+'"><div class="card-label"><strong>'+String(projects.indexOf(p)+1).padStart(2,"0")+'</strong><span>'+p.category+'</span></div>'+preview(p)+'<div class="card-body">'+icon(p)+'<h3>'+p.name+'<span>'+p.accent+'</span></h3><p>'+p.desc+'</p><div class="tags"><span class="tag status">'+p.status+'</span>'+p.tags.map(t=>'<span class="tag">'+t+'</span>').join("")+'</div><button class="card-more" data-detail="'+p.id+'">Explore '+p.short+'</button></div></article>').join("");
}
renderCards();
let activeFilter="all";
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>{x.classList.toggle("chosen",x===b);x.setAttribute("aria-pressed",String(x===b))});renderCards(activeFilter)}));
let lastFocus=null;
function openDialog(id){lastFocus=document.activeElement;byId(id).showModal();document.body.style.overflow="hidden";}
function closeDialog(id){const d=byId(id);if(d.open)d.close();}
document.querySelectorAll("dialog").forEach(d=>{d.addEventListener("close",()=>{if(!document.querySelector("dialog[open]"))document.body.style.overflow="";lastFocus?.focus?.()});d.addEventListener("click",e=>{if(e.target===d)closeDialog(d.id)})});
document.addEventListener("click",e=>{
 const target=e.target.closest("[data-detail]");
 if(target){const p=projects.find(x=>x.id===target.dataset.detail);if(!p)return;byId("projectDetail").innerHTML=icon(p)+'<h2 id="detailTitle">'+p.name+p.accent+'</h2><div class="tags"><span class="tag">'+p.status+'</span><span class="tag">'+p.category+'</span></div><p>'+p.detail+'</p><div class="detail-preview">'+preview(p)+'</div><h3>Key highlights</h3><ul>'+p.features.map(f=>'<li>'+f+'</li>').join("")+'</ul>'+(p.link?'<a class="button primary" href="'+p.link+'" target="_blank" rel="noopener noreferrer">'+(p.linkLabel||"Open project")+'</a>':'<button class="button secondary" data-close="projectDialog">Back to lineup</button>');openDialog("projectDialog")}
 const close=e.target.closest("[data-close]");if(close)closeDialog(close.dataset.close);
});
const theme=byId("themeToggle");
function applyTheme(t){document.documentElement.dataset.theme=t;theme.setAttribute("aria-label","Switch to "+(t==="light"?"dark":"light")+" mode");try{localStorage.setItem("supala-theme",t)}catch{}}
try{const t=localStorage.getItem("supala-theme");if(t==="dark"||t==="light")applyTheme(t)}catch{}
theme.addEventListener("click",()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
const menu=byId("menuToggle"),nav=byId("nav");
function hideMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation")}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",hideMenu));
let toastTimer;
function toast(msg){const el=byId("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
async function copyText(value,success){try{await navigator.clipboard.writeText(value);toast(success)}catch{const t=document.createElement("textarea");t.value=value;t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();let ok=false;try{ok=document.execCommand("copy")}catch{}t.remove();toast(ok?success:"Copy unavailable; select and copy the text manually.")}}
["copyTop","copyHero","copyIntro","copyShare","copyFooter"].forEach(id=>byId(id).addEventListener("click",()=>copyText(location.origin+location.pathname,"Link copied")));
["openBriefHero","openBrief","openBriefFooter"].forEach(id=>byId(id).addEventListener("click",()=>openDialog("briefDialog")));
byId("briefForm").addEventListener("submit",e=>{e.preventDefault();const name=byId("briefName").value.trim(),idea=byId("briefIdea").value.trim();if(!name||!idea){toast("Please enter a project name and idea.");return;}const value="SUPALAPROJECT / PROJECT BRIEF\n\nProject: "+name+"\nType: "+byId("briefType").value+"\nTimeline: "+(byId("briefTimeline").value.trim()||"To be discussed")+"\n\nIdea & desired outcome\n"+idea+"\n\nNext step: define scope, deliverables and milestones.";byId("briefOutput").value=value;byId("briefResult").hidden=false;byId("briefResult").scrollIntoView({block:"nearest",behavior:"smooth"})});
byId("clearBrief").addEventListener("click",()=>{byId("briefForm").reset();byId("briefResult").hidden=true;byId("briefOutput").value=""});
byId("copyBrief").addEventListener("click",()=>copyText(byId("briefOutput").value,"Brief copied"));
byId("downloadBrief").addEventListener("click",()=>{const blob=new Blob([byId("briefOutput").value],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="supala-project-brief.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Brief downloaded")});
const sideScroll=byId("sideScroll"),tickScale=byId("tickScale");
tickScale.insertAdjacentHTML("afterbegin",Array.from({length:21},(_,i)=>'<span class="tick" style="--i:'+i+'"><b>'+String(i*5).padStart(2,"0")+'</b></span>').join(""));
const maxScroll=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
function scrollFromPointer(y){const r=tickScale.getBoundingClientRect(),p=Math.max(0,Math.min(1,(y-r.top)/r.height));window.scrollTo({top:p*maxScroll(),behavior:"instant"})}
let draggingScroll=false;
sideScroll.addEventListener("pointerdown",e=>{if(e.button!==0)return;draggingScroll=true;sideScroll.setPointerCapture(e.pointerId);sideScroll.classList.add("dragging");scrollFromPointer(e.clientY);e.preventDefault()});
sideScroll.addEventListener("pointermove",e=>{if(draggingScroll)scrollFromPointer(e.clientY)});
const endScrollDrag=()=>{draggingScroll=false;sideScroll.classList.remove("dragging")};
sideScroll.addEventListener("pointerup",endScrollDrag);sideScroll.addEventListener("pointercancel",endScrollDrag);
sideScroll.addEventListener("keydown",e=>{const step={ArrowDown:.1,ArrowUp:-.1,PageDown:.9,PageUp:-.9}[e.key];if(step){window.scrollBy({top:step*window.innerHeight});e.preventDefault()}else if(e.key==="Home"){window.scrollTo({top:0});e.preventDefault()}else if(e.key==="End"){window.scrollTo({top:maxScroll()});e.preventDefault()}});
const tracked=["home","projects","lineup","principles","studio","faq","start"];
const sectionNav=document.querySelector(".section-nav"),sectionLinks=[...sectionNav.querySelectorAll("a")];
sectionLinks.forEach(a=>{
 const text=a.textContent.trim();
 a.setAttribute("aria-label",text);
 a.innerHTML=[...text].map((ch,ci)=>'<span class="ch" aria-hidden="true" style="--ci:'+ci+'">'+(ch===" "?"&nbsp;":ch)+'</span>').join("");
});
let lastNavSection="",prevNavIdx=-1,navLockUntil=0,ticking=false;
function layoutSectionNav(activeSection,instant=false){
 const navH=sectionNav.clientHeight;
 if(!navH)return;
 const mapped=activeSection==="faq"?"studio":activeSection;
 let curIdx=sectionLinks.findIndex(a=>a.dataset.section===mapped);
 if(curIdx<0)curIdx=0;
 const total=sectionLinks.length,noAnim=instant||prevNavIdx<0;
 if(noAnim)sectionNav.classList.add("no-anim");
 let wave=0;
 sectionLinks.forEach((a,i)=>{
  let y,scale,isPassed=false,isActive=false;
  if(curIdx===0){
   const gap=25;
   y=navH-(total-i)*gap-4;
   isActive=i===0;
   scale=isActive?1.12:0.96;
  }else{
   const passedGap=20,upcomingGap=25;
   isPassed=i<curIdx;
   isActive=i===curIdx;
   if(isPassed){
    y=i*passedGap;
    scale=0.74;
   }else if(isActive){
    y=curIdx*passedGap+6;
    scale=1.22;
   }else{
    y=navH-(total-i)*upcomingGap-4;
    scale=0.96;
   }
  }
  const prevTop=a.dataset.zone==="top",nowTop=curIdx>0&&i<=curIdx;
  const changedZone=prevNavIdx>=0&&prevTop!==nowTop;
  a.dataset.zone=nowTop?"top":"bottom";
  const rowDelay=noAnim?0:(changedZone?(wave++)*45:0);
  a.classList.toggle("active",isActive);
  a.classList.toggle("passed",isPassed);
  a.classList.toggle("upcoming",!isPassed&&!isActive);
  a.style.setProperty("--s",scale);
  a.style.setProperty("--row-d",rowDelay+"ms");
  a.style.setProperty("--y",(y/scale).toFixed(1)+"px");
 });
 if(noAnim){sectionNav.offsetHeight;sectionNav.classList.remove("no-anim")}
 prevNavIdx=curIdx;
}
sectionLinks.forEach(a=>a.addEventListener("click",()=>{
 navLockUntil=performance.now()+850;
 lastNavSection=a.dataset.section;
 layoutSectionNav(lastNavSection);
}));
function updateScroll(){
 const total=document.documentElement.scrollHeight-window.innerHeight,p=total>0?Math.max(0,Math.min(1,window.scrollY/total)):0;
 byId("progressText").textContent=String(Math.round(p*100)).padStart(3,"0")+"%";
 tickScale.style.setProperty("--p",p);
 sideScroll.setAttribute("aria-valuenow",String(Math.round(p*100)));
 let cur="home";
 for(const id of tracked){if(byId(id).getBoundingClientRect().top<window.innerHeight*.32)cur=id}
 sectionNav.classList.toggle("home-nav",cur==="home");
 if(performance.now()>=navLockUntil&&cur!==lastNavSection){
  lastNavSection=cur;
  layoutSectionNav(cur);
 }
 document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("current",a.hash==="#"+cur));
 ticking=false;
}
window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true}},{passive:true});
window.addEventListener("resize",()=>{updateScroll();layoutSectionNav(lastNavSection||"home",true)});
updateScroll();
