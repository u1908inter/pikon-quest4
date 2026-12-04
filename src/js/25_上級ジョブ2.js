/* ---------- 上級ジョブの残り（聖騎士・召喚士・竜騎士） ---------- */
Object.assign(JOBS,{
 paladin:{c:'#c9a227',n:'聖騎士',w:'剣と盾',wt:'sword',atk:'melee',adv:1,d:'盾で敵の攻撃を受け止めて反撃する。光の範囲技で守りながら戦う',pal:'heroPL',hp:130,techs:['holycross','aegis','holyblade','grandcross','inori','tatebash'],wn:['騎士の剣','聖銀の剣','聖剣'],unl:()=>mastered('kenshi')&&mastered('soryo'),hint:'剣と祈りをきわめた者は、光の盾を授かるという'},
 summon:{c:'#e64980',n:'召喚士',w:'杖',wt:'staff',atk:'magic',adv:1,d:'幻獣を呼び出して、画面中の敵をまとめて打ちのめす。技はすべて幻獣。幻獣の加護で3秒ごとに1回ダメージを防ぐ',pal:'heroSM',hp:132,techs:['s_fire','s_ice','s_thun','s_earth','s_gem','s_dragon'],wn:['召喚の杖','幻獣の杖','竜王の杖'],unl:()=>mastered('mamono')&&mastered('mahou'),hint:'魔物と心を通わせ、魔法をきわめた者は、幻の獣を呼べるという'},
 dragoon:{c:'#1c7ed6',n:'竜騎士',w:'槍',wt:'spear',atk:'melee',adv:1,d:'長い槍で突く。高く飛び上がって、落ちる勢いで敵を打ち砕く',pal:'heroDG',hp:125,techs:['jump','highjump','rasen','yarinage','ryunoiki','ryukon'],wn:['ショートスピア','ドラゴンスピア','竜王の槍'],mel:{r:[64,76],arc:[.75,.95],dm:[.95,1.6],kn:1.15},unl:()=>mastered('kari')&&mastered('bu'),hint:'空を射る目と、地を打つ拳。両方を持つ者は竜とともに飛ぶという'}});
JK.splice(JK.indexOf('mono'),0,'paladin','summon','dragoon');
Object.assign(PASS,{
 paladin:[['tate','盾の心得','盾で防ぐ確率+15%',2],['tekkai','鉄壁','受けるダメージ-15%',4],['shinko','信仰','回復量+50%',6],['seigeki','聖撃','JUSTの一撃で光の柱が落ちる',9],['mikiri','見切り','ジャスト回避の受付が長くなる',12],['shippu','疾風','移動速度+12%',15]],
 summon:[['shoukan','召喚の心得','幻獣のダメージ+40%',2],['junkan','魔力循環','技の待ち時間-20%',4],['shoheki','魔法障壁','8秒ごとに1回、ダメージを防ぐ',6],['kizuna','絆','仲間の攻撃+40%',9],['shuchu','集中','止まっている間、ダメージ+35%',12],['shippu','疾風','移動速度+12%',15]],
 dragoon:[['tobi','跳躍の心得','ジャンプの着地ダメージ+50%',2],['oiuchi','追い打ち','吹っ飛んでいる敵へのダメージ+40%',4],['karuwaza','軽業','回避の間隔-35%',6],['kaishin','会心の一撃','会心+12%',9],['mikiri','見切り','ジャスト回避の受付が長くなる',12],['shippu','疾風','移動速度+12%',15]]});
Object.assign(SET,{
 seiki:{n:'聖騎',job:'paladin',b:[[2,'盾で防ぐ確率+15%'],[4,'防いだとき光の柱が落ちる'],[6,'反撃と光の柱のダメージ×5']]},
 genju:{n:'幻獣王',job:'summon',b:[[2,'幻獣の待ち時間-25%'],[4,'幻獣がもう一度攻撃する'],[6,'幻獣のダメージ×5']]},
 ryuki:{n:'竜騎',job:'dragoon',b:[[2,'ジャンプの着地範囲+40%'],[4,'着地のあと3秒間、攻撃+50%'],[6,'ジャンプのダメージ×5']]}});
Object.assign(JSETOF,{paladin:'seiki',summon:'genju',dragoon:'ryuki'});
Object.assign(TECH,{holycross:{n:'聖十字',s:'聖十',cd:6},aegis:{n:'女神の盾',s:'女神',cd:14},holyblade:{n:'聖剣',s:'聖剣',cd:5},grandcross:{n:'グランドクロス',s:'十字',cd:10},inori:{n:'祈り',s:'祈り',cd:12},tatebash:{n:'盾打ち',s:'盾打',cd:5},
 s_fire:{n:'炎の魔人',s:'魔人',cd:7,sm:1},s_ice:{n:'氷の女王',s:'女王',cd:8,sm:1},s_thun:{n:'雷の老人',s:'老人',cd:7,sm:1},s_earth:{n:'大地の巨人',s:'巨人',cd:9,sm:1},s_gem:{n:'宝石獣',s:'宝石',cd:14,sm:1},s_dragon:{n:'竜王',s:'竜王',cd:22,sm:1},
 jump:{n:'ジャンプ',s:'跳躍',cd:4},highjump:{n:'ハイジャンプ',s:'高跳',cd:8},rasen:{n:'螺旋突き',s:'螺旋',cd:5},yarinage:{n:'槍投げ',s:'槍投',cd:4},ryunoiki:{n:'竜の息',s:'竜息',cd:7},ryukon:{n:'竜の魂',s:'竜魂',cd:14}});
Object.assign(PAL,{heroPL:{h:'#e0c070',s:'#ffd2a8',e:'#222',b:'#e8e4da',w:'#c9a227',l:'#6a6050',c:'#8a7a40'},heroSM:{h:'#3a1a4a',s:'#ffd2a8',e:'#222',b:'#e64980',w:'#ffd8e8',l:'#3a2040',c:'#a61e4d'},heroDG:{h:'#1a2a4a',s:'#ffd2a8',e:'#222',b:'#1c7ed6',w:'#a5d8ff',l:'#1a2540',c:'#0b4f9c'}});
CHG.paladin='聖光斬';CHG.summon='召喚の大魔弾';CHG.dragoon='竜の跳躍';
/* 聖騎士：盾で防ぐ */
function paladinBlock(){const P=G.P;if(S.job!=='paladin')return false;const p=G.t<(P.aegisT||0)?1:.25+(hasP('tate')?.15:0)+(sb('seiki')>=2?.15:0);if(Math.random()>=p)return false;
 const m=sb('seiki')>=6?5:1;P.inv=.45;txt(P.x,P.y-52,'防いだ！','#ffe9a8',13,.8);tone('square',900,.06,.05,1800);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.3,r:56});
 for(const e of G.E){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<56+e.r){const a=Math.atan2(dy,dx);damage(e,ST.atk*1.5*m,{kx:Math.cos(a)*420,ky:Math.sin(a)*420,launch:!e.d.boss,src:'chain'})}}
 if(sb('seiki')>=4){const n=nearest(P.x,P.y,180);if(n)pillar(n.x,n.y,ST.atk*1.8*m,.15)}return true}
/* 召喚士：幻獣 */
const SUMV={s_fire:['demon','imp','#ff7a3c'],s_ice:['ghost','icebat','#9fd8ff'],s_thun:['skull','skull','#ffe066'],s_earth:['golem','golem','#c9a06a'],s_gem:['slime','slimeS','#7fe0ff'],s_dragon:['demon','maou','#c070ff']};
function summonOnce(k,mult,rep){const P=G.P,m=mult*2.1*(hasP('shoukan')?1.4:1)*(sb('genju')>=6?5:1)*(rep?.6:1),A2=ST.atk*m,alive=G.E.filter(e=>!e.dead);
 if(k==='s_fire')alive.slice(0,6).forEach((e,i)=>G.B.push({x:0,y:0,t:.3+i*.08,f:()=>{if(G&&!G.end)magicBoom(e.x,e.y,50,A2*2.2,'#ff7a3c',0)}}));
 if(k==='s_ice')G.B.push({x:0,y:0,t:.4,f:()=>{if(!G||G.end)return;for(const e of G.E){if(e.dead)continue;if(!e.d.boss)e.sl=Math.max(e.sl||0,3);damage(e,A2*1.2,{kx:0,ky:0,src:'tech'});part(e.x,e.y-e.r,6,'#bfefff',100,1)}G.flash=.2;G.flashC='#bfefff'}});
 if(k==='s_thun')alive.slice(0,10).forEach((e,i)=>G.B.push({x:e.x,y:e.y,t:.3+i*.06,f:()=>{if(G&&!G.end&&!e.dead)strike(e.x,e.y,A2*1.8,36)}}));
 if(k==='s_earth')G.B.push({x:0,y:0,t:.45,f:()=>{if(!G||G.end)return;G.shake=14;for(const e of G.E){if(e.dead||e.fly)continue;const a=R(0,TAU);damage(e,A2*2,{kx:Math.cos(a)*300,ky:Math.sin(a)*300,launch:!e.d.boss,src:'tech'})}noise(.4,.25,500)}});
 if(k==='s_gem'&&!rep){P.bar=Math.max(P.bar||0,4);P.barT=G.t+10;heal(P.max*.15);for(const o of G.AL)o.hp=Math.min(o.max,o.hp+o.max*.3)}
 if(k==='s_dragon'){let cx=P.x,cy=P.y-60;if(alive.length){cx=alive.reduce((s,e)=>s+e.x,0)/alive.length;cy=alive.reduce((s,e)=>s+e.y,0)/alive.length}G.B.push({x:cx,y:cy,t:.7,f:()=>{if(!G||G.end)return;magicBoom(cx,cy,150,A2*5,'#c070ff',0);G.flash=.4;G.flashC='#e0b0ff';G.shake=16}})}}
function summonCast(k,lv,mult){const P=G.P,v=SUMV[k];G.FX.push({k:'summon',s:v[0],p:v[1],c:v[2],n:TECH[k].n,t:0,d:1.3});tone('sine',220,.6,.07,880);part(P.x,P.y-16,20,v[2],180,1);summonOnce(k,mult,0);if(sb('genju')>=4&&k!=='s_gem')G.B.push({x:0,y:0,t:.9,f:()=>{if(G&&!G.end)summonOnce(k,mult,1)}});return 1}
function drawSummon(f,p){const a=p<.2?p/.2:p>.75?(1-p)/.25:1,x=LW/2,y=A.y0+30+Math.sin(p*3)*4;g.save();g.globalAlpha=.75*a;const gr=g.createRadialGradient(x,y,4,x,y,90);gr.addColorStop(0,f.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.fillStyle=gr;g.beginPath();g.arc(x,y,90,0,TAU);g.fill();g.globalCompositeOperation='source-over';put(f.s,f.p,x,y+40,9,false,0,.2,1);g.globalAlpha=a;g.font='800 15px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#15131a';g.strokeText(f.n,x,y+62);g.fillStyle='#fff';g.fillText(f.n,x,y+62);g.restore()}
/* 竜騎士：ジャンプ */
function dragoonJump(mult,high){const P=G.P;if(P.jump)return;const n=nearest(P.x,P.y,high?320:240),tx=n?n.x:P.x+Math.cos(P.face)*90,ty=n?n.y:P.y+Math.sin(P.face)*90,d=high?1.1:.75;P.jump={t:0,d,sx:P.x,sy:P.y,tx:Math.min(A.x1-12,Math.max(A.x0+12,tx)),ty:Math.min(A.y1-8,Math.max(A.y0+12,ty)),m:mult*(high?2:1),high};P.inv=d+.15;tone('triangle',300,.3,.06,900);part(P.x,P.y,12,'#a5d8ff',150,1)}
function updJump(dt){const P=G.P,J=P.jump;if(!J)return;J.t+=dt;const q=Math.min(1,J.t/J.d);P.x=J.sx+(J.tx-J.sx)*q;P.y=J.sy+(J.ty-J.sy)*q;P.jz=Math.sin(q*Math.PI)*(J.high?170:120);
 if(q>=1){P.jump=null;P.jz=0;const r=(J.high?80:60)*(sb('ryuki')>=2?1.4:1)*(1+ST.area/100),m=J.m*(hasP('tobi')?1.5:1)*(sb('ryuki')>=6?5:1);shock(P.x,P.y,r,ST.atk*2.4*m,520,true);G.shake=Math.max(G.shake,J.high?14:9);G.stop=Math.max(G.stop,.08);noise(.3,.25,600);part(P.x,P.y,24,'#a5d8ff',240,1);G.FX.push({k:'impact',x:P.x,y:P.y,t:0,d:.25,big:true});if(sb('ryuki')>=4){P.atkB=.5;P.atkT=G.t+3}}}
const drawHero0=drawHero;drawHero=function(P){if(!P.jz)return drawHero0(P);const[x,y,k]=pj(P.x,P.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y,(11-P.jz/30)*k,(4-P.jz/80)*k,0,0,TAU);g.fill();g.save();g.translate(0,-P.jz*k);const iv=P.inv;P.inv=0;drawHero0(P);P.inv=iv;g.restore()};
function techJob4(k,lv,mult){const P=G.P,fa=P.face,cx=Math.cos(fa),cy=Math.sin(fa),A2=ST.atk*mult,pm=sb('seiki')>=6?5:1;
 if(SUMV[k])return summonCast(k,lv,mult);
 switch(k){
 case'holycross':[[0,0],[1,0],[2,0],[1,-1],[1,1]].forEach(([a,b],i)=>{const d=40+a*36;pillar(P.x+cx*d-cy*b*36,P.y+cy*d+cx*b*36,A2*1.8*pm,.15+i*.06)});return 1
 case'aegis':buff('aegisT',6+lv,'女神の盾：すべて防ぐ','#ffe9a8');return 1
 case'holyblade':G.SH.push({k:'pierce',wave:1,x:P.x,y:P.y,vx:cx*520,vy:cy*520,dmg:A2*3,bn:0,maxbn:0,life:.9,hit:new Set()});G.FX.push({k:'pillar',x:P.x,y:P.y,t:0,d:.3});tone('sine',880,.3,.06,1760);return 1
 case'grandcross':shock(P.x,P.y,110,A2*2.2*pm,500,true);[0,1,2,3].forEach(i=>{const a=i/4*TAU+Math.PI/4;pillar(P.x+Math.cos(a)*80,P.y+Math.sin(a)*80,A2*1.5*pm,.25)});heal(P.max*.1);G.flash=.2;G.flashC='#fff6c8';return 1
 case'inori':heal(P.max*(.25+.05*lv));P.regT=G.t+6;txt(P.x,P.y-70,'祈り','#7dffa0',13,1);G.FX.push({k:'pillar',x:P.x,y:P.y,t:0,d:.6});return 1
 case'tatebash':{const x=P.x+cx*30,y=P.y+cy*30;shock(x,y,44,A2*1.6,380,false,2);G.FX.push({k:'impact',x,y,t:0,d:.2,big:true});noise(.15,.15,1200);return 1}
 case'jump':dragoonJump(mult,false);return 1
 case'highjump':dragoonJump(mult,true);return 1
 case'rasen':for(let i=0;i<6;i++)G.B.push({x:0,y:0,t:i*.06,f:()=>{if(!G||G.end)return;meleeHit(P.x,P.y,P.face,82,.6,A2*.75,i===5?520:60,i===5);G.FX.push({k:'streak',x:P.x,y:P.y-14,a:P.face,t:0,d:.12,lv:1});SE.hit()}});return 1
 case'yarinage':G.SH.push({k:'pierce',big:1,x:P.x,y:P.y,vx:cx*680,vy:cy*680,dmg:A2*2.4,bn:0,maxbn:1,life:1.2,hit:new Set()});noise(.12,.1,2500);return 1
 case'ryunoiki':for(let i=0;i<7;i++)G.B.push({x:0,y:0,t:i*.08,f:()=>{if(!G||G.end)return;const d=34+i*14;magicBoom(P.x+Math.cos(P.face)*d,P.y+Math.sin(P.face)*d,24+i*3,A2*.7,'#6fb4ff',1)}});return 1
 case'ryukon':P.atkB=.5;buff('atkT',6+lv,'竜の魂：攻撃+50%','#1c7ed6');P.critT=G.t+3;return 1}
 return 0}
function advCharge2(c,m,full){const P=G.P;
 if(S.job==='paladin'){const r=(60+34*c)*(1+ST.area/100);G.FX.push({k:'spin',x:P.x,y:P.y-12,r,t:0,d:.38,lv:full?3:2});for(const e of G.E){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>r+e.r)continue;const a=Math.atan2(dy,dx);damage(e,ST.atk*2.1*m,{kx:Math.cos(a)*540,ky:Math.sin(a)*540,launch:true,src:'chg'})}if(full)for(let i=0;i<6;i++){const a=i/6*TAU;pillar(P.x+Math.cos(a)*r*.8,P.y+Math.sin(a)*r*.8,ST.atk*1.2,.2)}tone('sawtooth',260,.3,.07,900);return 1}
 if(S.job==='dragoon'){dragoonJump(m*.9,full);return 1}
 return 0}
function updAdv2(dt){const P=G.P;updJump(dt);if(S.job==='summon'&&!G.end){P.sgT=(P.sgT||0)+dt;if(P.sgT>=3){P.sgT=0;if(!(P.bar>0&&G.t<(P.barT||0))){P.bar=1;P.barT=G.t+3.5}}}if(G.t<(P.regT||0)&&!G.end){P.rg2=(P.rg2||0)+P.max*.03*dt;if(P.rg2>=1){const a=Math.floor(P.rg2);P.rg2-=a;P.hp=Math.min(P.max,P.hp+a)}}}
