(() => {
  const body=document.body, toggle=document.getElementById('theme-toggle'),menu=document.getElementById('mobile-menu'),nav=document.getElementById('nav-links');
  let saved=null; try { saved=localStorage.getItem('ovid-theme'); } catch {}
  if(saved==='dark' || (saved!=='light' && matchMedia('(prefers-color-scheme: dark)').matches))body.dataset.theme='dark';
  const updateThemeLabel=()=>toggle.setAttribute('aria-label',body.dataset.theme==='dark'?'Theme: switch to light mode':'Theme: switch to dark mode');updateThemeLabel();
  toggle.addEventListener('click',()=>{body.dataset.theme=body.dataset.theme==='dark'?'light':'dark';try { localStorage.setItem('ovid-theme',body.dataset.theme); } catch {}updateThemeLabel();});
  menu.addEventListener('click',()=>{const active=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!active));menu.setAttribute('aria-label',active?'Open menu':'Close menu');nav.classList.toggle('open',!active);});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}));
  const filters=[...document.querySelectorAll('.filter-btn')],cards=[...document.querySelectorAll('.pub-card')];
  filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>{const active=x===b;x.classList.toggle('selected',active);x.setAttribute('aria-pressed',String(active));});cards.forEach(c=>{c.hidden=!(b.dataset.filter==='all'||c.dataset.status===b.dataset.filter);});}));
  const progress=document.getElementById('scroll-track'),header=document.getElementById('header');
  const update=()=>{progress.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))})`;header.classList.toggle('scrolled',scrollY>26);};addEventListener('scroll',update,{passive:true});update();
  const copy=document.getElementById('copy-email');copy?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('agnanas@ncsu.edu');const before=copy.innerHTML;copy.textContent='EMAIL COPIED ✓';setTimeout(()=>copy.innerHTML=before,1800);}catch{location.href='mailto:agnanas@ncsu.edu';}});
  const image=document.querySelector('.portrait');image?.addEventListener('error',()=>{image.style.opacity='0';image.parentElement.classList.add('image-unavailable');});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('video[data-hover-play]').forEach(v=>{const card=v.closest('.tile')||v;card.addEventListener('mouseenter',()=>{v.preload='auto';v.play().catch(()=>{});});card.addEventListener('mouseleave',()=>v.pause());});}
})();

// 2026-12-01: gentle section-entry transitions. Runs only with IntersectionObserver and when motion is allowed;
// without JS (or with reduced motion) every element is simply visible.
(function(){try{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var els=document.querySelectorAll('.section-top,.research-cards article,.tile,.system-card,.pub-stats');if(!els.length)return;
document.documentElement.classList.add('motion-ok');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.05});
els.forEach(function(el){var r=el.getBoundingClientRect();el.classList.add('reveal');if(r.top<innerHeight)el.classList.add('in');else io.observe(el);});
var tick=0;addEventListener("scroll",function(){if(tick)return;tick=requestAnimationFrame(function(){tick=0;els.forEach(function(el){if(!el.classList.contains("in")&&el.getBoundingClientRect().top<innerHeight)el.classList.add("in");});});},{passive:true});
setTimeout(function(){els.forEach(function(el){el.classList.add("in");});},6000);}catch(e){}})();

// 2026-12-01: lead software recordings (Phasera, Severe Injury Intelligence) play muted while at least half visible,
// only when motion is allowed and only until the visitor pauses one; nothing is downloaded before it nears the viewport.
(function(){try{var vs=[].slice.call(document.querySelectorAll('video[data-autoplay]'));if(!vs.length||!('IntersectionObserver' in window))return;var rm=matchMedia('(prefers-reduced-motion: reduce)');
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!rm.matches&&!v.dataset.userPaused){v.preload='auto';v.play().catch(function(){});}else if(!e.isIntersecting&&!v.paused){v.dataset.autoPaused='1';v.pause();}});},{threshold:0.5});
vs.forEach(function(v){v.addEventListener('pause',function(){if(!v.dataset.autoPaused&&document.visibilityState==='visible')v.dataset.userPaused='1';delete v.dataset.autoPaused;});v.addEventListener('play',function(){delete v.dataset.userPaused;});io.observe(v);});}catch(e){}})();
