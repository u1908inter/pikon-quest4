// ゲーム本体の update() をそのまま速回しし、ボットが遊ぶシミュレーター
loop=function(){};save=function(){};toast=function(){};
window.BOT={v:[0,0],skill:.7};inputVec=function(){return BOT.v};
for(const k in SE)SE[k]=function(){};tone=function(){};noise=function(){};bgm=function(){};
window.SIM={xp:0,dmgIn:0};

window.simSetup=function(o){window.SIMDQ=o.gearAb||0;S=JSON.parse(JSON.stringify(DEF));S.job=o.job;S.unl=JK.slice();S.clr=Math.max(0,(o.L||1)-1);S.ending=o.ending?1:0;
 S.jobs[o.job]={lv:o.lv,xp:o.xp||0,tr:{}};
 // 技：ジョブの最初の2つ（＋指定）を覚えて付ける
 const ts=o.techs||(o.job==="mono"?["senpu","meteor"]:job().techs.slice(0,2));for(const k of ts)S.tech[k]={n:o.tn||10};S.teq[o.job]=ts.slice(0,2);
 // パッシブ：開放済みの先頭4つ
 S.pas[o.job]=(PASS[o.job]||[]).filter(p=>p[3]<=o.lv).slice(0,4).map(p=>p[0]);
 // 装備
 const L=o.gearL||o.L||1;for(const [sl] of SLOTS){let it;if(o.set&&sl!=='weapon'&&JSETOF[o.job]&&sl!=='ring'){it={slot:sl,rar:2,set:JSETOF[o.job],u:S.uid++,cs:1,n:'set'};baseSt(it,sl,Math.min(2,1+Math.floor(L/3)),L)}else{it=null;for(let t=0;t<200;t++){const g=gen(o.rar===undefined?1:o.rar,L);if(g.slot===sl&&(sl!=='weapon'||canWear(g))){it=g;break}}if(!it){it={slot:sl,rar:0,u:S.uid++};baseSt(it,sl,Math.min(2,Math.floor(L/3)),L)}if(sl==='weapon'){it.wt=job().wt}}if(o.legend)legend(it);S.inv.push(it);S.eq[sl]=it.u}
 if(o.pg)S.pg={atk:o.pg,hp:o.pg};
 // 仲間：そのステージの魔物から、プレイヤーと同じくらいのレベルで連れていく
 if(o.allies){const L2=o.L||1,th=STE[thOf2(L2)]||STE.grass,pool=th.m.concat([th.f||th.m[0],th.e]);for(let i=0;i<o.allies;i++){const a={t:pool[i%pool.length],lv:Math.max(1,Math.round(o.lv*(o.alLv||.9))),xp:0,cap:20,id:S.uid++};if(o.alSk)a.sk=ET[a.t].ai in ASK?ET[a.t].ai:'chase';S.allies.push(a);S.party.push(a.id)}}
 if(o.ta){let i=0;for(const[sl] of SLOTS){const it=find(S.eq[sl]);if(it&&i<o.ta){it.tas=[{k:ts[0],t:'dmg',v:Math.round(75*(1+.025*(o.gearAb||0)))}];i++}}}if(o.tmod){S.tmods=[ts[0]];S.tmodOn=ts[0]}
 window.SIMDQ=0;
 if(o.tree){const t=S.jobs[o.job].tr;const k=ts[0];Object.assign(t,{[k+'.pow']:3,[k+'.big']:1,[k+'.tcrit']:1,'b.hp':5,'b.crit':5})}
 calc()}
window.simRun=function(o){simSetup(o);BOT.skill=o.skill===undefined?.7:o.skill;start(o.L,o.ab);if(o.ab===undefined){}const P=G.P,J=job(),mel=J.atk==='melee',dt=1/30;let next=0,dmgIn=0,hp0=P.hp,minHp=P.hp,bossT0=0,maxT=o.maxT||900;
 const _hurt=hurt;
 while(!G.end&&G.t<maxT){
  // 敵の選択
  let tg=null,bd=1e9;for(const e of G.E){if(e.dead)continue;const d=Math.hypot(e.x-P.x,e.y-P.y)-(e.d.boss?40:0);if(d<bd){bd=d;tg=e}}
  // 予兆を避ける
  let danger=null;for(const t of G.tele)if(!t.dead&&t.dmg&&inTele(t,P.x,P.y)){danger=t;break}
  let vx=0,vy=0;
  // 囲まれたら回避で抜ける（人の立ち回りのまね）
  if(!danger){let n=0,cx=0,cy=0;for(const e of G.E){if(e.dead||e.fly)continue;if(Math.hypot(e.x-P.x,e.y-P.y)<e.r+26){n++;cx+=e.x;cy+=e.y}}if(n>=3&&P.dcd<=0&&Math.random()<BOT.skill*.25){const a=Math.atan2(P.y-cy/n,P.x-cx/n);BOT.v=[Math.cos(a),Math.sin(a)];dodgePress()}}
  if(danger){const rem=danger.d-danger.t;if(rem<.25&&P.dcd<=0&&Math.random()<BOT.skill*0.9+.05){const a=Math.atan2(P.y-danger.y,P.x-danger.x);BOT.v=[Math.cos(a),Math.sin(a)];dodgePress()}else{const a=Math.atan2(P.y-danger.y,P.x-danger.x);vx=Math.cos(a);vy=Math.sin(a)}}
  else if(tg){const dx=tg.x-P.x,dy=tg.y-P.y,d=Math.hypot(dx,dy),want=mel?(J.mel?J.mel.r[0]:48)*.6+tg.r:150;if(d>want+6){vx=dx/d;vy=dy/d}else if(!mel&&d<want-40){vx=-dx/d;vy=-dy/d}
   // 攻撃（JUSTはスキルに応じて）
   P.face=Math.atan2(dy,dx);const W=JW(),e=G.t-P.sw;if(d<(mel?((J.mel?J.mel.r[1]:60)*(1+ST.area/100)+tg.r):320)){if(e>W.end){atkPress();next=Math.random()<BOT.skill?R(W.a,W.b):R(W.min,W.end)}else if(e>=next&&e>=W.min){atkPress();next=Math.random()<BOT.skill?R(W.a,W.b):R(W.min,W.end)}}
   // 技
   for(let i=0;i<2;i++)if(P.cd[i]<=0&&S.tech[tk()[i]]&&d<180)useTech(i)}
  BOT.v=[vx,vy];
  if(G.boss&&!bossT0)bossT0=G.t;
  update(dt);minHp=Math.min(minHp,P.hp)}
 const r={k:G.end?G.end.k:'timeout',t:+G.t.toFixed(1),boss:bossT0?+(G.t-bossT0).toFixed(1):null,minHp:Math.round(minHp/P.max*100),kills:G.kills,lv:jst().lv,xp:jst().xp,atk:ST.atk,hp:ST.hp};G=null;return r}
window.simMany=function(o,n){const R=[];for(let i=0;i<n;i++)R.push(simRun(o));const c=R.filter(r=>r.k==='clear');const avg=a=>a.length?+(a.reduce((s,x)=>s+x,0)/a.length).toFixed(1):null;
 return{clear:c.length+'/'+n,t:avg(c.map(r=>r.t)),boss:avg(c.filter(r=>r.boss).map(r=>r.boss)),minHp:avg(R.map(r=>r.minHp)),atk:R[0].atk,hp:R[0].hp,lvAfter:avg(R.map(r=>r.lv+r.xp/xpNeed(r.lv)))}}

window.simCampaign=function(job,skill,maxRuns){let lv=1,xp=0,clr=0,gearL=1,runs=0,T=0,fails=0;const log=[];
 while(clr<10&&runs<(maxRuns||400)){const L=fails>=3?Math.max(1,clr):Math.min(10,clr+1);const r=simRun({job,lv,xp,L,gearL,skill,techs:lv>=4?undefined:[]});runs++;T+=r.t;lv=r.lv;xp=r.xp;
  if(r.k==='clear'){if(L>clr){clr=L;log.push([L,runs,lv,Math.round(T/60)])}gearL=Math.max(gearL,L);fails=0}else fails++;}
 return{clr,runs,lv,min:Math.round(T/60),log}}
window.simMaster=function(job,L,skill){let lv=1,xp=0,runs=0,T=0,deaths=0;while(lv<20&&runs<300){const r=simRun({job,lv,xp,L,gearL:L,skill,techs:lv>=4?undefined:[]});runs++;T+=r.t;lv=r.lv;xp=r.xp;if(r.k!=='clear')deaths++}return{runs,min:Math.round(T/60),deaths,avgRun:Math.round(T/runs)}}
window.simAbyss=function(job,lvs){const out={};for(const a of lvs){out[a]=simMany({job,lv:20,L:10,gearL:10,legend:1,set:0,tn:120,tree:1,ab:a,ending:1,pg:a*2,maxT:240},6)}return out}
window.simSrc=function(o,n){const h0=hurt,c={contact:0,tele:0,bullet:0,fire:0,other:0};hurt=function(d){const P=G.P,before=P.hp;h0(d);if(P.hp<before){const st=new Error().stack;let k='other';if(st.includes('updEB'))k='bullet';else if(st.includes('updHZ'))k='fire';else if(G.tele.some(t=>t.t>=t.d&&t.dmg&&inTele(t,P.x,P.y)))k='tele';else if(st.includes('update'))k='contact';c[k]+=before-P.hp}};const r=simMany(o,n);hurt=h0;return{r,c}}
window.simDmg=function(o,n){const d0=damage,c={};damage=function(e,a,op){const h=e.hp;d0(e,a,op);const k=(op&&op.src)||'melee';c[k]=(c[k]||0)+Math.max(0,h-Math.max(0,e.hp))};const r=simMany(o,n);damage=d0;const al=[];return{r,c}}
window.simAlly=function(o){simSetup(o);start(o.L);const P=G.P;let down=0,tot=0;const dt=1/30;const h0=G;let t=0;while(!G.end&&G.t<120){BOT.v=[0,0];const tg=nearest(P.x,P.y,999);if(tg){const dx=tg.x-P.x,dy=tg.y-P.y,d=Math.hypot(dx,dy);P.face=Math.atan2(dy,dx);if(d>40)BOT.v=[dx/d,dy/d];if(G.t-P.sw>.5)atkPress()}update(dt);for(const a of G.AL){tot++;if(a.down)down++}}const r={downPct:Math.round(down/Math.max(1,tot)*100),t:G.t};G=null;return r}

/* 経験値の稼ぎ：1回の出撃で得た経験値と時間 */
window.cumXP=function(lv,xp){let s=0;for(let l=1;l<lv;l++)s+=xpNeed(l);return s+xp};
window.simXP=function(o,n){let g=0,t=0,cl=0;for(let i=0;i<n;i++){const b=cumXP(o.lv,0);const r=simRun(Object.assign({},o,{xp:0}));g+=cumXP(r.lv,r.xp)-b;t+=r.t;if(r.k==='clear')cl++}return{xpPerMin:Math.round(g/t*60),clear:cl+'/'+n,avgT:Math.round(t/n)}};
