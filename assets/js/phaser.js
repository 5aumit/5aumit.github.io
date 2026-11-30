// wave background, cursor effects, and the small page controls (menu, pause, colours, scroll to top)
(function(){
const m=document.body,c=document.getElementById('c'),x=c.getContext('2d');
const fold=document.querySelector('.fold'),bg=document.getElementById('bg'),g=bg.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let w,h,bw=0,bh=0,t=0,col,cols=0,px=-999,py=-999;
// the wave carries on from where the last page left it
try{t=parseFloat(sessionStorage.getItem('wave-t'))||0}catch(e){}
addEventListener('pagehide',()=>{try{sessionStorage.setItem('wave-t',t)}catch(e){}});

// The wave is one field of lines. A line index L says where a line is:
// 0 to 6 are the bright lines at the bottom (canvas #c), negative numbers go up behind the headline (canvas #bg).
//
// Cursor effects:
//  - bend: the wave grows right under the cursor, at once. BEND_LOW is the share the bottom lines get.
//  - soft rise: a small lift that glides after the cursor.
// The soft rise gets stronger over RAMP pixels above the bottom wave, up to 1 + BOOST times.
const RAMP=220,BOOST=.8,BEND_LOW=.45;
const rise={on:0,s:0,x:0,l:0,p:0,tx:0,tl:0,tp:0,X:null};

// wave height varies slowly across width, depth and time; two uneven rhythms keep it from repeating visibly
function amp(i,L){return 16*(1+.35*Math.sin(i*.0063-t*.41+L*.35)*Math.sin(i*.0027+t*.29+L*.2)+.15*Math.sin(i*.019+t*.53+L*.5))}
// impulses: now and then a short burst of 2 or 3 sharp hits lands at a random place, like transients in audio.
// Each hit is a low, rounded wobble that rises and dies quickly. IMPULSE sets the height (the visible peak is about 0.7 of it),
// IMPULSE_MS how long a hit lives, BURST_GAP_MS the shortest wait between bursts (up to twice that).
// full height on the bright lines and below, then it dies away quickly toward the back (negative L).
const IMPULSE=16,IMPULSE_FADE=2,IMPULSE_MS=1200,BURST_GAP_MS=1600;
let hits=[],nextBurst=0,jolt=new Float32Array(0);
function stepImpulses(now){
if(now>=nextBurst){const x0=Math.random()*w,count=2+Math.floor(Math.random()*2),up=Math.random()<.5?1:-1;
for(let k=0;k<count;k++)hits.push({x:x0+(Math.random()-.5)*260,born:now+k*220,up:k%2?-up:up});
nextBurst=now+BURST_GAP_MS*(1+Math.random())}
hits=hits.filter(p=>now-p.born<IMPULSE_MS);jolt=new Float32Array(cols);
for(const p of hits){const age=(now-p.born)/1000;if(age<0)continue;const kick=Math.min(1,age/.1)*Math.exp(-age/.28);
for(let n=0;n<cols;n++){const d=6+n*11-p.x;jolt[n]+=p.up*IMPULSE*kick*Math.exp(-d*d/13000)*Math.cos(d*.034)}}}
function impulse(i,L){const v=Math.max(-13,Math.min(13,jolt[(i-6)/11]||0));return v*(L>=1?1:Math.exp((L-1)/IMPULSE_FADE))}
function waveY(i,L,near){return Math.sin(i*.0085+t*.8+L*.45)*(26*amp(i,L)/16+near*30)+Math.sin(i*.022-t*.5+L)*7+impulse(i,L)}
function bend(i,y){return Math.exp(-((i-px)**2+(y-py)**2)/12000)}

function stepRise(){cols=Math.ceil(w/11);
rise.s+=(rise.on-rise.s)*.08;rise.x+=(rise.tx-rise.x)*.25;rise.l+=(rise.tl-rise.l)*.25;rise.p+=(rise.tp-rise.p)*.25;
rise.X=new Float32Array(cols);for(let n=0;n<cols;n++)rise.X[n]=Math.exp(-((6+n*11-rise.x)**2)/16000)}
// vertical offset of the soft rise for every character column of line L
function lift(L){const out=new Float32Array(cols),gain=1+BOOST*rise.p,cap=2.2*gain;
const bump=-1.8*gain*rise.s*Math.exp(-((L-rise.l)**2)/6);
if(rise.X&&bump<-.05)for(let n=0;n<cols;n++)out[n]=cap*Math.tanh(bump*rise.X[n]/cap);
return out}

// screen height of the top bottom-wave line, and the gap between upper lines (grows from 17 to 46)
function waveTop(){return c.offsetTop+62*h/230}
// on inner pages the bottom wave is short, so the upper lines open up faster to stay sparse behind the text
const inner=m.classList.contains('inner');
// inner pages have fewer bright lines, further apart, so the short wave does not look squashed
function lineCount(){return inner?4:7}
function spacing(){return inner?30:17}
function gap(k){return inner?Math.min(36,30*h/230*Math.pow(1.2,k-1)):Math.min(46,17*Math.pow(1.16,k-1))*h/230}

function readColors(){const cs=getComputedStyle(m);col=(cs.getPropertyValue('--waves').trim()||cs.getPropertyValue('--accent').trim()).split(',')}

// the upper lines dim a little around header text so it reads easily. QUIET is how much (0 none, 1 gone),
// FEATHER the distance over which they return to full strength.
const QUIET=.55,FEATHER=34;
let textBoxes=[];
function measureText(){textBoxes=[];if(!inner)return;const f=fold.getBoundingClientRect(),range=document.createRange();
fold.querySelectorAll('nav a,.phead :is(.back-link,.detail-meta,h1,.lede,.actions a)').forEach(el=>{range.selectNodeContents(el);const top=el.closest('nav')?0:f.top;
for(const r of range.getClientRects())textBoxes.push([r.left-f.left,r.top-top,r.right-f.left,r.bottom-top])})}
function quiet(i,y){let near=0;for(const[l,t0,r,b]of textBoxes){const d=Math.hypot(Math.max(l-i,0,i-r),Math.max(t0-y,0,y-b));if(d<FEATHER)near=Math.max(near,1-d/FEATHER)}
return 1-QUIET*near}

// bottom lines
function draw(){if(!col)readColors();x.clearRect(0,0,w,h);x.font='13px ui-monospace,monospace';x.textAlign='center';
const k0=h/230;
for(let L=0;L<lineCount();L++){x.fillStyle=col[L%col.length];const a0=col.length>1?1-L*.04:.85-L*.1,r=lift(L);
for(let i=6;i<w;i+=11){const o=r[(i-6)/11]||0,near=bend(i,c.offsetTop+(62+L*spacing())*k0)*BEND_LOW;x.globalAlpha=Math.min(1,a0+Math.abs(o)*.03);
x.fillText(L<2?'~':L<(inner?3:5)?'-':'·',i,(62+L*spacing()+waveY(i,L,near))*k0+o)}}x.globalAlpha=1}

// upper lines: the same wave, spreading out and fading as it goes up
function drawBg(){if(!bw)return;if(!col)readColors();g.clearRect(0,0,bw,bh);g.font='13px ui-monospace,monospace';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=col[0];
const k0=h/230;let y0=waveTop();
for(let k=1;;k++){y0-=gap(k);if(y0<24)break;
const a0=Math.max(.2,inner?.65*Math.exp(-k/3):.92*Math.exp(-k/4.5)),r=lift(-k),ch=k<(inner?1:3)?'~':k<(inner?3:6)?'-':'·',share=Math.max(BEND_LOW,Math.min(1,k/6));
for(let i=6;i<bw;i+=11){const near=bend(i,y0)*share,o=r[(i-6)/11]||0,y=y0+waveY(i,-k,near)*k0+o;g.globalAlpha=Math.min(1,a0+Math.abs(o)*.03)*quiet(i,y-4);
g.fillText(near>.4?'~':ch,i,y)}}}

// which line index is at screen height y, and how strong the soft rise is there
function lineAt(y){const top=waveTop();if(y>=top)return Math.min(lineCount()-1,(y-top)/(spacing()*h/230));
let y0=top,k=0;while(y0>y&&k<30){k++;y0-=gap(k)}return-k}
function strengthAt(y){return Math.max(0,Math.min(1,(y-waveTop())/(RAMP*h/230)+1))}

function size(){w=c.clientWidth;h=c.clientHeight;const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);draw()}
function sizeBg(){bw=fold.clientWidth;bh=fold.clientHeight;const d=Math.min(devicePixelRatio||1,1.5);bg.width=bw*d;bg.height=bh*d;g.setTransform(d,0,0,d,0,0);measureText();drawBg()}

fold.addEventListener('pointermove',e=>{const r=fold.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;
if(paused)px=py=-999;
if(still||paused){draw();drawBg();return}
rise.tx=px;rise.tl=lineAt(py);rise.tp=strengthAt(py);if(!rise.on){rise.x=rise.tx;rise.l=rise.tl;rise.p=rise.tp;rise.on=1}});
fold.addEventListener('pointerleave',()=>{px=py=-999;rise.on=0});

// colour palettes. the choice is remembered in this browser (the layout applies it before the page draws)
const swatches=document.querySelectorAll('[data-k]');
function showPalette(){swatches.forEach(o=>o.setAttribute('aria-pressed',o.dataset.k===m.dataset.p))}
swatches.forEach(b=>b.onclick=()=>{m.dataset.p=b.dataset.k;col=null;showPalette();try{localStorage.setItem('palette',b.dataset.k)}catch(e){}draw();drawBg()});
showPalette();

addEventListener('resize',size);size();
// a font that loads late changes the page height, so the wave is measured again
function remeasure(){size();sizeBg()}
document.fonts.addEventListener('loadingdone',remeasure);
addEventListener('resize',sizeBg);addEventListener('load',sizeBg);sizeBg();

// the bar gets a background once the page has moved under it
const topBar=document.querySelector('.fold>nav');
function shadeBar(){topBar.classList.toggle('scrolled',scrollY>8)}
addEventListener('scroll',shadeBar,{passive:true});shadeBar();

// menu button on small screens
const navToggle=document.getElementById('nav-toggle'),navLinks=document.getElementById('nav-links');
function setNav(open){navToggle.setAttribute('aria-expanded',open);navLinks.classList.toggle('open',open)}
navToggle.onclick=()=>setNav(!navLinks.classList.contains('open'));
navLinks.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('click',e=>{if(!e.target.closest('nav'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navLinks.classList.contains('open')){setNav(false);navToggle.focus()}});

// pause button: freezes the wave, including its reaction to the cursor. the choice is remembered in this browser.
const pauseBtn=document.getElementById('pause-btn');
let paused=false;try{paused=localStorage.getItem('wave-paused')==='1'}catch(e){}
function showPause(){pauseBtn.textContent=paused?'play animation':'pause animation';pauseBtn.setAttribute('aria-pressed',paused)}
pauseBtn.onclick=()=>{paused=!paused;px=py=-999;rise.on=0;showPause();try{localStorage.setItem('wave-paused',paused?'1':'0')}catch(e){}};
pauseBtn.hidden=still;showPause();

// 60 frames per second at most
const step=1000/60;let next=0,last=0;
function loop(now){requestAnimationFrame(loop);if(now<next-1)return;next=Math.max(next+step,now);
if(paused){last=0;return}
t+=last?Math.min(.05,(now-last)/1000)*.75:0;last=now;stepRise();stepImpulses(now);draw();if(scrollY<bh+80)drawBg()}
if(!still)requestAnimationFrame(loop);

// colour menu and scroll to top
const menu=document.getElementById('menu'),colorsBtn=document.getElementById('colors-btn'),topBtn=document.getElementById('top-btn');
function setMenu(open){menu.hidden=!open;colorsBtn.setAttribute('aria-expanded',open)}
function paintSwatch(){document.getElementById('swatch').style.background=menu.querySelector('[aria-pressed=true] i').style.background}
colorsBtn.onclick=()=>setMenu(menu.hidden);
menu.addEventListener('click',e=>{if(e.target.closest('[data-k]')){paintSwatch();setMenu(false);colorsBtn.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.colors'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);colorsBtn.focus()}});
paintSwatch();
function showTop(){topBtn.hidden=scrollY<360}
addEventListener('scroll',showTop,{passive:true});showTop();
topBtn.onclick=()=>scrollTo({top:0,behavior:still?'auto':'smooth'});
addEventListener('pageshow',e=>{if(e.persisted){setNav(false);setMenu(false)}});

// page transition: fade out, then follow the link. links to other sites, new tabs, files and in-page jumps are left alone.
if(!still)document.addEventListener('click',e=>{
const a=e.target.closest('a[href]');
if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
const to=new URL(a.href,location.href);
if(to.origin!==location.origin||to.pathname===location.pathname||/\.(?!html$)[a-z0-9]+$/i.test(to.pathname))return;
e.preventDefault();m.classList.add('leaving');setTimeout(()=>{location.href=to.href},140);
// if the new page never arrives (stopped or offline), show this one again
setTimeout(()=>m.classList.remove('leaving'),4000);
});
// a page restored by the back button must not stay faded out
addEventListener('pageshow',e=>{if(e.persisted)m.classList.remove('leaving','opening')});
})();
