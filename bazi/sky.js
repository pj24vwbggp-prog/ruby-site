/* 造自己的宇宙｜星空命盤加值：開場星空、會動的星盤（12 個房間可點）、原創生成療癒音樂、帶去 AI 深聊
   全部原創程式；音樂由瀏覽器即時合成，沒有使用任何外部音檔。資料只在使用者自己的裝置處理。 */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- 樣式 ---------- */
const css=`
#skyIntro{position:fixed;inset:0;z-index:60;background:radial-gradient(120% 90% at 50% 40%,#231c45 0%,#120f26 60%,#0b0918 100%);display:grid;place-items:center;transition:opacity 1s ease,visibility 1s}
#skyIntro.out{opacity:0;visibility:hidden}
#skyIntro canvas{position:absolute;inset:0;width:100%;height:100%}
#skyIntro .in{position:relative;text-align:center;padding:24px;max-width:520px;opacity:0;transform:translateY(12px);animation:skyUp 1.6s 1.6s ease forwards}
#skyIntro .eyebrow{letter-spacing:.42em;font-size:12px;color:var(--gold,#e3c48f);opacity:.85}
#skyIntro h2{font-family:"Noto Serif TC",serif;font-weight:600;font-size:clamp(30px,6vw,46px);letter-spacing:.12em;margin:14px 0 10px;color:#f7f1e6;text-shadow:0 0 28px rgba(227,196,143,.35)}
#skyIntro p{color:#cfc6dc;line-height:1.9;margin:0 0 26px}
#skyIntro .btns{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
#skyIntro button{font:inherit;cursor:pointer;border-radius:999px;padding:12px 22px;border:1px solid rgba(227,196,143,.55);background:rgba(227,196,143,.12);color:#f7f1e6;letter-spacing:.08em;transition:background .3s,transform .3s}
#skyIntro button:hover,#skyIntro button:focus-visible{background:rgba(227,196,143,.24);transform:translateY(-1px)}
#skyIntro button.quiet{border-color:rgba(255,255,255,.18);background:transparent;color:#cfc6dc}
#skyIntro small{display:block;margin-top:18px;color:#8f86a6;font-size:12px}
@keyframes skyUp{to{opacity:1;transform:none}}

.wheelbox{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:22px;align-items:center;margin:18px 0 26px}
@media(max-width:760px){.wheelbox{grid-template-columns:minmax(0,1fr)}}
#wheel{width:100%;max-width:520px;margin:auto;display:block;overflow:visible;-webkit-tap-highlight-color:transparent}
#wheel text{font-family:"Noto Sans TC",sans-serif;user-select:none}
#wheel .wg{font-family:"Apple Symbols","Segoe UI Symbol","Noto Sans Symbols 2",serif}
#wheel #wz{transition:transform 2.4s cubic-bezier(.2,.7,.1,1),opacity 1.6s ease}
#wheel .halo{animation:wSpin 240s linear infinite;transform-origin:0 0}
#wheel .halo2{animation:wSpin 420s linear infinite reverse;transform-origin:0 0}
#wheel .sec{cursor:pointer;transition:fill-opacity .4s,stroke-opacity .4s;outline:none}
#wheel .sec:hover,#wheel .sec:focus-visible{fill-opacity:.2}
#wheel .sec.on{fill-opacity:.28;stroke:var(--gold,#e3c48f);stroke-opacity:.9}
#wheel .pl{transition:transform 1.8s cubic-bezier(.2,.8,.2,1),opacity 1.2s ease;pointer-events:none}
#wheel .pl .g{animation:wBreathe 5s ease-in-out infinite}
#wheel .asp{stroke-dasharray:400;stroke-dashoffset:400;transition:stroke-dashoffset 3s ease}
#wheel.ready .asp{stroke-dashoffset:0}
#wheel .core{animation:wBreathe 6s ease-in-out infinite;transform-origin:0 0}
@keyframes wSpin{to{transform:rotate(360deg)}}
@keyframes wBreathe{0%,100%{opacity:.55}50%{opacity:1}}
@media(prefers-reduced-motion:reduce){#wheel .halo,#wheel .halo2,#wheel .pl .g,#wheel .core{animation:none}#wheel #wz,#wheel .pl,#wheel .asp{transition:none}}
.room h3{margin-top:0}
.room .tag{display:inline-block;font-size:12px;letter-spacing:.12em;color:var(--gold,#e3c48f);margin-bottom:6px}
.room ul{margin:10px 0 0;padding-left:1.1em;line-height:1.8}
.room .hint{color:var(--mute);font-size:13px;margin-top:12px}
.wlegend{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;font-size:12px;color:var(--mute);margin-top:6px}
.wlegend i{display:inline-block;width:18px;height:2px;vertical-align:middle;margin-right:6px}

#skyMusic{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:50;display:flex;align-items:center;gap:8px;font:inherit;font-size:14px;cursor:pointer;color:#f7f1e6;border-radius:999px;padding:10px 16px;border:1px solid rgba(227,196,143,.45);background:rgba(22,19,42,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 6px 24px rgba(0,0,0,.35);transition:border-color .3s}
#skyMusic:hover{border-color:rgba(227,196,143,.85)}
#skyMusic .eq{display:inline-flex;gap:2px;align-items:flex-end;height:12px}
#skyMusic .eq b{width:2px;height:3px;background:var(--gold,#e3c48f);border-radius:1px}
#skyMusic[aria-pressed="true"] .eq b{animation:wEq 1.4s ease-in-out infinite}
#skyMusic[aria-pressed="true"] .eq b:nth-child(2){animation-delay:.3s}
#skyMusic[aria-pressed="true"] .eq b:nth-child(3){animation-delay:.6s}
@keyframes wEq{0%,100%{height:3px}50%{height:12px}}

#aiTalk .opts{display:flex;flex-wrap:wrap;gap:8px 10px;margin:12px 0}
#aiTalk .opts label{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border:1px solid var(--line);border-radius:999px;cursor:pointer}
#aiTalk .opts input{accent-color:var(--aqua);width:16px;height:16px}
#aiTalk .opts label:has(input:checked){border-color:var(--aqua);background:rgba(143,214,210,.08)}
#aiTalk .opts label.off{opacity:.45}
#aiTalk textarea{width:100%;min-height:76px;box-sizing:border-box;font:inherit;color:var(--ink);background:rgba(255,255,255,.04);border:1px solid var(--line);border-radius:12px;padding:10px 12px;resize:vertical}
#aiTalk .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
#aiTalk .acts button{font:inherit;cursor:pointer;border-radius:999px;padding:11px 18px;border:1px solid var(--sand);background:rgba(217,180,126,.14);color:var(--ink)}
#aiTalk .acts button.ghost{background:transparent;border-color:var(--line);color:var(--mute)}
#aiTalk pre{white-space:pre-wrap;word-break:break-word;font-size:13px;line-height:1.7;color:var(--mute);max-height:260px;overflow:auto;background:rgba(0,0,0,.18);border-radius:10px;padding:12px}
#aiMsg{color:var(--aqua);min-height:1.5em;margin-top:10px}

#month .mhead{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px}
#month .mgrid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}
@media(max-width:760px){#month .mgrid3{grid-template-columns:minmax(0,1fr)}}
#month .phase{font-size:28px;line-height:1}
#month .script li{list-style:none;display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px dashed var(--line)}
#month .script{padding:0;margin:8px 0 0}
#month .script input{width:20px;height:20px;margin-top:3px;accent-color:var(--aqua)}
#month .trail{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
#month .trail span{font-size:12px;color:var(--mute);display:inline-flex;flex-direction:column;align-items:center;gap:4px;min-width:34px}
#month .trail b{width:12px;height:12px;border-radius:50%;background:var(--line)}
#month .trail b.lit{background:var(--sand);box-shadow:0 0 10px var(--sand)}
#month .trail b.half{background:linear-gradient(90deg,var(--sand) 50%,var(--line) 50%)}
#welcome[hidden]{display:none}
#welcome{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;margin:0 0 16px;padding:12px 16px;border:1px solid rgba(227,196,143,.4);border-radius:14px;background:rgba(227,196,143,.08)}
#welcome button{font:inherit;font-size:13px;background:none;border:0;color:var(--mute);text-decoration:underline;cursor:pointer}
label.remember{font-size:14px}

/* 圓潤、柔軟的版面＋有溫度的手寫感字體（霞鶩文楷 LXGW WenKai TC，SIL OFL 可商用） */
h1,h2,h3,.big,.tabs button,.pil .ch,.yb .gz,.mc .h b,.chip b,#skyIntro h2,.gq-q{font-family:"LXGW WenKai TC","Noto Serif TC",serif!important}
h1{letter-spacing:.06em}
.card{border-radius:28px!important;border-color:rgba(227,196,143,.2)!important;box-shadow:0 10px 40px rgba(8,5,24,.35)}
.card::after{inset:8px!important;border-radius:21px!important;border-color:rgba(227,196,143,.08)!important}
.pil,.yb,.yr,.mc,.dy,.cta,.bar,.tag,#go .go-ans,#go .go-days li{border-radius:22px!important}
.bar i{border-radius:99px!important}
#go .go-o,.chip{border-radius:18px!important}
input,select,textarea{border-radius:16px!important}
button,.tabs button,.seg label{border-radius:999px!important}
.tc .f,.tc .b{border-radius:16px!important}
.tabs{border-radius:0 0 24px 24px}

#gift .gq{max-width:720px;margin:0 auto}
#gift .stars{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:6px 0 18px}
#gift .stars button{all:unset;cursor:pointer;width:14px;height:14px;border-radius:50%;background:var(--line);transition:transform .3s,background .3s}
#gift .stars button.done{background:var(--sand);box-shadow:0 0 12px var(--sand)}
#gift .stars button.cur{transform:scale(1.5);outline:1px solid var(--gold);outline-offset:3px}
#gift .stars i{width:10px}
.gq-ch{font-size:13px;letter-spacing:.18em;color:var(--aqua)}
.gq-q{font-size:clamp(21px,3vw,26px);line-height:1.5;margin:10px 0 6px;color:#f7f1e6}
.gq-hint{color:var(--mute);font-size:14px;margin:0 0 14px}
#gift textarea{width:100%;min-height:110px;box-sizing:border-box;font:16px/1.7 "Noto Sans TC",sans-serif;color:var(--ink);background:rgba(255,255,255,.04);border:1px solid var(--line);padding:14px 16px;resize:vertical}
#gift .ex{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#gift .ex button{all:unset;cursor:pointer;font-size:13px;color:var(--mute);border:1px dashed var(--line);border-radius:999px;padding:6px 12px}
#gift .nav{display:flex;justify-content:space-between;gap:10px;margin-top:18px;flex-wrap:wrap}
#gift .nav .ghost{background:transparent!important;border:1px solid var(--line)!important;color:var(--mute)!important}
#gift .result h3{margin-top:18px}
#gift .result .ans{white-space:pre-wrap;line-height:1.8}
#gift .result .kw{color:var(--gold);font-size:14px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC:wght@400;700&display=swap';document.head.appendChild(fl);

/* ---------- 原創生成療癒音樂（Web Audio 即時合成） ---------- */
const Music=(function(){
 let ctx=null,master=null,bus=null,timer=null,on=false,nextChord=0,nextBell=0,ci=0,ocean=null;
 const mtof=m=>440*Math.pow(2,(m-69)/12);
 // 夢幻 D 調和弦：Dadd9 → Bm7 → Gmaj7 → Asus4
 const CH=[[50,57,64,66],[47,54,62,69],[43,50,59,66],[45,52,59,62]];
 const BELL=[74,76,78,81,83,86,88];
 function impulse(sec){const n=ctx.sampleRate*sec,b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
 function init(){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  ctx=new AC();master=ctx.createGain();master.gain.value=0;
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=3;
  master.connect(comp);comp.connect(ctx.destination);
  bus=ctx.createBiquadFilter();bus.type='lowpass';bus.frequency.value=1900;bus.Q.value=.4;
  const dry=ctx.createGain();dry.gain.value=.55;const wet=ctx.createGain();wet.gain.value=.9;
  const rev=ctx.createConvolver();rev.buffer=impulse(6);
  bus.connect(dry);dry.connect(master);bus.connect(rev);rev.connect(wet);wet.connect(master);
  // 很輕的海浪呼吸聲
  const nb=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),nd=nb.getChannelData(0);let last=0;
  for(let i=0;i<nd.length;i++){last=(last+.02*(Math.random()*2-1))/1.02;nd[i]=last*3.2}
  const ns=ctx.createBufferSource();ns.buffer=nb;ns.loop=true;
  const bp=ctx.createBiquadFilter();bp.type='lowpass';bp.frequency.value=520;
  const ng=ctx.createGain();ng.gain.value=.05;
  const lfo=ctx.createOscillator();lfo.frequency.value=.075;const lg=ctx.createGain();lg.gain.value=.045;
  lfo.connect(lg);lg.connect(ng.gain);ns.connect(bp);bp.connect(ng);ng.connect(master);ns.start();lfo.start();ocean=ns;
  return true}
 function pad(m,t,dur){
  [[ 'sine',0,.05],['triangle',5,.018],['sine',-6,.03]].forEach(([type,cents,amp])=>{
   const o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():null;
   o.type=type;o.frequency.value=mtof(m);o.detune.value=cents;
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+5);g.gain.setValueAtTime(amp,t+dur-6);g.gain.linearRampToValueAtTime(0,t+dur);
   o.connect(g);if(p){p.pan.value=(Math.random()-.5)*.6;g.connect(p);p.connect(bus)}else g.connect(bus);
   o.start(t);o.stop(t+dur+.1)})}
 function bell(t){
  const m=BELL[Math.floor(Math.random()*BELL.length)],f=mtof(m),p=ctx.createStereoPanner?ctx.createStereoPanner():null,out=ctx.createGain();out.gain.value=1;
  if(p){p.pan.value=(Math.random()-.5)*1.2;out.connect(p);p.connect(bus)}else out.connect(bus);
  [[1,.028,7],[2.71,.009,4],[5.15,.004,2.5]].forEach(([r,a,d])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f*r;
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.1)})}
 function tick(){if(!on)return;const now=ctx.currentTime;
  while(nextChord<now+2){CH[ci%CH.length].forEach(m=>pad(m,nextChord,18));ci++;nextChord+=13}
  while(nextBell<now+2){bell(nextBell);nextBell+=2.5+Math.random()*6}}
 function start(){if(!ctx&&!init())return false;ctx.resume();on=true;const t=ctx.currentTime;
  if(nextChord<t){nextChord=t+.1;nextBell=t+3}
  master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(.5,t+4);
  tick();clearInterval(timer);timer=setInterval(tick,500);return true}
 function stop(){if(!ctx)return;on=false;clearInterval(timer);const t=ctx.currentTime;
  master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(0,t+1.5);
  setTimeout(()=>{if(!on)ctx.suspend()},1700)}
 return{start,stop,get on(){return on}}
})();

const mbtn=document.createElement('button');mbtn.id='skyMusic';mbtn.type='button';
mbtn.title='這段音樂是頁面即時合成的原創聲音，點一下可以關掉';
mbtn.innerHTML='<span class="eq" aria-hidden="true"><b></b><b></b><b></b></span><span class="lb">療癒音樂</span>';
mbtn.setAttribute('aria-pressed','false');
function setMusic(v){const ok=v?Music.start():(Music.stop(),true);if(!ok)return;
 mbtn.setAttribute('aria-pressed',String(!!v));mbtn.querySelector('.lb').textContent=v?'音樂播放中':'療癒音樂'}
mbtn.addEventListener('click',()=>{const v=!Music.on;setMusic(v);try{v?localStorage.removeItem('sky-music'):localStorage.setItem('sky-music','off')}catch(e){}});
/* 進入就播：瀏覽器若擋自動播放，就在訪客第一次點、滑、按鍵時馬上接著播（使用者自己關掉過就尊重她的選擇） */
let musicOff=false;try{musicOff=localStorage.getItem('sky-music')==='off'}catch(e){}
if(!musicOff){setMusic(true);
 const wake=ev=>{if(ev&&ev.target&&ev.target.closest&&ev.target.closest('#skyMusic'))return;['pointerdown','touchstart','keydown'].forEach(t=>removeEventListener(t,wake,true));if(Music.on)Music.start()};
 ['pointerdown','touchstart','keydown'].forEach(t=>addEventListener(t,wake,true))}
document.body.appendChild(mbtn);

/* ---------- 開場星空（同一次瀏覽只出現一次） ---------- */
(function intro(){
 let seen=false;try{seen=sessionStorage.getItem('sky-intro')==='1'}catch(e){}
 if(seen||reduce||location.hash==='#nointro')return;
 try{sessionStorage.setItem('sky-intro','1')}catch(e){}
 const el=document.createElement('div');el.id='skyIntro';el.setAttribute('role','dialog');el.setAttribute('aria-label','歡迎來到星空命盤');
 el.innerHTML='<canvas aria-hidden="true"></canvas><div class="in"><div class="eyebrow">MAKE YOUR OWN UNIVERSE</div><h2>造自己的宇宙</h2><p>把生日交給星空，<br>慢慢看見那個本來就發著光的自己。</p><div class="btns"><button type="button" data-m="1">進入星空 ✦</button></div><small>伴著原創療癒音樂，想安靜時可以在右下角關掉</small></div>';
 document.body.appendChild(el);document.body.style.overflow='hidden';
 const cv=el.querySelector('canvas'),x=cv.getContext('2d');let W,H,S=[],t0=performance.now(),raf;
 function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
 size();addEventListener('resize',size);
 const N=Math.min(260,Math.round(innerWidth*innerHeight/4200));
 for(let i=0;i<N;i++){const ring=i<N*.55;S.push({x:Math.random()*W,y:Math.random()*H,a:Math.random()*6.283,rr:ring?(.24+Math.random()*.06):0,ring,r:Math.random()*1.4+.3,p:Math.random()*6.28,c:Math.random()<.15?'#8fd6d2':Math.random()<.15?'#eaa2b5':Math.random()<.2?'#e3c48f':'#f4eee2'})}
 function f(now){const t=(now-t0)/1000;x.clearRect(0,0,W,H);
  const cx=W/2,cy=H/2,R=Math.min(W,H),k=Math.min(1,Math.max(0,(t-.3)/2.6)),e=1-Math.pow(1-k,3);
  // 星環的柔光
  const g=x.createRadialGradient(cx,cy,R*.12,cx,cy,R*.42);g.addColorStop(0,`rgba(227,196,143,${.05*e})`);g.addColorStop(.6,`rgba(143,140,214,${.06*e})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(const s of S){let px=s.x,py=s.y;
   if(s.ring){const ang=s.a+t*.05,tx=cx+Math.cos(ang)*R*s.rr,ty=cy+Math.sin(ang)*R*s.rr;px=s.x+(tx-s.x)*e;py=s.y+(ty-s.y)*e}
   x.globalAlpha=.35+.65*Math.abs(Math.sin(s.p+t*1.3));x.fillStyle=s.c;x.beginPath();x.arc(px,py,s.r,0,6.283);x.fill()}
  x.globalAlpha=1;raf=requestAnimationFrame(f)}
 raf=requestAnimationFrame(f);
 function close(m){if(m&&!musicOff)setMusic(true);el.classList.add('out');document.body.style.overflow='';setTimeout(()=>{cancelAnimationFrame(raf);el.remove()},1100)}
 el.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>close(b.dataset.m==='1')));
 addEventListener('keydown',function k(ev){if(ev.key==='Escape'&&document.body.contains(el)){close(false);removeEventListener('keydown',k)}});
 setTimeout(()=>el.querySelector('button').focus({preventScroll:true}),1700);
})();

/* ---------- 會動的星盤：12 個房間 ---------- */
const ZNm='牡羊 金牛 雙子 巨蟹 獅子 處女 天秤 天蠍 射手 摩羯 水瓶 雙魚'.split(' ');
const ZGl='♈♉♊♋♌♍♎♏♐♑♒♓';
const ELC=['var(--fire)','var(--sand)','var(--aqua)','var(--water)'];
const HOUSES=['自己、外型與新開始','金錢、收入與自我價值','學習、溝通與兄弟姐妹','家庭、房子與內心安全感','戀愛、孩子、創作與玩樂','工作日常、健康與習慣','伴侶、合作與客戶','共同資源、深度關係與轉變','遠方、進修、出國與信念','事業、名聲與目標','朋友、社群與夢想','休息、療癒與獨處'];
const ROOM=['這是你的大門，別人第一眼看到的你，也是你開始一件新事情的姿態。','這個房間放著你的錢包和你覺得「我值得」的東西。','這是你的書桌和手機，你怎麼學、怎麼說、怎麼跟身邊的人來往。','這是你心裡最深的那個家，累了會想回去的地方。','這是你的遊戲間和工作室，玩、愛、創作都在這裡發生。','這是你每天的生活節奏，工作習慣和照顧身體的方式。','這是你和另一個人面對面坐下來的地方：伴侶、合作夥伴、客戶。','這是你和別人共享的保險箱，也是會讓你脫胎換骨的地方。','這是你的窗外和遠方，旅行、進修、讓你相信的那些道理。','這是你在外面的舞台，事業、名聲、你想被記得的樣子。','這是你的朋友圈和社群，也放著你對未來的夢。','這是只屬於你的安靜角落，休息、獨處、療癒自己的地方。'];
const PL=[['Sun','☉','太陽','你發光、想成為的樣子'],['Moon','☽','月亮','你需要的安全感與情緒'],['Mercury','☿','水星','想事情和說話的方式'],['Venus','♀','金星','愛人、審美和花錢的方式'],['Mars','♂','火星','行動和爭取的方式'],['Jupiter','♃','木星','幸運和成長的方向'],['Saturn','♄','土星','人生功課和慢慢成熟的地方'],['Uranus','♅','天王星','想打破框架、做不一樣的地方'],['Neptune','♆','海王星','夢想、直覺和浪漫'],['Pluto','♇','冥王星','深層的蛻變力量']];
let ZKw=null;
const dg=l=>{const d=l%30;return `${Math.floor(d)}°${String(Math.floor((d%1)*60)).padStart(2,'0')}′`};
const sgn=l=>Math.floor(((l%360)+360)%360/30);
let W8={N:null,base:0,noT:false,sel:-1};

function buildBox(){
 if($('wheel'))return;const sec=$('astro');if(!sec)return;const anchor=$('aNote');
 const box=document.createElement('div');box.className='wheelbox';
 box.innerHTML='<div><svg id="wheel" viewBox="-215 -215 430 430" role="img" aria-label="你的星盤，12 個房間"></svg><div class="wlegend"><span><i style="background:var(--aqua)"></i>順的連線（120°、60°）</span><span><i style="background:var(--rose)"></i>有張力的連線（90°、180°）</span></div></div><div class="card room" id="room" aria-live="polite"></div>';
 anchor.after(box)}

function P(r,a){const t=a*Math.PI/180;return[+(r*Math.cos(t)).toFixed(2),+(-r*Math.sin(t)).toFixed(2)]}
function arc(r1,r2,a1,a2){const[o1x,o1y]=P(r2,a1),[o2x,o2y]=P(r2,a2),[i2x,i2y]=P(r1,a2),[i1x,i1y]=P(r1,a1);
 return `M${o1x} ${o1y}A${r2} ${r2} 0 0 0 ${o2x} ${o2y}L${i2x} ${i2y}A${r1} ${r1} 0 0 1 ${i1x} ${i1y}Z`}

function drawWheel(N,noT){
 buildBox();const svg=$('wheel');if(!svg)return;
 const base=noT?sgn(N.Sun)*30:N.asc;W8={N,base,noT,sel:-1};
 const A=l=>180+(l-base);const bs=sgn(base);
 let h='<defs><radialGradient id="wcore"><stop offset="0" stop-color="#e3c48f" stop-opacity=".55"/><stop offset="1" stop-color="#e3c48f" stop-opacity="0"/></radialGradient><radialGradient id="wbg"><stop offset="0" stop-color="#2a2152" stop-opacity=".55"/><stop offset=".75" stop-color="#1a1536" stop-opacity=".35"/><stop offset="1" stop-color="#1a1536" stop-opacity="0"/></radialGradient></defs>';
 h+='<circle r="214" fill="url(#wbg)"/>';
 // 外圈裝飾慢慢轉
 h+='<g class="halo">'+Array.from({length:72},(_,i)=>{const[a,b]=P(208,i*5);return `<circle cx="${a}" cy="${b}" r="${i%6?0.8:1.6}" fill="#e3c48f" opacity="${i%6?.35:.7}"/>`}).join('')+'</g>';
 h+='<g class="halo2"><circle r="203" fill="none" stroke="#e3c48f" stroke-opacity=".18" stroke-dasharray="1 6"/></g>';
 h+='<g id="wz" style="transform:rotate(-100deg);opacity:0">';
 for(let s=0;s<12;s++){const a1=A(s*30),a2=A(s*30+30),house=(s-bs+12)%12,col=ELC[s%4];
  h+=`<path class="sec" data-h="${house}" data-s="${s}" tabindex="0" role="button" aria-label="第 ${house+1} 宮，${ZNm[s]}座，${HOUSES[house]}" d="${arc(100,172,a1,a2)}" fill="${col}" fill-opacity=".06" stroke="#e3c48f" stroke-opacity=".22" stroke-width=".7"/>`;
  h+=`<path d="${arc(172,198,a1,a2)}" fill="${col}" fill-opacity=".16" stroke="#e3c48f" stroke-opacity=".35" stroke-width=".7" pointer-events="none"/>`;
  const[gx,gy]=P(185,(a1+a2)/2);h+=`<text class="wg" x="${gx}" y="${gy}" text-anchor="middle" dominant-baseline="central" font-size="15" fill="${col}" pointer-events="none">${ZGl[s]}&#xFE0E;</text>`;
  const[nx,ny]=P(111,(a1+a2)/2);h+=`<text x="${nx}" y="${ny}" text-anchor="middle" dominant-baseline="central" font-size="9" fill="#bdb4cc" opacity=".8" pointer-events="none">${house+1}</text>`}
 // 上升、天頂軸線
 if(!noT){const[ax,ay]=P(214,180);h+=`<line x1="${ax}" y1="${ay}" x2="${-ax}" y2="${-ay}" stroke="#e3c48f" stroke-opacity=".35" stroke-dasharray="2 4"/><text x="${ax-4}" y="${ay-8}" font-size="10" fill="#e3c48f" text-anchor="start">上升</text>`;
  const am=A(N.mc),[mx,my]=P(214,am),[mx2,my2]=P(100,am);h+=`<line x1="${mx}" y1="${my}" x2="${mx2}" y2="${my2}" stroke="#e3c48f" stroke-opacity=".3" stroke-dasharray="2 4"/><text x="${mx}" y="${my-6}" font-size="10" fill="#e3c48f" text-anchor="middle">天頂</text>`}
 // 相位連線
 const ps=PL.filter(p=>typeof N[p[0]]==='number');let asp='';
 for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){let d=Math.abs(N[ps[i][0]]-N[ps[j][0]])%360;if(d>180)d=360-d;
  const hit=[[60,4,'aqua'],[90,5,'rose'],[120,5,'aqua'],[180,6,'rose']].find(([v,o])=>Math.abs(d-v)<=o);if(!hit)continue;
  const[x1,y1]=P(98,A(N[ps[i][0]])),[x2,y2]=P(98,A(N[ps[j][0]]));
  asp+=`<line class="asp" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--${hit[2]})" stroke-opacity=".5" stroke-width=".9" style="transition-delay:${1.6+asp.length%7*.15}s"/>`}
 h+=`<circle r="100" fill="none" stroke="#e3c48f" stroke-opacity=".3"/>${asp}<g class="core"><circle r="34" fill="url(#wcore)"/><path d="M0 -14L3 -3L14 0L3 3L0 14L-3 3L-14 0L-3 -3Z" fill="#f4eee2" opacity=".85"/></g>`;
 // 行星
 const sorted=ps.map(p=>({p,l:N[p[0]]})).sort((a,b)=>a.l-b.l);let prev=null;
 sorted.forEach((o,i)=>{let r=152;if(prev&&Math.abs(o.l-prev.l)<9&&prev.r===152)r=128;o.r=r;prev=o;
  const[x,y]=P(r,A(o.l));const[dx,dy]=P(176,A(o.l));
  h+=`<line x1="${P(172,A(o.l))[0]}" y1="${P(172,A(o.l))[1]}" x2="${P(166,A(o.l))[0]}" y2="${P(166,A(o.l))[1]}" stroke="#f4eee2" stroke-opacity=".6"/>`;
  h+=`<g class="pl" data-x="${x}" data-y="${y}" style="transform:translate(0px,0px) scale(.2);opacity:0;transition-delay:${.9+i*.14}s"><circle class="g" r="11" fill="#e3c48f" fill-opacity=".14"/><text class="wg" text-anchor="middle" dominant-baseline="central" font-size="14" fill="#f7f1e6">${o.p[1]}&#xFE0E;</text></g>`});
 h+='</g>';
 svg.innerHTML=h;svg.classList.remove('ready');
 const go=()=>{const wz=$('wz');wz.style.transform='rotate(0deg)';wz.style.opacity='1';
  svg.querySelectorAll('.pl').forEach(g=>{g.style.transform=`translate(${g.dataset.x}px,${g.dataset.y}px) scale(1)`;g.style.opacity='1'});svg.classList.add('ready')};
 if(reduce)go();else{let done=false;const kick=()=>{if(done||!document.contains(svg))return;const r=svg.getBoundingClientRect();if(r.height&&r.top<innerHeight*.85&&r.bottom>innerHeight*.15){done=true;removeEventListener('scroll',kick);setTimeout(go,60)}};
  addEventListener('scroll',kick,{passive:true});const tb=$('tabs');if(tb)tb.addEventListener('click',()=>setTimeout(kick,80));
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();kick()}},{threshold:.2});io.observe(svg)}
  setTimeout(kick,300)}
 svg.querySelectorAll('.sec').forEach(p=>{p.addEventListener('click',()=>room(+p.dataset.h));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();room(+p.dataset.h)}})});
 room((sgn(N.Sun)-bs+12)%12,true);
}

function room(hn,first){
 const{N,base,noT}=W8;if(!N)return;const s=(sgn(base)+hn)%12;W8.sel=hn;
 document.querySelectorAll('#wheel .sec').forEach(p=>p.classList.toggle('on',+p.dataset.h===hn));
 const live=PL.filter(p=>typeof N[p[0]]==='number'&&sgn(N[p[0]])===s);
 let html=`<span class="tag">${first?'你的太陽住在這個房間・':''}第 ${hn+1} 宮</span><h3>${HOUSES[hn]}</h3><p>${ROOM[hn]}</p>`;
 html+=`<p><b class="good">房間的風格：${ZNm[s]}座</b>${ZKw?`<br>${ZKw[s]}。`:''}</p>`;
 if(live.length){html+='<p style="margin-bottom:0"><b>住在這裡的：</b></p><ul>'+live.map(p=>`<li>${p[1]}&#xFE0E; ${p[2]}（${ZNm[s]}座 ${dg(N[p[0]])}）：${p[3]}，會特別用在「${HOUSES[hn].split('、')[0]}」這件事上。</li>`).join('')+'</ul>'}
 else html+='<p>這個房間沒有行星住，不代表不重要，而是比較順其自然；它怎麼運作，看房間的風格就好。</p>';
 html+=`<p class="hint">${noT?'不知道出生時間，所以先用太陽星座當第 1 宮，房間只供參考。':''}點盤上任何一格，就能走進那個房間。</p>`;
 const el=$('room');if(el)el.innerHTML=html}

/* ---------- 帶去 AI 深聊 ---------- */
function buildAI(){
 if($('aiTalk'))return;const after=$('tarotp')||$('relp');if(!after)return;
 const s=document.createElement('section');s.className='band';s.id='aiTalk';s.hidden=true;
 s.innerHTML=`<div class="wrap"><h2>帶著你的盤，去跟 AI 深聊</h2>
<p class="note">勾選想帶去的內容，按一下就幫你整理成一段話並複製好，打開 ChatGPT 或 Claude 貼上就能接著聊。整理只在你的手機或電腦裡進行，不會傳給我們。</p>
<div class="card"><div class="opts" id="aiOpts">
<label><input type="checkbox" value="bazi" checked>四柱八字</label>
<label><input type="checkbox" value="astro" checked>星座與 12 宮</label>
<label><input type="checkbox" value="hd" checked>人類圖</label>
<label><input type="checkbox" value="rel">關係合盤</label>
<label><input type="checkbox" value="tarot">這次抽的塔羅</label>
<label><input type="checkbox" value="gift">我的天賦問答</label></div>
<label>你想問 AI 什麼（選填）<textarea id="aiQ" maxlength="300" placeholder="例：用我的盤看，我適合用什麼方式開始做自己的作品？"></textarea></label>
<div class="acts"><button type="button" data-go="chatgpt">複製並打開 ChatGPT</button><button type="button" data-go="claude">複製並打開 Claude</button><button type="button" class="ghost" data-go="">只複製</button></div>
<p id="aiMsg" role="status"></p>
<details><summary>先看看會複製什麼</summary><pre id="aiPre"></pre></details></div></div>`;
 after.after(s);
 s.querySelectorAll('#aiOpts input,#aiQ').forEach(i=>i.addEventListener('input',()=>{$('aiPre').textContent=prompt()}));
 s.querySelector('details').addEventListener('toggle',()=>{$('aiPre').textContent=prompt()});
 s.querySelectorAll('.acts button').forEach(b=>b.addEventListener('click',()=>send(b.dataset.go)))}

function flat(el){if(!el)return'';const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const a=[];let n;while(n=w.nextNode()){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t)a.push(t)}return a.join(' ').replace(/︎/g,'')}
function rows(sel){return[...document.querySelectorAll(sel)].map(flat).filter(Boolean).map(t=>'・'+t).join('\n')}
function prompt(){
 const pick=[...document.querySelectorAll('#aiOpts input:checked')].map(i=>i.value);const q=($('aiQ')||{}).value||'';
 const out=['請你當一位溫柔、實際的自我探索陪伴者。以下是我在「造自己的宇宙」星空命盤頁排出的資料。請用白話、具體、不宿命論的方式回答，最後給我這週就能做的 1～3 個小行動。'];
 out.push('【基本資料】'+flat($('sum')));
 if(pick.includes('bazi'))out.push('【四柱八字】\n'+rows('#pillars > *')+'\n'+rows('#res .card'));
 if(pick.includes('astro')&&W8.N){const N=W8.N,bs=sgn(W8.base);
  out.push('【星座本命盤】\n'+rows('#trio .card')+'\n'+PL.filter(p=>typeof N[p[0]]==='number').map(p=>{const s=sgn(N[p[0]]);return `・${p[2]}：${ZNm[s]}座 ${dg(N[p[0]])}，第 ${(s-bs+12)%12+1} 宮`}).join('\n')+(W8.noT?'\n（不知道出生時間，宮位用太陽星座起算）':`\n・上升：${ZNm[sgn(N.asc)]}座 ${dg(N.asc)}（整宮制）`)+'\n'+flat($('elNote')))}
 if(pick.includes('hd'))out.push('【人類圖】\n'+rows('#hdTop .card')+'\n通道：'+flat($('chs')));
 if(pick.includes('rel')&&flat($('rtop')))out.push('【關係合盤】\n'+flat($('rtop'))+'\n'+rows('#rgrid .card'));
 if(pick.includes('tarot')){const c=[...document.querySelectorAll('#spread .tc.up')].map(e=>e.getAttribute('aria-label')).filter(Boolean);if(c.length)out.push('【塔羅】'+(flat($('tsum'))||c.join('、')))}
 if(pick.includes('gift')){const o=gload(),Q=GQ.length?GQ:gbuild();const a=Q.map((x,i)=>o[i]&&o[i].trim()?`・${x[2]}\n  ${o[i].trim()}`:'').filter(Boolean),b=Q.map((x,i)=>o['ai'+i]&&!(o[i]&&o[i].trim())?`・${x[2]}（盤的提示：${x[3].trim()}）`:'').filter(Boolean);if(a.length)out.push('【我的天賦問答】\n'+a.join('\n'));if(b.length)out.push('【這幾題我想不到，請你根據我的盤先幫我想 2～3 個可能的答案，標明是推測，讓我自己選】\n'+b.join('\n'))}
 out.push(q.trim()?'【我想問】'+q.trim():'【我想問】請先幫我整理：我的天賦、容易卡住的地方，以及現在最適合的下一步。');
 return out.join('\n\n')}

function copy(t){let ok=false;try{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);ok=document.execCommand('copy');a.remove()}catch(e){}
 if(navigator.clipboard)navigator.clipboard.writeText(t).catch(()=>{});return ok||!!navigator.clipboard}
function send(go){const t=prompt();const ok=copy(t);
 const U={chatgpt:'https://chatgpt.com/',claude:'https://claude.ai/new'};
 if(go)window.open(U[go],'_blank','noopener');
 $('aiMsg').textContent=ok?(go?`已經複製好了，在新開的 ${go==='chatgpt'?'ChatGPT':'Claude'} 對話框長按或按 ⌘V／Ctrl+V 貼上就好。`:'已經複製好了，貼到任何 AI 對話框都可以。'):'這個瀏覽器不讓我自動複製，請打開下面「先看看會複製什麼」，手動全選複製。'}


/* ---------- 每個月回來看：自動換內容的月劇本＋打卡（不用手動更新） ---------- */
const ACT=['換一張大頭照或重寫一次自我介紹，讓別人看見現在的你。','盤點一次收入和花費，寫下一件你願意為自己投資的事。','跟一個人好好聊一次，或分享一篇你最近學到的東西。','整理家裡一個小角落，陪家人吃一頓不滑手機的飯。','做一件純粹好玩的創作，不為了成果，只為了開心。','固定一個每天 10 分鐘的小習慣，連續做 7 天。','主動約一位合作夥伴或客人聊聊，問他真正需要什麼。','清掉一件拖很久的事，或跟信任的人聊一次深一點的話題。','學一個新東西的第一課，或去一個沒去過的地方走走。','寫下今年想被記得的一件作品，往前推一小步。','在社群分享一次，或主動回覆一位朋友，讓連結動起來。','留一個晚上給自己：早點睡、寫日記，什麼都不做也可以。'];
const MKEY='sky-month';
const ym=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
function mload(){try{return JSON.parse(localStorage.getItem(MKEY))||{}}catch(e){return{}}}
function msave(o){try{localStorage.setItem(MKEY,JSON.stringify(o))}catch(e){}}
function phases(now){const A=window.Astronomy;if(!A)return[];const s=new Date(now.getFullYear(),now.getMonth(),1),e=new Date(now.getFullYear(),now.getMonth()+1,1),out=[];
 [[0,'新月','🌑'],[180,'滿月','🌕']].forEach(([lon,n,ic])=>{let t=A.SearchMoonPhase(lon,s,32);while(t&&t.date<e){out.push({n,ic,date:t.date,lon:((A.EclipticGeoMoon(t).lon%360)+360)%360});t=A.SearchMoonPhase(lon,new Date(t.date.getTime()+86400000),32)}});
 return out.sort((a,b)=>a.date-b.date)}
function buildMonth(){
 if($('month'))return;const tabs=$('tabs');if(!tabs)return;
 const s=document.createElement('section');s.className='band';s.id='month';s.hidden=true;
 s.innerHTML='<div class="wrap"><div id="welcome" hidden></div><div class="mhead"><h2 id="mTitle"></h2><p class="note" id="mSub"></p></div><div class="mgrid3" id="mCards"></div><div class="card" style="margin-top:14px"><h3>這個月的小劇本</h3><p class="note">做到一項就勾一項，存在你這台裝置裡。下個月回來，會換成新的劇本，也看得到你一路點亮的星星。</p><ul class="script" id="mScript"></ul><div class="trail" id="mTrail" aria-label="過去幾個月的完成狀況"></div><p class="note" style="margin-top:12px">把這一頁加入書籤或手機主畫面，每個月初回來看一次。</p></div></div>';
 tabs.before(s)}
function renderMonth(){
 const{N,base}=W8;if(!N)return;buildMonth();const now=new Date(),A=window.Astronomy,bs=sgn(base),key=ym(now);
 const hs=l=>(sgn(l)-bs+12)%12;const sunNow=AC.natal(now,0,0).Sun,sh=hs(sunNow);
 $('mTitle').textContent=`${now.getMonth()+1} 月，你的星空`;
 $('mSub').textContent='每個月依真實星空自動更新，不用等誰發新版。';
 const ph=phases(now);const fmt=d=>`${d.getMonth()+1}/${d.getDate()}`;
 let cards=`<div class="card"><p class="note">這陣子太陽照在</p><p class="big">第 ${sh+1} 宮</p><p><b class="good">${HOUSES[sh]}</b><br>這段時間，這件事會比較容易被你看見，也比較想動手處理。</p></div>`;
 ph.slice(0,2).forEach(p=>{const h=hs(p.lon);cards+=`<div class="card"><p class="note">${fmt(p.date)} ${p.n}・${ZNm[sgn(p.lon)]}座</p><p class="phase" aria-hidden="true">${p.ic}</p><p><b>落在你的第 ${h+1} 宮</b>（${HOUSES[h]}）<br>${p.n==='新月'?'適合在這件事上許一個小願，開始一個新習慣。':'適合回頭看看這件事有了什麼成果，放下不需要的。'}</p></div>`});
 $('mCards').innerHTML=cards;
 const nm=ph.find(p=>p.n==='新月'),fm=ph.find(p=>p.n==='滿月');
 const items=[ACT[sh],nm?`${fmt(nm.date)} 新月那天，寫下一個跟「${HOUSES[hs(nm.lon)].split('、')[0]}」有關的小願望。`:'寫下這個月想開始的一件小事。',fm?`${fmt(fm.date)} 滿月那天，回頭看看這個月做到了什麼，寫下一句謝謝自己。`:'月底回頭看看這個月做到了什麼，寫下一句謝謝自己。'];
 const all=mload(),cur=all[key]||[];
 $('mScript').innerHTML=items.map((t,i)=>`<li><input type="checkbox" id="ms${i}" ${cur[i]?'checked':''}><label for="ms${i}">${esc(t)}</label></li>`).join('');
 $('mScript').querySelectorAll('input').forEach((c,i)=>c.addEventListener('change',()=>{const o=mload();o[key]=o[key]||[];o[key][i]=c.checked;msave(o);trail()}));
 trail();$('month').hidden=false}
function trail(){const o=mload(),now=new Date();let h='';for(let k=5;k>=0;k--){const d=new Date(now.getFullYear(),now.getMonth()-k,1),v=(o[ym(d)]||[]).filter(Boolean).length;h+=`<span><b class="${v>=3?'lit':v>0?'half':''}"></b>${d.getMonth()+1}月</span>`}$('mTrail').innerHTML=h}

/* 記住我的盤：只存在這台裝置，下次打開直接看到 */
const MEKEY='sky-me';
function buildRemember(){const f=$('f');if(!f||$('rem'))return;const btn=f.querySelector('button[type=submit]');
 const l=document.createElement('label');l.className='chk remember';l.innerHTML='<input type="checkbox" id="rem" checked>記住我的盤（只存在這台裝置，下次打開直接看到）';btn.before(l);
 f.addEventListener('submit',()=>{if($('rem').checked){const g=f.querySelector('input[name=g]:checked');try{localStorage.setItem(MEKEY,JSON.stringify({d:$('d').value,t:$('t').value,c:$('city').value,nt:$('nt').checked,g:g?g.value:'0'}))}catch(e){}}else{try{localStorage.removeItem(MEKEY)}catch(e){}}},true)}
function restore(){let me=null;try{me=JSON.parse(localStorage.getItem(MEKEY))}catch(e){}if(!me||!me.d||typeof window.run!=='function')return false;
 $('d').value=me.d;if(me.t)$('t').value=me.t;if(me.c!=null)$('city').value=me.c;$('nt').checked=!!me.nt;$('t').disabled=!!me.nt;const g=document.querySelector(`#f input[name=g][value="${me.g}"]`);if(g)g.checked=true;
 try{window.run()}catch(e){console.error(e);return false}
 const w=$('welcome');if(w){w.hidden=false;w.innerHTML=`<span>歡迎回來 ✦ 已經幫你打開 ${esc(me.d.replace(/-/g,'/'))} 的盤。</span><button type="button" id="forget">不是我／清除我的資料</button>`;
  $('forget').onclick=()=>{try{localStorage.removeItem(MEKEY);localStorage.removeItem(MKEY);localStorage.removeItem(GKEY)}catch(e){}w.innerHTML='<span>已經清除，這台裝置不再記得你的生日與打卡。</span>'}}
 return true}


/* ---------- 天賦設定：12 題、一題一題走（原創題目，帶入使用者自己的盤） ---------- */
const GKEY='sky-gift';
function gload(){try{return JSON.parse(localStorage.getItem(GKEY))||{}}catch(e){return{}}}
function gsave(o){try{localStorage.setItem(GKEY,JSON.stringify(o))}catch(e){}}
let GI=0,GQ=[];
function gctx(){const{N,base}=W8,bs=sgn(base),hsg=h=>ZNm[(bs+h)%12],hof=l=>(sgn(l)-bs+12)%12;
 const resT=flat(document.querySelector('#res .card'))||'',dm=(resT.match(/你的本命：\s*(\S+)/)||[])[1]||'';
 const hdT=flat(document.querySelector('#hdTop .card'))||'',hd=(hdT.split(' ')[1])||'';
 const kw=l=>ZKw?ZKw[sgn(l)]:'';
 return{N,hsg,hof,dm,hd,kw}}
const RUL=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
function lord(c,h){const sg=(sgn(W8.base)+h)%12,b=RUL[sg],p=PL.find(x=>x[0]===b),lh=c.hof(c.N[b]);return ` 這個房間的房東是${p[2]}，住在你的第 ${lh+1} 宮（${HOUSES[lh]}）${lh===h?'，回到自己家，特別自在':'，所以這兩件事在你身上是連在一起的'}。`}
function gbuild(){const c=gctx(),N=c.N;if(!N)return[];
 return[
 ['你本來就會的','天賦',`別人最常因為什麼事來找你幫忙，或來問你意見？`,c.dm?`八字裡你是「${c.dm}」，這是你最自然的樣子。`:'想想朋友、家人、同事最常來問你的事。',['怎麼搭衣服','找好用的東西','聽他們說心事']],
 ['你本來就會的','天賦',`小時候不用人教，你就很自然會做、做得比別人好的事是什麼？`,`太陽在${ZNm[sgn(N.Sun)]}座：${c.kw(N.Sun)}。`,['畫畫','照顧比自己小的人','說故事']],
 ['你本來就會的','天賦',`做什麼事的時候，你會忘記時間？`,c.hd?`人類圖說你是「${c.hd}」，這個答案就是你的能量開關。`:'那種一抬頭發現天黑了的時刻。',['整理東西','研究一個新工具','剪影片']],
 ['你本來就會的','天賦',`你花錢最捨得、而且從來不後悔的是哪一類？`,`你的第 2 宮（價值感）是${c.hsg(1)}座。花錢的地方，藏著你真正重視的事。`+lord(c,1),['學習課程','好的保養品','跟家人出去玩']],
 ['讓你發光的','熱情',`如果不用考慮賺錢，你最想創作、分享的是什麼？`,`第 5 宮（玩樂與創作）是${c.hsg(4)}座。`+lord(c,4),['生活小物','孩子的成長','好吃的店']],
 ['讓你發光的','熱情',`什麼時候，你會覺得自己被理解、很安心？`,`月亮在${ZNm[sgn(N.Moon)]}座：${c.kw(N.Moon)}。這是你內在需要被照顧的方式。`,['有人好好聽我說完','一個人安靜的早晨','家裡乾乾淨淨的時候']],
 ['讓你發光的','熱情',`你覺得最美的一個畫面，或一樣東西，是什麼？`,`金星在${ZNm[sgn(N.Venus)]}座，是你的審美雷達。`,['清晨的光','一張乾淨的桌子','手寫卡片']],
 ['讓你發光的','熱情',`最近一次你衝動去做、而且做得很開心的事是什麼？`,`火星在${ZNm[sgn(N.Mars)]}座，是你的行動力長的樣子。`,['報名一堂課','發了一支影片','重新布置房間']],
 ['你想給世界的','方向',`你希望別人提到你時，會說「他是那個＿＿的人」？`,`第 10 宮（事業與名聲）是${c.hsg(9)}座。`+lord(c,9),['很會挑好物','讓人安心','把複雜變簡單']],
 ['你想給世界的','方向',`你想跟什麼樣的人，一起做什麼事？`,`第 11 宮（社群與夢想）是${c.hsg(10)}座。`+lord(c,10),['一群媽媽一起成長','跟同業交流','帶新手入門']],
 ['你想給世界的','方向',`你曾經最卡、但後來走過來的一件事是什麼？`,`土星在你的第 ${c.hof(N.Saturn)+1} 宮（${HOUSES[c.hof(N.Saturn)]}），那是你的功課。走過的路，就是你最能教別人的東西。`,['從零開始學一個技能','離開舒適圈','一邊帶孩子一邊工作']],
 ['你想給世界的','方向',`一年後，那個已經在發光的你，正在做什麼？`,`木星在你的第 ${c.hof(N.Jupiter)+1} 宮（${HOUSES[c.hof(N.Jupiter)]}），是你最容易被幸運眷顧的地方。`,['有自己的小品牌','開了第一堂課','每天固定創作']]
 ]}
function buildGift(){
 if($('gift'))return;const tabs=$('tabs'),hdp=$('hdp');if(!tabs||!hdp)return;
 const b=document.createElement('button');b.setAttribute('role','tab');b.dataset.t='gift';b.setAttribute('aria-selected','false');b.textContent='天賦設定';
 tabs.appendChild(b);
 b.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(e=>e.hidden=e.dataset.tab!=='gift');tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));gshow()});
 const s=document.createElement('section');s.className='band';s.id='gift';s.dataset.tab='gift';s.hidden=true;
 s.innerHTML=`<div class="wrap"><h2>你的天賦設定</h2><p class="note">12 個小問題，一題一題慢慢回答。每一題都帶著你自己的盤當提示，答案只存在這台裝置。答完會整理成一張「天賦設定卡」，也可以帶去 AI 幫你寫成完整的說明書。</p><div class="gq"><div class="stars" id="gStars" aria-label="答題進度"></div><div class="card" id="gCard"></div></div></div>`;
 hdp.after(s)}
function gshow(){GQ=gbuild();if(!GQ.length)return;const o=gload();
 const done=i=>!!((o[i]&&o[i].trim())||o['ai'+i]);
 $('gStars').innerHTML=GQ.map((q,i)=>(i&&i%4===0?'<i></i>':'')+`<button type="button" aria-label="第 ${i+1} 題" class="${done(i)?'done':''} ${i===GI?'cur':''}" data-i="${i}"></button>`).join('')+`<button type="button" aria-label="看天賦設定卡" class="${GI===12?'cur':''}" data-i="12" style="background:none;width:auto;height:auto;font-size:13px;color:var(--gold)">✦ 設定卡</button>`;
 $('gStars').querySelectorAll('button').forEach(x=>x.onclick=()=>{GI=+x.dataset.i;gshow()});
 if(GI>=12){gresult(o);return}
 const q=GQ[GI];
 $('gCard').innerHTML=`<div class="gq-ch">${q[0]}・${q[1]}　${GI+1} / 12</div><p class="gq-q">${esc(q[2])}</p><p class="gq-hint">${esc(q[3])}</p><textarea id="gA" maxlength="400" placeholder="想到什麼就寫什麼，一句話也可以">${esc(o[GI]||'')}</textarea><div class="ex"><span class="note" style="font-size:13px">例如：</span>${q[4].map(e=>`<button type="button">${esc(e)}</button>`).join('')}</div><label class="chk" style="margin-top:12px;display:flex;gap:8px;align-items:center;font-size:14px"><input type="checkbox" id="gAIq" ${o['ai'+GI]?'checked':''} style="width:18px;height:18px;accent-color:var(--aqua)">想不到也沒關係，這題交給 AI 幫我想</label><div class="nav"><button type="button" class="ghost" id="gPrev" ${GI?'':'disabled'}>上一題</button><button type="button" id="gNext">${GI===11?'完成，看我的設定卡 ✦':'下一題'}</button></div>`;
 const ta=$('gA');ta.addEventListener('input',()=>{const o2=gload();o2[GI]=ta.value;gsave(o2);const st=$('gStars').querySelector(`[data-i="${GI}"]`);if(st)st.classList.toggle('done',!!ta.value.trim())});
 $('gAIq').addEventListener('change',e=>{const o2=gload();o2['ai'+GI]=e.target.checked;gsave(o2);const st=$('gStars').querySelector(`[data-i="${GI}"]`);if(st)st.classList.toggle('done',e.target.checked||!!ta.value.trim())});
 $('gCard').querySelectorAll('.ex button').forEach(x=>x.onclick=()=>{ta.value=(ta.value.trim()?ta.value.trim()+'、':'')+x.textContent;ta.dispatchEvent(new Event('input'))});
 $('gPrev').onclick=()=>{GI=Math.max(0,GI-1);gshow()};$('gNext').onclick=()=>{GI++;gshow();$('gift').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}}
function gresult(o){const c=gctx(),N=c.N;const n=GQ.filter((q,i)=>(o[i]&&o[i].trim())||o['ai'+i]).length;const aiN=GQ.filter((q,i)=>o['ai'+i]&&!(o[i]&&o[i].trim())).length;
 const part=(ch,from)=>{const b=GQ.slice(from,from+4).map((q,i)=>o[from+i]&&o[from+i].trim()?`<p><span class="kw">${esc(q[2])}</span><br><span class="ans">${esc(o[from+i].trim())}</span></p>`:'').join('');return b?`<h3>${ch}</h3>`+b:''};
 $('gCard').innerHTML=`<div class="result"><div class="gq-ch">天賦設定卡・已點亮 ${n} / 12 顆星</div><p class="gq-q">你的天賦，其實早就寫在你每天做的事裡。</p><p class="note">盤的關鍵字：${esc([c.dm&&'八字 '+c.dm,'太陽'+ZNm[sgn(N.Sun)]+'座','月亮'+ZNm[sgn(N.Moon)]+'座',W8.noT?'':'上升'+ZNm[sgn(N.asc)]+'座',c.hd&&'人類圖 '+c.hd].filter(Boolean).join('・'))}</p>${part('你本來就會的',0)}${part('讓你發光的',4)}${part('你想給世界的',8)}${aiN?`<p class="note">有 ${aiN} 題你勾了交給 AI，按下面的按鈕，AI 會幫你一起想。</p>`:''}${n?'':'<p>還沒有答案喔，點上面的星星回去回答幾題吧。</p>'}<div class="nav"><button type="button" class="ghost" id="gBack">回去改答案</button><button type="button" id="gAI">帶去 AI，幫我寫成天賦說明書</button></div></div>`;
 $('gBack').onclick=()=>{GI=0;gshow()};
 $('gAI').onclick=()=>{const box=$('aiTalk');if(!box)return;box.querySelectorAll('#aiOpts input').forEach(i=>i.checked=['gift','bazi','astro','hd'].includes(i.value));const q=$('aiQ');if(q&&!q.value)q.value='請根據我的盤和我的天賦問答，幫我寫一份「天賦說明書」：我的天賦是什麼、適合用什麼方式分享或變成作品、要小心的卡點，以及這個月可以開始的第一步。';$('aiPre').textContent=prompt();box.scrollIntoView({behavior:reduce?'auto':'smooth'})}}

/* ---------- 接上原本的排盤 ---------- */
function after(u,c,noT){try{const N=AC.natal(u,c[1],c[2]);drawWheel(N,noT)}catch(e){console.error(e)}
 buildAI();buildGift();if($('gift')&&!$('gift').hidden)gshow();const s=$('aiTalk');if(s)s.hidden=false;try{renderMonth()}catch(e){console.error(e)}}
window.skyAfter=function(u,c,noT,ex){if(ex&&ex.ZK&&ex.ZK.length===12)ZKw=ex.ZK;after(u,c,noT)};
buildRemember();
if(!restore()&&typeof window.run==='function'&&window.Solar&&window.Astronomy){try{window.run()}catch(e){console.error(e)}}
})();
