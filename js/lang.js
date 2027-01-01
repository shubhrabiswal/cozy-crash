'use strict';
/* ---------- languages ---------- */
// English is written in the page and the code. Odia is looked up here by the English words.
const OR={
 // buttons and labels
 'Chapters':'ଅଧ୍ୟାୟ','About':'ବିଷୟରେ','Restart':'ପୁଣି ଆରମ୍ଭ','Rage':'ରାଗ','Rampage!':'ମହାକ୍ରୋଧ!','Hint':'ସଙ୍କେତ','Play':'ଖେଳନ୍ତୁ','Carry on':'ଜାରି ରଖନ୍ତୁ','Cleared in {0}':'ସମାପ୍ତ: {0}',
 'Next chapter':'ପରବର୍ତ୍ତୀ ଅଧ୍ୟାୟ','Play again':'ପୁଣି ଖେଳନ୍ତୁ','Room cleared!':'ସବୁ ସଫା ହୋଇଗଲା!',
 'You found all {0} objects in {1} and smashed all {2} things. Best run: {3} hits in a row.':'ଆପଣ {1} ସମୟରେ ସମସ୍ତ {0}ଟି ଜିନିଷ ପାଇଲେ ଏବଂ ସମସ୍ତ {2}ଟି ବସ୍ତୁ ଭାଙ୍ଗିଲେ। ସର୍ବାଧିକ ଲଗାତାର ପ୍ରହାର: {3}',
 'Sound':'ଶବ୍ଦ','Tray for spare objects':'ଅତିରିକ୍ତ ଜିନିଷର ଟ୍ରେ','A messy room. Tap furniture to smash it and tap objects to collect them.':'ଅସଜଡ଼ା ଘର। ଆସବାବପତ୍ର ଭାଙ୍ଗିବାକୁ ଏବଂ ଜିନିଷ ସଂଗ୍ରହ କରିବାକୁ ଟାପ୍ କରନ୍ତୁ।',
 // messages during play
 'Hold down to keep smashing!':'ଲଗାତାର ଭାଙ୍ଗିବାକୁ ଦବାଇ ରଖନ୍ତୁ!','Tap here to smash it!':'ଭାଙ୍ଗିବାକୁ ଏଠାରେ ଟାପ୍ କରନ୍ତୁ!','Now tap the object your bins need.':'ଏବେ ଡବାକୁ ଦରକାର ଥିବା ଜିନିଷଟିକୁ ଟାପ୍ କରନ୍ତୁ।',
 'Yellow outline means you can smash it. Hold down to keep hitting!':'ହଳଦିଆ ଧାର ଥିବା ଜିନିଷକୁ ଭାଙ୍ଗିହେବ। ଲଗାତାର ମାରିବାକୁ ଦବାଇ ରଖନ୍ତୁ!',
 'The tray is full. Collect what the bins need.':'ଟ୍ରେ ଭର୍ତ୍ତି ହୋଇଗଲା। ଡବାକୁ ଯାହା ଦରକାର, ତାହା ଆଣନ୍ତୁ।','The tray is nearly full.':'ଟ୍ରେ ପ୍ରାୟ ଭର୍ତ୍ତି ହୋଇଗଲାଣି।',
 'Rampage! Every swing destroys.':'ମହାକ୍ରୋଧ! ପ୍ରତି ପ୍ରହାରରେ ସବୁ ଚୂରମାର।','One of the {0} is right here.':'ଏଠାରେ ଅଛି: {0}','Something you need is inside this. Smash it!':'ଦରକାରୀ ଜିନିଷ ଏହା ଭିତରେ ଅଛି। ଭାଙ୍ଗନ୍ତୁ!',
 '{0} hits':'{0} ପ୍ରହାର','CRASH!':'ଝଣାତ୍!','CLANG!':'ଟଂ!','SPLASH!':'ଛପାକ୍!','CRUNCH!':'କଡ଼ମଡ଼!','RIP!':'ଚିରିଗଲା!','CRACK!':'କଡ଼ାକ୍!','SMASH!':'ଧଡ଼ାମ୍!','WHUMP!':'ଧପ୍!',
 // chapters and objects
 'Office':'କାର୍ଯ୍ୟାଳୟ','Study room':'ପଢ଼ା ଘର','Bedroom':'ଶୋଇବା ଘର','Kitchen':'ରୋଷେଇ ଘର','Garden':'ବଗିଚା',
 'Mugs':'ମଗ୍','Ducks':'ବତକ','Donuts':'ଡୋନଟ୍','Keys':'ଚାବି','Staplers':'ଷ୍ଟାପଲର୍','Cacti':'କ୍ୟାକ୍ଟସ୍','Books':'ବହି','Apples':'ସେଓ','Teddies':'ଟେଡି','Cameras':'କ୍ୟାମେରା','Candies':'କ୍ୟାଣ୍ଡି','Headsets':'ହେଡଫୋନ୍','Pencils':'ପେନ୍ସିଲ୍','Magnifiers':'ଆତସ କାଚ','Ink pots':'କାଳି ଦୁଆତ','Letters':'ଚିଠି',
 'Perfumes':'ଅତର','Bows':'ରିବନ୍','Dresses':'ଫ୍ରକ୍','Hats':'ଟୋପି','Pillows':'ତକିଆ','Yarn':'ଉଲ୍','Teapots':'ଚା କେଟଲି','Cupcakes':'କପକେକ୍','Pans':'ପ୍ୟାନ୍','Carrots':'ଗାଜର','Cheeses':'ଚିଜ୍','Tulips':'ଟ୍ୟୁଲିପ୍','Snails':'ଗେଣ୍ଡା','Mushrooms':'ଛତୁ','Butterflies':'ପ୍ରଜାପତି',
 // chapter screen and About screen
 'Explore cozy, colorful rooms packed with things to find and things to smash. Hunt for objects, wreck the furniture, or do both, and sort your finds into the bins!':'ରଙ୍ଗିନ ଘରଗୁଡ଼ିକରେ ଜିନିଷ ଖୋଜନ୍ତୁ, ଆସବାବପତ୍ର ଭାଙ୍ଗନ୍ତୁ, କିମ୍ବା ଦୁଇଟିଯାକ କରନ୍ତୁ। ପାଇଥିବା ଜିନିଷକୁ ଠିକ୍ ଡବାରେ ସଜାଡ଼ି ରଖନ୍ତୁ!',
 'About the game':'ଖେଳ ବିଷୟରେ','About the author':'ନିର୍ମାତାଙ୍କ ବିଷୟରେ',
 'Cozy Crash is half rage room, half hidden object game. Pick a room, then play it your way: smash things, find things, or both.':'Cozy Crash ଅଧା ଭାଙ୍ଗି ରାଗ ଶାନ୍ତ କରିବାର ଖେଳ, ଅଧା ଲୁଚିଥିବା ଜିନିଷ ଖୋଜିବାର ଖେଳ। ଗୋଟିଏ ଅଧ୍ୟାୟ ବାଛନ୍ତୁ ଏବଂ ନିଜ ଇଚ୍ଛାରେ ଖେଳନ୍ତୁ: ଭାଙ୍ଗନ୍ତୁ, ଖୋଜନ୍ତୁ, କିମ୍ବା ଦୁଇଟିଯାକ କରନ୍ତୁ।',
 'Smash':'ଭାଙ୍ଗନ୍ତୁ','Tap furniture to hit it, or hold down to keep hitting. Some objects are hidden inside.':'ଆସବାବପତ୍ରକୁ ମାରିବାକୁ ଟାପ୍ କରନ୍ତୁ, କିମ୍ବା ଲଗାତାର ମାରିବାକୁ ଦବାଇ ରଖନ୍ତୁ। କିଛି ଜିନିଷ ଭିତରେ ଲୁଚି ରହିଛି।',
 'Find':'ଖୋଜନ୍ତୁ','Tap the objects lying around the room. Each one flies to the bin that needs it.':'ଘରେ ପଡ଼ିଥିବା ଜିନିଷକୁ ଟାପ୍ କରନ୍ତୁ। ଯେଉଁ ଡବାକୁ ଦରକାର, ଜିନିଷଟି ସେଠାକୁ ଉଡ଼ିଯିବ।',
 'Save spares':'ଅତିରିକ୍ତ ଜିନିଷ ରଖନ୍ତୁ','Objects without a bin wait in the tray until their bin turns up.':'ଯେଉଁ ଜିନିଷର ଡବା ନାହିଁ, ତାହା ନିଜ ଡବା ଆସିବା ପର୍ଯ୍ୟନ୍ତ ଟ୍ରେରେ ରହିବ।',
 'Every hit fills the rage bar. Fill it up, and for a few seconds each swing destroys whatever it hits.':'ପ୍ରତି ପ୍ରହାରରେ ରାଗ ବାର୍ ବଢ଼େ। ତାହା ଭର୍ତ୍ତି ହେଲେ, କିଛି ସେକେଣ୍ଡ ପାଇଁ ଗୋଟିଏ ପ୍ରହାରରେ ଯେକୌଣସି ଆସବାବ ଭାଙ୍ଗିଯିବ।',
 "Hi, I'm <b>Shubhra Biswal</b>, a senior full-stack developer and the maker of Cozy Crash.":'ନମସ୍କାର, ମୁଁ <b>Shubhra Biswal</b>, ଜଣେ ସିନିୟର ଫୁଲ୍-ଷ୍ଟାକ୍ ଡେଭେଲପର୍ ଏବଂ Cozy Crash ର ନିର୍ମାତା।',
 "I made Cozy Crash as a hobby. It's my little game about smashing rooms and finding hidden things. I hope you enjoy it!":'ମୁଁ ସଉକରେ Cozy Crash ତିଆରି କରିଛି। ଏହା ଘରର ଜିନିଷ ଭାଙ୍ଗିବା ଏବଂ ଲୁଚିଥିବା ଜିନିଷ ଖୋଜିବାର ମୋର ଛୋଟ ଖେଳଟିଏ। ଆଶା କରୁଛି, ଆପଣଙ୍କୁ ଭଲ ଲାଗିବ!',
 'Say hi:':'ଯୋଗାଯୋଗ କରନ୍ତୁ:'};
let lang='en';try{if(localStorage.getItem('smash-lang')==='or')lang='or'}catch{}
// the Odia full stop gets a little space, or it reads as part of the last letter
const tr=(s,...v)=>(lang==='or'&&OR[s]?.replace(/।/g,'\u00a0।')||s).replace(/\{(\d)\}/g,(_,i)=>v[i]);
// fills in every marked piece of the page; the English words stay remembered on the element
function speak(){document.documentElement.lang=lang;
 document.querySelectorAll('[data-t]').forEach(e=>{e.en??=e.innerHTML;e.innerHTML=tr(e.en)});
 document.querySelectorAll('[aria-label]').forEach(e=>{e.enLabel??=e.getAttribute('aria-label');e.setAttribute('aria-label',tr(e.enLabel))});
 document.querySelectorAll('.lang').forEach(e=>{e.textContent=lang==='or'?'English':'ଓଡ଼ିଆ';e.lang=lang==='or'?'en':'or'})}
