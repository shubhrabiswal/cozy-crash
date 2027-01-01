'use strict';
/* ---------- state ---------- */
const VER=3;let games={},menu=true;
let rub,rc,freeze=0,slow=0,zoom=null,dust=[],fxs=[],combo=0,comboT=0,best=0,hold=null;
let S,W=900,H=1400,wide=false,sc=1,bg,arts={},parts=[],fly=[],shake=0,hammer=null,ringT=null,last=0,rampBg=0;
const ctx=$('c').getContext('2d');
const floor=()=>wide?[.68,.94]:[.5,.95];
const pos=t=>{if(t.on){const[x,y]=pos(TH[t.on]);return[x+t.dx,y+t.dy+(t.off||0)]}const p=wide?t.L:t.P;return[p[0]*W,p[1]*H]};
const xy=o=>[o.u*W,(floor()[0]+(floor()[1]-floor()[0])*o.f)*H];
const shuffle=a=>{for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function spot(nearU=null,avoidThings=true){ // the emptiest of several random floor spots
 let best,bs=-1e9;const range=nearU==null?0:Math.min(260/W,.3);
 for(let i=0;i<40;i++){const o={u:nearU==null?R(.94,.06):clamp(nearU+R(range,-range),.06,.94),f:R()},[x,y]=xy(o);let s=0;
  s+=Math.min(110,...S.items.filter(k=>k.st==='floor').map(k=>{const[a,b]=xy(k);return Math.hypot(a-x,b-y)}));
  if(avoidThings)for(const t of THINGS)if(S.hp[t.id]>0){const[tx,ty]=pos(t);if(Math.abs(x-tx)<t.w/2+30&&y>ty-t.h-20&&y<ty+30)s-=62}
  if(s>bs)bs=s,best=o}
 return best}
function fresh(){
 S={v:VER,room:ROOM.id,items:[],junk:[],hp:{},queue:shuffle(CATS.map((_,i)=>i)),bins:[],tray:[],rage:0,ramp:0,hints:3,time:0,on:false,over:'',smashed:0};
 THINGS.forEach(t=>{S.hp[t.id]=t.hp;t.off=t.lean=t.jolt=0});
 S.bins=[0,1,2].map(()=>({c:S.queue.shift(),n:0}));
 const all=shuffle(CATS.flatMap((_,c)=>[...Array(PER)].map((_,v)=>({c,v,rot:R(.5,-.5),st:'in'}))));
 let i=0;THINGS.forEach(t=>{for(let k=0;k<t.n;k++)all[i++].home=t.id});
 for(const o of all){if(!o.home){Object.assign(o,spot(),{st:'floor'})}S.items.push(o)}
 for(let k=0;k<12;k++)S.junk.push({u:R(.95,.05),f:R(),rot:R(T)});
 parts=[];fly=[];ringT=null;arts={};halos={};dust=[];fxs=[];combo=best=0;hold=null;rc?.clearRect(0,0,W,H);$('end').hidden=true;hud();
 let seen=0;try{seen=localStorage.getItem('smash-tut')}catch{}S.first=!seen;S.tut=seen?2:0;
 if(seen)say(tr('Hold down to keep smashing!'),3000);else guide()}
// guided start: 0 = smash something, 1 = collect something the bins need, 2 = finished
const guide=()=>say(tr(S.tut?'Now tap the object your bins need.':'Tap here to smash it!'),1e8);
function target(){if(S.tut>1||S.over)return null;
 if(S.tut===1){const o=S.items.find(o=>o.st==='floor'&&!(o.a<1)&&active(o.c));if(o)return o}
 return(S.hp.vase>0&&TH.vase)||THINGS.find(t=>S.hp[t.id]>0&&t.hp===1&&!t.on&&!t.wall)||THINGS.find(t=>S.hp[t.id]>0)}
function learn(step){if(S.tut!==step)return;S.tut++;if(S.tut===1)guide();else{say(tr('Yellow outline means you can smash it. Hold down to keep hitting!'),5000);try{localStorage.setItem('smash-tut',1)}catch{}}}
let sayT;const say=(s,ms=2200)=>{const e=$('say');e.textContent=s;e.style.opacity=1;clearTimeout(sayT);sayT=setTimeout(()=>e.style.opacity=0,ms)};

/* ---------- score display ---------- */
function hud(){
 $('bins').innerHTML=S.bins.map(b=>b.c==null?'<div class="bin empty"></div>':`<div class="bin${b.n>=PER?' full':''}"><img alt="" src="${URL_[b.c][0]}"><b>${tr(CATS[b.c].name)}</b><span>${b.n}/${PER}</span></div>`).join('');
 $('tray').innerHTML=[...Array(7)].map((_,i)=>{const o=S.items[S.tray[i]];return`<i>${o?`<img alt="${tr(CATS[o.c].name)}" src="${URL_[o.c][o.v]}">`:''}</i>`}).join('');
 $('tray').className=S.tray.length>4?'warn':'';
 $('hint').textContent=`${tr('Hint')} (${S.hints})`;$('hint').disabled=!S.hints}

/* ---------- playing ---------- */
const active=c=>S.bins.find(b=>b.c===c&&b.n<PER);
let halos={};function haloOf(t,w=''){if(halos[t.id+w])return halos[t.id+w];const a=artOf(t),c=document.createElement('canvas');c.width=a.width;c.height=a.height;const k=c.getContext('2d');
 if(w)k.drawImage(a,0,0);else for(let i=0;i<20;i++)k.drawImage(a,15*Math.cos(i*T/20),15*Math.sin(i*T/20));k.globalCompositeOperation='source-in';k.fillStyle=w?'#fffaf0':'#ffd034';k.fillRect(0,0,c.width,c.height);return halos[t.id+w]=c}
const thingAt=(x,y)=>[...THINGS].sort((a,b)=>pos(b)[1]-pos(a)[1]).find(t=>{const[a,b]=pos(t);return S.hp[t.id]>0&&Math.abs(x-a)<t.w/2+6&&y<b+6&&y>b-t.h-6});
const artOf=t=>arts[t.id]||(arts[t.id]=sprite(t.w,t.h,t.draw));
function flyTo(o,sel){const[x,y]=xy(o),c=$('c').getBoundingClientRect(),r=sel?.getBoundingClientRect()||c;fly.push({o,x,y,X:(r.left+r.width/2-c.left)/sc,Y:(r.top+r.height/2-c.top)/sc,t:0})}
function put(b,o){b.n++;o.st='done';if(b.n>=PER)later(b)}
const later=b=>{const s=S;setTimeout(()=>S===s&&next(b),650)};
function next(b){if(b.n<PER)return;
 b.c=S.queue.length?S.queue.shift():null;b.n=0;[523,659,784,1047].forEach((f,i)=>tone(f,.22,.13,'triangle',i*.07));
 if(b.c!=null)S.tray=S.tray.filter(i=>{const o=S.items[i];if(o.c!==b.c)return true;put(b,o);return false});
 hud();check()}
function check(){if(S.over)return;
 if(S.items.every(o=>o.st==='done')&&S.bins.every(b=>b.c==null))finish('win')}
let mem={};const done=()=>{try{mem=JSON.parse(localStorage.getItem('smash-best'))||mem}catch{}return mem};
function finish(k){S.over=k;const s=Math.round(S.time),t=`${s/60|0}:${String(s%60).padStart(2,'0')}`;
 $('et').textContent=tr('Room cleared!');
 $('ep').textContent=tr('You found all {0} objects in {1} and smashed all {2} things. Best run: {3} hits in a row.',S.items.length,t,S.smashed,best);
 const d=done();if(!d[ROOM.id]||s<d[ROOM.id]){d[ROOM.id]=s;try{localStorage.setItem('smash-best',JSON.stringify(d))}catch{}}
 const now=S;
 setTimeout(()=>{if(S!==now)return;$('end').hidden=false;$('eb').focus()},600);[523,659,784,1047,1319].forEach((f,i)=>tone(f,.4,.15,'triangle',i*.12))}
const trayFull=()=>S.tray.length>=7;
function grab(i){const o=S.items[i],b=active(o.c);
 if(!b&&trayFull()){o.hop=1;tone(200,.16,.2,'triangle',0,130);say(tr('The tray is full. Collect what the bins need.'));return} // it stays in the room
 if(b){flyTo(o,$('bins').children[S.bins.indexOf(b)]);put(b,o);learn(1);tone(600+b.n*70,.12,.18,'sine',0,900+b.n*70)}
 else{flyTo(o,$('tray').children[S.tray.length]);S.tray.push(i);o.st='tray';tone(330,.12,.15,'sine',0,240);if(S.tray.length===5)say(tr('The tray is nearly full.'))}
 if(ringT===o)ringT=null;hud();check()}
const BITS={glass:['#fffaf0','#8ad4f6'],metal:['#ece8e2','#4fa6f2'],water:['#70ccf4','#e2eef2'],plastic:['#d9d4e3','#566086'],paper:['#ffc873','#f5c87a'],wood:['#e8a354','#a8622f'],stone:['#e3e6ef','#c5b8b0'],cloth:['#fffaf0','#ffd12e']};
const WORD={glass:'CRASH!',metal:'CLANG!',water:'SPLASH!',plastic:'CRUNCH!',paper:'RIP!',wood:'CRACK!',stone:'SMASH!',cloth:'WHUMP!'};
const puff=(x,y,n,v,z)=>{for(let i=0;i<n;i++){const a=R(T);dust.push({x,y,vx:Math.cos(a)*R(v),vy:Math.sin(a)*R(v)*.6-40,r:R(z,z*.4),t:0,l:R(.9,.45)})}};
function burst(k,x,y,g,n){const C=['#ef4f4a','#ffd12e','#3f8ef0','#9bdb4d','#ff9130'];
 if(k==='glass')return;
 for(let i=0;i<n;i++)parts.push({k,x:x+R(40,-40),y:y+R(40,-40),vx:R(620,-620),vy:R(-250,-1050),rot:R(T),vr:R(14,-14),r:k==='gum'?11:k==='coin'?11:R(9,5),c:k==='drop'?'#70ccf4':k==='drop2'?'#a8622f':C[i%5],life:k==='spark'?R(.6,.25):R(2.2,1.3),g:g+R(110,-15),slowfall:['sheet','petal','feather','leaf','cloth','bee','note'].includes(k),b:k==='gum'||k==='fruit'?.72:.35,keep:k!=='spark'&&k!=='drop'&&k!=='drop2'&&Math.random()<.5})}
function chip(t,art,lx,ly){ // knock a real chunk out of the picture and send it flying
 const n=8,z=R(40,28),p=[...Array(n)].map((_,i)=>{const a=i*T/n+R(.3),d=z*R(1.15,.65);return[lx+Math.cos(a)*d,ly+Math.sin(a)*d]});
 const c=document.createElement('canvas');c.width=art.width;c.height=art.height;c.getContext('2d').drawImage(art,0,0);
 const[bx,by]=pos(t);parts.push({art:c,p,mx:lx,my:ly,x:bx-t.w/2+lx,y:by-t.h+ly,vx:R(420,-420),vy:R(-350,-750),rot:0,vr:R(12,-12),life:1.5,g:Math.max(by,floor()[0]*H)+R(60),keep:true});
 g=art.getContext('2d');g.save();g.globalCompositeOperation='source-atop';poly(p,null,14);g.globalCompositeOperation='destination-out';poly(p,'#000',0);g.restore()}
function hit(t,x,y,how=''){ // how: '' = a swing, 'fall' = dropped from furniture that broke, 'splash' = rampage blast
 const[bx,by]=pos(t),art=artOf(t),mad=S.ramp>0,swing=!how,ground=Math.max(by,floor()[0]*H);
 S.hp[t.id]-=how==='fall'||(mad&&swing)?99:1;t.jolt=1;t.flash=calm?0:1;t.lean=(t.lean||0)+R(.07,.03)*(x>bx?-1:1);const dead=S.hp[t.id]<=0;
 if(swing){hammer={x,y,t:0,s:x>W/2?-1:1};combo=comboT>0?combo+1:1;comboT=1.3;best=Math.max(best,combo)}
 if(!mad){S.rage=Math.min(100,S.rage+(dead?9:5));if(S.rage>=100){S.ramp=7;say(tr('Rampage! Every swing destroys.'));tone(110,.7,.4,'sawtooth',0,440)}}
 crash(t.mat,dead);if(t.id==='piano')[131,139,196,277,415,622].slice(0,dead?6:3).forEach(f=>tone(f*R(1.02,.98),dead?1.6:.7,.2,'triangle',R(.05)));if(t.id==='gclock')tone(196,dead?1.8:.8,.25,'sine');
 if(!calm){shake=Math.max(shake,dead?30:11);freeze=dead?.1:.045;slow=dead?.28:0;zoom={x,y,z:dead?.09:.03}}
 const cols=BITS[t.mat];fxs.push({k:'star',x,y,t:0,r:dead?150:80,a:R(T)});
 for(let i=0;i<(dead?22:12);i++)parts.push({x,y,vx:R(900,-900),vy:R(150,-1000),r:R(11,3),c:cols[i%2],rot:R(T),vr:R(16,-16),life:R(1.3,.6),g:ground+R(60,-10),b:.4,keep:Math.random()<.3});
 burst(t.bits,x,y,ground,dead?(t.bits==='sheet'?12:22):4);puff(x,y,dead?5:3,160,26);
 if(!dead){g=art.getContext('2d');g.save();g.globalCompositeOperation='source-atop';const lx=clamp(x-bx+t.w/2,20,t.w-20),ly=clamp(y-by+t.h,20,t.h-20);
  for(let i=0;i<9;i++){let a=i*T/9+R(.5),px=lx,py=ly,p=[[px,py]];for(let k=0;k<5;k++){a+=R(.7,-.7);px+=Math.cos(a)*R(36,14);py+=Math.sin(a)*R(36,14);p.push([px,py])}line(p,4.5);line(p.map(q=>[q[0]+2.5,q[1]+2.5]),2,'#fffaf0')}
  g.restore();chip(t,art,lx,ly);delete halos[t.id];delete halos[t.id+'w'];return}
 // break the picture itself into flying triangles
 const px=art.getContext('2d').getImageData(0,0,art.width,art.height).data,solid=(x,y)=>px[(((y+10)*2|0)*art.width+((x+10)*2|0))*4+3]>0;
 S.smashed++;const n=t.w>300?6:5,q=[];for(let r=0;r<=n;r++)for(let c=0;c<=n;c++)q.push([(c+(c%n?R(.35,-.35):0))/n*t.w,(r+(r%n?R(.35,-.35):0))/n*t.h]);
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){const a=r*(n+1)+c;for(const tri of[[a,a+1,a+n+1],[a+1,a+n+2,a+n+1]]){const p=tri.map(k=>q[k]),mx=(p[0][0]+p[1][0]+p[2][0])/3,my=(p[0][1]+p[1][1]+p[2][1])/3,X=bx-t.w/2+mx,Y=by-t.h+my,d=Math.hypot(X-x,Y-y)+30,f=R(52000,26000)/(d+50);
  if(!solid(mx,my)&&!p.some(k=>solid((k[0]+mx)/2,(k[1]+my)/2)))continue; // skip empty pieces
  parts.push({art,p,mx,my,x:X,y:Y,vx:(X-x)/d*f+R(200,-200),vy:(Y-y)/d*f-R(700,200),rot:0,vr:R(13,-13),life:R(1.9,1.1),g:ground+R(80,-20),b:.4,keep:Math.random()<.4})}}
 puff(bx,by-t.h/2,9,300,54);puff(bx,ground,7,360,40);fxs.push({k:'ring',x:bx,y:by-t.h/2,t:0,r:Math.max(t.w,t.h)*1.25});
 fxs.push({k:'word',s:tr(WORD[t.mat]),x:clamp(x,150,W-150),y:Math.max(150,by-t.h*.7),t:0,a:R(.2,-.2)});
 if(t.mat==='water'||t.bits==='drop2'){rc.fillStyle=t.mat==='water'?'#bcdceacc':'#9a6b50bb';for(let i=0;i<5;i++){rc.beginPath();rc.ellipse(bx+R(90,-90),ground+R(30),R(100,40),R(24,12),0,0,T);rc.fill()}}
 S.items.filter(o=>o.home===t.id&&o.st==='in').forEach(o=>{Object.assign(o,spot(bx/W));o.st='floor';o.from=[(x/W),(by-t.h/2)/H];o.a=0});
 // the blast shakes everything nearby
 for(const o of S.items)if(o.st==='floor'&&!(o.a<1)){const[a,b]=xy(o);if(Math.hypot(a-bx,b-by)<330)o.hop=1}
 S.junk=S.junk.filter(j=>{const[a,b]=xy(j);if(Math.hypot(a-bx,b-by)>(mad?380:240))return true;toss(j);return false});
 for(const k of THINGS)if(k!==t&&S.hp[k.id]>0){const[a,b]=pos(k);if(Math.hypot(a-bx,b-k.h/2-by+t.h/2)<330){k.jolt=Math.max(k.jolt||0,.8);if(mad&&swing)hit(k,a,b-k.h/2,'splash')}}
 learn(0)}
function toss(j){const[x,y]=xy(j);parts.push({ball:1,x,y,vx:R(700,300)*(Math.random()<.5?-1:1),vy:-R(700,400),rot:j.rot,vr:R(12,-12),life:1.2,g:y+60});hiss(2200,.8,.12,.25)}
function tap(x,y){if(S.over)return;audio();S.on=true;
 if(S.tut===0){const t=thingAt(x,y);if(t&&t===target()){hold={x,y,t:.3};return hit(t,x,y)}} // the guide's first smash always lands, even with an object in front
 // a real object beats paper, and the nearest object beats its neighbours
 const near=(list,r,ok=()=>true)=>{let b=-1,bd=r;list.forEach((o,i)=>{if(!ok(o))return;const[a,c]=xy(o),d=Math.hypot(a-x,c-y);if(d<bd)bd=d,b=i});return[b,bd]};
 // with a full tray, spare objects can't be moved, so they never block a needed object or furniture
 const reach=Math.max(52,24/sc),ready=o=>o.st==='floor'&&!(o.a<.6),full=trayFull(),[i,d]=near(S.items,reach,o=>ready(o)&&(!full||active(o.c))),[j,e]=near(S.junk,42);
 if(j>=0&&(i<0||e<d*.7)){toss(S.junk[j]);S.junk.splice(j,1);return}
 if(i>=0)return grab(i);
 const t=thingAt(x,y);
 if(t){hold={x,y,t:.3};return hit(t,x,y)}
 if(full){const[k]=near(S.items,reach,ready);if(k>=0)return grab(k)}
 // nothing breakable here: the wall and floor still take a dent
 hammer={x,y,t:0,s:x>W/2?-1:1};tone(140,.16,.6,'sine',0,50);hiss(500,1,.12,.5);if(!calm)shake=Math.max(shake,6);puff(x,y,3,120,22);if(ROOM.floor==='grass')return burst('leaf',x,y,y,3);
 g=rc;g.lineJoin=g.lineCap='round';for(let i=0;i<6;i++){let a=i*T/6+R(.6),px=x,py=y,p=[[x,y]];for(let k=0;k<3;k++){a+=R(.6,-.6);px+=Math.cos(a)*R(20,8);py+=Math.sin(a)*R(20,8);p.push([px,py])}line(p,3,'#6b483a99')}
 if(S.first&&S.tut>1&&THINGS.some(t=>S.hp[t.id]>0))say('Look for the yellow outlines to smash.')}
function hint(){if(!S.hints||S.over)return;
 const want=S.items.filter(o=>o.st!=='done'&&o.st!=='tray'&&active(o.c)),o=want.find(o=>o.st==='floor')||want[0];if(!o)return;
 S.hints--;ringT=o;say(o.st==='floor'?tr('One of the {0} is right here.',tr(CATS[o.c].name).toLowerCase()):tr('Something you need is inside this. Smash it!'));hud()}
