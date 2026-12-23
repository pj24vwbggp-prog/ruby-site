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
h1,h2,h3,.big,.tabs button,.pil .ch,.yb .gz,.mc .h b,.chip b,#skyIntro h2,#skyIntro p,.gq-q,.gq-hint,.gq-ch,.note,label,button,.cta,.room .tag,.room li,.room p,#month .card p,.sum,.lead,.wlegend,#skyMusic,#welcome,.lockbox,.ex button,.src{font-family:"LXGW WenKai TC","Noto Serif TC",serif!important}
.note,.gq-hint{font-size:15px!important}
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

#gift .gopts{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 4px}
#gift .gopt{background:transparent!important;color:var(--ink)!important;border:1px solid var(--line)!important;padding:10px 18px!important;font-weight:500;letter-spacing:.04em;font-size:15px}
#gift .gopt[aria-pressed="true"]{border-color:var(--aqua)!important;background:rgba(143,214,210,.12)!important}
#gift .result ul,#gift .result ol{padding-left:1.2em;line-height:1.85}
#gift .result li{margin:6px 0}
#gift .src{display:inline-block;font-size:12px;color:#1a1430;background:var(--gold);border-radius:999px;padding:1px 8px;margin-right:6px;vertical-align:1px}
#gift .result h3{margin-top:24px}
/* ===== 晨曦星河：內頁改淺色（入口保留夜空） ===== */
:root{color-scheme:light;--bg:#fbf7fa;--bg2:rgba(255,255,255,.72);--ink:#3b3050;--mute:#7a6f8c;--line:#e7dcee;--sand:#c09356;--gold:#b48546;--hair:rgba(180,133,70,.26);--rose:#d4728f;--aqua:#3f9c97;--wood:#4b8c5c;--fire:#cf634d;--earth:#b48546;--metal:#8f8063;--water:#4680b6}
body{background:radial-gradient(80% 55% at 12% 0%,#efe2fb 0%,rgba(239,226,251,0) 60%),radial-gradient(70% 50% at 96% 6%,#ffe8df 0%,rgba(255,232,223,0) 60%),radial-gradient(90% 60% at 50% 100%,#dff2ef 0%,rgba(223,242,239,0) 65%),#fbf7fa!important;background-attachment:fixed!important;background-repeat:no-repeat!important;min-height:100vh;color:var(--ink)!important}
html{background:#fbf7fa}
#cosmos{display:none!important}
h1{background:linear-gradient(120deg,#7d5aa8 10%,#c48a5e 90%)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
h2{color:#4a3a66}
h3{color:var(--gold)!important}
.card{background:rgba(255,255,255,.74)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 12px 36px rgba(140,110,170,.14)!important;border-color:rgba(190,160,210,.35)!important}
.card::after{border-color:rgba(180,133,70,.12)!important}
.pil{background:linear-gradient(180deg,#ffffff,#f6eefa)!important;outline-color:rgba(180,133,70,.15)!important;box-shadow:0 8px 24px rgba(140,110,170,.12)}
.pil.me{background:linear-gradient(180deg,#fff3dd,#fbeef3)!important}
.pil .ch{text-shadow:none!important}
.yb,.mc,.dy,.yr,.chip,#go .go-o{background:rgba(255,255,255,.62)!important}
.yb[aria-pressed=true],.chip.on,.dy.now{background:#fff4e2!important}
input,select,textarea{background:#fff!important;color:var(--ink)!important;border-color:#e2d6ea!important}
button{background:linear-gradient(90deg,#f2d8a6,#f4c4d1)!important;color:#3b3050!important}
.tc,#welcome button,#gift .ex button,#go .go-o{background:transparent!important}
#gift .stars button{background:#e7dcee!important}
#gift .stars button.done{background:#d9b47e!important}
#gift .stars button[data-i]:last-child{background:none!important}
#go .go-o[aria-pressed="true"]{background:#fbe6ee!important}
.tabs{background:rgba(255,255,255,.82)!important;border-color:rgba(190,160,210,.35)!important}
.tabs button{background:transparent!important;color:var(--mute)!important}
.tabs button[aria-selected=true]{background:linear-gradient(90deg,#f2d8a6,#f4c4d1)!important;color:#3b3050!important}
.seg label{color:var(--ink)!important}
.seg label:has(input:checked){background:#fff4e2!important}
.cta{color:#3b3050!important;background:linear-gradient(90deg,#bfe7e2,#f4c4d1)!important}
.glyph{text-shadow:none!important}
th,td{border-bottom-color:rgba(180,133,70,.18)!important}
#aiTalk pre{background:#f6f0f8!important}
#skyMusic{background:rgba(255,255,255,.86)!important;color:#3b3050!important;border-color:rgba(180,133,70,.45)!important;box-shadow:0 6px 24px rgba(140,110,170,.2)!important}
.gq-q{color:#3b3050!important}
#gift .gopt{color:var(--ink)!important}
#month .trail b.lit{box-shadow:0 0 8px #e9c98f}

/* 小圖示：圓圓的粉彩底 */
.ic{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;flex:none;vertical-align:middle;margin-right:10px}
.ic svg{width:25px;height:25px}
h2 .ic{margin-right:4px}
.tabs .ic{width:22px;height:22px;margin-right:6px;background:none!important}
.tabs .ic svg{width:17px;height:17px}
.ic.p{background:#f6e3ec;color:#c9658a}.ic.b{background:#e2ecf6;color:#4f7fb0}.ic.t{background:#f5eadb;color:#a87b3e}.ic.s{background:#e1f1ec;color:#3f8c7c}.ic.l{background:#ece4f7;color:#7d5aa8}

/* 付費內容：模糊預覽 */
.lockbox{position:relative;margin-top:22px;border-radius:24px;overflow:hidden;border:1px solid rgba(212,114,143,.35)}
.lockbox .blur{filter:blur(6px);user-select:none;pointer-events:none;padding:22px 24px;opacity:.85}
.lockbox .blur p{margin:0 0 10px}
.lockbox .over{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:20px;background:linear-gradient(180deg,rgba(255,255,255,.15),rgba(255,255,255,.75) 55%)}
.lockbox .over b{display:block;font-family:"LXGW WenKai TC",serif;font-size:21px;margin:8px 0 4px;color:#4a3a66}
.lockbox .over p{margin:0 0 12px;color:var(--mute);font-size:14px}

/* ===== 2026-12-23 星空神秘版：Ruby 要整頁深紫星空背景（蓋過上面的晨曦淺色） ===== */
:root{color-scheme:dark;--bg:#140f26;--bg2:rgba(30,22,54,.72);--ink:#f3ecf9;--mute:#c3b6d6;--line:rgba(227,196,143,.22);--sand:#e3c48f;--gold:#e8c68a;--hair:rgba(227,196,143,.3);--rose:#eaa2b5;--aqua:#8fd6d2;--wood:#8fc79a;--fire:#ef9a86;--earth:#e3c48f;--metal:#ece5d2;--water:#8bbbe6}
html{background:#140f26}
body{background:radial-gradient(90% 60% at 85% 0%,#4a3170 0%,rgba(74,49,112,0) 60%),radial-gradient(70% 50% at 0% 30%,#2b1d52 0%,rgba(43,29,82,0) 65%),radial-gradient(90% 60% at 50% 100%,#2a1838 0%,rgba(42,24,56,0) 70%),#140f26!important;color:var(--ink)!important}
h1{background:linear-gradient(180deg,#fff6e4 15%,#e3c48f 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
h2{color:#f6ead2}
h3{color:var(--gold)!important}
.card{background:rgba(26,19,48,.66)!important;border-color:rgba(227,196,143,.28)!important;box-shadow:0 16px 40px rgba(0,0,0,.35)!important}
.card::after{border-color:rgba(227,196,143,.14)!important}
.pil{background:linear-gradient(180deg,rgba(60,42,100,.7),rgba(20,15,38,.7))!important;outline-color:rgba(227,196,143,.18)!important;box-shadow:none}
.pil.me{background:linear-gradient(180deg,rgba(227,196,143,.24),rgba(20,15,38,.6))!important}
.yb,.mc,.dy,.yr,.chip,#go .go-o{background:rgba(24,18,46,.6)!important;color:var(--ink)!important}
.yb[aria-pressed=true],.chip.on,.dy.now{background:rgba(227,196,143,.14)!important}
input,select,textarea{background:rgba(10,8,24,.6)!important;color:var(--ink)!important;border-color:rgba(227,196,143,.3)!important}
button{background:linear-gradient(90deg,#e8c68a,#f3dcb0)!important;color:#1d1433!important}
.tc,#welcome button,#gift .ex button,#go .go-o{background:transparent!important}
#gift .stars button{background:rgba(227,196,143,.2)!important}
#gift .stars button.done{background:#e3c48f!important}
#go .go-o[aria-pressed="true"]{background:rgba(234,162,181,.18)!important}
.tabs{background:rgba(16,12,32,.86)!important;border-color:rgba(227,196,143,.25)!important}
.tabs button{background:transparent!important;color:var(--mute)!important}
.tabs button[aria-selected=true]{background:linear-gradient(90deg,#e8c68a,#f3dcb0)!important;color:#1d1433!important}
.seg label{color:var(--ink)!important}
.seg label:has(input:checked){background:rgba(227,196,143,.16)!important}
.cta{color:#1d1433!important;background:linear-gradient(90deg,#e8c68a,#eaa2b5)!important}
th,td{border-bottom-color:rgba(227,196,143,.2)!important}
#aiTalk pre{background:rgba(10,8,24,.6)!important;color:var(--ink)}
#skyMusic{background:rgba(26,19,48,.9)!important;color:#f3ecf9!important;border-color:rgba(227,196,143,.45)!important}
.gq-q{color:#f3ecf9!important}
#gift .gopt{color:var(--ink)!important}
.ic.p{background:rgba(234,162,181,.16);color:#f3b6c9}.ic.b{background:rgba(139,187,230,.16);color:#a9cdf0}.ic.t{background:rgba(227,196,143,.16);color:#ecd09e}.ic.s{background:rgba(143,214,210,.16);color:#a6e2dd}.ic.l{background:rgba(185,155,230,.18);color:#cdb6f2}
.lockbox{border-color:rgba(227,196,143,.35)}
.lockbox .over{background:linear-gradient(180deg,rgba(20,15,38,.1),rgba(20,15,38,.85) 55%)}
.lockbox .over b{color:#f6ead2}
a{color:#f3cf9a}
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


/* ---------- 晨曦星河：淺色背景上的神秘動畫（原創 canvas） ---------- */
(function dawnSky(){
 const cv=document.createElement('canvas');cv.id='dawnSky';cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:0;pointer-events:none;display:block';
 const ref=document.getElementById('cosmos');(ref&&ref.parentNode?ref.parentNode.insertBefore(cv,ref):document.body.prepend(cv));
 const x=cv.getContext('2d');let W,H,D,stars=[],orbs=[],mets=[],t0=0,next=2500,moon;
 const COL=['#c9a46a','#b59ad6','#e29ab0','#7fc4be','#d8b37a'];
 function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);
  stars=Array.from({length:Math.round(W*H/9000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.4,p:Math.random()*6.28,s:.5+Math.random()*1.5,c:COL[Math.floor(Math.random()*COL.length)],big:Math.random()<.08}));
  orbs=[['rgba(190,160,235,',.32],['rgba(255,190,200,',.28],['rgba(150,215,210,',.26],['rgba(250,215,160,',.22]].map(([c,a],i)=>({c,a,x:Math.random()*W,y:Math.random()*H,r:(.35+Math.random()*.25)*Math.max(W,H),vx:(Math.random()-.5)*.012,vy:(Math.random()-.5)*.008,ph:i*1.7}));
  moon={x:W*(W>760?.86:.82),y:W>760?H*.16:70,r:Math.max(26,Math.min(W,H)*.05)};
  const S=moon.r*3,mc=document.createElement('canvas');mc.width=S*D;mc.height=S*D;const q=mc.getContext('2d');q.scale(D,D);const c0=S/2,r=moon.r;
  const mg=q.createLinearGradient(c0-r,c0-r,c0+r,c0+r);mg.addColorStop(0,'#fff6e6');mg.addColorStop(1,'#ecc996');q.shadowColor='rgba(225,180,120,.7)';q.shadowBlur=16;q.fillStyle=mg;q.beginPath();q.arc(c0,c0,r,0,6.283);q.fill();
  q.shadowBlur=0;q.globalCompositeOperation='destination-out';q.beginPath();q.arc(c0+r*.48,c0-r*.22,r*.9,0,6.283);q.fill();moon.c=mc}
 function sparkle(sx,sy,r,a,c){x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.moveTo(sx,sy-r*4);x.quadraticCurveTo(sx,sy,sx+r*4,sy);x.quadraticCurveTo(sx,sy,sx,sy+r*4);x.quadraticCurveTo(sx,sy,sx-r*4,sy);x.quadraticCurveTo(sx,sy,sx,sy-r*4);x.fill()}
 function frame(t){const dt=Math.min(t-t0,50);t0=t;x.clearRect(0,0,W,H);
  // 流動極光
  for(const o of orbs){o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<-o.r)o.x=W+o.r;if(o.x>W+o.r)o.x=-o.r;if(o.y<-o.r)o.y=H+o.r;if(o.y>H+o.r)o.y=-o.r;
   const a=o.a*(.75+.25*Math.sin(t/4000+o.ph)),g=x.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);g.addColorStop(0,o.c+a+')');g.addColorStop(1,o.c+'0)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(0,0,W,H)}
  // 慢慢轉的星座環
  const R=Math.min(W,H)*.42,cx=W*.5,cy=H*.55,rot=t/90000;x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=.22;x.strokeStyle='#e3c48f';x.lineWidth=1;
  x.beginPath();x.arc(0,0,R,0,6.283);x.stroke();x.setLineDash([2,8]);x.beginPath();x.arc(0,0,R*.86,0,6.283);x.stroke();x.setLineDash([]);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(Math.cos(a)*R*.86,Math.sin(a)*R*.86);x.lineTo(Math.cos(a)*R,Math.sin(a)*R);x.stroke();
   x.globalAlpha=.3;x.fillStyle='#cdb6f2';x.font=`${Math.round(R*.07)}px "Apple Symbols","Segoe UI Symbol",serif`;x.textAlign='center';x.textBaseline='middle';const b=a+Math.PI/12;x.fillText('♈♉♊♋♌♍♎♏♐♑♒♓'[i]+'︎',Math.cos(b)*R*.93,Math.sin(b)*R*.93);x.globalAlpha=.16}
  x.restore();
  // 月亮（淡淡的珍珠色）
  const m=moon;
  if(m.c)x.drawImage(m.c,m.x-m.r*1.5,m.y-m.r*1.5,m.r*3,m.r*3);
  // 星光
  for(const s of stars){const a=.25+.75*Math.abs(Math.sin(s.p+t/1000*s.s*.6));if(s.big)sparkle(s.x,s.y,s.r*.9,a*.8,s.c);else{x.globalAlpha=a*.8;x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill()}}
  // 流星
  next-=dt;if(next<=0){const L=Math.random()<.5,sp=7+Math.random()*5,a=L?.5+Math.random()*.3:Math.PI-.5-Math.random()*.3;mets.push({x:L?Math.random()*W*.5:W*(.5+Math.random()*.5),y:Math.random()*H*.4,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:0,max:60+Math.random()*30,len:110+Math.random()*90});next=3500+Math.random()*5000}
  mets=mets.filter(mt=>{mt.life+=dt/16;mt.x+=mt.vx*dt/16;mt.y+=mt.vy*dt/16;const k=Math.sin(Math.PI*mt.life/mt.max),sp=Math.hypot(mt.vx,mt.vy),tx=mt.x-mt.vx/sp*mt.len,ty=mt.y-mt.vy/sp*mt.len,g=x.createLinearGradient(mt.x,mt.y,tx,ty);
   g.addColorStop(0,`rgba(214,160,90,${.9*k})`);g.addColorStop(.35,`rgba(181,154,214,${.5*k})`);g.addColorStop(1,'rgba(181,154,214,0)');x.globalAlpha=1;x.strokeStyle=g;x.lineWidth=1.6;x.beginPath();x.moveTo(mt.x,mt.y);x.lineTo(tx,ty);x.stroke();sparkle(mt.x,mt.y,1.1,k,'#e0b070');return mt.life<mt.max});
  x.globalAlpha=1;if(!reduce)requestAnimationFrame(frame)}
 size();addEventListener('resize',size);if(reduce)frame(0);else requestAnimationFrame(tt=>{t0=tt;frame(tt)});
})();

/* ---------- 開場星空（同一次瀏覽只出現一次） ---------- */
(function intro(){
 let seen=false;try{seen=sessionStorage.getItem('sky-intro')==='1'}catch(e){}
 if(seen||reduce||location.hash==='#nointro')return;
 try{sessionStorage.setItem('sky-intro','1')}catch(e){}
 const el=document.createElement('div');el.id='skyIntro';el.setAttribute('role','dialog');el.setAttribute('aria-label','歡迎來到人生使用說明書');
 el.innerHTML='<canvas aria-hidden="true"></canvas><div class="in"><div class="eyebrow">MAKE YOUR OWN UNIVERSE</div><h2>造自己的宇宙</h2><p>把生日交給星空，<br>慢慢看見那個本來就發著光的自己。</p><p class="q">「我們是宇宙認識自己的一種方式。」<span>We are a way for the cosmos to know itself.<br>— 卡爾・薩根 Carl Sagan《Cosmos》</span></p><div class="btns"><button type="button" data-m="1">進入星空 ✦</button></div><small>伴著原創療癒音樂，想安靜時可以在右下角關掉</small></div>';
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
 let h='<defs><radialGradient id="wcore"><stop offset="0" stop-color="#e3c48f" stop-opacity=".55"/><stop offset="1" stop-color="#e3c48f" stop-opacity="0"/></radialGradient><radialGradient id="wbg"><stop offset="0" stop-color="#352a63"/><stop offset=".9" stop-color="#1c1738"/><stop offset="1" stop-color="#1c1738" stop-opacity="0"/></radialGradient></defs>';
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
 if(!noT){const[ax,ay]=P(214,180);h+=`<line x1="${ax}" y1="${ay}" x2="${-ax}" y2="${-ay}" stroke="#e3c48f" stroke-opacity=".35" stroke-dasharray="2 4"/><text x="${ax-4}" y="${ay-8}" font-size="10" fill="var(--gold)" text-anchor="start">上升</text>`;
  const am=A(N.mc),[mx,my]=P(214,am),[mx2,my2]=P(100,am);h+=`<line x1="${mx}" y1="${my}" x2="${mx2}" y2="${my2}" stroke="#e3c48f" stroke-opacity=".3" stroke-dasharray="2 4"/><text x="${mx}" y="${my-6}" font-size="10" fill="var(--gold)" text-anchor="middle">天頂</text>`}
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
<details style="margin-top:12px"><summary>要 AI 回答的 15 題（可以勾選）</summary><div id="aiQs"></div></details>
<p id="aiMsg" role="status"></p>
<details><summary>先看看會複製什麼</summary><pre id="aiPre"></pre></details></div></div>`;
 after.after(s);
 s.querySelectorAll('#aiOpts input,#aiQ').forEach(i=>i.addEventListener('input',()=>{$('aiPre').textContent=prompt()}));
 s.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{buildQPick();$('aiPre').textContent=prompt()}));
 s.querySelectorAll('.acts button').forEach(b=>b.addEventListener('click',()=>send(b.dataset.go)))}

function flat(el){if(!el)return'';const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const a=[];let n;while(n=w.nextNode()){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t)a.push(t)}return a.join(' ').replace(/︎/g,'')}
function rows(sel){return[...document.querySelectorAll(sel)].map(flat).filter(Boolean).map(t=>'・'+t).join('\n')}
const AQS=[
['天賦','我身上有哪些「我覺得理所當然、別人卻覺得很難」的能力？我為什麼容易忽略它們？','第 1、3、5、10 宮與宮主星，太陽、水星；八字日主'],
['天賦','我的安全感和自我價值，建立在什麼上面？什麼時候最容易覺得自己不夠好？','第 2、4 宮，月亮、土星；八字身強身弱'],
['天賦','我適合用什麼方式學習，知識才會真的變成我的？','第 3、9 宮，水星、木星；人類圖人生角色'],
['天賦','我的能力可以先用什麼「小規模」的方式，變成作品或多一份收入？','第 2、5、10 宮與宮主星，金星；八字財星與大運'],
['熱情','什麼樣的環境、節奏和人，最能把我的創造力打開？','第 5、11 宮，月亮、金星、火星；人類圖類型'],
['熱情','我怎麼分辨自己是真的喜歡，還是只是想被肯定？','第 5、10、11 宮，太陽、月亮'],
['熱情','為什麼我常常想得很多、卻卡在開始？第一步可以怎麼跨？','火星、土星、第 6 宮；人類圖內在權威'],
['熱情','我累的時候，用什麼方式充電最有效？','月亮、第 4、12 宮；八字喜用五行'],
['方向','我走過的哪些經驗，最值得整理成幫助別人的內容？','第 9、10 宮，土星所在宮位，木星'],
['方向','我比較適合一個人做、找夥伴一起做，還是帶一個小社群？','第 7、11 宮，人類圖類型與定義'],
['方向','如果不用金錢和成就來衡量，我真正想過的是什麼樣的生活？','第 4、9、10 宮，月亮、太陽'],
['方向','方向還不確定時，我可以先試哪三件小事？每件怎麼看出適不適合？','第 6、10 宮與宮主星，太陽、土星'],
['平衡','在家人、伴侶、工作之間，我最容易在哪裡失去平衡？可以怎麼調整？','第 4、7、10 宮，月亮、金星；八字夫妻宮'],
['時機','依我的八字大運和今年流年，這一年適合把力氣放在哪裡？要留意什麼？','八字大運、流年；不預測具體事件'],
['時機','依照這個月的星空（太陽、新月、滿月落在我第幾宮），這個月可以怎麼安排一個小目標？','頁面上的「這個月的星空」']];
const DOM_={Sun:[4],Moon:[3],Mercury:[2,5],Venus:[1,6],Mars:[0,7],Jupiter:[8,11],Saturn:[9,10]},EXA={Sun:0,Moon:1,Mercury:5,Venus:11,Mars:9,Jupiter:3,Saturn:6};
function dign(b,s){if(!DOM_[b])return'';if(DOM_[b].includes(s))return'（入廟）';if(EXA[b]===s)return'（擢升）';if(DOM_[b].some(d=>(d+6)%12===s))return'（落陷）';if((EXA[b]+6)%12===s)return'（失勢）';return''}
function chartText(){const N=W8.N;if(!N)return'';const bs=sgn(W8.base),hof=l=>(sgn(l)-bs+12)%12,L=[];
 L.push(W8.noT?'宮位：不知道出生時間，用太陽星座當第一宮（太陽宮位法），宮位只供參考':`上升：${ZNm[sgn(N.asc)]}座 ${dg(N.asc)}；天頂：${ZNm[sgn(N.mc)]}座 ${dg(N.mc)}（宮位用整宮制）`);
 L.push('十二宮：');for(let h=0;h<12;h++){const sg=(bs+h)%12,r=RUL[sg],p=PL.find(x=>x[0]===r),rh=hof(N[r]);L.push(`第${h+1}宮（${HOUSES[h]}）：${ZNm[sg]}座｜宮主星${p[2]}在${ZNm[sgn(N[r])]}座，${rh===h?'落在本宮':'飛入第'+(rh+1)+'宮'}`)}
 L.push('行星：');PL.filter(p=>typeof N[p[0]]==='number').forEach(p=>{const s=sgn(N[p[0]]);L.push(`${p[2]}：${ZNm[s]}座 ${dg(N[p[0]])}、第${hof(N[p[0]])+1}宮${dign(p[0],s)}`)});
 const el={火:0,土:0,風:0,水:0};['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn'].forEach(b=>el[ELN[sgn(N[b])%4]]++);L.push('元素（七顆傳統行星）：'+Object.entries(el).map(e=>e[0]+e[1]).join('、'));
 L.push('相位：未提供，請不要做相位分析。');return L.join('\n')}
function buildQPick(){const box=$('aiQs');if(!box||box.dataset.ok)return;box.dataset.ok=1;
 box.innerHTML='<p class="note">預設全部勾選；只想問幾題就把其他取消。</p>'+AQS.map((q,i)=>`<label style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><input type="checkbox" value="${i}" checked style="width:18px;height:18px;margin-top:4px;accent-color:var(--aqua)"><span>${String(i+1).padStart(2,'0')}．${esc(q[1])}</span></label>`).join('');
 box.querySelectorAll('input').forEach(i=>i.addEventListener('change',()=>{$('aiPre').textContent=prompt()}))}
function prompt(){
 const pick=[...document.querySelectorAll('#aiOpts input:checked')].map(i=>i.value);const q=($('aiQ')||{}).value||'';
 const qs=[...document.querySelectorAll('#aiQs input:checked')].map(i=>+i.value);const QL=($('aiQs')&&$('aiQs').dataset.ok)?qs:AQS.map((_,i)=>i);
 const out=['# 造自己的宇宙｜我的天賦說明書',
 '請你當一位懂八字、西洋占星和人類圖，也很懂人、很會用生活例子說話的朋友。下面是我在「造自己的宇宙」人生使用說明書頁排出的資料，以及我自己回答的問題。請幫我把這些資料翻成白話，回答我勾選的題目，最後整理成一份「天賦說明書」。目的不是算命，而是讓我更認識自己、找到可以開始的下一步。'];
 out.push('【基本資料】'+flat($('sum')));
 if(pick.includes('bazi'))out.push('【四柱八字】\n'+rows('#pillars > *')+'\n'+rows('#res .card'));
 if(pick.includes('astro')&&W8.N)out.push('【西洋星盤】\n'+chartText());
 if(pick.includes('hd'))out.push('【人類圖】\n'+rows('#hdTop .card')+'\n通道：'+flat($('chs')));
 if(pick.includes('rel')&&flat($('rtop')))out.push('【關係合盤】\n'+flat($('rtop'))+'\n'+rows('#rgrid .card'));
 if(pick.includes('tarot')){const c=[...document.querySelectorAll('#spread .tc.up')].map(e=>e.getAttribute('aria-label')).filter(Boolean);if(c.length)out.push('【這次抽的塔羅】'+(flat($('tsum'))||c.join('、')))}
 if($('mCards')&&flat($('mCards')))out.push('【這個月的星空】\n'+rows('#mCards .card'));
 if(pick.includes('gift')){const o=gload(),Q=GQ.length?GQ:gbuild();const a=Q.map(x=>gval(o,x)?`・${x.q}\n  ${gval(o,x)}`:'').filter(Boolean),b=Q.map(x=>o['ai_'+x.id]&&!gval(o,x)?`・${x.q}`:'').filter(Boolean);
  if(a.length)out.push('【我自己的回答】\n以下是我真實的經驗，請拿來對照，讓解讀更貼近我，但不要延伸成我沒說過的事。\n'+a.join('\n'));
  if(b.length)out.push('【這幾題我想不到，請先幫我想】\n請根據我的盤，每題先列出 2～3 個「可能的答案」並標明是推測，放在最前面讓我挑，挑完再往下寫。\n'+b.join('\n'))}
 out.push(`【解讀守則】
1. 只用上面給的資料。沒有給的行星、相位、時辰，不要自己補算；缺的就略過。
2. 每一句話分清楚來源：是「命盤的象徵」，還是「我自己說的」。不要把象徵說成事實。
3. 不預言事件、不說「你注定、你一定、你天生不適合」，不給婚期、財富數字、疾病判斷或投資建議。可以說「值得留意」「可以試試」「如果你有過這種感覺，可以這樣理解」。
4. 宮主星飛入是兩個生活領域的象徵連結，不代表時間或必然結果。
5. 不要編造我的職業、家庭、感情或過去經歷；我沒說的就不要寫成事實。
6. 不用一直解釋什麼是宮位、十神、通道，直接講放到生活裡是什麼樣子。`);
 out.push(`【語氣】
繁體中文、台灣日常口吻，溫柔、真誠、具體，像朋友坐下來聊天。多用生活裡會發生的小場景，少用形容詞和術語。不要說「宇宙要告訴你」「你的靈魂注定」這類話。每題開頭不要都一樣。`);
 if(QL.length)out.push('【請回答這幾題】\n每題約 150～250 字，寫成三段：先用一兩句直接回答；再說這個傾向在生活裡可能怎麼出現、有哪些拉扯；最後給一個生活例子或可以馬上試的小調整。每題至少用到一兩項真正相關的命盤資訊（括號裡是參考方向）。\n'+QL.map((i,n)=>`${String(n+1).padStart(2,'0')}．［${AQS[i][0]}］${AQS[i][1]}\n　參考：${AQS[i][2]}`).join('\n'));
 if(q.trim())out.push('【我另外想問】'+q.trim());
 out.push(`【最後整理成「我的天賦說明書」】
1. 一段溫暖的開場：用三句話說出這份資料裡最明顯的主題。
2. 我的天賦：本來就會的、讓我發光的、我想給世界的，各寫一段，對照我自己的回答。
3. 八字、星盤、人類圖三套說法哪裡互相呼應、哪裡有拉扯。
4. 三個值得試試的方向，每個附一個「怎麼小規模試、怎麼看出適不適合」。
5. 一個表格：天賦｜容易卡住的地方｜適合的做法｜這週可以做的一件小事。
如果一次寫不完，請在某一題結束時停下，等我說「繼續」再往下寫，不要為了寫完而縮短。`);
 out.push('【寫完前請自己檢查】是否都根據我給的資料？有沒有分清楚命盤象徵和我的真實經驗？有沒有避開預言和診斷？每題有沒有生活場景？');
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
  $('forget').onclick=()=>{try{localStorage.removeItem(MEKEY);localStorage.removeItem(MKEY);localStorage.removeItem(GKEY);localStorage.removeItem('sky-gift')}catch(e){}w.innerHTML='<span>已經清除，這台裝置不再記得你的生日與打卡。</span>'}}
 return true}


/* ---------- 天賦設定：22 題（起點＋三段），一題一題走；答完在頁面上產生完整報告（原創題目與規則，帶入使用者自己的盤） ---------- */
const GKEY='sky-gift2';
function gload(){try{return JSON.parse(localStorage.getItem(GKEY))||{}}catch(e){return{}}}
function gsave(o){try{localStorage.setItem(GKEY,JSON.stringify(o))}catch(e){}}
let GI=0,GQ=[];
const RUL=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const ELN=['火','土','風','水'];
const ELS={火:'行動派：你靠熱情帶動人，想到就做。適合有溫度、有節奏感的分享，例如短影音、直播、限動。',土:'實作派：你靠可靠和實用贏得信任。適合清單、步驟教學、實際做出來的作品和開箱。',風:'溝通派：你靠想法和連結打動人。適合文字、對話、把複雜的東西整理清楚。',水:'感受派：你靠共感走進人心。適合故事、陪伴、療癒感的內容和一對一的交流。'};
function gctx(){const{N,base}=W8,bs=sgn(base),hsg=h=>ZNm[(bs+h)%12],hof=l=>(sgn(l)-bs+12)%12;
 const resT=flat(document.querySelector('#res .card'))||'',dm=(resT.match(/你的本命：\s*(\S+)/)||[])[1]||'';
 const hdT=flat(document.querySelector('#hdTop .card'))||'',hd=(hdT.split(' ')[1])||'';
 const strT=[...document.querySelectorAll('#res .card')].map(flat).find(t=>t.startsWith('能量強弱'))||'';
 const kw=l=>ZKw?ZKw[sgn(l)]:'';
 const el={火:0,土:0,風:0,水:0};['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn'].forEach(b=>el[ELN[sgn(N[b])%4]]++);if(!W8.noT)el[ELN[sgn(N.asc)%4]]++;
 const elTop=Object.entries(el).sort((a,b)=>b[1]-a[1]);
 return{N,hsg,hof,dm,hd,kw,strT,el,elTop}}
function lord(c,h){const sg=(sgn(W8.base)+h)%12,b=RUL[sg],p=PL.find(x=>x[0]===b),lh=c.hof(c.N[b]);return{t:` 這個房間的房東是${p[2]}，住在你的第 ${lh+1} 宮（${HOUSES[lh]}）${lh===h?'，回到自己家，特別自在':'，所以這兩件事在你身上是連在一起的'}。`,lh,name:p[2]}}
function hdWay(hd){if(!hd)return'';if(hd.includes('顯示生產者'))return'先等事情來找你，身體有「嗯！」的反應再出手；你可以同時做好幾件事，跳過不必要的步驟也沒關係。';if(hd.includes('生產者'))return'先等事情來找你，身體有「嗯！」的反應再出手；做喜歡的事你可以做很久。';if(hd.includes('投射者'))return'等被邀請、被看見再給建議，你的價值在於看懂人和系統；記得留時間休息。';if(hd.includes('顯示者'))return'想做就做，但先告訴身邊的人你要做什麼，阻力會小很多。';if(hd.includes('反映者'))return'重要的決定給自己一個月，多跟不同的人聊聊，再看心裡留下什麼。';return''}
function gbuild(){const c=gctx(),N=c.N;if(!N)return[];const S=(ch,sub)=>({ch,sub});
 const st=S('起點','先看看現在的你'),t=S('你本來就會的','天賦'),p=S('讓你發光的','熱情'),d=S('你想給世界的','方向');
 const L1=lord(c,1),L4=lord(c,4),L8=lord(c,8),L9=lord(c,9),L10=lord(c,10);
 return[
 {...st,id:'now',q:'你現在主要在做什麼？',h:'工作、照顧家人、念書、轉換跑道中，都可以。這題不看盤，只是讓報告更貼近你現在的生活。',ex:['上班族','全職媽媽','自己開店','剛到國外生活']},
 {...st,id:'skill',q:'這些年，你累積最多的經驗或技能是什麼？',h:'不用是證照，生活裡練出來的也算。',ex:['帶小孩','做美業','挑好物','做直播']},
 {...st,id:'study',q:'最近你最常研究、最常滑到停下來看的主題是什麼？',h:'你自動花時間的地方，常常就是下一個方向。',ex:['AI 工具','穿搭','理財','身心靈']},
 {...st,id:'goal',type:'one',q:'現在最想改變的是哪一件？',h:'選一個最有感的。報告會以它為主軸。',opts:['多一份收入','找到真正喜歡的事','更了解自己','經營自己的品牌','讓生活更平衡']},
 {...t,id:'help',q:'別人最常因為什麼事來找你幫忙，或來問你意見？',h:c.dm?`八字裡你是「${c.dm}」，這是你最自然的樣子。`:'想想朋友、家人、同事最常來問你的事。',ex:['怎麼搭衣服','找好用的東西','聽他們說心事']},
 {...t,id:'child',q:'小時候不用人教，你就很自然會做、做得比別人好的事是什麼？',h:`太陽在${ZNm[sgn(N.Sun)]}座：${c.kw(N.Sun)}。`,ex:['畫畫','照顧比自己小的人','說故事']},
 {...t,id:'flow',q:'做什麼事的時候，你會忘記時間？',h:c.hd?`人類圖說你是「${c.hd}」，這個答案就是你的能量開關。`:'那種一抬頭發現天黑了的時刻。',ex:['整理東西','研究一個新工具','剪影片']},
 {...t,id:'easy',q:'有什麼事你覺得「這很簡單啊」，別人卻覺得很難？',h:`水星在${ZNm[sgn(N.Mercury)]}座，是你想事情的方式：${c.kw(N.Mercury)}。`,ex:['做表格','跟陌生人聊天','把東西拍得好看']},
 {...t,id:'praise',type:'multi',q:'別人說你的優點，最常聽到的是哪些？（可複選）',h:'挑真的有人對你說過的。',opts:['很細心','很會說','很有創意','很可靠','很溫暖','很有行動力','很有品味','很會整理']},
 {...t,id:'money',q:'你花錢最捨得、而且從來不後悔的是哪一類？',h:`你的第 2 宮（價值感）是${c.hsg(1)}座。花錢的地方，藏著你真正重視的事。`+L1.t,ex:['學習課程','好的保養品','跟家人出去玩']},
 {...p,id:'create',q:'如果不用考慮賺錢，你最想創作、分享的是什麼？',h:`第 5 宮（玩樂與創作）是${c.hsg(4)}座。`+L4.t,ex:['生活小物','孩子的成長','好吃的店']},
 {...p,id:'safe',q:'什麼時候，你會覺得自己被理解、很安心？',h:`月亮在${ZNm[sgn(N.Moon)]}座：${c.kw(N.Moon)}。這是你內在需要被照顧的方式。`,ex:['有人好好聽我說完','一個人安靜的早晨','家裡乾乾淨淨的時候']},
 {...p,id:'beauty',q:'你覺得最美的一個畫面，或一樣東西，是什麼？',h:`金星在${ZNm[sgn(N.Venus)]}座，是你的審美雷達。`,ex:['清晨的光','一張乾淨的桌子','手寫卡片']},
 {...p,id:'impulse',q:'最近一次你衝動去做、而且做得很開心的事是什麼？',h:`火星在${ZNm[sgn(N.Mars)]}座，是你的行動力長的樣子。`,ex:['報名一堂課','發了一支影片','重新布置房間']},
 {...p,id:'share',type:'one',q:'你最喜歡用什麼方式分享？',h:`你的星盤以${c.elTop[0][0]}象為主，${ELS[c.elTop[0][0]].split('：')[0]}。選你做起來最不累的那個。`,opts:['寫文字','拍照片、做圖','拍影片、開口說','面對面教人','做出實際的東西']},
 {...p,id:'pace',type:'one',q:'你做事的節奏比較像哪一種？',h:c.hd?`人類圖「${c.hd}」的建議：${hdWay(c.hd)}`:'沒有好壞，只是找到不消耗你的方式。',opts:['自由探索，想到就做','先計畫，再一步步完成','跟人一起做才有動力']},
 {...d,id:'known',q:'你希望別人提到你時，會說「他是那個＿＿的人」？',h:`第 10 宮（事業與名聲）是${c.hsg(9)}座。`+L9.t,ex:['很會挑好物','讓人安心','把複雜變簡單']},
 {...d,id:'people',q:'你想跟什麼樣的人，一起做什麼事？',h:`第 11 宮（社群與夢想）是${c.hsg(10)}座。`+L10.t,ex:['一群媽媽一起成長','跟同業交流','帶新手入門']},
 {...d,id:'belief',q:'如果只能把一個你相信的道理告訴別人，會是什麼？',h:`第 9 宮（信念與遠方）是${c.hsg(8)}座。`+L8.t,ex:['慢慢來比較快','先做再說','照顧好自己才能照顧別人']},
 {...d,id:'stuck',q:'你曾經最卡、但後來走過來的一件事是什麼？',h:`土星在你的第 ${c.hof(N.Saturn)+1} 宮（${HOUSES[c.hof(N.Saturn)]}），那是你的功課。走過的路，就是你最能教別人的東西。`,ex:['從零開始學一個技能','離開舒適圈','一邊帶孩子一邊工作']},
 {...d,id:'want',type:'multi',q:'你希望工作帶給你什麼？（可複選）',h:'選真的重要的，不用每個都要。',opts:['自由','成就感','穩定收入','影響力','好的關係','學習成長','創作空間']},
 {...d,id:'future',q:'一年後，那個已經在發光的你，正在做什麼？',h:`木星在你的第 ${c.hof(N.Jupiter)+1} 宮（${HOUSES[c.hof(N.Jupiter)]}），是你最容易被幸運眷顧的地方。`,ex:['有自己的小品牌','開了第一堂課','每天固定創作']}
 ]}
const gval=(o,q)=>{const v=o[q.id];return Array.isArray(v)?v.join('、'):(v||'').trim()};
const gdone=(o,q)=>!!(gval(o,q)||o['ai_'+q.id]);
function buildGift(){
 if($('gift'))return;const tabs=$('tabs'),hdp=$('hdp');if(!tabs||!hdp)return;
 const b=document.createElement('button');b.setAttribute('role','tab');b.dataset.t='gift';b.setAttribute('aria-selected','false');b.textContent='天賦設定';
 tabs.appendChild(b);
 b.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(e=>e.hidden=e.dataset.tab!=='gift');tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));gshow()});
 const s=document.createElement('section');s.className='band';s.id='gift';s.dataset.tab='gift';s.hidden=true;
 s.innerHTML=`<div class="wrap"><h2>你的天賦設定</h2><p class="note">22 個問題，大約 15～20 分鐘，一題一題慢慢回答。每一題都帶著你自己的盤當提示；想不到的可以交給 AI。答案只存在這台裝置，答完會在這裡整理成一份完整的天賦報告。</p><div class="gq"><div class="stars" id="gStars" aria-label="答題進度"></div><div class="card" id="gCard"></div></div></div>`;
 hdp.after(s)}
function giftSend(go,all){const box=$('aiTalk');if(!box)return '';const Q=GQ.length?GQ:gbuild();
 if(all){const o=gload();Q.forEach(x=>{if(x.ch!=='起點'&&!gval(o,x))o['ai_'+x.id]=true});gsave(o)}
 box.querySelectorAll('#aiOpts input').forEach(i=>i.checked=['gift','bazi','astro','hd'].includes(i.value));
 const q=$('aiQ');if(q&&!q.value)q.value='請根據我的盤和我的天賦問答，幫我寫一份完整的「天賦說明書」：我的天賦是什麼、適合用什麼方式分享或變成作品、要小心的卡點，以及這個月可以開始的第一步。請分清楚哪些來自我的回答、哪些是命盤的象徵聯想。';
 send(go);const m=$('aiMsg');return m?m.textContent:''}
const AIB=(id)=>`<div class="gai" style="margin-top:16px;padding:14px 16px;border-radius:20px;background:rgba(255,255,255,.55);border:1px dashed rgba(170,140,210,.45)"><p class="note" style="margin:0 0 10px">${ic('chat','p')} 不想一題一題想？${id==='r'?'把整份回答':'沒回答的題目'}一鍵交給 AI，幫你想答案、寫成天賦說明書。</p><div class="nav" style="margin:0;flex-wrap:wrap"><button type="button" data-go="chatgpt" class="gGo">交給 ChatGPT 回答</button><button type="button" data-go="claude" class="gGo ghost">交給 Claude 回答</button></div><p class="note gGoMsg" role="status" style="margin:8px 0 0"></p></div>`;
function gwire(all){document.querySelectorAll('#gCard .gGo').forEach(b=>b.onclick=()=>{const t=giftSend(b.dataset.go,all);const m=document.querySelector('#gCard .gGoMsg');if(m)m.textContent=t})}
function gshow(){GQ=gbuild();if(!GQ.length)return;const o=gload(),T=GQ.length;
 let h='',last='';GQ.forEach((q,i)=>{if(q.ch!==last&&i)h+='<i></i>';last=q.ch;h+=`<button type="button" aria-label="第 ${i+1} 題" class="${gdone(o,q)?'done':''} ${i===GI?'cur':''}" data-i="${i}"></button>`});
 $('gStars').innerHTML=h+`<button type="button" aria-label="看天賦報告" class="${GI>=T?'cur':''}" data-i="${T}" style="background:none;width:auto;height:auto;font-size:13px;color:var(--gold)">✦ 我的報告</button>`;
 $('gStars').querySelectorAll('button').forEach(x=>x.onclick=()=>{GI=+x.dataset.i;gshow()});
 if(GI>=T){gresult(o);return}
 const q=GQ[GI];let input;
 if(q.type==='one'||q.type==='multi'){const cur=o[q.id];const on=v=>q.type==='one'?cur===v:Array.isArray(cur)&&cur.includes(v);
  input=`<div class="opts gopts" role="${q.type==='one'?'radiogroup':'group'}">${q.opts.map(v=>`<button type="button" class="gopt" aria-pressed="${on(v)}">${esc(v)}</button>`).join('')}</div>`}
 else input=`<textarea id="gA" maxlength="400" placeholder="想到什麼就寫什麼，一句話也可以">${esc(o[q.id]||'')}</textarea><div class="ex"><span class="note" style="font-size:13px">例如：</span>${q.ex.map(e=>`<button type="button">${esc(e)}</button>`).join('')}</div>`;
 $('gCard').innerHTML=`<div class="gq-ch">${ic({起點:'sprout',你本來就會的:'key',讓你發光的:'sun',你想給世界的:'heart'}[q.ch]||'star',{起點:'s',你本來就會的:'t',讓你發光的:'p',你想給世界的:'l'}[q.ch])}${q.ch}・${q.sub}　${GI+1} / ${T}</div><p class="gq-q">${esc(q.q)}</p><p class="gq-hint">${esc(q.h)}</p>${input}${q.ch==='起點'||q.type?'':`<label class="chk" style="margin-top:12px;display:flex;gap:8px;align-items:center;font-size:14px"><input type="checkbox" id="gAIq" ${o['ai_'+q.id]?'checked':''} style="width:18px;height:18px;accent-color:var(--aqua)">想不到也沒關係，這題交給 AI 幫我想</label>`}<div class="nav"><button type="button" class="ghost" id="gPrev" ${GI?'':'disabled'}>上一題</button><button type="button" id="gNext">${GI===T-1?'完成，看我的報告 ✦':'下一題'}</button></div>${AIB('q')}`;gwire(true);
 const mark=()=>{const st=$('gStars').querySelector(`[data-i="${GI}"]`);if(st)st.classList.toggle('done',gdone(gload(),q))};
 const ta=$('gA');if(ta){ta.addEventListener('input',()=>{const o2=gload();o2[q.id]=ta.value;gsave(o2);mark()});
  $('gCard').querySelectorAll('.ex button').forEach(x=>x.onclick=()=>{ta.value=(ta.value.trim()?ta.value.trim()+'、':'')+x.textContent;ta.dispatchEvent(new Event('input'))})}
 $('gCard').querySelectorAll('.gopt').forEach(x=>x.onclick=()=>{const o2=gload(),v=x.textContent;
  if(q.type==='one'){o2[q.id]=o2[q.id]===v?'':v;$('gCard').querySelectorAll('.gopt').forEach(y=>y.setAttribute('aria-pressed',y.textContent===o2[q.id]))}
  else{const a=Array.isArray(o2[q.id])?o2[q.id]:[];const k=a.indexOf(v);k<0?a.push(v):a.splice(k,1);o2[q.id]=a;x.setAttribute('aria-pressed',a.includes(v))}
  gsave(o2);mark()});
 const ai=$('gAIq');if(ai)ai.addEventListener('change',()=>{const o2=gload();o2['ai_'+q.id]=ai.checked;gsave(o2);mark()});
 $('gPrev').onclick=()=>{GI=Math.max(0,GI-1);gshow()};$('gNext').onclick=()=>{GI++;gshow();$('gift').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}}
function greport(o){const c=gctx(),N=c.N,v=id=>gval(o,GQ.find(q=>q.id===id)||{id});
 const tag=(a,b)=>`<span class="src">${a}</span>${b}`;const P=[];
 const kwl=[c.dm&&'八字 '+c.dm,'太陽'+ZNm[sgn(N.Sun)]+'座','月亮'+ZNm[sgn(N.Moon)]+'座',W8.noT?'':'上升'+ZNm[sgn(N.asc)]+'座',c.hd&&'人類圖 '+c.hd].filter(Boolean).join('・');
 P.push(`<p class="note">盤的關鍵字：${esc(kwl)}${v('goal')?`　｜　這份報告的主軸：<b>${esc(v('goal'))}</b>`:''}</p>`);
 // 一、能量
 const e0=c.elTop[0],eLow=c.elTop[3];
 P.push(`<h3>一、你的能量長什麼樣子</h3><p>${tag('盤','')}你的星盤以<b>${e0[0]}象</b>為主（${c.elTop.map(x=>x[0]+x[1]).join('、')}）。${esc(ELS[e0[0]])}${eLow[1]===0?` ${eLow[0]}象比較少，那一種能力可以找夥伴互補，不用逼自己全部都會。`:''}</p>${c.strT?`<p>${tag('八字','')}${esc(c.strT.replace(/^能量強弱與幫你的五行\s*/,''))}</p>`:''}${c.hd?`<p>${tag('人類圖','')}你是${esc(c.hd)}：${esc(hdWay(c.hd))}</p>`:''}`);
 // 二、天賦
 const tl=[['help','別人會來找你的事'],['child','從小就會的事'],['flow','讓你忘記時間的事'],['easy','你覺得簡單、別人覺得難的事'],['praise','別人眼中的你'],['money','你最捨得花錢的地方']].filter(([k])=>v(k));
 P.push(`<h3>二、你本來就會的</h3><p>${tag('盤','')}太陽${ZNm[sgn(N.Sun)]}座（${esc(c.kw(N.Sun))}）是你發光的方式；水星${ZNm[sgn(N.Mercury)]}座是你想事情的方式。</p>`+(tl.length?`<ul>${tl.map(([k,n])=>`<li>${tag('你說',`${n}：${esc(v(k))}`)}</li>`).join('')}</ul><p>把這幾個答案放在一起看，<b>重複出現的那個詞</b>，就是你的天賦關鍵字。別人覺得難、你覺得簡單的事，最值得拿出來分享。</p>`:'<p class="note">這一段還沒有回答。</p>'));
 // 三、熱情
 const pl=[['create','不為錢也想做的'],['safe','讓你安心的'],['beauty','你覺得美的'],['impulse','讓你衝動又開心的']].filter(([k])=>v(k));
 P.push(`<h3>三、讓你發光的</h3><p>${tag('盤','')}月亮${ZNm[sgn(N.Moon)]}座告訴你怎麼照顧自己；金星${ZNm[sgn(N.Venus)]}座是你的審美；${lord(c,4).lh===4?'第 5 宮的房東回到自己家，創作本身就是你充電的方式。':`第 5 宮的房東住在第 ${lord(c,4).lh+1} 宮，你的創作會自然流向「${HOUSES[lord(c,4).lh].split('、')[0]}」。`}</p>`+(pl.length?`<ul>${pl.map(([k,n])=>`<li>${tag('你說',`${n}：${esc(v(k))}`)}</li>`).join('')}</ul>`:'')+(v('share')||v('pace')?`<p>${tag('你說','')}你喜歡用「${esc(v('share')||'—')}」分享，節奏是「${esc(v('pace')||'—')}」。${v('pace')==='跟人一起做才有動力'?'找一個夥伴或社群一起打卡，會比一個人撐更久。':v('pace')==='先計畫，再一步步完成'?'先排好一週的小計畫，你會越做越穩。':v('pace')?'給自己留空白，靈感來了就做，不用硬排進度。':''}</p>`:''));
 // 四、方向
 const dl=[['known','你想被記得的樣子'],['people','想一起做事的人'],['belief','你相信的道理'],['stuck','你走過的卡關'],['want','工作要帶給你的'],['future','一年後的你']].filter(([k])=>v(k));
 P.push(`<h3>四、你想給世界的</h3><p>${tag('盤','')}${lord(c,9).lh===9?'第 10 宮的房東回到自己家，事業本身就是你最自在的舞台；':`第 10 宮的房東住在第 ${lord(c,9).lh+1} 宮，你的事業會跟「${HOUSES[lord(c,9).lh].split('、')[0]}」連在一起；`}木星在第 ${c.hof(N.Jupiter)+1} 宮，「${HOUSES[c.hof(N.Jupiter)].split('、')[0]}」是你最容易有好運的地方；土星在第 ${c.hof(N.Saturn)+1} 宮，「${HOUSES[c.hof(N.Saturn)].split('、')[0]}」是你要慢慢修的功課。</p>`+(dl.length?`<ul>${dl.map(([k,n])=>`<li>${tag('你說',`${n}：${esc(v(k))}`)}</li>`).join('')}</ul>`:''));
 // 五、三個方向
 const dirs=[];if(v('help'))dirs.push(['把「'+v('help')+'」變成教學','整理成「常見問題」或步驟教學，你本來就在回答這些問題，只是還沒放上網。']);
 if(v('create'))dirs.push(['把「'+v('create')+'」變成作品','用「'+(v('share')||'你最順手的方式')+'」固定分享，先求每週一次，不求完美。']);
 if(v('stuck'))dirs.push(['把「'+v('stuck')+'」變成故事','走過的路最能打動還在路上的人，說出當時的卡和後來的轉折。']);
 if(dirs.length<3&&v('skill'))dirs.push(['把「'+v('skill')+'」變成服務','你累積的經驗，對剛起步的人來說就是捷徑。']);
 if(dirs.length<3&&v('study'))dirs.push(['把「'+v('study')+'」變成研究筆記','邊學邊分享，你會比別人更快變成懂的人。']);
 P.push(`<h3>五、值得試試的三個方向</h3>`+(dirs.length?`<ol>${dirs.slice(0,3).map(d=>`<li><b>${esc(d[0])}</b><br>${esc(d[1])}</li>`).join('')}</ol><p class="note">這三個方向都是從你自己的回答整理出來的。驗證方法：各試一次，看哪一個你做完還想再做、別人也有回應。</p>`:'<p class="note">多回答幾題「天賦」「熱情」「方向」，這裡就會長出你的方向。</p>'));
 // 六、7 天
 const D=[`寫下 3 個別人最常問你「${v('help')||'的事'}」的問題。`,`用「${v('share')||'你最順手的方式'}」分享其中 1 個問題的答案，不用完美。`,`找一個讓你安心的時刻（${v('safe')||'安靜的早晨'}），寫下這週的感受。`,`拍或寫下一個你覺得美的畫面：${v('beauty')||'今天看到的任何東西'}。`,`把「${v('stuck')||'你走過的一個卡關'}」寫成 5 句話的小故事。`,`跟一位「${v('people')||'你想一起做事的人'}」聊聊，問他最需要什麼。`,`回頭看這 6 天：哪一天最開心？那就是你下週要多做的事。`];
 P.push(`<h3>六、接下來 7 天的小練習</h3><ol>${D.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`);
 P.push(`<p class="note" style="margin-top:18px">這份報告結合「你的盤」和「你自己的回答」，標示「盤」的是傳統象徵的參考，標示「你說」的是你的真實經驗；沒有回答的地方不會被猜測或編造。命盤不是定論，最後怎麼走，還是你自己決定。</p>`);
 return P.join('')}
function gtext(){const el=document.createElement('div');el.innerHTML=greport(gload());return el.innerText||el.textContent}
function gresult(o){const T=GQ.length,n=GQ.filter(q=>gdone(o,q)).length,aiN=GQ.filter(q=>o['ai_'+q.id]&&!gval(o,q)).length;
 $('gCard').innerHTML=`<div class="result"><div class="gq-ch">天賦報告・已點亮 ${n} / ${T} 顆星</div><p class="gq-q">你的天賦，其實早就寫在你每天做的事裡。</p>${n<8?`<p class="note">目前回答 ${n} 題，答到 15 題以上，報告會更完整。</p>`:''}${greport(o)}${aiN?`<p class="note">有 ${aiN} 題你勾了交給 AI，按下面的按鈕，AI 會幫你一起想。</p>`:''}<div class="nav"><button type="button" class="ghost" id="gBack">回去改答案</button><button type="button" class="ghost" id="gCopy">複製這份報告</button><button type="button" class="ghost" id="gAI">先看看要給 AI 的內容</button></div><p id="gMsg" class="note" role="status"></p>${AIB('r')}<div class="lockbox"><div class="blur" aria-hidden="true"><h3>完整一生解讀・專屬於你</h3><p>八字格局與日柱深度分析：你的${esc(gctx().dm||'日主')}在命盤裡的位置，決定了你一生最自然的發力方式……</p><p>大運十年十年地看：每一步運的機會與提醒，哪幾年適合衝、哪幾年適合養……</p><p>財運與賺錢方式、感情與婚姻、健康與作息，Ruby 逐項用白話寫給你……</p><p>十星、十二運星、神煞全表，以及流年流月的完整提醒……</p></div><div class="over"><div>${ic('lock','p')}<b>完整一生解讀</b><p>由 Ruby 親自為你逐項解讀，寫成一份專屬星空命盤頁</p><a class="cta" href="https://line.me/R/ti/p/@443zadmu" target="_blank" rel="noopener">加 LINE 預約完整版</a></div></div></div></div>`;
 $('gBack').onclick=()=>{GI=0;gshow()};
 $('gCopy').onclick=()=>{$('gMsg').textContent=copy(gtext())?'已經複製好了，可以貼到備忘錄收藏。':'這個瀏覽器不讓我自動複製，請長按選取文字。'};
 gwire(false);$('gAI').onclick=()=>{const box=$('aiTalk');if(!box)return;box.querySelectorAll('#aiOpts input').forEach(i=>i.checked=['gift','bazi','astro','hd'].includes(i.value));const q=$('aiQ');if(q&&!q.value)q.value='請根據我的盤和我的天賦問答，幫我寫一份完整的「天賦說明書」：我的天賦是什麼、適合用什麼方式分享或變成作品、要小心的卡點，以及這個月可以開始的第一步。請分清楚哪些來自我的回答、哪些是命盤的象徵聯想。';$('aiPre').textContent=prompt();box.scrollIntoView({behavior:reduce?'auto':'smooth'})}}


/* ---------- 原創小圖示（線條、圓角） ---------- */
const ICP={star:'<path d="M12 3.5l2.1 5.2 5.4.5-4.1 3.6 1.3 5.4L12 15.4 7.3 18.2l1.3-5.4L4.5 9.2l5.4-.5z"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',planet:'<circle cx="12" cy="12" r="5"/><path fill="none" stroke="#e98fae" stroke-width="1.8" d="M3.5 15.5c1.5 1.6 8-.4 12.5-3.8S21.9 6 20.5 4.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path fill="none" d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',heart:'<path d="M12 19.5s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.3c0 4.9-7 9.2-7 9.2z"/>',key:'<circle cx="8" cy="12" r="3.5"/><path fill="none" d="M11.5 12H20M17 12v3M20 12v2"/>',cards:'<rect x="5" y="4" width="10" height="15" rx="2"/><path fill="#f5b8cf" d="M15 7l3.5 1-3 11.5-3.5-1"/>',chat:'<path d="M5 6.5h14a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-6l-4 3v-3H5A1.5 1.5 0 0 1 3.5 15V8A1.5 1.5 0 0 1 5 6.5z"/><path fill="none" stroke-width="2.2" d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',sprout:'<path fill="none" d="M12 20v-8"/><path d="M12 12c0-3.5-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5zM12 14c0-3 2.2-5 5.5-5 0 3-2.2 5-5.5 5z"/>',people:'<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.5" fill="#a9d2ff" stroke="#3f7fc6"/><path fill="none" d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 15c2.6-.3 4.8 1 5.5 3.5"/>',lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path fill="none" d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',calendar:'<rect x="4" y="5.5" width="16" height="14" rx="3"/><path fill="none" d="M8 3.5v4M16 3.5v4M4 10h16"/>',yin:'<circle cx="12" cy="12" r="8"/><path fill="#8a6a3a" d="M12 4a4 4 0 0 1 0 8 4 4 0 0 0 0 8a8 8 0 0 0 0-16z"/>',body:'<circle cx="12" cy="5.5" r="2"/><path fill="none" d="M12 8v6M8 10.5l4 1.5 4-1.5M9 20l3-6 3 6"/>'};
const ICF={star:['#ffd46b','#d9962b'],moon:['#ffe28a','#c99a2e'],planet:['#c7a8f0','#8a5fc9'],sun:['#ffb86b','#e0782e'],heart:['#ff9db5','#d9557a'],key:['#ffd27a','#b98420'],cards:['#b9a6f5','#6e55c8'],chat:['#9fe3d6','#2f9c88'],sprout:['#a8e29a','#4a9a3c'],people:['#ffc4a3','#d9774a'],lock:['#ffb3c6','#c95479'],calendar:['#a9d2ff','#3f7fc6'],yin:['#ffe9c7','#8a6a3a'],body:['#9fe3d6','#2f8f86']};
const ic=(k,c)=>{const f=ICF[k]||['#f3d9a6','#b48546'];return `<span class="ic ${c||''}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="${f[0]}" stroke="${f[1]}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICP[k]}</svg></span>`};
function decorate(){
 const H={astro:['planet','l'],hdp:['body','s'],res:['yin','t'],fut:['calendar','b'],relp:['people','p'],tarotp:['cards','l'],stuck:['key','t'],go:['sprout','s'],more:['lock','p'],month:['moon','b'],aiTalk:['chat','p'],gift:['star','t']};
 Object.entries(H).forEach(([id,[k,c]])=>{const h=document.querySelector(`#${id} h2`);if(h&&!h.querySelector('.ic'))h.insertAdjacentHTML('afterbegin',ic(k,c))});
 const T={bazi:'yin',astro:'planet',hd:'body',rel:'people',tarot:'cards',gift:'star'};
 document.querySelectorAll('#tabs button').forEach(b=>{if(!b.querySelector('.ic')&&T[b.dataset.t])b.insertAdjacentHTML('afterbegin',ic(T[b.dataset.t]))});
 const h1=document.querySelector('h1');if(h1&&!document.querySelector('.h1ic')){h1.insertAdjacentHTML('beforebegin','<div class="h1ic" style="display:flex;gap:8px;margin-bottom:10px">'+ic('star','t')+ic('moon','l')+ic('sun','p')+'</div>')}}

/* ---------- 接上原本的排盤 ---------- */
function after(u,c,noT){try{const N=AC.natal(u,c[1],c[2]);drawWheel(N,noT)}catch(e){console.error(e)}
 buildAI();buildGift();if($('gift')&&!$('gift').hidden)gshow();const s=$('aiTalk');if(s)s.hidden=false;try{renderMonth()}catch(e){console.error(e)}try{decorate()}catch(e){}}
window.skyAfter=function(u,c,noT,ex){if(ex&&ex.ZK&&ex.ZK.length===12)ZKw=ex.ZK;after(u,c,noT)};
window.SKYX={get W8(){return W8},HOUSES,PL,RUL,ZNm,sgn,copy,ctx:()=>{try{return gctx()}catch(e){return{}}}};
buildRemember();
if(!restore()&&typeof window.run==='function'&&window.Solar&&window.Astronomy){try{window.run()}catch(e){console.error(e)}}
})();

/* ---- 自我介紹、看懂這張盤、頁尾 ---- */
(function extras(){
 const css=`#intro .q{font-size:15px;opacity:.9;margin:-4px 0 18px;letter-spacing:.08em}#intro .q span{display:block;font-size:12px;opacity:.7;margin-top:4px}
#hello{margin:18px auto 22px;max-width:640px;text-align:center;padding:24px 22px}#hello blockquote{text-align:center}
#hello .av{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-size:24px;background:linear-gradient(135deg,#f9d7e6,#d9d3ff 55%,#c9efe6);box-shadow:0 6px 18px rgba(160,120,200,.25)}
#hello h3{margin:0 0 6px;font-size:18px}#hello p{margin:0 0 8px;line-height:1.85}
#hello .ln{line-height:2;margin:0 0 16px}#hello .zh{display:block;white-space:nowrap;font-size:clamp(11px,3.5vw,17px);letter-spacing:.02em}#hello blockquote{margin:12px 0 0;padding:12px 16px;border-radius:18px;background:rgba(255,255,255,.6);border:1px dashed rgba(170,140,210,.45);font-size:16px}
#hello blockquote small{display:block;opacity:.65;margin-top:4px;font-size:12px}
#dict details{border-radius:20px;background:rgba(255,255,255,.62);border:1px solid rgba(190,170,220,.35);padding:4px 18px;margin:10px 0}
#dict summary{cursor:pointer;padding:12px 0;font-size:17px;list-style:none}#dict summary::-webkit-details-marker{display:none}
#dict summary:after{content:"＋";float:right;opacity:.5}#dict details[open] summary:after{content:"－"}
#dict dl{display:grid;grid-template-columns:7.5em 1fr;gap:8px 14px;margin:0 0 14px}#dict dt{font-weight:700;color:#7a5fa8}#dict dd{margin:0;line-height:1.75}
@media(max-width:560px){#dict dl{grid-template-columns:1fr}#dict dd{margin-bottom:6px}}
.sig{margin-top:14px;display:flex;flex-wrap:wrap;gap:10px}.sig a{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.7);border:1px solid rgba(190,170,220,.45);text-decoration:none;color:inherit}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const lede=document.querySelector('.lede');
 if(lede&&!document.getElementById('hello')){lede.insertAdjacentHTML('afterend',`<div class="card" id="hello"><div>
<h3>寫給你｜Ruby</h3>
<p class="ln">我是 Ruby<br>我做過不露臉的銀樓直播<br>開過美業工作室<br>現在拍短影音、做團購<br>也用 AI 做一些<br>自己真的用得到的小工具</p>
<p class="ln">做這片星空<br>是想陪你換個角度看看自己<br>命盤不是答案，比較像一張地圖<br>先看見你本來就有的光<br>再由你決定往哪裡走</p>
<blockquote><span class="zh">「向外看的人在做夢，向內看的人會醒來。」</span><small>Who looks outside, dreams; who looks inside, awakes.<br>— 卡爾・榮格 Carl Jung，1916 年寫給朋友的信</small></blockquote>
</div></div>`)}
 const D=[
 ['西洋星盤',[
  ['星座','十二種「風格」。說的是你「怎麼做」：熱情直接、慢慢來、愛聊天、重感受……'],
  ['行星','十種「角色」。說的是「哪一部分的你」：太陽是核心、月亮是情緒和安全感、水星是想法與說話、金星是喜歡與價值、火星是行動力、木星是擴展、土星是責任與功課；天王、海王、冥王走得慢，比較像一個世代的背景。'],
  ['宮位','十二個「房間」，代表生活的不同領域：自己、金錢、學習、家、戀愛創作、日常工作、伴侶、深度關係、遠方、事業、朋友、休息。行星住在哪個房間，那件事就比較常被點亮。'],
  ['上升／天頂','上升是你出生那一刻東方地平線上的星座，像別人第一眼看到的你、你開始一件事的方式。天頂是天空最高點，和事業、想被看見的樣子有關。'],
  ['整宮制','這頁用的分宮方法：上升所在的整個星座就是第 1 宮，下一個星座是第 2 宮，依序排下去，一個星座剛好一個房間。'],
  ['宮主星與飛入','每個房間都有一顆「房東」行星（傳統守護星）。房東跑去住第幾宮，就叫「飛入第幾宮」，意思是這兩個房間的事情常常連在一起；房東住在自己家，叫「落在本宮」。'],
  ['入廟、擢升','行星住在自己最擅長的星座，力氣比較好發揮，像回到熟悉的主場。'],
  ['落陷、失勢','行星住在比較陌生的星座，要多花點力氣才順，但不代表不好，常常是越練越有味道的地方。'],
  ['連線（相位）','星盤中間的線是行星之間的角度。綠色（120°、60°）比較自然合作；粉紅（90°、180°）有張力，會推著你成長。']]],
 ['八字',[
  ['四柱','出生的年、月、日、時，各是一「柱」；每柱有一個天干、一個地支，四柱加起來八個字，所以叫八字。'],
  ['日主','日柱上面那個天干，代表「你自己」，其他字都是圍繞著你的環境與關係。'],
  ['五行','木、火、土、金、水五種能量。看哪些多、哪些少，就像看一個人天生的體質。'],
  ['大運、流年','大運大約十年換一段，像人生的季節；流年是每一年的天氣。它們說的是節奏，不是命定的事件。']]],
 ['人類圖',[
  ['類型','你的能量怎麼和世界互動，例如生產者、顯示者、投射者、反映者。'],
  ['內在權威','你最可靠的做決定方式：有人靠肚子的第一反應，有人要等情緒沉澱。'],
  ['人生角色','兩個數字，像你在人生裡習慣扮演的角色，例如 3/5、1/3。'],
  ['定義','能量中心連起來的樣子，說明你比較能自己消化事情，還是需要和別人互動才完整。'],
  ['通道','兩個中心之間連起來的線，代表你穩定擁有、別人容易從你身上感覺到的能力。']]]];
 const foot=document.querySelector('footer');
 if(foot&&!document.getElementById('dict')){foot.insertAdjacentHTML('beforebegin',`<section class="band" id="dict"><div class="wrap"><h2>看懂這張盤的小字典</h2><p class="lede">頁面上出現的名詞，這裡用白話說一次。點開想看的那一組就好。</p>${D.map(([t,r],i)=>`<details><summary>${t}</summary><dl>${r.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></details>`).join('')}</div></section>`);
  const w=foot.querySelector('.wrap');if(w&&!w.querySelector('.sig'))w.insertAdjacentHTML('beforeend',`<p>這片星空由 Ruby 設計製作。所有解讀都是象徵和參考，不是預言，也不能取代醫療、法律或財務的專業意見。</p><div class="sig"><a href="https://www.instagram.com/rubys.li/" target="_blank" rel="noopener">✦ IG @rubys.li</a><a href="https://line.me/R/ti/p/@443zadmu" target="_blank" rel="noopener">✦ LINE @443zadmu</a></div><p style="font-size:12px;opacity:.6">© 造自己的宇宙・頁面文字與音樂皆為原創</p>`)}
 try{if(typeof ic==='function'){const h=document.querySelector('#dict h2');h&&!h.querySelector('.ic')&&h.insertAdjacentHTML('afterbegin',ic('key','l'))}}catch(e){}
})();

/* ---- 抽一張天使卡：先選想問的事，牌意對應那件事＋自己的盤（原創牌組） ---- */
(function angel(){
 const A=[
 ['米迦勒','Michael','勇氣與守護','你比自己以為的更勇敢。今天做一件有點怕、但一直想做的小事，你不是一個人。','#7aa7ff','#c9b8ff'],
 ['拉斐爾','Raphael','療癒與休息','先照顧好身體，答案常常在好好休息之後才出現。','#6fd3b5','#bfeedd'],
 ['加百列','Gabriel','表達與訊息','你的聲音值得被聽見。把心裡的話，溫柔但清楚地說出來。','#f2c46d','#ffe7b8'],
 ['烏列爾','Uriel','智慧之光','其實你已經知道答案了，只是還在等自己相信。','#f5a35c','#ffd9b0'],
 ['喬菲爾','Jophiel','看見美','美會帶你回到自己。先讓眼前的一小塊變好，心也會跟著亮起來。','#f39cc0','#ffd6e6'],
 ['夏彌爾','Chamuel','愛與關係','愛不用很用力。先對自己溫柔，關係也會跟著變柔軟。','#ff9fa8','#ffd9dc'],
 ['薩基爾','Zadkiel','放下與寬心','放下一件舊事，不是原諒誰，而是讓自己走得輕一點。','#a78bfa','#e1d6ff'],
 ['拉吉爾','Raziel','直覺與徵兆','留意最近重複出現的數字、句子或巧合，那是宇宙在對你眨眼。','#8b7cf6','#d5cffd'],
 ['哈尼爾','Haniel','月亮與節奏','跟著自己的節奏走，慢一點也會到，月亮也是一點一點變圓的。','#9fb4d8','#dde6f5'],
 ['梅塔特隆','Metatron','成長與新開始','你正在長出新的樣子。允許自己還在學、還會犯錯。','#5fc4d8','#c4eef5'],
 ['艾瑞爾','Ariel','豐盛與回報','你值得被好好對待，也值得為自己的付出收到回報。','#7cc98a','#d3f0d8'],
 ['聖德芬','Sandalphon','祈願與等待','你的心願有被聽見。先讓心安靜下來，答案會慢慢浮上來。','#d79be8','#f2dbf8']];
 // 主題：[名稱, 對應宮位(0起), 小圖]
 const TP={love:['感情',6,'💗'],work:['工作事業',9,'💼'],money:['金錢',1,'🪙'],family:['家人',3,'🏡'],body:['身心',5,'🌿'],people:['人際',10,'🤝'],self:['我自己的方向',0,'🧭']};
 const TK=Object.keys(TP);
 // 每張牌 × 每個主題的回應（原創）：[這張牌在說什麼, 今天可以做的一件事]
 const R={
 love:[['你在這段關係裡其實很在乎，只是怕說了會失去。勇敢不是吵架，是誠實說出你要什麼。','用「我希望…」開頭，說一句真心話。'],['這段時間先別急著要答案，你需要的是被好好照顧，包括被你自己照顧。','今天把一件只為自己做的事排進行程。'],['卡住的地方多半是「沒說清楚」。對方不是讀心專家，你也不是。','寫下想說的三句話，挑最溫柔的一句說出口。'],['你心裡早有感覺這段關係要往哪走，別再用別人的意見蓋過它。','安靜五分鐘，寫下第一個浮現的答案。'],['把注意力放回彼此相處的小美好，而不是只看還缺什麼。','約一次不滑手機的散步或吃飯。'],['先把自己愛回來，你會吸引到用同樣方式對你的人。','對鏡子裡的自己說一句「你值得被好好愛」。'],['舊的傷還在影響現在的選擇。放下不代表忘記，是不再讓它替你做決定。','寫下一件放不下的事，然後把紙撕掉。'],['有些訊號你已經看到了，別假裝沒看見。相信你的感覺。','把最近讓你心動或不安的瞬間記下來。'],['關係有自己的季節，現在是慢慢培養的時候，不用一次到位。','這週只做一件讓彼此靠近一點的小事。'],['一段新的相處方式正在開始，舊的劇本可以不用再演。','試一個從沒試過的約會或聊天方式。'],['你給得很多，也要練習好好收下對方的心意。','今天別人對你好時，只說「謝謝」，不推辭。'],['你許的願有被聽見，時機還在路上。先把自己準備好。','寫下理想關係的三個樣子，放進手機備忘錄。']],
 work:[['機會來的時候你會猶豫，但這次值得往前一步。','主動提出一個你想做的提案或想法。'],['你可能有點累了，先修復能量，效率反而會回來。','把待辦清單砍掉一半，只留最重要的三件。'],['你的想法值得被看見，把它整理出來，說給對的人聽。','把一個工作心得寫成一則貼文或簡報。'],['答案其實在你過去的經驗裡，你比你以為的更懂。','列出你做過最有成就感的三件事，找共通點。'],['用你的品味做事，把作品做得好看一點，會被記住。','把一份常用的資料或頁面重新排版一次。'],['工作上的關係比你想的重要，一句真心的感謝會打開門。','傳訊息謝謝一位幫過你的同事或客人。'],['放下「一定要完美」，先完成，再變好。','把拖最久的那件事，今天做完第一個段落。'],['留意最近重複出現的念頭或機會，那可能就是下一步。','把腦中那個一直冒出來的點子寫成三行。'],['不用跟別人比速度，用你可以長久的節奏走。','幫自己排一個固定的「專心時段」，每天 30 分鐘。'],['一個新的開始正在靠近，可以是新技能、新角色或新方向。','報名或打開一堂你想學的課的第一課。'],['你的付出值得更好的回報，練習替自己的價值開口。','重新算一次你的時間值多少錢。'],['你想做的事有被看見，先把基礎打穩，時機會來。','寫下一年後想看到的工作樣子。']],
 money:[['面對數字需要一點勇氣，但看清楚了才不會慌。','打開帳戶，誠實看一次這個月的收支。'],['先停止讓你焦慮的花錢方式，讓心和錢包都喘口氣。','今天一天不買不必要的東西。'],['說出你的價格、你的需求，錢會跟著清楚的人走。','把一個服務或作品標上價錢。'],['你其實知道錢卡在哪裡，答案就在你的習慣裡。','寫下最近三筆最後悔和最值得的花費。'],['把錢花在真正讓你變好的事物上，會有回報。','只買一樣能讓你每天心情變好的小東西，或乾脆不買。'],['對錢溫柔一點，不要一想到就責怪自己。','對自己說：「我正在學會好好管錢。」'],['放下舊的金錢恐懼，那可能是從家裡學來的，不一定屬於你。','寫下小時候聽過關於錢的一句話，問自己還信不信。'],['留意身邊出現的機會和資訊，有一個值得認真看。','把最近看到、覺得可行的一個賺錢點子記下來。'],['錢有它的節奏，不用急著一次翻身，慢慢存也會變多。','設一個每週自動存下的小金額。'],['一個新的收入來源可以從小小的嘗試開始。','把你會的一件事，想成可以收費的一個小服務。'],['你值得收到回報，也值得被好好付錢。','整理一次你還沒收、或不好意思要的款項。'],['你對安穩的渴望有被聽見，先建立一點點安全感。','開一個「安心基金」，先放進第一筆。']],
 family:[['有些話放很久了，溫柔地說出來，是在保護這個家。','挑一個安靜的時間，說一句你一直想說的話。'],['你為家人付出很多，也要記得你也是需要被照顧的人。','今天請家人幫你做一件小事。'],['家裡的誤會常常來自沒說清楚，你可以先開口。','用「我感覺…」代替「你總是…」說一次。'],['你知道什麼對這個家最好，相信自己的判斷。','寫下你最想守護的三件家裡的事。'],['讓家變得舒服一點，大家的心也會軟下來。','整理家裡一個小角落，放一點喜歡的東西。'],['愛常常藏在小事裡，主動表達一次。','給家人一個擁抱，或傳一句「謝謝你」。'],['舊的家庭習慣不一定要繼承，你可以選擇新的方式。','想一件你不想再重複的家裡模式，寫下新做法。'],['家人沒說出口的心情，你其實感覺得到。','今天多問一句「你最近好嗎？」並好好聽完。'],['每個人有自己的步調，不用要求大家一起變好。','先調整自己的作息，讓家裡多一點平靜。'],['家裡正在進入新階段，給大家一點適應的時間。','一起訂一個新的小家庭儀式，例如週末早餐。'],['你值得一個讓你安心回去的地方。','為自己的房間或角落添一樣讓你放鬆的東西。'],['你為家人許的願有被聽見，先照顧好自己，才有力氣陪伴。','寫一張小卡給家人，或只是給自己。']],
 body:[['身體在提醒你，不要再硬撐了，勇敢地說「我需要休息」。','今天把一個不必要的行程取消。'],['這張是很明確的休息訊號，睡眠和飲食是最好的藥。','今晚提早 30 分鐘放下手機睡覺。'],['把感受說出來，比悶在心裡更療癒。','找一個信任的人，說說你最近的累。'],['你的身體知道自己需要什麼，聽它的。','問自己：現在最想吃什麼、做什麼？照做一次。'],['讓自己舒服一點、好看一點，心情會帶動身體。','洗個熱水澡，或換上一件喜歡的衣服。'],['對自己溫柔，不要用別人的標準要求身體。','寫下身體今天為你做的三件事，謝謝它。'],['放掉一個讓你一直緊繃的念頭或關係。','深呼吸十次，吐氣比吸氣長。'],['留意身體小小的訊號，別等它大聲抗議。','記錄三天的睡眠和心情，看有沒有規律。'],['跟著月亮和自己的週期，忙和休可以交替。','這週排一天什麼都不做的「空白日」。'],['一個新的好習慣可以從很小開始。','每天喝足水，或走路 10 分鐘，連續 7 天。'],['大自然會幫你充電。','出門曬 10 分鐘太陽，看看天空和樹。'],['安靜下來，聽一首歌，讓心跳慢一點。','放一首喜歡的歌，閉上眼睛聽完。']],
 people:[['在人際裡守住界線也是勇氣，不舒服可以說不。','今天練習拒絕一件你其實不想做的事。'],['先離開消耗你的場合，把能量留給讓你舒服的人。','暫時靜音一個讓你心累的群組。'],['你說的話有影響力，用它來連結人，而不是證明自己。','主動回覆或稱讚一位朋友的分享。'],['誰是真心對你好，你心裡其實有數。','列出讓你相處完會變輕鬆的三個人。'],['用真誠的樣子出現，就會吸引同頻的人。','更新一次你的自我介紹或大頭照。'],['好的關係是互相的，先給出一點善意。','約一位很久沒見的朋友聊聊。'],['過去的人際傷害可以慢慢放下了。','對一段已經結束的關係，在心裡說聲再見。'],['你對人的直覺很準，留意第一印象。','記下最近讓你覺得「這人可以深交」的瞬間。'],['友誼不用每天經營，有些人適合慢慢來往。','傳一句簡單的問候，不期待立刻回覆。'],['你正走進新的圈子，會遇見新的夥伴。','參加一次新的社群、課程或聚會。'],['你一直給予，也要允許別人來幫你。','今天開口請一位朋友幫一個小忙。'],['你想遇見的人，也正在找你。','寫下你想認識的那種人，放在心裡。']],
 self:[['你已經準備好了，只是需要一點點勇氣跨出第一步。','把想做的事寫下來，今天先做 5 分鐘。'],['先把自己照顧好，方向會在你有力氣的時候清楚起來。','這週給自己一個完整的休息日。'],['把你的想法說出來、寫出來，路會在表達中變清楚。','寫一段「我想成為什麼樣的人」。'],['你心裡已經有答案了，相信自己的感覺。','寫下腦中第一個浮現的念頭，不要急著否定。'],['跟著讓你覺得美、覺得有感覺的事走，那就是線索。','收集三張讓你心動的圖片，看看有什麼共通點。'],['先喜歡現在的自己，再去追想要的未來。','寫下三個你喜歡自己的地方。'],['放下「應該要」的人生，選擇你「想要」的。','劃掉一件你只是因為「應該」才在做的事。'],['宇宙最近一直在提醒你同一件事，留意它。','把最近重複出現的念頭或巧合記下來。'],['不用急，慢慢找到適合你的節奏，也是一種方向。','畫一條你今年的時間線，標出想完成的小事。'],['新的你正在成形，允許自己還在摸索。','開始一件新事情的「第一步」，只做第一步。'],['你擁有的比你以為的多，從手上有的開始。','列出你已經會的十件事。'],['你的心願有被聽見，先把它說清楚。','寫下一個今年最想實現的心願。']]};
 const KEY='sky-angel2',today=new Date().toLocaleDateString('sv');
 const wing='<svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true"><path fill="currentColor" opacity=".9" d="M32 30c-4-10-14-16-28-14 6 2 9 5 10 8-4-1-7 0-9 2 6 0 10 2 13 5-3 0-5 1-6 3 9-1 16-1 20-4zM32 30c4-10 14-16 28-14-6 2-9 5-10 8 4-1 7 0 9 2-6 0-10 2-13 5 3 0 5 1 6 3-9-1-16-1-20-4z"/><circle cx="32" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const css=`#angel{text-align:center}#angel .lede{margin-left:auto;margin-right:auto;max-width:560px}
#angel .topics{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:18px auto 6px;max-width:560px}
#angel button.tp{border-radius:999px!important;padding:9px 16px!important;background:rgba(255,255,255,.75)!important;border:1px solid rgba(190,170,220,.55)!important;color:#5b4a75!important;min-height:0!important;font-size:15px}
#angel button.tp[aria-pressed="true"]{background:linear-gradient(135deg,#d9ccff,#ffd3e4)!important;border-color:#b79cf0!important;box-shadow:0 4px 14px rgba(160,120,210,.3)}
#angel textarea{display:block;width:100%;max-width:480px;margin:12px auto 0;min-height:64px;border-radius:18px;padding:12px 14px;border:1px solid rgba(190,170,220,.55);background:rgba(255,255,255,.8);font:inherit;resize:vertical;text-align:left}
#angel .deck{display:flex;justify-content:center;margin:26px auto 10px;height:190px;max-width:560px;position:relative;transition:opacity .4s}
#angel .deck.off{opacity:.35;pointer-events:none;filter:grayscale(.4)}
#angel button.back{width:96px;height:150px;margin:0 -26px;border-radius:16px!important;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.55) 0,transparent 42%),linear-gradient(160deg,#b9a6ff,#f4b6d2 55%,#a9e6d4)!important;color:#fff!important;padding:0!important;min-height:0!important;min-width:0!important;border:2px solid rgba(255,255,255,.9)!important;flex:0 0 auto;box-shadow:0 8px 22px rgba(140,110,190,.28);cursor:pointer;display:grid;place-items:center;transition:transform .35s,box-shadow .35s;transform:rotate(var(--r)) translateY(var(--y))}
#angel button.back:hover,#angel button.back:focus-visible{transform:rotate(var(--r)) translateY(calc(var(--y) - 16px));box-shadow:0 14px 30px rgba(140,110,190,.4);z-index:2}
#angel .back svg{width:46px;filter:drop-shadow(0 1px 3px rgba(90,60,140,.35))}
#angel .picked{max-width:380px;margin:18px auto 8px;perspective:1000px}
#angel .face{border-radius:26px;padding:26px 22px 24px;background:linear-gradient(170deg,#fff,var(--c2) 140%);border:2px solid #fff;box-shadow:0 18px 40px rgba(140,110,190,.3),inset 0 0 0 6px rgba(255,255,255,.6);animation:aflip .9s cubic-bezier(.2,.7,.2,1) both;color:#4b3c63}
@keyframes aflip{from{transform:rotateY(90deg) scale(.85);opacity:0}to{transform:none;opacity:1}}
#angel .face .wg2{color:var(--c1);margin-bottom:4px}#angel .face h3{margin:4px 0 0;font-size:24px;letter-spacing:.1em}
#angel .face .en{font-size:12px;letter-spacing:.3em;opacity:.6;text-transform:uppercase}
#angel .face .kw{display:inline-block;margin:10px 0 12px;padding:4px 14px;border-radius:999px;background:var(--c1);color:#fff;font-size:14px}
#angel .face p{line-height:1.85;margin:0 0 10px;font-size:15.5px}
#angel .face .ask{font-size:13px;opacity:.75}
#angel .face .blk{text-align:left;font-size:14.5px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.75);margin-top:10px;line-height:1.8}
#angel .face .blk b{display:block;color:var(--c1);font-size:13px;letter-spacing:.08em;margin-bottom:2px}
#angel .acts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px}
@media(prefers-reduced-motion:reduce){#angel .face{animation:none}#angel button.back{transition:none}}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const load=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');return o.d===today?o:{d:today,p:{}}}catch(e){return{d:today,p:{}}}};
 const save=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
 // 從自己的盤讀出這件事對應的房間
 function chartLine(tk){const X=window.SKYX;if(!X||!X.W8||!X.W8.N)return'';const{N,base}=X.W8,bs=X.sgn(base),hof=l=>(X.sgn(l)-bs+12)%12;
  const h=TP[tk][1],sg=(bs+h)%12,rk=X.RUL[sg],rp=X.PL.find(p=>p[0]===rk),rh=hof(N[rk]);
  const live=X.PL.filter(p=>N[p[0]]!=null&&hof(N[p[0]])===h).map(p=>p[2]);
  let t=`「${TP[tk][0]}」在你的盤上看第 ${h+1} 宮（${X.ZNm[sg]}座）。這個房間的宮主星是${rp[2]}（${rp[3]}），它${rh===h?'就住在自己家，這件事你很能自己作主':`飛到第 ${rh+1} 宮「${X.HOUSES[rh]}」，所以這件事常常會和「${X.HOUSES[rh].split('、')[0]}」連在一起`}。`;
  if(live.length)t+=`房間裡住著${live.join('、')}，這件事在你的人生裡特別有存在感。`;
  const big=document.querySelector('#month .big');const m=big&&big.textContent.match(/(\d+)/);
  if(m&&+m[1]-1===h)t+='這陣子太陽剛好照進這個房間，是處理它的好時機。';
  return t}
 function aiText(tk,i,q){const c=A[i],r=R[tk][i],X=window.SKYX,cx=X&&X.ctx?X.ctx():{};
  return `# 星光天使卡｜幫我深聊這張牌\n\n我在「造自己的宇宙」抽了一張天使卡，想請你陪我把它和我的現實狀況連起來。\n\n【我想問的事】${TP[tk][0]}\n【我現在的狀況】${q||'（沒有寫，請先問我兩個問題了解狀況）'}\n\n【抽到的牌】${c[0]}（${c[1]}）・${c[2]}\n牌的訊息：${c[3]}\n對這件事的提醒：${r[0]}\n今天的小行動：${r[1]}\n\n【我的盤】${chartLine(tk)||'（沒有提供）'}${cx.dm?`\n八字日主：${cx.dm}`:''}${cx.hd?`\n人類圖：${cx.hd}`:''}\n\n請你：\n1. 先用兩三句話，把這張牌和我說的狀況連起來。\n2. 從我的盤（上面那個房間和宮主星）看，我在這件事上比較自然的做法是什麼。\n3. 給我三個這週可以做的小步驟，越具體越好。\n4. 最後問我一個問題，幫我更看清楚自己。\n\n請溫柔、白話。牌卡和命盤是象徵和提醒，不是預言；不要做醫療、法律、投資的判斷。`}
 function show(tk,i,q,box){const c=A[i],r=R[tk][i],cl=chartLine(tk);
  box.innerHTML=`<div class="picked"><div class="face" style="--c1:${c[4]};--c2:${c[5]}"><div class="wg2">${wing}</div><div class="en">${c[1]}</div><h3>${c[0]}</h3><div class="kw">${c[2]}</div><p>${c[3]}</p>${q?`<p class="ask">你問的是：${esc(q)}</p>`:''}<div class="blk"><b>${TP[tk][2]} 對「${TP[tk][0]}」的提醒</b>${r[0]}</div>${cl?`<div class="blk"><b>✦ 對照你的盤</b>${esc(cl)}</div>`:''}<div class="blk"><b>☀ 今天可以做的一件事</b>${r[1]}</div></div></div>
<div class="acts"><button type="button" class="aGo" data-go="chatgpt">帶去 ChatGPT 深聊這張牌</button><button type="button" class="aGo ghost" data-go="claude">帶去 Claude 深聊</button><button type="button" class="ghost" id="aAgain">換一件事再問</button></div><p class="note" id="aMsg" role="status"></p><p class="note">同一件事一天抽一張就好，明天再回來看看 ✦</p>`;
  box.querySelectorAll('.aGo').forEach(b=>b.onclick=()=>{const X=window.SKYX,t=aiText(tk,i,q);const ok=X&&X.copy?X.copy(t):false;const U={chatgpt:'https://chatgpt.com/',claude:'https://claude.ai/new'};window.open(U[b.dataset.go],'_blank','noopener');document.getElementById('aMsg').textContent=ok?'已經複製好了，在新開的對話框貼上就好。':'這個瀏覽器不讓我自動複製，請長按選取上面的文字。'});
  document.getElementById('aAgain').onclick=()=>pickUI(box,null)}
 function pickUI(box,tk){const o=load();
  box.innerHTML=`<p class="note" style="margin:0">① 你現在最想問哪一件事？</p><div class="topics">${TK.map(k=>`<button type="button" class="tp" data-k="${k}" aria-pressed="${k===tk}">${TP[k][2]} ${TP[k][0]}</button>`).join('')}</div><textarea id="aQ" maxlength="200" placeholder="② 用一兩句話說說現在的狀況（可以不寫，只存在你的裝置）"></textarea><p class="note" style="margin:14px 0 0">③ 深呼吸三次，想著這件事，憑感覺選一張</p><div class="deck${tk?'':' off'}">${Array.from({length:7},(_,k)=>{const r=(k-3)*7,y=Math.abs(k-3)*6;return `<button type="button" class="back" style="--r:${r}deg;--y:${y}px" aria-label="選第 ${k+1} 張牌">${wing}</button>`}).join('')}</div>`;
  box.querySelectorAll('.tp').forEach(b=>b.onclick=()=>{const k=b.dataset.k,o2=load();if(o2.p[k]){show(k,o2.p[k].i,o2.p[k].q,box);return}pickUI(box,k)});
  box.querySelectorAll('.back').forEach(b=>b.onclick=()=>{if(!tk)return;const q=(document.getElementById('aQ').value||'').trim(),i=Math.floor(Math.random()*A.length),o2=load();o2.p[tk]={i,q};save(o2);show(tk,i,q,box)})}
 function build(){const foot=document.getElementById('dict')||document.querySelector('footer');if(!foot||document.getElementById('angel'))return;
  foot.insertAdjacentHTML('beforebegin',`<section class="band" id="angel"><div class="wrap"><h2>抽一張今天的天使卡</h2><p class="lede">先選一件放在心上的事，再抽一張。牌會對照你的盤，回應你現在的狀況。</p><div id="aBox"></div><p class="note" style="font-size:12px;opacity:.7">「星光天使卡」為本站原創牌組，訊息是陪伴與提醒，不是預言。</p></div></section>`);
  pickUI(document.getElementById('aBox'),null)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

/* ---- 我的使用說明書：紫微斗數＋八字＋星盤＋人類圖，Ruby 的口吻（原創解讀；紫微排盤用開源 iztro，MIT） ---- */
(function manual(){
 const IZ=window.IZTRO_SRC||'https://cdn.jsdelivr.net/npm/iztro@2.6.5/dist/iztro.min.js';
 const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 // 十四主星：[傳統稱號, 天生配備, 最好的使用方式, 容易當機, 充電方式, 適合發展, 金錢使用, 相處]
 const S={
 '紫微':['乃中天之尊星為帝座','有主見、有格局，習慣把事情扛起來，帶著大家往前走。','給自己一個可以作主的位置。被信任、被授權的時候，你的能力會放大好幾倍。','被否定、沒面子，或什麼都自己扛到累垮。','被尊重、被需要的感覺；也需要一段安靜、自己做決定的時間。','帶團隊、做品牌、當主理人或管理者，適合「從自己開始」的事業。','錢跟著格局走。你願意為品質花錢，也適合做有品味、單價高一點的生意。','你需要被尊重的伴侶；也記得偶爾放下身段，讓對方照顧你。'],
 '天機':['南斗第三益算之善星也','腦袋轉得很快、點子多，善於規劃、分析和找方法。','讓自己負責「想辦法」：策劃、研究、整理流程，你會是團隊裡的軍師。','想太多、一直改計畫、焦慮到睡不著。','學新東西、看書、和聊得來的人腦力激盪。','企劃、顧問、研究、資訊、教學、幕僚，或任何需要動腦的專業。','靠腦袋和專業賺錢，收入可能有好幾個來源、也比較會變動，記得固定留一筆。','你需要能聊天、能交流想法的伴侶；小心自己腦補太多。'],
 '太陽':['日之精也。乃造化之表儀','熱情、大方，願意照亮別人，天生有站在前面的魅力。','站到前面、公開分享。你越被看見，越有能量。','付出沒有被看見，或照顧別人照顧到燒乾自己。','曬太陽、運動、被感謝；白天比晚上更有精神。','教學、公眾服務、傳播、品牌代言，任何能「被看見」的位置。','名先於利：先累積影響力，錢會跟上來。小心太愛面子、太常請客。','你很會照顧對方，但你也需要被肯定、被說「謝謝」。'],
 '武曲':['主於人，性剛果決','實際、果斷、執行力強，對錢和數字特別敏銳。','給自己明確的目標和數字，你會說到做到、使命必達。','太硬、太急，只看結果，忘了照顧感受（包括自己的）。','完成一件事、看見成果或存款變多、流汗運動。','財務、金融、技術、實業，或需要果斷做決定的工作。','你很會賺，也很會管，適合長期、穩穩地累積。','你用行動表達愛；記得也把愛說出口。'],
 '天同':['主為人謙遜，稟性溫和','溫和、隨和，懂得享受生活，人緣好，能讓緊繃的氣氛放鬆。','給自己舒服的環境和自在的步調，你的創意和溫度會自然流出來。','拖延、逃避壓力、只想待在舒適圈。','美食、休息、喜歡的小事；生活裡的小確幸就是你的電池。','服務、療癒、生活美學、餐飲、兒童、創作，讓人開心的事。','錢多半花在生活品質上，容易「有就花」，設一個自動存款最適合你。','你重感覺、很浪漫，也需要被寵一點。'],
 '廉貞':['在斗司品秩，在數司權令','有原則、自尊心強、才華多，觀察力和社交手腕都很好。','給自己一個能發揮才華、又有清楚規則的舞台。','鑽牛角尖、跟自己過不去，明明事情過去了心裡還在繞。','美的東西、表演或創作，把心裡的結說出來或寫出來。','公關、行銷、設計、表演、制度與法務，或需要精準的專業。','靠專業和人脈賺錢；注意情緒來時的衝動花費。','你愛恨分明，練習放鬆一點對自己、對對方的要求。'],
 '天府':['南斗主令第一星也。為財帛之主宰','穩重、包容，擅長守成、管理資源，讓人安心。','把一個系統、一個團隊、一筆資源穩穩管好，你會越做越大。','太保守、怕改變，或為了面子硬撐。','整理、存錢、好好吃一頓，安全感就是你的電池。','管理、行政、財務、實體經營、可以長期累積的事業。','守財能力很好，適合穩健累積和不動產。','你給人安全感；偶爾也讓別人看見你的脆弱。'],
 '太陰':['其為人也聰明俊秀，其稟性也端雅純祥','細膩、溫柔、敏感，有美感，也很會照顧人。','用柔軟、安靜的方式做事，你能把細節做到別人做不到的程度。','情緒藏在心裡、悶著，晚上想很多。','夜晚、月光、獨處、家、泡澡。','設計、美業、房地產、照護、文字，或幕後細緻的工作。','慢慢累積型，和「家」與女性客群特別有緣。','你需要細膩的陪伴和安全感。'],
 '貪狼':['屬水，化氣為桃花','多才多藝、好奇心強，人緣和魅力都很好，很會玩也很會學。','讓自己接觸各種人事物、多方嘗試，你的才藝會在其中長出來。','想要的太多、分心，什麼都做一點卻沒做完。','社交、娛樂、運動、學新才藝。','業務、娛樂、美學、社群經營、餐飲，或多角經營。','機會財多，但記得把力氣集中在一兩件事上。','你很有魅力，需要新鮮感；也練習專一地經營一段關係。'],
 '巨門':['為陰精之星，化氣為暗','口才好、觀察入微，擅長研究和說服，常看見別人沒看到的問題。','用說話、研究、分析深入一個領域，你會成為「講得最清楚的那個人」。','懷疑、抱怨、陷入口舌是非。','把心裡話說出來、寫下來，或深入研究一件事。','講師、教學、諮詢、媒體、研究、法律、口碑行銷。','靠嘴巴和專業賺錢；合作時把約定說清楚、寫下來。','溝通是關係的關鍵，練習把話說得溫柔一點。'],
 '天相':['若人命逢之，言語誠實，事不虛偽','公正、有責任感、會協調，是大家信任的好幫手。','負責協調、把關、輔佐，你會讓整個團隊運作得更順。','太在意別人的看法、猶豫不決。','整齊美好的環境和穿著、被信任的感覺。','秘書、行政、人資、公關、品管、法律相關。','有信用就有財，適合穩定的收入。','你溫柔體貼、重視承諾。'],
 '天梁':['於人命則性情磊落','有長者風範，喜歡照顧、保護別人，遇到困難常有貴人出現。','當顧問、老師、照顧者，做「幫人解決問題」的事。','愛說教、操心太多，總想當救火隊。','哲學、信仰、幫助人之後的踏實感，一個人安靜的時間。','醫療、教育、社福、保險、顧問、公益。','不要為了錢而賺錢，因為幫到人而有回報；避免投機。','你會照顧伴侶，小心照顧變成管教。'],
 '七殺':['乃斗中之上將','勇敢、有魄力、獨立，敢闖也敢衝。','給自己挑戰、目標和開疆闢土的空間。','衝太快、硬碰硬，或一個人孤軍奮戰。','運動、冒險、完成一個挑戰。','創業、業務、開發新市場，或需要衝鋒的工作。','賺得快也花得快，記得設停損、留後路。','你喜歡有個性的人；相處時學著柔軟一點。'],
 '破軍':['在天為殺氣，在數為耗星，故化氣曰耗','敢打破舊的、開創新的，有改革和重新來過的勇氣。','讓自己從零開始、改造、開新局。','一不開心就全部推翻，衝動地消耗自己。','換環境、旅行、大掃除，一個新的開始。','創業、改革、開發新事業、設計、拆解再重組。','先破後成，花錢豪爽，適合有計畫地投資自己。','關係裡常有變化，彼此都需要空間。']};
 const BR={'廟':'力量很足','旺':'力量很足','得':'發揮得不錯','利':'發揮得不錯','平':'力量中等','不':'需要多練習','陷':'需要多練習'};
 const SHA={'擎羊':'做事很衝、很直，說話容易太快','陀羅':'容易反覆想、拖住自己','火星':'急，脾氣來得快也去得快','鈴星':'悶在心裡、慢慢燒','地空':'想法天馬行空，得失心要放下','地劫':'容易突然打亂計畫，要留一點彈性'};
 const PT={'命宮':'你自己','兄弟':'手足與合作夥伴','夫妻':'伴侶與親密關係','子女':'孩子、學生與作品','財帛':'賺錢的方式','疾厄':'身體與作息','遷移':'出外、移動與外面的世界','僕役':'朋友、團隊與人脈','官祿':'事業與工作','田宅':'家、房子與安定感','福德':'內心、興趣與享受','父母':'長輩、上司與學習'};
 const DEC={'命宮':'重新認識自己、建立自己的樣子','兄弟':'合作夥伴與手足的關係、現金流','夫妻':'伴侶與合作關係是這十年的重點','子女':'孩子、學生、作品與創作','財帛':'賺錢方式和金錢觀','疾厄':'照顧身體、調整作息','遷移':'向外發展、移動，甚至出國','僕役':'朋友、團隊與人脈','官祿':'事業衝刺、累積成就','田宅':'家庭、房子與安定','福德':'內心、興趣，學會享受人生','父母':'長輩、上司，學習與文書'};
 const MU={'祿':['化祿','是你的福氣和資源，在這裡比較容易有收穫'],'權':['化權','是你有掌控力、想作主的地方'],'科':['化科','會帶給你好名聲和貴人'],'忌':['化忌','是你最在意、也最容易卡住的地方。它不是壞事，是這輩子要多花心思的功課']};
 const DM={'甲':['甲木參天，脫胎要火','像一棵大樹，正直、向上，需要一個舞台才會發光'],'乙':['乙木雖柔，刲羊解牛','像藤蔓花草，看起來柔軟，其實很有韌性、很懂得借力'],'丙':['丙火猛烈，欺霜侮雪','像太陽，熱情直接，很有感染力'],'丁':['丁火柔中，內性昭融','像燭光，溫暖細膩，內在很明亮'],'戊':['戊土固重，既中且正','像高山，穩重可靠，讓人安心'],'己':['己土卑濕，中正蓄藏','像田園的土，低調、包容，很會累積'],'庚':['庚金帶煞，剛強為最','像刀劍，果斷、有魄力'],'辛':['辛金軟弱，溫潤而清','像珠寶，細緻、有品味，重視質感'],'壬':['壬水汪洋，能洩金氣','像江河，聰明靈活，流動有力量'],'癸':['癸水至弱，達於天津','像雨露，溫柔安靜，卻能滋潤很遠的地方']};
 const HDW={'生產者':'做讓你身體有「嗯！」反應的事，能量會源源不絕','顯示生產者':'可以同時做好幾件事，先回應、再快速行動','投射者':'等被邀請再出手，你的眼光會被珍惜','顯示者':'想做什麼先告知身邊的人，你就是那個開頭的人','反映者':'重大決定給自己一個月亮週期（約 28 天）再決定'};
 const YX='天行健，君子以自強不息。|地勢坤，君子以厚德載物。|雲雷，屯；君子以經綸。|山下出泉，蒙；君子以果行育德。|雲上於天，需；君子以飲食宴樂。|天與水違行，訟；君子以作事謀始。|地中有水，師；君子以容民畜衆。|地上有水，比；先王以建萬國，親諸侯。|風行天上，小畜，君子以懿文德。|上天下澤，履；君子以辨上下，定民志。|天地交，泰；后以財成天地之道，輔相天地之宜，以左右民。|天地不交，否；君子以儉德辟難，不可榮以祿。|天與火，同人；君子以類族辨物。|火在天上，大有；君子以遏惡揚善，順天休命。|地中有山，謙；君子以裒多益寡，稱物平施。|雷出地奮，豫。先王以作樂崇德，殷薦之上帝，以配祖考。|澤中有雷，隨；君子以嚮晦入宴息。|山下有風，蠱；君子以振民育德。|澤上有地，臨；君子以教思无窮，容保民无疆。|風行地上，觀；先王以省方，觀民設教。|雷電噬嗑；先王以明罰敕法。|山下有火，賁；君子以明庶政，无敢折獄。|山附地上，剝；上以厚下，安宅。|雷在地中，復；先王以至日閉關，商旅不行，后不省方。|天下雷行，物與无妄；先王以茂對時，育萬物。|天在山中，大畜；君子以多識前言往行，以畜其德。|山下有雷，頤；君子以慎言語，節飲食。|澤滅木，大過。君子以獨立不懼，遯世无悶。|水洊至，習坎；君子以常德行，習教事。|明兩作離，大人以繼明照于四方。|山上有澤，咸；君子以虛受人。|雷風，恆；君子以立不易方。|天下有山，遯；君子以遠小人，不惡而嚴。|雷在天上，大壯；君子以非禮弗履。|明出地上，晉；君子以自昭明德。|明入地中，明夷；君子以蒞眾，用晦而明。|風自火出，家人；君子以言有物，而行有恆。|上火下澤，睽；君子以同而異。|山上有水，蹇；君子以反身修德。|雷雨作，解；君子以赦過宥罪。|山下有澤，損；君子以懲忿窒欲。|風雷，益；君子以見善則遷，有過則改。|澤上于天，夬；君子以施祿及下，居德則忌。|天下有風，姤；后以施命誥四方。|澤上于地，萃；君子以除戎器，戒不虞。|地中生木，升；君子以順德，積小以高大。|澤无水，困；君子以致命遂志。|木上有水，井；君子以勞民勸相。|澤中有火，革；君子以治歷明時。|木上有火，鼎；君子以正位凝命。|洊雷，震；君子以恐懼修省。|兼山，艮；君子以思不出其位。|山上有木，漸；君子以居賢德，善俗。|澤上有雷，歸妹；君子以永終知敝。|雷電皆至，豐；君子以折獄致刑。|山上有火，旅；君子以明慎用刑，而不留獄。|隨風，巽；君子以申命行事。|麗澤，兌；君子以朋友講習。|風行水上，渙；先王以享于帝立廟。|澤上有水，節；君子以制數度，議德行。|澤上有風，中孚；君子以議獄緩死。|山上有雷，小過；君子以行過乎恭，喪過乎哀，用過乎儉。|水在火上，既濟；君子以思患而豫防之。|火在水上，未濟；君子以慎辨物居方。'.split('|'),GN='乾 坤 屯 蒙 需 訟 師 比 小畜 履 泰 否 同人 大有 謙 豫 隨 蠱 臨 觀 噬嗑 賁 剝 復 无妄 大畜 頤 大過 坎 離 咸 恒 遯 大壯 晉 明夷 家人 睽 蹇 解 損 益 夬 姤 萃 升 困 井 革 鼎 震 艮 漸 歸妹 豐 旅 巽 兌 渙 節 中孚 小過 既濟 未濟'.split(' ');
 const HN=['早子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥','晚子'];
 const HR=['00:00–00:59','01:00–02:59','03:00–04:59','05:00–06:59','07:00–08:59','09:00–10:59','11:00–12:59','13:00–14:59','15:00–16:59','17:00–18:59','19:00–20:59','21:00–22:59','23:00–23:59'];
 const css=`#manual .wrap{max-width:760px}#manual .intro{text-align:center}
#manual .who{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;margin:14px 0}
#manual .who input,#manual .who select{border-radius:999px;padding:9px 16px;border:1px solid rgba(190,170,220,.55);background:rgba(255,255,255,.85);font:inherit;max-width:220px}
#manual .warn{font-size:13px;padding:10px 14px;border-radius:16px;background:rgba(255,243,214,.8);margin:8px auto;max-width:560px}
#manual table{width:100%;border-collapse:separate;border-spacing:0 8px;margin:8px 0}#manual td{padding:12px 14px;background:rgba(255,255,255,.72);vertical-align:top;line-height:1.75}
#manual td:first-child{border-radius:16px 0 0 16px;white-space:nowrap;font-weight:700;color:#7a5fa8;width:6.5em}#manual td:last-child{border-radius:0 16px 16px 0}
#manual .ch{margin:22px 0;padding:22px 22px 18px;border-radius:26px;background:rgba(255,255,255,.7);border:1px solid rgba(190,170,220,.35);box-shadow:0 8px 26px rgba(150,120,200,.12)}
#manual .ch h3{display:flex;align-items:center;gap:12px;margin:0 0 12px;font-size:20px}
#manual .ch h3 b{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#e6dcff,#ffdbe8);color:#6b4fa0;font-size:17px;flex:0 0 auto}
#manual .ch p{line-height:1.95;margin:0 0 10px}#manual .src{font-size:12.5px;opacity:.7;margin-top:6px;line-height:1.7}
#manual .cq{margin:10px 0;padding:10px 14px;border-left:3px solid #c9b3f0;background:rgba(246,240,255,.7);border-radius:0 14px 14px 0;font-size:14.5px}
#manual .cq small{display:block;opacity:.65;font-size:12px}
#manual .acts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}`;
 let st=null;const put=()=>{if(st)return;st=document.createElement('style');st.textContent=css;document.head.appendChild(st)};
 const nameKey='sky-name',hourKey='sky-zw-hour';
 const LS={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
 function birth(){const d=(document.getElementById('d')||{}).value||'';const noT=(document.getElementById('nt')||{}).checked;const t=(document.getElementById('t')||{}).value||'12:00';
  const g=(document.querySelector('input[name=g]:checked')||{}).value==='1'?'男':'女';const [h,mi]=t.split(':').map(Number);
  const idx=h===23?12:Math.floor((h+1)/2);const near=(h%2===1&&mi<20)?(idx===0?null:idx-1):(h%2===0&&mi>=40)?(h===22?12:idx+1):null;
  return{d,noT,h,mi,g,idx,near}}
 function load(cb){if(window.iztro)return cb();const s=document.createElement('script');s.src=IZ;s.onload=cb;s.onerror=()=>{const b=document.getElementById('mBody');if(b)b.innerHTML='<p class="note">紫微排盤工具載入失敗，請檢查網路後重新整理。</p>'};document.head.appendChild(s)}
 function stars(p){return p.majorStars.filter(s=>S[s.name])}
 function fmtStars(p){return p.majorStars.map(s=>s.name+(s.brightness?`（${s.brightness}）`:'')+(s.mutagen?`化${s.mutagen}`:'')).join('、')}
 function lead(A,name){const i=A.palaces.findIndex(p=>p.name===name);let p=A.palaces[i],own=stars(p),borrowed=false;
  if(!own.length){p=A.palaces[(i+6)%12];own=stars(p);borrowed=true}return{p0:A.palaces[i],p,own,borrowed}}
 function src(L){return `${L.p0.name}在${L.p0.earthlyBranch}${L.borrowed?`，沒有主星，借對面${L.p.name}的${fmtStars(L.p)}來看`:`：${fmtStars(L.p)}`}`}
 function pick(L,k){return L.own.map(s=>S[s.name][k]).join('<br>')}
 function render(){const box=document.getElementById('mBody');if(!box)return;const B=birth(),nm=LS.get(nameKey),call=nm?esc(nm):'你';
  if(!B.d){box.innerHTML='<p class="note">請先在上面輸入生日排盤。</p>';return}
  const saved=LS.get(hourKey),idx=saved!==''&&!isNaN(+saved)?+saved:B.idx;
  const sel=document.getElementById('mHour');if(sel)sel.value=String(idx);
  let A;try{A=window.iztro.astro.bySolar(B.d.replace(/-0?/g,'-').replace(/^-/,''),idx,B.g,true,'zh-TW')}catch(e){console.error(e);box.innerHTML='<p class="note">這個生日暫時排不出紫微盤，請再確認日期。</p>';return}
  const X=window.SKYX||{},cx=X.ctx?X.ctx():{},W=X.W8||{};
  const dmc=(cx.dm||'').charAt(0),dq=DM[dmc];
  let sun='',asc='';try{if(W.N){sun=X.ZNm[X.sgn(W.N.Sun)];asc=W.noT?'':X.ZNm[X.sgn(W.base)]}}catch(e){}
  const hd=cx.hd||'';
  const chans=[...new Set([...document.querySelectorAll('#chs .chip b')].flatMap(b=>b.textContent.split('-').map(Number)).filter(n=>n>=1&&n<=64))];
  const M=lead(A,'命宮'),F=lead(A,'福德'),G=lead(A,'官祿'),C=lead(A,'財帛'),P=lead(A,'夫妻'),Fr=lead(A,'僕役');
  const mu={};A.palaces.forEach(p=>[...p.majorStars,...p.minorStars].forEach(s=>{if(s.mutagen&&!mu[s.mutagen])mu[s.mutagen]={p:p.name,s:s.name}}));
  const sha=A.palaces.find(p=>p.name==='命宮').minorStars.filter(s=>SHA[s.name]).map(s=>s.name);
  const by=+B.d.slice(0,4),age=new Date().getFullYear()-by+1;
  const decs=A.palaces.map(p=>({p,r:p.decadal.range})).sort((a,b)=>a.r[0]-b.r[0]);const ci=decs.findIndex(x=>age>=x.r[0]&&age<=x.r[1]);
  const top=M.own.map(s=>s.name).join('、');
  const bright=M.own.map(s=>{const b=M.p.majorStars.find(x=>x.name===s.name).brightness;return b&&BR[b]?`${s.name}在這裡${BR[b]}`:''}).filter(Boolean).join('，');
  const q=(t,w)=>`<div class="cq">「${t}」${w?`<small>${w}</small>`:''}</div>`;
  const ch=(n,t,body,s)=>`<div class="ch"><h3><b>${n}</b>${t}</h3>${body}</div>`;
  const decLine=x=>x?`<b>${x.r[0]}–${x.r[1]} 歲</b>（${x.p.heavenlyStem}${x.p.earthlyBranch}・${x.p.name}${stars(x.p).length?'・'+stars(x.p).map(s=>s.name).join('、'):''}）：${DEC[x.p.name]}。`:'';
  const cur=decs[ci],prev=decs[ci-1],next=decs[ci+1];
  let html=`<p>${call}，Ruby 想跟你說：你的命宮在「${M.p0.earthlyBranch}」，${M.borrowed?`這一宮沒有主星，像一間留白的房間，借對面的${top}來看。留白的人可塑性很高，環境和身邊的人對你影響很大。`:`住著${top}。`}${dq?`八字裡，你是「${cx.dm}」。`:''}這份說明書不是在告訴你命運，而是像一本產品說明書：告訴你自己是怎麼運作的、怎麼用最順。</p><p class="note">先說清楚：八字、紫微、星座、人類圖是古人和前人留下的象徵系統，不是科學。我們保證的是「算得對、說得有出處」：排盤用公開的演算法，引用的原文都對過古籍。對照的時候，請以你自己的真實經驗為準，對得上的地方就放心發揮。</p><p class="srcline">出處：紫微星性引自《紫微斗數全書》〈諸星問答論〉；八字日主引自《滴天髓》〈天干論〉；人類圖閘門對應《周易》大象；排盤用開源程式 iztro、lunar-javascript、astronomy-engine。白話解讀是 Ruby 依原文寫成的生活建議。</p>
<table><tr><td>天生配備</td><td>${M.own.map(s=>S[s.name][1]).join('')}</td></tr><tr><td>最好的用法</td><td>${M.own.map(s=>S[s.name][2]).join('')}</td></tr><tr><td>發展方向</td><td>${G.own.map(s=>S[s.name][5]).join('')}</td></tr><tr><td>金錢</td><td>${C.own.map(s=>S[s.name][6]).join('')}</td></tr><tr><td>這十年</td><td>${cur?`${cur.r[0]}–${cur.r[1]} 歲，${DEC[cur.p.name]}`:'—'}</td></tr></table>`;
  html+=ch('壹','天生配備',`<p>${call}，${pick(M,1)}${bright?`（${bright}。）`:''}</p>${(M.own.length||dq)?'<p>古書裡是這樣寫的：</p>':''}${M.own.map(x=>q(S[x.name][0],x.name)).join('')}${dq?q(dq[0],'日主'+cx.dm)+`<p>你的日主是${cx.dm}，${dq[1]}。</p>`:''}${sun?`<p>星盤上，你的太陽在${sun}座${asc?`、上升在${asc}座`:''}，這是你「想成為的樣子」${asc?'和「別人第一眼看到的你」':''}。</p>`:''}${hd?`<p>人類圖上你是${hd}：${HDW[hd]||''}。</p>`:''}${chans.length?`<p>人類圖的 64 個閘門，編號和《易經》64 卦一一對應。你的通道用到這幾卦：</p>`+chans.map(g=>q(YX[g-1],`第 ${g} 號閘門・${GN[g-1]}卦`)).join(''):''}`,`紫微 ${src(M)}${dq?`｜八字 日主${cx.dm}`:''}${sun?`｜星盤 太陽${sun}${asc?'、上升'+asc:''}`:''}${hd?`｜人類圖 ${hd}`:''}`);
  html+=ch('貳','最好的使用方式',`<p>${pick(M,2)}</p>${hd&&HDW[hd]?`<p>再加上人類圖的提醒：${HDW[hd]}。</p>`:''}`,`紫微 ${src(M)}${hd?`｜人類圖 ${hd}`:''}`);
  html+=ch('參','能量來源與充電',`<p>${pick(M,4)}</p><p>你的福德宮（內心、享受）${F.borrowed?'沒有主星，借對面來看':''}有${F.own.map(s=>s.name).join('、')}：${pick(F,4)}</p>`,`紫微 ${src(M)}｜${src(F)}`);
  html+=ch('肆','容易當機的時候，和重開機的方法',`<p>${pick(M,3)}</p>${sha.length?`<p>你的命宮還有${sha.join('、')}：${sha.map(s=>SHA[s]).join('；')}。這些不是缺點，是你需要多照顧自己的地方。</p>`:''}${mu['忌']?`<p>你的${MU['忌'][0]}在「${PT[mu['忌'].p]||mu['忌'].p}」（${mu['忌'].s}化忌），這${MU['忌'][1]}。</p>`:''}<p><b>重開機方法：</b>先停下來，做一件能幫你充電的事（${pick(M,4).replace(/<br>/g,'；').replace(/。$/,'')}），再回來處理問題。</p>`,`紫微 ${src(M)}${sha.length?'、'+sha.join('、'):''}${mu['忌']?`｜生年化忌 ${mu['忌'].s}在${mu['忌'].p}`:''}`);
  html+=ch('伍','適合發展的方向',`<p>你的官祿宮（事業）${G.borrowed?'沒有主星，借對面的星來看，':''}有${G.own.map(s=>s.name).join('、')}：${pick(G,5)}</p>${mu['權']?`<p>你的${MU['權'][0]}在「${PT[mu['權'].p]||mu['權'].p}」，這${MU['權'][1]}。</p>`:''}${mu['科']?`<p>${MU['科'][0]}在「${PT[mu['科'].p]||mu['科'].p}」，這件事${MU['科'][1]}。</p>`:''}<p>${call}可以從這裡挑一個方向，先用「小規模試試看」的方式開始，做了有沒有開心、有沒有人來問你，就是最好的答案。</p>`,`紫微 ${src(G)}${mu['權']?`｜化權 ${mu['權'].s}在${mu['權'].p}`:''}${mu['科']?`｜化科 ${mu['科'].s}在${mu['科'].p}`:''}`);
  html+=ch('陸','金錢使用方式',`<p>${pick(C,6)}</p>${mu['祿']?`<p>你的${MU['祿'][0]}在「${PT[mu['祿'].p]||mu['祿'].p}」，這裡${MU['祿'][1]}。</p>`:''}`,`紫微 ${src(C)}${mu['祿']?`｜化祿 ${mu['祿'].s}在${mu['祿'].p}`:''}`);
  html+=ch('柒','和人相處的說明',`<p><b>親密關係：</b>${pick(P,7)}</p><p><b>朋友與團隊：</b>你的僕役宮有${Fr.own.map(s=>s.name).join('、')}，你身邊容易出現${Fr.own.map(s=>S[s.name][1].split('，')[0]).join('、')}的朋友。</p>`,`紫微 ${src(P)}｜${src(Fr)}`);
  html+=ch('捌','這十年的節奏',`<p>紫微斗數每十年換一個「大限」，像人生換季。以下用虛歲：</p><p>${[prev,cur,next].filter(Boolean).map(x=>(x===cur?'👉 ':'')+decLine(x)).join('<br>')}</p><p>${call}，現在這十年的重點是「${cur?DEC[cur.p.name]:''}」。不用一次做到，每個月挑一件小事往這個方向走就好，可以搭配上面「這個月的星空」一起看。</p>`,`紫微 大限｜目前虛歲 ${age} 歲`);
  html+=`<div class="acts"><button type="button" class="mGo" data-go="chatgpt">帶去 ChatGPT，寫成更完整的說明書</button><button type="button" class="mGo ghost" data-go="claude">帶去 Claude</button></div><p class="note" id="mMsg" role="status" style="text-align:center"></p><p class="note" style="font-size:12px;opacity:.7;text-align:center">說明書是象徵和參考，不是預言；健康、法律、投資的事請找專業。</p>`;
  box.innerHTML=html;
  box.querySelectorAll('.mGo').forEach(b=>b.onclick=()=>{const t=`# 我的使用說明書（請幫我寫得更完整）\n\n以下是「造自己的宇宙」依照我的紫微斗數、八字、星盤和人類圖整理的使用說明書。請用溫柔、白話的繁體中文，稱呼我「${nm||'你'}」，幫我：\n1. 每一章再寫深一點，加上生活中的例子。\n2. 把四套系統互相呼應和有拉扯的地方說清楚。\n3. 最後給我「三個適合的發展方向」，每個附一個這個月就能試的小行動。\n4. 寫完問我三個問題，幫我更認識自己。\n不要預言、不要做醫療或投資判斷；不要自己補算沒給的資料。\n\n${box.innerText.replace(/帶去 ChatGPT[\s\S]*$/,'').trim()}`;
   const ok=X.copy?X.copy(t):false;window.open({chatgpt:'https://chatgpt.com/',claude:'https://claude.ai/new'}[b.dataset.go],'_blank','noopener');document.getElementById('mMsg').textContent=ok?'已經複製好了，在新開的對話框貼上就好。':'這個瀏覽器不讓我自動複製，請長按選取上面的文字。'});
 }
 function open(){put();const B=birth();const w=document.getElementById('mWarn');
  if(w){w.hidden=!(B.near!=null||B.noT);w.innerHTML=B.noT?'紫微斗數要用出生時辰排，你勾了「不知道出生時間」，可以先在下面選一個大概的時辰。':`你出生在 ${String(B.h).padStart(2,'0')}:${String(B.mi).padStart(2,'0')}，剛好在兩個時辰的交界。如果有老師幫你定過時辰，或覺得內容不像你，可以在上面切換成「${HN[B.near]}時」看看。`}
  load(render)}
 function build(){if(document.getElementById('manual'))return;const tabs=document.getElementById('tabs'),hdp=document.getElementById('hdp');if(!tabs||!hdp)return;
  const b=document.createElement('button');b.setAttribute('role','tab');b.dataset.t='manual';b.setAttribute('aria-selected','false');b.innerHTML='📖 使用說明書';tabs.appendChild(b);
  const s=document.createElement('section');s.className='band';s.id='manual';s.dataset.tab='manual';s.hidden=true;
  s.innerHTML=`<div class="wrap"><div class="intro"><h2>我的使用說明書</h2><p class="lede">用紫微斗數、八字、星盤和人類圖，整理出「你是怎麼運作的、怎麼用最順」。</p>
<div class="who"><input id="mName" maxlength="12" placeholder="想被怎麼稱呼？（只存在你的手機）"><select id="mHour" aria-label="出生時辰">${HN.map((n,i)=>`<option value="${i}">${n}時 ${HR[i]}</option>`).join('')}</select></div><p class="warn" id="mWarn" hidden></p></div><div id="mBody"><p class="note" style="text-align:center">說明書準備中…</p></div></div>`;
  (document.getElementById('gift')||hdp).after(s);
  const nm=document.getElementById('mName');nm.value=LS.get(nameKey);nm.addEventListener('change',()=>{LS.set(nameKey,nm.value.trim());if(window.iztro)render()});
  document.getElementById('mHour').addEventListener('change',e=>{LS.set(hourKey,e.target.value);if(window.iztro)render()});
  b.addEventListener('click',open);
  const sl=document.getElementById('mHour');const B=birth();const sv=LS.get(hourKey);sl.value=sv!==''?sv:String(B.idx)}
 const orig=window.skyAfter;
 window.skyAfter=function(){const r=orig&&orig.apply(this,arguments);try{try{localStorage.removeItem(hourKey)}catch(e){}build();const s=document.getElementById('manual');if(s&&!s.hidden)open();else{const sl=document.getElementById('mHour');if(sl)sl.value=String(birth().idx)}}catch(e){console.error(e)}return r};
 if(window.SKYX&&window.SKYX.W8&&window.SKYX.W8.N)build();
})();

/* 每個分頁開頭一句出處 */
(function(){const SRC={astro:'出處：行星位置用 astronomy-engine 天文計算；宮主星、入廟擢升依托勒密《四書》（Tetrabiblos）卷一第 17、19 章；整宮制。十二宮的生活說法是現代白話整理。',hdp:'出處：人類圖由 Ra Uru Hu 於 1987 年創立（參考《The Definitive Book of Human Design》）；64 閘門對應《易經》64 卦；行星位置用 astronomy-engine 計算。',res:'出處：日主說法依《滴天髓》〈天干論〉；排盤用 lunar-javascript 萬年曆，以節氣定月、立春換年。'};
 function put(){for(const id in SRC){const w=document.querySelector('#'+id+' .wrap');if(!w||w.querySelector('.srcline'))continue;const p=document.createElement('p');p.className='srcline';p.textContent=SRC[id];const h=w.querySelector('h2');h?h.after(p):w.prepend(p)}}
 const st=document.createElement('style');st.textContent='.srcline{font-size:12.5px;opacity:.72;text-align:center;margin:2px auto 12px;max-width:640px;line-height:1.7}';document.head.appendChild(st);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put()})();

/* ---------- 2026-12-23 星空神秘版：補蓋各區塊的淺色底（放最後、用 !important） ---------- */
(function nightFix(){
 const css=`#hello .av{background:linear-gradient(135deg,#4a3170,#2b1d52)!important;box-shadow:0 0 18px rgba(227,196,143,.3)!important}
#hello blockquote,#dict details,#manual .ch,#manual td,#manual .cq{background:rgba(26,19,48,.66)!important;border-color:rgba(227,196,143,.28)!important;color:#f3ecf9!important}
#manual .warn{background:rgba(227,196,143,.14)!important;color:#f3ecf9!important}
#dict dt,#manual td:first-child{color:#e8c68a!important}
.sig a,#angel button.tp,#manual .who input,#manual .who select,#angel textarea{background:rgba(26,19,48,.7)!important;border-color:rgba(227,196,143,.35)!important;color:#f3ecf9!important}
#angel button.tp[aria-pressed="true"]{background:linear-gradient(135deg,#e8c68a,#eaa2b5)!important;color:#1d1433!important}
#manual .ch h3 b{background:linear-gradient(135deg,#e8c68a,#f3dcb0)!important;color:#1d1433!important}
#angel .face{color:#3b3050}
#angel .face .blk{color:#3b3050}`;
 const st=document.createElement('style');st.textContent=css;
 const add=()=>document.head.appendChild(st);add();
 /* 之後才載入的區塊樣式會插在後面，這裡再把自己移到最後 */
 new MutationObserver(()=>{if(document.head.lastElementChild!==st)add()}).observe(document.head,{childList:true});
})();
