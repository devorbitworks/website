'use client';
import {useEffect,useState,type ReactNode} from 'react';
import {usePathname} from 'next/navigation';
export function RevealObserver(){
  const pathname=usePathname();
  useEffect(()=>{
    const root=document.documentElement;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const animations=new Set<Animation>();
    const keyboard=(event:KeyboardEvent)=>{if(event.key==='Tab'||event.key.startsWith('Arrow'))root.dataset.input='keyboard';};
    const pointer=()=>{root.dataset.input='pointer';};
    const stop=()=>{if(motion.matches){animations.forEach(a=>a.cancel());animations.clear();}};
    document.addEventListener('keydown',keyboard);document.addEventListener('pointerdown',pointer);
    motion.addEventListener('change',stop);
    const io='IntersectionObserver' in window?new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if(!isIntersecting)return;
        if(!motion.matches&&root.dataset.input!=='keyboard'&&target.getBoundingClientRect().top>100&&typeof target.animate==='function'){
          const fadeOnly=target.classList.contains('review-inner');
          const animation=target.animate([{opacity:.55,transform:fadeOnly?'none':'translateY(18px)'},{opacity:1,transform:'none'}],{duration:560,easing:'cubic-bezier(0.23, 1, 0.32, 1)'});
          animations.add(animation);animation.onfinish=()=>animations.delete(animation);
        }
        io?.unobserve(target);
      });
    },{threshold:.12}):null;
    document.querySelectorAll('.product-visual,.patrol-art,.review-inner').forEach(el=>io?.observe(el));
    return()=>{io?.disconnect();animations.forEach(a=>a.cancel());document.removeEventListener('keydown',keyboard);document.removeEventListener('pointerdown',pointer);motion.removeEventListener('change',stop);};
  },[pathname]);
  return null;
}
export function TapPanel({children,label,className=''}:{children:ReactNode;label:string;className?:string}){
  const [active,setActive]=useState(false);
  return <button type="button" className={'tap-panel '+className} aria-label={label} aria-pressed={active} onClick={()=>setActive(v=>!v)}>{children}</button>;
}
