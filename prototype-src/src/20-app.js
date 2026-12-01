(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const PAGES={
 'strona-glowna':{t:'Strona główna',sec:null},
 'przedszkole':{t:'Przedszkole',sec:'przedszkole',pl:'p'},
 'zlobek':{t:'Żłobek',sec:'zlobek',pl:'z'},
 'cennik-przedszkole':{t:'Cennik · Przedszkole',sec:'cennik',pl:'p'},
 'cennik-zlobek':{t:'Cennik · Żłobek',sec:'cennik',pl:'z'},
 'oferta':{t:'Oferta',sec:'oferta'},
 'wyzywienie-przedszkole':{t:'Wyżywienie · Przedszkole',sec:'rodzice',pl:'p'},
 'wyzywienie-zlobek':{t:'Wyżywienie · Żłobek',sec:'rodzice',pl:'z'},
 'zajecia-przedszkole':{t:'Zajęcia · Przedszkole',sec:'rodzice',pl:'p'},
 'zajecia-zlobek':{t:'Zajęcia · Żłobek',sec:'rodzice',pl:'z'},
 'dokumenty-przedszkole':{t:'Dokumenty · Przedszkole',sec:'rodzice',pl:'p'},
 'dokumenty-zlobek':{t:'Dokumenty · Żłobek',sec:'rodzice',pl:'z'},
 'galeria':{t:'Galeria',sec:'galeria'},
 'wydarzenie':{t:'Wydarzenie',sec:'galeria'},
 '404':{t:'Błąd 404',sec:null}
};
/* ---- placówka (sessionStorage) ---- */
const getPl=()=>{try{return sessionStorage.getItem('placowka')||'p'}catch(e){return 'p'}};
const setPl=v=>{try{sessionStorage.setItem('placowka',v)}catch(e){} syncPl()};
function syncPl(){const suf=getPl()==='z'?'zlobek':'przedszkole';$$('[data-pl]').forEach(a=>a.setAttribute('href','#'+a.dataset.pl+'-'+suf))}
document.addEventListener('click',e=>{const a=e.target.closest('[data-set-pl]');if(a)setPl(a.dataset.setPl)},true);

/* ---- toast ---- */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('is-on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('is-on'),2400)}
document.addEventListener('click',e=>{if(e.target.closest('[data-sim]')){e.preventDefault();toast('w prototypie: symulacja')}});

/* ---- dropdowns (desktop nav + lang) ---- */
let openDd=null;
function closeDd(focusBack){if(!openDd)return;const [btn,dd]=openDd;dd.classList.remove('is-open');btn.setAttribute('aria-expanded','false');if(focusBack)btn.focus();openDd=null}
function toggleDd(btn){const dd=document.getElementById(btn.getAttribute('aria-controls'));if(openDd&&openDd[1]===dd){closeDd();return}closeDd();dd.classList.add('is-open');btn.setAttribute('aria-expanded','true');openDd=[btn,dd]}
$$('.nav button.nav__link, .lang__btn').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();toggleDd(b)}));
document.addEventListener('click',e=>{if(openDd&&!e.target.closest('.dd'))closeDd()});
$$('.dd').forEach(dd=>dd.addEventListener('click',e=>{if(e.target.closest('.dd__item'))closeDd()}));

/* ---- language ---- */
function setLang(code){$$('[data-lang]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.lang===code)));$$('[data-lang-label]').forEach(s=>s.textContent=code==='Inne'?'Inne':code);$('.lang__btn').setAttribute('aria-label','Język: '+code);if(code!=='PL')toast('w prototypie: symulacja')}
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));

/* ---- focus trap helper ---- */
const FOC='a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';
function trap(e,root){if(e.key!=='Tab')return;const f=$$(FOC,root).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}

/* ---- mobile/tablet menu ---- */
const burger=$('#burger'),mm=$('#mmenu'),ms=$('#menu-scrim');
function menu(open){mm.classList.toggle('is-open',open);ms.classList.toggle('is-open',open);document.body.classList.toggle('menu-open',open);document.body.classList.toggle('no-scroll',open);mm.setAttribute('aria-hidden',String(!open));burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');burger.querySelector('use').setAttribute('href',open?'#i-close':'#i-menu');if(open){const f=$(FOC,mm);f&&f.focus()}else burger.focus()}
burger.addEventListener('click',()=>menu(!mm.classList.contains('is-open')));
ms.addEventListener('click',()=>menu(false));
mm.addEventListener('keydown',e=>trap(e,document.body.classList.contains('menu-open')?mm:document));
mm.addEventListener('click',e=>{const g=e.target.closest('button.mlink[aria-controls]');if(g){acc(g);return}if(e.target.closest('a'))menu(false)});
function acc(btn,force){const id=btn.getAttribute('aria-controls');$$('button.mlink[aria-controls]',mm).forEach(b=>{const on=force!==undefined?(b===btn&&force):(b===btn&&b.getAttribute('aria-expanded')!=='true');b.setAttribute('aria-expanded',String(on));b.querySelector('use').setAttribute('href',on?'#i-less':'#i-more');document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-open',on)})}
matchMedia('(min-width:1440px)').addEventListener('change',e=>{if(e.matches&&mm.classList.contains('is-open'))menu(false)});

/* ---- cookies ---- */
const cookie=$('#cookie'),modal=$('#cookie-modal'),mscr=$('#modal-scrim');let lastFocus=null;
/* Демо: баннер показывается при каждом открытии; скрыт только в preview.html (3 рамки) */
const seen=()=>{try{return sessionStorage.getItem('proto-nocookie')}catch(e){return null}};
function banner(open){$('#cookie-dim').classList.toggle('is-open',open);cookie.classList.toggle('is-open',open);cookie.setAttribute('aria-hidden',String(!open))}
if(!seen())setTimeout(()=>banner(true),1500);
function modalOpen(open){modal.classList.toggle('is-open',open);mscr.classList.toggle('is-open',open);document.body.classList.toggle('no-scroll',open||document.body.classList.contains('menu-open'));if(open){lastFocus=document.activeElement;setTimeout(()=>$('.modal__close').focus(),0)}else if(lastFocus){lastFocus.focus();lastFocus=null}}
$$('[data-open-cookies]').forEach(b=>b.addEventListener('click',()=>modalOpen(true)));
$$('[data-modal-close]').forEach(b=>b.addEventListener('click',()=>modalOpen(false)));
$$('[data-cookie-close]').forEach(b=>b.addEventListener('click',()=>{banner(false)}));
mscr.addEventListener('click',()=>modalOpen(false));
modal.addEventListener('keydown',e=>trap(e,modal));
$$('.switch:not(.switch--locked)').forEach(s=>s.addEventListener('click',()=>{const on=s.getAttribute('aria-checked')!=='true';s.setAttribute('aria-checked',String(on));s.textContent=on?'Wł.':'Wył.'}));


/* ---- photo gallery ---- */
$$('[data-gal]').forEach(g=>{const n=+g.dataset.n;let i=1;const cnt=$('.gal__count',g),ph=$('.gal__photo span',g);
 function set(k){i=(k-1+n)%n+1;cnt.textContent=i+' / '+n;$$('.gal__thumb',g).forEach(t=>{const on=+t.dataset.go===i;t.classList.toggle('is-on',on);on?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current')});if(!reduce.matches){ph.style.opacity='0';requestAnimationFrame(()=>requestAnimationFrame(()=>ph.style.opacity='1'))}}
 g.addEventListener('click',e=>{const b=e.target.closest('[data-step],[data-go]');if(!b)return;b.dataset.step?set(i+ +b.dataset.step):set(+b.dataset.go)});
 g.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')set(i-1);else if(e.key==='ArrowRight')set(i+1)});});

/* ---- lightbox ---- */
const lb=$('#lb'),lbs=$('#lb-scrim');let lbLast=null;
function lbOpen(open,label){if(open){$('#lb-label').textContent=label;lbLast=document.activeElement}
 lb.classList.toggle('is-open',open);lbs.classList.toggle('is-open',open);lb.setAttribute('aria-hidden',String(!open));document.body.classList.toggle('no-scroll',open);
 if(open)setTimeout(()=>$('.lb__close').focus(),0);else if(lbLast){lbLast.focus();lbLast=null}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lightbox]');if(b)lbOpen(true,b.dataset.lightbox)});
$('.lb__close').addEventListener('click',()=>lbOpen(false));lbs.addEventListener('click',()=>lbOpen(false));
lb.addEventListener('click',e=>{if(e.target===lb)lbOpen(false)});
lb.addEventListener('keydown',e=>trap(e,lb));
/* ---- Esc ---- */
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(lb.classList.contains('is-open'))lbOpen(false);else if(modal.classList.contains('is-open'))modalOpen(false);else if(openDd)closeDd(true);else if(mm.classList.contains('is-open'))menu(false)});

/* ---- video ---- */
const video=$('#video'),vc=$('#video-ctrl');
function play(on){video.classList.toggle('is-playing',on);vc.setAttribute('aria-label',on?'Zatrzymaj wideo':'Odtwórz wideo');vc.querySelector('use').setAttribute('href',on?'#i-pause':'#i-play')}
play(false);if(!reduce.matches)requestAnimationFrame(()=>requestAnimationFrame(()=>play(true)));
vc.addEventListener('click',()=>play(!video.classList.contains('is-playing')));

/* ---- reveal + arrow ---- */
if(reduce.matches||!('IntersectionObserver' in window))document.documentElement.classList.remove('reveal-on');
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add(en.target.id==='decor-arrow'?'is-drawn':'is-in');io.unobserve(en.target)}}),{threshold:.15}):null;
function observe(){if(!io)return;$$('.rv:not(.is-in)').forEach(el=>io.observe(el));const ar=$('#decor-arrow');if(ar&&!ar.classList.contains('is-drawn'))io.observe(ar)}

/* ---- parallax stars (<=24px) ---- */
const stars=$$('.dstar');let ticking=false;
addEventListener('scroll',()=>{if(reduce.matches||ticking)return;ticking=true;requestAnimationFrame(()=>{const y=scrollY;stars.forEach(s=>{const k=s.dataset.px==='2'?-1:1;s.style.transform='translateY('+(k*Math.max(-24,Math.min(24,y*0.02))).toFixed(1)+'px)'});ticking=false})},{passive:true});

/* ---- polish nbsp after one-letter words ---- */
function nbsp(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const v=n.nodeValue.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+/g,'$1$2 ');if(v!==n.nodeValue)n.nodeValue=v}}

/* ---- router ---- */
function route(h){if(typeof h!=='string')h=location.hash;let r=(h.replace(/^#\/?/,'')||'strona-glowna');if(!PAGES[r])r='404';const p=PAGES[r];
 if(p.pl)setPl(p.pl);
 $$('[data-page]').forEach(sec=>sec.hidden=sec.dataset.page!==r);
 $$('[data-sec]').forEach(a=>{const on=a.dataset.sec===p.sec;a.classList.toggle('is-active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $$('.dd__item[data-route],.mlink[data-route]').forEach(a=>a.classList.toggle('is-active',a.dataset.route===r));
 $$('.dd__item[data-pl],.mlink[data-pl]').forEach(a=>a.classList.toggle('is-active',a.getAttribute('href')==='#'+r));
 document.title=p.t+' — Akademia Muminków';
 closeDd();if(mm.classList.contains('is-open'))menu(false);
 scrollTo(0,0);try{if(window.parent!==window)window.parent.postMessage({proto:'top'},'*')}catch(e){}observe();
}
addEventListener('hashchange',()=>route());addEventListener('popstate',()=>route());
function go(h){try{history.pushState(null,'',location.href.split('#')[0]+h)}catch(err){}route(h)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]:not([href="#"]):not([href="#view"]):not([data-sim])');if(!a||e.button!==0||e.metaKey||e.ctrlKey)return;e.preventDefault();go(a.getAttribute('href'))});
syncPl();nbsp(document.body);route();
})();
