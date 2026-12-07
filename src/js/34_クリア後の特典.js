/* ===== クリア後の特典（音楽室・真・魔王と真のエンディング・称号・色違いの衣装） ===== */
var SUMON=0;
/* ---------- 召喚の幻獣は盾があっても効く（盾を多めに削り、本体にも少し通る） ---------- */
{const _so=summonOnce;summonOnce=function(){const n0=G.B.length;const r=_so.apply(this,arguments);for(let i=n0;i<G.B.length;i++){const b=G.B[i];if(b.f&&!b.sum){const f=b.f;b.sum=1;b.f=()=>{SUMON=1;try{f()}finally{SUMON=0}}}}return r}}

/* ---------- 音楽室 ---------- */
const TRACKS=[['camp','拠点のテーマ'],['grass','草原'],['forest','森'],['cave','洞窟'],['desert','砂漠'],['snow','雪山'],['hell','魔界'],['boss','ボス戦'],['boss2','ボス戦2'],['ending','エンディング']];
const MR={cur:null};
{const _bgm=bgm;bgm=function(name,fromMR){if(!fromMR){if(MR.cur&&name==='camp')name=MR.cur;else if(name!=='camp')MR.cur=null}if(name&&S){S.heard=S.heard||{};if(!S.heard[name]){S.heard[name]=1}}return _bgm(name)}}
function campMusic(){const o=$('#music');if(!o)return;if(!S.ending&&!S.mrDbg){o.innerHTML='<p class="note">エンディングを見るとひらく。</p>';return}const H=S.heard||{};
 o.innerHTML=`<p class="note" style="margin:0 0 6px">一度聴いた曲を、いつでも聴ける。${S.bgmOff?'（いまBGMがオフ。設定でオンにすると流れる）':''}</p><div class="mr">${TRACKS.map(([k,n],i)=>{const on=H[k],pl=MR.cur===k;return`<button class="mt${pl?' pl':''}" ${on?`data-mr="${k}"`:'disabled'}><span>${String(i+1).padStart(2,'0')}</span><b>${on?n:'？？？'}</b><em>${pl?'■ 停止':on?'▶ 再生':''}</em></button>`}).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mr]');if(!b)return;e.stopPropagation();au();const k=b.dataset.mr;if(MR.cur===k){MR.cur=null;bgm('camp',1)}else{MR.cur=k;bgm(k,1)}campMusic()},true);

/* ---------- 称号（実績の名前をつけられる） ---------- */
const titleOf=()=>{const a=S&&S.title&&S.ach&&S.ach[S.title]&&ACH.find(x=>x[0]===S.title);return a?a[1]:''};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ttl]');if(!b)return;e.stopPropagation();au();const k=b.dataset.ttl;S.title=S.title===k?'':k;save();SE.pick();toast(S.title?'称号「'+titleOf()+'」をつけた':'称号をはずした');campAch();campStatsTitle()},true);
function campStatsTitle(){const s=$('#stats');if(!s)return;let t=s.querySelector('.ttl');const n=titleOf();if(!n){if(t)t.remove();return}if(!t){t=document.createElement('span');t.className='ttl';s.prepend(t)}t.textContent='称号「'+n+'」'}
function titleScreenTitle(){const el=$('#tTitle');if(el){const n=titleOf();el.textContent=n?'〜 '+n+' 〜':'';el.hidden=!n}}

/* ---------- 色違いの衣装（ジョブをマスターすると選べる） ---------- */
function hueRot(hex,deg){const h=hx(hex);let r=parseInt(h.slice(1,3),16)/255,g2=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255;const mx=Math.max(r,g2,b),mn=Math.min(r,g2,b);let H=0,S2=0;const L=(mx+mn)/2;
 if(mx!==mn){const d=mx-mn;S2=L>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g2-b)/d+(g2<b?6:0):mx===g2?(b-r)/d+2:(r-g2)/d+4;H*=60}
 H=(H+deg)%360;const f=n=>{const k=(n+H/30)%12,a=S2*Math.min(L,1-L);return Math.round(255*(L-a*Math.max(-1,Math.min(k-3,9-k,1))))};return'#'+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,'0')).join('')}
function altPal(p){const k=p+'_alt';if(!PAL[k]&&PAL[p]){const o={};for(const c in PAL[p])o[c]=/^[se]$/.test(c)?PAL[p][c]:c==='h'?PAL[p][c]:hueRot(PAL[p][c],150);PAL[k]=o}return PAL[k]?k:p}
function heroPal(j){j=j||S.job;const J=JOBS[j];if(!J)return'heroF';return S.alt&&S.alt[j]&&mastered(j)?altPal(J.pal):J.pal}
{const _ji=campJobInfo;campJobInfo=function(){_ji.apply(this,arguments);const o=$('#jobInfo');if(!o||!S.job)return;const k=S.job,on=!!(S.alt&&S.alt[k]),d=document.createElement('div');d.className='alt';
 d.innerHTML=mastered(k)?`<span>衣装</span><button data-alt="0" class="${on?'':'sel'}">ふつう</button><button data-alt="1" class="${on?'sel':''}">色違い</button>`:`<span>衣装</span><small>マスターすると色違いの衣装が選べる</small>`;o.appendChild(d)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-alt]');if(!b)return;e.stopPropagation();au();S.alt=S.alt||{};S.alt[S.job]=b.dataset.alt==='1';save();SE.pick();camp()},true);

/* ---------- 真・魔王の玉座（深淵の30層に届くとひらく） ---------- */
const SHIN_D=40,shinOpen=()=>!!S.ending&&(S.abBest||0)>=30;
function startShin(){start(MAXL,SHIN_D);G.sp='shin';G.rooms=0;G.need=25;setTheme('hell');stTK='hell';curBK='hell';bgm('hell');G.banner={a:'真・魔王の玉座',b:'深淵の底で、本当の元凶が待っている',t:0,d:2.8,c:'#c070ff'};save()}
function shinAff(e){if(!G||G.sp!=='shin'||e.type!=='maou'||G.shinOn)return;G.shinOn=1;e.shin=1;e.aff=['shield','fast','fire'];e.max=e.hp=Math.round(e.d.hp*G.hm*4);e.sh=e.shm=Math.round(e.max*.3);e.sp*=1.3;e.ft=0;e.nm='真・魔王';e.pal='shinmaou';e.scm=1.25;e.sk=3;
 setTimeout(()=>{if(G&&G.sp==='shin')G.banner={a:'真・魔王',b:'すべての深淵を統べるもの',t:0,d:2.6,c:'#ff4a6a'}},60)}
Object.assign(PAL,{shinmaou:{e:'#ff4a6a',y:'#ff4a6a',m:'#1a0a24',c:'#3a0a1a',k:'#ffd34e',q:'#c02a4a'}});
function shinUpd(dt){if(!G||G.sp!=='shin'||G.end)return;const b=G.boss;if(!b||!b.shin||b.dead)return;const P=G.P;
 if(!b.rage&&b.hp<b.max*.5){b.rage=1;G.banner={a:'真・魔王が本気を出した',b:'攻撃がはげしくなる',t:0,d:2,c:'#ff4a6a'};G.shake=12;SE.boss()}
 b.sk-=dt;if(b.sk>0)return;b.sk=b.rage?3:4.5;b.pn=((b.pn||0)+1)%3;
 if(b.pn===0){txt(b.x,b.y-90,'黒き流星','#ff4a6a',15,1.2);const n=b.rage?9:6;for(let i=0;i<n;i++){const x=Math.min(A.x1-20,Math.max(A.x0+20,P.x+R(-130,130))),y=Math.min(A.y1-15,Math.max(A.y0+20,P.y+R(-90,90)));G.tele.push({k:'c',x,y,r:40,t:0,d:1+i*.12,dmg:26})}}
 else if(b.pn===1){txt(b.x,b.y-90,'深淵の環','#c070ff',15,1.2);const n=b.rage?20:14,o=R(0,TAU);for(let i=0;i<n;i++){const a=o+i/n*TAU;G.EB.push({x:b.x,y:b.y-10,vx:Math.cos(a)*150,vy:Math.sin(a)*150,t:0,dmg:22,c:'#c070ff'})}SE.boss&&tone('sawtooth',160,.3,.05,80)}
 else{txt(b.x,b.y-90,'眷属召喚','#c070ff',15,1.2);if(G.E.filter(e=>!e.dead).length<10)['imp','darkskull',b.rage?'maknight':'imp'].forEach((t,i)=>{const e=spawn(t,b.x+(i-1)*60,b.y+40);part(e.x,e.y-10,14,'#c070ff',160,1)})}}
function shinLoot(e){if(!e.shin)return;const o={x:e.x,y:e.y},L=G.L+4,first=!S.trueEnd;G.shinWin=1;drop(o,legend(gen(1,L)));if(first)drop(o,legend(gen(1,L)));drop(o,mkSet(JSETOF[S.job]||JSETOF[dropJob()],L));drop(o,gen(1,L));
 if(Math.random()<(first?.25:.08)){const rk=REDK.filter(k=>k!=='pikon');drop(o,mk(rk[RI(0,rk.length-1)]))}S.mat.gem+=20;S.mat.soul+=10;S.st.shin=(S.st.shin||0)+1}
{const _ar=abyssResult;abyssResult=function(k){if(G&&G.sp==='shin')return k==='clear'?'<tr><td>真・魔王</td><td>討伐！</td></tr>':'<tr><td>真・魔王</td><td>たおれた</td></tr>';return _ar(k)}}
{const _fin=finish;finish=function(){const first=!!(G&&G.sp==='shin'&&G.shinWin&&!S.trueEnd);if(first)S.trueEnd=1;_fin.apply(this,arguments);
 if(first){const bk=$('#back');if(bk){const b=document.createElement('button');b.className='go gold';b.id='toTrue';b.textContent='真のエンディングへ';bk.before(b);b.onclick=()=>{$('#res').hidden=true;showTrueEnding()}}}}}
const TRUE_ENDING=['真・魔王は、深淵の底で','静かに目を閉じた。','','「ひらめきとは、','あきらめなかった者にだけ','おとずれるものか……」','','深淵の穴はゆっくりとふさがり、','番人たちは、それぞれの地へ帰っていった。','','旅人は、ふり返らずに歩きだす。','頭の上の電球は、','今日もどこかで光っている。','','ピコーン・クエスト4','TRUE END','','つくった人：u1908inter','','最後まで遊んでくれて、ありがとう'];
function showTrueEnding(){const o=$('#ending');o.hidden=false;const c=o.querySelector('.crawl');c.innerHTML=TRUE_ENDING.map(l=>l?`<p${/TRUE END|ピコーン/.test(l)?' class="big"':''}>${esc(l)}</p>`:'<p>&nbsp;</p>').join('');c.style.animation='none';void c.offsetWidth;c.style.animation='';bgm('ending')}
document.addEventListener('click',e=>{if(e.target.closest('#trueAgain'))showTrueEnding()});
/* 特別な出撃に玉座のカードを足す */
{const _cs=campSpecial;campSpecial=function(){_cs.apply(this,arguments);if(!S.ending)return;const op=shinOpen(),w=(S.st&&S.st.shin)||0;
 $('#special').insertAdjacentHTML('afterbegin',`<button class="spb2 shin${op?'':' off'}" ${op?'data-sp="shin"':'disabled'}><span class="sph2"><b>真・魔王の玉座</b><em>${op?(w?'討伐 '+w+'回':'まだたおしていない'):'とじている'}</em></span><span class="spg">うれしい：${op?'伝説の装備が確定（はじめては2つ）。赤の装備が出ることも。はじめて倒すと真のエンディング':'？？？'}</span><span class="spd">${op?'深淵'+SHIN_D+'層の強さ。真・魔王は盾・俊足・炎をすべて持ち、流星・弾の環・眷属召喚を使う。HPが半分を切ると本気を出す。':'深淵の30層に届くと、玉座への道がひらくらしい。'}</span></button>`)}}
{const _sp=startSp;startSp=function(kind){if(kind==='shin'){au();return startShin()}return _sp(kind)}}

/* 実績と目標を足す */
ACH.push(['shin','真の勇者','真・魔王をたおす',()=>(S.st&&S.st.shin||0)>=1],['shin10','玉座の常連','真・魔王を10回たおす',()=>(S.st&&S.st.shin||0)>=10],['music','音楽好き','音楽室の曲をすべて聴く',()=>TRACKS.every(t=>S.heard&&S.heard[t[0]])]);
GOALS.push(['g_shin','真・魔王をたおす',()=>(S.st&&S.st.shin||0)>=1]);

/* 拠点を開くたびに更新 */
{const _camp=camp;camp=function(){const r=_camp.apply(this,arguments);try{campMusic();campStatsTitle();const ea=$('#endAgain');if(ea&&S.trueEnd&&!$('#trueAgain'))ea.insertAdjacentHTML('afterend','<button id="trueAgain">真のエンディングをもう一度見る</button>')}catch(e){console.error(e)}return r}}
setTimeout(titleScreenTitle,0);

/* デバッグ：音楽室の曲をすべて解放 */
document.addEventListener('click',e=>{if(!e.target.closest('#dmusic'))return;e.stopPropagation();S.heard=S.heard||{};for(const[k]of TRACKS)S.heard[k]=1;S.mrDbg=1;save();toast('音楽室の曲をすべて解放した');camp()},true);

/* ---------- 音量の調整（設定とポーズ画面） ---------- */
function volHTML(){const b=S.bgmV!=null?S.bgmV:70,e=S.seV!=null?S.seV:100;return`<label class="vol"><span>BGM</span><input type="range" min="0" max="100" step="5" value="${b}" data-vol="bgmV"><b>${b}</b></label><label class="vol"><span>効果音</span><input type="range" min="0" max="100" step="5" value="${e}" data-vol="seV"><b>${e}</b></label>`}
function volDraw(){for(const id of['#volBox','#pzVol']){const o=$(id);if(o&&!o.contains(document.activeElement))o.innerHTML=volHTML()}}
document.addEventListener('input',e=>{const r=e.target.closest('[data-vol]');if(!r)return;const k=r.dataset.vol,v=+r.value;S[k]=v;r.nextElementSibling.textContent=v;
 if(k==='bgmV'&&BGM.el)BGM.el.volume=bgmVol()*(G&&G.pause?.33:1);if(k==='seV'){au();if(M)M.gain.value=seVol();if(once('volse',90))SE.pick()}});
document.addEventListener('change',e=>{const r=e.target.closest('[data-vol]');if(!r)return;save();for(const id of['#volBox','#pzVol']){const o=$(id);if(o&&!o.contains(r))o.innerHTML=volHTML()}});
{const _camp=camp;camp=function(){const r=_camp.apply(this,arguments);try{const o=$('#volBox');if(o&&!o.contains(document.activeElement))o.innerHTML=volHTML()}catch(e){}return r}}
