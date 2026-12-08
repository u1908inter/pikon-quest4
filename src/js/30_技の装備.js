/* ===== 技を強くする装備（ディアブロ3型） =====
   装備に「◆技名」の効果がつく。威力・待ち時間・形が変わるの3種類。
   同じ技の効果は部位ごとに掛け算で重なり、5倍を超えると覚醒する */
let TKC=null;           /* いま発動中の技（ダメージを技ごとに強めるため） */
/* ダメージを出さない技（威力の効果はつかず、待ち時間と「衝撃」の形だけ） */
const TA_NODMG=new Set(['kiaitame','barrier','takame','moko','tenshin','gorei','kyoka','iyauta','kemuri','dokuha','tozokuri','iyashi','shukufuku','mfire','mthun','mice','rune','bunshin','kawari','shinobi','aegis','inori','s_gem','ryukon']);
const TA_WAKE=5;
function taPool(j){j=j||S.job;const t=JOBS[j]&&JOBS[j].techs;if(t&&t.length)return[...new Set(t)];const l=Object.keys(S.tech).filter(k=>TECH[k]);return l.length?l:Object.keys(TECH)}

/* ---------- 形が変わる効果 ---------- */
const TMODN={echo:'もう一度くり返して出る',burn:'当たった場所に炎が残り、敵を焼き続ける',frost:'当たった敵が凍りつき、しばらく動きが遅くなる',chain:'当たった敵から雷が2体に連鎖する',vamp:'当てるたびにHPを吸い取る',boom:'倒した敵が爆発し、まわりを巻きこむ',pull:'当たった敵を自分のそばへ引き寄せる',crit:'かならず会心になる',shock:'使うと、まわりに衝撃が走って敵を吹き飛ばす'};
const TMOD_FIX={rain:['echo','矢が2倍降りそそぐ'],thunder:['burn','隕石の跡が燃えさかる'],meteor:['chain','落ちた雷がまわりへ枝分かれする'],senpu:['echo','回転斬りが2回まわる'],frost:['frost','氷の輪が敵を凍りつかせる'],hyaku:['echo','百裂拳がもう一度くり返す'],kikou:['boom','気功波で倒した敵が爆ぜる'],seichu:['boom','光の柱で倒した敵が爆ぜる'],grandcross:['frost','十字架の光が敵を縛る']};
const TMOD_CYC=['echo','boom','pull','crit','frost','burn','chain','vamp'];
function modOf(k){if(TMOD_FIX[k])return{m:TMOD_FIX[k][0],d:TMOD_FIX[k][1]};if(TA_NODMG.has(k))return{m:'shock',d:TMODN.shock};const n=(TECH[k]||{}).n||'';let m=
 /炎|火|爆|メテオ|イグニス|業火|焼|ファイア/.test(n)?'burn':/氷|吹雪|凍|フロスト|ブリザ/.test(n)?'frost':/雷|サンダー|稲妻|電/.test(n)?'chain':/闇|吸|呪|毒|血/.test(n)?'vamp':/矢|拳|連|乱|舞|投|くない|手裏剣|蹴/.test(n)?'echo':/光|聖|柱|十字|裁|天/.test(n)?'boom':null;
 if(!m){let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;m=TMOD_CYC[h%TMOD_CYC.length]}return{m,d:TMODN[m]}}

/* ---------- 装備につける ---------- */
function rollTA(it,lg){const P=taPool(it.tj),k=P[RI(0,P.length-1)],nd=TA_NODMG.has(k);
 if(lg){it.tas=[{k,t:'mod'},nd?{k,t:'cd',v:RV(30,40),lo:30,hi:40}:(()=>{const[lo,hi]=DSC(100,150,.015,.035);return{k,t:'dmg',v:RV(lo,hi),lo,hi}})()];return it}
 const t=nd||Math.random()<.35?'cd':'dmg';it.tas=[t==='dmg'?(()=>{const[lo,hi]=DSC(50,100,.015,.035);return{k,t,v:RV(lo,hi),lo,hi}})():{k,t,v:RV(15,30),lo:15,hi:30}];return it}
/* まだ覚えていない隠し技は名前を伏せる */
function tkN(k){return typeof HIDN!=='undefined'&&HIDN[k]&&!(S.tech&&S.tech[k])?'？？？':(TECH[k]||{n:k}).n}
function taDesc(a){const n=tkN(a.k)+(taPool().includes(a.k)||S.job==='mono'?'':'（'+(JOBS[JK.find(j=>JOBS[j].techs&&JOBS[j].techs.includes(a.k))]||{n:'?'}).n+'）');const r=S.showRg!==0&&a.lo!==undefined?`［${a.lo}〜${a.hi}］`:'';return a.t==='dmg'?`◆${n}の威力+${a.v}%${r}`:a.t==='cd'?`◆${n}の待ち時間-${a.v}%${r}`:`◆${n}：${modOf(a.k).d}`}
/* 装備から技ごとの倍率をまとめる（calcのたびに） */
function taCalc(){const m={},c={},md={};for(const[s]of SLOTS){const it=find(S.eq[s]);if(!it||!it.tas)continue;for(const a of it.tas){if(a.t==='dmg')m[a.k]=(m[a.k]||1)*(1+a.v/100);else if(a.t==='cd')c[a.k]=(c[a.k]||1)*(1-a.v/100);else md[a.k]=1}}
 if(S.tmodOn)md[S.tmodOn]=1;for(const k in c)c[k]=Math.max(.3,c[k]);ST.tam=m;ST.tac=c;ST.tmod=md}
{const _calc=calc;calc=function(){const r=_calc.apply(this,arguments);taCalc();return r}}
const taMul=k=>ST.tam&&ST.tam[k]||1,taCd=k=>ST.tac&&ST.tac[k]||1,hasMod=k=>!!(ST.tmod&&ST.tmod[k]),awake=k=>taMul(k)>=TA_WAKE;

/* ---------- 発動中の技の印 ---------- */
function taTag(k,nB,nS){for(let j=nB;j<G.B.length;j++)if(!G.B[j].tk)G.B[j].tk=k;for(let j=nS;j<G.SH.length;j++)if(!G.SH[j].tk)G.SH[j].tk=k}
function dmgT(tk,e,a,o){const p=TKC;TKC=tk||p;damage(e,a,o);TKC=p}
/* 技を使った直後：もう一度・衝撃 */
function taAfter(k,lv,mult){if(!hasMod(k))return;const P=G.P,m=modOf(k).m;
 if(m==='echo')G.B.push({x:0,y:0,t:.45,tk:k,f:()=>{if(!G||G.end)return;txt(G.P.x,G.P.y-66,'もう一度！','#ffd34e',12,.6);techFire(k,lv,mult*.85,nearest(G.P.x,G.P.y,170))}});
 if(m==='shock'){const p=TKC;TKC=k;shock(P.x,P.y,120*(1+ST.area/100),ST.atk*2.4,420,true);TKC=p;part(P.x,P.y-10,18,'#fff6c8',200,1)}}
/* 技のダメージが当たったとき */
function taHit(e,amt,k){if(window.TAHC)TAHC[k]=(TAHC[k]||0)+1;if(awake(k)&&G.t-(e.awT||0)>.12){e.awT=G.t;}if(awake(k)&&e.awT===G.t)part(e.x,e.y-e.r,3,'#ffd34e',110,1);if(!hasMod(k))return;const m=modOf(k).m,p=TKC;TKC=null;
 if(m==='burn'&&G.t-(G.pfT||0)>.12&&(G.pfT=G.t))G.PF.push({x:e.x,y:e.y,r:24*(1+ST.area/200),t:0,d:3,dmg:ST.atk*.55*taMul(k),k,tt:0});
 else if(m==='frost'&&!e.dead){e.sl=Math.max(e.sl||0,2.5);if(G.t-(e.fzT||0)>.4&&(e.fzT=G.t))part(e.x,e.y-e.r,6,'#bfe6ff',90,1)}
 else if(m==='chain'&&G.t-(e.chT||0)>.25&&(e.chT=G.t)){const L=G.E.filter(q=>!q.dead&&q!==e&&Math.hypot(q.x-e.x,q.y-e.y)<150).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y)).slice(0,2);for(const q of L){G.FX.push({k:'bolt',x1:e.x,y1:e.y-e.r,x2:q.x,y2:q.y-q.r,t:0,d:.18});damage(q,amt*.5,{kx:0,ky:0,src:'chain'})}}
 else if(m==='vamp'&&G.t-(G.vpT||0)>.1&&(G.vpT=G.t))heal(Math.max(1,Math.min(G.P.max*.015,amt*.04)),1);
 else if(m==='boom'&&e.hp<=0&&!e.tb){e.tb=1;G.FX.push({k:'ring',x:e.x,y:e.y,t:0,d:.3,r:60});part(e.x,e.y,14,'#ffb347',180,1);for(const q of G.E){if(q.dead||q===e)continue;if(Math.hypot(q.x-e.x,q.y-e.y)<60+q.r)damage(q,Math.max(amt*.6,ST.atk*1.5),{kx:(q.x-e.x)*3,ky:(q.y-e.y)*3,src:'chain'})}}
 else if(m==='pull'&&!e.d.boss&&!e.dead){const P=G.P,d=Math.hypot(P.x-e.x,P.y-e.y);if(d>40){e.x+=(P.x-e.x)*.35;e.y+=(P.y-e.y)*.35}}
 TKC=p}
const taCrit=k=>k&&hasMod(k)&&modOf(k).m==='crit';
/* 自分の炎の床 */
function updTA(dt){if(!G.PF)G.PF=[];if(!G.taW){G.taW=1;const w=tk().filter(k=>k&&awake(k));if(w.length)setTimeout(()=>{if(G&&!G.end){G.banner={a:'ピコーン！',b:w.map(k=>TECH[k].n).join('・')+' が覚醒した',t:0,d:2.2,c:'#ffd34e'};SE.pikon()}},600)}
 for(const f of G.PF){f.t+=dt;f.tt-=dt;if(f.tt<=0){f.tt=.3;for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-f.x,e.y-f.y)<f.r+e.r)dmgT(null,e,f.dmg*.3,{kx:0,ky:0,src:'tech'})}}}G.PF=G.PF.filter(f=>f.t<f.d)}
function drawPF(){if(!G||!G.PF)return;for(const h of G.PF){const[x,y,k]=pj(h.x,h.y),a=Math.min(1,h.t/.2,(h.d-h.t)/.5),f=1+Math.sin(rt*16+h.x)*.12;g.save();g.globalAlpha=.85*a;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,120,30,.45)';g.beginPath();g.ellipse(x,y,h.r*k*f,h.r*.45*k*f,0,0,TAU);g.fill();g.fillStyle='rgba(255,220,120,.6)';g.beginPath();g.ellipse(x,y-2*k,h.r*.5*k,h.r*.22*k,0,0,TAU);g.fill();for(let i=0;i<3;i++){const fx=x+Math.sin(rt*7+i*2+h.x)*h.r*.5*k,fy=y-((rt*40+i*9)%16)*k;g.fillStyle='rgba(255,170,60,.7)';g.beginPath();g.arc(fx,fy,2.2*k,0,TAU);g.fill()}g.restore()}}

/* ---------- 技の強さの欄 ---------- */
function campTA(){const o=$('#taBox');if(!o)return;const ks=[...new Set([...Object.keys(ST.tam||{}),...Object.keys(ST.tac||{}),...Object.keys(ST.tmod||{})])].filter(k=>TECH[k]);
 if(!ks.length){o.innerHTML='<p class="note">技の効果（◆）がついた装備を付けると、ここに技ごとの強さが出る。同じ技の効果は掛け算で重なり、5倍を超えると覚醒する。</p>';return}
 ks.sort((a,b)=>taMul(b)-taMul(a));o.innerHTML=ks.map(k=>{const m=taMul(k),c=taCd(k),w=m>=TA_WAKE,own=taPool().includes(k)||S.job==='mono';return`<div class="tarow${w?' aw':''}${own?'':' off'}"><b>${tkN(k)}</b><span class="tam">×${m.toFixed(1)}</span><span class="tad">${c<1?'待ち時間-'+Math.round((1-c)*100)+'%　':''}${hasMod(k)?modOf(k).d:''}${w?'　<i>覚醒</i>':''}${own?'':'（このジョブでは使えない）'}</span><span class="tab"><i style="width:${Math.min(100,Math.log(m)/Math.log(TA_WAKE)*100)}%"></i></span></div>`}).join('')}

/* ---------- ポーズ ---------- */
function placePause(){const b=$('#pauseB');if(!b)return;const k=cv.getBoundingClientRect().width/LW;Object.assign(b.style,{left:Math.round(192*k)+'px',top:Math.round(38*k)+'px',width:Math.round(30*k)+'px',height:Math.round(18*k)+'px'})}
let pzShown=false;function pauseBtn(){if((!G||G.end)&&!$('#hintOv').hidden){$('#hintOv').hidden=true}const on=!!(G&&!G.end&&G.sp!=='preview'&&!G.fade);if(on!==pzShown){pzShown=on;$('#pauseB').hidden=!on;if(!on){$('#pauseOv').hidden=true}}}
let pzArm=0;
function setPause(v){if(!G||G.end||G.sp==='preview')return;G.pause=v;if(v){const j=jst();$('#pzLv').innerHTML=`${job().n} <b>Lv${j.lv}</b>　${nextTxt(j)}`}$('#pauseOv').hidden=!v;pzArm=0;$('#pzQuit').classList.remove('warn');$('#pzQuit').textContent='あきらめて拠点にもどる';if(BGM.el)BGM.el.volume=bgmVol()*(v?.33:1);if(v)volDraw();if(v){for(const k in keys)delete keys[k];stick=null}}
$('#pauseB').addEventListener('click',e=>{e.stopPropagation();au();SE.pick();setPause(true)});
$('#pzGo').addEventListener('click',e=>{e.stopPropagation();SE.pick();setPause(false)});
$('#pzQuit').addEventListener('click',e=>{e.stopPropagation();if(!pzArm){pzArm=1;e.currentTarget.classList.add('warn');e.currentTarget.textContent='もう一度押すと拠点にもどる';return}setPause(false);if(G&&!G.end){G.P.hp=0;G.end={k:'lose',t:0}}});
addEventListener('keydown',e=>{if(!G||G.end||G.sp==='preview')return;if(e.code==='Escape'||e.code==='KeyP'){setPause(!G.pause);e.preventDefault()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.end&&!G.pause&&G.sp!=='preview')setPause(true)});

/* 次のレベルまで */
function nextTxt(j){if(!j)return'';if(j.lv>=MAXLV)return'最大レベル';const n=xpNeed(j.lv);return'次のLvまで あと '+(n-j.xp).toLocaleString()+'（'+Math.floor(j.xp/n*100)+'%）'}
