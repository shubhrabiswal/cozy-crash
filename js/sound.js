'use strict';
/* ---------- sound (made in code, no files) ---------- */
let ac,noise,bus,muted=false;
function audio(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();bus=ac.createDynamicsCompressor();bus.threshold.value=-16;bus.ratio.value=6;bus.connect(ac.destination);
 const ir=ac.createBuffer(2,ac.sampleRate*.8|0,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=R(1,-1)*Math.pow(1-i/d.length,3.5)}const cv=ac.createConvolver(),wet=ac.createGain();cv.buffer=ir;wet.gain.value=.35;bus.connect(cv);cv.connect(wet);wet.connect(ac.destination);
 noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R(1,-1)}catch{muted=true}}ac?.resume?.().catch(()=>{})}
const env=(v,t,at=0)=>{const n=ac.createGain(),s=ac.currentTime+at;n.gain.setValueAtTime(v,s);n.gain.exponentialRampToValueAtTime(.001,s+t);n.connect(bus);return n};
function tone(f,t=.12,v=.15,type='triangle',at=0,f2=f){if(!ac||muted)return;const o=ac.createOscillator(),s=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f2,s+t);o.connect(env(v,t,at));o.start(s);o.stop(s+t)}
function hiss(f,q,t,v,at=0){if(!ac||muted)return;const n=ac.createBufferSource(),b=ac.createBiquadFilter();n.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;n.connect(b);b.connect(env(v,t,at));n.start(ac.currentTime+at,R(.4),t)}
function crash(m,big){const up=1+Math.min(combo,12)*.03; // each quick hit in a row sounds a little higher
 hiss(5000,.5,.03,.9);                                   // the crack as the hammer lands
 tone(big?190:230,big?.45:.18,big?.95:.7,'sine',0,big?32:55); // the thump you feel
 if(big){hiss(260,.6,.5,1);hiss(900,.5,.35,.5,.03)}
 const s={glass:[4200,.8,.4],metal:[1500,4,.3],water:[900,.8,.6],plastic:[1900,1.5,.22],paper:[700,.7,.25],wood:[520,1.4,.22],stone:[1100,1.2,.3],cloth:[340,.6,.3]}[m];hiss(s[0]*up,s[1],s[2]*(big?1.7:.7),big?.9:.6);
 if(m==='glass')for(let i=0;i<(big?14:4);i++)tone(R(6200,2200),R(.2,.06),.07,'sine',R(big?.6:.15,.02));
 if(m==='metal'){[1,1.51,2.27].forEach(k=>tone(310*k*up,big?.8:.4,.12,'square',0,300*k*up))}
 if(m==='wood'||m==='plastic')for(let i=0;i<(big?6:2);i++)hiss(R(1600,600),4,.05,.7,R(big?.3:.08,.01));
 if(big)for(let i=0;i<8;i++)hiss(R(3500,900),3,.05,R(.35,.1),R(1,.25)); // rubble landing
 try{navigator.vibrate?.(big?[30,20,60]:22)}catch{}}
