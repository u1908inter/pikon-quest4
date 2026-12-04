/* ===== 赤の装備：ほとんどの人が手に入らない、とんでもない物 ===== */
/* どこで落ちるかは決まっている。確率はとても低い */
Object.assign(UNI,{
 kanmuri:{n:'スライム王の冠',slot:'head',rar:4,hp:40,fx:'kanmuri',d:'キングスライムがごくまれに落とす。連れていける仲間+1、仲間の攻撃+50%'},
 kegawa:{n:'氷狼の毛皮',slot:'body',rar:4,hp:60,spd:15,fx:'kegawa',d:'氷狼フェンリルがごくまれに落とす。回避すると、まわりの敵が凍りつく'},
 sunadokei:{n:'砂時計の小手',slot:'hand',rar:4,atk:8,fx:'sunadokei',d:'砂の大蠍がごくまれに落とす。ジャスト回避で時間がゆっくりになり、技の待ち時間がなくなる'},
 ginkutsu:{n:'銀色の靴',slot:'feet',rar:4,spd:30,luck:50,d:'はぐれ銀スライムがごくまれに落とす。とても速く走れて、運がとても良くなる'},
 maouyubi:{n:'魔王の指輪',slot:'ring',rar:4,atk:12,fx:'maouyubi',d:'深淵の魔王がごくまれに落とす。与えるダメージ+40%、受けるダメージ+30%'},
 ougon:{n:'黄金の首飾り',slot:'amulet',rar:4,crit:10,luck:30,fx:'ougon',d:'黄金の間の黄金スライムがごくまれに落とす。どの部屋にも隠し部屋のひびが出る'}
});
const REDK=['pikon','kanmuri','kegawa','sunadokei','ginkutsu','maouyubi','ougon'];
const RED_SRC={kingS:['kanmuri',1/250],fenrir:['kegawa',1/250],scorpionB:['sunadokei',1/250],maou:['maouyubi',1/200]};
/* ピコーンの剣はどの敵からでも落ちる（1/12000） */
function redRoll(e){if(G.sp==='preview')return 0;
 if(Math.random()<1/12000){drop(e,mk('pikon'));return 1}
 if(e.gold&&Math.random()<1/300){drop(e,mk('ougon'));return 1}
 if(e.d.metal&&!e.gold&&Math.random()<1/40){drop(e,mk('ginkutsu'));return 1}
 const s=RED_SRC[e.type];if(s&&Math.random()<s[1]){drop(e,mk(s[0]));return 1}return 0}
/* 育つ剣：ひらめいた技と極めた技の数で攻撃が上がる */
function pikonAtk(){let n=0,k=0;for(const t in S.tech){n++;if(S.tech[t].n>=KIWAMI)k++}return 20+Math.round(n*.5)+k}
function pikonSync(){for(const it of S.inv)if(it.k==='pikon')it.atk=pikonAtk()}
/* 効果 */
function redDodge(){if(!ST.fx.kegawa)return;const P=G.P;for(const e of G.E){if(e.dead||Math.hypot(e.x-P.x,e.y-P.y)>110)continue;e.sl=Math.max(e.sl||0,1.6)}G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.35,r:110});part(P.x,P.y-10,10,'#bfe6ff',120,1)}
function redJust(){if(!ST.fx.sunadokei)return;const P=G.P;G.slow=Math.max(G.slow,1.4);if(P.cd)for(let i=0;i<P.cd.length;i++)P.cd[i]=0;txt(P.x,P.y-88,'時よ、ゆるやかに','#ffe08a',11,1)}
const redHurtMul=()=>ST.fx.maouyubi?1.3:1,redDmg=()=>ST.fx.maouyubi?.4:0;
const crackP=()=>ST.fx.ougon?1:hasP('takara')?.75:.4;

/* 隕石：空から斜めに落ちて、着いたところで爆ぜる */
function meteoFall(x,y,dmg,r,delay){x=Math.max(A.x0+10,Math.min(A.x1-10,x));y=Math.max(A.y0+10,Math.min(A.y1-10,y));G.B.push({x,y,t:delay,f:()=>{if(!G||G.end)return;G.FX.push({k:'meteo',x,y,t:0,d:.36,s:R(.8,1.25)});G.B.push({x,y,t:.36,f:()=>{if(!G||G.end)return;G.FX.push({k:'shock',x,y,t:0,d:.35,r:r*1.1});G.FX.push({k:'ring',x,y,t:0,d:.3,r:r*.7});part(x,y,14,'#ff9a3c',200,1);part(x,y,6,'#5a3a2a',120);G.shake=Math.max(G.shake,5);if(once('mt',50))noise(.22,.18,700);
 for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-x,e.y-y)<r+e.r)damage(e,dmg,{src:'meteor',kx:(e.x-x)*2,ky:(e.y-y)*2})}}})}})}
function drawMeteo(f,p){const[x,y,k]=pj(f.x,f.y),s=f.s*k,q=1-p,mx=x+150*k*q,my=y-320*k*q;g.save();
 g.fillStyle=`rgba(0,0,0,${.3*p})`;g.beginPath();g.ellipse(x,y,16*s*p,6*s*p,0,0,TAU);g.fill();
 g.globalCompositeOperation='lighter';const tx=mx+60*k,ty=my-130*k,gr=g.createLinearGradient(tx,ty,mx,my);gr.addColorStop(0,'rgba(200,40,10,0)');gr.addColorStop(1,'rgba(255,110,30,.75)');g.strokeStyle=gr;g.lineWidth=16*s;g.lineCap='round';g.beginPath();g.moveTo(tx,ty);g.lineTo(mx,my);g.stroke();g.lineWidth=5*s;g.strokeStyle='rgba(255,200,120,.55)';g.beginPath();g.moveTo(mx+25*k,my-55*k);g.lineTo(mx,my);g.stroke();
 const gl=g.createRadialGradient(mx,my,0,mx,my,20*s);gl.addColorStop(0,'rgba(255,140,50,.8)');gl.addColorStop(1,'rgba(255,60,10,0)');g.fillStyle=gl;g.beginPath();g.arc(mx,my,24*s,0,TAU);g.fill();g.globalCompositeOperation='source-over';g.globalAlpha=1;
 g.fillStyle='#3a241c';g.beginPath();g.moveTo(mx-12*s,my-3*s);g.lineTo(mx-5*s,my-11*s);g.lineTo(mx+7*s,my-10*s);g.lineTo(mx+12*s,my);g.lineTo(mx+5*s,my+10*s);g.lineTo(mx-8*s,my+9*s);g.closePath();g.fill();g.fillStyle='#ff7a2a';g.beginPath();g.arc(mx-3*s,my+3*s,5*s,0,TAU);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.arc(mx-4*s,my+4*s,2.2*s,0,TAU);g.fill();g.restore()}

/* 矢の雨：空から矢が降ってきて、地面に刺さる */
function drawArrowS(f,p){const[x,y,k]=pj(f.x,f.y),fall=.14/f.d,ang=-1.38;g.save();g.globalCompositeOperation='source-over';g.translate(x,y);
 if(p<fall){const q=p/fall,L=110*k*(1-q);g.translate(Math.cos(ang)*L*.25,-L);g.globalAlpha=.25;g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);g.lineTo(L*.08,-40*k);g.stroke();g.globalAlpha=1}
 else{g.globalAlpha=p>.75?1-(p-.75)/.25:1;if(p<fall+.08){g.strokeStyle='rgba(255,240,200,.7)';g.lineWidth=1.5;g.beginPath();g.ellipse(0,0,7*k,2.5*k,0,0,TAU);g.stroke()}}
 const s=k*1.6,sh=p<fall?0:5*s;g.rotate(.18);
 g.strokeStyle='#5a3a1e';g.lineWidth=2.2*s;g.beginPath();g.moveTo(0,-sh);g.lineTo(0,-22*s);g.stroke();
 g.fillStyle='#e8ecf2';g.beginPath();g.moveTo(-2.6*s,-sh-0.5*s);g.lineTo(2.6*s,-sh-0.5*s);g.lineTo(0,-sh+5*s);g.closePath();if(p<fall)g.fill();
 g.fillStyle='#e8352b';g.beginPath();g.moveTo(0,-17*s);g.lineTo(-3.6*s,-23*s);g.lineTo(-3.6*s,-19*s);g.closePath();g.fill();g.beginPath();g.moveTo(0,-17*s);g.lineTo(3.6*s,-23*s);g.lineTo(3.6*s,-19*s);g.closePath();g.fill();
 g.fillStyle='#fff';g.beginPath();g.moveTo(0,-20*s);g.lineTo(-3*s,-25*s);g.lineTo(3*s,-25*s);g.closePath();g.fill();
 if(p>=fall){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(2*s,1*s,4*s,1.5*s,0,0,TAU);g.fill()}g.restore()}
/* 撃ち上げ：弓から空へ矢の束が飛んでいく */
function drawArrowV(f,p){const[x,y,k]=pj(f.x,f.y);g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1-p;g.strokeStyle='#5a3a1e';g.lineWidth=1.8*k;for(let i=-2;i<=2;i++){const ox=x+i*5*k,oy=y-30*k-p*220*k;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+i*2*k,oy-16*k);g.stroke()}g.restore()}
