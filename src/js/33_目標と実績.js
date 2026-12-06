/* ===== 目標と実績（PQ2・PQ3と同じ形） ===== */
const nk=o=>Object.keys(o||{}).length,stv=k=>(S.st&&S.st[k])||0;
const jmaxLv=()=>Math.max(0,...JK.map(j=>(S.jobs[j]&&S.jobs[j].lv)||0));
const mastN=()=>JK.filter(mastered).length,techN=()=>nk(S.tech),kiwaN=()=>Object.keys(S.tech).filter(kiwa).length;
const setMax=()=>Math.max(0,...Object.values((ST&&ST.set)||{}));
const eqItems=()=>Object.values(S.eq).map(find).filter(Boolean);
const allyTypes=()=>new Set(S.allies.map(a=>a.t)).size;
/* 目標：上から順にたっせいしていく。ごほうびは素材（後半は宝の地図も） */
const GOALS=[
 ['g_run','はじめて出撃する',()=>stv('runs')>=1],
 ['g_c1','第1層を突破する',()=>S.clr>=1],
 ['g_learn','技をひらめく',()=>techN()>=1],
 ['g_eq','青い装備を身につける',()=>eqItems().some(i=>i.rar>=1)],
 ['g_c2','第2層を突破する',()=>S.clr>=2],
 ['g_just','JUSTを合計50回きめる',()=>stv('jt')>=50,()=>stv('jt')+'/50'],
 ['g_card','カードを手に入れる',()=>nk(S.album)>=1],
 ['g_sv','いらない装備を分解する',()=>stv('sv')>=1],
 ['g_ins','カードを装備に挿す',()=>S.inv.some(i=>(i.cards||[]).length)],
 ['g_c3','第3層を突破する',()=>S.clr>=3],
 ['g_ally','魔物を仲間にする',()=>S.allies.length>=1],
 ['g_jlv10','ジョブをLv10にする',()=>jmaxLv()>=10,()=>'Lv'+jmaxLv()+'/10'],
 ['g_craft','鍛冶で装備を作る',()=>stv('craft')>=1],
 ['g_tech5','技を5種ひらめく',()=>techN()>=5,()=>techN()+'/5'],
 ['g_c5','第5層を突破する',()=>S.clr>=5],
 ['g_job5','ジョブを5つ開放する',()=>JK.filter(jobOpen).length>=5,()=>JK.filter(jobOpen).length+'/5'],
 ['g_set2','セット装備を2つそろえる',()=>setMax()>=2],
 ['g_mast','ジョブを1つマスターする',()=>mastN()>=1],
 ['g_party','仲間を2体連れて行く',()=>S.party.length>=2],
 ['g_map','宝の地図で出撃する',()=>stv('map')>=1],
 ['g_c7','第7層を突破する',()=>S.clr>=7],
 ['g_fuse','仲間を合成する',()=>stv('fuse')>=1],
 ['g_bty','今日の賞金首を討伐する',()=>nk(S.bounty)>=1],
 ['g_tech15','技を15種ひらめく',()=>techN()>=15,()=>techN()+'/15'],
 ['g_end','第10層を突破して、エンディングを見る',()=>!!S.ending,null,{map:'s'}],
 ['g_ab5','深淵の5層に届く',()=>(S.abBest||0)>=5,()=>(S.abBest||0)+'/5'],
 ['g_pg','深淵の力を割り当てる',()=>pgUsed()>=1],
 ['g_lg','伝説の装備を手に入れる',()=>bookCount().l>=1],
 ['g_kiwa','技を極める',()=>kiwaN()>=1],
 ['g_ach10','実績を10こ達成する',()=>achN()>=10,()=>achN()+'/10'],
 ['g_ab15','深淵の15層に届く',()=>(S.abBest||0)>=15,()=>(S.abBest||0)+'/15'],
 ['g_mast5','ジョブを5つマスターする',()=>mastN()>=5,()=>mastN()+'/5'],
 ['g_greed','欲張りスライムをたおす',()=>stv('greedK')>=1],
 ['g_mapg','金の宝の地図で出撃する',()=>stv('mapg')>=1],
 ['g_set6','セット装備を6部位そろえる',()=>setMax()>=6],
 ['g_ab30','深淵の30層に届く',()=>(S.abBest||0)>=30,()=>(S.abBest||0)+'/30',{map:'g'}],
 ['g_tmod','技の効果を抽出する',()=>(S.tmods||[]).length>=1],
 ['g_lv99','ジョブをLv99にする',()=>jmaxLv()>=99,()=>'Lv'+jmaxLv()+'/99'],
 ['g_red','赤の装備を手に入れる',()=>bookCount().r>=1],
 ['g_ab50','深淵の50層に届く',()=>(S.abBest||0)>=50,()=>(S.abBest||0)+'/50',{map:'g'}],
 ['g_ach30','実績を30こ達成する',()=>achN()>=30,()=>achN()+'/30'],
 ['g_mastA','すべてのジョブをマスターする',()=>mastN()>=JK.length,()=>mastN()+'/'+JK.length],
 ['g_ab80','深淵の80層に届く',()=>(S.abBest||0)>=80,()=>(S.abBest||0)+'/80',{map:'g'}],
 ['g_lv300','ジョブをLv300にする',()=>jmaxLv()>=300,()=>'Lv'+jmaxLv()+'/300'],
 ['g_ab100','深淵の100層に届く',()=>(S.abBest||0)>=100,()=>(S.abBest||0)+'/100',{map:'g'}],
 ['g_pikon','ピコーンの剣を手に入れる',()=>!!S.book['u:pikon']]];
const goalOk=g=>{try{return !!g[2]()}catch(_){return false}};
function goalReward(i){const g=GOALS[i],r={iron:10+i*4,gem:2+Math.floor(i/2),soul:Math.floor(i/4)};if(g[4])Object.assign(r,g[4]);return r}
const rewTxt=r=>['iron','gem','soul'].filter(k=>r[k]).map(k=>MATN[k]+r[k]).join('・')+(r.map?'・'+MAPQ[r.map].n+'の宝の地図':'');
const goalsDone=()=>GOALS.filter(g=>S.goals[g[0]]).length;
function goalsShown(){const un=GOALS.map((g,i)=>({g,i})).filter(o=>!S.goals[o.g[0]]),ok=un.filter(o=>goalOk(o.g));return ok.concat(un.filter(o=>!goalOk(o.g)).slice(0,Math.max(0,3-ok.length)))}
const goalsReady=()=>GOALS.filter(g=>!S.goals[g[0]]&&goalOk(g)).length;
function claimGoal(k){const i=GOALS.findIndex(g=>g[0]===k);if(i<0||S.goals[k]||!goalOk(GOALS[i]))return null;const r=goalReward(i);S.goals[k]=1;for(const m of['iron','gem','soul'])if(r[m])S.mat[m]+=r[m];if(r.map){mapsN();S.mapR[r.map]++}return r}
let goalListOpen=0;
function campGoals(){const o=$('#goals');if(!o)return;const list=goalsShown(),done=goalsDone(),rd=goalsReady();
 let h=`<div class="gh"><b>目標</b><span>${done}／${GOALS.length}</span><button data-gl="1">${goalListOpen?'一覧をとじる':'一覧'}</button>${rd>=2?'<button class="gall" data-gall="1">まとめて受け取る</button>':''}</div>`;
 if(!list.length)h+='<p class="note">すべての目標をたっせいした！</p>';
 else h+=list.map(({g,i})=>{const ok=goalOk(g),pg=!ok&&g[3]?`<em>${g[3]()}</em>`:'';return`<div class="gi${ok?' ok':''}"><span class="gt"><b>${ok?'★ ':''}${g[1]}</b>${pg}<small>ごほうび：${rewTxt(goalReward(i))}</small></span><button data-goal="${g[0]}"${ok?'':' disabled'}>受け取る</button></div>`}).join('');
 if(goalListOpen){const first=GOALS.findIndex(g=>!S.goals[g[0]]),lim=first<0?GOALS.length:first+5;
  h+='<div class="glist">'+GOALS.map((g,i)=>{const got=S.goals[g[0]],ok=!got&&goalOk(g),hide=!got&&!ok&&i>=lim;return`<p class="${got?'got':ok?'ok':''}"><b>${got?'✓':ok?'★':'・'}</b><span>${hide?'？？？':g[1]}${!got&&!ok&&!hide&&g[3]?'　'+g[3]():''}</span><small>${hide?'':rewTxt(goalReward(i))}</small></p>`}).join('')+'</div>'}
 o.innerHTML=h;const tb=$('[data-tab="go"]');if(tb)tb.classList.toggle('bdg',rd>0)}
document.addEventListener('click',e=>{const b=e.target.closest('#goals button');if(!b)return;e.stopPropagation();au();
 if(b.dataset.gl){goalListOpen=!goalListOpen;campGoals();return}
 const ks=b.dataset.gall?GOALS.filter(g=>!S.goals[g[0]]&&goalOk(g)).map(g=>g[0]):[b.dataset.goal];const tot={iron:0,gem:0,soul:0},maps=[];let n=0;
 for(const k of ks){const r=claimGoal(k);if(!r)continue;n++;for(const m in tot)tot[m]+=r[m]||0;if(r.map)maps.push(MAPQ[r.map].n)}
 if(!n)return;achCheck();save();SE.pikon();toast((n>1?'目標を'+n+'こ受け取った：':'目標のごほうび：')+rewTxt(tot)+(maps.length?'・宝の地図（'+maps.join('・')+'）':''));camp()},true);

/* 実績：条件を満たすと自動で達成。c は出撃の結果（ないときは null） */
const ACH=[
 ['clr1','はじめての突破','どこかの層を突破する',()=>S.clr>=1],
 ['nodmg','無傷の勇者','ダメージを受けずに層を突破する',c=>c&&c.win&&!c.hurtN&&!c.ab&&!c.sp],
 ['cmb100','100コンボ','1回の出撃で100コンボ',()=>stv('maxc')>=100],
 ['cmb300','300コンボ','1回の出撃で300コンボ',()=>stv('maxc')>=300],
 ['cmb1k','1000コンボ','1回の出撃で1000コンボ',()=>stv('maxc')>=1000],
 ['just30','JUSTの申し子','1回の出撃でJUSTを30回',c=>c&&c.jc>=30],
 ['fast5','疾風の攻略','第5層より深い層を3分以内に突破',c=>c&&c.win&&!c.ab&&!c.sp&&c.L>=5&&c.t<=180],
 ['end','魔王討伐','第10層を突破してエンディングを見る',()=>!!S.ending],
 ['ab10','深淵の旅人','深淵の10層に届く',()=>(S.abBest||0)>=10],
 ['ab25','深淵の探索者','深淵の25層に届く',()=>(S.abBest||0)>=25],
 ['ab50','深淵の主','深淵の50層に届く',()=>(S.abBest||0)>=50],
 ['ab100','深淵の果て','深淵の100層に届く',()=>(S.abBest||0)>=100],
 ['abnd','深淵の無傷','ダメージを受けずに深淵を突破する',c=>c&&c.win&&c.ab&&!c.hurtN],
 ['k1k','千体斬り','敵を合計1000体たおす',()=>stv('kills')>=1000],
 ['k10k','万体斬り','敵を合計10000体たおす',()=>stv('kills')>=10000],
 ['k100k','伝説の狩人','敵を合計100000体たおす',()=>stv('kills')>=100000],
 ['run10','かけだし冒険者','10回出撃する',()=>stv('runs')>=10],
 ['run100','歴戦の勇者','100回出撃する',()=>stv('runs')>=100],
 ['run500','生きる伝説','500回出撃する',()=>stv('runs')>=500],
 ['mst1','はじめてのマスター','ジョブを1つマスターする',()=>mastN()>=1],
 ['mst5','五職の達人','ジョブを5つマスターする',()=>mastN()>=5],
 ['mstA','全ジョブマスター','すべてのジョブをマスターする',()=>mastN()>=JK.length],
 ['jobA','すべての道','すべてのジョブを開放する',()=>JK.every(jobOpen)],
 ['tech30','ひらめきの天才','技を30種ひらめく',()=>techN()>=30],
 ['techA','技の百科事典','すべての技をひらめく',()=>ALLT().every(k=>S.tech[k])],
 ['kiwa1','極み','技を1つ極める',()=>kiwaN()>=1],
 ['kiwa10','奥義の伝承者','技を10こ極める',()=>kiwaN()>=10],
 ['lv999','限界の向こう','ジョブをLv999にする',()=>jmaxLv()>=999],
 ['cardA','カード収集家','ふつうのカードを全種類集める',()=>Object.keys(CARD).every(k=>S.album[k]||S.cards[k])],
 ['bcardA','ボスカード収集家','ボスカードを全種類集める',()=>Object.keys(BCARD).every(k=>S.bcards[k])],
 ['ally10','魔物博士','10種類の魔物を仲間にする',()=>allyTypes()>=10],
 ['ally99','最高の相棒','仲間をLv99にする',()=>S.allies.some(a=>a.lv>=99)],
 ['fuse10','合成マニア','仲間を合計10回合成する',()=>stv('fuse')>=10],
 ['set6','そろい踏み','セット装備を6部位そろえる',()=>setMax()>=6],
 ['lg1','伝説との出会い','伝説の装備を手に入れる',()=>bookCount().l>=1],
 ['lg7','伝説の収集家','伝説の装備を7部位すべて記録する',()=>bookCount().l>=7],
 ['red1','赤い輝き','赤の装備を手に入れる',()=>bookCount().r>=1],
 ['red3','真紅の蒐集','赤の装備を3種類手に入れる',()=>bookCount().r>=3],
 ['redA','奇跡の持ち主','赤の装備をすべて手に入れる',()=>bookCount().r>=REDK.length],
 ['pikon','ピコーン！','ピコーンの剣を手に入れる',()=>!!S.book['u:pikon']],
 ['bty7','賞金稼ぎ','賞金首を7日分討伐する',()=>nk(S.bounty)>=7],
 ['bty30','名うての賞金稼ぎ','賞金首を30日分討伐する',()=>nk(S.bounty)>=30],
 ['greed1','欲張り退治','欲張りスライムをたおす',()=>stv('greedK')>=1],
 ['greed10','黄金の常連','欲張りスライムを10回たおす',()=>stv('greedK')>=10],
 ['gold1','黄金の間','ノーダメージ突破で黄金の間に入る',()=>stv('gold')>=1],
 ['mapg','金の地図の覇者','金の宝の地図で番人をたおす',c=>c&&c.win&&c.sp==='map'&&c.mapQ==='g'],
 ['pg100','深淵の力','深淵の力を100ポイント割り当てる',()=>pgUsed()>=100],
 ['sv500','分解の鬼','装備を合計500こ分解する',()=>stv('sv')>=500],
 ['craft50','鍛冶の匠','鍛冶で装備を50こ作る',()=>stv('craft')>=50],
 ['tmod10','技の研究家','技の効果を10こ抽出する',()=>(S.tmods||[]).length>=10],
 ['goalA','目標達成者','目標をすべてたっせいする',()=>goalsDone()>=GOALS.length]];
const achN=()=>nk(S.ach);
function achCheck(c){const got=[];for(const a of ACH){if(S.ach[a[0]])continue;let ok=false;try{ok=!!a[3](c)}catch(_){}if(ok){S.ach[a[0]]=1;got.push(a[1])}}if(got.length)save();return got}
function campAch(){const o=$('#ach');if(!o)return;const n=achN();
 const op=o.querySelector('details')&&o.querySelector('details').open;o.innerHTML=`<details class="achd"${op?' open':''}><summary class="achn">達成 <b>${n}</b>／${ACH.length}　<small>タップで一覧</small></summary><p class="ttlnow">称号：<b>${titleOf()||'なし'}</b>　<small>達成した実績をタップすると称号にできる</small></p><div class="achg">${ACH.map(a=>{const on=S.ach[a[0]],sel=S.title===a[0];return on?`<button class="ac on${sel?' sel':''}" data-ttl="${a[0]}"><b>${sel?'👑 ':'★ '}${a[1]}</b><small>${a[2]}</small></button>`:`<div class="ac"><b>${a[1]}</b><small>${a[2]}</small></div>`}).join('')}</div></details>`}

/* 数を数える（分解・鍛冶・合成） */
{const _sv=salvage;salvage=function(it){S.st.sv=(S.st.sv||0)+1;return _sv(it)};
 const _cr=craftItem;craftItem=function(){S.st.craft=(S.st.craft||0)+1;return _cr.apply(this,arguments)};
 const _fu=fuse;fuse=function(){S.st.fuse=(S.st.fuse||0)+1;return _fu.apply(this,arguments)}}
/* 出撃の終わり：記録して、達成した実績を結果画面に出す */
{const _fin=finish;finish=function(){if(!G||G.sp==='preview')return _fin.apply(this,arguments);
 const c={win:G.end.k==='clear',hurtN:G.hurtN||0,ab:G.ab||0,sp:G.sp||'',L:G.L,t:G.t,jc:G.jc,maxc:G.maxc,mapQ:G.mapQ,greedK:!!G.greedK};const st=S.st;
 st.runs=(st.runs||0)+1;st.kills=(st.kills||0)+(G.kills||0);st.jt=(st.jt||0)+(G.jc||0);st.maxc=Math.max(st.maxc||0,G.maxc||0);
 if(c.sp==='map'){st.map=(st.map||0)+1;if(c.mapQ==='g')st.mapg=(st.mapg||0)+1}if(c.sp==='gold')st.gold=(st.gold||0)+1;if(c.greedK)st.greedK=(st.greedK||0)+1;
 _fin.apply(this,arguments);const got=achCheck(c);const rd=goalsReady();
 const bk=$('#back');if(bk&&(got.length||rd)){const p=document.createElement('div');p.className='achr';p.innerHTML=got.map(n=>`<p>★ 実績「${n}」を達成！</p>`).join('')+(rd?`<p class="gr">受け取れる目標が ${rd} こあります（出撃タブ）</p>`:'');bk.before(p)}
 if(got.length)setTimeout(()=>SE.pikon(),300)}}
{const _gl=greedLoot;greedLoot=function(e){if(e.greedy&&G)G.greedK=1;return _gl(e)}}
/* 拠点を開くたびに、目標と実績を更新 */
{const _camp=camp;camp=function(){const r=_camp.apply(this,arguments);try{if(S.job&&$('#camp')&&!$('#camp').hidden){const got=achCheck(null);if(got.length)toast('★ 実績「'+got.join('」「')+'」を達成！');campGoals();campAch()}}catch(e){console.error(e)}return r}}
