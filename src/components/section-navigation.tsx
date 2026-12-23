'use client';
import {useEffect,useState} from 'react';
export function SectionNavigation({labels}:{labels:string[]}){
  const [active,setActive]=useState('product');
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return;
    const nodes=['product','personnel','deployment','features','patrol','onboarding','inquiry'].map(id=>document.getElementById(id)).filter((n):n is HTMLElement=>!!n);
    const update=()=>{
      const reached=nodes.filter(el=>el.getBoundingClientRect().top<=205);
      const last=reached.at(-1)?.id??'product';
      setActive(last==='personnel'?'product':last==='onboarding'?'inquiry':last);
    };
    const observer=new IntersectionObserver(update,{rootMargin:'-160px 0px -55% 0px',threshold:0});
    nodes.forEach(n=>observer.observe(n));update();
    return()=>observer.disconnect();
  },[]);
  return <nav className="section-nav" aria-label="오빗웍스 페이지 목차"><div className="wrap orbit-toc">{['product','deployment','patrol','features','inquiry'].map((id,i)=><a href={`#${id}`} key={id} aria-current={active===id?'location':undefined}>{labels[i]}</a>)}</div></nav>;
}
