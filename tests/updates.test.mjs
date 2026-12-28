import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {getUpdatePost,getUpdatePosts,updatePosts} from '../src/data/updates.ts';

const catchUp=getUpdatePost('2026-12-03-improvements');
assert.ok(catchUp);
test('approved catch-up post has its reviewed title and no invented release version',()=>{
  const post=catchUp;assert.equal(post.title,'11월 15일 주요 개선사항');assert.equal(post.kind,'개선사항 모음');assert.equal(post.date,'2026-12-04');assert.ok(!Object.hasOwn(post,'version'));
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

const december20=getUpdatePost('2026-12-20-improvements');test('all published update titles follow the same date plus main improvements convention',()=>{for(const post of updatePosts)assert.match(post.title,/^\d{1,2}월 \d{1,2}일 주요 개선사항$/u);});
test('December 20 release note uses the real publication date and follows December 27',()=>{assert.ok(december20);assert.equal(december20.title,'12월 20일 주요 개선사항');assert.equal(december20.date,'2026-12-21');assert.equal(getUpdatePosts()[1].slug,december20.slug);assert.equal(updatePosts.length,3);assert.ok(!Object.hasOwn(december20,'version'));});
test('all thirteen requested improvements remain in three navigable groups',()=>{assert.deepEqual(december20.groups.map(g=>g.items.length),[7,3,3]);assert.deepEqual(december20.groups.flatMap(g=>g.items.map(i=>i.id)),['retirement-reservation','retirement-assignment-date','last-assignment-display','past-contract-assignment','worker-registration-cancel','worker-photo','mobile-hr-files','draft-report-visibility','complex-worker-list','contract-without-registration-number','task-requests','sales-dashboard-nfc','admin-app-confirm-buttons']);});
test('future retirement, last working date, Korean midnight and cancellation are explicit',()=>{const copy=december20.groups[0].items[0].body;for(const text of ['미래의 퇴직일자','변경하거나 취소','마지막 근무일','한국시간','다음 날 00:00'])assert.ok(copy.includes(text),text);assert.ok(!copy.includes('해당 날짜 0시'));});
test('actual retirement date and within-contract-period assignment conditions are retained',()=>{assert.match(december20.groups[0].items[1].body,/실제 퇴직일/);assert.match(december20.groups[0].items[3].body,/해당 계약기간 안의 날짜/);});
test('report hiding is not represented as destroying originals or changing deployment history',()=>{const copy=december20.groups[1].items[0].body;for(const text of ['비밀번호를 한 번','비공개 처리','원본과 처리 기록은 보존','실제 배치·폐지 이력은 변경되지'])assert.ok(copy.includes(text),text);});
test('five real UI crops have exact dimensions, alt text and privacy/example notes',()=>{const images=december20.groups.flatMap(g=>g.items.flatMap(i=>i.image?[i.image]:[]));assert.equal(images.length,5);for(const img of images){const b=readFileSync(new URL('../public'+img.src,import.meta.url));assert.equal(b.subarray(1,4).toString(),'PNG');assert.equal(b.readUInt32BE(16),img.width,img.src);assert.equal(b.readUInt32BE(20),img.height,img.src);assert.ok(img.alt&&img.caption&&img.note);assert.match(img.note,/실제/);assert.match(img.note,/개인정보|가상값/);}});
test('December note adds no personal identities, contact details, unreleased versions or fabricated native app screens',()=>{const copy=JSON.stringify(december20);assert.ok(!/주현영|장경환|경희궁|010-\d|EMP-|\d{6}-\d{7}/.test(copy));assert.ok(!december20.groups[2].items[1].image);assert.ok(!december20.groups[2].items[2].image);});

test('December 27: customer updates use verified mobile wording and three privacy-safe images',()=>{
 const post=getUpdatePosts()[0];assert.equal(post.slug,'2026-12-27-improvements');const items=post.groups.flatMap(g=>g.items);assert.equal(items.length,6);assert.match(items[0].title,/모바일/);assert.doesNotMatch(JSON.stringify(post),/오류|버그|내부 관리자|meistertask|전화걸기|브라우저 푸시/i);const images=items.map(i=>i.image).filter(Boolean);assert.equal(images.length,3);for(const image of images){const png=readFileSync(new URL('../public'+image.src,import.meta.url));assert.equal(png.readUInt32BE(16),image.width);assert.equal(png.readUInt32BE(20),image.height);assert.match(image.note,/가상 예시|정보가 없는/);}
});
test('Mobile roster shows both statuses and the phone control, with mock data disclosed',()=>{const f=getUpdatePost('2026-12-27-improvements').groups[0].items[0];for(const word of ['근무중','미근무','전화']) assert.ok(f.body.includes(word)&&f.image.alt.includes(word));assert.match(f.image.note,/디자인 시안.*가상 예시/);assert.match(f.image.src,/mobile-attendance-roster.png$/)});
