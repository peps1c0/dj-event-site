'use strict';
// 出演者が確定したらこの配列を出演順に編集してください。
const DJs = [
  {name:'ぺぷしこ', image:'', profile:''},
  {name:'Vtea', image:'', profile:''},
  {name:'Renas', image:'', profile:''},
  {name:'ばんびーな', image:'', profile:''},
  {name:'殻まりも', image:'', profile:''}
];
const OPEN = new Date('2026-12-18T19:00:00+09:00');
const START = new Date('2026-12-18T19:10:00+09:00');
const SET_MS = 40*60*1000;
const END = new Date(+START + DJs.length*SET_MS);
const $ = id => document.getElementById(id);
const fmt = new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const el = (tag, cls, text) => {const n=document.createElement(tag); if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
const slotEls=[];
DJs.forEach((dj,i)=>{
  const num=String(i+1).padStart(2,'0'), name=dj.name||'DJ '+num;
  const card=el('article','dj-card'), art=el('div','dj-art'), label=el('span','dj-label','ARTIST / '+num);
  if(dj.image){const img=el('img'); img.src=dj.image; img.alt=name; img.loading='lazy'; img.style.cssText='width:100%;height:100%;object-fit:cover;position:absolute;inset:0';art.append(img);}else{const disc=el('div','disc');disc.append(el('b','',num));disc.setAttribute('aria-hidden','true');art.append(disc);}
  art.append(label); const body=el('div','dj-card-body');body.append(el('small','','DJ / 40 MIN'),el('h3','',name),el('p','',dj.profile||(dj.name?'':'出演者名未掲載')));card.append(art,body);$('dj-grid').append(card);
  const begin=+START+i*SET_MS,end=begin+SET_MS;
  const slot=el('div','slot'), detail=el('div','slot-detail'), tag=el('span','slot-tag','40 MIN');
  detail.append(el('strong','',name),el('small','','DJ SET / '+num));slot.append(el('div','slot-time',fmt.format(begin)+' – '+fmt.format(end)),detail,tag);$('slots').append(slot);slotEls.push({slot,tag,begin,end});
});
function updateClock(){const now=Date.now(); const left=Math.max(0,Math.floor((+OPEN-now)/1000));const values=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(values[i]).padStart(2,'0'));$('count-status').textContent=now<+OPEN?'開催まで':now<+START?'開場予定時刻を過ぎました':now<+END?'DJタイム（予定）':'DJ枠終了予定時刻を過ぎました';slotEls.forEach(({slot,tag,begin,end})=>{const active=now>=begin&&now<end;slot.classList.toggle('current',active);tag.textContent=active?'ON AIR / 予定':'40 MIN';});}
updateClock();setInterval(updateClock,1000);
const menu=document.querySelector('.menu'), nav=$('nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
const dialog=$('flyer-dialog'), trigger=$('open-flyer');trigger.addEventListener('click',()=>dialog.showModal());dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>trigger.focus());
const url=location.protocol==='https:'||location.protocol==='http:'?location.origin+location.pathname:'';
const shareText='AkibaSandbox #あきバコ\n2026.12.18 FRI / 19:00 OPEN / 19:10 START\nアニソンDJクラブ 雷神';
$('share-x').href='https://x.com/intent/tweet?text='+encodeURIComponent(shareText)+(url?'&url='+encodeURIComponent(url):'');
$('copy-link').addEventListener('click',async()=>{if(!url){$('copy-status').textContent='公開後にサイトURLをコピーできます。';return;}try{await navigator.clipboard.writeText(url);$('copy-status').textContent='URLをコピーしました。';}catch{$('copy-status').textContent=url;}});
$('calendar').addEventListener('click',()=>{const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AkibaSandbox//Event//JA','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:20261218-akibasandbox@akibasandbox.local','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(OPEN),'DTEND:'+stamp(END),'SUMMARY:AkibaSandbox #あきバコ','LOCATION:アニソンDJクラブ 雷神','DESCRIPTION:19:00 OPEN / 19:10 START / DJ枠終了予定22:30（閉場時刻未掲載）','END:VEVENT','END:VCALENDAR',''];const blob=new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'});const u=URL.createObjectURL(blob);const a=el('a');a.href=u;a.download='AkibaSandbox-20261218.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);});
const eq=document.querySelector('.equalizer');for(let i=0;i<42;i++){const bar=el('span');bar.style.setProperty('--h',(14+((i*37)%29))+'px');bar.style.setProperty('--d',(.45+(i%7)*.16)+'s');bar.style.setProperty('--delay',(-i*.12)+'s');eq.append(bar);}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let raf=0;const canvas=$('particles'),ctx=canvas.getContext('2d');let particles=[],w=0,h=0;
function resize(){if(!ctx)return;w=innerWidth;h=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:Math.min(54,Math.floor(w/21))},(_,i)=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*1.6,v:.15+Math.random()*.36,c:['#63f0ef','#ff3c91','#fff477'][i%3]}));}
function draw(){if(!ctx||reduced.matches||document.hidden){raf=0;return;}ctx.clearRect(0,0,w,h);for(const p of particles){ctx.globalAlpha=.3;ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.r,p.r);p.y-=p.v;p.x+=p.v*.3;if(p.y<0)p.y=h;if(p.x>w)p.x=0;}ctx.globalAlpha=1;raf=requestAnimationFrame(draw);}
function motion(){if(raf)cancelAnimationFrame(raf);raf=0;if(reduced.matches){document.documentElement.classList.remove('js-motion');if(ctx)ctx.clearRect(0,0,w,h);}else if(!document.hidden){resize();draw();}}
if(!reduced.matches&&'IntersectionObserver' in window){document.documentElement.classList.add('js-motion');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(s=>obs.observe(s));}
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a[href^="#"]')];const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));});},{rootMargin:'-20% 0px -55% 0px'});links.forEach(a=>{const s=document.querySelector(a.hash);if(s)obs.observe(s);});}
const visual=document.querySelector('.hero-visual');visual.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType!=='mouse')return;const r=visual.getBoundingClientRect();visual.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*5+'deg');visual.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5)*5)+'deg');});visual.addEventListener('pointerleave',()=>{visual.style.setProperty('--ry','0deg');visual.style.setProperty('--rx','0deg');});window.addEventListener('resize',resize);document.addEventListener('visibilitychange',motion);reduced.addEventListener('change',motion);motion();
