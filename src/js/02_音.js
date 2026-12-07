/* ---------- 音 ---------- */
let AC=null,M=null;const thr={};
function au(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();M=AC.createGain();M.gain.value=seVol();M.connect(AC.destination)}AC.resume()}catch(e){}}
function tone(t,f,d,v,f2,dl){if(!AC)return;const s=AC.currentTime+(dl||0),o=AC.createOscillator(),n=AC.createGain();o.type=t;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);n.gain.setValueAtTime(v,s);n.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(n).connect(M);o.start(s);o.stop(s+d+.02)}
function noise(d,v,f){if(!AC)return;const b=AC.createBuffer(1,Math.floor(AC.sampleRate*d),AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),n=AC.createGain();s.buffer=b;fl.type='lowpass';fl.frequency.value=f;n.gain.value=v;s.connect(fl).connect(n).connect(M);s.start()}
/* BGM（拠点の曲など。ファイルは bgm/ に置く） */
const BGM={el:null,want:null,fade:null};
/* 音量（設定とポーズ画面で変えられる。0〜100） */
const bgmVol=()=>.4*((S&&S.bgmV!=null?S.bgmV:70)/100),seVol=()=>.5*((S&&S.seV!=null?S.seV:100)/100);
/* ステージごとのBGM（ファイルがあるものだけ） */
const STAGE_BGM={grass:'grass',forest:'forest',cave:'cave',desert:'desert',snow:'snow',hell:'hell'};
function bgm(name){BGM.want=name;const el=BGM.el;clearInterval(BGM.fade);
 if(!name||S.bgmOff){if(el&&!el.paused){BGM.fade=setInterval(()=>{el.volume=Math.max(0,el.volume-.05);if(el.volume<=0){el.pause();clearInterval(BGM.fade)}},40)}return}
 if(!el||el.dataset.n!==name){if(el)el.pause();BGM.el=new Audio('bgm/'+name+'.mp3');BGM.el.loop=true;BGM.el.dataset.n=name}
 const a=BGM.el;a.volume=bgmVol()*(G&&G.pause?.33:1);if(a.paused)a.play().catch(()=>{})}
addEventListener('pointerdown',()=>{if(BGM.want&&!S.bgmOff&&(!BGM.el||BGM.el.paused))bgm(BGM.want)},true);
const mid=m=>440*Math.pow(2,(m-69)/12);
function once(k,ms){const n=performance.now();if(n-(thr[k]||0)<ms)return false;thr[k]=n;return true}
const SE={
 swing(){noise(.06,.07,3200)},hit(){if(once('hit',30))tone('square',220,.05,.05,110)},
 just(){tone('square',988,.06,.07);tone('square',1480,.12,.07,0,.04)},
 bounce(){if(once('bn',45)){tone('triangle',150,.12,.2,55);noise(.08,.12,700)}},
 boom(){if(once('boom',70)){noise(.4,.3,900);tone('sawtooth',90,.3,.14,40)}},
 thunder(){if(once('th',60)){noise(.25,.2,4500);tone('sawtooth',1300,.12,.04,200)}},
 dodge(){noise(.1,.06,6000)},jdodge(){[84,91,96].forEach((m,i)=>tone('sine',mid(m),.25,.07,0,i*.05))},
 pikon(){[72,76,79,84,88].forEach((m,i)=>tone('square',mid(m),.18,.1,0,i*.06))},
 lv(){[72,76,79,84].forEach((m,i)=>tone('square',mid(m),.12,.07,0,i*.07))},
 hurt(){tone('sawtooth',180,.18,.12,60)},pick(){if(once('pk',40))tone('square',1400,.04,.04)},
 drop(r){if(r===1)tone('sine',1568,.15,.05);if(r===2)[79,84,88].forEach((m,i)=>tone('triangle',mid(m),.3,.08,0,i*.08));if(r>=3){SE.pikon();[96,100,103,108].forEach((m,i)=>tone('sine',mid(m),.45,.06,0,.35+i*.1))}},
 boss(){tone('sawtooth',110,.7,.16,50)},slam(){if(once('sl',60)){noise(.3,.25,500);tone('sine',70,.3,.2,35)}},
 clear(){[72,76,79,84,79,84,88].forEach((m,i)=>tone('square',mid(m),.2,.08,0,i*.1))}};

