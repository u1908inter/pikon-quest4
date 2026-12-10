/* ===== 拠点の使いやすさ：装備・鍛冶・カード・仲間 ===== */
const SLN=s=>SLOTS.find(q=>q[0]===s)[1];
const STK=[['atk','攻撃',''],['hp','HP',''],['crit','会心','%'],['area','範囲','%'],['spd','速さ','%'],['def','守り','%'],['luck','幸運','%']];
const canWear=it=>!(it.slot==='weapon'&&job().wt!=='any'&&wtOf(it)!==job().wt&&wtOf(it)!=='any');
function iScore(it){if(!it)return 0;return (it.atk||0)*2+(it.hp||0)*.5+(it.crit||0)*1.5+(it.area||0)*.6+(it.spd||0)*.8+(it.def||0)*1.2+(it.luck||0)*.3+(it.lg?25:0)+(it.fx?12:0)+(it.tr?8:0)+(it.set&&(!SET[it.set].job||SET[it.set].job===S.job)?10:0)+it.rar*3+(it.cards||[]).length*6+(it.tas||[]).reduce((s,a)=>s+(taPool().includes(a.k)?(a.t==='mod'?40:a.t==='dmg'?a.v*.3:a.v*.5):0),0)}
/* 付けている装備とくらべた差 */
function diffHtml(it){const cur=find(S.eq[it.slot]);if(cur&&cur.u===it.u)return'';const p=[];for(const[k,n,u]of STK){const d=(it[k]||0)-(cur?cur[k]||0:0);if(d)p.push(`<i class="${d>0?'up':'dn'}">${n}${d>0?'+':''}${d}${u}</i>`)}return p.length?`<span class="df">いまの装備より　${p.join(' ')}</span>`:`<span class="df">いまの装備と数値は同じ</span>`}
const salvTxt=it=>{const m={iron:0,gem:0,soul:0},b=S.mat;S.mat=m;salvage(it);S.mat=b;return Object.keys(m).filter(k=>m[k]).map(k=>MATN[k]+'+'+m[k]).join('・')};

/* ---------- 装備 ---------- */
let eqF='all',eqSort='rar',eqSel=0,eqShow=30,eqArm=0,eqJ='all';
/* 装備がどのジョブ向けか（武器の種類・◆の技・セット） */
const techOwner=k=>JK.find(j=>JOBS[j].techs&&JOBS[j].techs.includes(k));
function itemJobs(it){const s=new Set();if(it.slot==='weapon'&&it.wt&&it.wt!=='any')for(const j of JK)if(JOBS[j].wt===it.wt&&j!=='mono'&&j!=='hirame')s.add(j);if(it.tas)for(const a of it.tas){const j=techOwner(a.k);if(j)s.add(j)}if(it.set&&SET[it.set].job)s.add(SET[it.set].job);return s}
const forJob=(it,j)=>{const s=itemJobs(it);return j==='all'||(j==='any'?!s.size:s.has(j==='mine'?S.job:j))};
function campEq(){if(S.seenU===undefined)S.seenU=S.uid;campRec();campTA();
 $('#eq').innerHTML=SLOTS.map(([s,n])=>{const it=find(S.eq[s]);return`<div class="it eqrow${eqF===s?' on':''}"><button class="eqm" data-eqf="${s}"><span class="sl">${n}</span><span><span class="nm" style="color:${it?RCL[it.rar]:'#9a94a0'}">${it?esc(it.n):'なし'}</span><span class="ds">${it?esc(desc(it)):'タップで、付けられる装備を見る'}</span></span></button>${it?`<button class="tagb" data-un="${s}">外す</button>`:''}</div>`}).join('');
 const eqd=new Set(Object.values(S.eq)),all=S.inv.filter(i=>!eqd.has(i.u)),cnt=s=>all.filter(i=>s==='all'||i.slot===s).length;
 $('#eqFil').innerHTML=[['all','全部'],...SLOTS].map(([s,n])=>`<button class="${eqF===s?'sel':''}" data-eqf2="${s}">${n}<small>${cnt(s)}</small></button>`).join('');
 $('#rgT').textContent='数値の範囲を表示：'+(S.showRg!==0?'オン':'オフ');$('#rgT').className=S.showRg!==0?'sel':'';
 $('#eqSrt').innerHTML=[['rar','めずらしい順'],['pow','強い順'],['job','いまのジョブ向け順'],['new','新しい順']].map(([k,n])=>`<button class="${eqSort===k?'sel':''}" data-eqs="${k}">${n}</button>`).join('');
 const jc=j=>all.filter(i=>(eqF==='all'||i.slot===eqF)&&forJob(i,j)).length;
 $('#eqJob').innerHTML=[['all','全ジョブ'],['mine','いまのジョブ'],...JK.filter(j=>JOBS[j].techs&&JOBS[j].techs.length&&j!==S.job).map(j=>[j,JOBS[j].n]),['any','ジョブを問わない']].map(([k,n])=>{const c=jc(k);return c||k==='all'||k==='mine'?`<button class="${eqJ===k?'sel':''}" data-eqj="${k}">${n}<small>${c}</small></button>`:''}).join('');
 let L=all.filter(i=>(eqF==='all'||i.slot===eqF)&&forJob(i,eqJ));const sv=S.seenU||0;
 L.sort(eqSort==='job'?(a,b)=>(itemJobs(b).has(S.job)-itemJobs(a).has(S.job))||((b.tas?1:0)-(a.tas?1:0))||iScore(b)-iScore(a):eqSort==='new'?(a,b)=>b.u-a.u:eqSort==='pow'?(a,b)=>iScore(b)-iScore(a)||b.u-a.u:(a,b)=>b.rar-a.rar||iScore(b)-iScore(a));
 const nNew=all.filter(i=>i.u>sv).length;$('#eqNew').textContent=nNew?`新しく手に入れた装備が ${nNew} 個ある（NEW）`:'';
 $('#inv').innerHTML=L.length?L.slice(0,eqShow).map(i=>{const cur=find(S.eq[i.slot]),ok=canWear(i),better=ok&&iScore(i)>iScore(cur),sel=eqSel===i.u;
  return`<div class="it eqrow${i.lock?' lockd':''}${sel?' open':''}"><button class="eqm" data-isel="${i.u}"><span class="sl">${SLN(i.slot)}</span><span style="flex:1;min-width:0"><span class="nm" style="color:${RCL[i.rar]}">${i.u>sv?'<b class="new">NEW</b>':''}${better?'<b class="upb">↑ 強い</b>':''}${esc(i.n)}</span><span class="ds">${esc(desc(i))}</span>${diffHtml(i)}<span class="more">${sel?'▲ とじる':'▼ ロック・分解'}</span></span></button>${ok?`<button class="eqb" data-ieq="${i.u}">装備<br>する</button>`:'<span class="eqx">この<br>ジョブは<br>不可</span>'}</div>`+
  (sel?`<div class="acts"><div class="row2" style="margin-top:0"><button data-ilk="${i.u}">${i.lock?'ロックを外す':'ロックする（分解されなくなる）'}</button><button class="${eqArm===i.u?'warn':''}" data-isv="${i.u}"${i.lock?' disabled':''}>${i.lock?'ロック中は分解できない':eqArm===i.u?'もう一度押すと分解する':'分解する（'+salvTxt(i)+'）'}</button></div>${eqCardsH(i)}</div>`:'')}).join('')+(L.length>eqShow?`<button class="go2 ghost" data-more="1">もっと見る（あと${L.length-eqShow}個）</button>`:''):`<p class="note">${eqF==='all'?'まだ何も持っていない':'この部位の装備を持っていない'}</p>`}
function eqClick(b){const d=b.dataset;if(recClick(b))return 1;
 if(d.eqf||d.eqf2){const s=d.eqf||d.eqf2;eqF=d.eqf&&eqF===s?'all':s;eqSel=0;eqShow=30;eqArm=0;if(d.eqf)setTimeout(()=>{const t=$('#eqFil');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})},30);return 1}
 if(d.eqs){eqSort=d.eqs;eqShow=30;return 1}
 if(b.id==='rgT'){S.showRg=S.showRg===0?1:0;save();SE.pick();return 1}
 if(d.eqj){eqJ=d.eqj;eqShow=30;eqSel=0;return 1}
 if(d.more){eqShow+=30;return 1}
 if(d.isel){const u=+d.isel;eqSel=eqSel===u?0:u;eqArm=0;SE.pick();return 1}
 if(d.ieq){const it=find(+d.ieq);if(it&&canWear(it)){recUndo=null;S.eq[it.slot]=it.u;eqSel=0;save();SE.pick();toast(it.n+' を装備した')}return 1}
 if(d.ilk){const it=find(+d.ilk);if(it){it.lock=it.lock?0:1;save();SE.pick()}return 1}
 if(d.isv){const it=find(+d.isv);if(!it||it.lock)return 1;if(eqArm!==it.u){eqArm=it.u;return 1}const t=salvTxt(it);salvage(it);removeItem(it.u);eqSel=0;eqArm=0;noise(.15,.15,2500);save();toast('分解した（'+t+'）');return 1}
 return 0}

/* おすすめ装備：部位ごとに、いまのジョブで付けられるいちばん強い装備を選ぶ */
let recUndo=null;
/* おすすめの方針：バランス・攻撃・守り・会心・セット・◆技特化 */
const REC_M=[['bal','バランス'],['atk','攻撃'],['def','守り'],['crit','会心'],['set','セット']];
const recMode=()=>S.recM||'bal';
function taSc(it,k){let v=0;for(const a of it.tas||[])if(a.k===k)v+=a.t==='dmg'?Math.log(1+a.v/100)*100:a.t==='cd'?a.v*1.5:80;return v}
function recScore(it,m){if(!it)return 0;const st=k=>it[k]||0;
 if(m==='atk')return st('atk')*3+st('crit')*1.5+st('area')*.6+st('spd')*.4+tk().filter(Boolean).reduce((s,k)=>s+taSc(it,k)*.4,0)+(it.fx?10:0)+(it.tr?8:0);
 if(m==='def')return st('hp')*1.2+st('def')*4+st('vamp')*6+st('atk')*.5+st('spd')*.3;
 if(m==='crit')return st('crit')*4+st('atk')*1+st('area')*.3;
 if(m==='set')return iScore(it)+(it.set&&SET[it.set].job===S.job?80:0);
 if(m.startsWith('t:'))return taSc(it,m.slice(2))*1+iScore(it)*.12;
 return iScore(it)}
function recPlan(m){m=m||recMode();const plan={};for(const[s]of SLOTS){const cur=find(S.eq[s]);let best=cur,bs=recScore(cur,m);for(const it of S.inv)if(it.slot===s&&canWear(it)){const v=recScore(it,m);if(v>bs+1e-9){best=it;bs=v}}if(best&&(!cur||best.u!==cur.u))plan[s]=best}return plan}
/* 付け替えたらどう変わるか（実際に計算してみる） */
function recPreview(pl,m){const keep=Object.assign({},S.eq),b0={atk:ST.atk,hp:ST.hp,crit:ST.crit,def:ST.def||0},k=m.startsWith('t:')?m.slice(2):null,t0=k?taMul(k):0;for(const s in pl)S.eq[s]=pl[s].u;calc();const r={atk:[b0.atk,ST.atk],hp:[b0.hp,ST.hp],crit:[b0.crit,ST.crit],def:[b0.def,ST.def||0]};if(k)r.ta=[t0,taMul(k),hasMod(k)];S.eq=keep;calc();return r}
function campRec(){const m=recMode(),ks=[...new Set(tk().filter(Boolean).concat(taPool()))].filter(k=>TECH[k]&&(S.tech[k]||(!(typeof HIDN!=='undefined'&&HIDN[k])&&S.inv.some(it=>it.tas&&it.tas.some(a=>a.k===k)))));
 if(m.startsWith('t:')&&!ks.includes(m.slice(2)))S.recM='bal';
 const pl=recPlan(),n=Object.keys(pl).length,M=recMode();let pv='';
 if(n){const r=recPreview(pl,M),f=(a,b,u='')=>a===b?'':`<span>${a}${u}→<b class="${b>a?'up':'dn'}">${b}${u}</b></span>`;pv=`<p class="recpv">${M.startsWith('t:')?`<span>◆${TECH[M.slice(2)].n} ×${r.ta[0].toFixed(1)}→<b class="${r.ta[1]>r.ta[0]?'up':'dn'}">×${r.ta[1].toFixed(1)}</b>${r.ta[2]?'（形あり）':''}</span>`:''}${f(r.atk[0],r.atk[1])?'攻撃 '+f(r.atk[0],r.atk[1]):''}${f(r.hp[0],r.hp[1])?' HP '+f(r.hp[0],r.hp[1]):''}${f(r.crit[0],r.crit[1],'%')?' 会心 '+f(r.crit[0],r.crit[1],'%'):''}</p>`}
 $('#recBox').innerHTML=`<p class="step" style="margin:0 0 4px">おすすめの方針</p><div class="lay recm">${REC_M.map(([k,nm])=>`<button class="${M===k?'sel':''}" data-recm="${k}">${nm}</button>`).join('')}${ks.map(k=>`<button class="${M==='t:'+k?'sel':''} tk" data-recm="t:${k}">◆${TECH[k].n}</button>`).join('')}</div><button class="recb" data-rec="1"${n?'':' disabled'}>${n?'おすすめ装備にする（'+n+'か所が変わる）':'いまの装備がこの方針のおすすめどおり'}</button>${pv}${n?`<p class="note">${Object.keys(pl).map(s=>SLN(s)+'：'+esc(pl[s].n)).join('　')}</p>`:''}${recUndo?'<button class="go2 ghost" data-recundo="1">元の装備に戻す</button>':''}`}
function recClick(b){const d=b.dataset;
 if(d.recm){S.recM=d.recm;save();SE.pick();return 1}
 if(d.rec){const pl=recPlan();if(!Object.keys(pl).length)return 1;recUndo=Object.assign({},S.eq);for(const s in pl)S.eq[s]=pl[s].u;save();SE.lv();toast('おすすめ装備にした');return 1}
 if(d.recundo){if(recUndo){S.eq=Object.assign({},recUndo);recUndo=null;save();SE.pick();toast('元の装備に戻した')}return 1}
 return 0}

/* ---------- 鍛冶 ---------- */
let smSel=0,smArm=0;
const MATD={iron:'どの装備を分解しても出る',gem:'青い装備から出る',soul:'セット装備・ユニークから出る'};
/* 鍛冶の「やりたいこと」 */
let smView='craft';
const SMV=[['craft','装備を作る','素材で青い装備を1つ作る'],['sv','分解する','いらない装備を素材にもどす'],['re','効果を引き直す','鋭い・広い・強い・速いを引き直す'],['ta','◆技を付け替える','◆の効果を別の技に移す'],['ex','力を取り出す','ユニークや伝説から力を抜き出す'],['wear','力を身にまとう','取り出した力の付け外し'],['shop','行商人','素材で装備の箱を買う']];
function smCount(v){const eqd=new Set(Object.values(S.eq));if(v==='sv')return S.inv.filter(i=>!eqd.has(i.u)).length+'個';if(v==='re')return S.inv.filter(i=>i.af).length+'個';if(v==='ta')return S.inv.filter(i=>i.tas).length+'個';if(v==='ex')return S.inv.filter(i=>(i.fx&&!S.ext.includes(i.fx))||(i.tas&&i.tas.some(a=>a.t==='mod'&&!(S.tmods||[]).includes(a.k)))).length+'個';if(v==='wear')return'力'+S.ext.length+'・形'+(S.tmods||[]).length;if(v==='craft')return canPay(smHq?CRAFT.hq:CRAFT.n)?'作れる':'素材が足りない';return''}
function campSmith(){const m=S.mat;
 $('#smView').innerHTML=SMV.map(([k,n,d])=>`<button class="${smView===k?'sel':''}" data-smv="${k}"><b>${n}</b><small>${d}</small><i>${smCount(k)}</i></button>`).join('');
 const lst=['sv','re','ta','ex'].includes(smView);if(lst)smMode=smView;$('#pvCraft').hidden=smView!=='craft';$('#pvList').hidden=!lst;$('#pvWear').hidden=smView!=='wear';$('#pvShop').hidden=smView!=='shop';
 if(lst){const v=SMV.find(q=>q[0]===smView);$('#smHead').textContent=v[1];$('#smStep').textContent=smView==='sv'?'1つずつ分解する：装備をえらぶ → 下の「分解する」を押す':'装備をえらぶ → 下に出るボタンで実行'}
 $('#mat').innerHTML=Object.keys(MATN).map(k=>`<span>${MATN[k]} <b>${m[k]}</b><small>${MATD[k]}</small></span>`).join('');
 const c=smHq?CRAFT.hq:CRAFT.n,ok=canPay(c);
 $('#craftC').innerHTML=`<button class="${smHq?'':'sel'}" data-hq="0">ふつう</button><button class="${smHq?'sel':''}" data-hq="1">上質</button>`;
 $('#craftN').innerHTML=`<b>${smHq?'上質':'ふつう'}</b>：青い装備を1つ作る。${smHq?'効果はかならず最大、◇は2つ以上。':'効果と◇の数はランダム。'}<br>必要な素材　${Object.keys(c).map(k=>`<span class="${m[k]>=c[k]?'':'lack'}">${MATN[k]} ${m[k]}/${c[k]}</span>`).join('　')}${ok?'':'<br><span class="lack">素材が足りない。いらない装備を分解すると集まる。</span>'}`;
 $('#craft').innerHTML=SLOTS.map(([s,n])=>`<button data-craft="${s}"${ok?'':' disabled'}>${n}</button>`).join('');
 $('#smMode').innerHTML=Object.keys(SMM).map(k=>`<button class="${smMode===k?'sel':''}" data-sm="${k}">${SMM[k][0]}</button>`).join('');$('#smNote').textContent=SMM[smMode][1];
 $('#bulkBox').hidden=smMode!=='sv';
 const eqd=new Set(Object.values(S.eq));let L=S.inv.slice();if(smMode==='re')L=L.filter(i=>i.af);if(smMode==='sv')L=L.filter(i=>!eqd.has(i.u));if(smMode==='ta')L=L.filter(i=>i.tas);if(smMode==='ex')L=L.filter(i=>(i.fx&&!S.ext.includes(i.fx))||(i.tas&&i.tas.some(a=>a.t==='mod'&&!(S.tmods||[]).includes(a.k))));L.sort((a,b)=>eqd.has(b.u)-eqd.has(a.u)||b.rar-a.rar||b.u-a.u);L=L.slice(0,60);
 const act=i=>{if(smMode==='re'){const a=AFX.find(q=>q[0]===i.af);return`<p class="note">いまの効果：<b>${a[1]}</b>（${STK.find(q=>q[0]===i.af)[1]}+${i.afv}）→ 鋭い・広い・強い・速い のどれかに引き直す。<br>魔石3を使う（持っている魔石 ${S.mat.gem}）</p><button class="go2" data-smgo="${i.u}"${S.mat.gem<3?' disabled':''}>${S.mat.gem<3?'魔石が足りない':'引き直す'}</button>`}
  if(smMode==='sv')return i.lock?`<p class="note">ロック中なので分解できない。装備タブでロックを外せる。</p>`:`<p class="note">もらえる素材：${salvTxt(i)}${(i.cards||[]).length?'<br><span class="lack">挿したカードも一緒になくなる</span>':''}</p><button class="go2${smArm===i.u?' warn':''}" data-smgo="${i.u}">${smArm===i.u?'もう一度押すと分解する':'分解する'}</button>`;
  if(smMode==='ta'){const cur=i.tas[0].k,P=taPool().filter(k=>k!==cur);return`<p class="note">いまの効果：${i.tas.map(taDesc).join('　')}<br>付け直す先の技をえらぶ（魔石5を使う。持っている魔石 ${S.mat.gem}）</p><div class="dbgt">${P.map(k=>`<button data-smta="${i.u}:${k}"${S.mat.gem<5?' disabled':''}>→ ${tkN(k)}</button>`).join('')}</div>`}
  const md=i.tas&&i.tas.find(a=>a.t==='mod'&&!(S.tmods||[]).includes(a.k));if(md&&!(i.fx&&!S.ext.includes(i.fx)))return`<p class="note">取り出す形：${taDesc(md)}<br><span class="lack">装備そのものはなくなる${eqd.has(i.u)?'（いま装備しているので、外れる）':''}</span></p><button class="go2${smArm===i.u?' warn':''}" data-smgo="${i.u}">${smArm===i.u?'もう一度押すと取り出す':'技の形を取り出す'}</button>`;
  return`<p class="note">取り出す力：${EXTN[i.fx]||i.fx}<br><span class="lack">装備そのものはなくなる${eqd.has(i.u)?'（いま装備しているので、外れる）':''}</span></p><button class="go2${smArm===i.u?' warn':''}" data-smgo="${i.u}">${smArm===i.u?'もう一度押すと取り出す':'力を取り出す'}</button>`};
 $('#smList').innerHTML=L.length?L.map(i=>`<button class="it${smSel===i.u?' open':''}${i.lock?' lockd':''}${eqd.has(i.u)?' eqon':''}" data-sm-u="${i.u}"><span class="sl">${SLN(i.slot)}</span><span style="flex:1;min-width:0">${eqd.has(i.u)?'<span class="eqb">装備中</span>':''}<span class="nm" style="color:${RCL[i.rar]}">${esc(i.n)}</span><span class="ds">${esc(desc(i))}</span></span><span class="tag">${smSel===i.u?'とじる':'えらぶ'}</span></button>`+(smSel===i.u?`<div class="acts">${act(i)}</div>`:'')).join(''):`<p class="note">${smMode==='ex'?'力を取り出せるユニーク装備や、技の形がついた伝説の装備を持っていない。':smMode==='ta'?'◆技の効果がついた装備を持っていない。':smMode==='re'?'付け直せる装備がない（名前の前に 鋭い・広い・強い・速い が付いた青い装備が対象）。':'分解できる装備がない。'}</p>`;
 renderWear()}
function smithClick(b){const d=b.dataset;
 if(d.smv){smView=d.smv;smSel=0;smArm=0;SE.pick();setTimeout(()=>{const t=$('#smPanel');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})},40);return 1}
 if(d.hq!==undefined){smHq=+d.hq;return 1}
 if(d.sm){smMode=d.sm;smSel=0;smArm=0;return 1}
 if(d.craft){const c=smHq?CRAFT.hq:CRAFT.n;if(!canPay(c))return 1;pay(c);const it=craftItem(d.craft,smHq);S.inv.push(it);SE.drop(1);toast(it.n+' を作った（持ち物に入れた）');save();return 1}
 if(d.ext){S.extOn=S.extOn===d.ext?'':d.ext;SE.pick();save();return 1}
 if(d.tmod){S.tmodOn=S.tmodOn===d.tmod?'':d.tmod;calc();SE.pick();save();return 1}
 if(d.smta){const[u,k]=d.smta.split(':'),it=find(+u);if(!it||S.mat.gem<5)return 1;S.mat.gem-=5;for(const a of it.tas){a.k=k;if(a.t==='dmg'&&TA_NODMG.has(k)){a.t='cd';a.v=Math.min(40,Math.round(a.v*.3))}}calc();SE.pikon();toast('◆'+TECH[k].n+' に付け直した');save();return 1}
 if(d.smU){const u=+d.smU;smSel=smSel===u?0:u;smArm=0;SE.pick();return 1}
 if(d.smgo){const it=find(+d.smgo);if(!it)return 1;
  if(smMode==='re'){if(S.mat.gem<3){toast('魔石が足りない');return 1}S.mat.gem-=3;reroll(it);SE.pick();toast(it.n+' になった')}
  else if(smMode==='sv'){if(it.lock)return 1;if(smArm!==it.u){smArm=it.u;return 1}const t=salvTxt(it);salvage(it);removeItem(it.u);smSel=0;smArm=0;noise(.15,.15,2500);toast('分解した（'+t+'）')}
  else if(smMode==='ex'){if(smArm!==it.u){smArm=it.u;return 1}const md=it.tas&&it.tas.find(a=>a.t==='mod'&&!(S.tmods||[]).includes(a.k));if(md&&!(it.fx&&!S.ext.includes(it.fx))){S.tmods=(S.tmods||[]).concat(md.k);if(!S.tmodOn)S.tmodOn=md.k;removeItem(it.u);calc();smSel=0;smArm=0;SE.pikon();toast('技の形を取り出した');save();return 1}S.ext.push(it.fx);if(!S.extOn)S.extOn=it.fx;removeItem(it.u);smSel=0;smArm=0;SE.pikon();toast('力を取り出した')}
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

/* ---------- 仲間の合体 ---------- */
/* 同じ魔物どうしで合体すると＋が1つ増え（攻撃・HP+3%）、成長の上限も+3。まれに合体事故で一つ上の格に化ける */
const FUSE_ACC=1/40;
const FUSE_UP=(()=>{const m={},ks=Object.keys(ET);let g=[],el=null;for(const k of ks){const d=ET[k];if(d.metal||k==='dummy'||k==='maou')continue;if(d.boss){for(const q of g)m[q]=el||k;if(el)m[el]=k;g=[];el=null}else if(d.elite)el=k;else g.push(k)}return m})();
const anm=a=>allyN(a.t)+(a.plus?'+'+a.plus:'');
function fuseMats(a){return S.allies.filter(q=>q.t===a.t&&q.id!==a.id&&!S.party.includes(q.id)&&!q.fav).sort((x,y)=>alStr(x)-alStr(y))}
function fuse(a,m){a.plus=(a.plus||0)+1+(m.plus||0);a.cap=Math.min(99,a.cap+3);if(m.lv>a.lv){a.lv=m.lv;a.xp=0}if(a.lv>=a.cap)a.xp=0;if(m.sk&&!a.sk)a.sk=m.sk;S.allies=S.allies.filter(q=>q.id!==m.id);S.party=S.party.filter(id=>id!==m.id);
 const up=FUSE_UP[a.t];if(up&&Math.random()<FUSE_ACC*(hasP('kizuna')?1.5:1)){const old=allyN(a.t);a.t=up;a.cap=Math.max(a.cap,ET[up].boss?40:25);return old}return''}
function fuseShow(a,acc){if(acc){SE.pikon();G0banner('合体事故！',acc+' が '+allyN(a.t)+' に化けた！')}else{SE.lv();toast(anm(a)+' になった（攻撃・HP+3%、成長の上限+3）')}}
function G0banner(a,b){const o=$('#fuseBan');o.innerHTML=`<p class="fb1">${a}</p><p class="fb2">${b}</p><p class="cvc">タップでとじる</p>`;o.hidden=false}
document.addEventListener('click',e=>{if(e.target.closest('#fuseBan'))$('#fuseBan').hidden=true});
function fuseKeepers(){const by={};for(const a of S.allies){(by[a.t]=by[a.t]||[]).push(a)}const out=[];for(const t in by){const L=by[t];if(L.length<2)continue;const keep=L.slice().sort((x,y)=>(S.party.includes(y.id)-S.party.includes(x.id))||((y.fav?1:0)-(x.fav?1:0))||alStr(y)-alStr(x)||(y.plus||0)-(x.plus||0))[0];const mats=fuseMats(keep);if(mats.length)out.push([keep,mats])}return out}

/* ---------- 仲間：手元と牧場 ---------- */
/* 仲間とは別れない。手元に置ききれない仲間は牧場でのんびり暮らし、出撃のたびに素材を集めてきてくれる */
let alSel=0,alBulkArm=0,ranchOpen=0;
const alStr=a=>a.lv*100+(a.lv>=a.cap?a.cap:0),inRanch=a=>!!a.ranch,handL=()=>S.allies.filter(a=>!a.ranch),ranchL=()=>S.allies.filter(a=>a.ranch);
function toRanch(a){a.ranch=1;S.party=S.party.filter(id=>id!==a.id)}
function ranchGift(){if(!G||G.sp==='preview')return'';const n=ranchL().length;if(!n)return'';const m={iron:Math.ceil(n/3),gem:Math.floor(n/6),soul:Math.floor(n/12)};const t=Object.keys(m).filter(k=>m[k]).map(k=>{S.mat[k]+=m[k];return MATN[k]+'+'+m[k]}).join('・');return'牧場のなかまが '+t+' を集めてきてくれた'}
function sprCv(t){const d=ET[t],f=frame(d.s,d.p,3,.5),c=document.createElement('canvas');c.width=f.c.width;c.height=f.c.height;c.getContext('2d').drawImage(f.c,0,0);return c}
function campAllies(){const H=handL().sort((a,b)=>S.party.includes(b.id)-S.party.includes(a.id)||(b.fav?1:0)-(a.fav?1:0)||b.lv-a.lv),R=ranchL().sort((a,b)=>b.lv-a.lv);
 $('#allyCnt').innerHTML=`手元 <b>${H.length}</b> 体　牧場 <b>${R.length}</b> 体`;
 const fk=fuseKeepers(),fn=fk.reduce((s,x)=>s+x[1].length,0);$('#alBulk').innerHTML=fn?`<button class="go2${alBulkArm?' warn':''}" data-albulk="1">${alBulkArm?'もう一度押すと '+fn+' 回合体する':'まとめて合体（同じ魔物を一番強い1体に合体、'+fn+'回）'}</button><p class="note">牧場の仲間も素材になる。連れている仲間と☆をつけた仲間は素材にしない。合体すると＋が増え（攻撃・HP+3%）、成長の上限も+3。まれに合体事故で、一つ上の格の魔物に化ける。</p>`:'';
 $('#allies').innerHTML=H.length?H.map(a=>{const on=S.party.includes(a.id),sel=alSel===a.id;return`<button class="jobc alc${on?' sel':''}" data-alsel="${a.id}"><span class="pv" data-spr="${a.t}"></span><span style="flex:1;min-width:0"><span class="jn${(anm(a)+(a.fav?'☆':'')).length>8?' lg':''}">${a.fav?'☆':''}${anm(a)}<span class="jw">Lv${a.lv}</span></span><span class="jd">${a.lv>=a.cap?'成長の限界 Lv'+a.cap:'成長の限界 ？？？'}　${on?'連れていく':'待機'}${a.sk&&ASK[a.sk]?'　技：'+ASK[a.sk][0]:''}</span><span class="xpb"><i style="width:${a.lv>=a.cap?100:Math.round(a.xp/xpNeed(a.lv)*100)}%"></i></span></span></button>`+
  (sel?`<div class="acts">${!on&&S.party.length>=PMAX()?`<p class="note" style="margin:0 0 4px">連れていける仲間がいっぱい。だれと入れ替える？</p><div class="row2" style="margin-top:0">${S.party.map(id=>S.allies.find(q=>q.id===id)).filter(Boolean).map(q=>`<button class="swp" data-alswap="${a.id}:${q.id}">${anm(q)} Lv${q.lv}<small>と入れ替える</small></button>`).join('')}</div>`:`<button class="go2" data-alp="${a.id}">${on?'待機にする':'連れていく'}</button>`}<div class="row2"><button data-alfav="${a.id}">${a.fav?'☆を外す':'☆をつける（合体の素材にしない）'}</button><button data-alr="${a.id}">牧場でのんびりさせる</button></div>${(()=>{const ms=fuseMats(a);return ms.length?`<button class="go2 fuse" data-alfuse="${a.id}">合体する（素材：${anm(ms[0])} Lv${ms[0].lv}${ms.length>1?'　ほか'+(ms.length-1)+'体いる':''}）</button>`:`<p class="note">同じ魔物の仲間がもう1体いると、合体できる。</p>`})()}</div>`:'')}).join(''):'<p class="note">手元に仲間がいない。</p>';
 $('#allies').querySelectorAll('[data-spr]').forEach(el=>el.replaceWith(sprCv(el.dataset.spr)));
 $('#ranch').innerHTML=`<button class="ranchH" data-ranch="1"><span>🌿 牧場（${R.length}体）</span><small>${ranchOpen?'▲ とじる':'▼ ひらく'}</small></button><p class="note">牧場の仲間はのんびり暮らしながら、出撃のたびに素材を集めてきてくれる（3体ごとに鉄くず+1、6体ごとに魔石+1、12体ごとに魂のかけら+1）。いつでも手元に呼び戻せる。</p>`+
  (ranchOpen?(R.length?`<div class="ranchL">${R.map(a=>`<button class="rc${alSel===a.id?' sel':''}" data-alsel="${a.id}"><span class="pv" data-spr="${a.t}"></span><b>${anm(a)}</b><small>Lv${a.lv}</small></button>`).join('')}</div>`+(R.some(a=>a.id===alSel)?`<button class="go2" data-alback="${alSel}">${anm(R.find(a=>a.id===alSel))} を手元に呼び戻す</button>`:''):'<p class="note">まだだれもいない。</p>'):'');
 $('#ranch').querySelectorAll('[data-spr]').forEach(el=>el.replaceWith(sprCv(el.dataset.spr)))}
function allyClick(b){const d=b.dataset;
 if(d.ranch){ranchOpen=ranchOpen?0:1;return 1}
 if(d.alsel){const id=+d.alsel;alSel=alSel===id?0:id;SE.pick();return 1}
 if(d.alp){const id=+d.alp,i=S.party.indexOf(id);if(i>=0)S.party.splice(i,1);else if(S.party.length<PMAX())S.party.push(id);else{SE.hurt();toast('連れていけるのは'+PMAX()+'体まで。先にだれかを待機にしよう');return 1}SE.pick();save();return 1}
 if(d.alswap){const[a,b]=d.alswap.split(':').map(Number),i=S.party.indexOf(b);if(i>=0&&!S.party.includes(a)){S.party[i]=a;const A=S.allies.find(q=>q.id===a);if(A&&A.ranch)A.ranch=0;SE.pick();save();toast(anm(S.allies.find(q=>q.id===a))+' を連れていく');alSel=0}return 1}
 if(d.alfav){const a=S.allies.find(q=>q.id===+d.alfav);if(a){a.fav=a.fav?0:1;save();SE.pick()}return 1}
 if(d.alr){const a=S.allies.find(q=>q.id===+d.alr);if(a){toRanch(a);alSel=0;save();SE.pick();toast(allyN(a.t)+' は牧場でのんびり暮らすことになった')}return 1}
 if(d.alback){const a=S.allies.find(q=>q.id===+d.alback);if(a){a.ranch=0;alSel=0;save();SE.lv();toast(allyN(a.t)+' が手元にもどってきた')}return 1}
 if(d.alfuse){const a=S.allies.find(q=>q.id===+d.alfuse);if(!a)return 1;const m=fuseMats(a)[0];if(!m)return 1;const acc=fuse(a,m);save();fuseShow(a,acc);return 1}
 if(d.albulk){if(!alBulkArm){alBulkArm=1;return 1}alBulkArm=0;let n=0,accs=[];for(let guard=0;guard<500;guard++){const fk=fuseKeepers();if(!fk.length)break;const[a,ms]=fk[0];const acc=fuse(a,ms[0]);n++;if(acc)accs.push(acc+' → '+allyN(a.t))}save();if(accs.length){SE.pikon();G0banner('合体事故！',accs.join('<br>')+'<br>（ほかに合わせて '+n+' 回合体した）')}else{SE.lv();toast(n+' 回合体した')}return 1}
 return 0}
const allyFull=()=>false;

/* 技の見本ではBGMを止めず、小さく流す */
function bgmLow(){if(S.bgmOff)return;bgm('camp');if(BGM.el)BGM.el.volume=bgmVol()*.31}

/* デバッグ：全ジョブの技を見本で見る */
let dbgJ='';
function campDbgTech(){const o=$('#dbgTech');if(!o)return;o.innerHTML=`<div class="lay">${JK.map(j=>`<button class="${dbgJ===j?'sel':''}" data-dbgj="${j}" style="padding:0 8px;font-size:12px">${JOBS[j].n}</button>`).join('')}</div>`+(dbgJ?`<div class="dbgt">${[...JOBS[dbgJ].techs.filter((k,i,a)=>a.indexOf(k)===i),'__chg'].map(k=>k==='__chg'?`<button data-dbgv="__chg:${dbgJ}">ため攻撃</button>`:`<button data-dbgv="${k}">${TECH[k].n}${S.tech[k]?'':'<small>未</small>'}</button>`).join('')}</div>`:'')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dbgj],[data-dbgv]');if(!b)return;e.stopPropagation();if(b.dataset.dbgj){dbgJ=dbgJ===b.dataset.dbgj?'':b.dataset.dbgj;campDbgTech();return}const v=b.dataset.dbgv;au();if(v.startsWith('__chg:')){const j0=S.job;S.job=v.slice(6);calc();startPreview('__chg');PV.keep.job=j0}else startPreview(v)},true);

/* 身にまとう力（鍛冶タブとスキルタブの両方に出す） */
function wearH(){const tm=S.tmods||[],on=' <span class="eqb">使用中</span>';
 const T=tm.length?tm.map(k=>`<button class="pa${S.tmodOn===k?' on':''}" data-tmod="${k}"><span class="ck">${S.tmodOn===k?'✓':''}</span><span><span class="nm">◆${tkN(k)}${S.tmodOn===k?on:''}</span><span class="ds">${modOf(k).d}</span></span></button>`).join(''):'<p class="note">まだ技の形を取り出していない。鍛冶の「力を取り出す」で、技の形がついた伝説の装備から取り出せる。</p>';
 const E=S.ext.length?S.ext.map(k=>`<button class="pa${S.extOn===k?' on':''}" data-ext="${k}"><span class="ck">${S.extOn===k?'✓':''}</span><span><span class="nm">${EXTN[k]||k}${S.extOn===k?on:''}</span></span></button>`).join(''):'<p class="note">まだ力を取り出していない。鍛冶の「力を取り出す」でユニーク装備から取り出せる。</p>';
 return{T,E}}
function renderWear(){const w=wearH();for(const[id,v]of[['ext',w.E],['extT',w.T],['extS',w.E],['extTS',w.T]]){const o=document.getElementById(id);if(o)o.innerHTML=v}const box=document.getElementById('wearS');if(box)box.hidden=!(S.ext.length||(S.tmods||[]).length)}
