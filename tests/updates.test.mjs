import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {getUpdatePost,getUpdatePosts,updatePosts} from '../src/data/updates.ts';

const catchUp=getUpdatePost('2026-12-03-improvements');
assert.ok(catchUp);
test('approved catch-up post has its reviewed title and no invented release version',()=>{
  const post=catchUp;assert.equal(post.title,'11월 중순 이후 주요 개선사항');assert.equal(post.kind,'개선사항 모음');assert.equal(post.date,'2026-12-03');assert.ok(!Object.hasOwn(post,'version'));
});
test('all eleven approved features stay in their two original groups',()=>{
  const groups=catchUp.groups;assert.deepEqual(groups.map(g=>g.items.length),[6,5]);assert.deepEqual(groups.flatMap(g=>g.items.map(x=>x.id)),['monthly-hires','complex-workers','worker-filters','worker-list-export','assignment-dates','assignment-overview','past-contract-site','complex-contract-filters','contract-rounds-amounts','attachments-documents','app-official-documents']);for(const x of groups.flatMap(g=>g.items))assert.ok(x.body.length>25,x.id);
});
test('same-month hire and departure are explicitly counted separately',()=>assert.match(catchUp.groups[0].items[0].body,/같은 달 입사·퇴사 인원도 각각 집계/));
test('unreleased or unapproved features are not described as completed',()=>{
  const copy=JSON.stringify(catchUp);for(const word of ['순찰','배정이력 수정','근로계약이력 수정'])assert.ok(!copy.includes(word));
});
test('slugs, dates and item anchors are valid and unique',()=>{
  assert.equal(new Set(updatePosts.map(x=>x.slug)).size,updatePosts.length);for(const p of updatePosts){assert.match(p.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.equal(new Date(p.date).toISOString().slice(0,10),p.date);const ids=p.groups.flatMap(g=>[g.id,...g.items.map(x=>x.id)]);assert.equal(new Set(ids).size,ids.length);for(const id of ids)assert.match(id,/^[a-z0-9-]+$/);}
  assert.equal(getUpdatePost('not-a-real-post'),undefined);assert.deepEqual(getUpdatePosts(),[...updatePosts].sort((a,b)=>b.date.localeCompare(a.date)));
});
test('two reviewed PNGs have exact intrinsic dimensions and privacy notes',()=>{
  const images=catchUp.groups.flatMap(g=>g.items.flatMap(x=>x.image?[x.image]:[]));assert.equal(images.length,2);for(const img of images){assert.match(img.src,/^\/assets\/updates\/[a-z0-9/-]+\.png$/);assert.ok(img.alt&&img.caption&&img.note);const b=readFileSync(new URL('../public'+img.src,import.meta.url));assert.equal(b.subarray(1,4).toString(),'PNG');assert.equal(b.readUInt32BE(16),img.width);assert.equal(b.readUInt32BE(20),img.height);assert.equal(createHash('sha256').update(b).digest('hex').length,64);}assert.match(images[1].note,/가상 예시/);
});
test('detail page renders all groups and features, canonical route and missing-post handling',()=>{
  const page=readFileSync(new URL('../src/app/updates/[slug]/page.tsx',import.meta.url),'utf8');for(const marker of ['post.groups.map','group.items.map','notFound()','generateStaticParams','generateMetadata','UpdateScreenshot'])assert.ok(page.includes(marker),marker);assert.ok(page.includes('/updates/${post.slug}'));
});
test('board has accessible keyboard tabs and keeps the existing roadmap panel',()=>{
  const code=readFileSync(new URL('../src/components/updates/updates-board.tsx',import.meta.url),'utf8');for(const marker of ['role="tablist"','role="tab"','role="tabpanel"','aria-selected','ArrowRight','ArrowLeft','Home','End','{roadmap}'])assert.ok(code.includes(marker),marker);
});
test('screenshot zoom uses native dialog with Escape support and scroll restoration',()=>{
  const code=readFileSync(new URL('../src/components/updates/update-screenshot.tsx',import.meta.url),'utf8');for(const marker of ['<dialog','showModal()','onClose={restoreScroll}','previousOverflow','dialog.current?.close()'])assert.ok(code.includes(marker),marker);
});
test('sitemap includes posts as well as the original canonical pages',()=>{
  const code=readFileSync(new URL('../src/app/sitemap.ts',import.meta.url),'utf8');assert.ok(code.includes('canonicalRoutes.map'));assert.ok(code.includes('getUpdatePosts().map'));
});

test('published screen assets byte-match the reviewed privacy-safe images',()=>{
 const reviewed={"/assets/updates/2026-12/monthly-hires.png":"cbbfba8ea6a0ea4764ea1135e9c33a3810a2ba1e1737c990aeba8fb2c0129268","/assets/updates/2026-12/complex-workers.png":"f2d53be1b9fc7f2bd5838881e7deaf6d831adb8b77ed4710deffd9b9c471e8e3"};
 for(const [src,expected]of Object.entries(reviewed)){const body=readFileSync(new URL('../public'+src,import.meta.url));assert.equal(createHash('sha256').update(body).digest('hex'),expected);}
});

test('article routes retain the parent update navigation state without changing menu order',()=>{
 const code=readFileSync(new URL('../src/components/header.tsx',import.meta.url),'utf8');assert.ok(code.includes("route.startsWith(`${item.href}/`)?'location'"));
});
