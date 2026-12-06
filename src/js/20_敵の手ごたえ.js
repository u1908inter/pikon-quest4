/* ---------- エリートの能力（深い層ほど増える） ---------- */
const AFF={shield:{n:'盾',c:'#6fb4ff'},split:{n:'分裂',c:'#9be15d'},fast:{n:'俊足',c:'#ffe066'},fire:{n:'炎',c:'#ff7a3c'},bomb:{n:'自爆',c:'#ff4a4a'}};
function affCount(d){const L=G.L,ab=G.ab||0;if(d.boss)return ab?(ab>=10?2:1):L>=8?1:0;if(d.elite)return ab?(ab>=10?3:2):L>=7?2:L>=3?1:0;return (ab||L>=8)&&Math.random()<(ab?.08:.05)?1:0}
function applyAff(e){if(e.d.metal||e.mini)return;const n=affCount(e.d);if(!n)return;let pool=Object.keys(AFF);if(e.d.boss)pool=pool.filter(k=>k!=='split'&&k!=='bomb');e.aff=[];
 for(let i=0;i<n&&pool.length;i++){const k=pool.splice(RI(0,pool.length-1),1)[0];e.aff.push(k)}
 e.max=e.hp=Math.round(e.hp*(1+.2*e.aff.length));if(e.aff.includes('fast'))e.sp*=1.6;if(e.aff.includes('shield')){e.sh=e.shm=Math.round(e.max*.4);hint('shieldE')}e.ft=0}
const hasA=(e,k)=>e.aff&&e.aff.includes(k);
// 盾：JUST・壁・吹っ飛び・ため攻撃なら満額、それ以外は1/4しか削れない
/* 盾：JUST・ため攻撃・ぶつけた敵でまるごと削れる。ジャスト回避で3秒ひび割れ（どの攻撃でもまるごと）。叩き続けても12回で割れる */
const SH_HITS=12;
function shieldCrack(){const P=G.P;let n=0;for(const e of G.E){if(e.dead||!(e.sh>0)||Math.hypot(e.x-P.x,e.y-P.y)>170)continue;e.shCr=G.t+3;n++;part(e.x,e.y-e.r,10,'#ffffff',140,1);txt(e.x,e.y-e.r*2-14,'盾にひび！','#ffffff',12,1)}if(n){tone('triangle',1800,.08,.05,600);hint('shield')}}
function shieldHit(e,amt,o){if(!(e.sh>0))return amt;const cr=e.shCr>G.t,full=cr||o.just||o.src==='wall'||o.src==='fly'||o.src==='chg'||o.src==='shatter',sm=typeof SUMON!=='undefined'&&SUMON&&!full,eff=full?1:sm?.6:.25;e.sh-=amt*eff;
 if(!full){e.shN=(e.shN||0)+(sm?2:1);if(e.shN>=SH_HITS)e.sh=0}
 if(e.sh>0){txt(e.x+R(-6,6),e.y-e.r*2-8,full?'盾-'+Math.round(amt):'盾 '+(SH_HITS-(e.shN||0)),'#9ccfff',full?12:9,.5);part(e.x,e.y-e.r,full?6:2,'#9ccfff',90,1);o.launch=false;return sm?Math.max(1,Math.round(amt*.3)):0}
 const over=e.shN>=SH_HITS&&!full?amt:-e.sh/eff;e.sh=0;G.FX.push({k:'ring',x:e.x,y:e.y,t:0,d:.35,r:e.r*2.2});part(e.x,e.y-e.r,18,'#9ccfff',200,1);txt(e.x,e.y-e.r*2-20,'盾が割れた！','#9ccfff',13,1);tone('triangle',1400,.12,.06,300);G.stop=Math.max(G.stop,.06);return over}
function affKill(e){const P=G.P;
 if(hasA(e,'split'))for(let i=0;i<2;i++){const c=spawn(e.type,e.x+(i?14:-14),e.y+R(-6,6));c.mini=1;c.max=c.hp=Math.round(e.max*.3);c.r=e.r*.72;c.scm=.72;c.vx=(i?1:-1)*160;c.vy=R(-60,60);c.aff=null;c.sh=0;txt(e.x,e.y-40,'分裂！','#9be15d',12,.8)}
 if(hasA(e,'bomb')){const x=e.x,y=e.y;G.tele.push({k:'c',x,y,r:70,t:0,d:.9,dmg:18,boom:1});txt(x,y-40,'自爆する！','#ff4a4a',13,1)}}
function bombBoom(t){blast(t.x,t.y);G.FX.push({k:'ring',x:t.x,y:t.y,t:0,d:.4,r:t.r});for(const e of G.E){if(e.dead)continue;const dx=e.x-t.x,dy=e.y-t.y,d=Math.hypot(dx,dy);if(d<t.r+e.r){const a=Math.atan2(dy,dx);damage(e,ST.atk*2.2,{kx:Math.cos(a)*420,ky:Math.sin(a)*420,launch:!e.d.boss,src:'chain'})}}}
function affUpd(e,dt){if(!e.aff||e.dead||G.end)return;if(hasA(e,'fire')){e.ft-=dt;if(e.ft<=0){e.ft=.4;G.HZ.push({x:e.x,y:e.y,r:13,t:0,d:3})}}
 if(hasA(e,'fast')&&Math.random()<.3)G.PT.push({x:e.x+R(-4,4),y:e.y,vx:0,vy:0,t:0,d:.25,c:'#ffe066',s:2,gl:1,h:R(2,10),ghost:1})}
function updHZ(dt){const P=G.P;for(const h of G.HZ){h.t+=dt;if(!G.end&&h.t>.25&&h.t<h.d-.2&&Math.hypot(P.x-h.x,P.y-h.y)<h.r+6&&P.dash<=0)hurt(4)}G.HZ=G.HZ.filter(h=>h.t<h.d)}
function drawHZ(){for(const h of G.HZ){const[x,y,k]=pj(h.x,h.y),a=Math.min(1,h.t/.25,(h.d-h.t)/.5),f=1+Math.sin(rt*18+h.x)*.12;g.save();g.globalAlpha=.8*a;g.fillStyle='rgba(255,90,20,.5)';g.beginPath();g.ellipse(x,y,h.r*k*f,h.r*.45*k*f,0,0,TAU);g.fill();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,200,80,.6)';g.beginPath();g.ellipse(x,y-2*k,h.r*.5*k,h.r*.22*k,0,0,TAU);g.fill();if(Math.random()<.15)G.PT.push({x:h.x+R(-6,6),y:h.y,vx:0,vy:0,t:0,d:.4,c:'#ffb347',s:2,gl:1,h:R(4,14),ghost:1});g.restore()}}
function drawShield(e,x,y,k){if(!(e.sh>0))return;const r=e.r*1.6*k*(e.scm||1)*(1+Math.sin(rt*5)*.04);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y-r*.7,r*.4,x,y-r*.7,r);gr.addColorStop(0,'rgba(120,180,255,0)');gr.addColorStop(1,'rgba(120,180,255,.45)');g.fillStyle=gr;g.beginPath();g.arc(x,y-r*.7,r,0,TAU);g.fill();
 /* ひび：叩いた回数で増え、ジャスト回避のひび割れ中は白く光る */
 const n=Math.min(6,Math.floor((e.shN||0)/2)),cr=e.shCr>G.t;if(n||cr){g.strokeStyle=cr?`rgba(255,255,255,${.75+Math.sin(rt*20)*.25})`:'rgba(210,235,255,.8)';g.lineWidth=(cr?2.2:1.4)*k;const m=cr?6:n;for(let i=0;i<m;i++){const a=i/6*TAU+.4,cx=x,cy=y-r*.7;g.beginPath();g.moveTo(cx+Math.cos(a)*r*.2,cy+Math.sin(a)*r*.2);g.lineTo(cx+Math.cos(a+.15)*r*.55,cy+Math.sin(a+.15)*r*.55);g.lineTo(cx+Math.cos(a-.08)*r*.95,cy+Math.sin(a-.08)*r*.95);g.stroke()}}
 g.restore()}
/* ---------- 弾を撃つ敵（予兆の線のあとに撃つ。近接で弾き返せる） ---------- */
function enemyShoot(e){hint('bullet');const P=G.P,a=Math.atan2(P.y-e.y,P.x-e.x);e.st='aim2';e.ca=a;e.tele={k:'l',x:e.x,y:e.y,a,len:180,w:10,t:0,d:.55,dmg:0};G.tele.push(e.tele)}
function fireEB(e){const sp=150+G.L*4,n=e.d.elite||hasA(e,'fast')?3:1;for(let i=0;i<n;i++){const a=e.ca+(i-(n-1)/2)*.25;G.EB.push({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t:0,dmg:e.d.dmg*.8,c:e.d.bc||'#c070ff'})}tone('square',520,.06,.03,260)}
function updEB(dt){const P=G.P,J=job(),mel=J.atk==='melee';for(const b of G.EB){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<A.x0||b.x>A.x1||b.y<A.y0||b.y>A.y1||b.t>4){b.dead=1;continue}
  if(b.pl){for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-b.x,e.y-b.y)<e.r+6){damage(e,ST.atk*(b.just?2.5:1.4),{kx:b.vx*.8,ky:b.vy*.8,launch:b.just&&!e.d.boss,src:'chain'});b.dead=1;break}}continue}
  const d=Math.hypot(P.x-b.x,P.y-b.y);
  if(mel&&G.t-P.sw<.14&&d<50*(1+ST.area/100)){let a=Math.atan2(b.y-P.y,b.x-P.x)-P.face;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<1.4){const sp=Math.hypot(b.vx,b.vy)*(P.just?2.6:1.8),n=nearest(b.x,b.y,300),ta=n?Math.atan2(n.y-b.y,n.x-b.x):P.face;b.vx=Math.cos(ta)*sp;b.vy=Math.sin(ta)*sp;b.pl=1;b.just=P.just;b.c=P.just?'#ffd34e':'#fff';txt(b.x,b.y-20,P.just?'はじき返し！':'はじいた','#fff',11,.6);part(b.x,b.y-10,6,'#fff',120,1);tone('triangle',1600,.05,.05);continue}}
  if(d<10&&P.dash<=0){hurt(b.dmg);b.dead=1}}G.EB=G.EB.filter(b=>!b.dead)}
function drawEB(){for(const b of G.EB){const[x,y,k]=pj(b.x,b.y),hy=y-14*k,r=5*k;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,hy,0,x,hy,r*2.4);gr.addColorStop(0,'#fff');gr.addColorStop(.4,b.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,hy,r*2.4,0,TAU);g.fill();g.restore();g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,r,r*.4,0,0,TAU);g.fill()}}
