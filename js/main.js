'use strict';
/* ---------- start ---------- */
const HAM=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><g transform="rotate(-35 20 20)" stroke="#4a3228" stroke-width="2.5"><rect x="17" y="14" width="6" height="24" rx="3" fill="#e8a354"/><rect x="6" y="4" width="28" height="13" rx="3" fill="#f18a46"/></g></svg>')}") 8 14, pointer`;
$('c').addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button)return;const r=$('c').getBoundingClientRect();try{$('c').setPointerCapture(e.pointerId)}catch{}tap((e.clientX-r.left)/sc,(e.clientY-r.top)/sc)});
for(const k of['pointerup','pointercancel','lostpointercapture','contextmenu'])$('c').addEventListener(k,e=>{hold=null;if(k==='contextmenu')e.preventDefault()});
$('c').addEventListener('pointermove',e=>{if(!hold)return;const r=$('c').getBoundingClientRect();hold.x=(e.clientX-r.left)/sc;hold.y=(e.clientY-r.top)/sc});
$('c').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!S)return;const r=$('c').getBoundingClientRect();$('c').style.cursor=thingAt((e.clientX-r.left)/sc,(e.clientY-r.top)/sc)?HAM:'pointer'});
$('hint').onclick=()=>{audio();hint()};$('again').onclick=$('eb').onclick=()=>{audio();fresh()};
const clock=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`,go=n=>{try{if(location.hash.slice(1)!==n)location.hash=n}catch{}show(n)};
$('more').onclick=()=>go('about');$('back').onclick=$('home').onclick=$('em').onclick=()=>go('chapters');$('en').onclick=()=>{audio();const n=ROOMS[(ROOMS.indexOf(ROOM)+1)%ROOMS.length];delete games[n.id];go(n.id)};
$('list').innerHTML=ROOMS.map(m=>`<button class="card" id="go-${m.id}" data-room="${m.id}"><canvas width="560" height="340"></canvas><b></b><span></span></button>`).join('');
$('list').onclick=e=>{const b=e.target.closest('.card');if(b){audio();go(b.dataset.room)}};
const alive=s=>s&&s.on&&!s.over;
function cards(){const d=done();for(const m of ROOMS){const c=$('go-'+m.id);c.children[1].textContent=tr(m.name);c.lastChild.textContent=alive(games[m.id])?tr('Carry on'):d[m.id]?tr('Cleared in {0}',clock(d[m.id])):tr('Play')}}
speak();document.querySelectorAll('.lang').forEach(e=>e.onclick=()=>{lang=lang==='or'?'en':'or';try{localStorage.setItem('smash-lang',lang)}catch{}speak();cards()});
function resume(d){fresh();S=d;for(const t of THINGS)if(t.on&&S.hp[t.id]>0&&S.hp[t.on]<=0)t.off=0;S.bins.forEach(b=>b.n>=PER&&later(b));hud();if(S.tut<2)guide();if(S.over)finish(S.over)}
function show(n){const m=ROOMS.find(r=>r.id===n);if(S)games[S.room]=S;hold=null;
 if(!m){menu=true;document.body.className=n==='about'?'menu about':'menu';cards();return}
 if(!menu&&ROOM===m&&S)return;menu=false;document.body.className='';load(m);$('name').textContent=tr(m.name);size();const g0=games[n];S=null;alive(g0)?resume(g0):fresh()}
// each card shows the real room, drawn small, one per frame so the page stays quick
function pictures(i=0){if(i>=ROOMS.length)return;requestAnimationFrame(()=>{const keep=[ROOM,THINGS,TH,W,H,wide,sc,dpr,bg,rub,rc],c=$('go-'+ROOMS[i].id).firstChild,x=c.getContext('2d');
  ROOM=ROOMS[i];THINGS=furnish(ROOM);TH=Object.fromEntries(THINGS.map(t=>[t.id,t]));W=1420;H=862;wide=true;sc=560/W;dpr=1;room();x.drawImage(bg,0,0);x.scale(sc,sc);x.lineJoin=x.lineCap='round';
  for(const t of [...THINGS].sort((a,b)=>pos(a)[1]-pos(b)[1])){const[a,b]=pos(t);x.save();x.translate(a-t.w/2,b-t.h);g=x;t.draw();x.restore()}
  const cats=ROOM.items.split(' ');cats.forEach((n,k)=>{const it=ITEMS.find(q=>q.name===n.replace('_',' '));x.save();x.translate(W*(.12+k*.07),H*(k%2?.93:.84));x.rotate((k%5-2)*.15);g=x;it.draw(it.cols[k%5]);x.restore()});
  [ROOM,THINGS,TH,W,H,wide,sc,dpr,bg,rub,rc]=keep;pictures(i+1)})}
// the little drawings on the About screen
document.querySelectorAll('#info canvas').forEach(c=>{const n=c.dataset.art,t=LIB[n],i=ITEMS.find(k=>k.name===n),a=t?sprite(t.w,t.h,t.draw):sprite(104,104,()=>i.draw(i.cols[0]),52,52),s=168/Math.max(a.width,a.height);
 c.width=c.height=168;c.getContext('2d').drawImage(a,(168-a.width*s)/2,(168-a.height*s)/2,a.width*s,a.height*s)});
$('mute').onclick=()=>{muted=!muted;$('mute').setAttribute('aria-pressed',!muted);$('mute').className=muted?'off':'';audio()};
const ro=new ResizeObserver(size);ro.observe($('stage'));
const boot=d=>{if(d&&d.v===VER)games=d.games||{};for(const k in games)if(games[k]?.over==='lose')games[k].over=''; // a full tray used to end the game
 requestAnimationFrame(frame);show(location.hash.slice(1));pictures()};
addEventListener('hashchange',()=>show(location.hash.slice(1)));
/* ---------- saving: unfinished rooms survive closing the page ---------- */
function save(){try{localStorage.setItem('smash-games',JSON.stringify({v:VER,games:S?{...games,[S.room]:S}:games}))}catch{}}
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden){hold=null;save()}});setInterval(()=>{if(!menu&&S?.on)save()},5000);
let saved;try{saved=JSON.parse(localStorage.getItem('smash-games'))}catch{}
boot(saved);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
if(location.search==='?test')window.__game={get S(){return S},target,screen(o){const r=$('c').getBoundingClientRect(),[x,y]=o.w?pos(o):xy(o);return[r.left+x*sc,r.top+(o.w?y-o.h/2:y)*sc]},get THINGS(){return THINGS},ROOMS};
