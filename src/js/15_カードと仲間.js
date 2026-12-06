/* ---------- カード ---------- */
const ENN={maou:'深淵の魔王',gin:'はぐれ銀スライム',slime:'スライム',bat:'コウモリ',wolf:'オオカミ',eSlime:'大スライム',mush:'キノコ',trent:'トレント',skull:'ガイコツ',ghost:'ゴースト',golemS:'ゴーレム',cactus:'サボテン',scorpion:'サソリ',giant:'砂の巨人',snowman:'雪だるま',icebat:'氷コウモリ',yeti:'イエティ',imp:'インプ',darkskull:'黒ガイコツ',maknight:'魔騎士'};
/* ふつうのカード：敵ごとに1枚。効果は控えめで、たし算の枠に入る */
const CARD={slime:{hp:15},bat:{spd:5},wolf:{crit:3},eSlime:{hp:40},mush:{atk:2},trent:{hp:30},skull:{atk:3},ghost:{area:8},golemS:{def:5},cactus:{crit:4},scorpion:{atk:3},giant:{atk:6},snowman:{hp:20},icebat:{spd:6},yeti:{hp:45},imp:{atk:4},darkskull:{crit:5},maknight:{atk:8}};
/* ボスカード：ルールを変える効果と、大きな代償 */
const BCARD={kingS:{k:'twin',d:'すべての攻撃が2回出る',dd:'最大HPが半分'},lord:{k:'guard',d:'赤い予兆の攻撃をすべて無効にする',dd:'回復とハートが効かない'},golem:{k:'abyss',d:'技の待ち時間がほぼなくなる',dd:'受けるダメージが3倍'},scorpionB:{k:'time',d:'JUSTの受付が3倍。JUSTのたびに必ずひらめく',dd:'移動速度が半分'},fenrir:{k:'frost',d:'吹っ飛ばした敵が凍り、凍った敵は壁で砕け散る',dd:'最大HP-30%'},boss:{k:'garudon',d:'吹っ飛ばした敵が壁で大爆発し、爆発が連鎖する',dd:'爆発に巻きこまれると自分もダメージ'}};
const cardName=k=>(ENN[k]||ET[k].n)+'カード';
const cardDesc=k=>{const f=CARD[k],p=[];if(f.atk)p.push('攻撃+'+f.atk);if(f.hp)p.push('HP+'+f.hp);if(f.crit)p.push('会心+'+f.crit+'%');if(f.area)p.push('範囲+'+f.area+'%');if(f.spd)p.push('速さ+'+f.spd+'%');if(f.def)p.push('受けるダメージ-'+f.def+'%');return p.join('　')};
const bcOn=k=>ST&&ST.bc===k;
function slotRoll(){const r=Math.random();return r<.5?0:r<.8?1:r<.93?2:r<.98?3:4}
function cardFx(s){for(const[sl]of SLOTS){const it=find(S.eq[sl]);if(!it||!it.cards)continue;for(const c of it.cards){const f=CARD[c];if(!f)continue;s.atk+=f.atk||0;s.hp+=f.hp||0;s.crit+=f.crit||0;s.area+=f.area||0;s.spd+=f.spd||0;s.def+=f.def||0}}
 const bk=activeBC(),b=bk&&BCARD[bk];s.bc=b?b.k:'';if(s.bc==='twin')s.hp=Math.round(s.hp*.5);if(s.bc==='frost')s.hp=Math.round(s.hp*.7)}
function cardRoll(e){if(e.d.boss){const t=Math.min(1,(G.L-1)/14),p=1/600+(1/200-1/600)*t;if(BCARD[e.type]&&Math.random()<p*G.cardBoost)gotCard(e.type,1,e);return}
 if(CARD[e.type]&&Math.random()<(e.d.elite?1/300:1/1500)*G.cardBoost)gotCard(e.type,0,e)}
function gotCard(k,boss,e){hint('card');const box=boss?S.bcards:S.cards;box[k]=(box[k]||0)+1;S.album[k]=(S.album[k]||0)+1;G.cardShow={k,boss,t:0,x:e?e.x:G.P.x,y:e?e.y:G.P.y};SE.drop(3);save()}
function cardFace(gg,k,boss,W,H){const d=ET[k];gg.fillStyle=boss?'#3a2410':'#1d2333';gg.fillRect(-W/2,-H/2,W,H);const bg=gg.createLinearGradient(0,-H/2,0,H/2);bg.addColorStop(0,boss?'#8a5a18':'#3a4a6a');bg.addColorStop(1,boss?'#2a1806':'#141a28');gg.fillStyle=bg;gg.fillRect(-W/2+6,-H/2+6,W-12,H*.62);
  const f=frame(d.s,d.p,boss?4:5,.5);gg.imageSmoothingEnabled=false;const sc=Math.min((W-20)/(f.c.width/2),(H*.55)/(f.c.height/2))*.9;gg.drawImage(f.c,-f.c.width/4*sc,-H/2+10,f.c.width/2*sc,f.c.height/2*sc);
  gg.strokeStyle=boss?'#ffd34e':'#d6dceb';gg.lineWidth=boss?4:2.5;gg.strokeRect(-W/2+2,-H/2+2,W-4,H-4);gg.fillStyle=boss?'#ffd34e':'#fff';const nm=cardName(k);gg.font=(nm.length>8?10:12)+'px "M PLUS Rounded 1c",sans-serif';gg.textAlign='center';gg.fillText(nm,0,H*.25);gg.fillStyle='#ddd';gg.font='700 10px "M PLUS Rounded 1c",sans-serif';gg.fillText(boss?'BOSS':'CARD',0,H*.38)}
function drawCardShow(rdt){const c=G.cardShow;c.t+=rdt;const t=c.t,cx=LW/2,cy=LH*.42;g.fillStyle=`rgba(4,2,10,${Math.min(.78,t*1.6)})`;g.fillRect(0,0,LW,LH);
 const rise=Math.min(1,t/.6),ease=1-Math.pow(1-rise,3),y=cy+(1-ease)*LH*.4,flip=t<.6?1:t<1.5?Math.cos((t-.6)*Math.PI*4):1,face=t>=1.5||(t>=.6&&Math.floor((t-.6)*4)%2===1),W=118,H=164;
 if(t>=1.5&&!c.rev){c.rev=1;SE.pikon();setTimeout(()=>SE.clear(),350);G.flash=.3;G.flashC=c.boss?'#ffd34e':'#fff'}
 g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,y,0,cx,y,150);gr.addColorStop(0,c.boss?'rgba(255,200,80,.5)':'rgba(180,200,255,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,LW,LH);for(let i=0;i<14;i++){const a=i/14*TAU+t*.8;g.strokeStyle=c.boss?'rgba(255,220,120,.18)':'rgba(200,220,255,.12)';g.lineWidth=6;g.beginPath();g.moveTo(cx,y);g.lineTo(cx+Math.cos(a)*260,y+Math.sin(a)*260);g.stroke()}g.restore();
 g.save();g.translate(cx,y);g.scale(Math.max(.04,Math.abs(flip)),1);
 if(!face){g.fillStyle='#2a1d44';g.fillRect(-W/2,-H/2,W,H);g.strokeStyle=c.boss?'#ffd34e':'#c8d2e8';g.lineWidth=3;g.strokeRect(-W/2+4,-H/2+4,W-8,H-8);g.fillStyle=c.boss?'#ffd34e':'#c8d2e8';g.font='700 30px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillText('？',0,10)}
 else cardFace(g,c.k,c.boss,W,H)
 g.restore();
 if(t>=1.5){g.textAlign='center';g.font='700 20px "M PLUS Rounded 1c",sans-serif';g.fillStyle=c.boss?'#ffd34e':'#fff';g.fillText(c.boss?'ボスカードを手に入れた！':'カードを手に入れた！',cx,cy-H/2-26);g.font='700 12px "M PLUS Rounded 1c",sans-serif';g.fillStyle='#fff';const txt2=c.boss?BCARD[c.k].d:cardDesc(c.k);g.fillText(txt2,cx,cy+H/2+24);if(c.boss){g.fillStyle='#ff9a9a';g.fillText('代償：'+BCARD[c.k].dd,cx,cy+H/2+42)}g.fillStyle='rgba(255,255,255,'+(.5+.5*Math.sin(t*5))+')';g.fillText('タップで続ける',cx,cy+H/2+(c.boss?66:48))}
 if(t>6)G.cardShow=null}
const RUMOR=['盾を持つ魔物は、攻撃をうまくかわすと盾にひびが入るらしい','魔物の放つ弾は、剣や拳でタイミングよく弾き返せるそうだ','第8層より深くでは、金色に輝く伝説の装備が眠っているらしい','銀色に光るスライムを見たら、逃がしてはならない。とても硬いが、会心なら…','キングスライムのカードを持つ者は、ひと振りで二度斬るらしい…','森の主のカードは、赤い印の一撃を寄せつけないという','砂の大蠍のカードを持つと、時の流れがゆるやかに見えるとか','氷狼のカードを持つ者が吹き飛ばした魔物は、凍りついて砕けるそうだ','魔将ガルドンのカード…爆炎をまとい、自らも焼くという','倒した魔物が、まれに起き上がって仲間になりたがるらしい','4つの穴があいた装備を見た者がいるらしい','ジャスト回避を極めた者のもとに、拳ひとつで戦う師匠が現れるという'];

/* ---------- 仲間 ---------- */
const hasKan=()=>typeof ST!=='undefined'&&ST&&ST.fx&&ST.fx.kanmuri,allyN=t=>ENN[t]||ET[t].n,isBossA=a=>!!ET[a.t].boss;
const allyHp=a=>Math.round((Math.max(40,isBossA(a)?220:ET[a.t].hp)*.6+30+a.lv*9)*1.6*(S.job==='mamono'?1.4:1)*(1+.03*(a.plus||0))),allyAtk=a=>(ST.atk*.5+a.lv*1.5)*(G&&G.t<(G.P.alT||0)?2:1)*(ET[a.t].metal?1.5:1)*(isBossA(a)?1.6:1)*(S.job==='mamono'?1.6:1)*(hasP('kizuna')?1.4:1)*(sb('juuou')>=6?5:1)*(hasKan()?1.5:1)*(1+.03*(a.plus||0)),PMAX=()=>(S.job==='mamono'?3:2)+(hasKan()?1:0);
function rollCap(){const r=Math.random();return r<.7?RI(10,20):r<.95?RI(21,40):RI(41,99)}
function scoutRoll(e){if(G.end||G.sp==='preview'||!allyN(e.type)||(allyFull()&&!e.d.boss))return;const p=e.d.metal?.2:(e.d.boss?(e.d.maou?1/120:1/40):e.d.elite?1/30:1/80)*G.scoutBoost*(hasP('yobikake')?2:1)*(G.nawaT>G.t?8:1);if(Math.random()>=p)return;
 const a={t:e.type,lv:1,xp:0,cap:e.d.metal?RI(60,99):e.d.boss?RI(40,99):rollCap(),id:S.uid++};S.allies.push(a);let joined=false;if(S.party.length<PMAX()){S.party.push(a.id);joined=true;const o={a,x:e.x,y:e.y,hp:allyHp(a),max:allyHp(a),cd:0,wd:0,inv:1};G.AL.push(o)}
 part(e.x,e.y-e.r,16,'#ff7ab8',120,1);SE.pikon();G.banner={a:e.d.boss?'ボスが仲間になった！':'仲間になった！',b:allyN(e.type)+'が起き上がって、仲間になりたそうにこちらを見ている',t:0,d:2.6,c:'#ff9ac0'};G.stop=Math.max(G.stop,.3);hint('ally');setTimeout(checkUnlock,2800);if(!joined)txt(e.x,e.y-40,'拠点で待っている','#ff9ac0',11,1.4);save()}
function startAllies(){G.AL=[];for(const id of S.party.slice(0,PMAX())){const a=S.allies.find(q=>q.id===id);if(!a)continue;const h=allyHp(a);G.AL.push({a,x:G.P.x+[-22,22,0,0][G.AL.length],y:G.P.y+18+(G.AL.length>1?14:0)+(G.AL.length>2?14:0),hp:h,max:h,cd:0,wd:0,inv:0})}}
function allyXP(e){const add=e.d.metal?60:Math.max(1,Math.round(e.max/G.hm/14*(hasP('shiiku')?1.5:1)));for(const o of G.AL){if(o.down)continue;const a=o.a;if(a.lv>=a.cap)continue;a.xp+=add;while(a.lv<a.cap&&a.xp>=xpNeed(a.lv)){a.xp-=xpNeed(a.lv);a.lv++;allyLearn(a);const h=allyHp(a);o.max=h;o.hp=Math.min(h,o.hp+12);txt(o.x,o.y-30,allyN(a.t)+' Lv'+a.lv,'#ff9ac0',11,1.1);if(a.lv>=a.cap)txt(o.x,o.y-44,'成長の限界に達した','#ffd34e',10,1.4)}}}
function updAllies(dt){const P=G.P;for(const o of G.AL){if(o.down){if(sb('juuou')>=2){o.dt=(o.dt||0)+dt;if(o.dt>=10){o.down=0;o.dt=0;o.hp=Math.round(o.max*.5);o.inv=1.5;txt(o.x,o.y-30,allyN(o.a.t)+'が起き上がった','#ff9ac0',11,1.2);part(o.x,o.y-10,10,'#ff9ac0',90,1)}}continue}o.cd-=dt;o.inv-=dt;allySkill(o,dt);const tgt=nearest(o.x,o.y,230);let tx,ty,sp=118;
  if(tgt&&!G.end){tx=tgt.x;ty=tgt.y;const d=Math.hypot(tx-o.x,ty-o.y);if(d<tgt.r+16){sp=0;if(o.cd<=0){o.cd=.75;const an=Math.atan2(ty-o.y,tx-o.x);const lj=sb('juuou')>=4&&!tgt.d.boss;damage(tgt,allyAtk(o.a),{kx:Math.cos(an)*(lj?420:160),ky:Math.sin(an)*(lj?420:160),launch:lj,src:'ally'});part((o.x+tx)/2,(o.y+ty)/2-10,4,'#ff9ac0',80)}}}
  else{const i=G.AL.indexOf(o);tx=P.x+([-24,24,0,0][i]||0);ty=P.y+20+(i>1?16:0)+(i>2?16:0);if(Math.hypot(tx-o.x,ty-o.y)<14)sp=0}
  if(sp){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy)||1;o.x+=dx/d*sp*dt;o.y+=dy/d*sp*dt;o.wd+=sp*dt/30;o.face=Math.atan2(dy,dx)}
  o.x=Math.min(A.x1-10,Math.max(A.x0+10,o.x));o.y=Math.min(A.y1-6,Math.max(A.y0+12,o.y));
  if(o.inv<=0&&!G.end)for(const e of G.E){if(e.dead||e.fly)continue;if(Math.hypot(e.x-o.x,e.y-o.y)<e.r+9){o.hp-=Math.round(e.d.dmg*G.dm*.6*(hasP('mamori')?.6:1));o.inv=.7;o.hf=.1;if(o.hp<=0){o.hp=0;o.down=1;txt(o.x,o.y-30,allyN(o.a.t)+'はたおれた','#aaa',11,1.4)}break}}}}
function drawAlly(o){const d=ET[o.a.t],[x,y,k]=pj(o.x,o.y),s=Math.min(3,d.sc*.75);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y,d.r*.9*k,d.r*.36*k,0,0,TAU);g.fill();
 if(o.down){g.globalAlpha=.4}const P=G.P,yaw=d.side?Math.sin(o.face||0)*.6:Math.cos(o.face||0)*.7,flip=d.side&&Math.cos(o.face||0)>0,bob=-Math.abs(Math.sin((o.wd||0)*TAU))*1.4;
 put(d.s,o.hf>0?'W':d.p,x,y+bob*k,s,flip,0,yaw,k,o.down?0:phOf(o.wd||0));o.hf=(o.hf||0)-.016;g.globalAlpha=1;
 const hy=y-12*s*k-8;g.fillStyle='#ff7ab8';g.font='700 10px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillText('♥',x,hy);g.fillStyle='#000';g.fillRect(x-12,hy+3,24,3);g.fillStyle='#ff9ac0';g.fillRect(x-12,hy+3,24*o.hp/o.max,3)}

const skipCard=()=>{if(G&&G.cardShow&&G.cardShow.t>1.6)G.cardShow=null};addEventListener('pointerdown',skipCard,true);addEventListener('keydown',skipCard,true);
