/* ---------- 音 ---------- */
let AC=null,M=null;const thr={};
function au(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const cp=AC.createDynamicsCompressor();cp.threshold.value=-14;cp.knee.value=12;cp.ratio.value=4;cp.attack.value=.003;cp.release.value=.2;cp.connect(AC.destination);
 M=AC.createGain();M.gain.value=seVol();M.connect(cp);
 /* 残響（小さな部屋くらい） */const L=Math.floor(AC.sampleRate*1.1),ir=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}
 const cv=AC.createConvolver();cv.buffer=ir;REVB=AC.createGain();REVB.gain.value=.22;REVB.connect(cv);cv.connect(M);
 /* ノイズは一度だけ作って使い回す */const nl=AC.sampleRate*2;NB=AC.createBuffer(1,nl,AC.sampleRate);const nd=NB.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1}AC.resume()}catch(e){}}
let REVB=null,NB=null;
/* 音の部品：f2 で音程を動かす、dl で遅らせる。四角・のこぎり波は少しこもらせて耳に痛くないように */
function tone(t,f,d,v,f2,dl,o){if(!AC)return;o=o||{};const s=AC.currentTime+(dl||0),n=AC.createGain(),at=o.at||.004,end=s+d;
 n.gain.setValueAtTime(0,s);n.gain.linearRampToValueAtTime(v,s+at);n.gain.exponentialRampToValueAtTime(.0008,end);
 let out=n;if(t==='square'||t==='sawtooth'){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.min(9000,Math.max(f,f2||0)*(o.br||5));lp.Q.value=.5;n.connect(lp);out=lp}
 out.connect(M);if(REVB&&o.rv!==0)out.connect(REVB);
 const mk=(det,g2)=>{const os=AC.createOscillator();os.type=t;os.frequency.setValueAtTime(f,s);if(f2)os.frequency.exponentialRampToValueAtTime(Math.max(20,f2),end);os.detune.value=det;if(g2!==1){const gg=AC.createGain();gg.gain.value=g2;os.connect(gg).connect(n)}else os.connect(n);os.start(s);os.stop(end+.03)};
 mk(0,1);if(o.det)mk(o.det,.6)}
function noise(d,v,f,o){if(!AC||!NB)return;o=o||{};const s=AC.currentTime+(o.dl||0),src=AC.createBufferSource(),fl=AC.createBiquadFilter(),n=AC.createGain();src.buffer=NB;fl.type=o.ty||'lowpass';fl.frequency.setValueAtTime(f,s);if(o.f2)fl.frequency.exponentialRampToValueAtTime(o.f2,s+d);fl.Q.value=o.q||.7;
 const at=o.at||.002;n.gain.setValueAtTime(0,s);n.gain.linearRampToValueAtTime(v,s+at);n.gain.exponentialRampToValueAtTime(.0008,s+d);src.connect(fl).connect(n).connect(M);if(REVB&&o.rv)n.connect(REVB);src.start(s,Math.random()*1.5);src.stop(s+d+.03)}
/* BGM（拠点の曲など。ファイルは bgm/ に置く） */
const BGM={el:null,want:null,fade:null};
/* 音量（設定とポーズ画面で変えられる。0〜100） */
const bgmVol=()=>.4*((S&&S.bgmV!=null?S.bgmV:70)/100),seVol=()=>.5*((S&&S.seV!=null?S.seV:100)/100);
/* ステージごとのBGM（ファイルがあるものだけ） */
const STAGE_BGM={grass:'grass',forest:'forest',cave:'cave',desert:'desert',snow:'snow',hell:'hell'};
function bgm(name){BGM.want=name;const el=BGM.el;clearInterval(BGM.fade);
 if(!name||S.bgmOff){if(el&&!el.paused){BGM.fade=setInterval(()=>{el.volume=Math.max(0,el.volume-.05);if(el.volume<=0){el.pause();clearInterval(BGM.fade)}},40)}return}
 if(!el||el.dataset.n!==name){if(el){el.pause();try{el.currentTime=0}catch(_){}}BGM.el=bgmEl(name)}
 const a=BGM.el;a.volume=bgmVol()*(G&&G.pause?.33:1);if(a.paused)a.play().catch(()=>{})}
/* 曲の先読み（切りかえで無音にならないように） */
const BGMC={};function bgmEl(name){let a=BGMC[name];if(!a){a=new Audio('bgm/'+name+'.mp3');a.loop=true;a.preload='auto';a.dataset.n=name;BGMC[name]=a}return a}
function bgmPre(...ns){for(const n of ns)if(n)try{const a=bgmEl(n);if(a.readyState<2)a.load()}catch(_){}}
addEventListener('pointerdown',()=>{if(BGM.want&&!S.bgmOff&&(!BGM.el||BGM.el.paused))bgm(BGM.want)},true);
const mid=m=>440*Math.pow(2,(m-69)/12);
function once(k,ms){const n=performance.now();if(n-(thr[k]||0)<ms)return false;thr[k]=n;return true}
const SE={
 /* 剣を振る：風を切る音 */
 swing(){noise(.14,.7,900,{ty:'bandpass',f2:3600,q:.9,at:.02});noise(.05,.12,6000,{ty:'highpass',dl:.03})},
 /* 当たり：鈍い衝撃＋はじける音 */
 hit(){if(!once('hit',35))return;tone('sine',190,.09,.16,55,0,{rv:0});noise(.05,.11,2600,{ty:'bandpass',q:1.2});tone('square',420,.03,.03,200,0,{rv:0})},
 /* JUST：澄んだきらめき */
 just(){tone('triangle',1319,.18,.09,0,0,{det:9});tone('triangle',1976,.3,.07,0,.04,{det:-9});tone('sine',2637,.4,.04,0,.08);noise(.25,.05,7000,{ty:'highpass',dl:.03,rv:1})},
 bounce(){if(once('bn',45)){tone('sine',140,.16,.22,48,0,{rv:0});noise(.09,.12,600)}},
 /* 爆発：低い響き＋残響 */
 boom(){if(once('boom',70)){noise(.55,.34,1400,{f2:160,rv:1,at:.005});tone('sine',85,.5,.22,30);tone('sawtooth',60,.35,.06,30,0,{br:3})}},
 /* 雷：鋭い裂け目＋ごろごろ */
 thunder(){if(once('th',60)){noise(.07,.22,5000,{ty:'highpass'});noise(.9,.18,700,{f2:120,dl:.04,at:.04,rv:1});tone('sawtooth',1500,.1,.035,180)}},
 dodge(){noise(.16,.24,2400,{ty:'bandpass',f2:7000,q:.8,at:.03})},
 jdodge(){[84,88,91,96].forEach((m,i)=>{tone('sine',mid(m),.5,.07,0,i*.045);tone('triangle',mid(m+12),.3,.025,0,i*.045)});noise(.3,.04,8000,{ty:'highpass',rv:1})},
 /* ピコーン：シリーズおなじみの、ひらめきの音 */
 pikon(){[72,76,79,84,88].forEach((m,i)=>tone('square',mid(m),.22,.085,0,i*.06,{det:8,br:6}));tone('triangle',mid(96),.7,.06,0,.3,{det:6});tone('sine',mid(100),.8,.035,0,.36);noise(.5,.035,9000,{ty:'highpass',dl:.3,rv:1})},
 /* レベルアップ：上がって和音で終わる */
 lv(){[72,76,79].forEach((m,i)=>tone('square',mid(m),.12,.065,0,i*.07,{det:7}));[84,88,91].forEach(m=>tone('triangle',mid(m),.6,.06,0,.21,{det:6}));tone('sine',mid(96),.7,.03,0,.24)},
 /* ダメージを受けた：重い一撃 */
 hurt(){tone('sawtooth',200,.22,.12,55,0,{br:3});tone('sine',110,.2,.16,40,0,{rv:0});noise(.12,.12,1200)},
 /* 画面のボタン：やわらかいクリック */
 pick(){if(once('pk',40)){tone('sine',1250,.05,.05,900,0,{rv:0});noise(.02,.03,4000,{ty:'highpass'})}},
 drop(r){if(r===1)tone('sine',1568,.25,.05,0,0,{det:5});if(r===2){[79,84,88].forEach((m,i)=>tone('triangle',mid(m),.4,.07,0,i*.08,{det:6}));noise(.4,.03,8000,{ty:'highpass',dl:.16,rv:1})}if(r>=3){SE.pikon();[96,100,103,108].forEach((m,i)=>tone('sine',mid(m),.6,.05,0,.35+i*.1,{det:5}))}},
 /* ボス登場：低いうなり */
 boss(){tone('sawtooth',55,1.2,.12,48,0,{det:14,br:4,at:.25});tone('sawtooth',82,1.1,.07,70,.05,{det:-11,br:4,at:.3});noise(1.2,.1,300,{at:.4,rv:1});tone('sine',41,1.2,.18,0,0,{at:.2})},
 slam(){if(once('sl',60)){noise(.35,.28,600,{f2:120,rv:1});tone('sine',72,.35,.24,32)}},
 clear(){[72,76,79,84,79,84,88].forEach((m,i)=>tone('square',mid(m),.22,.07,0,i*.1,{det:7}));[84,88,91,96].forEach(m=>tone('triangle',mid(m),1.1,.045,0,.7,{det:6}))}};

/* 画面が裏にまわったら（アプリ切りかえ・タブ切りかえ・画面オフ）、音をすべて止める。もどったら再開 */
function bgHide(h){try{if(h){for(const k in BGMC){const a=BGMC[k];if(!a.paused)a.pause()}if(AC&&AC.state==='running')AC.suspend()}else{if(AC)AC.resume();if(BGM.want&&!S.bgmOff&&BGM.el&&BGM.el.paused)BGM.el.play().catch(()=>{})}}catch(e){}}
document.addEventListener('visibilitychange',()=>bgHide(document.hidden));
addEventListener('pagehide',()=>bgHide(true));addEventListener('pageshow',()=>{if(!document.hidden)bgHide(false)});
