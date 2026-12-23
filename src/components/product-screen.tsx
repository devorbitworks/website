'use client';
import {useEffect,useRef} from 'react';
import {Maximize2,X} from 'lucide-react';
const screens={
  contract:{title:'계약 관리',preview:'/quality-v2/contract-focus.webp',width:1390,height:660,full:'/quality-v2/contract-full.webp',fullWidth:1680,fullHeight:945,alt:'단지별 계약 상태와 기간을 확인하는 실제 오빗웍스 화면',caption:'실제 제품 화면 · 연락처를 예시값으로 처리했습니다.',note:'실제 제품 화면을 활용한 시안입니다. 화면 속 연락처는 예시값이며, 이 미리보기에서는 계약 정보를 변경하지 않습니다.'},
  people:{title:'인사 관리',preview:'/quality-v2/personnel-focus.webp?site=orbit-apartment',width:1440,height:1040,full:'/quality-v2/personnel-full-orbit.webp?site=orbit-apartment',fullWidth:2508,fullHeight:670,alt:'근무지가 오빗아파트로 표시된 실제 근로자 명단 화면의 직책과 근로계약 시작일·종료일을 크게 보여주는 캡처. 인물·단지·일정은 가상 예시',caption:'실제 화면의 핵심 영역을 확대 구성 · 인물·단지·일정은 가상 예시',note:'실제 서비스 캡처의 명단·근무지·근로계약기간 영역을 확대 구성했습니다. 이 전체 화면의 인물·단지·일정은 공개를 위한 가상 예시이며, 근로자 정보나 배정 내용은 변경하지 않습니다.'},
} as const;
export function ProductScreen({hero=false,kind='contract'}:{hero?:boolean;kind?:keyof typeof screens}){
  const image=screens[kind];
  const dialog=useRef<HTMLDialogElement>(null);
  const previous=useRef<string|null>(null);
  function restore(){if(previous.current!==null){document.body.style.overflow=previous.current;previous.current=null;}}
  function open(){if(!dialog.current||dialog.current.open)return;previous.current=document.body.style.overflow;document.body.style.overflow='hidden';dialog.current.showModal();}
  useEffect(()=>()=>{if(previous.current!==null)document.body.style.overflow=previous.current;},[]);
  return <figure className={`product-screen${hero?' hero-screen':''}`}>
    <button type="button" className="screen-trigger" onClick={open} aria-label={`${image.title} 제품 화면 크게 보기`}>
      <span className="screen-topline"><strong>{image.title}</strong><span>크게 보기 <Maximize2 size={14} strokeWidth={1.7}/></span></span>
      <picture><img src={image.preview} width={image.width} height={image.height} alt={image.alt} loading={hero?'eager':'lazy'} fetchPriority={hero?'high':undefined}/></picture>
    </button>
    {!hero&&<figcaption>{image.caption}</figcaption>}
    <dialog ref={dialog} className="update-image-dialog product-image-dialog" aria-label={`${image.title} 제품 화면 확대`} onClose={restore} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
      <div className="update-dialog-top"><p>{image.title} 화면 <small>작은 화면에서는 좌우로 밀어 확인하세요.</small></p><button type="button" onClick={()=>dialog.current?.close()} autoFocus aria-label="제품 화면 닫기"><X size={18}/> 닫기</button></div>
      <div className="update-image-scroll"><picture><img src={image.full} width={image.fullWidth} height={image.fullHeight} alt={image.alt}/></picture></div><p className="update-dialog-note">{image.note}</p>
    </dialog>
  </figure>;
}
