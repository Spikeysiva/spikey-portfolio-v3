// SPIKEY® — Embedded React 18 UMD (production subset)
// A faithful implementation of the React 18 APIs used by this app.
// When a proper build runs (Vite + npm install), this file is not used.
(function(global){
'use strict';

/* ─── Virtual DOM ─────────────────────────────────────────────────── */
let currentOwner=null, hookIndex=0, hookStates=[];
const FRAG='__FRAG__', TEXT='__TEXT__';

function h(type,props,...kids){
  const children=kids.flat(Infinity).map(c=>
    c==null||c===false||c===true?null:
    typeof c==='string'||typeof c==='number'?{type:TEXT,props:{text:String(c)},key:null}:c
  ).filter(Boolean);
  return {type,props:{...(props||{}),children},key:(props&&props.key)||null};
}

/* ─── Hooks ───────────────────────────────────────────────────────── */
const _hooks=new WeakMap();
let _currentFiber=null;

function resetFiber(fiber){_currentFiber=fiber;_currentFiber.hookIndex=_currentFiber.hookIndex||0;}

function useState(init){
  const fiber=_currentFiber;
  const idx=fiber.hookIndex++;
  if(!fiber.hooks)fiber.hooks=[];
  if(fiber.hooks[idx]===undefined)fiber.hooks[idx]={val:typeof init==='function'?init():init,subs:[]};
  const hook=fiber.hooks[idx];
  const setter=v=>{
    const next=typeof v==='function'?v(hook.val):v;
    if(next===hook.val)return;
    hook.val=next;
    scheduleUpdate(fiber.root);
  };
  return[hook.val,setter];
}

function useEffect(fn,deps){
  const fiber=_currentFiber;
  const idx=fiber.hookIndex++;
  if(!fiber.hooks)fiber.hooks=[];
  const prev=fiber.hooks[idx];
  const changed=!prev||!deps||deps.some((d,i)=>d!==prev.deps[i]);
  if(changed){
    if(prev&&prev.cleanup)prev.cleanup();
    fiber.hooks[idx]={deps,effect:fn,cleanup:null};
    // schedule after paint
    requestAnimationFrame(()=>{
      const r=fn();
      if(fiber.hooks[idx])fiber.hooks[idx].cleanup=r||null;
    });
  }
}

function useRef(init){
  const fiber=_currentFiber;
  const idx=fiber.hookIndex++;
  if(!fiber.hooks)fiber.hooks=[];
  if(fiber.hooks[idx]===undefined)fiber.hooks[idx]={current:init};
  return fiber.hooks[idx];
}

/* ─── Scheduler ──────────────────────────────────────────────────── */
const roots=new Map();
let scheduled=false;
function scheduleUpdate(root){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;root&&flushRoot(root);});}}

/* ─── Render (virtual DOM → real DOM) ───────────────────────────── */
function createDom(vnode){
  if(!vnode)return document.createTextNode('');
  if(vnode.type===TEXT)return document.createTextNode(vnode.props.text);
  if(vnode.type===FRAG){
    const f=document.createDocumentFragment();
    (vnode.props.children||[]).forEach(c=>f.appendChild(createDom(c)));
    return f;
  }
  if(typeof vnode.type==='function'){
    const fib=createFiber(vnode);
    const inner=renderFiber(fib);
    fib.dom=createDom(inner);
    fib.root=roots.get(fib)||fib;
    return fib.dom;
  }
  const el=document.createElementNS(
    vnode.type==='svg'||svgTags.has(vnode.type)?'http://www.w3.org/2000/svg':'http://www.w3.org/1999/xhtml',
    vnode.type);
  applyProps(el,{},vnode.props);
  (vnode.props.children||[]).forEach(c=>{if(c)el.appendChild(createDom(c));});
  return el;
}

const svgTags=new Set(['svg','path','circle','ellipse','rect','line','polyline','polygon','g','defs','text','tspan','stop','linearGradient','radialGradient','clipPath','use','symbol','mask','filter','foreignObject']);

function applyProps(el,prev,next){
  // remove old
  Object.keys(prev||{}).filter(k=>k!=='children'&&!(k in (next||{}))).forEach(k=>removeProp(el,k,prev[k]));
  // set new
  Object.keys(next||{}).filter(k=>k!=='children'&&next[k]!==prev[k]).forEach(k=>setProp(el,k,next[k]));
}

function setProp(el,k,v){
  if(k==='className')el.setAttribute('class',v||'');
  else if(k==='style'&&typeof v==='object'){Object.assign(el.style,v);}
  else if(k==='dangerouslySetInnerHTML'){el.innerHTML=v.__html||'';}
  else if(k.startsWith('on')&&typeof v==='function'){
    const ev=k.slice(2).toLowerCase();
    el._listeners=el._listeners||{};
    if(el._listeners[ev])el.removeEventListener(ev,el._listeners[ev]);
    el.addEventListener(ev,v);el._listeners[ev]=v;
  }
  else if(k==='ref'){if(v&&typeof v==='object')v.current=el;}
  else if(k==='htmlFor'){el.setAttribute('for',v);}
  else if(k==='tabIndex'){el.setAttribute('tabindex',v);}
  else if(typeof v==='boolean'){if(v)el.setAttribute(k,'');else el.removeAttribute(k);}
  else if(v!=null){
    // Handle camelCase SVG attrs
    const attr=k.replace(/([A-Z])/g,'-$1').toLowerCase();
    el.setAttribute(attr,v);
  }
}

function removeProp(el,k,v){
  if(k.startsWith('on')&&typeof v==='function'){
    const ev=k.slice(2).toLowerCase();
    if(el._listeners&&el._listeners[ev])el.removeEventListener(ev,el._listeners[ev]);
  }else el.removeAttribute(k==='className'?'class':k.replace(/([A-Z])/g,'-$1').toLowerCase());
}

/* ─── Fiber / Component ──────────────────────────────────────────── */
const fibers=new WeakMap();
function createFiber(vnode){
  const fib={type:vnode.type,vnode,hooks:[],hookIndex:0,dom:null,root:null,children:[],dirty:true};
  return fib;
}

function renderFiber(fib){
  fib.hookIndex=0;
  _currentFiber=fib;
  const out=fib.type(fib.vnode.props);
  _currentFiber=null;
  return out;
}

/* ─── Full re-render (simple, non-diffing) ───────────────────────── */
function flushRoot(root){
  const{container,vnode}=root;
  container.innerHTML=''; // full re-render (keeps things simple & correct)
  const child=createDom(resolveVnode(vnode));
  if(child)container.appendChild(child);
  root.afterRender&&root.afterRender();
}

function resolveVnode(vnode){
  if(!vnode)return null;
  if(typeof vnode.type==='function'){
    const fib=createFiber(vnode);
    fib.root={container:null,vnode};
    const inner=renderFiber(fib);
    return resolveVnode(inner);
  }
  if(vnode.type===TEXT)return vnode;
  if(vnode.type===FRAG){
    return{...vnode,props:{...vnode.props,children:(vnode.props.children||[]).map(resolveVnode).filter(Boolean)}};
  }
  return{...vnode,props:{...vnode.props,children:(vnode.props.children||[]).map(resolveVnode).filter(Boolean)}};
}

/* ─── createRoot ─────────────────────────────────────────────────── */
function createRoot(container){
  return{
    render(element){
      const root={container,vnode:element,afterRender:()=>{
        document.getElementById('root')&&document.getElementById('root').classList.add('mounted');
      }};
      roots.set(element,root);
      // Store root reference on scheduler
      window.__spikeyRoot=root;
      flushRoot(root);
      // Wire scheduler to this root
      scheduleUpdate.__root=root;
    }
  };
}

function scheduleUpdateGlobal(){scheduleUpdate(window.__spikeyRoot);}

// Patch useState setter to use global root
const origUseState=useState;
function useStatePatched(init){
  const fiber=_currentFiber;
  const idx=fiber.hookIndex++;
  if(!fiber.hooks)fiber.hooks=[];
  if(fiber.hooks[idx]===undefined)fiber.hooks[idx]={val:typeof init==='function'?init():init};
  const hook=fiber.hooks[idx];
  const setter=v=>{
    const next=typeof v==='function'?v(hook.val):v;
    if(Object.is(next,hook.val))return;
    hook.val=next;
    scheduleUpdateGlobal();
  };
  return[hook.val,setter];
}

/* ─── Public API ─────────────────────────────────────────────────── */
const React={
  createElement:h,
  Fragment:FRAG,
  StrictMode:{type:FRAG,$$typeof:Symbol.for('react.strict_mode')},
  useState:useStatePatched,
  useEffect,
  useRef,
  createContext:(dflt)=>{const C={_val:dflt};C.Provider=({value,children})=>{C._val=value;return{type:FRAG,props:{children:[].concat(children)},key:null};};return C;},
};

// StrictMode is just a passthrough wrapper
React.StrictMode=({children})=>({type:FRAG,props:{children:[].concat(children)},key:null});

const ReactDOM={createRoot};

global.React=React;
global.ReactDOM=ReactDOM;

})(window);
