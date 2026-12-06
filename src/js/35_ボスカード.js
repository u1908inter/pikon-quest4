/* ===== ボスカードは装備に挿して使う（1つの装備に1枚。効くのは付けている装備の1枚だけ） ===== */
function activeBC(){for(const[sl]of SLOTS){const it=find(S.eq[sl]);if(it&&it.bc&&BCARD[it.bc])return it.bc}return''}
let bSel='',bTgt=0;
function campCards(){const own=Object.keys(S.bcards).filter(k=>S.bcards[k]>0),eqs=SLOTS.map(([s])=>find(S.eq[s])).filter(Boolean),act=activeBC(),actIt=eqs.find(i=>i.bc===act);
 if(bSel&&!(S.bcards[bSel]>0)){bSel='';bTgt=0}
 let h=act?`<p class="bcnow">いま効いているボスカード：<b>${cardName(act)}</b>（${esc(actIt.n)}）<br><small>${BCARD[act].d}／<span style="color:#d04040">代償：${BCARD[act].dd}</span></small></p>`:'<p class="note" style="margin:0 0 6px">いま効いているボスカードはない。</p>';
 h+=own.length?`<p class="step">① 挿すボスカードをえらぶ</p><div class="cchips">${own.map(k=>`<button class="${bSel===k?'sel':''} bcc" data-bsel="${k}"><b>${cardName(k)}</b>×${S.bcards[k]}<small>${BCARD[k].d}<br><span style="color:#d04040">代償：${BCARD[k].dd}</span></small></button>`).join('')}</div>`:'<p class="note">挿せるボスカードを持っていない。ボスがごくまれに落とす。</p>';
 if(bSel){h+=`<p class="step">② 挿す装備をえらぶ（付けている装備）</p>`+(eqs.length?eqs.map(it=>`<button class="it${bTgt===it.u?' open':''}" data-btgt="${it.u}"><span class="sl">${SLN(it.slot)}</span><span style="flex:1;min-width:0"><span class="nm" style="color:${RCL[it.rar]}">${esc(it.n)}</span><span class="ds">${esc(desc(it))}</span></span><span class="tag">${it.bc?'ボス済':'あき'}</span></button>`+(bTgt===it.u?`<div class="acts warnbox"><p><b>${cardName(bSel)}</b>を<br><b>${esc(it.n)}</b> に挿します。</p><p class="lack">挿したボスカードは外せません。装備を分解するとカードもなくなります。${it.bc?'<br>この装備の '+cardName(it.bc)+' は消えます。':''}${act&&actIt!==it?'<br>ほかの装備の '+cardName(act)+' と同時には効きません（武器→手→頭→体→足の順で先のものだけ効く）。':''}</p><div class="row2"><button class="go2" data-bok="1">挿す</button><button class="go2 ghost" data-bno="1">やめる</button></div></div>`:'')).join(''):'<p class="note">装備を付けていない。</p>')}
 $('#bcard').innerHTML=h;campCins();campAlbum()}
document.addEventListener('click',e=>{const b=e.target.closest('#bcard button');if(!b)return;const d=b.dataset;e.stopPropagation();au();
 if(d.bsel){bSel=bSel===d.bsel?'':d.bsel;bTgt=0;SE.pick()}
 else if(d.btgt){bTgt=bTgt===+d.btgt?0:+d.btgt;SE.pick()}
 else if(d.bno){bTgt=0}
 else if(d.bok){const it=find(bTgt);if(it&&S.bcards[bSel]>0){it.bc=bSel;S.bcards[bSel]--;SE.lv();toast(cardName(bSel)+' を挿した');save()}bTgt=0;bSel=''}
 camp()},true);
/* ---------- 装備画面から、えらんだ装備にカードを挿す ---------- */
let eqCard=0,eqCArm='';
function eqCardsH(i){const free=(i.cs||0)-(i.cards||[]).length,own=Object.keys(S.cards).filter(k=>S.cards[k]>0),bown=Object.keys(S.bcards).filter(k=>S.bcards[k]>0);if(!(free>0&&own.length)&&!bown.length)return'';
 let h=`<div class="row2"><button class="eqcb${eqCard===i.u?' sel':''}" data-eqcard="${i.u}">${eqCard===i.u?'カードをとじる':'カードを挿す'+(free>0?'（◇あと'+free+'）':'')}</button></div>`;if(eqCard!==i.u)return h;
 h+='<div class="eqcards">';
 if(free>0&&own.length)h+=`<p class="step">カード（◇に挿す）</p><div class="cchips">${own.map(k=>{const a=eqCArm===i.u+':c:'+k;return`<button class="${a?'warn':''}" data-eqc="${i.u}:c:${k}"><b>${a?'もう一度押すと挿す':cardName(k)}</b>×${S.cards[k]}<small>${cardDesc(k)}</small></button>`}).join('')}</div>`;
 else if(own.length)h+='<p class="note">この装備には、あいた◇がない。</p>';
 if(bown.length)h+=`<p class="step">ボスカード（1つの装備に1枚）${i.bc?'<small>　いまの '+cardName(i.bc)+' は消える</small>':''}</p><div class="cchips">${bown.map(k=>{const a=eqCArm===i.u+':b:'+k;return`<button class="bcc${a?' warn':''}" data-eqc="${i.u}:b:${k}"><b>${a?'もう一度押すと挿す':cardName(k)}</b>×${S.bcards[k]}<small>${BCARD[k].d}<br><span style="color:#d04040">代償：${BCARD[k].dd}</span></small></button>`}).join('')}</div>`;
 return h+'<p class="note" style="margin:4px 0 0">挿したカードは外せない。装備を分解するとカードもなくなる。</p></div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-eqcard],[data-eqc]');if(!b)return;e.stopPropagation();au();const d=b.dataset;
 if(d.eqcard){eqCard=eqCard===+d.eqcard?0:+d.eqcard;eqCArm='';SE.pick();camp();return}
 if(eqCArm!==d.eqc){eqCArm=d.eqc;SE.pick();camp();return}
 const[u,t,k]=d.eqc.split(':'),it=find(+u);eqCArm='';
 if(it&&t==='c'&&S.cards[k]>0&&(it.cards||[]).length<(it.cs||0)){it.cards=(it.cards||[]).concat(k);S.cards[k]--;SE.lv();toast(cardName(k)+' を挿した');save()}
 if(it&&t==='b'&&S.bcards[k]>0){it.bc=k;S.bcards[k]--;SE.lv();toast(cardName(k)+' を挿した'+(Object.values(S.eq).includes(it.u)?'':'（付けると効く）'));save()}
 calc();camp()},true);
