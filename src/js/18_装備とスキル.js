/* ---------- 武器の固有効果 ---------- */
// [キー, 名前, 説明（%vが数値）, 最小, 最大]。最小が0なら数値なし
const WTR={
 sword:[['reach','刃渡り','攻撃範囲+%v%',10,25],['wallx','衝撃','壁にぶつけたダメージ+%v%',25,70],['wave3','飛ぶ斬撃','3段目の斬撃が衝撃波になって飛ぶ',0,0]],
 staff:[['blastr','大爆発','爆発の範囲+%v%',15,35],['multi','双魔','魔法弾が1つ増える',0,0],['quick','高速詠唱','攻撃の間隔-%v%',8,18]],
 bow:[['bnc','跳弾','矢が壁で跳ね返る回数+1',0,0],['pierce','貫き','矢が敵を1体つらぬく',0,0],['quick','速射','攻撃の間隔-%v%',8,18]],
 fist:[['quick','速拳','攻撃の間隔-%v%',8,18],['ctrx','待ちの構え','反撃の受付+%v%',30,80],['kiaix','気の流れ','JUSTのたびにHPが%v回復',2,5]],
 whip:[['long','長鞭','鞭の長さ+%v%',15,40],['spin','旋鞭','振り回しのダメージ+%v%',40,100],['pull','絡め取り','当たった敵を手前に引き寄せる',0,0]],
 dagger:[['critx','急所突き','会心+%v%',5,12],['poison','毒刃','当てた敵が3秒間、毒で攻撃の%v%ずつ削られる',20,45],['throw','投げナイフ','3段目でナイフを3本投げる',0,0]],
 mace:[['knock','重撃','吹っ飛ばす力+%v%',20,50],['quake','地響き','3段目でまわりに衝撃波',0,0],['holy','祝福','JUSTの一撃で光の柱が落ちる',0,0]]};
function rollTrait(it,maxv){const L=WTR[it.wt];if(!L)return;const t0=L[RI(0,L.length-1)],t=t0[3]?t0.slice(0,3).concat(SCP(t0[3],t0[4])):t0;it.tr=[t[0],t[3]?(maxv?RVM(t[3],t[4]):RV(t[3],t[4])):1];if(t[3])it.trg=maxv?[Math.round((t[3]+t[4])/2),t[4]]:[t[3],t[4]]}
function wtr(k){const w=find(S.eq.weapon);return w&&w.tr&&w.tr[0]===k?w.tr[1]:0}
function trDesc(it){const t=(WTR[it.wt]||[]).find(q=>q[0]===it.tr[0]);return t?'◆'+t[1]+'：'+t[2].replace('%v',it.tr[1])+(S.showRg!==0&&it.trg?`［${it.trg[0]}〜${it.trg[1]}］`:''):''}
/* 防具の後ろにつく効果 */
const SFX=[['def','の守り',3,8],['hp','の生命',10,25],['luck','の幸運',10,30],['vamp','の吸血',1,3],['spd','の疾風',4,10]];
const ALTN={head:[['革の帽子','バンダナ','羽根の帽子'],['鉄の兜','狩人の頭巾','魔導の帽子'],['鋼の兜','竜の兜','星の冠']],body:[['布の服','旅人の服','皮のマント'],['革の鎧','鎖かたびら','魔導のローブ'],['鋼の鎧','竜の鱗鎧','星の衣']],hand:[['革の小手','布の手袋','皮の腕輪'],['鉄の小手','銀の腕輪','魔導の手袋'],['鋼の小手','竜の爪甲','星の腕輪']],feet:[['革の靴','わらじ','布の靴'],['鉄の靴','羽根の靴','魔導の靴'],['鋼の靴','竜の脚甲','星の靴']],ring:[['銅の指輪','石の指輪','貝の指輪'],['銀の指輪','月の指輪','炎の指輪'],['金の指輪','太陽の指輪','虹の指輪']],amulet:[['木の首飾り','骨の首飾り','貝の首飾り'],['銀の首飾り','月の首飾り','祈りの首飾り'],['金の首飾り','太陽の首飾り','虹の首飾り']]};
function dressItem(it,rar){if(it.slot==='weapon'){if(rar>=1||Math.random()<.25)rollTrait(it)}else{if(ALTN[it.slot]&&!it.set){const t=Math.max(0,BASE[it.slot].indexOf(it.n.replace(/^(鋭い|広い|強い|速い)/,'')));const nm=ALTN[it.slot][t][RI(0,2)];it.n=it.n.replace(BASE[it.slot][t],nm)}
 if(rar>=1&&Math.random()<.45){const a=SFX[RI(0,SFX.length-1)];const[lo,hi]=(a[0]==='hp'||a[0]==='vamp'?SCF:SCP)(a[2],a[3]);it[a[0]]=(it[a[0]]||0)+RV(lo,hi);addRg(it,a[0],lo,hi);it.n+=a[1]}}return it}
/* 毒 */
function updTraits(dt){for(const e of G.E){if(!e.ps||e.dead)continue;e.ps.t-=dt;e.ps.k-=dt;if(e.ps.k<=0){e.ps.k=.5;damage(e,e.ps.d,{src:'poison'});part(e.x,e.y-e.r,3,'#9be15d',50)}if(e.ps.t<=0)e.ps=null}}

/* ---------- まとめて処分 ---------- */
let bulkR=0,bulkArm=0;
const bulkList=()=>{const eqd=new Set(Object.values(S.eq));return S.inv.filter(i=>!eqd.has(i.u)&&!i.lock&&i.rar<=bulkR&&i.rar<3&&!(i.cards||[]).length)};
function bulkGain(L){const m={iron:0,gem:0,soul:0},b=S.mat;S.mat=m;L.forEach(salvage);S.mat=b;return m}
function campBulk(){const L=bulkList(),m=bulkGain(L);$('#bulkR').innerHTML=[['ふつうだけ',0],['青まで',1],['セットまで',2]].map(([n,r])=>`<button class="${bulkR===r?'sel':''}" data-bulk="${r}">${n}</button>`).join('');
 $('#bulkGo').textContent=bulkArm?`本当に${L.length}個を分解する`:`${L.length}個を分解（${Object.keys(m).filter(k=>m[k]).map(k=>MATN[k]+'+'+m[k]).join('・')||'素材なし'}）`;$('#bulkGo').disabled=!L.length;$('#bulkGo').classList.toggle('warn',!!bulkArm);
 $('#autoSv').textContent='持ち帰ったふつうの装備を自動で分解：'+(S.autoSv?'する':'しない')}
let eqMode='equip';
function bulkClick(b){const d=b.dataset;if(d.bulk!==undefined){bulkR=+d.bulk;bulkArm=0;return 1}
 if(b.id==='bulkGo'){if(!bulkArm){bulkArm=1;return 1}const L=bulkList();L.forEach(i=>{salvage(i);removeItem(i.u)});bulkArm=0;save();toast(L.length+'個を分解した');noise(.2,.15,2000);return 1}
 if(b.id==='autoSv'){S.autoSv=S.autoSv?0:1;save();return 1}
 if(b.id==='lockM'){eqMode=eqMode==='lock'?'equip':'lock';return 1}
 if(eqMode==='lock'&&d.eq){const it=find(+d.eq);if(it){it.lock=it.lock?0:1;save()}return 1}
 return 0}

/* ---------- スキルツリー ---------- */
// 技ごとの枝（威力・短縮・派生・極意）と、ジョブの基礎の枝
const TN={pow:{n:'威力',d:'技のダメージ+15%',max:3},cd:{n:'短縮',d:'待ち時間-10%',max:3},
 dbl:{n:'派生：二連',d:'0.4秒後にもう一度、威力60%で出る',max:1,par:'cd',pmax:3},big:{n:'派生：一撃',d:'威力+80%、待ち時間+30%',max:1,par:'pow',pmax:3},
 tri:{n:'極意：三連',d:'0.8秒後にもう一度（威力40%）',max:1,par:'dbl',ex:'junk'},junk:{n:'極意：循環',d:'この技で倒すと、もう一方の待ち時間-1秒',max:1,par:'dbl',ex:'tri'},
 tcrit:{n:'極意：必殺',d:'この技は必ず会心',max:1,par:'big',ex:'yoin'},yoin:{n:'極意：余韻',d:'使ったあと3秒、通常攻撃+40%',max:1,par:'big',ex:'tcrit'}};
const TB={hp:{n:'体力',d:'最大HP+6%',max:5},just:{n:'技量',d:'JUSTの受付+6%',max:3},crit:{n:'集中',d:'会心+2%',max:5},pk:{n:'ひらめき',d:'技を覚えていないとき、ひらめく確率+25%',max:2}};
const TORD=['pow','cd','dbl','big','tri','junk','tcrit','yoin'],BORD=['hp','just','crit','pk'];
function jtree(k){k=k||S.job;if(!k)return{};const j=S.jobs[k]||(S.jobs[k]={lv:1,xp:0});j.tr=j.tr||{};return j.tr}
function spTotal(k){k=k||S.job;const j=S.jobs[k];if(!j)return 0;return(j.lv-1)+(j.lv>=MASTER?3:0)}
function spUsed(k){const t=jtree(k);let n=0;for(const q in t)n+=t[q];return n}
const trk=(tech,node)=>(jtree()[tech+'.'+node]||0),trb=node=>(jtree()['b.'+node]||0);
function branchPts(tech){let n=0;for(const q of TORD)n+=trk(tech,q);return n}
function canBuy(tech,node){const D=tech==='b'?TB[node]:TN[node],cur=tech==='b'?trb(node):trk(tech,node);if(cur>=D.max)return'最大';if(spUsed()>=spTotal())return'ポイント不足';if(D.par&&trk(tech,D.par)<(D.pmax||1))return'「'+TN[D.par].n.replace(/^(派生|極意)：/,'')+'」'+(D.pmax?'が'+D.pmax+'で開く':'が必要');if(D.ex&&trk(tech,D.ex))return'どちらか1つ';return''}
let trTab=0;
function campTree(){const J=job(),sp=spTotal()-spUsed();$('#spN').textContent=sp;const tabs=tkEq().filter(Boolean).concat(['b']);if(trTab>=tabs.length)trTab=0;
 $('#trTabs').innerHTML=tabs.map((t,i)=>{const pts=t==='b'?BORD.reduce((a,q)=>a+trb(q),0)+trb('uatk')+trb('uhp'):branchPts(t);return`<button class="${trTab===i?'sel':''}" data-trt="${i}">${t==='b'?'基礎':TECH[t].n}<small>${pts}</small></button>`}).join('');
 const t=tabs[trTab],nodeB=(q,D,cur,x,y)=>{const why=canBuy(t,q);return`<button class="tn${cur?' on':''}${why&&!cur?' lk':''}" style="left:${x}%;top:${y}px" data-tn="${t}|${q}"><span class="tnn">${D.n.replace(/^(派生|極意)：/,'')}</span><span class="tnp">${'●'.repeat(cur)}${'○'.repeat(D.max-cur)}</span><span class="tnd">${D.d}</span>${why&&why!=='最大'&&why!=='ポイント不足'&&!cur?'<i>'+why+'</i>':''}</button>`};
 const L=(x1,y1,x2,y2,on)=>`<path d="M${x1} ${y1} L${x1} ${(y1+y2)/2} L${x2} ${(y1+y2)/2} L${x2} ${y2}" class="${on===2?'on':on?'av':''}"/>`;let h,svg,nodes;
 if(t!=='b'){const dl=trk(t,'dbl'),bg=trk(t,'big');h=440;
  const cB=(q,x,y)=>nodeB(q,TN[q],trk(t,q),x,y).replace('class="tn','class="tn ch');
  nodes=`<div class="hub">${TECH[t].n}</div>`+nodeB('pow',TN.pow,trk(t,'pow'),27,50)+nodeB('big',TN.big,bg,27,180)+cB('tcrit',12.75,310)+cB('yoin',37.25,310)+nodeB('cd',TN.cd,trk(t,'cd'),73,50)+nodeB('dbl',TN.dbl,dl,73,180)+cB('tri',62.75,310)+cB('junk',87.25,310);
  const st=q=>trk(t,q)?2:canBuy(t,q)===''||canBuy(t,q)==='ポイント不足'?1:0,V=(x,y1,y2,s)=>`<path d="M${x} ${y1} L${x} ${y2}" class="${s===2?'on':s?'av':''}"/>`,ch=(px,cx,cy,q)=>{const s=st(q);return`<path d="M${px} 280 L${px} ${cy} L${cx} ${cy}" class="${s===2?'on':s?'av':''}"/>`};
  svg=[L(50,30,27,50,st('pow')),L(50,30,73,50,st('cd')),V(27,150,180,st('big')),V(73,150,180,st('dbl')),L(27,280,12.75,310,st('tcrit')),L(27,280,37.25,310,st('yoin')),L(73,280,62.75,310,st('tri')),L(73,280,87.25,310,st('junk'))].sort((p,q)=>(p.includes('"on"')?2:p.includes('"av"')?1:0)-(q.includes('"on"')?2:q.includes('"av"')?1:0)).join('');
  if(!S.tech[t])nodes=`<p class="note tnote">この技はまだ覚えていない。ポイントは先に振っておける。</p>`+nodes}
 else{h=330;nodes=`<div class="hub">基礎</div>`+nodeB('hp',TB.hp,trb('hp'),27,70)+nodeB('just',TB.just,trb('just'),73,70)+nodeB('crit',TB.crit,trb('crit'),27,210)+nodeB('pk',TB.pk,trb('pk'),73,210);
  svg=L(50,38,27,70,trb('hp')?2:1)+L(50,38,73,70,trb('just')?2:1)+`<path d="M50 38 L50 190 L27 190 L27 210" class="${trb('crit')?'on':'av'}"/><path d="M50 190 L73 190 L73 210" class="${trb('pk')?'on':'av'}"/>`}
 campTU(t==='b');
 $('#tree').style.height=h+'px';$('#tree').innerHTML=`<svg viewBox="0 0 100 ${h}" preserveAspectRatio="none">${svg}</svg>`+nodes}
function treeClick(b){if(b.dataset.tus!==undefined){tuStep=+b.dataset.tus;return 1}if(b.dataset.tu){const f=spTotal()-spUsed(),n=tuStep?Math.min(tuStep,f):f;if(n<=0){toast('ポイント不足');return 1}const tr=jtree();tr['b.'+b.dataset.tu]=(tr['b.'+b.dataset.tu]||0)+n;save();calc();SE.pick();return 1}if(b.dataset.trt!==undefined){trTab=+b.dataset.trt;return 1}if(b.id==='trReset'){S.jobs[S.job].tr={};save();calc();toast('スキルポイントを振り直した');return 1}if(!b.dataset.tn)return 0;const[t,q]=b.dataset.tn.split('|');const why=canBuy(t,q);if(why){if(why!=='最大')toast(why);return 1}const tr=jtree();tr[t+'.'+q]=(tr[t+'.'+q]||0)+1;save();SE.pick();return 1}
function stepTrait(step){if(step!==2)return;const P=G.P;
 if(wtr('wave3')){G.SH.push({k:'pierce',wave:1,x:P.x,y:P.y,vx:Math.cos(P.face)*420,vy:Math.sin(P.face)*420,dmg:ST.atk*.9,bn:0,maxbn:0,life:.7,hit:new Set()})}
 if(wtr('throw')){for(let i=0;i<3;i++){const a=P.face+(i-1)*.2;G.SH.push({k:'arrow',nui:1,x:P.x,y:P.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,dmg:ST.atk*.6,launch:false,bn:0,maxbn:0,life:.8,hit:new Set()})}}
 if(wtr('quake')){G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.35,r:72});G.shake=Math.max(G.shake,5);for(const e of G.E){if(e.dead||e.fly)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<72+e.r){const an=Math.atan2(dy,dx);damage(e,ST.atk*.8,{kx:Math.cos(an)*380,ky:Math.sin(an)*380,launch:!e.d.boss,src:'shock'})}}}}

/* 鍛錬：上限なしで伸ばせる（余ったスキルポイントの行き先） */
const TU={uatk:{n:'鍛錬：力',d:'攻撃+0.4%',v:.004},uhp:{n:'鍛錬：体',d:'最大HP+0.4%',v:.004}};let tuStep=1;
function campTU(on){const o=$('#trU');if(!o)return;o.hidden=!on;if(!on)return;const f=spTotal()-spUsed();
 o.innerHTML=`<h3>鍛錬（上限なし）</h3><p class="note" style="margin:0 0 8px">余ったスキルポイントをいくらでも振れる。ジョブごとに別々。</p><div class="pgst"><span>1回に</span>${[[1,'+1'],[10,'+10'],[100,'+100'],[0,'残り全部']].map(([v,t])=>`<button data-tus="${v}" class="${tuStep===v?'sel':''}">${t}</button>`).join('')}</div><div class="pgw">${Object.keys(TU).map(k=>{const n=trb(k);return`<button class="pgb" data-tu="${k}"${f<=0?' disabled':''}><b>${TU[k].n.replace('鍛錬：','')}</b><span>${n}</span><small>${TU[k].d}／いま+${(n*TU[k].v*100).toFixed(1)}%</small></button>`}).join('')}</div>`}
/* 技を付け替えたら、外した技に振ったスキルポイントを、付けた技へそのまま移す（付けた技にも振ってあれば入れ替え） */
function trMigrate(){if(!S||!S.job||!S.jobs||!S.jobs[S.job]||!S.teq)return;const J=S.jobs[S.job],cur=(S.teq[S.job]||[]).slice(0,2);if(!J.tp){J.tp=cur.slice();return}const prev=J.tp;let ch=0;
 for(let i=0;i<2;i++){const o=prev[i],n=cur[i];if(!o||!n||o===n||cur.includes(o)||prev.includes(n))continue;const tr=jtree(),A={},B={};for(const q of TORD){if(tr[o+'.'+q])A[q]=tr[o+'.'+q];if(tr[n+'.'+q])B[q]=tr[n+'.'+q];delete tr[o+'.'+q];delete tr[n+'.'+q]}for(const q in A)tr[n+'.'+q]=A[q];for(const q in B)tr[o+'.'+q]=B[q];if(Object.keys(A).length)ch=1}
 J.tp=cur.slice();if(ch&&typeof toast==='function'&&typeof G!=='undefined'&&!G)toast('スキルポイントを付け替えた技へ移した')}
{const _c=calc;calc=function(){try{trMigrate()}catch(e){}return _c.apply(this,arguments)}}
{const _t=campTree;campTree=function(){try{trMigrate()}catch(e){}const r=_t.apply(this,arguments);try{renderWear()}catch(e){}return r}}
