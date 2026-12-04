/* ---------- 冒険 ---------- */
const ET={
 slime:{s:'slime',p:'slime',hp:26,sp:42,dmg:6,r:11,sc:3,ai:'chase',sq:1},bat:{s:'bat',p:'bat',hp:20,sp:66,dmg:6,r:10,sc:2.6,ai:'fly'},wolf:{s:'wolf',p:'wolf',hp:44,sp:58,dmg:10,r:12,sc:3,ai:'charge',side:1},
 eSlime:{s:'slime',p:'slimeR',hp:170,sp:26,dmg:18,r:18,sc:4.5,elite:1,kb:.55,ai:'slam',sq:1},kingS:{s:'slime',p:'king',hp:900,sp:30,dmg:20,r:28,sc:7,boss:1,kb:.12,sq:1,n:'キングスライム'},
 mush:{s:'mush',p:'mush',hp:34,sp:40,dmg:7,r:11,sc:3,ai:'chase'},trent:{s:'trent',p:'trent',hp:200,sp:20,dmg:20,r:18,sc:4.5,elite:1,kb:.55,ai:'slam'},lord:{s:'trent',p:'lord',hp:1000,sp:24,dmg:22,r:28,sc:7,boss:1,kb:.12,n:'森の主'},
 skull:{s:'skull',p:'skull',hp:36,sp:44,dmg:8,r:11,sc:3,ai:'chase'},ghost:{s:'ghost',p:'ghost',hp:28,sp:58,dmg:7,r:11,sc:3,ai:'fly',shoot:1,bc:'#a070ff'},golemS:{s:'golem',p:'golemS',hp:180,sp:24,dmg:20,r:18,sc:4.5,elite:1,kb:.55,ai:'slam'},golem:{s:'golem',p:'golem',hp:1100,sp:24,dmg:24,r:28,sc:7,boss:1,kb:.12,n:'岩窟の巨人'},
 cactus:{s:'cactus',p:'cactus',hp:40,sp:34,dmg:9,r:11,sc:3,ai:'chase',shoot:1,bc:'#9be15d'},scorpion:{s:'scorpion',p:'scorpion',hp:46,sp:56,dmg:10,r:12,sc:3,ai:'charge',side:1},giant:{s:'golem',p:'giant',hp:200,sp:22,dmg:22,r:18,sc:4.5,elite:1,kb:.55,ai:'slam'},scorpionB:{s:'scorpion',p:'scorpionB',hp:1100,sp:34,dmg:24,r:28,sc:7,boss:1,kb:.12,side:1,n:'砂の大蠍'},
 snowman:{s:'snowman',p:'snowman',hp:44,sp:36,dmg:9,r:12,sc:3,ai:'chase'},icebat:{s:'bat',p:'icebat',hp:26,sp:70,dmg:8,r:10,sc:2.6,ai:'fly',shoot:1,bc:'#7fe0ff'},yeti:{s:'golem',p:'yeti',hp:220,sp:24,dmg:22,r:18,sc:4.5,elite:1,kb:.55,ai:'slam'},fenrir:{s:'wolf',p:'fenrir',hp:1150,sp:40,dmg:26,r:28,sc:7,boss:1,kb:.12,side:1,n:'氷狼フェンリル'},
 imp:{s:'demon',p:'imp',hp:40,sp:52,dmg:10,r:11,sc:3,ai:'chase',shoot:1,bc:'#ff6a3c'},darkskull:{s:'skull',p:'darkskull',hp:46,sp:46,dmg:11,r:11,sc:3,ai:'chase'},maknight:{s:'skull',p:'maknight',hp:240,sp:26,dmg:24,r:18,sc:4.5,elite:1,kb:.55,ai:'slam'},gin:{s:'slime',p:'slimeS',hp:8,sp:130,dmg:0,r:10,sc:2.8,ai:'flee',metal:1,sq:1,kb:.6},boss:{s:'demon',p:'demon',hp:1200,sp:28,dmg:26,r:28,sc:7,boss:1,kb:.12,n:'魔将ガルドン'},
 maou:{s:'demon',p:'maou',hp:2400,sp:32,dmg:30,r:32,sc:8.5,boss:1,kb:.08,n:'深淵の魔王',maou:1}};
const STE={grass:{m:['slime','slime','bat'],f:'wolf',e:'eSlime',b:'kingS'},forest:{m:['mush','mush','bat'],f:'wolf',e:'trent',b:'lord'},cave:{m:['skull','skull','ghost'],f:'',e:'golemS',b:'golem'},desert:{m:['cactus'],f:'scorpion',e:'giant',b:'scorpionB'},snow:{m:['snowman','snowman','icebat'],f:'wolf',e:'yeti',b:'fenrir'},hell:{m:['imp','darkskull'],f:'',e:'maknight',b:'boss'}};
const stE=()=>STE[THK_]||STE.grass;
let G=null;
function start(L,ab){bgm(null);calc();$('#camp').hidden=true;$('#jobsel').hidden=true;$('#res').hidden=true;$('#ending').hidden=true;setTheme(dbgSt||(ab?abyssTheme(ab):thOf2(L)));$('#pad').hidden=false;stick=null;stickUI();fit();
 G={L,t:0,kills:0,need:40+L*5,boss:null,end:0,P:{x:LW/2,y:(A.y0+A.y1)/2,hp:ST.hp,max:ST.hp,face:-Math.PI/2,sw:-9,step:0,just:0,dash:0,dx:0,dy:0,thrust:0,hitT:new Set(),inv:0,dcd:0,cd:[0,0],kx:0,ky:0},
  E:[],D:[],SH:[],AL:[],FX:[],cardShow:null,cardBoost:1,scoutBoost:1,PT:[],TX:[],B:[],tele:[],combo:0,ct:0,maxc:0,jc:0,found:[],spawnT:1,eliteT:25,bossT:0,slow:0,stop:0,shake:0,flash:0,flashC:'#fff',banner:null,pity:0,CH:[],HZ:[],EB:[],crack:Math.random()<(hasP('takara')?.75:.4)?makeCrack():null,dm:Math.pow(1.15,L-1),hm:Math.pow(1.3,L-1)};
 if(ab)abyssSetup(ab);startAllies();techBtns();SE.lv();G.banner=ab?{a:'深淵 '+ab+'層',b:'3分以内に番人を倒せ',t:0,d:2.6,c:'#c070ff'}:{a:(STORY[L]||[TH.n])[0],b:STORY[L]?STORY[L][1]:TH.n,t:0,d:3,c:'#ffd34e'}}
function techBtns(){tk().forEach((k,i)=>{const b=$(TBTN[i]);b.hidden=!k||!S.tech[k];if(!k)return;b.firstChild.nodeValue=TECH[k].s})}
function spawn(type,x,y){const d=ET[type];if(x===undefined){const s=RI(0,3);x=s===0?A.x0+14:s===1?A.x1-14:R(A.x0+20,A.x1-20);y=s===2?A.y0+14:s===3?A.y1-14:R(A.y0+20,A.y1-20)}
 const hp=d.hp*G.hm;const e={type,d,x,y,vx:0,vy:0,hp,max:hp,r:d.r,at:R(1.5,3.5),st:'',hf:0,ib:0,fly:0,rot:0,trail:[],bn:0,dead:0,sp:R(.85,1.15)};G.E.push(e);applyAff(e);dailyAff(e);if(G.sp==='secret'&&type==='slime'){e.pal='slimePK';e.pk=1}if(G.sp==='gold'&&type==='gin')e.pal='slimeG';if(d.boss){G.boss=e;SE.boss();G.banner={a:d.n,b:d.maou?'すべての元凶が姿をあらわした':TH.n+'の番人があらわれた',t:0,d:2,c:'#ff6b6b'}}return e}
function txt(x,y,s,c,z,d){G.TX.push({x,y,s,c,z:z||12,t:0,d:d||.8})}
function part(x,y,n,c,sp,gl){for(let i=0;i<n;i++){const a=R(0,TAU),v=R(.3,1)*(sp||120);G.PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,t:0,d:R(.3,.7),c,s:R(1.5,3.5),gl})}}

function atkPress(){const P=G.P;if(G.end||P.dash>0||P.jump)return;const e=G.t-P.sw,W=JW();if(e<W.min)return;let just=false;
 if(e<=W.end){if(e>=W.a&&e<=W.b)just=true;P.step=(P.step+1)%3}else P.step=0;(job().atk==='melee'?swing:shoot)(P.step,just);if(bcOn('twin')){const st=P.step;G.B.push({x:0,y:0,t:.09,f:()=>{if(!G||G.end)return;const sw0=P.sw;(job().atk==='melee'?swing:shoot)(st,false);P.sw=sw0}})}}
function nearest(x,y,max,skip){let b=null,bd=max;for(const e of G.E){if(e.dead||e===skip)continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b}
function swing(step,just){const P=G.P,[ix,iy]=inputVec(),M=job().mel||{r:[48,60],arc:[1.9,2.4],dm:[1,1.6],kn:1};let ctr=0;if(P.ctr&&G.t<P.ctr){ctr=1;just=true;P.ctr=0}if(ix||iy)P.face=Math.atan2(iy,ix);else{const n=nearest(P.x,P.y,150);if(n)P.face=Math.atan2(n.y-P.y,n.x-P.x)}
 P.sw=G.t;P.just=just;SE.swing();if(just){SE.just();G.jc++;txt(P.x,P.y-56,ctr?'反撃！':'JUST!',ctr?'#ff9a3c':'#ffd34e',ctr?20:18,.7);part(P.x,P.y-16,14,'#ffd34e',160,1);justEvent();justHook()}
 if(just)P.kenkiT=G.t;const rng=(step===2?M.r[1]:M.r[0])*(1+ST.area/100)*(just?1.3:1)*(hasP('kenki')&&G.t-(P.kenkiT||-9)<2?1.4:1)*(1+wtr('reach')/100)*(1+wtr('long')/100),arc=step===2?M.arc[1]:M.arc[0],dmg=ST.atk*(step===2?M.dm[1]:M.dm[0])*(just?1.8:1)*((step===2||just)&&sb('kensei')>=6?5:1)*(ctr?(2.5+(hasP('hangeki')?1:0))*(sb('bushin')>=6?5:1):1)*(G.t<(P.yoinT||0)?1.4:1);let hit=0;
 for(const e of G.E){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>rng+e.r)continue;let a=Math.atan2(dy,dx)-P.face;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>arc/2&&d>e.r+8)continue;
  const launch=step===2||just,kn=(launch?(just?580:420):140)*(sb('kensei')>=2?1.3:1)*M.kn*(hasP('tekken')?1.4:1)*(1+wtr('knock')/100),an=Math.atan2(dy,dx),pl=wtr('pull')&&!launch&&!e.d.boss;damage(e,dmg,{kx:Math.cos(an)*(pl?-Math.min(260,d*4):kn),ky:Math.sin(an)*(pl?-Math.min(260,d*4):kn),launch,just});const pv=wtr('poison');if(pv&&!e.dead)e.ps={t:3,k:.5,d:dmg*pv/100/2};meleeOnHit(e,dmg,just);hit++}
 stepTrait(step);advSwing(step,just,rng,arc,dmg);
 const wt=job().wt;if(wt==='fist'){P.ps=(P.ps||0)+1;G.FX.push({k:'punch',x:P.x,y:P.y,a:P.face,r:rng,t:0,d:step===2?.24:.16,big:step===2,side:P.ps%2?1:-1,just});if(hit)G.B.push({x:0,y:0,t:.04,f:()=>{if(G){const hx=P.x+Math.cos(P.face)*rng*.8,hy=P.y+Math.sin(P.face)*rng*.8;G.FX.push({k:'impact',x:hx,y:hy,t:0,d:.2,big:step===2||just})}}})}else G.FX.push({k:wt==='whip'?'whip':'slash',x:P.x,y:P.y,a:P.face,r:rng,arc,t:0,d:wt==='whip'?.3:.16,just,step,wt,dir:step===1?-1:1});if(wt==='whip')G.B.push({x:0,y:0,t:.09,f:()=>{if(!G)return;const ta=P.face-(step===1?-1:1)*arc*.16,tx=P.x+Math.cos(ta)*rng*.95,ty=P.y+Math.sin(ta)*rng*.95;G.FX.push({k:'crack',x:tx,y:ty,t:0,d:.22,just});part(tx,ty-14,just?10:5,just?'#ffd34e':'#fff',just?200:120,1);noise(.035,just?.16:.1,6000)}});if(ctr){G.stop=Math.max(G.stop,.12);G.shake=Math.max(G.shake,7)}
 P.kx=Math.cos(P.face)*90;P.ky=Math.sin(P.face)*90;
 if(hit){G.stop=Math.max(G.stop,just?.09:step===2?.06:.035);G.shake=Math.max(G.shake,just?6:step===2?4:1.5)}}
function damage(e,amt,o){if(e.dead&&!e.fly)return;if(e.dead){return}
 amt*=dmgMul(e);let crit=Math.random()*100<ST.crit||G.t<(G.P.critT||0)||(o.src==='tech'&&G.lt&&trk(G.lt.k,'big')&&trk(G.lt.k,'tcrit')&&G.t-G.lt.t<1.6)||(ST.fx.shadow&&G.t<(G.P.shadowT||0));if(crit){amt*=(hasP('kyusho')?3:2)*(sb('kaitou')>=6?5:1);if(sb('kaitou')>=4&&!e.d.boss&&Math.random()<.04)drop(e,gen(Math.random()<.3?1:0,G.L))}if(e.d.metal)amt=crit?3:1;amt=shieldHit(e,amt,o);if(!amt){e.hf=.05;return}amt=Math.round(amt);e.hp-=amt;e.hf=.08;SE.hit();
 txt(e.x+R(-6,6),e.y-e.r*2-8,crit?amt+'!':''+amt,crit?'#ffd34e':o.src==='chain'||o.src==='thunder'?'#7fe0ff':'#fff',crit?15:o.src==='fly'||o.src==='wall'?13:11,.6);
 G.combo++;G.ct=2.6;if(G.combo>G.maxc)G.maxc=G.combo;
 const kb=e.d.kb===undefined?1:e.d.kb;
 if(o.launch&&!e.d.boss){e.fly=1;if(bcOn('frost'))e.sl=Math.max(e.sl||0,4);e.vx=(o.kx||0)*kb;e.vy=(o.ky||0)*kb;e.bn=0;e.st='';e.tele&&(e.tele.dead=1);if(ST.rj>=3&&o.src!=='chain')chain(e)}
 else{e.vx+=(o.kx||0)*kb;e.vy+=(o.ky||0)*kb}
 if(e.hp<=0){if(o.src==='tech')e.ktech=1;kill(e)}}
function kill(e){e.dead=1;G.kills++;if(e.pk){tone('square',1568,.06,.04,2093);part(e.x,e.y-12,8,'#ffd34e',140,1);txt(e.x,e.y-28,'ピコーン','#ffd34e',10,.6)}affKill(e);if(ST.vamp)heal(ST.vamp,1);if(e.ktech&&G.lt&&trk(G.lt.k,'dbl')&&trk(G.lt.k,'junk')){const j=1-G.lt.i;G.P.cd[j]=Math.max(0,G.P.cd[j]-1)}if(sb('seija')>=2)heal(2,1);gainXP(e);cardRoll(e);scoutRoll(e);allyXP(e);part(e.x,e.y-e.r,10,e.d.boss?'#ff6b6b':'#fff',140);roll(e);if(e===G.boss)clearStage();if(!e.fly)e.gone=1}
function chain(src){let n=0;const hit=new Set([src]);let from=src;while(n<3){let b=null,bd=150;for(const e of G.E){if(e.dead||hit.has(e))continue;const d=Math.hypot(e.x-from.x,e.y-from.y);if(d<bd){bd=d;b=e}}if(!b)break;hit.add(b);G.FX.push({k:'bolt',x1:from.x,y1:from.y-from.r,x2:b.x,y2:b.y-b.r,t:0,d:.2});damage(b,ST.atk*1.1,{src:'chain'});from=b;n++}if(n)SE.thunder()}
function blast(x,y){G.FX.push({k:'boom',x,y,t:0,d:.4,r:70});part(x,y,26,'#ff9a3c',240,1);SE.boom();G.stop=Math.max(G.stop,.05);G.shake=Math.max(G.shake,8);
 for(const e of G.E){if(e.dead)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d>70+e.r||e.fly)continue;const a=Math.atan2(dy,dx);damage(e,ST.atk*2.2,{kx:Math.cos(a)*400,ky:Math.sin(a)*400,launch:true,src:'blast'})}}
function strike(x,y,dmg,r){G.FX.push({k:'strike',x,y,t:0,d:.25});part(x,y,16,'#7fe0ff',200,1);SE.thunder();G.shake=Math.max(G.shake,3);
 for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-x,e.y-y)<r+e.r)damage(e,dmg,{src:'thunder',kx:0,ky:0})}}

function dodgePress(){const P=G.P;if(G.end)return;cmdPush('d');if(P.dcd>0||P.dash>0||P.jump)return;P.chg=0;P.chgF=0;let[ix,iy]=inputVec();if(!ix&&!iy){ix=Math.cos(P.face);iy=Math.sin(P.face)}const l=Math.hypot(ix,iy);P.dx=ix/l;P.dy=iy/l;P.dash=.18;P.inv=.32;P.dcd=.5*(hasP('karuwaza')?.65:1);P.thrust=0;SE.dodge();
 let j=false;for(const t of G.tele){if(!t.dead&&t.dmg&&t.t>t.d-(hasP('mikiri')?.55:.35)&&inTele(t,P.x,P.y))j=true}
 for(const e of G.E)if(!e.dead&&e.st==='charge'&&Math.hypot(e.x-P.x,e.y-P.y)<(hasP('mikiri')?115:80))j=true;
 if(j){S.st.jd=(S.st.jd||0)+1;jdodgeHook();G.slow=.75;SE.jdodge();txt(P.x,P.y-56,'ジャスト回避！','#7fe0ff',16,.9);G.flash=.18;G.flashC='#7fe0ff';P.inv=.7;G.jc++;justEvent()}
 if(ST.rj>=2)G.B.push({x:P.x,y:P.y,t:.15})}
function justEvent(){const left=job().techs.filter(k=>!S.tech[k]);if(!left.length)return;G.pity++;const p=bcOn('time')||G.sp==='secret'?1:(S.job==='hirame'?3:1)*(hasP('hpk')?3:1)*.12*(ST.fx.pikon?2:1)*(1+.25*trb('pk'));if(Math.random()<p||G.pity>=6){G.pity=0;learn(S.job==='hirame'?left[RI(0,left.length-1)]:left[0])}}
function learn(k){S.tech[k]={n:0};S.st.learnN=(S.st.learnN||0)+1;autoEquip(k);save();SE.pikon();G.stop=Math.max(G.stop,.45);G.flash=.3;G.flashC='#ffd34e';G.banner={a:'ピコーン！',b:TECH[k].n+' をひらめいた！',t:0,d:2.4,c:'#ffd34e',bulb:1};techBtns()}
function useTech(i){cmdPush('t'+i);const k=tk()[i],P=G.P;if(G.end||!S.tech[k]||P.cd[i]>0||P.dash>0)return;const lv0=tlv(k);S.tech[k].n++;const lv=tlv(k);if(lv>lv0){txt(P.x,P.y-74,TECH[k].n+' Lv'+lv+'！','#ffd34e',14,1.2);SE.lv()}
 kiwamiCheck(k);const big=trk(k,'big'),mult=(ST.rj>=3?4:1)*(1+.35*(lv-1))*(1+.15*trk(k,'pow'))*(big?1.8:1)*kiwamiMult(k);P.cd[i]=bcOn('abyss')?.4:TECH[k].cd*(hasP('junkan')?.8:1)*(1-.1*trk(k,'cd'))*(big?1.3:1)*(TECH[k].sm&&sb('genju')>=2?.75:1);G.lt={k,i,t:G.t};if(trk(k,'big')&&trk(k,'yoin'))P.yoinT=G.t+3;SE.swing();
 const n=nearest(P.x,P.y,170),[ix,iy]=inputVec();if(ix||iy)P.face=Math.atan2(iy,ix);else if(n)P.face=Math.atan2(n.y-P.y,n.x-P.x);
 techFire(k,lv,mult,n);if(trk(k,'dbl'))G.B.push({x:0,y:0,t:.4,f:()=>{if(!G||G.end)return;txt(P.x,P.y-64,'二連！','#ffd34e',12,.6);techFire(k,lv,mult*.6,nearest(P.x,P.y,170))}});if(trk(k,'dbl')&&trk(k,'tri'))G.B.push({x:0,y:0,t:.8,f:()=>{if(!G||G.end)return;txt(P.x,P.y-64,'三連！','#ffd34e',13,.6);techFire(k,lv,mult*.4,nearest(P.x,P.y,170))}})}
function techFire(k,lv,mult,n){const P=G.P;
 if(k==='senpu'){const r=82*(1+.2*(lv-1))*(1+ST.area/100);G.FX.push({k:'spin',x:P.x,y:P.y-12,r,t:0,d:.35,lv});part(P.x,P.y-12,20+lv*10,'#fff3b0',260,1);
  for(const e of G.E){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>r+e.r)continue;const a=Math.atan2(dy,dx);damage(e,ST.atk*2.5*mult,{kx:Math.cos(a)*500,ky:Math.sin(a)*500,launch:true,src:'tech'})}
  G.stop=Math.max(G.stop,.08);G.shake=Math.max(G.shake,6);tone('sawtooth',300,.25,.06,900)}
 else if(k!=='ryusei')techJob(k,lv,mult,nearest(P.x,P.y,300));
 else{P.dx=Math.cos(P.face);P.dy=Math.sin(P.face);P.dash=.22;P.inv=.3;P.thrust=mult;P.hitT=new Set();G.FX.push({k:'streak',x:P.x,y:P.y-14,a:P.face,t:0,d:.35,lv});tone('square',600,.2,.06,1600)}}
function inTele(t,x,y){if(t.k==='c')return Math.hypot(x-t.x,y-t.y)<t.r;const dx=x-t.x,dy=y-t.y,c=Math.cos(t.a),s=Math.sin(t.a),u=dx*c+dy*s,v=-dx*s+dy*c;return u>0&&u<t.len&&Math.abs(v)<t.w/2}
function hurt(dmg){const P=G.P;if(P.inv>0||G.end)return;if(P.bar>0&&G.t<(P.barT||0)){P.bar--;P.inv=.5;txt(P.x,P.y-50,'バリア！','#c08aff',13);tone('sine',1100,.15,.05,500);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.3,r:30});return}if(paladinBlock())return;if(hasP('shoheki')&&G.t-(P.shT===undefined?-99:P.shT)>=8){P.shT=G.t;P.inv=.5;txt(P.x,P.y-50,'障壁！','#c08aff',13);tone('sine',1200,.2,.06,600);return}dmg=Math.round(dmg*G.dm*(G.t<(P.defT||0)?.5:1)*(hasP('tekkai')?.85:1)*(1-Math.min(50,ST.def)/100)*(bcOn('abyss')?3:1));P.hp-=dmg;G.hurtN=(G.hurtN||0)+1;P.inv=.7;SE.hurt();G.shake=Math.max(G.shake,6);G.flash=.12;G.flashC='#ff3040';txt(P.x,P.y-50,'-'+dmg,'#ff6b6b',14);G.combo=0;
 if(P.hp<=0){P.hp=0;G.end={k:'over',t:0};G.banner={a:'力尽きた…',b:'拾った装備は持ち帰れる',t:0,d:9,c:'#ff6b6b'}}}
function rjPick(){const miss=SET.raijin.p.filter(k=>!S.inv.some(i=>i.k===k));const a=miss.length?miss:SET.raijin.p;return a[RI(0,a.length-1)]}
function roll(e){const L=G.L;if(e.mini)return;mapRoll(e);mapBossLoot(e);goldLoot(e);legendRoll(e);if(e.d.metal){drop(e,gen(1,L));drop(e,gen(1,L));return}if(Math.random()<1/400)return drop(e,mk('pikon'));
 if(e.d.boss){if(!S.gotU||Math.random()<.35){drop(e,mk('blast'));S.gotU=1}drop(e,mkSet(JSETOF[S.job],L));if(Math.random()<.4)drop(e,mk(rjPick()));drop(e,gen(1,L));return}
 if(e.d.elite){if(Math.random()<.35)drop(e,mkSet(JSETOF[S.job],L));else if(Math.random()<.2)drop(e,mk(rjPick()));drop(e,gen(Math.random()<.5?1:0,L));return}
 const r=Math.random()*(hasP('gouyoku')?.45:1)/(1+(ST.luck||0)/100);if(r<.015)drop(e,gen(1,L));else if(r<.05)drop(e,gen(0,L));else if(r<.08)drop(e,{heart:1,rar:0})}
function drop(e,it){G.D.push({x:e.x,y:e.y,vx:R(-50,50),vy:R(-40,40),z:0,vz:R(150,210),it,t:0});const r=it.rar;
 if(r>=1&&!it.heart)SE.drop(r);if(r>=3){G.stop=Math.max(G.stop,.18);G.flash=.25;G.flashC=RC[r]}if(r===5){G.slow=1.6;G.stop=Math.max(G.stop,.4);G.flash=.4;G.flashC='#ffd23a';SE.pikon();G.banner={a:'伝説の装備！',b:it.n+' が落ちた',t:0,d:2.6,c:'#f5b800'}}if(r===4){G.slow=1.2;G.banner={a:'！！',b:'とんでもない物が落ちた',t:0,d:1.6,c:'#ff4a4a'}}}
function clearStage(){G.end={k:'clear',t:0};SE.clear();G.banner={a:'撃破！',b:G.ab?'深淵 '+G.ab+'層 突破':TH.n+' 第'+G.L+'層 突破',t:0,d:9,c:'#ffd34e'};G.slow=1.2;for(const e of G.E)if(!e.dead){e.dead=1;e.gone=1;part(e.x,e.y-e.r,8,'#ccc',100)}G.tele=[]}

