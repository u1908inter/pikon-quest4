/* ===== ステージごとの新しい敵の動き と ボスの大技の予告 ===== */
/* 草原：スライムがまれに分裂する／森：キノコが胞子を残す／洞窟：ゴーストが瞬間移動する
   砂漠：サボテンが倒れると針を飛ばす／雪山：雪だるまが転がって突進する／魔界：骸骨がまわりの魔物を強くする */
function extraAI(e,dt,d,dx,dy){if(G.sp==='preview'||e.d.boss)return;const P=G.P,t=e.type;
 if(t==='ghost'){e.bk=(e.bk==null?R(3,6):e.bk)-dt;if(e.bk<=0&&d>120&&!e.st){e.bk=R(5,7.5);const a=R(0,TAU),x=Math.min(A.x1-20,Math.max(A.x0+20,P.x+Math.cos(a)*80)),y=Math.min(A.y1-15,Math.max(A.y0+20,P.y+Math.sin(a)*60));
  G.tele.push({k:'c',x,y,r:16,t:0,d:.5,dmg:0});part(e.x,e.y-12,12,'#a070ff',120,1);const o=e;G.B.push({x,y,t:.5,f:()=>{if(!G||o.dead)return;o.x=x;o.y=y;part(x,y-12,14,'#a070ff',140,1);o.at=Math.max(o.at,.6)}})}}
 else if(t==='snowman'){if(e.at<=0&&e.st===''&&d<220&&d>60&&Math.random()<.5){e.st='aim';e.ca=Math.atan2(dy,dx);e.roll=1;e.tele={k:'l',x:e.x,y:e.y,a:e.ca,len:210,w:30,t:0,d:.8,dmg:0};G.tele.push(e.tele);e.at=R(4,6)}
  if(e.st==='charge'&&e.roll&&Math.random()<.6)G.PT.push({x:e.x+R(-6,6),y:e.y,vx:R(-20,20),vy:R(-10,10),t:0,d:.5,c:'#ffffff',s:R(3,5),ghost:1,puff:1})}
 else if(t==='darkskull'){e.cm=(e.cm==null?R(2,4):e.cm)-dt;if(e.cm<=0){e.cm=R(6,8);let n=0;for(const o of G.E){if(o.dead||o===e||o.d.boss||Math.hypot(o.x-e.x,o.y-e.y)>130)continue;o.bufT=G.t+5;n++}
  if(n){G.FX.push({k:'ring',x:e.x,y:e.y,t:0,d:.5,r:130});txt(e.x,e.y-40,'かかれ！','#ff6a3c',12,.8)}}}
 /* 強くなった魔物：速くなり、赤い火の粉をまとう */
 if(e.bufT>G.t){if(!e.bufOn){e.bufOn=1;e.sp*=1.45}if(Math.random()<.3)G.PT.push({x:e.x+R(-e.r,e.r),y:e.y,vx:0,vy:0,t:0,d:.5,c:'#ff5a3c',s:2.5,gl:1,ghost:1,h:R(4,e.r*2),rise:24})}
 else if(e.bufOn){e.bufOn=0;e.sp/=1.45}}
function deathAI(e){if(!G||G.sp==='preview'||G.sp==='greed'||G.sp==='gold')return;const t=e.type;
 if(t==='slime'&&!e.mini&&!e.pk&&Math.random()<.3){for(const s of[-1,1]){const m=spawn('slime',e.x+s*12,e.y);m.max=m.hp=Math.max(1,Math.round(m.max*.35));m.scm=.62;m.mini=1;m.vx=s*120;m.at=R(.8,1.5)}txt(e.x,e.y-30,'ぶるん！','#9be15d',11,.6)}
 else if(t==='mush'&&Math.random()<.5){G.tele.push({k:'c',x:e.x,y:e.y,r:36,t:0,d:.9,dmg:e.d.dmg*.9});for(let i=0;i<10;i++)G.PT.push({x:e.x+R(-20,20),y:e.y+R(-12,12),vx:0,vy:0,t:-R(0,.3),d:R(.6,1),c:'#c8f070',s:3,gl:1,ghost:1,h:R(2,16),rise:14})}
 else if(t==='cactus'){const n=6,o=R(0,TAU);for(let i=0;i<n;i++){const a=o+i/n*TAU;G.EB.push({x:e.x,y:e.y,vx:Math.cos(a)*120,vy:Math.sin(a)*120,t:0,dmg:e.d.dmg*.6,c:'#9be15d'})}}}
/* ボスが大技をかまえたら「！」と光で知らせる */
{const _ba=bossAct;bossAct=function(e){const n0=G.tele.length,r=_ba.apply(this,arguments);if(G.tele.length>n0||e.st){e.hf=Math.max(e.hf,.12);txt(e.x,e.y-e.r*2.4-20,'！','#ff4a4a',24,.55);tone('square',880,.07,.05,0,0,{rv:0});tone('square',1320,.09,.05,0,.07,{rv:0})}return r}}
