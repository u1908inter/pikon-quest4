/* ===== ひらめきの系統図と「格」 =====
   各ジョブの技は3つの系統に分かれ、1段目→2段目→3段目と派生する。
   1段目：ふつうの攻撃のJUSTでひらめく
   2段目・3段目：ひとつ前の技を、格の高い敵のそばで使うとひらめく（格下の敵ではひらめかない）
   隠し技：決まった条件を満たすとひらめく */
Object.assign(TECH,{
 reppu:{n:'烈風乱舞',s:'烈風',cd:9,d:'竜巻をまとって前へ突き進み、巻きこんだ敵を空へ舞い上げる'},
 tensho:{n:'天翔流星',s:'天翔',cd:8,d:'空高く跳び、狙った場所へ急降下して衝撃波を広げる'},
 itto:{n:'一刀両断',s:'両断',cd:10,d:'力をためて、前方一直線の敵すべてに特大の一撃'},
 muso:{n:'無双剣',s:'無双',cd:14,d:'8方向へ瞬間移動しながら斬り抜け、最後に大爆発'},
 flarebombs:{n:'フレアボムズ',s:'フレア',cd:9,d:'近くの敵それぞれに火種をつけ、時間差で連鎖爆発させる'},
 blizzaine:{n:'ブリザイン',s:'吹雪',cd:12,d:'吹雪が画面を横切り続け、触れた敵が少しずつ凍りつく（5秒）'},
 indig:{n:'インディグネイション',s:'雷霆',cd:12,d:'空の魔法陣から巨大な雷の柱を落とし、まわりへ雷が枝分かれする'},
 sangen:{n:'三元の極光',s:'極光',cd:16,d:'炎・氷・雷の3本の光線が、回りながらまわりを焼きはらう'},
 ryuseigun:{n:'流星群',s:'流星',cd:11,d:'光る矢がまわりに降り続ける（3秒）'},
 hitchu:{n:'必中の一矢',s:'必中',cd:10,d:'照準を合わせ、画面の端まで届く極太の矢を放つ。必ず会心'},
 midare:{n:'乱れ撃ち',s:'乱撃',cd:8,d:'その場で回りながら、全方向に16本の矢を連射する'},
 senbon:{n:'千本矢',s:'千本',cd:16,d:'空に巨大な矢の影が現れ、広い範囲に矢が一斉に降りそそぐ'}});
/* 名前の変更 */
TECH.ignis.n='ファイア';TECH.ignis.s='炎';TECH.frost.n='ブリザド';TECH.frost.s='氷';TECH.rain.n='でたらめ矢';TECH.rain.s='乱矢';TECH.rain.d='狙った場所のまわりに、矢をでたらめに降らせる';
/* 系統図（[1段目,2段目,3段目]×3 と 隠し技） */
const TREE={
 kenshi:{L:[['senpu','hayate','reppu'],['ryusei','shinku','tensho'],['kabuto','kiaitame','itto']],H:'muso',N:['風の系統','突きの系統','剛の系統']},
 mahou:{L:[['ignis','thunder','flarebombs'],['frost','barrier','blizzaine'],['meteor','gravity','indig']],H:'sangen',N:['炎の系統','氷の系統','雷の系統']},
 kari:{L:[['rain','bakuya','ryuseigun'],['pierce','takame','hitchu'],['kakusan','backstep','midare']],H:'senbon',N:['雨の系統','狙撃の系統','連射の系統']},
 bu:{L:[['hyaku','moko'],['kikou','tenshin'],['shoryu','senpuk']],N:['拳の系統','気の系統','蹴りの系統']},
 mamono:{L:[['muchiarashi','hoko'],['gorei','kyoka'],['nawa','iyauta']],N:['鞭の系統','号令の系統','絆の系統']},
 tozoku:{L:[['nusumu','tozokuri'],['kagenui','kemuri'],['kosoku','dokuha']],N:['盗みの系統','影の系統','刃の系統']},
 soryo:{L:[['seichu','sabaki'],['iyashi','shukufuku'],['seiheki','jouka']],N:['光の系統','癒しの系統','守りの系統']},
 mken:{L:[['mfire','makenha'],['mthun','rune'],['mice','retsu']],N:['炎の系統','雷の系統','氷の系統']},
 ninja:{L:[['shuri','kunai'],['bunshin','kawari'],['enbu','shinobi']],N:['投げの系統','分身の系統','影の系統']},
 paladin:{L:[['holyblade','holycross'],['tatebash','aegis'],['inori','grandcross']],N:['剣の系統','盾の系統','祈りの系統']},
 summon:{L:[['s_fire','s_dragon'],['s_ice','s_gem'],['s_thun','s_earth']],N:['炎の系統','氷の系統','雷の系統']},
 dragoon:{L:[['jump','highjump'],['rasen','yarinage'],['ryunoiki','ryukon']],N:['跳躍の系統','槍の系統','竜の系統']}};
const TRK=[1,4,7],TRH=8;   /* 段ごとの格（隠し技は8） */
const TINFO={};            /* 技 → {j:ジョブ, l:系統, s:段, pre:前の技} */
for(const j in TREE){const T=TREE[j];T.L.forEach((ln,l)=>ln.forEach((k,s)=>{TINFO[k]={j,l,s,pre:s?ln[s-1]:null}}));if(T.H)TINFO[T.H]={j,l:-1,s:3,pre:null,hid:1};
 JOBS[j].techs=[0,1,2].flatMap(s=>T.L.map(ln=>ln[s]).filter(Boolean)).concat(T.H?[T.H]:[])}
const tRank=k=>{const t=TINFO[k];return !t?1:t.hid?TRH:TRK[t.s]};
const HIDN={muso:100,sangen:30,senbon:20,muga:30,gattai:10,tozokuo:300,shinsei:5,mniji:500,oboro:100,shinseiken:300,zenin:10,ryujin:10};
const HIDC={muso:'JUSTを5回続けたまま、兜割りで敵を倒す（通算100回）',sangen:'ファイアで燃えている敵を、ブリザドで凍らせて倒す（通算30回）',senbon:'1本の貫通矢で5体以上を貫く（通算20回）'};
/* 隠し技の条件は通算で数える（そのジョブで遊んでいるときだけ） */
function hidAdd(k,n){if(!G||G.sp==='preview'||S.tech[k]||!myTech(k))return;S.hc=S.hc||{};S.hc[k]=(S.hc[k]||0)+(n||1);if(S.hc[k]>=HIDN[k])hidCheck(k)}
/* 敵の格：物語は層、深淵は深さで決まる。エリートは+1、ボスは+2 */
function eRank(e){const base=G.ab?5+Math.floor(G.ab/4):Math.floor((G.L+1)/2);return base+(e.d.maou?3:e.d.boss?2:e.d.elite?1:0)}
function nearRank(){const P=G.P;let r=0;for(const e of G.E){if(e.dead||Math.hypot(e.x-P.x,e.y-P.y)>230)continue;r=Math.max(r,eRank(e))}return r}
/* いまのジョブで、まだひらめいていない技のうち、ひらめける候補 */
const myTech=k=>{const t=TINFO[k];return t&&(S.job==='hirame'||t.j===S.job)};
/* 1段目：JUSTでひらめく */
justEvent=function(){if(G.sp==='preview')return;G.jsk=(G.jsk||0)+1;
 const left=Object.keys(TINFO).filter(k=>TINFO[k].s===0&&myTech(k)&&!S.tech[k]);if(!left.length)return;G.pity++;
 const p=bcOn('time')||G.sp==='secret'?1:(hasP('hpk')?1.5:1)*.12*(ST.fx.pikon?2:1)*(1+.25*trb('pk'));
 if(Math.random()<p||G.pity>=6){G.pity=0;const ord=left.sort((a,b)=>TINFO[a].l-TINFO[b].l);learnH(S.job==='hirame'?left[RI(0,left.length-1)]:ord[0])}};
/* 2段目・3段目：前の技を、格の高い敵のそばで使うとひらめく */
function hirameUse(k){if(!G||G.sp==='preview')return;const kids=Object.keys(TINFO).filter(c=>TINFO[c].pre===k&&myTech(c)&&!S.tech[c]);if(!kids.length)return;
 const r=nearRank();S.hp=S.hp||{};for(const c of kids){const need=tRank(c);if(r<need){if(!G.hrMiss){G.hrMiss=1;txt(G.P.x,G.P.y-86,'もっと強い相手なら…','#c8c0d8',11,1)}continue}
  S.hp[c]=(S.hp[c]||0)+1;const p=Math.min(.45,.1*(1+.5*(r-need))*(hasP('hpk')?1.5:1)*(ST.fx.pikon?1.5:1));
  if(Math.random()<p||S.hp[c]>=14){S.hp[c]=0;learnH(c,1);return}}}
/* ひらめいた瞬間：時間が止まり、そのまま技が出る */
function learnH(k,fire){learn(k);G.banner={a:'ピコーン！',b:TECH[k].n+' をひらめいた！',t:0,d:2.6,c:'#ffd34e',bulb:1};G.stop=Math.max(G.stop,.6);const P=G.P;
 txt(P.x,P.y-96,TECH[k].n,'#ffd34e',20,1.6);for(let i=0;i<24;i++){const a=i/24*TAU;G.PT.push({x:P.x,y:P.y,vx:Math.cos(a)*160,vy:Math.sin(a)*110,t:0,d:.7,c:'#ffe27a',s:3,gl:1,h:30})}
 if(fire)G.B.push({x:0,y:0,t:.65,f:()=>{if(!G||G.end)return;const pTK=TKC;TKC=k;techFire(k,1,1,nearest(P.x,P.y,200));TKC=pTK}});
 G.B.push({x:0,y:0,t:fire?1.15:.7,f:()=>askEquip(k)})}
/* バトル中にひらめいたら、技1・技2のどちらに付けるかを聞く（選ぶまで止まる） */
let lrnK='',lrnAt=0;
function askEquip(k){if(!G||G.end||G.sp==='preview'||!S.tech[k])return;const q=tkEq();if(q.includes(k))return;lrnK=k;lrnAt=performance.now();G.hintP=1;for(const kk in keys)delete keys[kk];stick=null;
 $('#lrnTx').innerHTML=`<b>${TECH[k].n}</b> をひらめいた！<br><small>${TECH[k].d||''}</small><br>このまま使う？`;
 $('#lrnB').innerHTML=[0,1].map(i=>`<button class="go2" data-lrn="${i}">技${i+1}（${i?'I':'U'}）に付ける<small>${q[i]&&S.tech[q[i]]?'いま：'+TECH[q[i]].n:'あき'}</small></button>`).join('')+`<button class="go2 ghost" data-lrn="x">付けない（あとでスキルで付けられる）</button>`;$('#lrnOv').hidden=false}
document.addEventListener('click',e=>{const b=e.target.closest('#lrnOv [data-lrn]');if(!b)return;e.stopPropagation();if(performance.now()-lrnAt<300)return;const v=b.dataset.lrn;
 if(v!=='x'&&lrnK&&G){const q=tkEq(),i=+v,o=q.indexOf(lrnK);if(o>=0&&o!==i)q[o]=q[i];q[i]=lrnK;G.P.cd[i]=0;save();techBtns();txt(G.P.x,G.P.y-70,TECH[lrnK].n+' を技'+(i+1)+'に','#ffd34e',13,1.2)}
 $('#lrnOv').hidden=true;lrnK='';if(G)G.hintP=0;SE.pick()},true);
{const _ut=useTech;useTech=function(i){const k=tk()[i],P=G&&G.P,ok=G&&!G.end&&S.tech[k]&&P.cd[i]<=0&&P.dash<=0;const r=_ut.apply(this,arguments);if(ok)hirameUse(k);return r}}
/* 隠し技の条件 */
{const _h=hurt;hurt=function(){const P=G&&G.P,before=P&&P.hp;const r=_h.apply(this,arguments);if(G&&P&&P.hp<before)G.jsk=0;return r}}
function hidCheck(k){if(!G||G.sp==='preview'||S.tech[k]||!myTech(k))return;learnH(k,1);txt(G.P.x,G.P.y-120,'隠し技！','#ff8ab0',16,1.6)}
function hirameKill(e){if(!G)return;const lt=G.lt&&G.t-G.lt.t<1.5?G.lt.k:null,tk2=TKC||lt;
 if(tk2==='kabuto'&&(G.jsk||0)>=5)hidAdd('muso');
 if(tk2==='frost'&&e.fireT>G.t)hidAdd('sangen')}
function hirameUpd(dt){if(!G||G.end)return;for(const s of G.SH)if(s.tk==='pierce'&&s.hit&&s.hit.size>=5&&!s.hc){s.hc=1;hidAdd('senbon')}
 G.hrT=(G.hrT||0)-dt;if(G.hrT<=0){G.hrT=.5;let need=99;for(const k of tk())if(S.tech[k])for(const c in TINFO)if(TINFO[c].pre===k&&myTech(c)&&!S.tech[c])need=Math.min(need,tRank(c));G.hrNeed=need}}
/* ファイアで燃えた敵には、しばらく小さな炎 */
{const _th=taHit;taHit=function(e,amt,k){if(k==='ignis')e.fireT=G.t+4;return _th.apply(this,arguments)}}
/* ひらめけそうな強い敵の頭上に、小さな電球 */
{const _ds=drawShield;drawShield=function(e,x,y,k){_ds.apply(this,arguments);if(!G||e.dead||G.sp==='preview')return;
 if(e.fireT>G.t&&Math.random()<.3)G.PT.push({x:e.x+R(-e.r,e.r)*.6,y:e.y,vx:0,vy:0,t:0,d:.4,c:'#ff7a3c',s:2.5,gl:1,ghost:1,h:R(4,e.r*1.6),rise:20});
 if(G.hrNeed<99&&eRank(e)>=G.hrNeed){const yy=y-(e.r*2.3+18)*k*(e.scm||1),s=k*(1+Math.sin(rt*6)*.08);g.save();g.globalAlpha=.9;g.fillStyle='#ffd34e';g.strokeStyle='#15131a';g.lineWidth=1.5;g.beginPath();g.arc(x,yy,5*s,0,TAU);g.fill();g.stroke();g.fillStyle='#9a9aa8';g.fillRect(x-2.5*s,yy+4*s,5*s,3*s);g.restore()}}}
/* ===== スキル画面：系統図で見せる ===== */
{const _ct=campTech;campTech=function(){const T=TREE[S.job];if(!T)return _ct.apply(this,arguments);const J=job(),q=tkEq();
 const card=(k,s)=>{const t=S.tech[k];if(t){const on=q.indexOf(k),kw=t.n>=KIWAMI;return`<div class="tcol"><div class="tlr"><button class="tl${on>=0?' on':''}" data-teq="${k}"><b>${TECH[k].n}</b><span class="td">${TECH[k].d||''}</span><span>Lv${tlv(k)}　使った回数 ${t.n}　${kw?'<em>極み：奥義（3回に1回 威力2.5倍）</em>':'極みまで あと'+(KIWAMI-t.n)+'回'}</span>${on>=0?`<i>技${on+1}</i>`:''}</button><button class="pvb" data-tprev="${k}">見る</button></div>`+(tPick===k?pickBox(k,q):'')+'</div>'}
  const pre=TINFO[k].pre,hint=s===0?'ふつうの攻撃でJUSTを決めるとひらめく':S.tech[pre]?`「${TECH[pre].n}」を、格${tRank(k)}以上の敵のそばで使うとひらめく`:'前の技をひらめくと、ヒントが出る';
  return`<p class="tl dim tq"><b>？？？</b><span>${hint}</span></p>`};
 const lr=G?0:Math.floor((selL+1)/2);
 let h=`<div class="tslots">${q.map((k,i)=>`<button class="tsv" data-tslot="${i}"><small>技${i+1}（${i?'I':'U'}）</small><b>${S.tech[k]?TECH[k].n:'—'}</b></button>`).join('')}</div><p class="note" style="margin:4px 0 8px">技をタップすると、技1・技2のどちらに入れるか選べる。</p>`;
 h+=`<p class="note tgnote">技は3つの系統に分かれ、1段目→2段目→3段目とひらめいていく。強い相手（格の高い敵）のそばで技を使うほどひらめきやすい。敵の格：第1〜2層は1、3〜4層は2…と上がり、エリートは+1、ボスは+2、深淵はさらに高い。ひらめけそうな敵の頭上には電球が出る。</p>`;
 T.L.forEach((ln,l)=>{h+=`<div class="tgl"><p class="tgh">${T.N[l]}</p>`+ln.map((k,s)=>`<div class="tgs"><span class="tgt">${s+1}段目<small>格${TRK[s]}</small></span>${card(k,s)}</div>`).join('')+`</div>`});
 if(T.H){const k=T.H;h+=`<div class="tgl hid"><p class="tgh">隠し技</p><div class="tgs"><span class="tgt">隠し<small>格${TRH}</small></span>${S.tech[k]?card(k,3):`<p class="tl dim tq"><b>？？？</b><span>${mastered(S.job)?'ヒント：'+HIDC[k]+'　いま '+Math.min(HIDN[k],(S.hc&&S.hc[k])||0)+'／'+HIDN[k]:'ヒント：このジョブをマスターすると見える'}</span></p>`}</div></div>`}
 else h+=`<p class="note">このジョブの3段目と隠し技は、これから追加予定。</p>`;
 h+=CHG[S.job]?`<button class="pvc" data-tprev="__chg">ため攻撃「${CHG[S.job]}」を見る</button>`:'';$('#tech').innerHTML=h}}

/* 技をタップ → 技1・技2のどちらに入れるか選ぶ */
let tPick='';
function pickBox(k,q){return`<div class="tpick"><span>${TECH[k].n} を</span>${[0,1].map(i=>`<button data-tset="${i}"><small>技${i+1}（${i?'I':'U'}）</small><b>${q[i]===k?'いまここ':q[i]&&S.tech[q[i]]?TECH[q[i]].n+' と入れかえ':'あき'}</b></button>`).join('')}<button class="ghost" data-tset="x">やめる</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('#tech [data-teq],#tech [data-tset]');if(!b)return;e.stopPropagation();au();SE.pick();
 if(b.dataset.teq!==undefined){tPick=tPick===b.dataset.teq?'':b.dataset.teq}
 else{const v=b.dataset.tset;if(v!=='x'&&tPick){const q=tkEq(),i=+v,o=q.indexOf(tPick);if(o>=0&&o!==i)q[o]=q[i];q[i]=tPick;save();toast(TECH[tPick].n+' を技'+(i+1)+'に入れた')}tPick=''}
 camp()},true);

/* ひらめき師：ひらめいた技は最初からLv2、使うたびに2回分数える（極みまでの回数が半分） */
{const _ln=learn;learn=function(k){const r=_ln.apply(this,arguments);if(S.job==='hirame'&&S.tech[k]&&S.tech[k].n<8)S.tech[k].n=8;return r}}
{const _ut2=useTech;useTech=function(i){const k=tk()[i],n0=S.tech[k]&&S.tech[k].n;const r=_ut2.apply(this,arguments);if(S.job==='hirame'&&S.tech[k]&&S.tech[k].n>n0){S.tech[k].n++;if(S.tech[k].n===KIWAMI)kiwamiCheck(k)}return r}}
/* 開放条件が変わったので、条件を満たしていないセーブではひらめき師をいったん閉じる */
{const _ld=load;load=function(){const r=_ld.apply(this,arguments);try{if(S.unl&&S.unl.includes('hirame')&&!JOBS.hirame.unl()){S.unl=S.unl.filter(j=>j!=='hirame');if(S.job==='hirame'){S.job='kenshi';S.hirLock=1}}}catch(e){}return r}}
onCamp(()=>{if(S.hirLock){S.hirLock=0;save();toast('ひらめき師は「エンディングを見て、技を80個ひらめく」でひらくジョブになりました。剣士に着がえています')}});
