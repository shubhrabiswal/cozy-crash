'use strict';
/* ---------- chapters: which furniture stands where, and what is hidden ----------
   each piece is [name, tall-screen spot, wide-screen spot] or [name, 'what it stands on', x, y] */
const ROOMS=[
 {id:'office',name:'Office',items:'Mugs Ducks Donuts Keys Staplers Cacti Books Apples Teddies Cameras Candies Headsets',
  wall:['#aee5ff','#7fd0f7','#c9efff66'],panel:['#3b8fe0','#2f7fd0','#3486d8','#fffaf0'],rug:['#ff9130','#fff5dc','#ffe9a8'],
  put:FURNITURE.slice(0,19).map(t=>t.on?[t.id,t.on,t.dx,t.dy]:[t.id,t.P,t.L])},
 {id:'study',name:'Study room',items:'Books Pencils Magnifiers Ink_pots Letters Mugs Keys Cameras Hats Candies Yarn Apples',
  wall:['#9fe3a4','#6fcc86','#b9efb766'],panel:['#c26f35','#a85c2a','#b46430','#e8a354'],rug:['#e2453f','#fff5dc','#ffd98a'],
  put:[['window',[.48,.19],[.46,.29]],['frame',[.92,.16],[.88,.28]],['bookcase',[.13,.44],[.115,.63]],['studydesk',[.49,.45],[.46,.63]],['typewriter','studydesk',-100,-172],['lamp','studydesk',140,-172],['gclock',[.8,.43],[.74,.62]],['globe',[.38,.63],[.35,.76]],['armchair',[.14,.66],[.2,.86]],['piano',[.81,.67],[.87,.74]],['trophy','piano',-90,-224],['radio','piano',60,-224],['telescope',[.88,.95],[.63,.78]],['vase',[.08,.95],[.05,.96]],['box',[.5,.97],[.74,.97]]]},
 {id:'bedroom',name:'Bedroom',items:'Teddies Perfumes Bows Dresses Hats Pillows Yarn Headsets Books Candies Cameras Ducks',
  wall:['#c3b2ff','#a48ff5','#d3c6ff66'],panel:['#7f66e6','#6d54d6','#765ddf','#fffaf0'],rug:['#24c2bb','#fff5dc','#bdf3ea'],
  put:[['window',[.25,.18],[.36,.29]],['clock',[.58,.13],[.55,.24]],['bed',[.25,.48],[.37,.66]],['vanity',[.61,.45],[.7,.63]],['wardrobe',[.86,.46],[.105,.64]],['nightstand',[.09,.64],[.585,.72]],['lamp','nightstand',0,-122],['bigbear',[.36,.66],[.17,.87]],['stool',[.57,.61],[.7,.76]],['dollhouse',[.76,.67],[.84,.85]],['mirror',[.93,.72],[.93,.67]],['toychest',[.13,.94],[.09,.98]],['pig',[.5,.97],[.45,.98]],['vase',[.9,.97],[.67,.98]]]},
 {id:'kitchen',name:'Kitchen',items:'Mugs Donuts Teapots Cupcakes Pans Carrots Apples Mushrooms Cheeses Keys Ducks Cacti',
  wall:['#9ff0dc','#6fdcc6','#bdf7e866'],tiles:['#eaf6ff','#cfe9ff'],floor:'tile',rug:['#3f8ef0','#fff5dc','#cfe9ff'],
  put:[['clock',[.1,.13],[.22,.24]],['window',[.43,.19],[.42,.29]],['jars',[.79,.14],[.75,.22]],['fridge',[.115,.46],[.09,.64]],['counter',[.43,.45],[.42,.63]],['microwave','counter',-100,-182],['toaster','counter',50,-182],['blender','counter',145,-182],['stove',[.76,.45],[.7,.63]],['pot','stove',0,-212],['coffee',[.92,.6],[.9,.72]],['cookiejar',[.32,.6],[.28,.76]],['crate',[.12,.67],[.1,.9]],['stool',[.6,.62],[.57,.79]],['plates',[.42,.97],[.42,.98]],['vase',[.9,.95],[.94,.98]]]},
 {id:'garden',name:'Garden',items:'Tulips Snails Mushrooms Butterflies Carrots Apples Cacti Hats Ducks Keys Teapots Letters',
  floor:'grass',rug:['#f2b04a','#ffe9b8','#ffdf98'],
  put:[['greenhouse',[.17,.47],[.14,.65]],['fence',[.46,.41],[.42,.58]],['birdhouse',[.68,.44],[.56,.6]],['mailbox',[.92,.46],[.95,.66]],['lantern',[.35,.52],[.28,.68]],['hive',[.8,.47],[.74,.62]],['fountain',[.55,.63],[.63,.76]],['bench',[.83,.62],[.83,.76]],['bigpot',[.1,.69],[.065,.88]],['can',[.31,.68],[.4,.78]],['crate',[.89,.78],[.35,.98]],['barrow',[.17,.95],[.2,.97]],['pumpkin',[.45,.97],[.5,.98]],['gnome',[.66,.95],[.75,.97]]]}
];
const LIB=Object.fromEntries(FURNITURE.map(t=>[t.id,t]));
function furnish(room){return room.put.map(([id,a,b,c])=>typeof a==='string'?{...LIB[id],on:a,dx:b,dy:c,P:[0,0],L:[0,0]}:{...LIB[id],on:undefined,P:a,L:b})}
let ROOM=ROOMS[0];
function load(room){ROOM=room;THINGS=furnish(room);TH=Object.fromEntries(THINGS.map(t=>[t.id,t]));CATS=room.items.split(' ').map(n=>ITEMS.find(i=>i.name===n.replace('_',' ')));
 ART=CATS.map(k=>k.cols.map(c=>sprite(104,104,()=>k.draw(c),52,52)));URL_=ART.map(a=>a.map(c=>c.toDataURL()))}
const ball=sprite(80,80,()=>{poly([[-30,-8],[-14,-30],[10,-26],[31,-12],[26,14],[8,30],[-20,25],[-33,8]],'#fffaf0');line([[-14,-30],[-4,-6],[-33,8]],3,'#cbb8ab');line([[-4,-6],[12,4],[31,-12]],3,'#cbb8ab');line([[12,4],[8,30]],3,'#cbb8ab')},40,40);
