import {useMemo,useSyncExternalStore} from 'react';
import {flushSync} from 'react-dom';

const key='atlas-theme';
type Theme='light'|'dark';

function current():Theme {
 return document.documentElement.dataset.theme==='dark'?'dark':'light';
}

// A second click can arrive before the browser captures the first frame.
let requested=current();
let transitioning=false;
let fallbackTimer:number;
function commit(){
 if(requested===current())return;
 document.documentElement.dataset.theme=requested;
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',readPalette().page);
 flushSync(()=>window.dispatchEvent(new Event('atlas:theme')));
}

function apply(theme:Theme){
 requested=theme;
 if(transitioning||requested===current())return;
 if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches){
  commit();
 }else if(typeof document.startViewTransition==='function'){
  // Coalesce rapid clicks instead of interrupting a partially faded frame.
  transitioning=true;
  document.documentElement.classList.add('theme-transition');
  const transition=document.startViewTransition(commit);
  // A hidden tab can skip the animation but the update still runs.
  transition.ready.catch(()=>{});
  transition.finished.then(()=>{
   document.documentElement.classList.remove('theme-transition');
   transitioning=false;
   apply(requested);
  });
 }else{
  const root=document.documentElement;
  root.classList.add('theme-fallback');
  window.clearTimeout(fallbackTimer);
  commit();
  fallbackTimer=window.setTimeout(()=>root.classList.remove('theme-fallback'),350);
 }
}

function subscribe(update:()=>void){
 const sync=(event:StorageEvent)=>{
  if(event.key===key||event.key===null)apply(event.newValue==='dark'?'dark':'light');
 };
 window.addEventListener('storage',sync);
 window.addEventListener('atlas:theme',update);
 return ()=>{
  window.removeEventListener('storage',sync);
  window.removeEventListener('atlas:theme',update);
 };
}

export function toggleTheme(){
 const next=requested==='dark'?'light':'dark';
 apply(next);
 try{localStorage.setItem(key,next)}catch{/* Keep the preference for this page. */}
}

export function useTheme(){
 return useSyncExternalStore(subscribe,current);
}

// Canvas renderers need resolved colors, not CSS variable references.
export function readPalette(){
 const css=getComputedStyle(document.documentElement);
 const color=(key:string)=>css.getPropertyValue('--'+key).trim();
 return {
  page:color('page'),surface:color('surface'),ink:color('ink'),body:color('body'),
  muted:color('muted'),line:color('line'),accent:color('accent'),onAccent:color('on-accent'),
  model:color('model'),dataset:color('dataset'),repository:color('repository'),
  reference:color('reference'),violet:color('violet'),pending:color('warning'),bar:color('bar'),secondary:color('secondary'),
  quadrants:{core_hub:color('bar'),hidden_gem:color('secondary'),star_heavy:color('amber'),
   niche:color('neutral'),unknown:color('muted')}
 };
}
export function usePalette(){
 const theme=useTheme();
 return useMemo(readPalette,[theme]);
}
