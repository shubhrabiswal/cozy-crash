'use strict';
/* ---------- picture ---------- */
function room(){bg=document.createElement('canvas');bg.width=Math.ceil(W*sc*dpr);bg.height=Math.ceil(H*sc*dpr);g=bg.getContext('2d');g.scale(sc*dpr,sc*dpr);g.lineJoin=g.lineCap='round';
 const hz=(wide?.5:.36)*H;const sh=(x,y,w,h,a,b,down=1)=>{const l=g.createLinearGradient(x,y,down?x:x+w,down?y+h:y);l.addColorStop(0,a);l.addColorStop(1,b);g.fillStyle=l;g.fillRect(x,y,w,h)};
 const M=ROOM,rows=9,ys=[];for(let i=0;i<=rows;i++)ys.push(hz+(H-hz)*Math.pow(i/rows,1.25));
 if(M.floor==='grass'){ // outdoors: sky, clouds, hills, hedge, lawn
  sh(0,0,W,hz,'#4fbdf5','#c4efff');oval(W*.86,hz*.26,46,46,'#ffe04a',0);for(const[x,y,z]of[[.2,.22,1],[.55,.14,.8],[.78,.4,.7]])for(const[a,b,q]of[[-50,8,30],[-15,-8,42],[28,0,36],[62,12,24]])oval(W*x+a*z,hz*y+b*z,q*z*1.3,q*z,'#fffaf0dd',0);
  oval(W*.25,hz*1.08,W*.45,hz*.4,'#a5e06a',0);oval(W*.8,hz*1.1,W*.5,hz*.48,'#84d05a',0);
  for(let x=-20;x<W+60;x+=62)oval(x,hz-24+R(8),52,46,x/62%2<1?'#3fae55':'#58c268',2.5);
  sh(0,hz,W,H-hz,'#7fd052','#a2e268');for(let i=0;i<150;i++){const x=R(W),y=hz+R(H-hz,14);line([[x-5,y-9],[x,y],[x+5,y-10]],2.5,'#3f9a4399')}for(let i=0;i<34;i++){const x=R(W),y=hz+R(H-hz,20);for(let k=0;k<5;k++)oval(x+5*Math.cos(k*T/5),y+4*Math.sin(k*T/5),3.5,3,i%2?'#fffaf0':'#ff7a4a',0);oval(x,y,3,2.5,'#f2c24c',0)}
 }else{
  sh(0,0,W,hz,M.wall[0],M.wall[1]);g.fillStyle=M.wall[2];for(let x=0;x<W;x+=90)g.fillRect(x,0,45,hz);const ph=hz*(M.tiles?.42:.3);
  if(M.tiles){sh(0,hz-ph,W,ph,...M.tiles);for(let q=0;q<5;q++)for(let x=-(q%2)*30;x<W;x+=60)box(x,hz-ph+q*ph/5,60,ph/5,3,(x*7+q*31)%11<3?'#ffd12ecc':'#fffaf055',1.2)}
  else{sh(0,hz-ph,W,ph,M.panel[0],M.panel[1]);for(let x=14;x<W;x+=130)box(x,hz-ph+20,104,ph-44,4,M.panel[2],2)}
  box(-10,hz-ph-6,W+20,14,0,M.panel?M.panel[3]:'#ff9130',2.5);
  if(M.floor==='tile'){sh(0,hz,W,H-hz,'#fff3d6','#fffaf0');const X=(i,y)=>W/2+(i-9)*(W/8)*((y+H*.35)/(H*1.35))*1.4;for(let q=0;q<rows;q++)for(let c=0;c<18;c++)if((q+c)%2)poly([[X(c,ys[q]),ys[q]],[X(c+1,ys[q]),ys[q]],[X(c+1,ys[q+1]),ys[q+1]],[X(c,ys[q+1]),ys[q+1]]],'#ffc05a',0)}
  else{sh(0,hz,W,H-hz,'#e09a58','#f2b873');
   for(let r=0;r<rows;r++){const y=ys[r],h=ys[r+1]-y;let x=-R(200);while(x<W){const w=R(420,220);g.fillStyle=['#d9b08a55','#a8795a33','#e3bd9644','#b5866333'][Math.random()*4|0];g.fillRect(x,y,w,h);line([[x,y],[x,y+h]],2,'#8a5f4666');for(let k=0;k<2;k++){const gy=y+h*R(.8,.2),gx=x+R(w*.5,20);line([[gx,gy],[gx+R(90,40),gy+R(3,-3)]],1.5,'#8a5f4640')}x+=w}line([[0,y],[W,y]],2,'#8a5f4677')}}
  box(-10,hz-16,W+20,18,0,'#f6ebe2',2.5)}
 const ry=H*(wide?.83:.77),rx=W*.37,rh=H*.13;oval(W/2,ry,rx,rh,M.rug[0],3);oval(W/2,ry,rx*.94,rh*.9,M.rug[1],2);oval(W/2,ry,rx*.8,rh*.72,M.rug[2],2);
 for(let i=0;i<22;i++){const a=i*T/22,x=W/2+Math.cos(a)*rx*.87,y=ry+Math.sin(a)*rh*.81;for(let k=0;k<5;k++)oval(x+7*Math.cos(k*T/5),y+5*Math.sin(k*T/5),5,4,i%2?'#ff9130':'#3f8ef0',0);oval(x,y,4,3,'#ffd12e',0)}
 // soft daylight falling from the window
 const wl=g.createRadialGradient(W/2,hz*.4,40,W/2,hz*.7,Math.max(W,H)*.75);wl.addColorStop(0,'#fff6e077');wl.addColorStop(.5,'#fff3dc22');wl.addColorStop(1,'#7a504014');g.fillStyle=wl;g.fillRect(0,0,W,H);rub=document.createElement('canvas');rub.width=bg.width;rub.height=bg.height;rc=rub.getContext('2d');rc.scale(sc*dpr,sc*dpr)}
let dpr=1;
function size(){const r=$('stage').getBoundingClientRect(),a=r.width/r.height;if(!r.width||!r.height||menu)return;dpr=Math.min(2,devicePixelRatio||1);$('c').width=r.width*dpr;$('c').height=r.height*dpr;
 W=Math.sqrt(1.25e6*a);H=W/a;if(H<740){H=740;W=H*a}if(W<800){W=800;H=W/a}wide=a>1;sc=r.width/W;room()}
const shadow=(x,y,a)=>{ctx.fillStyle='#5a34222b';ctx.beginPath();ctx.ellipse(x,y,a,a*.28,0,0,T);ctx.fill()};
const stamp=(c,x,y,rot=0,s=1)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.drawImage(c,-c.width/4,-c.height/4,c.width/2,c.height/2);ctx.restore()};
function frame(now){const real=Math.min(.04,(now-last)/1000||0);last=now;requestAnimationFrame(frame);
 let dt=real;if(freeze>0){freeze-=real;dt=0}else if(slow>0){slow-=real;dt*=.35}
 if(!S||!bg||menu)return;if(S.on&&!S.over)S.time+=real;
 if(comboT>0&&(comboT-=real)<=0)combo=0;
 if(hold&&!S.over&&(hold.t-=real)<=0){hold.t=.17;const t=thingAt(hold.x,hold.y);if(t)hit(t,hold.x+R(24,-24),hold.y+R(24,-24))}
 for(const t of THINGS)if(t.on&&S.hp[t.id]>0&&S.hp[t.on]<=0){t.vy=(t.vy||0)+2600*dt;t.off=(t.off||0)+t.vy*dt;t.lean=(t.lean||0)+dt*1.5;if(t.off>-t.dy-10){t.vy=0;const[a,b]=pos(t);hit(t,a,b-t.h/2,'fall')}}
 if(S.ramp>0){S.ramp-=dt;S.rage=Math.max(0,S.ramp/7*100);if(S.ramp<=0)S.ramp=S.rage=0}
 $('fill').style.width=S.rage+'%';const rl=tr(S.ramp>0?'Rampage!':'Rage');if($('rt').textContent!==rl)$('rt').textContent=rl;
 ctx.setTransform(dpr*sc,0,0,dpr*sc,0,0);shake*=Math.pow(.002,dt);if(shake>.4)ctx.translate(R(shake,-shake),R(shake,-shake));
 if(zoom){zoom.z*=Math.pow(.0006,real);ctx.translate(zoom.x,zoom.y);ctx.scale(1+zoom.z,1+zoom.z);ctx.translate(-zoom.x,-zoom.y);if(zoom.z<.001)zoom=null}
 ctx.drawImage(bg,0,0,W,H);ctx.drawImage(rub,0,0,W,H);
 for(const t of [...THINGS].sort((a,b)=>pos(a)[1]-pos(b)[1])){if(S.hp[t.id]<=0)continue;const[x,y]=pos(t);t.jolt=Math.max(0,(t.jolt||0)-dt*4);if(!calm&&S.first&&S.tut>1&&!t.jolt&&Math.random()<dt/14)t.jolt=.45;if(!t.wall&&!t.on)shadow(x,y-2,t.w*.55);
  ctx.save();ctx.translate(x,y);ctx.rotate((t.lean||0)+Math.sin(now/20)*.1*t.jolt);ctx.scale(1+.1*t.jolt,1-.14*t.jolt);const a=artOf(t);if(S.first)ctx.drawImage(haloOf(t),-t.w/2-10,-t.h-10,t.w+20,t.h+20);ctx.drawImage(a,-t.w/2-10,-t.h-10,t.w+20,t.h+20);if(t.flash>0){ctx.globalAlpha=t.flash*.75;ctx.drawImage(haloOf(t,'w'),-t.w/2-10,-t.h-10,t.w+20,t.h+20);t.flash-=real*9}ctx.restore();
  if(S.first&&S.hp[t.id]<t.hp)for(let i=0;i<t.hp;i++){ctx.beginPath();ctx.arc(x+(i-(t.hp-1)/2)*30,y-t.h*.5,11,0,T);ctx.fillStyle=i<S.hp[t.id]?'#f18a46':'#fdf6e8';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke()}}
 for(const o of S.items.filter(o=>o.st==='floor').sort((a,b)=>a.f-b.f)){let[x,y]=xy(o),r=o.rot;if(o.a<1){o.a=Math.min(1,o.a+dt*1.9);const k=o.a;x=o.from[0]*W*(1-k)+x*k;y=o.from[1]*H*(1-k)+y*k-Math.sin(k*Math.PI)*170;r+=(1-k)*7}else{shadow(x,y+38,36);if(o.hop>0){o.hop=Math.max(0,o.hop-dt*2.6);y-=Math.sin(o.hop*Math.PI)*46;r+=Math.sin(o.hop*Math.PI)*.35}}stamp(ART[o.c][o.v],x,y,r)}
 for(const j of S.junk){const[x,y]=xy(j);shadow(x,y+28,30);stamp(ball,x,y,j.rot,.95)}
 if(parts.length>520)parts.splice(0,parts.length-520);
 const bit=(c,p,s=1)=>{c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.scale(s,s);c.lineJoin='round';const G=g;g=c;
  if(p.art){c.translate(-p.mx,-p.my);c.beginPath();p.p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.save();c.clip();c.drawImage(p.art,-10,-10,p.art.width/2,p.art.height/2);c.restore()}
  else if(p.ball)c.drawImage(ball,-50,-50,100,100);
  else if(p.k==='sheet'){box(-19,-25,38,50,2,'#fffaf0',3);line([[-10,-10],[10,-10]],3,'#f18949');line([[-10,2],[10,2]],3,'#f18949')}
  else if(p.k==='coin'){oval(0,0,12,12*Math.max(.3,Math.abs(Math.cos(p.rot*2))),'#f2c24c',3)}
  else if(p.k==='gum')oval(0,0,p.r,p.r,p.c,3);
  else if(p.k==='drop'||p.k==='drop2')oval(0,0,p.r,p.r*1.2,p.c,2);
  else if(p.k==='spark'){c.rotate(-p.rot+Math.atan2(p.vy,p.vx));line([[-20,0],[8,0]],6,'#f0a536');line([[-10,0],[8,0]],3,'#fffaf0')}
  else if(p.k==='petal')oval(0,0,11,6,p.c,2);
  else if(p.k==='feather'){oval(0,0,15,6,'#fffaf0',2);line([[-14,0],[18,0]],2,'#f18a43')}
  else if(p.k==='leaf'){oval(0,0,13,7,p.r>7?'#7cd343':'#98d54c',2);line([[-10,0],[12,0]],2)}
  else if(p.k==='book'){box(-20,-14,40,28,3,p.c,3);box(-16,8,34,7,2,'#fffaf0',2)}
  else if(p.k==='note'){line([[7,12],[7,-18],[18,-12]],5);oval(0,13,9,7,INK,0)}
  else if(p.k==='cloth')shape('M-20-10L-8-18L8-18L20-10L14 0L10-3L10 18L-10 18L-10-3L-14 0Z',p.c,2.5);
  else if(p.k==='fruit'){oval(0,0,13,12,p.c,3);line([[0,-11],[3,-18]],3)}
  else if(p.k==='toast')box(-15,-15,30,30,8,'#eda743',3);
  else if(p.k==='cookie'){oval(0,0,14,14,'#f2a64d',3);[[-5,-4],[5,-2],[-1,6]].forEach(([x,y])=>oval(x,y,2.6,2.6,INK,0))}
  else if(p.k==='bee'){oval(-3,-8,7,5,'#e2eef2',2);oval(0,0,10,7,'#f2c24c',2);line([[0,-6],[0,6]],3)}
  else if(p.k==='bean')box(-9,-6,18,12,6,'#fdf6e8',2);
  else if(p.k==='spring')oval(0,0,p.r+3,p.r+3,null,4);
  else poly([[-p.r,p.r],[p.r,p.r*.5],[0,-p.r]],p.c,2);
  g=G;c.restore()};
 for(const d of dust){d.t+=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=1-2*dt;d.vy*=1-2*dt;const k=d.t/d.l;if(k<1){ctx.globalAlpha=(1-k)*.6;ctx.fillStyle='#fdf6e8';ctx.beginPath();ctx.arc(d.x,d.y,d.r*(.5+k),0,T);ctx.fill()}}ctx.globalAlpha=1;dust=dust.filter(d=>d.t<d.l);
 parts=parts.filter(p=>{if((p.life-=dt)>0)return true;if(p.keep){rc.globalAlpha=.85;bit(rc,p,p.art?.6:.8);rc.globalAlpha=1}return false});
 for(const p of parts){p.vy+=(p.slowfall&&p.vy>0?260:2100)*dt;if(p.slowfall){p.vx*=1-1.6*dt;p.x+=Math.sin(now/180+p.g)*60*dt}p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;if(p.x<10||p.x>W-10){p.vx*=-.6;p.x=clamp(p.x,10,W-10)}if(p.y>p.g&&p.vy>0){p.y=p.g;p.vy*=-(p.b||.35);p.vx*=.6;p.vr*=.5}
  ctx.globalAlpha=p.keep?1:Math.min(1,p.life*3);bit(ctx,p,p.art&&p.keep?.6+.4*Math.min(1,p.life*2):p.keep?.8+.2*Math.min(1,p.life*2):1)}ctx.globalAlpha=1;
 for(const f of fxs){f.t+=real*(f.k==='star'?8:f.k==='ring'?3.2:1.5);const k=f.t;if(k>=1)continue;const G=g;g=ctx;ctx.save();ctx.translate(f.x,f.y);
  if(f.k==='star'){ctx.rotate(f.a);const m=f.r*(.6+k*.5);for(const[z,c]of[[1,'#f2c24c'],[.6,'#fffaf0']])poly([...Array(18)].map((_,i)=>{const a=i*T/18,d=m*z*(i%2?.42:1);return[Math.cos(a)*d,Math.sin(a)*d]}),c,z===1?5:0)}
  else if(f.k==='ring'){ctx.globalAlpha=1-k;ctx.beginPath();ctx.arc(0,0,f.r*Math.sqrt(k),0,T);ctx.lineWidth=26*(1-k);ctx.strokeStyle='#fffaf0';ctx.stroke()}
  else{ctx.globalAlpha=Math.min(1,(1-k)*3);ctx.rotate(f.a);const z=calm?1:k<.12?.5+k*7:1.34-Math.min(.34,(k-.12)*2);ctx.scale(z,z);ctx.font='400 66px "Lilita One",Nunito,"Baloo Bhaina 2",sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=16;ctx.strokeStyle=INK;ctx.strokeText(f.s,0,-k*40);ctx.fillStyle='#f2c24c';ctx.fillText(f.s,0,-k*40)}
  ctx.restore();g=G}fxs=fxs.filter(f=>f.t<1);
 if(combo>2){ctx.save();ctx.translate(W-24,H-30);const z=1+Math.max(0,comboT-1.1)*2;ctx.scale(z,z);ctx.font='400 58px "Lilita One",Nunito,"Baloo Bhaina 2",sans-serif';ctx.textAlign='right';ctx.lineJoin='round';ctx.lineWidth=14;ctx.strokeStyle=INK;ctx.strokeText(tr('{0} hits',combo),0,0);ctx.fillStyle='#fffaf0';ctx.fillText(tr('{0} hits',combo),0,0);ctx.restore()}
 if(ringT){let x,y,r=66;if(ringT.st==='floor')[x,y]=xy(ringT);else{const t=TH[ringT.home];[x,y]=pos(t);y-=t.h/2;r=Math.max(t.w,t.h)*.6}r+=Math.sin(now/130)*8;ctx.lineWidth=16;ctx.strokeStyle=INK;ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.stroke();ctx.lineWidth=9;ctx.strokeStyle='#f2c24c';ctx.stroke()}
 const aim=target();if(aim){let[x,y]=aim.w?pos(aim):xy(aim),rad=66;if(aim.w){rad=Math.max(aim.w,aim.h)*.62;y-=aim.h/2}
  ctx.fillStyle='#4a322899';ctx.beginPath();ctx.rect(-40,-40,W+80,H+80);ctx.arc(x,y,rad,0,T,true);ctx.fill();
  const up=y-rad<150,d=up?-1:1,ty=y-d*(rad+8+(calm?0:Math.abs(Math.sin(now/220))*22)),G=g;g=ctx;g.lineJoin='round';poly([[x,ty],[x-38,ty-d*40],[x-16,ty-d*40],[x-16,ty-d*84],[x+16,ty-d*84],[x+16,ty-d*40],[x+38,ty-d*40]],'#ffd034',6);g=G}
 fly=fly.filter(f=>(f.t+=dt*3.2)<1);for(const f of fly){const k=f.t*f.t;stamp(ART[f.o.c][f.o.v],f.x+(f.X-f.x)*k,f.y+(f.Y-f.y)*k,f.o.rot*(1-k),1-.4*k+Math.sin(f.t*3)*.25)}
 if(hammer&&(hammer.t+=real*4)<1){const k=hammer.t,a=k<.3?0:(k-.3)*1.3;ctx.save();ctx.translate(hammer.x,hammer.y);ctx.scale(hammer.s*1.45,1.45);ctx.globalAlpha=Math.min(1,(1-k)*3);ctx.translate(76,66);ctx.rotate(-.95+a);const G=g;g=ctx;box(-9,-90,18,150,8,'#e8a354');box(-52,-126,104,52,10,'#f18a46');box(-62,-128,18,56,5,'#ece8e2');box(44,-128,18,56,5,'#ece8e2');g=G;ctx.restore()}
 if(S.ramp>0){const v=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.65);v.addColorStop(0,'#ff000000');v.addColorStop(1,'#ff3a204d');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}}
