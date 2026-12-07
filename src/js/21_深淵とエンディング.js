const HM0=1.6,DM0=1.25,hmOf=L=>HM0*Math.pow(1.3,Math.min(L,7)-1)*Math.pow(1.16,Math.max(0,L-7)),dmOf=L=>DM0*Math.pow(1.15,Math.min(L,7)-1)*Math.pow(1.05,Math.max(0,L-7)),stHM=L=>L>=6?1+.05*(Math.min(L,10)-5):1,stDM=L=>L>=6?1+.025*(Math.min(L,10)-5):1;
/* ---------- 物語（第10層の魔王でエンディング） ---------- */
const MAXL=10;
const STORY={
 1:['草原の異変','魔物があふれた草原。王国の外れから、旅が始まる。','キングスライムは言った。「魔王さまが、深いところで目をさました」'],
 2:['ささやく森','木々が勝手に動き出したという森へ。','森の主の根の下に、黒いひびが走っていた。'],
 3:['岩窟の奥','ひびをたどって、地の底の洞窟へ。','巨人がまもっていたのは、魔王の城へ続く古い地図だった。'],
 4:['砂の海','地図が示すのは、砂漠の向こう。','大蠍の殻には、魔王のしるしが刻まれていた。'],
 5:['凍てつく峰','魔王の城は、雪原の先の空にあるらしい。','フェンリルは倒れながら、氷の橋を指さした。'],
 6:['燃える門','氷の橋をわたると、そこは燃える大地。','魔将ガルドン「魔王さまは、もう一度すべての地をめぐる。追ってこい」'],
 7:['よみがえる森','めぐってきた森は、前より深く黒い。','魔王の力が、各地の番人をよみがえらせている。'],
 8:['沈む洞窟','洞窟の水は、紫色に光っていた。','奥の祭壇に、魔王の城の鍵がひとつ。'],
 9:['嵐の砂漠','砂嵐の中に、浮かぶ城の影が見えた。','最後の鍵がそろった。城の門がひらく。'],
 10:['魔王の城','すべての番人を越えて、魔王のもとへ。','魔王はくずれ落ち、空がもとの色にもどった。']};
const thOf2=L=>L===MAXL?'hell':STG[(L-1)%STG.length];
const ENDING=['魔王はくずれ落ち、','空はもとの色にもどった。','','王国の人びとは、','名もない旅人のうわさをした。','「ひらめく勇者がいたらしい」','','けれど、魔王の玉座の下には、','まだ底の見えない穴がひらいていた。','','──深淵。','','そこには、伝説の装備と、','かつての番人たちが待っている。','','ピコーン・クエスト4','THE END','','つくった人：u1908inter','','遊んでくれて、ありがとう'];
function showEnding(){const o=$('#ending');o.hidden=false;o.querySelector('.crawl').innerHTML=ENDING.map(l=>l?`<p${/THE END|ピコーン/.test(l)?' class="big"':''}>${esc(l)}</p>`:'<p>&nbsp;</p>').join('');const c=o.querySelector('.crawl');c.style.animation='none';void c.offsetWidth;c.style.animation='';bgm('ending')}
/* ---------- 深淵（エンディング後。段階難易度・3分の制限時間・自己ベスト） ---------- */
let abSel=1;const AB_T=180;
const BOSSES=['kingS','lord','golem','scorpionB','fenrir','boss','maou'];
function startAbyss(lv){selL=MAXL;start(MAXL,lv)}
function abyssSetup(lv){G.ab=lv;G.hm=hmOf(MAXL)*Math.pow(1.14,lv);G.dm=dmOf(MAXL)*Math.pow(1.06,lv);G.need=70+lv*2;G.midDone=0;G.cardBoost*=3}
function abyssTheme(lv){return STG[(lv*7+RI(0,5))%STG.length]}
function abyssBossType(){return BOSSES[RI(0,BOSSES.length-1)]}
function midBoss(){if(!G.ab||G.midDone||G.boss||G.kills<G.need/2)return;G.midDone=1;const t=BOSSES[RI(0,BOSSES.length-2)],e=spawn(t,LW/2,A.y0+50);G.boss=null;e.midb=1;e.max=e.hp=Math.round(e.max*.35);G.banner={a:'かつての番人',b:e.d.n+' がよみがえった',t:0,d:2,c:'#ff6b6b'}}
function abyssResult(k){if(!G.ab)return'';const lv=G.ab,inT=G.t<=AB_T;let up=0,ap=0;
 if(k==='clear'){ap=1+Math.floor(lv/5);if(inT){up=G.t<90?3:G.t<120?2:1;S.abOpen=Math.max(S.abOpen||1,lv+up);if(lv>(S.abBest||0))S.abBest=lv;if(!S.abT[lv]||G.t<S.abT[lv])S.abT[lv]=G.t}else ap=Math.max(1,Math.floor(ap/2));S.ap=(S.ap||0)+ap;abSel=Math.min(S.abOpen,lv+up)}
 return`<tr><td>深淵</td><td>${lv}層${k==='clear'?(inT?`（${fmt(G.t)}で突破・+${up}層ひらいた）`:'（時間切れ）'):''}</td></tr>${ap?`<tr><td>深淵の力</td><td>+${ap}ポイント</td></tr>`:''}`}
/* 深淵の力（ずっと伸び続ける成長） */
const PG={atk:['力','攻撃+1%'],hp:['体','HP+1%'],crit:['技','会心+0.2%'],luck:['運','幸運+1%']};
function pgUsed(){let n=0;for(const k in S.pg)n+=S.pg[k];return n}
function applyPG(s){const p=S.pg||{};s.atk=Math.round(s.atk*(1+.01*(p.atk||0)));s.hp=Math.round(s.hp*(1+.01*(p.hp||0)));s.crit+=.2*(p.crit||0);s.luck=(s.luck||0)+(p.luck||0)}
function campAbyss(){const on=!!S.ending;$('#abyssBox').hidden=!on;campGoView();if(!on)return;const mx=S.abOpen||1;abSel=Math.max(1,Math.min(abSel,mx));
 $('#abLv').textContent=abSel;$('#abInfo').textContent=`ひらいている最深 ${mx}層　自己ベスト ${S.abBest||0}層`+(S.abT[abSel]?`　この層の最速 ${fmt(S.abT[abSel])}`:'');
 const fr=(S.ap||0)-pgUsed();$('#pgN').textContent=fr;const rb=$('#pgReset');rb.disabled=!pgUsed();rb.textContent=pgArm?'もう一度で振り直す':'振り直す';rb.classList.toggle('warn',!!pgArm);$('#pg').innerHTML=Object.keys(PG).map(k=>`<button class="pgb" data-pg="${k}"${fr>0?'':' disabled'}><b>${PG[k][0]}</b><span>${S.pg[k]||0}</span><small>${PG[k][1]}</small></button>`).join('');
 $('#pgStep').innerHTML='<span>1回に</span>'+PGSTEP.map(([v,t])=>`<button data-pgstep="${v}" class="${pgStep===v?'sel':''}">${t}</button>`).join('')}
/* まとめて割り当て・長押しで連続割り当て */
const PGSTEP=[[1,'+1'],[10,'+10'],[100,'+100'],[0,'残り全部']];let pgStep=1,pgHold=null,pgSkip=0;
function pgFree(){return(S.ap||0)-pgUsed()}
function pgAdd(k,n){const f=pgFree();n=n?Math.min(n,f):f;if(n<=0)return 0;S.pg[k]=(S.pg[k]||0)+n;pgArm=0;pgRefresh();return n}
function pgRefresh(){const fr=pgFree();$('#pgN').textContent=fr;const rb=$('#pgReset');rb.disabled=!pgUsed();rb.textContent='振り直す';rb.classList.remove('warn');$('#pg').querySelectorAll('[data-pg]').forEach(b=>{b.querySelector('span').textContent=S.pg[b.dataset.pg]||0;b.disabled=fr<=0})}
function pgStop(){if(!pgHold)return;clearTimeout(pgHold.t);const n=pgHold.n;pgHold=null;if(n){save();calc()}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('#pg [data-pg]');if(!b||b.disabled)return;e.preventDefault();pgStop();const k=b.dataset.pg;pgSkip=1;const n=pgAdd(k,pgStep);if(n)SE.pick();pgHold={k,n,c:0,t:0};
 const tick=()=>{if(!pgHold)return;const h=pgHold;h.c++;const per=h.c<15?1:h.c<40?2:h.c<80?5:20,got=pgAdd(h.k,per);if(!got){pgStop();return}h.n+=got;if(h.c%2===0)SE.pick();h.t=setTimeout(tick,h.c<6?150:h.c<15?90:50)};pgHold.t=setTimeout(tick,420)});
['pointerup','pointercancel','blur'].forEach(ev=>addEventListener(ev,pgStop));document.addEventListener('pointerleave',pgStop);document.addEventListener('contextmenu',e=>{if(e.target.closest('#pg'))e.preventDefault()});
let pgArm=0;
function abyssClick(b){const d=b.dataset;if(b.id==='pgReset'){if(!pgUsed())return 1;if(!pgArm){pgArm=1;return 1}pgArm=0;S.pg={};save();calc();SE.pick();toast('深淵の力を振り直した（ポイントが全部もどった）');return 1}if(d.pg)pgArm=0;if(d.ab){abSel+=+d.ab;return 1}if(d.pgstep!==undefined){pgStep=+d.pgstep;return 1}if(d.pg){if(pgSkip){pgSkip=0;return 3}if(pgAdd(d.pg,pgStep)){save();calc();SE.pick()}return 1}if(b.id==='abGo'){au();startAbyss(abSel);return 2}if(b.id==='endAgain'){showEnding();return 2}return 0}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='toEnd'){$('#res').hidden=true;showEnding()}else if(b.id==='endClose'){$('#ending').hidden=true;camp()}});
