/* ---------- 装備 ---------- */
const SLOTS=[['weapon','武器'],['hand','手'],['head','頭'],['body','体'],['feet','足']];
const RC=['#d6d0c2','#6fb4ff','#5be37a','#ff9a3c','#ff4a4a'];
const UNI={
 blast:{n:'爆裂のガントレット',slot:'hand',rar:3,atk:4,fx:'blast',d:'吹っ飛んだ敵が壁にぶつかると大爆発'},
 pikon:{n:'ピコーンの剣',slot:'weapon',rar:4,atk:28,fx:'pikon',wt:'any',d:'どのジョブでも使える。ひらめく確率が2倍'},
 rjH:{n:'雷神の兜',slot:'head',rar:2,hp:20,set:'raijin'},rjB:{n:'雷神の鎧',slot:'body',rar:2,hp:40,set:'raijin'},rjF:{n:'雷神の靴',slot:'feet',rar:2,spd:12,set:'raijin'}};
const SET={raijin:{n:'雷神',p:['rjH','rjB','rjF'],b:[[2,'回避した場所に雷が落ちる'],[3,'吹っ飛ばした敵から雷が連鎖する／技のダメージ×4']]}};
const BASE={weapon:['銅の剣','鉄の剣','鋼の剣'],hand:['革の小手','鉄の小手','鋼の小手'],head:['革の帽子','鉄の兜','鋼の兜'],body:['布の服','革の鎧','鋼の鎧'],feet:['革の靴','鉄の靴','鋼の靴']};
const AFX=[['crit','鋭い',5,15],['area','広い',10,30],['atk','強い',3,8],['spd','速い',5,15]];
function mk(k){const it=Object.assign({k},UNI[k]);it.u=S.uid++;return it}
function gen(rar,L){const sl=SLOTS[RI(0,4)][0],t=Math.min(2,RI(0,1)+Math.floor(L/3)),it={slot:sl,rar,u:S.uid++};let n=sl==='weapon'?job().wn[t]:BASE[sl][t];if(sl==='weapon')it.wt=job().wt;
 if(sl==='weapon')it.atk=RI(5,11)+t*4+L*2;else it.hp=RI(4,12)+t*5+L*2;
 if(rar===1){const a=AFX[RI(0,3)];it[a[0]]=(it[a[0]]||0)+RI(a[2],a[3]);n=a[1]+n}it.n=n;return it}
function desc(it){const p=[];if(it.atk)p.push('攻撃+'+it.atk);if(it.hp)p.push('HP+'+it.hp);if(it.crit)p.push('会心+'+it.crit+'%');if(it.area)p.push('範囲+'+it.area+'%');if(it.spd)p.push('速さ+'+it.spd+'%');if(it.set)p.push(SET[it.set].n+'セット');if(it.d)p.push(it.d);return p.join('　')}
const find=u=>S.inv.find(i=>i.u===u);
function calc(){const J=job(),jl=S.job?jst().lv:1,s={atk:6+Math.round((jl-1)*1.2),hp:J.hp+(jl-1)*4,crit:5,area:0,spd:0,fx:{},set:{}};for(const [sl] of SLOTS){const it=find(S.eq[sl]);if(!it)continue;s.atk+=it.atk||0;s.hp+=it.hp||0;s.crit+=it.crit||0;s.area+=it.area||0;s.spd+=it.spd||0;if(it.fx)s.fx[it.fx]=1;if(it.set)s.set[it.set]=(s.set[it.set]||0)+1}s.rj=s.set.raijin||0;return ST=s}

