'use client';
import {useEffect,useRef} from 'react';
import type {UpdateScreenshot as Screenshot} from '@/data/updates';

export function UpdateScreenshot({image}:{image:Screenshot}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const previousOverflow=useRef<string|null>(null);
  function restoreScroll(){if(previousOverflow.current!==null){document.body.style.overflow=previousOverflow.current;previousOverflow.current=null;}}
  function open(){if(!dialog.current||dialog.current.open)return;previousOverflow.current=document.body.style.overflow;document.body.style.overflow='hidden';dialog.current.showModal();}
  useEffect(()=>()=>{if(previousOverflow.current!==null)document.body.style.overflow=previousOverflow.current;},[]);
  return <figure className="update-screenshot">
    <button className="update-image-trigger" type="button" aria-label={`${image.caption} 화면 확대`} onClick={open}>
      {/* Native image keeps the exact, reviewed screenshot unchanged. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async"/>
      <span className="update-image-hint" aria-hidden="true">화면 확대 <span>↗</span></span>
    </button>
    <figcaption><span>{image.caption}</span><small>{image.note}</small></figcaption>
    <dialog ref={dialog} className="update-image-dialog" aria-label="개선 화면 확대" onClose={restoreScroll} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}}>
      <div className="update-dialog-top"><p>개선 화면 확대 <small>좌우로 밀어 확인하세요.</small></p><button type="button" onClick={()=>dialog.current?.close()} autoFocus>닫기</button></div>
      <div className="update-image-scroll">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} width={image.width} height={image.height} alt={image.alt}/>
      </div><p className="update-dialog-note">{image.note}</p>
    </dialog>
  </figure>;
}
