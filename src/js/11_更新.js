/* ---------- 更新 ---------- */
function update(dt){const P=G.P;G.t+=dt;if(G.fade){roomFade(dt);return}previewUpd(dt);if(G.crack&&G.t>6&&!G.crack.broken)hint('crack');
 if(!G.end){
  // 出現
  if(G.ns){}else if(!G.boss){G.spawnT-=dt;if(G.spawnT<=0){const n=RI(3,5)+Math.floor(G.t/40);const s=RI(0,3);for(let i=0;i<n;i++){const se=stE(),type=G.t>12&&se.f&&Math.random()<.3?se.f:se.m[RI(0,se.m.length-1)];const e=spawn(type);if(i>0){const f=G.E[G.E.length-2];e.x=Math.min(A.x1-14,Math.max(A.x0+14,f.x+R(-30,30)));e.y=Math.min(A.y1-14,Math.max(A.y0+14,f.y+R(-30,30)))}}G.spawnT=Math.max(1.6,4-G.t/50);ginRoll()}
   G.eliteT-=dt;if(G.eliteT<=0){const el=spawn(stE().e);G.eliteT=30;hint('elite');txt(LW/2,A.y0+30,'エリートが現れた'+(el.aff?'（'+el.aff.map(a=>AFF[a].n).join('・')+'）':''),'#ff9a3c',14,1.6)}
   midBoss();if(roomKills()>=G.need){G.bossT+=dt;if(G.bossT>1.2){if(G.rooms)roomBoss();else spawn(G.sp==='shin'?'maou':G.ab?abyssBossType():G.L===MAXL?'maou':stE().b,LW/2,A.y0+50)}}}
  else{G.spawnT-=dt;if(G.spawnT<=0){G.spawnT=9}}
 }
 // 主人公
 const[ix,iy]=inputVec();P.dcd-=dt;P.inv-=dt;P.cd[0]-=dt;P.cd[1]-=dt;
 if(P.dash>0){P.dash-=dt;const sp=P.thrust?820:540;P.x+=P.dx*sp*dt;P.y+=P.dy*sp*dt;if(Math.random()<.8)G.PT.push({x:P.x,y:P.y-12,vx:0,vy:0,t:0,d:.25,c:P.thrust?'#ffd34e':'#7fe0ff',s:4,gl:1,ghost:1});
  if(P.thrust){for(const e of G.E){if(e.dead||P.hitT.has(e))continue;if(Math.hypot(e.x-P.x,e.y-P.y)<26+e.r){P.hitT.add(e);if(P.steal)stealFrom(e);damage(e,ST.atk*3*P.thrust,{kx:P.dx*640,ky:P.dy*640,launch:true,src:'tech'});G.stop=Math.max(G.stop,.04);G.shake=Math.max(G.shake,4)}}if(P.dash<=0){P.thrust=0;P.steal=0}}}
 else if(!G.end||G.end.k==='clear'){const sp=118*(1+ST.spd/100)*(bcOn('time')?.5:1)*(G.t-P.sw<.18?.35:1)*(P.dang||P.jump?0:1)*(G.t<(P.spdT||0)?1+(P.spdB||0):1)*((P.chg||0)>.15?.45:1);const ea=1-Math.exp(-dt*24);P.mvx=(P.mvx||0)+(ix*sp-(P.mvx||0))*ea;P.mvy=(P.mvy||0)+(iy*sp-(P.mvy||0))*ea;P.x+=P.mvx*dt+P.kx*dt;P.y+=P.mvy*dt+P.ky*dt;P.wd=(P.wd||0)+Math.hypot(P.mvx,P.mvy)*dt/34;if(ix||iy){if(G.t-P.sw>.25)P.face=Math.atan2(iy,ix)}}
 if(hasP('saisei')&&!G.end&&P.hp<P.max){P.rg=(P.rg||0)+P.max*.01*dt;if(P.rg>=1){const a=Math.floor(P.rg);P.rg-=a;P.hp=Math.min(P.max,P.hp+a)}}P.kx*=Math.pow(.001,dt);P.ky*=Math.pow(.001,dt);
 P.x=Math.min(A.x1-10,Math.max(A.x0+10,P.x));P.y=Math.min(A.y1-6,Math.max(A.y0+12,P.y));
 // 雷（回避の跡）
 for(const b of G.B){b.t-=dt;if(b.t<=0&&!b.done){b.done=1;if(b.f){if(b.tk){const nB=G.B.length,nS=G.SH.length,p=TKC;TKC=b.tk;b.f();TKC=p;taTag(b.tk,nB,nS)}else b.f()}else strike(b.x,b.y,ST.atk*1.6,58)}}G.B=G.B.filter(b=>!b.done);updShots(dt);updAllies(dt);updSecret(dt);updDangle(dt);updCharge(dt);updTraits(dt);updHZ(dt);updEB(dt);secretUpd(dt);goldUpd(dt);greedUpd(dt);shinUpd(dt);fxUpd(dt);hirameUpd(dt);updAdv2(dt);updTA(dt);G.bgmChk=(G.bgmChk||0)-dt;bgmBoss();
 // 予兆
 for(const t of G.tele){if(t.dead)continue;t.t+=dt;if(t.t>=t.d){t.dead=1;if(t.boom)bombBoom(t);if(t.dmg){G.FX.push({k:'shock',x:t.x,y:t.y,r:t.r,t:0,d:.35});SE.slam();G.shake=Math.max(G.shake,t.r>90?9:5);part(t.x,t.y,14,'#ff8a6a',200);if(inTele(t,P.x,P.y)&&!bcOn('guard'))hurt(t.dmg)}}}
 G.tele=G.tele.filter(t=>!t.dead);
 // 敵
 for(const e of G.E){e.hf-=dt;e.ib-=dt;
  if(e.fly){e.x+=e.vx*dt;e.y+=e.vy*dt;const f=Math.pow(.25,dt);e.vx*=f;e.vy*=f;e.rot+=dt*16*Math.sign(e.vx||1);e.trail.push([e.x,e.y,e.rot]);if(e.trail.length>6)e.trail.shift();
   let w=0;if(e.x<A.x0+e.r){e.x=A.x0+e.r;e.vx=Math.abs(e.vx)*.85;w=1}if(e.x>A.x1-e.r){e.x=A.x1-e.r;e.vx=-Math.abs(e.vx)*.85;w=1}if(e.y<A.y0+e.r){e.y=A.y0+e.r;e.vy=Math.abs(e.vy)*.85;w=1}if(e.y>A.y1-4){e.y=A.y1-4;e.vy=-Math.abs(e.vy)*.85;w=1}
   if(w)wallHit(e);
   const spd=Math.hypot(e.vx,e.vy);
   for(const o of G.E){if(o===e||o.dead||o.ib>0)continue;if(Math.hypot(o.x-e.x,o.y-e.y)<e.r+o.r){o.ib=.3;const big=o.d.boss?2.5:1;damage(o,ST.atk*(.6+spd/500)*big,{kx:e.vx*.75,ky:e.vy*.75,launch:true,src:'fly'});part((o.x+e.x)/2,(o.y+e.y)/2-10,6,'#fff',120);e.vx*=.75;e.vy*=.75;G.stop=Math.max(G.stop,.03);if(o.d.boss){txt(o.x,o.y-80,'直撃！','#ffd34e',15);G.shake=Math.max(G.shake,6)}}}
   if(spd<60){e.fly=0;e.rot=0;e.trail=[];if(e.dead)e.gone=1}continue}
  if(e.dead)continue;
  e.x+=e.vx*dt;e.y+=e.vy*dt;const fr=Math.pow(.003,dt);e.vx*=fr;e.vy*=fr;
  const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
  if(G.end){continue}
  e.at-=dt;affUpd(e,dt);extraAI(e,dt,d,dx,dy);
  if(e.st==='charge'){e.x+=Math.cos(e.ca)*400*dt;e.y+=Math.sin(e.ca)*400*dt;e.ct-=dt;if(e.ct<=0){e.st='';e.at=R(2.5,4)}}
  else if(e.st==='aim2'){if(!e.tele||e.tele.dead){e.st='';fireEB(e)}}
  else if(e.st==='aim'||e.st==='slam'){if(!e.tele||e.tele.dead){if(e.st==='aim'){e.st='charge';e.ct=.45}else{e.st='';e.at=R(2.2,3.4)}}}
  else if(e.d.ai==='flee'){ginMove(e,dt);continue}
  else{let sp=e.d.sp*e.sp*(e.sl>0?.35:1);e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;e.wd=(e.wd||0)+sp*dt/(e.d.side?22:e.d.boss?60:34);if(e.d.ai==='fly'){e.x+=Math.cos(G.t*3.2+e.sp*20)*44*dt;e.y+=Math.sin(G.t*2.6+e.sp*13)*30*dt}
   if((e.d.ai==='charge'||(e.d.boss&&e.d.side&&Math.random()<.4))&&e.at<=0&&d<230){e.st='aim';e.ca=Math.atan2(dy,dx);e.tele={k:'l',x:e.x,y:e.y,a:e.ca,len:190,w:26,t:0,d:.7,dmg:0};G.tele.push(e.tele)}
   if(e.d.shoot&&e.at<=0&&d<240&&d>50&&G.L>=2){e.at=R(2.6,4)-Math.min(1,G.L*.05);enemyShoot(e)}
   if(e.d.ai==='slam'&&e.at<=0&&d<150){e.st='slam';e.tele={k:'c',x:e.x,y:e.y,r:76,t:0,d:1,dmg:20};G.tele.push(e.tele)}
   if(e.d.boss&&e.at<=0&&e.st===''){bossAct(e)}}
  // 押し合い
  for(const o of G.E){if(o===e||o.dead||o.fly)continue;const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy);const m=e.r+o.r-6;if(od<m&&od>0){const push=(m-od)*.5;e.x+=ox/od*push*(o.d.boss?1:.5);e.y+=oy/od*push*(o.d.boss?1:.5)}}
  e.x=Math.min(A.x1-e.r,Math.max(A.x0+e.r,e.x));e.y=Math.min(A.y1-4,Math.max(A.y0+e.r,e.y));
  if(d<e.r+9&&e.d.dmg)hurt(e.d.dmg*(e.st==='charge'?1.5:.8)*(e.d.boss?.5:1))}
 G.E=G.E.filter(e=>!e.gone);
 // ドロップ
 for(const o of G.D){o.t+=dt;o.vz-=520*dt;o.z+=o.vz*dt;if(o.z<0){o.z=0;o.vz=-o.vz*.35;o.vx*=.6;o.vy*=.6}o.x+=o.vx*dt;o.y+=o.vy*dt;o.x=Math.min(A.x1-8,Math.max(A.x0+8,o.x));o.y=Math.min(A.y1-6,Math.max(A.y0+8,o.y));
  const d=Math.hypot(o.x-P.x,o.y-P.y);const vac=G.end&&G.end.k==='clear'&&G.end.t>1.2;if(vac){o.x+=(P.x-o.x)*dt*5;o.y+=(P.y-o.y)*dt*5}
  if(o.t>.5&&d<22){o.got=1;if(o.it.heart){if(!bcOn('guard'))P.hp=Math.min(P.max,P.hp+15);txt(P.x,P.y-50,'+15','#5be37a',13)}else{S.inv.push(o.it);G.found.push(o.it);txt(o.x,o.y-26,o.it.n,RC[o.it.rar],o.it.rar>=2?14:11,1.4)}SE.pick()}}
 G.D=G.D.filter(o=>!o.got);
 // コンボ
 G.ct-=dt;if(G.ct<=0)G.combo=0;
 if(G.end){G.end.t+=dt;if(G.end.t>(G.end.k==='clear'?3.2:2.2))finish()}}
function bossAct(e){const P=G.P,k=RI(0,3);e.at=2.3-Math.min(.8,G.L*.08);if(e.d.maou&&Math.random()<.35){for(let i=0;i<8;i++){const a=i/8*TAU+R(0,.4);G.tele.push({k:'c',x:e.x+Math.cos(a)*95,y:e.y+Math.sin(a)*95,r:42,t:0,d:1.1,dmg:24})}txt(e.x,e.y-100,'闇の輪','#c070ff',13);return}
 if(k===0)G.tele.push({k:'c',x:P.x,y:P.y,r:72,t:0,d:1,dmg:24});
 else if(k===1)for(let i=0;i<3;i++){const a=i*TAU/3+R(0,1);G.tele.push({k:'c',x:P.x+Math.cos(a)*60,y:P.y+Math.sin(a)*60,r:50,t:0,d:1.15,dmg:20})}
 else if(k===2){for(let i=0;i<5;i++)spawn(stE().m[0],e.x+R(-60,60),e.y+R(20,60));txt(e.x,e.y-90,'しもべを呼んだ','#ff9a3c',12)}
 else{G.tele.push({k:'c',x:e.x,y:e.y,r:120,t:0,d:1.3,dmg:28});e.st='slam';e.tele=G.tele[G.tele.length-1]}}
function wallHit(e){const sp=Math.hypot(e.vx,e.vy);crackHit(e,sp);if(sp<110)return;if(bcOn('frost')&&e.sl>0&&!e.dead&&!e.d.boss){part(e.x,e.y-e.r,18,'#bfefff',200,1);txt(e.x,e.y-30,'粉砕！','#bfefff',14);damage(e,e.hp+1,{src:'shatter'})}if(bcOn('garudon')){blast(e.x,e.y-e.r);if(Math.hypot(G.P.x-e.x,G.P.y-e.y)<70)hurt(4)}e.bn++;SE.bounce();G.shake=Math.max(G.shake,4);part(e.x,e.y-e.r,8,'#ffe9b0',150,1);G.FX.push({k:'ring',x:e.x,y:e.y-e.r,t:0,d:.25,r:26});
 if(!e.dead)damage(e,ST.atk*(.8+e.bn*.3)*(sb('kensei')>=2?1.5:1)*(1+wtr('wallx')/100),{src:'wall'});if(sb('kensei')>=4){G.FX.push({k:'ring',x:e.x,y:e.y,t:0,d:.3,r:50});for(const o of G.E){if(o===e||o.dead||o.fly)continue;const dx=o.x-e.x,dy=o.y-e.y,dd=Math.hypot(dx,dy);if(dd<50+o.r){const a=Math.atan2(dy,dx);damage(o,ST.atk*1.2,{kx:Math.cos(a)*380,ky:Math.sin(a)*380,launch:true,src:'shock'})}}}else{G.combo++;G.ct=2.6}
 if(ST.fx.blast)blast(e.x,e.y-e.r);if(ST.rj>=3)chain(e)}
function finish(){const k=G.end.k,L=G.L,t=G.t;let asv=0;const rg=ranchGift();shopRoll();for(const o of (k==='clear'?G.D:[]).concat((G.kept||[]).map(it=>({it}))))if(!o.it.heart){if(S.autoSv&&o.it.rar===0&&!o.it.tr){salvage(o.it);asv++;continue}S.inv.push(o.it);G.found.push(o.it);bookAdd(o.it)}if(k==='clear'&&!G.sp){S.clr=Math.max(S.clr,L);if(!S.best[L]||t<S.best[L])S.best[L]=t;selL=Math.min(MAXL,L+1)}
 const abr=abyssResult(k);const endNow=k==='clear'&&!G.ab&&!G.sp&&L===MAXL&&!S.ending,goldOk=k==='clear'&&!G.ab&&!G.sp&&L>=5&&!G.hurtN,greedOk=k==='clear'&&!G.sp&&G.greed;if(endNow)S.ending=1;if(k==='clear'&&!G.sp){S.st.streak++;if(L>=5&&S.st.streak>=5)S.st.p5=1}else S.st.streak=0;checkUnlock();const nu=G.newJ||[];
 save();const f=G.found.filter(i=>i.rar>=1).sort((a,b)=>b.rar-a.rar);
 const win=k==='clear',xr=abr+dailyResult(k),rm=G.rooms&&!win?ROOMN[G.room]:'';$('#res').className='ov res '+(win?'win':'lose');$('#res').innerHTML=`<div class="rhead"><p class="rk">${win?'STAGE CLEAR':'DEFEATED'}</p><p class="big">${win?'撃破':'力尽きた'}</p><p class="sub"><span>${TH.n}</span><span>第${L}層</span>${rm?`<span>${rm}（${G.room}/4）</span>`:''}</p></div><div class="rgrid"><div><small>TIME</small><b>${fmt(t)}</b><i>時間</i></div><div><small>MAX COMBO</small><b>${G.maxc}</b><i>最大コンボ</i></div><div><small>JUST</small><b>${G.jc}</b><i>JUSTとジャスト回避</i></div><div><small>LOOT</small><b>${G.found.length}</b><i>拾った装備${asv?'（自動分解 '+asv+'）':''}</i></div></div>${xr?`<table class="rx">${xr}</table>`:''}${goldOk?'<button class="go gold" data-sp="gold">黄金の間へ（ノーダメージ突破のごほうび）</button>':''}${greedOk?'<button class="go greedb" data-sp="greed">金色の裂け目へ（欲張りスライムの隠れ家）</button>':''}${k==='clear'&&!G.ab&&STORY[L]?`<p class="story">${STORY[L][2]}</p>`:''}${endNow?'<button class="go" id="toEnd">エンディングへ</button>':''}${nu.map(j=>`<p class="unl" style="--jc:${JOBS[j].c}">新しいジョブ「${JOBS[j].n}」が開放された！</p>`).join('')}${f.length?`<p class="rlab">手に入れた装備</p>`:''}<div class="found">${f.map(i=>`<div class="fi" style="--rc:${RCL[i.rar]}"><span class="nm">${esc(i.n)}</span><span class="ds">${esc(desc(i))}</span></div>`).join('')}</div><button class="go rback" id="back">拠点にもどる</button>`;
 G=null;stick=null;$('#pad').hidden=true;fit();$('#res').hidden=false;if(rg)setTimeout(()=>toast(rg),500);$('#back').onclick=()=>{$('#res').hidden=true;camp()}}
/* 大きな数は K・M・B・T でまとめる（1,234→1.2K、56,789→57K、1,234,567→1.2M） */
function kfmt(n){n=Math.round(+n||0);const a=Math.abs(n);if(a<10000)return''+n;const U=[[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']];for(const[v,u]of U)if(a>=v){const x=n/v;return(Math.abs(x)<10?x.toFixed(1).replace(/\.0$/,''):Math.round(x))+u}return''+n}
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

