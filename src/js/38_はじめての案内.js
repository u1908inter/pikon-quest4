/* ===== はじめての5分：タブは進み具合に合わせてひらく。ひらいたタブには NEW ===== */
const TABU={job:()=>S.clr>=1,skill:()=>S.clr>=1||nk(S.tech)>0,smith:()=>S.clr>=2,card:()=>S.clr>=3||nk(S.cards)>0||nk(S.bcards)>0||nk(S.album)>0,ally:()=>S.clr>=3||S.allies.length>0};
const TABN={job:'ジョブ',skill:'スキル',smith:'鍛冶',card:'カード',ally:'仲間'};
const tabOpen=t=>{const f=TABU[t];try{return!f||!!f()}catch(_){return true}};
function tabGate(){S.tabSeen=S.tabSeen||{};if(!S.tabMig){S.tabMig=1;for(const t in TABU)if(tabOpen(t))S.tabSeen[t]=1}
 const nw=[];document.querySelectorAll('#tabs [data-tab]').forEach(b=>{const t=b.dataset.tab,op=tabOpen(t);b.hidden=!op;const isNew=!!(op&&TABU[t]&&!S.tabSeen[t]);b.classList.toggle('newt',isNew);if(isNew&&!b.dataset.told){b.dataset.told=1;nw.push(TABN[t])}});
 if(nw.length)toast('新しいタブ「'+nw.join('」「')+'」がひらいた！');
 if(typeof camTab!=='undefined'&&!tabOpen(camTab)){const g=$('#tabs [data-tab="go"]');if(g)g.click()}}
document.addEventListener('click',e=>{const b=e.target.closest('#tabs [data-tab]');if(!b)return;const t=b.dataset.tab;if(TABU[t]&&S.tabSeen&&!S.tabSeen[t]){S.tabSeen[t]=1;b.classList.remove('newt');save()}},true);
/* 序盤の目標には、どこで何をすればいいかのヒントを添える */
const GTIP={g_run:'「出撃する」を押して、第1層へ',g_c1:'敵を倒すとボスが出る。ボスを倒すと突破',g_learn:'戦っていると、頭上の電球が光って技をひらめく',g_eq:'敵が落とす青い装備を、装備タブで「装備する」',g_c2:'出撃タブで第2層をえらんで出撃',g_just:'敵の攻撃に合わせて回避するとJUST',g_card:'敵がまれにカードを落とす',g_sv:'装備タブで装備をえらび、「分解する」を2回押す',g_ins:'装備タブで装備をえらび「カードを挿す」',g_c3:'第3層で、まれに魔物が仲間になりたがる',g_ally:'倒した魔物がまれに仲間になる',g_craft:'鍛冶タブの「作る」で素材から装備を作れる',g_job5:'ジョブタブで、条件を満たしたジョブがひらく'};
{const _cg=campGoals;campGoals=function(){_cg.apply(this,arguments);const o=$('#goals');if(!o)return;o.querySelectorAll('.gi:not(.ok) [data-goal]').forEach(b=>{const k=b.dataset.goal,t=GTIP[k];if(!t)return;const sp=b.parentElement.querySelector('.gt');if(sp&&!sp.querySelector('.gtip'))sp.insertAdjacentHTML('beforeend',`<small class="gtip">ヒント：${t}</small>`)})}}
onCamp(tabGate);
