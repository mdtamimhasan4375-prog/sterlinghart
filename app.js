(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function store(k,v){if(v===undefined){try{return JSON.parse(localStorage.getItem("sh_"+k))}catch(e){return null}}localStorage.setItem("sh_"+k,JSON.stringify(v))}
window.SH={store:store,$:$,$$:$$};
SH.money=function(n){if(!n)return "No win, no fee";return "৳"+Math.round(n).toLocaleString("en-IN")};
SH.fmtDate=function(iso){var d=new Date(iso);return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})};
SH.hash=function(str){var h1=0xdeadbeef,h2=0x41c6ce57;for(var i=0;i<str.length;i++){var ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0")};
SH.user=function(){return store("session")};
SH.practice=function(id){return (window.SH_PRACTICE||[]).filter(function(x){return x.id===id})[0]||null};
SH.attorney=function(id){return (window.SH_ATTORNEYS||[]).filter(function(x){return x.id===id})[0]||null};
SH.saved=function(){return store("saved")||[]};
SH.toggleSave=function(kind,id,btn){var s=SH.saved();var key=kind+":"+id;var i=s.indexOf(key);
if(i>=0){s.splice(i,1);SH.toast("Removed from your saved list")}else{s.push(key);SH.toast("Saved — find it in your dashboard ⚖️")}
store("saved",s);if(btn)btn.classList.toggle("on",i<0);return i<0};
SH.toast=function(msg,type){var w=$(".toastwrap");if(!w){w=document.createElement("div");w.className="toastwrap";document.body.appendChild(w)}
var t=document.createElement("div");t.className="toast"+(type==="error"?" error":"");t.textContent=msg;w.appendChild(t);
setTimeout(function(){t.style.opacity="0";t.style.transition=".4s";setTimeout(function(){t.remove()},420)},3800)};
SH.stars=function(r){var full=Math.round(r);return "★★★★★".slice(0,full)+"☆☆☆☆☆".slice(0,5-full)};
SH.practiceCard=function(p){var saved=SH.saved().indexOf("practice:"+p.id)>=0;
return '<article class="card"><div class="thumb"><a href="practice-detail.html?id='+p.id+'"><img src="'+p.img+'" alt="'+p.name+'"></a><span class="catbadge">'+p.cat+'</span>'+
'<button class="wish'+(saved?" on":"")+'" data-save="practice:'+p.id+'" aria-label="Save practice area">♥</button></div>'+
'<div class="body"><h3><a href="practice-detail.html?id='+p.id+'">'+p.name+'</a></h3><p style="color:var(--muted);font-size:.95rem">'+p.desc+'</p>'+
'<div class="meta"><span class="rating">'+SH.stars(p.rating)+'</span><span>'+p.rating.toFixed(1)+' · '+p.matters.toLocaleString()+' matters handled</span></div>'+
'<div class="cardfoot"><span class="price">'+SH.money(p.fee)+'<small>'+p.unit+'</small></span><a class="btn small" href="consultation.html?practice='+p.id+'">Book consultation</a></div></div></article>'};
SH.attorneyCard=function(a){var saved=SH.saved().indexOf("attorney:"+a.id)>=0;
var areas=a.areas.map(function(id){var p=SH.practice(id);return p?p.name:id}).join(" · ");
return '<article class="card"><div class="thumb tall"><a href="attorney.html?id='+a.id+'"><img src="'+a.img+'" alt="'+a.name+'"></a><span class="catbadge">'+a.role+'</span>'+
'<button class="wish'+(saved?" on":"")+'" data-save="attorney:'+a.id+'" aria-label="Save attorney">♥</button></div>'+
'<div class="body"><h3><a href="attorney.html?id='+a.id+'">'+a.name+'</a></h3>'+
'<div class="meta"><span>⚖️ '+areas+'</span></div>'+
'<div class="meta"><span class="rating">'+SH.stars(a.rating)+'</span><span>'+a.rating.toFixed(1)+' ('+a.reviews+' reviews) · '+a.exp+' yrs</span><span>📍 '+a.office+'</span></div>'+
'<div class="cardfoot"><span class="price">'+SH.money(a.fee)+'<small>per hour</small></span><a class="btn small" href="consultation.html?attorney='+a.id+'">Book</a></div></div></article>'};
SH.insightCard=function(x){var a=SH.attorney(x.author);var saved=SH.saved().indexOf("insight:"+x.id)>=0;
return '<article class="card"><div class="thumb"><a href="article.html?id='+x.id+'"><img src="'+x.img+'" alt="'+x.cat+'"></a><span class="catbadge">'+x.cat+'</span>'+
'<button class="wish'+(saved?" on":"")+'" data-save="insight:'+x.id+'" aria-label="Bookmark article">♥</button></div>'+
'<div class="body"><div class="meta"><span>'+SH.fmtDate(x.date)+'</span><span>⏱ '+x.mins+' min read</span></div>'+
'<h3><a href="article.html?id='+x.id+'">'+x.title+'</a></h3><p style="color:var(--muted);font-size:.95rem">'+x.excerpt+'</p>'+
'<div class="cardfoot"><span style="font-weight:700">'+(a?a.name:"Sterling & Hart")+'</span><a class="btn ghost small" href="article.html?id='+x.id+'">Read →</a></div></div></article>'};
SH.validate=function(form){var ok=true;$$(".field",form).forEach(function(f){var inp=f.querySelector("input,select,textarea");if(!inp)return;
var v=(inp.value||"").trim();var bad=false;
if(inp.hasAttribute("required")&&!v)bad=true;
if(!bad&&inp.type==="email"&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))bad=true;
if(!bad&&inp.dataset.min&&v.length<+inp.dataset.min)bad=true;
if(!bad&&inp.dataset.match){var o=document.getElementById(inp.dataset.match);if(o&&o.value!==v)bad=true}
f.classList.toggle("invalid",bad);if(bad)ok=false});
if(!ok)SH.toast("Please fix the highlighted fields","error");return ok};
SH.bindSave=function(scope){$$("[data-save]",scope||document).forEach(function(b){if(b.dataset.bound)return;b.dataset.bound="1";
b.onclick=function(ev){ev.preventDefault();var parts=b.getAttribute("data-save").split(":");SH.toggleSave(parts[0],parts[1],b)}})};
function initChrome(){
var theme=store("theme")||"light";document.documentElement.setAttribute("data-theme",theme);
var tb=$("#themeBtn");if(tb){tb.textContent=theme==="dark"?"☀️":"🌙";
tb.onclick=function(){theme=theme==="dark"?"light":"dark";store("theme",theme);document.documentElement.setAttribute("data-theme",theme);tb.textContent=theme==="dark"?"☀️":"🌙"}};
var burger=$("#burger");if(burger)burger.onclick=function(){$("#mainNav").classList.toggle("open")};
var auth=$("#authArea");var u=SH.user();
if(auth){if(u){auth.innerHTML='<a class="btn ghost small" href="dashboard.html">👤 '+u.name.split(" ")[0]+'</a>'}
else{auth.innerHTML='<a class="btn ghost small authbtns" href="login.html">Client log in</a>'}}
SH.bindSave(document);
$$("form.news").forEach(function(f){f.onsubmit=function(ev){ev.preventDefault();var em=f.querySelector("input").value.trim();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){SH.toast("Please enter a valid email address","error");return}
var list=store("newsletter")||[];if(list.indexOf(em)<0)list.push(em);store("newsletter",list);f.reset();
SH.toast("Subscribed — one practical legal briefing a month ⚖️")}});
$$(".accord button").forEach(function(b){b.onclick=function(){b.parentElement.classList.toggle("open");
var s=b.querySelector("span");if(s)s.textContent=b.parentElement.classList.contains("open")?"−":"+"}});
var counters=$$("[data-count]");
if(counters.length&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(!e.isIntersecting)return;io.unobserve(e.target);var target=+e.target.dataset.count;var suf=e.target.dataset.suffix||"";var start=null;
function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1600);
e.target.textContent=Math.round(target*p).toLocaleString("en-IN")+suf;if(p<1)requestAnimationFrame(step)}
requestAnimationFrame(step)})},{threshold:.4});counters.forEach(function(c){io.observe(c)})}
}
document.addEventListener("DOMContentLoaded",initChrome);
SH.refreshChrome=initChrome;
})();
