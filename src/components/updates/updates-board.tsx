'use client';
import Link from 'next/link';
import {useRef,useState,type KeyboardEvent,type ReactNode} from 'react';
import type {UpdatePost} from '@/data/updates';

export function UpdatesBoard({posts,roadmap}:{posts:UpdatePost[];roadmap:ReactNode}) {
  const [active,setActive]=useState(0);
  const tabs=useRef<Array<HTMLButtonElement|null>>([]);
  function onTabKey(event:KeyboardEvent<HTMLButtonElement>) {
    let next:number;
    if(event.key==='ArrowRight'||event.key==='ArrowLeft')next=1-active;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=1;
    else return;
    event.preventDefault();setActive(next);tabs.current[next]?.focus();
  }
  return <div className="updates-board">
    <div className="wrap"><div className="updates-tabs" role="tablist" aria-label="업데이트 분류">
      {['주간 업데이트','개발 로드맵'].map((label,index)=><button key={label} id={`updates-tab-${index}`} ref={el=>{tabs.current[index]=el;}} type="button" role="tab" aria-selected={active===index} aria-controls={`updates-panel-${index}`} tabIndex={active===index?0:-1} onClick={()=>setActive(index)} onKeyDown={onTabKey}>{label}</button>)}
    </div></div>
    <section id="updates-panel-0" className="updates-panel updates-list-section" role="tabpanel" aria-labelledby="updates-tab-0" hidden={active!==0}>
      <div className="wrap updates-list-wrap"><h2 className="sr-only">주간 업데이트 게시글</h2><p className="updates-list-count">전체 {posts.length}건</p>
        {posts.length?<ol className="updates-list">{posts.map(post=><li key={post.slug}><Link className="update-entry" href={`/updates/${post.slug}`}>
          <time dateTime={post.date}>{post.date.replaceAll('-','.')}</time><div className="update-entry-copy"><span className="update-kind">{post.kind}</span><h3>{post.title}</h3><p>{post.summary}</p></div><span className="update-read" aria-hidden="true">읽기 <span>→</span></span>
        </Link></li>)}</ol>:<p className="updates-empty">등록된 업데이트가 없습니다.</p>}
      </div>
    </section>
    <div id="updates-panel-1" className="updates-panel" role="tabpanel" aria-labelledby="updates-tab-1" hidden={active!==1}>{roadmap}</div>
  </div>;
}
