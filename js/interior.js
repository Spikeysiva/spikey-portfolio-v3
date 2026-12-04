/* ═══════════════════════════════════════════════════════
   SPIKEY V3 — Interior Pages Shared JavaScript
   Avoids redeclaring $ / $$ / on which spikey.js already declares.
   ═══════════════════════════════════════════════════════ */
(function(global){
'use strict';

var q  = function(s,c){return (c||document).querySelector(s);};
var qq = function(s,c){return Array.from((c||document).querySelectorAll(s));};
var ev = function(el,type,fn){if(el) el.addEventListener(type,fn);};

/* ── THEME ────────────────────────────────────────────── */
(function(){
  var root=document.documentElement;
  var stored=localStorage.getItem('spk-theme');
  if(stored) root.dataset.theme=stored;
  var btn=q('#themeToggle');
  if(!btn) return;
  var isDark=function(){return root.dataset.theme==='dark';};
  var update=function(){btn.textContent=isDark()?'☀️':'🌙';btn.setAttribute('aria-label',isDark()?'Switch to light mode':'Switch to dark mode');};
  update();
  ev(btn,'click',function(){root.dataset.theme=isDark()?'light':'dark';localStorage.setItem('spk-theme',root.dataset.theme);update();});
})();

/* ── NAV ──────────────────────────────────────────────── */
(function(){
  var nav=q('#site-nav');
  var burger=q('#navBurger');
  var drawer=q('#mobileMenu');
  var dClose=q('#drawerClose');
  if(!nav) return;
  ev(window,'scroll',function(){nav.classList.toggle('scrolled',window.scrollY>10);},{passive:true});
  if(!burger||!drawer) return;
  var lf;
  function openD(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');burger.classList.add('open');burger.setAttribute('aria-expanded','true');lf=document.activeElement;document.body.style.overflow='hidden';}
  function closeD(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');burger.classList.remove('open');burger.setAttribute('aria-expanded','false');document.body.style.overflow='';if(lf)lf.focus();}
  ev(burger,'click',function(){drawer.classList.contains('open')?closeD():openD();});
  ev(dClose,'click',closeD);
  ev(document,'keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('open'))closeD();});
})();

/* ── BACK TO TOP ─────────────────────────────────────── */
(function(){
  var btn=q('#backTop');if(!btn)return;
  ev(window,'scroll',function(){btn.classList.toggle('show',window.scrollY>400);},{passive:true});
  ev(btn,'click',function(){window.scrollTo({top:0,behavior:'smooth'});});
})();

/* ── TOAST ────────────────────────────────────────────── */
var _tt;
global.showToast=function(msg,ms){
  ms=ms||2200;
  var t=q('#toast');if(!t)return;
  clearTimeout(_tt);t.textContent=msg;t.setAttribute('aria-hidden','false');t.classList.add('show');
  _tt=setTimeout(function(){t.classList.remove('show');t.setAttribute('aria-hidden','true');},ms);
};

/* ── COPY ─────────────────────────────────────────────── */
qq('.copyable').forEach(function(el){
  function go(){
    var text=el.dataset.copy;
    var p=navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject();
    p.catch(function(){var ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);});
    p.finally(function(){global.showToast('Copied: '+text);}).catch(function(){global.showToast('Copied: '+text);});
  }
  ev(el,'click',go);
  ev(el,'keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});
});

/* ── SCROLL REVEAL ────────────────────────────────────── */
(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var els=qq('.reveal,.reveal-left,.reveal-right');
  if(!els.length)return;
  if(reduced||!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('vis');});return;}
  var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);}});},{threshold:.1});
  els.forEach(function(el){io.observe(el);});
})();

/* ── MODAL HELPERS ────────────────────────────────────── */
function openMo(bdId,moId){
  var bd=q('#'+bdId),mo=q('#'+moId);
  if(!bd||!mo)return;
  bd.classList.add('open');bd.setAttribute('aria-hidden','false');
  mo.classList.add('open');mo.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  setTimeout(function(){var f=q('button,[tabindex]',mo);if(f)f.focus();},80);
}
function closeMo(bdId,moId,lf){
  var bd=q('#'+bdId),mo=q('#'+moId);
  if(!bd||!mo)return;
  bd.classList.remove('open');bd.setAttribute('aria-hidden','true');
  mo.classList.remove('open');mo.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  if(lf)lf.focus();
}
global._openModal=openMo;
global._closeModal=closeMo;
global._setupModal=function(bdId,moId,closeId){
  var lf;
  function open(){lf=document.activeElement;openMo(bdId,moId);}
  function close(){closeMo(bdId,moId,lf);}
  ev(q('#'+closeId),'click',close);
  ev(q('#'+bdId),'click',close);
  ev(document,'keydown',function(e){var mo=q('#'+moId);if(e.key==='Escape'&&mo&&mo.classList.contains('open'))close();});
  return{open:open,close:close};
};

/* ── CONTACT FORM ─────────────────────────────────────── */
global.initContactForm=function(formId,successId){
  var form=q('#'+formId),suc=q('#'+successId);
  if(!form)return;
  ev(form,'submit',function(e){
    e.preventDefault();
    var fd=new FormData(form);
    var name=(fd.get('name')||'').trim();
    var email=(fd.get('email')||'').trim();
    var type=fd.get('type')||'';
    var brief=(fd.get('brief')||fd.get('message')||'').trim();
    if(!name||!email||!type){global.showToast('Please fill in all required fields.');return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){global.showToast('Please enter a valid email address.');return;}
    var btn=form.querySelector('[type=submit]');
    if(btn){btn.disabled=true;btn.textContent='Sending\u2026';}
    var sub=encodeURIComponent('New enquiry \u2014 '+type);
    var body=encodeURIComponent('Hi SPIKEY!\n\nName: '+name+'\nEmail: '+email+'\nType: '+type+'\n\nMessage:\n'+(brief||'(no message)'));
    window.location.href='mailto:official.spikey@gmail.com?subject='+sub+'&body='+body;
    if(suc){form.style.display='none';suc.classList.add('show');suc.setAttribute('aria-hidden','false');}
  });
  var sc=q('#successReset');
  ev(sc,'click',function(){
    if(suc){suc.classList.remove('show');suc.setAttribute('aria-hidden','true');}
    form.style.display='';form.reset();
    var btn=form.querySelector('[type=submit]');
    if(btn){btn.disabled=false;btn.textContent='Send Message \u2197';}
  });
};

})(window);
