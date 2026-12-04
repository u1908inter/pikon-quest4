/* ===== 拠点の使いやすさ：装備・鍛冶・カード・仲間 ===== */
const SLN=s=>SLOTS.find(q=>q[0]===s)[1];
const STK=[['atk','攻撃',''],['hp','HP',''],['crit','会心','%'],['area','範囲','%'],['spd','速さ','%'],['def','守り','%'],['luck','幸運','%']];
const canWear=it=>!(it.slot==='weapon'&&job().wt!=='any'&&wtOf(it)!==job().wt&&wtOf(it)!=='any');
function iScore(it){if(!it)return 0;return (it.atk||0)*2+(it.hp||0)*.5+(it.crit||0)*1.5+(it.area||0)*.6+(it.spd||0)*.8+(it.def||0)*1.2+(it.luck||0)*.3+(it.lg?25:0)+(it.fx?12:0)+(it.tr?8:0)+(it.set&&(!SET[it.set].job||SET[it.set].job===S.job)?10:0)+it.rar*3+(it.cards||[]).length*6}
/* 付けている装備とくらべた差 */
function diffHtml(it){const cur=find(S.eq[it.slot]);if(cur&&cur.u===it.u)return'';const p=[];for(const[k,n,u]of STK){const d=(it[k]||0)-(cur?cur[k]||0:0);if(d)p.push(`<i class="${d>0?'up':'dn'}">${n}${d>0?'+':''}${d}${u}</i>`)}return p.length?`<span class="df">いまの装備より　${p.join(' ')}</span>`:`<span class="df">いまの装備と数値は同じ</span>`}
const salvTxt=it=>{const m={iron:0,gem:0,soul:0},b=S.mat;S.mat=m;salvage(it);S.mat=b;return Object.keys(m).filter(k=>m[k]).map(k=>MATN[k]+'+'+m[k]).join('・')};

/* ---------- 装備 ---------- */
let eqF='all',eqSort='rar',eqSel=0,eqShow=30,eqArm=0;
function campEq(){if(S.seenU===undefined)S.seenU=S.uid;campRec();
 $('#eq').innerHTML=SLOTS.map(([s,n])=>{const it=find(S.eq[s]);return`<div class="it eqrow${eqF===s?' on':''}"><button class="eqm" data-eqf="${s}"><span class="sl">${n}</span><span><span class="nm" style="color:${it?RCL[it.rar]:'#9a94a0'}">${it?esc(it.n):'なし'}</span><span class="ds">${it?esc(desc(it)):'タップで、付けられる装備を見る'}</span></span></button>${it?`<button class="tagb" data-un="${s}">外す</button>`:''}</div>`}).join('');
 const eqd=new Set(Object.values(S.eq)),all=S.inv.filter(i=>!eqd.has(i.u)),cnt=s=>all.filter(i=>s==='all'||i.slot===s).length;
 $('#eqFil').innerHTML=[['all','全部'],...SLOTS].map(([s,n])=>`<button class="${eqF===s?'sel':''}" data-eqf2="${s}">${n}<small>${cnt(s)}</small></button>`).join('');
 $('#eqSrt').innerHTML=[['rar','めずらしい順'],['pow','強い順'],['new','新しい順']].map(([k,n])=>`<button class="${eqSort===k?'sel':''}" data-eqs="${k}">${n}</button>`).join('');
 let L=all.filter(i=>eqF==='all'||i.slot===eqF);const sv=S.seenU||0;
 L.sort(eqSort==='new'?(a,b)=>b.u-a.u:eqSort==='pow'?(a,b)=>iScore(b)-iScore(a)||b.u-a.u:(a,b)=>b.rar-a.rar||iScore(b)-iScore(a));
 const nNew=all.filter(i=>i.u>sv).length;$('#eqNew').textContent=nNew?`新しく手に入れた装備が ${nNew} 個ある（NEW）`:'';
 $('#inv').innerHTML=L.length?L.slice(0,eqShow).map(i=>{const cur=find(S.eq[i.slot]),ok=canWear(i),better=ok&&iScore(i)>iScore(cur),sel=eqSel===i.u;
  return`<div class="it eqrow${i.lock?' lockd':''}${sel?' open':''}"><button class="eqm" data-isel="${i.u}"><span class="sl">${SLN(i.slot)}</span><span style="flex:1;min-width:0"><span class="nm" style="color:${RCL[i.rar]}">${i.u>sv?'<b class="new">NEW</b>':''}${better?'<b class="upb">↑ 強い</b>':''}${esc(i.n)}</span><span class="ds">${esc(desc(i))}</span>${diffHtml(i)}<span class="more">${sel?'▲ とじる':'▼ ロック・分解'}</span></span></button>${ok?`<button class="eqb" data-ieq="${i.u}">装備<br>する</button>`:'<span class="eqx">この<br>ジョブは<br>不可</span>'}</div>`+
  (sel?`<div class="acts"><div class="row2" style="margin-top:0"><button data-ilk="${i.u}">${i.lock?'ロックを外す':'ロックする（分解されなくなる）'}</button><button class="${eqArm===i.u?'warn':''}" data-isv="${i.u}"${i.lock?' disabled':''}>${i.lock?'ロック中は分解できない':eqArm===i.u?'もう一度押すと分解する':'分解する（'+salvTxt(i)+'）'}</button></div></div>`:'')}).join('')+(L.length>eqShow?`<button class="go2 ghost" data-more="1">もっと見る（あと${L.length-eqShow}個）</button>`:''):`<p class="note">${eqF==='all'?'まだ何も持っていない':'この部位の装備を持っていない'}</p>`}
function eqClick(b){const d=b.dataset;if(recClick(b))return 1;
 if(d.eqf||d.eqf2){const s=d.eqf||d.eqf2;eqF=d.eqf&&eqF===s?'all':s;eqSel=0;eqShow=30;eqArm=0;if(d.eqf)setTimeout(()=>{const t=$('#eqFil');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})},30);return 1}
 if(d.eqs){eqSort=d.eqs;eqShow=30;return 1}
 if(d.more){eqShow+=30;return 1}
 if(d.isel){const u=+d.isel;eqSel=eqSel===u?0:u;eqArm=0;SE.pick();return 1}
 if(d.ieq){const it=find(+d.ieq);if(it&&canWear(it)){recUndo=null;S.eq[it.slot]=it.u;eqSel=0;save();SE.pick();toast(it.n+' を装備した')}return 1}
 if(d.ilk){const it=find(+d.ilk);if(it){it.lock=it.lock?0:1;save();SE.pick()}return 1}
 if(d.isv){const it=find(+d.isv);if(!it||it.lock)return 1;if(eqArm!==it.u){eqArm=it.u;return 1}const t=salvTxt(it);salvage(it);removeItem(it.u);eqSel=0;eqArm=0;noise(.15,.15,2500);save();toast('分解した（'+t+'）');return 1}
 return 0}

/* おすすめ装備：部位ごとに、いまのジョブで付けられるいちばん強い装備を選ぶ */
let recUndo=null;
function recPlan(){const plan={};for(const[s]of SLOTS){const cur=find(S.eq[s]);let best=cur,bs=iScore(cur);for(const it of S.inv)if(it.slot===s&&canWear(it)&&iScore(it)>bs){best=it;bs=iScore(it)}if(best&&(!cur||best.u!==cur.u))plan[s]=best}return plan}
function campRec(){const pl=recPlan(),n=Object.keys(pl).length;$('#recBox').innerHTML=`<button class="recb" data-rec="1"${n?'':' disabled'}>${n?'おすすめ装備にする（'+n+'か所が変わる）':'いまの装備がおすすめのとおり'}</button>${n?`<p class="note">${Object.keys(pl).map(s=>SLN(s)+'：'+esc(pl[s].n)).join('　')}</p>`:''}${recUndo?'<button class="go2 ghost" data-recundo="1">元の装備に戻す</button>':''}`}
function recClick(b){const d=b.dataset;
 if(d.rec){const pl=recPlan();if(!Object.keys(pl).length)return 1;recUndo=Object.assign({},S.eq);for(const s in pl)S.eq[s]=pl[s].u;save();SE.lv();toast('おすすめ装備にした');return 1}
 if(d.recundo){if(recUndo){S.eq=Object.assign({},recUndo);recUndo=null;save();SE.pick();toast('元の装備に戻した')}return 1}
 return 0}

/* ---------- 鍛冶 ---------- */
let smSel=0,smArm=0;
const MATD={iron:'どの装備を分解しても出る',gem:'青い装備から出る',soul:'セット装備・ユニークから出る'};
function campSmith(){const m=S.mat;
 $('#mat').innerHTML=Object.keys(MATN).map(k=>`<span>${MATN[k]} <b>${m[k]}</b><small>${MATD[k]}</small></span>`).join('');
 const c=smHq?CRAFT.hq:CRAFT.n,ok=canPay(c);
 $('#craftC').innerHTML=`<button class="${smHq?'':'sel'}" data-hq="0">ふつう</button><button class="${smHq?'sel':''}" data-hq="1">上質</button>`;
 $('#craftN').innerHTML=`<b>${smHq?'上質':'ふつう'}</b>：青い装備を1つ作る。${smHq?'効果はかならず最大、◇は2つ以上。':'効果と◇の数はランダム。'}<br>必要な素材　${Object.keys(c).map(k=>`<span class="${m[k]>=c[k]?'':'lack'}">${MATN[k]} ${m[k]}/${c[k]}</span>`).join('　')}${ok?'':'<br><span class="lack">素材が足りない。いらない装備を分解すると集まる。</span>'}`;
 $('#craft').innerHTML=SLOTS.map(([s,n])=>`<button data-craft="${s}"${ok?'':' disabled'}>${n}</button>`).join('');
 $('#smMode').innerHTML=Object.keys(SMM).map(k=>`<button class="${smMode===k?'sel':''}" data-sm="${k}">${SMM[k][0]}</button>`).join('');$('#smNote').textContent=SMM[smMode][1];
 $('#bulkBox').hidden=smMode!=='sv';
 const eqd=new Set(Object.values(S.eq));let L=S.inv.slice();if(smMode==='re')L=L.filter(i=>i.af);if(smMode==='sv')L=L.filter(i=>!eqd.has(i.u));if(smMode==='ex')L=L.filter(i=>i.fx&&!S.ext.includes(i.fx));L.sort((a,b)=>eqd.has(b.u)-eqd.has(a.u)||b.rar-a.rar||b.u-a.u);L=L.slice(0,60);
 const act=i=>{if(smMode==='re'){const a=AFX.find(q=>q[0]===i.af);return`<p class="note">いまの効果：<b>${a[1]}</b>（${STK.find(q=>q[0]===i.af)[1]}+${i.afv}）→ 鋭い・広い・強い・速い のどれかに引き直す。<br>魔石3を使う（持っている魔石 ${S.mat.gem}）</p><button class="go2" data-smgo="${i.u}"${S.mat.gem<3?' disabled':''}>${S.mat.gem<3?'魔石が足りない':'引き直す'}</button>`}
  if(smMode==='sv')return i.lock?`<p class="note">ロック中なので分解できない。装備タブでロックを外せる。</p>`:`<p class="note">もらえる素材：${salvTxt(i)}${(i.cards||[]).length?'<br><span class="lack">挿したカードも一緒になくなる</span>':''}</p><button class="go2${smArm===i.u?' warn':''}" data-smgo="${i.u}">${smArm===i.u?'もう一度押すと分解する':'分解する'}</button>`;
  return`<p class="note">取り出す力：${EXTN[i.fx]||i.fx}<br><span class="lack">装備そのものはなくなる</span></p><button class="go2${smArm===i.u?' warn':''}" data-smgo="${i.u}">${smArm===i.u?'もう一度押すと取り出す':'力を取り出す'}</button>`};
 $('#smList').innerHTML=L.length?L.map(i=>`<button class="it${smSel===i.u?' open':''}${i.lock?' lockd':''}" data-sm-u="${i.u}"><span class="sl">${SLN(i.slot)}</span><span style="flex:1;min-width:0"><span class="nm" style="color:${RCL[i.rar]}">${esc(i.n)}</span><span class="ds">${eqd.has(i.u)?'【装備中】':''}${esc(desc(i))}</span></span><span class="tag">${smSel===i.u?'とじる':'えらぶ'}</span></button>`+(smSel===i.u?`<div class="acts">${act(i)}</div>`:'')).join(''):`<p class="note">${smMode==='ex'?'力を取り出せるユニーク装備を持っていない。':smMode==='re'?'付け直せる装備がない（名前の前に 鋭い・広い・強い・速い が付いた青い装備が対象）。':'分解できる装備がない。'}</p>`;
 $('#ext').innerHTML=S.ext.length?S.ext.map(k=>`<button class="pa${S.extOn===k?' on':''}" data-ext="${k}"><span class="ck">${S.extOn===k?'✓':''}</span><span><span class="nm">${EXTN[k]||k}</span></span></button>`).join(''):'<p class="note">まだ力を取り出していない。「力の抽出」でユニーク装備から取り出せる。</p>'}
function smithClick(b){const d=b.dataset;
 if(d.hq!==undefined){smHq=+d.hq;return 1}
 if(d.sm){smMode=d.sm;smSel=0;smArm=0;return 1}
 if(d.craft){const c=smHq?CRAFT.hq:CRAFT.n;if(!canPay(c))return 1;pay(c);const it=craftItem(d.craft,smHq);S.inv.push(it);SE.drop(1);toast(it.n+' を作った（持ち物に入れた）');save();return 1}
 if(d.ext){S.extOn=S.extOn===d.ext?'':d.ext;SE.pick();save();return 1}
 if(d.smU){const u=+d.smU;smSel=smSel===u?0:u;smArm=0;SE.pick();return 1}
 if(d.smgo){const it=find(+d.smgo);if(!it)return 1;
  if(smMode==='re'){if(S.mat.gem<3){toast('魔石が足りない');return 1}S.mat.gem-=3;reroll(it);SE.pick();toast(it.n+' になった')}
  else if(smMode==='sv'){if(it.lock)return 1;if(smArm!==it.u){smArm=it.u;return 1}const t=salvTxt(it);salvage(it);removeItem(it.u);smSel=0;smArm=0;noise(.15,.15,2500);toast('分解した（'+t+'）')}
  else if(smMode==='ex'){if(smArm!==it.u){smArm=it.u;return 1}S.ext.push(it.fx);if(!S.extOn)S.extOn=it.fx;removeItem(it.u);smSel=0;smArm=0;SE.pikon();toast('力を取り出した')}
  save();return 1}
 return 0}

/* ---------- カード ---------- */
let cSel='',cTgt=0;
function campCins(){const own=Object.keys(S.cards).filter(k=>S.cards[k]>0),slots=SLOTS.map(([s])=>find(S.eq[s])).filter(it=>it&&it.cs&&(it.cards||[]).length<it.cs);
 if(cSel&&!(S.cards[cSel]>0)){cSel='';cTgt=0}
 if(!own.length){$('#cins').innerHTML='<p class="note">挿せるカードを持っていない。</p>';return}
 let h=`<p class="step">① 挿すカードをえらぶ</p><div class="cchips">${own.map(k=>`<button class="${cSel===k?'sel':''}" data-csel="${k}"><b>${cardName(k)}</b>×${S.cards[k]}<small>${cardDesc(k)}</small></button>`).join('')}</div>`;
 if(cSel){h+=`<p class="step">② 挿す装備をえらぶ（付けている装備の、あいた◇）</p>`+(slots.length?slots.map(it=>`<button class="it${cTgt===it.u?' open':''}" data-ctgt="${it.u}"><span class="sl">${SLN(it.slot)}</span><span style="flex:1;min-width:0"><span class="nm" style="color:${RCL[it.rar]}">${esc(it.n)}</span><span class="ds">${esc(desc(it))}</span></span><span class="tag">◇${it.cs-(it.cards||[]).length}</span></button>`+(cTgt===it.u?`<div class="acts warnbox"><p><b>${cardName(cSel)}</b>（${cardDesc(cSel)}）を<br><b>${esc(it.n)}</b> に挿します。</p><p class="lack">挿したカードは外せません。装備を分解するとカードもなくなります。</p><div class="row2"><button class="go2" data-cok="1">挿す</button><button class="go2 ghost" data-cno="1">やめる</button></div></div>`:'')).join(''):'<p class="note">◇のあいた装備を付けていない。装備タブで◇のある装備を付けてから挿そう。</p>')}
 $('#cins').innerHTML=h}
function cardClick(b){const d=b.dataset;
 if(d.csel){cSel=cSel===d.csel?'':d.csel;cTgt=0;SE.pick();return 1}
 if(d.ctgt){cTgt=cTgt===+d.ctgt?0:+d.ctgt;SE.pick();return 1}
 if(d.cno){cTgt=0;return 1}
 if(d.cok){const it=find(cTgt);if(it&&S.cards[cSel]>0&&(it.cards||[]).length<it.cs){it.cards=(it.cards||[]).concat(cSel);S.cards[cSel]--;SE.lv();toast(cardName(cSel)+' を挿した');save()}cTgt=0;return 1}
 if(d.cview){showCard(d.cview,d.cb==='1');return 2}
 return 0}
/* カード帖：カードをタップすると、バトル中に出る絵で見られる */
function showCard(k,boss){const o=$('#cview'),W=118,H=164,cv=document.createElement('canvas'),sc=2.4;cv.width=W*sc;cv.height=H*sc;const x=cv.getContext('2d');x.scale(sc,sc);x.translate(W/2,H/2);cardFace(x,k,boss,W,H);
 o.innerHTML=`<div class="cvin${boss?' boss':''}"></div><p class="cvt">${cardName(k)}</p><p class="cvd">${boss?BCARD[k].d+'<br><span style="color:#ff9a9a">代償：'+BCARD[k].dd+'</span>':cardDesc(k)}</p><p class="cvd">${boss?'所持 '+(S.bcards[k]||0):'所持 '+(S.cards[k]||0)}　これまでに ${S.album[k]||0} 枚</p><p class="cvc">タップでとじる</p>`;o.querySelector('.cvin').appendChild(cv);o.hidden=false;SE.drop(2)}
document.addEventListener('click',e=>{if(e.target.closest('#cview')){$('#cview').hidden=true}});
function campAlbum(){$('#album').innerHTML=Object.keys(CARD).map(k=>S.album[k]?`<button class="acell" data-cview="${k}"><b>${cardName(k)}</b>${cardDesc(k)}<br><span class="cnt">所持 ${S.cards[k]||0}</span></button>`:`<div class="acell unk"><b>？？？</b>未発見</div>`).join('')+Object.keys(BCARD).map(k=>S.album[k]?`<button class="acell boss" data-cview="${k}" data-cb="1"><b>${cardName(k)}</b>${BCARD[k].d}</button>`:`<div class="acell boss unk"><b>？？？</b>ボスカード</div>`).join('')}

/* ---------- 仲間 ---------- */
const ALLYMAX=30;let alSel=0,alArm=0,alBulkArm=0;
const alStr=a=>a.lv*100+(a.lv>=a.cap?a.cap:0);
function dupList(){const keep={};for(const a of S.allies){const c=keep[a.t];if(!c||S.party.includes(a.id)&&!S.party.includes(c.id)||(S.party.includes(a.id)===S.party.includes(c.id)&&alStr(a)>alStr(c)))keep[a.t]=a}return S.allies.filter(a=>keep[a.t]!==a&&!S.party.includes(a.id)&&!a.fav)}
const relGain=a=>ET[a.t].boss?5:ET[a.t].metal?3:1;
function release(a){S.mat.soul+=relGain(a);const tot=Math.round(a.lv*a.lv*3);const P=S.party.map(id=>S.allies.find(q=>q.id===id)).filter(q=>q&&q.id!==a.id);
 for(const q of P){q.xp+=Math.round(tot/Math.max(1,P.length));while(q.lv<q.cap&&q.xp>=xpNeed(q.lv)){q.xp-=xpNeed(q.lv);q.lv++}if(q.lv>=q.cap)q.xp=0}
 S.allies=S.allies.filter(q=>q.id!==a.id);S.party=S.party.filter(id=>id!==a.id)}
function campAllies(){const L=S.allies.slice().sort((a,b)=>S.party.includes(b.id)-S.party.includes(a.id)||(b.fav?1:0)-(a.fav?1:0)||b.lv-a.lv);
 $('#allyCnt').innerHTML=`仲間 <b>${S.allies.length}</b> / ${ALLYMAX}${S.allies.length>=ALLYMAX?'　<span class="lack">いっぱい。これ以上は仲間にならない</span>':''}`;
 const dl=dupList();$('#alBulk').innerHTML=dl.length?`<button class="go2${alBulkArm?' warn':''}" data-albulk="1">${alBulkArm?'もう一度押すと '+dl.length+' 体と別れる':'同じ魔物は一番強い1体だけ残して、ほかの '+dl.length+' 体と別れる'}</button><p class="note">連れている仲間と、☆をつけた仲間は残る。別れると魂のかけらがもらえる。</p>`:'<p class="note">同じ魔物の重なりはない。</p>';
 $('#allies').innerHTML=L.length?L.map(a=>{const on=S.party.includes(a.id),sel=alSel===a.id;return`<button class="jobc alc${on?' sel':''}" data-alsel="${a.id}"><span class="pv" data-spr="${a.t}"></span><span style="flex:1"><span class="jn">${a.fav?'☆':''}${allyN(a.t)}<span class="jw">Lv${a.lv}</span></span><span class="jd">${a.lv>=a.cap?'成長の限界 Lv'+a.cap:'成長の限界 ？？？'}　${on?'連れていく':'待機'}${a.sk&&ASK[a.sk]?'　技：'+ASK[a.sk][0]:''}</span><span class="xpb"><i style="width:${a.lv>=a.cap?100:Math.round(a.xp/xpNeed(a.lv)*100)}%"></i></span></span></button>`+
  (sel?`<div class="acts"><button class="go2" data-alp="${a.id}">${on?'待機にする':S.party.length<PMAX()?'連れていく':'連れていく（いっぱい）'}</button><div class="row2"><button data-alfav="${a.id}">${a.fav?'☆を外す':'☆をつける（まとめて別れない）'}</button><button class="${alArm===a.id?'warn':''}" data-alrel="${a.id}">${alArm===a.id?'もう一度押すと別れる':'別れる（魂のかけら+'+relGain(a)+'）'}</button></div>${S.party.length&&!on?'<p class="note">別れると、育った分の経験が連れている仲間に分けられる。</p>':''}</div>`:'')}).join(''):'<p class="note">まだ仲間がいない。</p>';
 $('#allies').querySelectorAll('[data-spr]').forEach(el=>{const d=ET[el.dataset.spr],f=frame(d.s,d.p,3,.5),c=document.createElement('canvas');c.width=f.c.width;c.height=f.c.height;c.getContext('2d').drawImage(f.c,0,0);el.replaceWith(c)})}
function allyClick(b){const d=b.dataset;
 if(d.alsel){const id=+d.alsel;alSel=alSel===id?0:id;alArm=0;SE.pick();return 1}
 if(d.alp){const id=+d.alp,i=S.party.indexOf(id);if(i>=0)S.party.splice(i,1);else if(S.party.length<PMAX())S.party.push(id);else{SE.hurt();toast('連れていけるのは'+PMAX()+'体まで。先にだれかを待機にしよう');return 1}SE.pick();save();return 1}
 if(d.alfav){const a=S.allies.find(q=>q.id===+d.alfav);if(a){a.fav=a.fav?0:1;save();SE.pick()}return 1}
 if(d.alrel){const a=S.allies.find(q=>q.id===+d.alrel);if(!a)return 1;if(alArm!==a.id){alArm=a.id;return 1}release(a);alSel=0;alArm=0;SE.pick();toast(allyN(a.t)+' と別れた（魂のかけら+'+relGain(a)+'）');save();return 1}
 if(d.albulk){const L=dupList();if(!alBulkArm){alBulkArm=1;return 1}let g2=0;for(const a of L){g2+=relGain(a);release(a)}alBulkArm=0;save();toast(L.length+'体と別れた（魂のかけら+'+g2+'）');return 1}
 return 0}
const allyFull=()=>S.allies.length>=ALLYMAX;

/* 技の見本ではBGMを止めず、小さく流す */
function bgmLow(){if(S.bgmOff)return;bgm('camp');if(BGM.el)BGM.el.volume=.14}
