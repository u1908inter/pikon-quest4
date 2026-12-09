/* ---------- 装備 ---------- */
const SLOTS=[['weapon','武器'],['head','頭'],['body','体'],['hand','手'],['feet','足'],['ring','指輪'],['amulet','首飾り']];
const RC=['#d6d0c2','#6fb4ff','#5be37a','#ff9a3c','#ff4a4a','#ffd23a'],RCL=['#6b665e','#2563eb','#0f8a4c','#d35f00','#d9002a','#a87a00'];
const UNI={
 blast:{n:'爆裂のガントレット',slot:'hand',rar:3,atk:4,fx:'blast',d:'吹っ飛んだ敵が壁にぶつかると大爆発'},
 pikon:{n:'ピコーンの剣',slot:'weapon',rar:4,atk:28,fx:'pikon',wt:'any',d:'どのジョブでも使える。ひらめく確率が2倍。ひらめいた技と極めた技が増えるほど攻撃が上がる'},
 shadow:{n:'盗賊王の首飾り',slot:'amulet',rar:3,crit:8,fx:'shadow',d:'ボスから盗むことでしか手に入らない。ジャスト回避のあと2秒間、すべての攻撃が会心になる'},
 pq3a:{n:'思い出のお守り',slot:'amulet',rar:3,hp:30,crit:5,luck:20,d:'ピコーン・クエスト3を遊んでくれた記念'},
 pq3w:{n:'勇者の剣・改',slot:'weapon',rar:3,atk:24,wt:'any',fx:'pq3',d:'前作のエンディングを見た記念。どのジョブでも使える。JUSTのたびに星が飛ぶ'},
 rjH:{n:'雷神の兜',slot:'head',rar:2,hp:20,set:'raijin'},rjB:{n:'雷神の鎧',slot:'body',rar:2,hp:40,set:'raijin'},rjF:{n:'雷神の靴',slot:'feet',rar:2,spd:12,set:'raijin'}};
/* セット装備：雷神（どのジョブでも）と、ジョブ専用の6部位セット */
const SET={raijin:{n:'雷神',p:['rjH','rjB','rjF'],b:[[2,'回避した場所に雷が落ちる'],[3,'吹っ飛ばした敵から雷が連鎖する／技のダメージ×4']]},
 kensei:{n:'剣聖',job:'kenshi',b:[[2,'吹っ飛ばす力+30%、壁にぶつけたダメージ+50%'],[4,'壁にぶつかった敵から衝撃波が出る'],[6,'3段目とJUSTの斬撃ダメージ×5']]},
 taiken:{n:'大賢者',job:'mahou',b:[[2,'爆発の範囲+30%'],[4,'爆発した場所に炎が残る'],[6,'魔法弾がすべて爆発し、爆発のダメージ×5']]},
 kaze:{n:'風の射手',job:'kari',b:[[2,'矢が壁で跳ね返る回数+1'],[4,'跳ね返った矢が近くの敵へ向かう'],[6,'3本同時の矢が5本になり、矢のダメージ×5']]},
 bushin:{n:'武神',job:'bu',b:[[2,'反撃の受付が2倍の長さになる'],[4,'ジャスト回避すると、まわりに衝撃波が出る'],[6,'反撃のダメージ×5']]},
 juuou:{n:'獣王',job:'mamono',b:[[2,'倒れた仲間が10秒で起き上がる'],[4,'仲間の攻撃が敵を吹っ飛ばす'],[6,'仲間の攻撃ダメージ×5']]},
 kaitou:{n:'怪盗',job:'tozoku',b:[[2,'ぬすむの成功率が2倍'],[4,'会心が出ると、まれに敵がアイテムを落とす'],[6,'会心のダメージ×5']]},
 seija:{n:'聖者',job:'soryo',b:[[2,'敵を倒すとHPが2回復'],[4,'回復するたびに、まわりの敵へ光の衝撃'],[6,'光の柱のダメージ×5、柱が2倍']]}};
const JSETOF={kenshi:'kensei',mahou:'taiken',kari:'kaze',bu:'bushin',mamono:'juuou',tozoku:'kaitou',soryo:'seija'},SETSL=['head','body','hand','feet','ring','amulet'];
const BASE={weapon:['銅の剣','鉄の剣','鋼の剣'],hand:['革の小手','鉄の小手','鋼の小手'],head:['革の帽子','鉄の兜','鋼の兜'],body:['布の服','革の鎧','鋼の鎧'],feet:['革の靴','鉄の靴','鋼の靴'],ring:['銅の指輪','銀の指輪','金の指輪'],amulet:['木の首飾り','銀の首飾り','金の首飾り']};
const SETPN={head:'兜',body:'鎧',hand:'小手',feet:'靴',ring:'指輪',amulet:'首飾り'};
const AFX=[['crit','鋭い',3,10],['area','広い',8,20],['atk','強い',2,6],['spd','速い',4,10]];
/* 値はランダム。上限に近いほど出にくい */
const RV=(lo,hi)=>lo>=hi?hi:Math.round(lo+(hi-lo)*Math.pow(Math.random(),1.7)),RVM=(lo,hi)=>RV(Math.round((lo+hi)/2),hi);
/* 深淵の深さで、落ちる装備の値の幅が広がる（上限ほど大きく伸びる） */
const DQ=()=>(typeof G!=='undefined'&&G&&G.ab)||window.SIMDQ||0;
const DSC=(lo,hi,kl,kh)=>{const d=DQ();return[Math.max(1,Math.round(lo*(1+kl*d))),Math.max(1,Math.round(hi*(1+kh*d)))]},SCF=(lo,hi)=>DSC(lo,hi,.02,.045),SCP=(lo,hi)=>DSC(lo,hi,0,.015);
/* 落ちる装備のジョブ：自分のジョブが50%、残りは他のジョブから */
function dropJob(){const L=JK.filter(j=>JSETOF[j]&&j!=='mono'&&j!=='hirame'&&JOBS[j].techs&&JOBS[j].techs.length&&j!==S.job);if(!L.length||Math.random()<.5)return S.job;return L[RI(0,L.length-1)]}
function mk(k){const it=Object.assign({k},UNI[k]);it.u=S.uid++;it.cs=1;for(const s of['atk','hp','crit','spd','luck','def','area'])if(it[s]){const b=it[s];it[s]=Math.max(1,Math.round(b*(.8+.35*Math.pow(Math.random(),1.7))));addRg(it,s,Math.max(1,Math.round(b*.8)),Math.max(1,Math.round(b*1.15)))}return it}
/* 値の範囲を記録（表示用） */
function addRg(it,k,lo,hi){it.rg=it.rg||{};const r=it.rg[k]||[0,0];it.rg[k]=[r[0]+lo,r[1]+hi]}
const rgS=(it,k)=>S.showRg!==0&&it.rg&&it.rg[k]&&it.rg[k][0]!==it.rg[k][1]?`［${it.rg[k][0]}〜${it.rg[k][1]}］`:'';
function baseSt(it,sl,t,L){const st=(k,lo,hi,f)=>{const[a,b]=f(lo,hi);it[k]=RV(a,b);addRg(it,k,a,b)};if(DQ())it.dp=DQ();if(sl==='weapon'){const b=t*4+L*2;st('atk',5+b,11+b,SCF)}else if(sl==='ring'){const b=t+Math.floor(L/2);st('atk',2+b,4+b,SCF)}else if(sl==='amulet')st('crit',3+t,6+t,SCP);else{const b=t*5+L*2;st('hp',4+b,12+b,SCF)}}
function gen(rar,L){const sl=SLOTS[RI(0,SLOTS.length-1)][0],t=Math.min(2,RI(0,1)+Math.floor(L/3)),J=dropJob(),JJ=JOBS[J],it={slot:sl,rar,u:S.uid++,cs:slotRoll(),tj:J};let n=sl==='weapon'?JJ.wn[t]:BASE[sl][t];if(sl==='weapon')it.wt=JJ.wt;
 baseSt(it,sl,t,L);
 if(rar===1){const a=AFX[RI(0,3)],[lo,hi]=(a[0]==='atk'?SCF:SCP)(a[2],a[3]),v=RV(lo,hi);it[a[0]]=(it[a[0]]||0)+v;it.af=a[0];it.afv=v;addRg(it,a[0],lo,hi);n=a[1]+n}it.n=n;dressItem(it,rar);if(rar>=1&&Math.random()<.3)rollTA(it);return it}
function mkSet(sk,L){const own=S.inv.filter(i=>i.set===sk).map(i=>i.slot),miss=SETSL.filter(s=>!own.includes(s)),sl=(miss.length?miss:SETSL)[RI(0,(miss.length?miss:SETSL).length-1)],t=Math.min(2,1+Math.floor(L/3)),it={slot:sl,rar:2,set:sk,u:S.uid++,cs:1,n:SET[sk].n+'の'+SETPN[sl]};baseSt(it,sl,t,L);return it}
function desc(it){const p=[];if(it.dp)p.push('【深さ'+it.dp+'】');if(it.slot==='weapon'&&it.wt&&it.wt!=='any'&&!(job().wt===it.wt)){const js=JK.filter(j=>JOBS[j].wt===it.wt).map(j=>JOBS[j].n);if(js.length)p.push('【'+js.join('・')+'の武器】')}if(it.atk)p.push('攻撃+'+it.atk+rgS(it,'atk'));if(it.hp)p.push('HP+'+it.hp+rgS(it,'hp'));if(it.crit)p.push('会心+'+it.crit+'%'+rgS(it,'crit'));if(it.area)p.push('範囲+'+it.area+'%'+rgS(it,'area'));if(it.spd)p.push('速さ+'+it.spd+'%'+rgS(it,'spd'));if(it.def)p.push('守り+'+it.def+'%'+rgS(it,'def'));if(it.luck)p.push('幸運+'+it.luck+'%'+rgS(it,'luck'));if(it.vamp)p.push('倒すとHP+'+it.vamp+rgS(it,'vamp'));if(it.tas)for(const a of it.tas)p.push(taDesc(a));if(it.tr)p.push(trDesc(it));if(it.lg)p.push('伝説：与えるダメージ+15%');if(it.set)p.push(SET[it.set].n+'セット'+(SET[it.set].job?'（'+JOBS[SET[it.set].job].n+'専用）':''));if(it.d)p.push(it.d);if(it.cs){const cc=it.cards||[];p.push('カード'+cc.map(c=>'['+ENN[c]+']').join('')+'◇'.repeat(it.cs-cc.length))}if(it.bc)p.push('ボスカード['+(ENN[it.bc]||ET[it.bc].n)+']');return p.join('　')}
const find=u=>S.inv.find(i=>i.u===u);
/* パッシブ：ジョブごとに6つ。レベルで開放し、4つまで付けられる */
const PASS={
 kenshi:[['tekkai','鉄壁','受けるダメージ-15%',2],['oiuchi','追い打ち','吹っ飛んでいる敵へのダメージ+40%',4],['mikiri','見切り','ジャスト回避の受付が長くなる',6],['shippu','疾風','移動速度+12%',9],['fukutsu','不屈','HPが30%以下のとき、ダメージ+40%',12],['kenki','剣気','JUSTのあと2秒間、攻撃範囲+40%',15]],
 mahou:[['junkan','魔力循環','技の待ち時間-20%',2],['yoha','余波','爆発のあと、小さな爆発がもう1回起きる',4],['shoheki','魔法障壁','8秒ごとに1回、ダメージを防ぐ',6],['shuchu','集中','止まっている間、ダメージ+35%',9],['hyoketsu','氷結強化','凍った敵へのダメージ+50%',12],['shippu','疾風','移動速度+12%',15]],
 bu:[['kaishin','会心の拳','会心+12%',2],['tekken','鉄拳','吹っ飛ばす力+40%',4],['mikiri','見切り','ジャスト回避の受付が長くなる',6],['hangeki','反撃強化','反撃のダメージ+100%',9],['kiai','気合','JUSTのたびにHPが4回復',12],['shippu','疾風','移動速度+12%',15]],
 mamono:[['kizuna','絆','仲間の攻撃+40%',2],['yobikake','呼びかけ','魔物が仲間になる確率2倍',4],['mamori','守りの心得','仲間が受けるダメージ-40%',6],['shiiku','飼育','仲間の経験値+50%',9],['muchi','鞭さばき','攻撃範囲+20%',12],['shippu','疾風','移動速度+12%',15]],
 tozoku:[['ansatsu','暗殺','HPが満タンの敵へのダメージ+60%',2],['gouyoku','強欲','ふつうの敵がアイテムを落としやすくなる',4],['karuwaza','軽業','回避の間隔-35%',6],['takara','宝の勘','壁のひびが見つかりやすくなる',9],['kyusho','急所','会心のダメージが2倍から3倍に',12],['shippu','疾風','移動速度+12%',15]],
 soryo:[['shinko','信仰','回復量+50%',2],['tekkai','鉄壁','受けるダメージ-15%',4],['seigeki','聖撃','JUSTの一撃で光の柱が落ちる',6],['kago','加護','HPが満タンのとき、ダメージ+30%',9],['saisei','再生','毎秒HPが1%回復',12],['shoheki','魔法障壁','8秒ごとに1回、ダメージを防ぐ',15]],
 kari:[['sogeki','狙撃','遠くの敵へのダメージ+40%',2],['chodan','跳弾','矢が壁で跳ね返る回数+1',4],['karuwaza','軽業','回避の間隔-35%',6],['takanome','鷹の目','会心+10%',9],['kyusho','急所','会心のダメージが2倍から3倍に',12],['shippu','疾風','移動速度+12%',15]]};
const pslot=()=>S.job==='mono'?5:4,PSLOT=4,pas=()=>(S.pas[S.job]=S.pas[S.job]||[]),hasP=k=>ST&&ST.pa.has(k),sb=k=>ST&&ST.set[k]||0;
function calc(){pikonSync();const J=job(),jl=S.job?jst().lv:1,jx=Math.min(jl,MASTER)-1+Math.max(0,Math.min(jl,99)-MASTER)*.5+Math.max(0,jl-99)*.2,s={atk:6+Math.round(jx*1.2),hp:J.hp+Math.round(jx*4),crit:5+(J.crit||0),area:0,spd:J.spd||0,def:0,fx:{},set:{},pa:new Set(S.job?pas().concat(S.sup&&S.sup[S.job]||[]):[])};if(S.extOn)s.fx[S.extOn]=1;for(const [sl] of SLOTS){const it=find(S.eq[sl]);if(!it)continue;s.atk+=it.atk||0;s.hp+=it.hp||0;s.crit+=it.crit||0;s.area+=it.area||0;s.spd+=it.spd||0;s.def+=it.def||0;s.luck=(s.luck||0)+(it.luck||0);s.vamp=(s.vamp||0)+(it.vamp||0);s.lg=(s.lg||0)+(it.lg?1:0);if(it.fx)s.fx[it.fx]=1;if(it.set&&(!SET[it.set].job||SET[it.set].job===S.job))s.set[it.set]=(s.set[it.set]||0)+1}
 cardFx(s);if(s.pa.has('shippu'))s.spd+=12;if(s.pa.has('takanome'))s.crit+=10;if(s.pa.has('kaishin'))s.crit+=12;applyPG(s);applyColl(s);if(J.adv){s.atk=Math.round(s.atk*1.2);s.hp=Math.round(s.hp*1.15)}if(S.job){s.hp=Math.round(s.hp*(1+.06*trb('hp'))*(1+.004*trb('uhp')));s.atk=Math.round(s.atk*(1+.004*trb('uatk')));s.crit+=2*trb('crit')+wtr('critx')}if(s.pa.has('muchi'))s.area+=20;s.rj=s.set.raijin||0;return ST=s}
/* パッシブと条件でダメージを増やす（すべてたし算でまとめる） */
function dmgMul(e){const P=G.P;let m=1+.15*(ST.lg||0)+techBuffDmg()+redDmg();if(hasP('oiuchi')&&e.fly)m+=.4;if(hasP('fukutsu')&&P.hp<P.max*.3)m+=.4;if(hasP('shuchu')){const[ix,iy]=inputVec();if(!ix&&!iy)m+=.35}if(hasP('hyoketsu')&&e.sl>0)m+=.5;if(hasP('sogeki')&&Math.hypot(e.x-P.x,e.y-P.y)>150)m+=.4;if(hasP('ansatsu')&&e.hp>=e.max)m+=.6;if(hasP('kago')&&P.hp>=P.max)m+=.3;return m}
