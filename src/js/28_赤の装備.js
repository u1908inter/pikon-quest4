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
