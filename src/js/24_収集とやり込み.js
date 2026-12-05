/* ===== 14 収集の仕上げ ===== */
/* 装備図鑑：拾った装備の名前（ユニーク・セット・伝説）を記録 */
function bookAdd(it){if(!it||it.heart)return;const key=it.k?'u:'+it.k:it.set?'s:'+it.n:it.lg?'l:'+it.slot:null;if(key&&!S.book[key]){S.book[key]=1;return 1}return 0}
const BOOKU=['blast','shadow'],setPieces=()=>Object.keys(SET).reduce((a,k)=>a+(SET[k].job?6:3),0);
function bookCount(){let u=0,s=0,l=0;let r=0;for(const k in S.book){if(k[0]==='u'){if(REDK.includes(k.slice(2)))r++;else u++}else if(k[0]==='s')s++;else l++}return{u,s,l,r}}
/* 収集の報酬（条件を満たすと自動でもらえる。ずっと効く） */
const COLL=[['c6','カードを6種類集める',()=>Object.keys(S.cards).length>=6,{atk:2},'攻撃+2%'],['c12','カードを12種類集める',()=>Object.keys(S.cards).length>=12,{hp:4},'HP+4%'],
 ['call','ふつうのカードを全種類集める',()=>Object.keys(CARD).every(k=>S.cards[k]),{atk:5},'攻撃+5%'],['b1','ボスカードを1枚手に入れる',()=>Object.keys(S.bcards).length>=1,{crit:2},'会心+2%'],
 ['ball','ボスカードを全種類集める',()=>Object.keys(BCARD).every(k=>S.bcards[k]),{atk:8},'攻撃+8%'],['s12','セット装備を12種類記録する',()=>bookCount().s>=12,{hp:4},'HP+4%'],
 ['s30','セット装備を30種類記録する',()=>bookCount().s>=30,{atk:4},'攻撃+4%'],['u3','ユニーク装備をすべて記録する',()=>BOOKU.every(k=>S.book['u:'+k]),{crit:3},'会心+3%'],
 ['r1','赤の装備を手に入れる',()=>bookCount().r>=1,{atk:5},'攻撃+5%'],['l1','伝説の装備を手に入れる',()=>bookCount().l>=1,{luck:15},'幸運+15%'],['a5','5種類の魔物を仲間にする',()=>new Set(S.allies.map(a=>a.t)).size>=5,{hp:5},'HP+5%'],
 ['j9','9つのジョブを開放する',()=>JK.filter(jobOpen).length>=9,{atk:3},'攻撃+3%']];
function collCheck(){const got=[];for(const c of COLL)if(!S.rew[c[0]]&&c[2]()){S.rew[c[0]]=1;got.push(c)}if(got.length){save();setTimeout(()=>{SE.pikon();toast('収集の報酬：'+got.map(c=>c[4]).join('、'))},600)}}
function applyColl(s){let a=0,h=0;for(const c of COLL)if(S.rew[c[0]]){const r=c[3];a+=r.atk||0;h+=r.hp||0;s.crit+=r.crit||0;s.luck=(s.luck||0)+(r.luck||0)}s.atk=Math.round(s.atk*(1+a/100));s.hp=Math.round(s.hp*(1+h/100))}
function campBook(){const b=bookCount(),lst=Object.keys(S.book).filter(k=>k[0]!=='l');$('#book').innerHTML=`<div class="bookn"><span>ユニーク <b>${b.u}/${BOOKU.length}</b></span><span>セット <b>${b.s}/${setPieces()}</b></span><span>伝説 <b>${b.l}/7</b></span><span>赤 <b>${b.r}/${REDK.length}</b></span></div>`+
 `<div class="booku">${BOOKU.map(k=>`<span class="${S.book['u:'+k]?'on':''}">${S.book['u:'+k]?UNI[k].n:'？？？'}</span>`).join('')}</div>`+
 `<div class="booku red">${REDK.map(k=>`<span class="${S.book['u:'+k]?'on':''}">${S.book['u:'+k]?UNI[k].n:'？？？'}</span>`).join('')}</div>`+
 `<h3 class="sub">収集の報酬</h3>`+COLL.map(c=>`<p class="coll${S.rew[c[0]]?' on':''}"><b>${S.rew[c[0]]?'✓':'・'}</b>${c[1]}<span>${c[4]}</span></p>`).join('')}
/* 仲間が固有の技をひらめく（Lv5から、レベルが上がるたびに少しずつ） */
const ASK={chase:['のしかかり','ぶつかって吹っ飛ばす'],fly:['急降下','上から突っこんで敵を止める'],charge:['突進','一直線に駆け抜ける'],slam:['地響き','まわりをまとめて吹っ飛ばす'],flee:['メタル斬り','硬い体で大ダメージ']};
function allyLearn(a){if(a.sk||a.lv<5||Math.random()>.35)return;const ai=ET[a.t].ai||'chase';a.sk=ai in ASK?ai:'chase';if(G){SE.pikon();G.banner={a:'ピコーン！',b:allyN(a.t)+'が「'+ASK[a.sk][0]+'」をひらめいた',t:0,d:2.2,c:'#ff9ac0',bulb:1}}}
function allySkill(o,dt){const a=o.a;if(!a.sk)return;o.skT=(o.skT===undefined?4:o.skT)-dt;if(o.skT>0)return;const t=nearest(o.x,o.y,200);if(!t)return;o.skT=7;const P=G.P,dmg=allyAtk(a)*3,an=Math.atan2(t.y-o.y,t.x-o.x);txt(o.x,o.y-30,ASK[a.sk][0],'#ff9ac0',11,.9);
 if(a.sk==='slam'){G.FX.push({k:'ring',x:o.x,y:o.y,t:0,d:.3,r:70});for(const e of G.E){if(e.dead)continue;const d=Math.hypot(e.x-o.x,e.y-o.y);if(d<70+e.r){const b=Math.atan2(e.y-o.y,e.x-o.x);damage(e,dmg,{kx:Math.cos(b)*420,ky:Math.sin(b)*420,launch:!e.d.boss,src:'ally'})}}return}
 if(a.sk==='charge'){G.FX.push({k:'streak',x:o.x,y:o.y-10,a:an,t:0,d:.25,lv:2});for(const e of G.E){if(e.dead)continue;const dx=e.x-o.x,dy=e.y-o.y,pr=dx*Math.cos(an)+dy*Math.sin(an),pe=Math.abs(-dx*Math.sin(an)+dy*Math.cos(an));if(pr>0&&pr<160&&pe<e.r+12)damage(e,dmg,{kx:Math.cos(an)*380,ky:Math.sin(an)*380,launch:!e.d.boss,src:'ally'})}o.x=Math.min(A.x1-10,Math.max(A.x0+10,o.x+Math.cos(an)*120));o.y=Math.min(A.y1-6,Math.max(A.y0+10,o.y+Math.sin(an)*120));return}
 o.x=t.x-Math.cos(an)*(t.r+8);o.y=t.y-Math.sin(an)*(t.r+8);if(a.sk==='fly'&&!t.d.boss)t.sl=Math.max(t.sl||0,2);damage(t,dmg*(a.sk==='flee'?2:1),{kx:Math.cos(an)*460,ky:Math.sin(an)*460,launch:!t.d.boss,src:'ally'});part(t.x,t.y-t.r,10,'#ff9ac0',150,1)}

/* ===== 15 やり込み ===== */
/* 宝の地図：ボスがまれに落とす。強いボスと宝が待つ特別なステージ */
function mapRoll(e){if(!e.d.boss||e.midb||G.sp)return;if(Math.random()<(G.ab?.15:.08)){S.maps=(S.maps||0)+1;txt(e.x,e.y-60,'宝の地図を手に入れた！','#ffd34e',14,1.6);SE.drop(3)}}
function startSp(kind){const L=Math.max(1,Math.min(MAXL,S.clr));start(L);G.sp=kind;G.rooms=0;G.need=60+L*8;
 if(kind==='map'){S.maps--;G.hm*=1.6;G.dm*=1.3;G.need=Math.round(G.need*.6);for(let i=0;i<3;i++)G.CH.push({x:A.x0+40+i*((A.x1-A.x0-80)/2),y:A.y1-40,t:0});G.banner={a:'宝の地図',b:'番人をたおして、宝を手に入れろ',t:0,d:2.4,c:'#f5b800'}}
 if(kind==='secret'){G.need=1e9;G.ns=1;G.secretT=90;setTheme('grass');G.banner={a:'ひみつの階層',b:'ピコーンだらけの楽しい場所',t:0,d:2.4,c:'#ffd34e'}}
 if(kind==='gold'){G.need=1e9;G.ns=1;G.goldT=40;setTheme('desert');G.banner={a:'黄金の間',b:'40秒のあいだ、黄金の魔物をたおせ',t:0,d:2.4,c:'#f5b800'}}
 if(kind==='daily'){const d=dailyInfo();setTheme(d.th);G.hm=hmOf(d.L)*1.5;G.dm=dmOf(d.L);G.need=50;G.daily=d;G.banner={a:'今日の深淵',b:d.date+'　'+d.mod.n,t:0,d:2.6,c:'#c070ff'}}
 save()}
function mapBossLoot(e){if(G.sp!=='map'||!e.d.boss)return;const it=S.ending&&Math.random()<.35?legend(gen(1,G.L)):Math.random()<.5?mk(BOOKU[RI(0,BOOKU.length-1)]):mkSet(JSETOF[dropJob()],G.L+2);drop(e,it);drop(e,gen(1,G.L+2))}
/* ひみつの階層：ピコーンの剣か、伝説の装備を2つ付けていると入口が見える */
const secretOpen=()=>{const eqs=Object.values(S.eq).map(find).filter(Boolean);return eqs.some(i=>i.k==='pikon')||eqs.filter(i=>i.lg).length>=2};
function secretUpd(dt){if(G.sp!=='secret'||G.end)return;G.secretT-=dt;if(G.secretT<=0){clearStage();return}if(G.E.filter(e=>!e.dead).length<10){const e=spawn('slime');e.pk=1;e.max=e.hp=Math.round(e.hp*.5)}}
/* 黄金の間：1層を一度もダメージを受けずに突破すると入口がひらく（第5層から） */
function goldUpd(dt){if(G.sp!=='gold'||G.end)return;G.goldT-=dt;if(G.goldT<=0){clearStage();return}if(G.E.filter(e=>!e.dead).length<6){const e=spawn('gin');e.gold=1;e.life=99;e.max=e.hp=3;e.sp=.6}}
function goldLoot(e){if(G.sp!=='gold'||!e.gold)return;drop(e,gen(Math.random()<.6?1:0,G.L+2));if(Math.random()<.25)drop(e,mkSet(JSETOF[dropJob()],G.L+2));if(S.ending&&Math.random()<.04)drop(e,legend(gen(1,G.L+2)));S.mat.gem+=1}
/* 今日の深淵：日付で決まる同じ条件。いちばん速いタイムを残し、コメント用の文を出す */
const DMOD=[{n:'すべての敵が盾を持つ',k:'shield'},{n:'すべての敵が俊足',k:'fast'},{n:'すべての敵が炎の跡を残す',k:'fire'},{n:'すべての敵が自爆する',k:'bomb'},{n:'すべての敵が分裂する',k:'split'}];
function dailyInfo(){const d=new Date(),ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');let h=0;for(const c of ds)h=(h*31+c.charCodeAt(0))%100003;return{date:ds,th:STG[h%STG.length],mod:DMOD[h%DMOD.length],L:4+h%5}}
function dailyAff(e){if(G&&G.sp==='daily'&&!e.d.metal&&!e.mini){e.aff=e.aff||[];const k=G.daily.mod.k;if(!e.aff.includes(k)){e.aff.push(k);if(k==='shield')e.sh=e.shm=Math.round(e.max*.4);if(k==='fast')e.sp*=1.6;e.ft=0}}}
function dailyResult(k){if(G.sp!=='daily')return'';const d=G.daily;let best=S.daily[d.date];if(k==='clear'&&(!best||G.t<best)){S.daily[d.date]=G.t;best=G.t}
 const share=`今日の深淵 ${d.date}　${job().n}Lv${jst().lv}　${k==='clear'?fmt(G.t):'たおれた'}　#ピコーンクエスト4`;return`<tr><td>今日の深淵</td><td>${k==='clear'?fmt(G.t):'たおれた'}${best?'（今日の最速 '+fmt(best)+'）':''}</td></tr></table><p class="note">PLiCyのコメントにどうぞ</p><textarea class="share" readonly onclick="this.select()">${share}</textarea><table>`}
/* 行商人と青箱：素材で買う。品ぞろえは出撃のたびに変わる */
function shopRoll(){const s=[];s.push({k:'ao',n:'青箱（中身はひみつ）',c:{gem:3}});const j=JK[RI(0,JK.length-1)];if(JSETOF[j])s.push({k:'set',j,n:SET[JSETOF[j]].n+'セットの装備（'+JOBS[j].n+'）',c:{iron:12,gem:3}});const ck=Object.keys(CARD);s.push({k:'card',ck:ck[RI(0,ck.length-1)],c:{soul:3}});s[2].n=ENN[s[2].ck]+'のカード';if(S.ending)s.push({k:'lgbox',n:'金の青箱（伝説が出ることも）',c:{soul:8,gem:8}});S.shop={st:s}}
function openAo(gold){const r=Math.random();let it;if(gold&&r<.15)it=legend(gen(1,Math.max(8,S.clr)));else if(r<.04)it=mk(BOOKU[RI(0,BOOKU.length-1)]);else if(r<.25)it=mkSet(JSETOF[dropJob()],S.clr);else it=gen(r<.7?1:0,Math.max(1,S.clr));S.inv.push(it);bookAdd(it);return it}
function campShop(){if(!S.shop)shopRoll();$('#shop').innerHTML=S.shop.st.map((o,i)=>`<button class="it" data-buy="${i}"${o.sold||!canPay(o.c)?' disabled':''}><span class="sl">${o.sold?'売切':'品'}</span><span><span class="nm">${o.n}</span><span class="ds">${Object.keys(o.c).map(k=>MATN[k]+o.c[k]).join('・')}</span></span><span class="tag">買う</span></button>`).join('')}
function shopClick(b){const i=b.dataset.buy;if(i===undefined)return 0;const o=S.shop.st[+i];if(!o||o.sold||!canPay(o.c))return 1;pay(o.c);o.sold=1;let msg;
 if(o.k==='ao'||o.k==='lgbox'){const it=openAo(o.k==='lgbox');msg='青箱をあけた：'+it.n}else if(o.k==='set'){const it=mkSet(JSETOF[o.j],Math.max(1,S.clr));S.inv.push(it);bookAdd(it);msg=it.n+' を買った'}else{S.cards[o.ck]=(S.cards[o.ck]||0)+1;S.album[o.ck]=(S.album[o.ck]||0)+1;msg=o.n+' を買った'}
 SE.drop(2);toast(msg);save();return 1}
/* 隠しコマンド技：回避・回避・技1・技2 をすばやく → ピコーン斬り（1回の出撃で1度だけ） */
const HCMD=['d','d','t0','t1'];
function cmdPush(c){if(!G||G.end)return;const P=G.P;P.cmd=(P.cmd||[]).filter(q=>G.t-q.t<1.6);P.cmd.push({c,t:G.t});const s=P.cmd.slice(-4).map(q=>q.c);if(s.join()===HCMD.join()&&!G.hcUsed){G.hcUsed=1;P.cmd=[];pikonGiri()}}
function pikonGiri(){const P=G.P;const first=!S.hidden.pikon;S.hidden.pikon=1;save();SE.pikon();G.stop=Math.max(G.stop,.5);G.flash=.6;G.flashC='#ffd34e';G.shake=14;G.banner={a:first?'隠し技 発見！':'ピコーン斬り',b:first?'ピコーン斬り（1回の出撃で1度だけ）':'すべてをひらめきの光で斬る',t:0,d:2.4,c:'#f5b800',bulb:1};
 for(const e of G.E){if(e.dead)continue;const a=Math.atan2(e.y-P.y,e.x-P.x);damage(e,ST.atk*8,{kx:Math.cos(a)*600,ky:Math.sin(a)*600,launch:!e.d.boss,src:'chg'})}for(let i=0;i<8;i++)G.FX.push({k:'pillar',x:R(A.x0+20,A.x1-20),y:R(A.y0+20,A.y1-20),t:0,d:.6})}
/* 隠しジョブ（ものまね師・ひらめき師） */
Object.assign(JOBS,{
 mono:{c:'#868e96',n:'すっぴん',w:'何でも',wt:'any',atk:'melee',adv:1,d:'ジョブの服をぬいだ素の姿。どの武器でも使え、すべてのジョブで覚えた技と、マスターしたジョブのパッシブを自由に付けられる。パッシブは5つまで',pal:'heroMN',hp:105,techs:[],wn:['旅人の剣','旅人の剣','旅人の剣'],unl:()=>JK.filter(j=>j!=='mono'&&j!=='hirame').every(mastered),hint:'すべての道をきわめた者は、何も身につけない姿で最も強くなるという'},
 hirame:{c:'#f5b800',n:'ひらめき師',w:'何でも',wt:'any',atk:'melee',adv:1,d:'ひらめきやすさが段違い。どのジョブの技でも、偶然ひらめくことがある',pal:'heroHR',hp:100,techs:[],wn:['ひらめきの杖','ひらめきの杖','ひらめきの杖'],crit:5,unl:()=>(S.st.learnN||0)>=100,hint:'百の技をひらめいた者の頭上には、いつも電球が光っているという'}});
JK.push('mono','hirame');
const ALLT=()=>JK.filter(j=>j!=='mono'&&j!=='hirame').flatMap(j=>JOBS[j].techs);
Object.defineProperty(JOBS.mono,'techs',{get:()=>ALLT().filter(k=>S.tech[k])});Object.defineProperty(JOBS.hirame,'techs',{get:()=>ALLT()});
PASS.mono=[];PASS.hirame=[['hpk','ひらめきの才','ひらめく確率3倍',1],['shippu','疾風','移動速度+12%',3],['karuwaza','軽業','回避の間隔-35%',6],['mikiri','見切り','ジャスト回避の受付が長くなる',9],['tekkai','鉄壁','受けるダメージ-15%',12],['kyusho','急所','会心のダメージが2倍から3倍に',15]];
Object.defineProperty(PASS,'mono',{get:()=>{const L=[],seen=new Set();for(const j of JK){if(j==='mono'||j==='hirame'||!mastered(j))continue;for(const p of PASS[j])if(!seen.has(p[0])){seen.add(p[0]);L.push([p[0],p[1],p[2],1])}}return L}});
Object.assign(PAL,{heroMN:{h:'#5a3a20',s:'#ffd2a8',e:'#222',b:'#f1ece0',w:'#ffd2a8',l:'#7a6a50',c:'#c8bfae'},heroHR:{h:'#f5b800',s:'#ffd2a8',e:'#222',b:'#fff3bf',w:'#f5b800',l:'#6a5a2a',c:'#e0a800'}});
JSETOF.mono='kensei';JSETOF.hirame='taiken';CHG.mono='回転斬り';CHG.hirame='回転斬り';
function campSpecial(){const d=dailyInfo(),b=[];if(S.maps>0)b.push(`<button class="spb" data-sp="map"><b>宝の地図で出撃</b><small>残り${S.maps}枚。強い番人と宝箱</small></button>`);b.push(`<button class="spb" data-sp="daily"><b>今日の深淵</b><small>${d.date}　${THEMES[d.th].n}・${d.mod.n}${S.daily[d.date]?'　最速 '+fmt(S.daily[d.date]):''}</small></button>`);if(secretOpen())b.push(`<button class="spb secret" data-sp="secret"><b>ひみつの階層</b><small>？？？</small></button>`);$('#special').innerHTML=b.join('')}
document.addEventListener('click',e=>{const b=e.target.closest('#res [data-sp]');if(!b)return;$('#res').hidden=true;au();startSp(b.dataset.sp)});
