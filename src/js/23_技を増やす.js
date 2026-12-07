/* ---------- 技を増やす（各ジョブ6つ）と、付ける技2つ ---------- */
Object.assign(TECH,{
 kabuto:{n:'兜割り',s:'兜割',cd:5},shinku:{n:'真空斬',s:'真空',cd:4},kiaitame:{n:'気合ため',s:'気合',cd:12},hayate:{n:'疾風連斬',s:'疾風',cd:7},
 thunder:{n:'メテオ',s:'メテオ',cd:5},ignis:{n:'火炎放射',s:'火炎',cd:6},gravity:{n:'グラビティ',s:'重力',cd:8},barrier:{n:'マジックバリア',s:'障壁',cd:14},
 kakusan:{n:'拡散矢',s:'拡散',cd:4},bakuya:{n:'爆裂矢',s:'爆矢',cd:5},takame:{n:'鷹の目',s:'鷹目',cd:14},backstep:{n:'飛びのき撃ち',s:'飛退',cd:6},
 shoryu:{n:'昇竜拳',s:'昇竜',cd:5},senpuk:{n:'旋風脚',s:'旋脚',cd:5},moko:{n:'猛虎の構え',s:'猛虎',cd:12},tenshin:{n:'転身',s:'転身',cd:6},
 kyoka:{n:'強化の笛',s:'強化',cd:12},muchiarashi:{n:'鞭嵐',s:'鞭嵐',cd:5},iyauta:{n:'いやしの歌',s:'歌',cd:12},hoko:{n:'魔獣の咆哮',s:'咆哮',cd:8},
 kemuri:{n:'煙玉',s:'煙玉',cd:8},kosoku:{n:'高速斬り',s:'高速',cd:5},dokuha:{n:'毒の刃',s:'毒刃',cd:12},tozokuri:{n:'盗みの極意',s:'極盗',cd:14},
 seiheki:{n:'聖なる壁',s:'聖壁',cd:8},shukufuku:{n:'祝福',s:'祝福',cd:14},sabaki:{n:'裁きの光',s:'裁き',cd:7},jouka:{n:'浄化',s:'浄化',cd:9},
 mice:{n:'魔法剣・氷',s:'氷剣',cd:9},makenha:{n:'魔剣波',s:'魔波',cd:5},rune:{n:'ルーンの輪',s:'ルーン',cd:12},retsu:{n:'魔法剣・烈',s:'烈剣',cd:7},
 kawari:{n:'変わり身',s:'変身',cd:10},enbu:{n:'影縫い乱舞',s:'乱舞',cd:7},kunai:{n:'苦無の雨',s:'苦無',cd:6},shinobi:{n:'忍び足',s:'忍足',cd:14}});
const MORE={kenshi:['kabuto','shinku','kiaitame','hayate'],mahou:['thunder','ignis','gravity','barrier'],kari:['kakusan','bakuya','takame','backstep'],bu:['shoryu','senpuk','moko','tenshin'],mamono:['kyoka','muchiarashi','iyauta','hoko'],tozoku:['kemuri','kosoku','dokuha','tozokuri'],soryo:['seiheki','shukufuku','sabaki','jouka'],mken:['mice','makenha','rune','retsu'],ninja:['kawari','enbu','kunai','shinobi']};
for(const j in MORE)JOBS[j].techs=JOBS[j].techs.concat(MORE[j]);
// 付けている技2つ（ジョブごと）
function tkEq(){const J=job(),q=(S.teq[S.job]=S.teq[S.job]||J.techs.slice(0,2));for(let i=0;i<2;i++)if(!q[i]||!J.techs.includes(q[i]))q[i]=J.techs.find(k=>!q.includes(k));return q}
function autoEquip(k){const q=tkEq();for(let i=0;i<2;i++){if(!S.tech[q[i]]){q[i]=k;return}}}
/* 技の極み：使った回数が120回で奥義。3回に1回、奥義として威力2.5倍で出る */
const KIWAMI=120,kiwa=k=>S.tech[k]&&S.tech[k].n>=KIWAMI;
function kiwamiCheck(k){const t=S.tech[k];if(t.n===KIWAMI){SE.pikon();G.stop=Math.max(G.stop,.4);G.flash=.3;G.flashC='#ffd34e';G.banner={a:'技の極み！',b:'奥義・'+TECH[k].n+' が使えるようになった',t:0,d:2.6,c:'#f5b800',bulb:1}}}
function kiwamiMult(k){if(!kiwa(k))return 1;const t=S.tech[k];t.ok=(t.ok||0)+1;if(t.ok%3)return 1;const P=G.P;txt(P.x,P.y-80,'奥義・'+TECH[k].n,'#ffd34e',16,1.2);G.flash=.18;G.flashC='#ffd34e';G.stop=Math.max(G.stop,.12);part(P.x,P.y-16,24,'#ffd34e',220,1);return 2.5}
/* 小さな部品 */
function shock(x,y,r,dmg,kn,launch,sl){G.FX.push({k:'ring',x,y,t:0,d:.32,r});let n=0;for(const e of G.E){if(e.dead)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d>r+e.r)continue;const a=Math.atan2(dy,dx);if(sl&&!e.d.boss)e.sl=Math.max(e.sl||0,sl);damage(e,dmg,{kx:Math.cos(a)*kn,ky:Math.sin(a)*kn,launch:launch&&!e.d.boss,src:'tech'});n++}return n}
function nearN(n,maxd,x,y){const P=G.P;x=x===undefined?P.x:x;y=y===undefined?P.y:y;return G.E.filter(e=>!e.dead&&Math.hypot(e.x-x,e.y-y)<maxd).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,n)}
function buff(key,dur,label,col){const P=G.P;P[key]=G.t+dur;txt(P.x,P.y-64,label,col||'#ffd34e',13,1.1);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.4,r:46});tone('sine',660,.2,.06,1320)}
function hopTo(e){const P=G.P,a=Math.atan2(e.y-P.y,e.x-P.x);G.FX.push({k:'streak',x:P.x,y:P.y-14,a,t:0,d:.2,lv:2});P.x=Math.min(A.x1-10,Math.max(A.x0+10,e.x-Math.cos(a)*(e.r+10)));P.y=Math.min(A.y1-6,Math.max(A.y0+10,e.y-Math.sin(a)*(e.r+10)));P.face=a}
function fan(n,spread,sp,dmg,o){const P=G.P;for(let i=0;i<n;i++){const a=P.face+(n>1?(i-(n-1)/2)*spread:0);G.SH.push(Object.assign({k:'arrow',x:P.x,y:P.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg,launch:false,bn:0,maxbn:0,life:1.2,hit:new Set()},o||{}))}}
function techJob3(k,lv,mult,n){const P=G.P,fa=P.face,cx=Math.cos(fa),cy=Math.sin(fa),A2=ST.atk*mult,front=(d)=>[P.x+cx*d,P.y+cy*d];
 switch(k){
 case'kabuto':{const[x,y]=front(36);shock(x,y,54,A2*3.2,520,true,1);G.shake=Math.max(G.shake,9);noise(.25,.2,900);part(x,y,20,'#fff3b0',220,1);return 1}
 case'shinku':for(let i=-1;i<=1;i++){const a=fa+i*.28;G.SH.push({k:'pierce',wave:1,x:P.x,y:P.y,vx:Math.cos(a)*460,vy:Math.sin(a)*460,dmg:A2*1.4,bn:0,maxbn:0,life:.9,hit:new Set()})}noise(.12,.1,3000);return 1
 case'kiaitame':P.atkB=.5;buff('atkT',6+lv,'攻撃+50%','#ff9a3c');return 1
 case'hayate':nearN(3,220).forEach((e,i)=>G.B.push({x:0,y:0,t:i*.12,f:()=>{if(!G||G.end||e.dead)return;hopTo(e);P.inv=.3;damage(e,A2*1.8,{kx:Math.cos(P.face)*460,ky:Math.sin(P.face)*460,launch:!e.d.boss,src:'tech'});G.FX.push({k:'slash',x:P.x,y:P.y-16,a:P.face,r:50,arc:2,t:0,d:.14,just:true,step:2,wt:'sword'});SE.hit()}}));return 1
 case'thunder':{const P=G.P,tg=nearN(4+lv,300).map(e=>[e.x,e.y]);for(let i=0;i<3;i++)tg.push([P.x+R(-150,150),P.y+R(-120,90)]);tg.forEach(([x,y],i)=>meteoFall(x,y,A2*1.6,46,i*.11));tone('sawtooth',160,.5,.06,50);return 1}
 case'ignis':for(let i=0;i<8;i++)G.B.push({x:0,y:0,t:i*.09,f:()=>{if(!G||G.end)return;const d=30+i*12;magicBoom(P.x+Math.cos(P.face)*d,P.y+Math.sin(P.face)*d,22+i*2,A2*.6,'#ff7a3c',1)}});return 1
 case'gravity':{const[x,y]=front(70);G.FX.push({k:'ring',x,y,t:0,d:.6,r:130});for(const e of G.E){if(e.dead||e.d.boss)continue;const d=Math.hypot(e.x-x,e.y-y);if(d<130){e.vx+=(x-e.x)*4;e.vy+=(y-e.y)*4}}G.B.push({x,y,t:.45,f:()=>{if(G&&!G.end)magicBoom(x,y,60,A2*2.4,'#9a6aff',0)}});tone('sine',120,.5,.08,60);return 1}
 case'barrier':P.bar=3;buff('barT',8,'バリア×3','#c08aff');return 1
 case'kakusan':fan(9,.16,600,A2*.9,{pc:1});noise(.1,.08,3500);return 1
 case'bakuya':G.SH.push({k:'orb',x:P.x,y:P.y,vx:cx*560,vy:cy*560,dmg:A2*1.4,boom:64,life:1,hit:new Set(),just:true,big:1});tone('triangle',300,.2,.07,120);return 1
 case'takame':P.hawkT=G.t+6+lv;txt(P.x,P.y-64,'鷹の目：矢が追いかけ、2本ずつ飛ぶ','#7fe0ff',12,1.1);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.4,r:46});tone('sine',1320,.2,.05,1980);return 1
 case'backstep':P.dx=-cx;P.dy=-cy;P.dash=.16;P.inv=.3;fan(5,.18,620,A2*1.1,{maxbn:1});return 1
 case'shoryu':{const[x,y]=front(26);G.FX.push({k:'punch',x:P.x,y:P.y,a:fa,r:40,t:0,d:.28,big:1,side:1,just:true});shock(x,y,40,A2*3,600,true);P.vz=1;G.shake=Math.max(G.shake,7);tone('sawtooth',200,.25,.08,900);return 1}
 case'senpuk':G.FX.push({k:'spin',x:P.x,y:P.y-8,r:62,t:0,d:.35,lv:2});shock(P.x,P.y,62,A2*1.8,480,true);noise(.15,.12,2000);return 1
 case'moko':P.atkB=.3;P.mokoT=G.t+6+lv;buff('atkT',6+lv,'猛虎：攻撃+30%・JUSTが広がる','#e8590c');return 1
 case'tenshin':{const e=nearN(1,240)[0];if(e){const a=Math.atan2(e.y-P.y,e.x-P.x);P.x=Math.min(A.x1-10,Math.max(A.x0+10,e.x+Math.cos(a)*(e.r+14)));P.y=Math.min(A.y1-6,Math.max(A.y0+10,e.y+Math.sin(a)*(e.r+14)));P.face=a+Math.PI}P.inv=.6;P.ctr=G.t+1.6;txt(P.x,P.y-60,'反撃のチャンス','#ff9a3c',11,.9);part(P.x,P.y-14,14,'#e8590c',150,1);return 1}
 case'kyoka':buff('alT',8+lv,'仲間の攻撃2倍','#ff9ac0');return 1
 case'muchiarashi':G.FX.push({k:'spin',x:P.x,y:P.y-10,r:86,t:0,d:.4,lv:2});shock(P.x,P.y,86,A2*1.6,360,false);noise(.2,.1,5000);return 1
 case'iyauta':heal(P.max*.2);for(const o of G.AL){if(o.down){o.down=0;o.dt=0}o.hp=o.max;part(o.x,o.y-10,10,'#7dffa0',100,1)}[67,71,74,79].forEach((m,i)=>tone('sine',mid(m),.3,.05,0,i*.1));return 1
 case'hoko':shock(P.x,P.y,150,A2*.4,200,false,2.2);G.shake=Math.max(G.shake,8);tone('sawtooth',90,.5,.1,50);txt(P.x,P.y-64,'ガアアッ！','#ff9ac0',14,1);return 1
 case'kemuri':P.inv=Math.max(P.inv,1.6);for(const e of G.E)if(!e.dead&&!e.d.boss&&Math.hypot(e.x-P.x,e.y-P.y)<120)e.sl=Math.max(e.sl||0,2.5);for(let i=0;i<30;i++)G.PT.push({x:P.x+R(-40,40),y:P.y+R(-30,30),vx:R(-20,20),vy:R(-20,20),t:0,d:1.2,c:'#c8c8d0',s:5,h:R(0,24)});noise(.3,.08,800);return 1
 case'kosoku':for(let i=0;i<5;i++)G.B.push({x:0,y:0,t:i*.06,f:()=>{if(!G||G.end)return;meleeHit(P.x,P.y,P.face,52,1.8,A2*.7,i===4?420:60,i===4);G.FX.push({k:'slash',x:P.x,y:P.y-16,a:P.face+R(-.3,.3),r:50,arc:1.8,t:0,d:.1,just:i===4,step:i===4?2:0,wt:'dagger'});SE.hit()}});return 1
 case'dokuha':buff('poisT',8+lv,'刃に毒をぬった','#9be15d');return 1
 case'tozokuri':buff('stealT',8+lv,'盗みの極意','#7fe0ff');return 1
 case'seiheki':holyWall(A2*(sb('seija')>=6?5:1),lv);return 1
 case'shukufuku':buff('defT',8+lv,'受けるダメージ半分','#fff6c8');return 1
 case'sabaki':{const e=G.E.filter(e=>!e.dead).sort((a,b)=>(b.d.boss?3:b.d.elite?2:1)-(a.d.boss?3:a.d.elite?2:1)||b.hp-a.hp)[0];pillar(e?e.x:front(70)[0],e?e.y:front(70)[1],A2*5*(sb('seija')>=6?5:1),.35);return 1}
 case'jouka':{let n=0;for(const e of G.E){if(e.dead||Math.hypot(e.x-P.x,e.y-P.y)>160)continue;if(e.sh>0){e.sh=0;n++;part(e.x,e.y-e.r,10,'#9ccfff',150,1)}damage(e,A2*.8,{kx:0,ky:0,src:'tech'})}G.EB=[];G.HZ=[];G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.5,r:160});G.FX.push({k:'pillar',x:P.x,y:P.y,t:0,d:.5});txt(P.x,P.y-64,n?'盾を消し去った':'浄化','#fff6c8',13,1);return 1}
 case'mice':P.ench={k:'ice',t:G.t+(8+lv*1.5)*(hasP('majin')?1.5:1)+(sb('madoken')>=2?4:0)};txt(P.x,P.y-64,'氷をまとった','#bfefff',13,1);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.35,r:50});tone('sine',1200,.3,.05,2400);return 1
 case'makenha':G.SH.push({k:'pierce',wave:1,x:P.x,y:P.y,vx:cx*420,vy:cy*420,dmg:A2*2,bn:0,maxbn:0,life:.8,hit:new Set()});G.B.push({x:0,y:0,t:.8,f:()=>{if(G&&!G.end)magicBoom(P.x+cx*330,P.y+cy*330,60,A2*1.8,'#c9b8ff',0)}});return 1
 case'rune':buff('runeT',8+lv,'ルーンの輪','#c9b8ff');return 1
 case'retsu':for(let i=0;i<3;i++)G.B.push({x:0,y:0,t:i*.18,f:()=>{if(!G||G.end)return;G.FX.push({k:'spin',x:P.x,y:P.y-12,r:68,t:0,d:.25,lv:2});for(const e of G.E){if(e.dead)continue;const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<68+e.r){const a=Math.atan2(e.y-P.y,e.x-P.x);damage(e,A2*1.1,{kx:Math.cos(a)*(i===2?520:120),ky:Math.sin(a)*(i===2?520:120),launch:i===2&&!e.d.boss,src:'tech'});meleeOnHit(e,0,false)}}tone('sawtooth',300+i*80,.15,.05,900)}});return 1
 case'kawari':P.bar=Math.max(P.bar||0,1);P.barT=G.t+6;P.cloneT=Math.max(P.cloneT||0,G.t+4);txt(P.x,P.y-64,'変わり身','#c0c4d0',13,1);return 1
 case'enbu':nearN(5,240).forEach((e,i)=>G.B.push({x:0,y:0,t:i*.1,f:()=>{if(!G||G.end||e.dead)return;hopTo(e);P.inv=.3;damage(e,A2*1.3,{kx:Math.cos(P.face)*300,ky:Math.sin(P.face)*300,launch:i===4&&!e.d.boss,src:'tech'});if(!e.d.boss)e.sl=Math.max(e.sl||0,1.5);G.FX.push({k:'slash',x:P.x,y:P.y-16,a:P.face,r:46,arc:2,t:0,d:.12,just:false,step:0,wt:'dagger'});SE.hit()}}));return 1
 case'kunai':for(let i=0;i<12;i++)G.B.push({x:0,y:0,t:i*.05,f:()=>{if(!G||G.end)return;const a=R(0,TAU),d=R(20,110),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;G.FX.push({k:'crack',x,y,t:0,d:.18,just:false});for(const e of G.E)if(!e.dead&&Math.hypot(e.x-x,e.y-y)<e.r+18)damage(e,A2*.7,{kx:0,ky:0,src:'tech'})}});noise(.4,.06,6000);return 1
 case'shinobi':P.spdB=.5;buff('spdT',6+lv,'忍び足：速さ+50%','#8d99ae');P.critT=G.t+6+lv;return 1}
 return 0}
/* 技まわりの共通の効果（バフ） */
function techBuffDmg(){const P=G.P;return G.t<(P.atkT||0)?(P.atkB||0):0}
function techHitExtra(e,dmg){const P=G.P;if(G.t<(P.poisT||0)&&!e.dead)e.ps={t:3,k:.5,d:Math.max(dmg,ST.atk)*.25};if(G.t<(P.stealT||0)&&Math.random()<.12)stealFrom(e);if(P.ench&&P.ench.k==='ice'&&G.t<P.ench.t&&!e.d.boss){e.sl=Math.max(e.sl||0,2.5);part(e.x,e.y-e.r,4,'#bfefff',80,1)}}
function runeSwing(){const P=G.P;if(G.t<(P.runeT||0)){const x=P.x+Math.cos(P.face)*40,y=P.y+Math.sin(P.face)*40;magicBoom(x,y,26,ST.atk*.5,'#c9b8ff',1)}}
/* 拠点：技の一覧と、付ける技の入れ替え */
let tSlot=0;
function campTech(){const J=job(),q=tkEq();$('#tech').innerHTML=`<div class="tslots">${q.map((k,i)=>`<button class="tsv" data-tslot="${i}"><small>技${i+1}（${i?'I':'U'}）</small><b>${S.tech[k]?TECH[k].n:'—'}</b></button>`).join('')}</div><p class="note" style="margin:4px 0 8px">技をタップすると、技1・技2のどちらに入れるか選べる。</p>`+
 (J.techs.length>12?J.techs.filter(k=>S.tech[k]).concat(J.techs.some(k=>!S.tech[k])?['__']:[]):J.techs).map(k=>{if(k==='__')return`<p class="tl dim">？？？ まだひらめいていない技が あと${J.techs.filter(k=>!S.tech[k]).length}</p>`;const t=S.tech[k];if(!t)return`<p class="tl dim">？？？（${J.n}の技。JUST やジャスト回避でひらめく）</p>`;const on=q.indexOf(k),kw=t.n>=KIWAMI;return`<div class="tlr"><button class="tl${on>=0?' on':''}" data-teq="${k}"><b>${TECH[k].n}</b><span class="td">${TECH[k].d||''}</span><span>Lv${tlv(k)}　使った回数 ${t.n}　${kw?'<em>極み：奥義（3回に1回 威力2.5倍）</em>':'極みまで あと'+(KIWAMI-t.n)+'回'}</span>${on>=0?`<i>技${on+1}</i>`:''}</button><button class="pvb" data-tprev="${k}">見る</button></div>`+(tPick===k?pickBox(k,q):'')}).join('')+(CHG[S.job]?`<button class="pvc" data-tprev="__chg">ため攻撃「${CHG[S.job]}」を見る</button>`:'')}
function techClick(b){const d=b.dataset;if(d.tprev){au();startPreview(d.tprev);return 2}if(d.tslot!==undefined){tSlot=+d.tslot;return 1}if(d.teq){const q=tkEq(),k=d.teq,o=q.indexOf(k);if(o>=0&&o!==tSlot){q[o]=q[tSlot]}q[tSlot]=k;save();SE.pick();return 1}return 0}
