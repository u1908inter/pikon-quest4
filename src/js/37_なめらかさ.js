/* ===== 動きのなめらかさ ===== */
var SMOOTH=true,FRB=0;
/* 絵を初めて作るとカクつくので、1コマで絵作りに使うのは約3ミリ秒まで。足りないときは近い向きの絵で代用する */
{const _fr=frame;frame=function(k,p,s,yaw,ph){const php=WALK[k]?(ph||0):0,i=((Math.round((yaw||0)/TAU*NF)%NF)+NF)%NF,b=k+'|'+p+'|'+s+'|';
 const hit=FR[b+i+'|'+php];if(hit)return hit;
 if(FRB>=3){for(let d=1;d<=8;d++){for(const j of[i+d,i-d]){const f=FR[b+((j%NF)+NF)%NF+'|'+php];if(f){WQ.push([k,p,s,yaw,ph]);return f}}}
  for(let q=0;q<NPH;q++){const f=FR[b+i+'|'+q];if(f)return f}}
 const t0=performance.now(),r=_fr(k,p,s,yaw,ph);FRB+=performance.now()-t0;return r}}
/* 出撃の前後のすきまに、よく使う絵を先に作っておく */
const WQ=[];
function warmStep(){}
const ric=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>6}),50));
(function idle(dl){let n=0;while(WQ.length&&dl.timeRemaining()>3&&n<8){const[k,p,s,yaw,ph]=WQ.shift();const php=WALK[k]?(ph||0):0,i=((Math.round((yaw||0)/TAU*NF)%NF)+NF)%NF;if(!FR[k+'|'+p+'|'+s+'|'+i+'|'+php]){FRB=-99;frame(k,p,s,yaw,ph);FRB=0;n++}}ric(idle)})({timeRemaining:()=>0});
function warmFor(ts){for(const t of ts){const d=ET[t];if(!d)continue;const s=d.sc,p=d.p;for(let i=0;i<NF;i++){WQ.push([d.s,p,s,i/NF*TAU,0]);if(WALK[d.s]&&i%4===0)for(let q=1;q<NPH;q++)WQ.push([d.s,p,s,i/NF*TAU,q])}}}
function warmHero(){const k=heroK(),p=heroPal();for(let i=0;i<NF;i++){WQ.unshift([k,p,3,i/NF*TAU,0]);if(WALK[k])for(let q=1;q<NPH;q++)WQ.push([k,p,3,i/NF*TAU,q])}}
{const _st=start;start=function(){const r=_st.apply(this,arguments);try{G.bossPick=Math.random()<.5?'boss':'boss2';if(!S.bgmOff)bgmPre(G.bossPick);WQ.length=0;warmHero();const st=stE();warmFor([...(st.m||[]),st.b].filter(Boolean))}catch(e){}return r}}
/* 動きが重い端末では、画面の演出を自動で軽めにする（一度だけ。設定で戻せる） */
{const ft=[];let lt=0,bad=0,chk=0;(function mon(ts){requestAnimationFrame(mon);const d=lt?ts-lt:0;lt=ts;if(!G||G.pause||G.end||G.sp==='preview'||document.hidden||!d||d>250){return}ft.push(d);if(ft.length>120)ft.shift();chk+=d;
 if(chk<3000||ft.length<60)return;chk=0;const a=ft.slice().sort((x,y)=>x-y),med=a[a.length>>1];if(med>26)bad++;else bad=0;
 if(bad>=2&&!S.fxLo&&!S.fxAuto){S.fxLo=1;S.fxAuto=1;save();toast('動きが重そうなので、画面の演出を「軽め」にしました（その他タブの設定で戻せます）')}})(0)}
