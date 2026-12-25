"use strict";
const {mods,videos,modDate,videoDate}=window.PORTFOLIO;
const $=id=>document.getElementById(id),fmt=n=>new Intl.NumberFormat("en-US").format(n),compact=n=>new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:2}).format(n);
const node=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a};
const link=(cls,txt,url)=>{const a=node("a",cls,txt);a.href=url;return a};
const safeImg=(source,cls,alt)=>{const img=node("img",cls);img.src=source;img.alt=alt;img.loading="lazy";img.onerror=()=>{img.onerror=null;img.src="icon.svg"};return img};
const allCats=["All","Monsters","Levels","Tools","Items","Valuables","Quality Of Life","Libraries","Cosmetics","Audio"];
let selectedCat="All",showAll=false;
$("modTotal").textContent=fmt(mods.length);$("downloadTotal").textContent=compact(mods.reduce((total,m)=>total+m.downloads,0));$("videoTotal").textContent=videos.length?compact(Math.max(...videos.map(v=>v.views))):"—";$("modDate").textContent=modDate;$("videoDate").textContent=videoDate;
function renderMods(){
 const q=$("query").value.trim().toLowerCase(), order=$("sort").value;
 const out=mods.filter(m=>(selectedCat==="All"||m.categories.includes(selectedCat))&&[m.title,m.name,m.description,...m.categories].join(" ").toLowerCase().includes(q));
 out.sort((a,b)=>order==="downloads"?b.downloads-a.downloads:order==="name"?a.title.localeCompare(b.title):b.updated.localeCompare(a.updated));
 $("resultCount").textContent=out.length+" of "+mods.length+" active projects";
 const grid=$("modGrid");grid.replaceChildren();if(!out.length)grid.append(node("div","empty","No matches. Try a different search."));
 for(const m of out){const card=node("article","modcard"), head=node("div","modhead"), icon=safeImg(m.icon,"modicon",""), text=node("div"), h=node("h3","modtitle",m.title),v=node("div","version","v"+m.version);
 text.append(h,v);head.append(icon,text);card.append(head,node("p",null,m.description));const tags=node("div","tags");m.categories.filter(x=>!["Mods","Client-side","Server-side"].includes(x)).slice(0,4).forEach(x=>tags.append(node("span","tag",x)));card.append(tags);
 const stats=node("div","modstats");stats.append(node("span",null,fmt(m.downloads)+" downloads"),node("span",null,fmt(m.rating)+" likes"));card.append(stats);
 const buttons=node("div","modlinks"), install=link("btn primary small install-app","Install with App ↗","ror2mm://v1/install/thunderstore.io/Omniscye/"+encodeURIComponent(m.name)+"/"+encodeURIComponent(m.version)+"/");install.title="Open Thunderstore Mod Manager or a compatible installed app";buttons.append(install,link("btn secondary small","Download ZIP ↓",m.download),link("btn secondary small","Details ↗",m.url));card.append(buttons);grid.append(card)}
}
for(const cat of allCats){if(cat!=="All"&&!mods.some(m=>m.categories.includes(cat)))continue;const b=node("button","filter",cat==="Quality Of Life"?"Quality of life":cat);b.type="button";b.setAttribute("aria-pressed",String(cat===selectedCat));b.addEventListener("click",()=>{selectedCat=cat;[...$("filters").children].forEach(c=>c.setAttribute("aria-pressed",String(c===b)));renderMods()});$("filters").append(b)}
$("query").addEventListener("input",renderMods);$("sort").addEventListener("change",renderMods);renderMods();
const featured=videos.find(v=>v.id==="_Qdlyx3tM1E")||[...videos].sort((a,b)=>b.views-a.views)[0];
const watch=v=>"https://www.youtube.com/shorts/"+v.id;
function poster(v,cls){const a=link(cls,"",watch(v));a.setAttribute("aria-label","Watch "+v.title+" on YouTube");const img=safeImg(v.thumbnail,null,"");a.append(img,node("span","playicon","▶"));return a}
if(featured){const wrap=node("article","featured"),copy=node("div","feature-copy");copy.append(node("p","eyebrow","FEATURED SHORT  /  EMPRESS"),node("h3",null,featured.title),node("div","bigviews",fmt(featured.views)+" views"),node("p",null,featured.description||"Watch the cinematic action sequence on YouTube."),link("btn primary","Watch on YouTube ↗",watch(featured)));wrap.append(copy,poster(featured,"feature-img"));$("featuredVideo").append(wrap)}
function renderVideos(){let list=videos.filter(v=>v.id!==featured?.id);if($("videoSort").value==="views")list.sort((a,b)=>b.views-a.views);const grid=$("videoGrid");grid.replaceChildren();for(const v of showAll?list:list.slice(0,8)){const card=node("article","video"),ch=link("videocopy","",watch(v));ch.append(node("h3",null,v.title),node("span",null,(v.approximate?"About ":"")+fmt(v.views)+" views"));card.append(poster(v,"poster"),ch);grid.append(card)}$("moreVideos").textContent=showAll?"Show fewer":"Show all Shorts";$("moreVideos").hidden=list.length<=8}
$("videoSort").addEventListener("change",renderVideos);$("moreVideos").addEventListener("click",()=>{showAll=!showAll;renderVideos()});renderVideos();
