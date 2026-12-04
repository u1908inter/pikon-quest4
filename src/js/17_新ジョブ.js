/* ---------- 新ジョブ（武闘家・魔物使い・盗賊・僧侶）と開放 ---------- */
function checkUnlock(){const nu=[];for(const k of JK){if(jobOpen(k)||!JOBS[k].unl||!JOBS[k].unl())continue;S.unl.push(k);nu.push(k)}if(!nu.length)return nu;save();
 if(G){G.newJ=(G.newJ||[]).concat(nu);if(!G.end){SE.pikon();G.stop=Math.max(G.stop,.35);G.flash=.3;G.flashC=JOBS[nu[0]].c;G.banner={a:'新しいジョブ！',b:JOBS[nu[0]].n+'（'+JOBS[nu[0]].w+'）が開放された',t:0,d:2.6,c:JOBS[nu[0]].c}}}
 return nu}
function heal(n,quiet){const P=G.P;if(bcOn('guard'))return;const a=Math.max(1,Math.round(n*(hasP('shinko')?1.5:1))),b=P.hp;P.hp=Math.min(P.max,P.hp+a);if(P.hp>b&&!quiet)txt(P.x,P.y-50,'+'+(P.hp-b),'#7dffa0',13);
 if(!quiet&&sb('seija')>=4){G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.35,r:80});part(P.x,P.y-12,14,'#fff6c8',180,1);for(const e of G.E){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<80+e.r){const an=Math.atan2(dy,dx);damage(e,ST.atk*1.4,{kx:Math.cos(an)*420,ky:Math.sin(an)*420,launch:true,src:'chain'})}}}}
function pillar(x,y,dmg,delay){G.FX.push({k:'ring',x,y,t:0,d:delay||.3,r:30});G.B.push({x,y,t:delay||.3,f:()=>{if(!G)return;G.FX.push({k:'pillar',x,y,t:0,d:.45});part(x,y,12,'#fff6c8',160,1);tone('sine',1320,.18,.05,660);G.shake=Math.max(G.shake,3);
 for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-x,e.y-y)<34+e.r)damage(e,dmg,{kx:R(-120,120),ky:R(-120,120),launch:!e.d.boss,src:'chain'})}}})}
function justHook(){const P=G.P;if(hasP('kiai'))heal(4);if(wtr('kiaix'))heal(wtr('kiaix'));if(hasP('seigeki')||wtr('holy')){const n=nearest(P.x,P.y,200);pillar(n?n.x:P.x+Math.cos(P.face)*60,n?n.y:P.y+Math.sin(P.face)*60,ST.atk*1.5*(sb('seija')>=6?5:1),.15)}}
function jdodgeHook(){const P=G.P;if(S.job==='bu'){P.ctr=G.t+(sb('bushin')>=2?2.4:1.2)*(1+wtr('ctrx')/100);txt(P.x,P.y-74,'反撃のチャンス','#ff9a3c',11,.9)}if(ST.fx.shadow)P.shadowT=G.t+2;
 if(sb('bushin')>=4){G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.3,r:70});for(const e of G.E){if(e.dead||e.fly)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<70+e.r){const an=Math.atan2(dy,dx);damage(e,ST.atk*1.2,{kx:Math.cos(an)*460,ky:Math.sin(an)*460,launch:!e.d.boss,src:'shock'})}}}
 checkUnlock()}
function stealFrom(e){const p=(e.d.boss?.6:.35)*(sb('kaitou')>=2?2:1);if(e.stolen||Math.random()>=p){txt(e.x,e.y-36,e.stolen?'もう何もない':'しっぱい','#9a94a0',10,.8);return}e.stolen=1;
 let it;if(e.d.boss)it=Math.random()<.12?mk('shadow'):Math.random()<.5?mkSet(JSETOF[S.job],G.L):gen(1,G.L);else it=gen(Math.random()<.35?1:0,G.L);drop(e,it);txt(e.x,e.y-40,'ぬすんだ！','#7fe0ff',13,1);part(e.x,e.y-e.r,10,'#7fe0ff',140,1);SE.pick()}
function techJob2(k,lv,mult,n){const P=G.P;
 if(k==='hyaku'){const N=10+lv*4,r=56*(1+ST.area/100);for(let i=0;i<=N;i++)G.B.push({x:0,y:0,t:i*.035,f:()=>{if(!G||G.end)return;const last=i===N;P.sw=G.t;
   const fx=P.x+Math.cos(P.face+R(-.5,.5))*R(14,r*.8),fy=P.y+Math.sin(P.face+R(-.5,.5))*R(14,r*.8);part(fx,fy-14,last?14:3,last?'#ffd34e':'#fff1d6',last?220:90,1);
   for(const e of G.E){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>r+e.r)continue;let a=Math.atan2(dy,dx)-P.face;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>1.2&&d>e.r+8)continue;
    damage(e,ST.atk*(last?2.4:.42)*mult,{kx:Math.cos(P.face)*(last?560:30),ky:Math.sin(P.face)*(last?560:30),launch:last,src:'tech'})}
   if(last){G.stop=Math.max(G.stop,.1);G.shake=Math.max(G.shake,7);tone('sawtooth',160,.25,.07,60)}else if(i%2===0)noise(.03,.05,2200)}});return 1}
 if(k==='kikou'){const sp=460;G.SH.push({k:'pierce',wave:1,x:P.x,y:P.y,vx:Math.cos(P.face)*sp,vy:Math.sin(P.face)*sp,dmg:ST.atk*3.2*mult,bn:0,maxbn:0,life:1.6,hit:new Set()});part(P.x,P.y-14,16,'#ff9a3c',160,1);tone('sawtooth',220,.35,.07,90);G.shake=Math.max(G.shake,4);return 1}
 if(k==='gorei'){G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.4,r:120});txt(P.x,P.y-60,'かかれ！','#ff9ac0',15,.9);tone('square',500,.15,.06,900);
  if(!G.AL.length){for(const e of G.E)if(!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<120)e.sl=Math.max(e.sl||0,2);return 1}
  for(const o of G.AL){if(o.down){o.down=0;o.dt=0;o.hp=Math.round(o.max*.5);o.inv=1}o.hp=Math.min(o.max,o.hp+Math.round(o.max*.4));const t=nearest(o.x,o.y,400);if(!t)continue;const an=Math.atan2(t.y-o.y,t.x-o.x);
   G.FX.push({k:'bolt',x1:o.x,y1:o.y-10,x2:t.x,y2:t.y-t.r,t:0,d:.2});o.x=t.x-Math.cos(an)*(t.r+10);o.y=t.y-Math.sin(an)*(t.r+10);damage(t,allyAtk(o.a)*4*mult,{kx:Math.cos(an)*520,ky:Math.sin(an)*520,launch:!t.d.boss,src:'ally'});part(t.x,t.y-t.r,14,'#ff9ac0',180,1)}
  G.stop=Math.max(G.stop,.08);return 1}
 if(k==='nawa'){const t=nearest(P.x,P.y,280);G.nawaT=G.t+6+lv*2;txt(P.x,P.y-60,'捕獲のチャンス！','#ff9ac0',13,1.2);if(t){G.FX.push({k:'bolt',x1:P.x,y1:P.y-14,x2:t.x,y2:t.y-t.r,t:0,d:.3});t.sl=Math.max(t.sl||0,3);damage(t,ST.atk*1.6*mult,{kx:0,ky:0,src:'tech'})}tone('triangle',300,.2,.06,700);return 1}
 if(k==='nusumu'){P.dx=Math.cos(P.face);P.dy=Math.sin(P.face);P.dash=.24;P.inv=.35;P.thrust=mult*.5;P.steal=1;P.hitT=new Set();G.FX.push({k:'streak',x:P.x,y:P.y-14,a:P.face,t:0,d:.3,lv});noise(.1,.08,3000);return 1}
 if(k==='kagenui'){const N=5+lv*2;for(let i=0;i<N;i++){const a=P.face+(i-(N-1)/2)*.16,sp=600;G.SH.push({k:'arrow',nui:1,x:P.x,y:P.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg:ST.atk*1.1*mult,launch:false,bn:0,maxbn:0,life:1,hit:new Set()})}noise(.08,.07,3500);return 1}
 if(k==='iyashi'){heal(P.max*(.22+.08*lv));P.inv=Math.max(P.inv,1);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.5,r:90});G.FX.push({k:'pillar',x:P.x,y:P.y,t:0,d:.6});part(P.x,P.y-12,24,'#7dffa0',160,1);
  for(const o of G.AL){if(o.down){o.down=0;o.dt=0;o.inv=1}o.hp=Math.min(o.max,o.hp+Math.round(o.max*.5));part(o.x,o.y-10,8,'#7dffa0',90,1)}[72,76,79,84].forEach((m,i)=>tone('sine',mid(m),.3,.05,0,i*.07));return 1}
 if(k==='seichu'){const N=(3+lv)*(sb('seija')>=6?2:1),used=new Set();for(let i=0;i<N;i++){let t=null,bd=260;for(const e of G.E){if(e.dead||used.has(e))continue;const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd){bd=d;t=e}}if(t)used.add(t);
   const a=R(0,TAU),x=t?t.x:P.x+Math.cos(a)*R(40,110),y=t?t.y:P.y+Math.sin(a)*R(40,110);pillar(x,y,ST.atk*2.2*mult*(sb('seija')>=6?5:1),.25+i*.08)}return 1}
 return 0}
/* ---------- 鞭を振り回す（攻撃ボタン押しっぱなし） ---------- */
function updDangle(dt){const P=G.P,J=job(),on=J.wt==='whip'&&heldAtk()&&!G.end&&P.dash<=0&&G.t-P.sw>.3;if(!on){P.dang=0;return}
 const[ix,iy]=inputVec(),aim=!!(ix||iy),N=12,L0=J.mel.r[0]*(1+ST.area/100)*(1+wtr('long')/100)*.92;
 if(!P.dang){P.dang=1;P.wL=18;P.wr=[];for(let i=0;i<=N;i++)P.wr.push({x:P.x,y:P.y,h:14,px:P.x,py:P.y})}
 P.wL+=((aim?L0:22)-P.wL)*Math.min(1,dt*9);const bx=P.x+Math.cos(P.face)*5,by=P.y+Math.sin(P.face)*5,seg=P.wL/N;
 const r0=P.wr[0];r0.x=bx;r0.y=by;
 for(let i=1;i<=N;i++){const q=i/N,pt=P.wr[i];pt.px=pt.x;pt.py=pt.y;let tx,ty;
  if(aim){tx=P.x+Math.cos(P.face)*P.wL*q;ty=P.y+Math.sin(P.face)*P.wL*q}else{tx=bx+Math.sin(G.t*3.2+q*2.5)*5*q;ty=by+q*22}
  const f=Math.min(1,dt*(36*Math.pow(.8,i)+7));pt.x+=(tx-pt.x)*f;pt.y+=(ty-pt.y)*f;
  const pr=P.wr[i-1],dx=pt.x-pr.x,dy=pt.y-pr.y,d=Math.hypot(dx,dy)||1;if(d>seg*1.25){pt.x=pr.x+dx/d*seg*1.25;pt.y=pr.y+dy/d*seg*1.25}
  pt.h=aim?14+Math.sin(q*Math.PI)*4-q*5:14*(1-q*.9)}
 for(let i=N-4;i<=N;i++){const pt=P.wr[i],v=Math.hypot(pt.x-pt.px,pt.y-pt.py)/Math.max(dt,1e-3);if(v<160)continue;
  for(const e of G.E){if(e.dead||(e.wh||0)>G.t)continue;if(Math.hypot(e.x-pt.x,e.y-pt.y)>e.r+7)continue;e.wh=G.t+.22;const sp=Math.min(1,v/700),a=Math.atan2(pt.y-pt.py,pt.x-pt.px);
   damage(e,ST.atk*(.3+sp*.55)*(1+wtr('spin')/100),{kx:Math.cos(a)*(60+sp*240),ky:Math.sin(a)*(60+sp*240),src:'whip'});part(pt.x,pt.y-pt.h,4,sp>.5?'#ffd34e':'#fff',100,1);noise(.025,.06,5000)}}}
function drawDangle(){const P=G.P;if(!P.dang||!P.wr)return;const pts=P.wr.map(q=>{const[x,y,k]=pj(q.x,q.y);return[x,y-q.h*k]});g.save();g.globalCompositeOperation='source-over';g.lineCap='round';g.lineJoin='round';
 for(const[w,c]of[[6,'rgba(21,19,26,.75)'],[3.6,'#7a4a2a'],[1.2,'rgba(255,240,210,.7)']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
 const t=pts[pts.length-1];g.fillStyle='#5a3010';g.beginPath();g.arc(t[0],t[1],2.6,0,TAU);g.fill();g.restore()}
