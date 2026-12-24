import {useEffect} from 'react';
export function useScrollReveal(path:string){
 useEffect(()=>{
  const root=document.querySelector('.public-site');
  if(!root||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const targets=Array.from(root.querySelectorAll<HTMLElement>('main .section, main .cta'));
  const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('reveal-visible');observer.unobserve(e.target);}}},{threshold:.08,rootMargin:'0px 0px -24px'});
  targets.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight+30){el.classList.add('reveal-ready');observer.observe(el);}});
  return()=>{observer.disconnect();targets.forEach(e=>e.classList.remove('reveal-ready','reveal-visible'));};
 },[path]);
}
