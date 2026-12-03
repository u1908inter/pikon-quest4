/* ---------- ジョブ ---------- */
const JOBS={
 kenshi:{n:'剣士',w:'剣',wt:'sword',atk:'melee',d:'近接で斬る。3発目とJUSTで敵を吹っ飛ばし、壁で跳ね返らせる',pal:'hero',hp:110,techs:['senpu','ryusei'],wn:['銅の剣','鉄の剣','鋼の剣']},
 mahou:{n:'魔法使い',w:'杖',wt:'staff',atk:'magic',d:'離れて魔法弾を撃つ。3発目とJUSTの弾は着弾で爆ぜて、まわりを吹っ飛ばす',pal:'heroM',hp:85,techs:['meteor','frost'],wn:['木の杖','鉄の杖','魔石の杖']},
 kari:{n:'狩人',w:'弓',wt:'bow',atk:'bow',d:'遠くから矢を射る。矢は壁で跳ね返る。3発目とJUSTは3本同時に射って吹っ飛ばす',pal:'heroH',hp:95,techs:['rain','pierce'],wn:['短弓','長弓','合成弓']}};
const JK=Object.keys(JOBS),MASTER=20;
const job=()=>JOBS[S.job]||JOBS.kenshi;
const JW=()=>job().atk==='melee'?{min:.12,a:.31,b:.43,end:.62}:{min:.34,a:.46,b:.58,end:.82};
const tk=()=>job().techs;
const jst=k=>(S.jobs[k||S.job]=S.jobs[k||S.job]||{lv:1,xp:0});
const xpNeed=lv=>Math.round(24+lv*lv*7);
function gainXP(e){if(!S.job)return;const j=jst(),add=Math.max(1,Math.round(e.max/G.hm/11*(e.d.boss?3:1)));if(j.lv>=MASTER){j.xp=0;return}j.xp+=add;let up=0;while(j.lv<MASTER&&j.xp>=xpNeed(j.lv)){j.xp-=xpNeed(j.lv);j.lv++;up++}
 if(up){const old=ST.hp;calc();G.P.max=ST.hp;G.P.hp=Math.min(ST.hp,G.P.hp+(ST.hp-old)+10);SE.lv();txt(G.P.x,G.P.y-70,job().n+' Lv'+j.lv+(j.lv>=MASTER?' マスター！':'！'),'#7fe0ff',14,1.4)}}
const wtOf=it=>it.wt||(it.slot==='weapon'?'sword':'');
function starterWeapon(k){const J=JOBS[k];let w=S.inv.find(i=>i.slot==='weapon'&&wtOf(i)===J.wt);if(!w){w={slot:'weapon',rar:0,n:J.wn[0],atk:8,wt:J.wt,u:S.uid++};S.inv.push(w)}return w}
function setJob(k){S.job=k;jst(k);const cur=find(S.eq.weapon);if(!cur||(wtOf(cur)!==JOBS[k].wt&&wtOf(cur)!=='any')){const best=S.inv.filter(i=>i.slot==='weapon'&&wtOf(i)===JOBS[k].wt).sort((a,b)=>(b.atk||0)-(a.atk||0))[0]||starterWeapon(k);S.eq.weapon=best.u}save()}

/* ---------- 飛び道具（魔法弾・矢） ---------- */
function aimFace(range){const P=G.P,[ix,iy]=inputVec(),n=nearest(P.x,P.y,range);if(n)P.face=Math.atan2(n.y-P.y,n.x-P.x);else if(ix||iy)P.face=Math.atan2(iy,ix)}
function shoot(step,just){const P=G.P,J=job();aimFace(300);P.sw=G.t;P.just=just;
 if(just){SE.just();G.jc++;txt(P.x,P.y-56,'JUST!','#ffd34e',18,.7);part(P.x,P.y-16,14,'#ffd34e',160,1);justEvent()}
 const big=step===2||just,m=just?1.8:1,sx=P.x+Math.cos(P.face)*12,sy=P.y+Math.sin(P.face)*12;
 if(J.atk==='magic'){const sp=340;G.SH.push({k:'orb',x:sx,y:sy,vx:Math.cos(P.face)*sp,vy:Math.sin(P.face)*sp,dmg:ST.atk*(big?1.15:.72)*m,boom:big?(just?66:48):0,life:1.1,hit:new Set(),just});tone('sine',big?520:760,.14,.06,big?260:1200);part(sx,sy-14,6,'#c08aff',80,1)}
 else{const n=big?3:1;for(let i=0;i<n;i++){const a=P.face+(i-(n-1)/2)*.17,sp=560;G.SH.push({k:'arrow',x:sx,y:sy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg:ST.atk*(big?.62:.7)*m,launch:big,bn:0,maxbn:just?3:2,life:1.4,hit:new Set(),just})}noise(.07,.08,2500);tone('triangle',big?380:520,.08,.05,200)}
 P.kx=-Math.cos(P.face)*40;P.ky=-Math.sin(P.face)*40}
function magicBoom(x,y,r,dmg,col){G.FX.push({k:'boom',x,y,t:0,d:.35,r});part(x,y,18,col||'#c08aff',220,1);SE.boom();G.shake=Math.max(G.shake,5);G.stop=Math.max(G.stop,.04);
 for(const e of G.E){if(e.dead)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d>r+e.r)continue;const a=Math.atan2(dy,dx);damage(e,dmg,{kx:Math.cos(a)*440,ky:Math.sin(a)*440,launch:true,src:'magic'})}}
function updShots(dt){for(const e of G.E)if(e.sl>0)e.sl-=dt;
 for(const s of G.SH){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.k==='orb'&&Math.random()<.7)G.PT.push({x:s.x,y:s.y,vx:R(-20,20),vy:R(-20,20),t:0,d:.3,c:s.just?'#ffd34e':'#c08aff',s:3,gl:1,h:14,vh:0,ghost:1});
  let w=0;if(s.x<A.x0){s.x=A.x0;s.vx=Math.abs(s.vx);w=1}if(s.x>A.x1){s.x=A.x1;s.vx=-Math.abs(s.vx);w=1}if(s.y<A.y0){s.y=A.y0;s.vy=Math.abs(s.vy);w=1}if(s.y>A.y1){s.y=A.y1;s.vy=-Math.abs(s.vy);w=1}
  if(w){if(s.k==='orb'){if(s.boom)magicBoom(s.x,s.y,s.boom,s.dmg*1.2);else part(s.x,s.y,6,'#c08aff',90,1);s.dead=1;continue}if(s.bn>=s.maxbn){s.dead=1;continue}s.bn++;s.dmg*=1.15;s.hit.clear();part(s.x,s.y,5,'#ffe9b0',100,1);SE.bounce()}
  for(const e of G.E){if(e.dead||s.hit.has(e))continue;if(Math.hypot(e.x-s.x,e.y-s.y)>e.r+6)continue;s.hit.add(e);const a=Math.atan2(s.vy,s.vx);
   if(s.k==='orb'){if(s.boom)magicBoom(s.x,s.y,s.boom,s.dmg*1.2);else damage(e,s.dmg,{kx:Math.cos(a)*120,ky:Math.sin(a)*120});s.dead=1;break}
   const kn=s.k==='pierce'?560:s.launch?440:110;damage(e,s.dmg,{kx:Math.cos(a)*kn,ky:Math.sin(a)*kn,launch:s.k==='pierce'||s.launch,src:'atk'});G.stop=Math.max(G.stop,s.launch||s.k==='pierce'?.04:.015);if(s.k!=='pierce'){s.dead=1;break}}
  if(s.life<=0)s.dead=1}
 G.SH=G.SH.filter(s=>!s.dead)}
function drawShots(){for(const s of G.SH){const[x,y,k]=pj(s.x,s.y),hy=y-14*k;
 if(s.k==='orb'){const r=(s.boom?7:5)*k,gr=g.createRadialGradient(x,hy,0,x,hy,r*2.4);gr.addColorStop(0,s.just?'rgba(255,240,180,1)':'rgba(240,210,255,1)');gr.addColorStop(.4,s.just?'rgba(255,200,80,.8)':'rgba(170,110,255,.8)');gr.addColorStop(1,'rgba(120,60,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,hy,r*2.4,0,TAU);g.fill()}
 else{const[tx,ty]=pj(s.x-s.vx*.035,s.y-s.vy*.035),tyy=ty-14*k;g.strokeStyle=s.k==='pierce'?'rgba(255,220,120,.95)':s.just?'rgba(255,230,150,.95)':'rgba(255,245,220,.9)';g.lineWidth=(s.k==='pierce'?3.5:2)*k;g.beginPath();g.moveTo(tx,tyy);g.lineTo(x,hy);g.stroke();if(s.k==='pierce'){g.fillStyle='rgba(255,210,90,.35)';g.beginPath();g.arc(x,hy,8*k,0,TAU);g.fill()}}}}
/* ジョブの技（魔法使い・狩人） */
function techJob(k,lv,mult,n){const P=G.P,tx=n?n.x:P.x+Math.cos(P.face)*140,ty=n?n.y:P.y+Math.sin(P.face)*140;
 if(k==='meteor'){const r=88*(1+.2*(lv-1))*(1+ST.area/100);G.FX.push({k:'ring',x:tx,y:ty,t:0,d:.45,r});G.B.push({x:tx,y:ty,t:.45,f:()=>{G.FX.push({k:'strike',x:tx,y:ty,t:0,d:.25});magicBoom(tx,ty,r,ST.atk*4*mult,'#ff9a3c');G.shake=Math.max(G.shake,10);G.stop=Math.max(G.stop,.08)}});tone('sawtooth',200,.45,.06,60)}
 else if(k==='frost'){const r=112*(1+.18*(lv-1))*(1+ST.area/100);G.FX.push({k:'spin',x:P.x,y:P.y-12,r,t:0,d:.4,lv});part(P.x,P.y-12,24+lv*8,'#bfefff',240,1);
  for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-P.x,e.y-P.y)>r+e.r)continue;e.sl=3+lv;damage(e,ST.atk*1.7*mult,{src:'chain',kx:0,ky:0});part(e.x,e.y-e.r,5,'#bfefff',80,1)}tone('sine',1400,.4,.06,500);G.stop=Math.max(G.stop,.06)}
 else if(k==='rain'){const N=12+lv*4,r=72*(1+ST.area/100);for(let i=0;i<N;i++){const a=R(0,TAU),d=Math.sqrt(Math.random())*r,x=tx+Math.cos(a)*d,y=ty+Math.sin(a)*d;G.B.push({x,y,t:.1+i*.05,f:()=>{G.FX.push({k:'bolt',x1:x+6,y1:y-90,x2:x,y2:y,t:0,d:.12});part(x,y,4,'#ffe9b0',90);for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-x,e.y-y)<22+e.r)damage(e,ST.atk*1.15*mult,{kx:R(-80,80),ky:R(-80,80),src:'atk'})}if(once('rain',40))noise(.05,.06,3000)}})}}
 else if(k==='pierce'){const sp=720;G.SH.push({k:'pierce',x:P.x,y:P.y,vx:Math.cos(P.face)*sp,vy:Math.sin(P.face)*sp,dmg:ST.atk*3*mult,bn:0,maxbn:4+lv,life:2.2,hit:new Set()});tone('square',700,.25,.06,1800);G.shake=Math.max(G.shake,3)}}
