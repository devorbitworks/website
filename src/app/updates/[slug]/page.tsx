import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getUpdatePost,getUpdatePosts} from '@/data/updates';
import {UpdateScreenshot} from '@/components/updates/update-screenshot';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return getUpdatePosts().map(post=>({slug:post.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params,post=getUpdatePost(slug);
  if(!post)return{title:'업데이트를 찾을 수 없습니다',robots:{index:false,follow:false}};
  return{title:post.title,description:post.summary,alternates:{canonical:`/updates/${post.slug}`},openGraph:{title:post.title,description:post.summary,type:'article',publishedTime:post.date,url:`/updates/${post.slug}`}};
}
export default async function UpdateDetail({params}:Props){
  const {slug}=await params,post=getUpdatePost(slug);if(!post)notFound();
  return <article className="update-article wrap">
    <header className="update-article-header"><Link href="/updates" className="update-back"><span aria-hidden="true">←</span> 업데이트 목록</Link>
      <p className="update-kind">{post.kind}</p><h1>{post.title}</h1><p className="update-post-meta"><time dateTime={post.date}>{post.date.replaceAll('-','.')}</time><span aria-hidden="true">·</span><span>오빗웍스</span></p><p className="update-article-intro">{post.intro}</p>
    </header>
    <div className="update-article-layout"><aside className="update-toc"><nav aria-label="게시글 목차"><p>이번 업데이트</p><ol>{post.groups.map(group=><li key={group.id}><a href={`#${group.id}`}>{group.title}<span>{group.items.length}</span></a></li>)}</ol></nav></aside>
      <div className="update-article-body">{post.groups.map(group=><section className="update-group" key={group.id} id={group.id}><header className="update-group-header"><p className="eyebrow">오빗웍스 개선사항</p><h2>{group.title}</h2></header>{group.items.map(item=><section className="update-feature" key={item.id} id={item.id}><h3>{item.title}</h3><p className="update-feature-copy">{item.body}</p>{item.image&&<UpdateScreenshot image={item.image}/>}</section>)}</section>)}
        <footer className="update-article-footer"><p>오빗웍스는 고객사의 의견을 적극 반영해 기능을 꾸준히 개선해 나갑니다.</p><Link href="/updates" className="update-back"><span aria-hidden="true">←</span> 전체 업데이트 보기</Link></footer>
      </div>
    </div>
  </article>;
}
