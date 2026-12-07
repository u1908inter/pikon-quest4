// 系統図つきのひらめきを含めた通し試算（技は出撃をまたいで持ち越す）
window.botLoop=function(maxT,onTick){const P=G.P,J=job(),mel=J.atk==='melee',dt=1/30;let next=0,minHp=P.hp,bossT0=0;
 while(!G.end&&G.t<maxT){let tg=null,bd=1e9;for(const e of G.E){if(e.dead)continue;const d=Math.hypot(e.x-P.x,e.y-P.y)-(e.d.boss?40:0);if(d<bd){bd=d;tg=e}}
  let danger=null;for(const t of G.tele)if(!t.dead&&t.dmg&&inTele(t,P.x,P.y)){danger=t;break}let vx=0,vy=0;
  if(!danger){let n=0,cx=0,cy=0;for(const e of G.E){if(e.dead||e.fly)continue;if(Math.hypot(e.x-P.x,e.y-P.y)<e.r+26){n++;cx+=e.x;cy+=e.y}}if(n>=3&&P.dcd<=0&&Math.random()<BOT.skill*.25){const a=Math.atan2(P.y-cy/n,P.x-cx/n);BOT.v=[Math.cos(a),Math.sin(a)];dodgePress()}}
  if(danger){const rem=danger.d-danger.t;if(rem<.25&&P.dcd<=0&&Math.random()<BOT.skill*.9+.05){const a=Math.atan2(P.y-danger.y,P.x-danger.x);BOT.v=[Math.cos(a),Math.sin(a)];dodgePress()}else{const a=Math.atan2(P.y-danger.y,P.x-danger.x);vx=Math.cos(a);vy=Math.sin(a)}}
  else if(tg){const dx=tg.x-P.x,dy=tg.y-P.y,d=Math.hypot(dx,dy),want=mel?(J.mel?J.mel.r[0]:48)*.6+tg.r:150;if(d>want+6){vx=dx/d;vy=dy/d}else if(!mel&&d<want-40){vx=-dx/d;vy=-dy/d}
   P.face=Math.atan2(dy,dx);const W=JW(),e=G.t-P.sw;if(d<(mel?((J.mel?J.mel.r[1]:60)*(1+ST.area/100)+tg.r):320)){if(e>W.end){atkPress();next=Math.random()<BOT.skill?R(W.a,W.b):R(W.min,W.end)}else if(e>=next&&e>=W.min){atkPress();next=Math.random()<BOT.skill?R(W.a,W.b):R(W.min,W.end)}}
   for(let i=0;i<2;i++)if(P.cd[i]<=0&&S.tech[tk()[i]]&&d<180)useTech(i)}
  BOT.v=[vx,vy];if(G.boss&&!bossT0)bossT0=G.t;G.hintP=0;update(dt);minHp=Math.min(minHp,P.hp);if(onTick)onTick()}
 return{k:G.end?G.end.k:'timeout',t:G.t,minHp:Math.round(minHp/P.max*100)}};
/* 技の付け方：先へ進める技（まだひらめいていない次がある技）を優先、なければ段の高い技 */
window.botEquip=function(){const L=Object.keys(S.tech).filter(k=>TINFO[k]&&(TINFO[k].j===S.job||S.job==='hirame'));const kids=k=>Object.keys(TINFO).some(c=>TINFO[c].pre===k&&!S.tech[c]);
 L.sort((a,b)=>(kids(b)-kids(a))||(TINFO[b].s-TINFO[a].s));S.teq[S.job]=L.slice(0,2)};
/* 物語を最初から通しで遊ぶ（レベル・技・装備の強さを持ち越す） */
window.simStory=function(job,skill,maxRuns){let lv=1,xp=0,clr=0,gearL=1,runs=0,T=0,fails=0,deaths=0;const log=[],tl=[];let tech={},hp={};
 while(clr<10&&runs<(maxRuns||300)){const L=fails>=3?Math.max(1,clr):Math.min(10,clr+1);
  simSetup({job,lv,xp,L,gearL,skill,techs:[]});S.tech=JSON.parse(JSON.stringify(tech));S.hp=hp;botEquip();calc();BOT.skill=skill;start(L);const before=new Set(Object.keys(S.tech));
  const r=botLoop(900);runs++;T+=r.t;lv=jst().lv;xp=jst().xp;tech=JSON.parse(JSON.stringify(S.tech));hp=S.hp||{};
  for(const k of Object.keys(S.tech))if(!before.has(k))tl.push([k,TINFO[k]?(TINFO[k].hid?'隠':TINFO[k].s+1):'?',L,Math.round(T/60)]);G=null;
  if(r.k==='clear'){if(L>clr){clr=L;log.push([L,runs,lv,Math.round(T/60)])}gearL=Math.max(gearL,L);fails=0}else{fails++;deaths++}}
 return{clr,runs,deaths,lv,min:Math.round(T/60),log,learned:Object.keys(tech).length,tl}};
/* 深淵：エンディング後の装備で、何層まで勝てるか（技は3段目まで） */
window.simAb2=function(job,deps,n){const out={};const T=TREE[job];const best=[T.L[0][2],T.L[1][2]];for(const a of deps){const R=[];for(let i=0;i<(n||4);i++){simSetup({job,lv:Math.min(999,40+a*4),L:10,gearL:10,legend:1,tn:120,tree:1,ending:1,pg:a*2,gearAb:a,techs:best,ta:6,tmod:1});SIMDQ=a;calc();BOT.skill=.7;start(10,a);const r=botLoop(240);R.push(r);G=null}
 out[a]={clear:R.filter(r=>r.k==='clear').length+'/'+R.length,t:Math.round(R.reduce((s,r)=>s+r.t,0)/R.length),minHp:Math.round(R.reduce((s,r)=>s+r.minHp,0)/R.length)}}return out};
/* 真・魔王・賞金首・宝の地図（金）の手ごたえ */
window.simSp=function(job,kind,lv,ab,n){const R=[];const T=TREE[job];for(let i=0;i<(n||4);i++){simSetup({job,lv,L:10,gearL:10,legend:1,tn:120,tree:1,ending:1,pg:ab*2,gearAb:ab,techs:[T.L[0][2],T.L[1][2]]});SIMDQ=ab;calc();BOT.skill=.7;S.abBest=Math.max(30,ab);
 if(kind==='shin')startShin();else if(kind==='bounty'){S.clr=10;startSp('bounty')}else if(kind==='mapg'){S.mapR={b:0,s:0,g:1};startSp('map:g')}
 const r=botLoop(400);R.push(r);G=null}return{clear:R.filter(r=>r.k==='clear').length+'/'+R.length,t:Math.round(R.reduce((s,r)=>s+r.t,0)/R.length),minHp:Math.round(R.reduce((s,r)=>s+r.minHp,0)/R.length)}};
window.simAb3=function(job,deps,n,techs,lvF){const out={};for(const a of deps){const R=[];for(let i=0;i<(n||3);i++){simSetup({job,lv:Math.min(999,lvF?lvF(a):40+a*4),L:10,gearL:10,legend:1,tn:120,tree:1,ending:1,pg:a*2,gearAb:a,techs,ta:6,tmod:1});SIMDQ=a;calc();BOT.skill=.7;start(10,a);const r=botLoop(240);R.push(r);G=null}
 out[a]={clear:R.filter(r=>r.k==='clear').length+'/'+R.length,t:Math.round(R.reduce((s,r)=>s+r.t,0)/R.length),minHp:Math.round(R.reduce((s,r)=>s+r.minHp,0)/R.length)}}return out};
window.techEff=function(job,keys){const out={};for(const k of keys){simSetup({job,lv:60,L:10,gearL:10,legend:1,tn:10,ending:1,techs:[k]});calc();start(5);G.ns=1;G.P.inv=1e9;for(const e of G.E)e.dead=1;G.E=[];const P=G.P;const D=[];for(let i=0;i<10;i++){const a=i/10*TAU,r=40+(i%3)*45;const e=spawn('golem',P.x+Math.cos(a)*r,P.y+Math.sin(a)*r*.8);e.max=e.hp=1e12;e.sp=0;e.at=1e9;e.kb=0;D.push(e)}
 P.face=0;const pk=TKC;TKC=k;techFire(k,1,1,nearest(P.x,P.y,300));TKC=pk;for(let t=0;t<7;t+=1/30){for(const e of D){e.vx=0;e.vy=0}update(1/30)}let dm=0;for(const e of D)dm+=1e12-e.hp;out[k]={dmgPerAtk:+(dm/ST.atk).toFixed(1),cd:TECH[k].cd,perSec:+(dm/ST.atk/TECH[k].cd).toFixed(2)};G=null}return out};
window.techAvg=function(job,keys,n){n=n||4;const o={};for(const k of keys){const a=[];for(let i=0;i<n;i++)a.push(techEff(job,[k])[k].perSec);a.sort((x,y)=>x-y);o[k]=+(a.reduce((s,v)=>s+v,0)/n).toFixed(1)+' ['+a[0].toFixed(0)+'-'+a[n-1].toFixed(0)+']'}return o}
