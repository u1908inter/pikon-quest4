/* ---------- 技の説明 ---------- */
const TDESC={senpu:'まわりをぐるりと斬り、まとめて吹っ飛ばす',ryusei:'前へ一直線に突進し、通り道の敵を貫く',kabuto:'前を叩きつけ、全員を吹っ飛ばして一瞬止める',shinku:'衝撃波を3方向に飛ばす',kiaitame:'しばらく攻撃+50%',hayate:'近くの3体へ次々と飛びこんで斬る',
 meteor:'狙った場所に大きな雷を落とし、まわりを吹っ飛ばす',frost:'まわりを凍らせて足を止める',thunder:'空からいくつもの隕石が降りそそぎ、近くの敵を焼く',ignis:'前へ炎の爆発が連なる',gravity:'敵を一か所に引き寄せて爆発',barrier:'3回までダメージを防ぐ',
 rain:'狙った場所に矢の雨を降らせる',pierce:'敵をつらぬく矢を放つ',kakusan:'9本の矢を扇形に放つ',bakuya:'当たると大爆発する矢',takame:'しばらく攻撃がすべて会心',backstep:'後ろへ跳びながら5本撃つ',
 hyaku:'目の前を拳の連打で打ちまくり、最後に吹っ飛ばす',kikou:'気の弾を前へ放ち、敵をつらぬく',shoryu:'突き上げて大きく吹っ飛ばす',senpuk:'回し蹴りでまわりを吹っ飛ばす',moko:'しばらく攻撃+60%',tenshin:'敵の背後へ回りこみ、反撃の構え',
 gorei:'仲間が敵へ飛びかかる。倒れた仲間も起きる',nawa:'縄で敵を縛る。しばらく魔物が仲間になりやすい',kyoka:'しばらく仲間の攻撃2倍',muchiarashi:'まわりを鞭でなぎ払う',iyauta:'仲間を全回復、自分も回復',hoko:'まわりの敵をすくませて止める',
 nusumu:'駆け抜けて、触れた敵から物を盗む',kagenui:'短剣を扇形に投げて足止め',kemuri:'煙で姿をくらまし、まわりの敵を止める',kosoku:'目の前を5回すばやく斬る',dokuha:'しばらく攻撃に毒がつく',tozokuri:'しばらく攻撃のたびに盗める',
 iyashi:'自分と仲間を回復し、一瞬無敵',seichu:'近くの敵の足もとに光の柱',seiheki:'まわりに光の壁を張る。ふれた敵を押しかえして焼き、敵の弾を消す（3秒）',shukufuku:'しばらく受けるダメージ半分',sabaki:'いちばん強い敵に特大の光の柱',jouka:'敵の盾・弾・炎の床を消す',
 mfire:'剣が炎をまとい、斬った敵が爆発する',mthun:'剣が雷をまとい、斬った敵から雷が連鎖する',mice:'剣が氷をまとい、斬った敵が凍る',makenha:'衝撃波を飛ばし、先で爆発',rune:'しばらく振るたびに小爆発',retsu:'魔法剣をまとって3回転斬り',
 bunshin:'影の分身が一緒に斬りかかる',shuri:'まわり全方向に手裏剣を投げる',kawari:'1回だけダメージを防ぎ、分身も出る',enbu:'5体の間を飛び回って斬る',kunai:'まわりに苦無が降りそそぐ',shinobi:'しばらく速さ+50%、すべて会心',
 holycross:'十字に光の柱を立てる',aegis:'しばらく攻撃をすべて盾で防ぐ',holyblade:'光の衝撃波を放つ',grandcross:'足もとに光の十字架を刻み、十字に沿って敵を焼き払う。少し回復',inori:'回復して、しばらく自動回復',tatebash:'盾で殴って前の敵を止める',
 s_fire:'炎の魔人：近くの敵を次々と爆発',s_ice:'氷の女王：画面中の敵を凍らせる',s_thun:'雷の老人：たくさんの敵に雷',s_earth:'大地の巨人：地面の敵をまとめて吹っ飛ばす',s_gem:'宝石獣：4回まで防いで回復',s_dragon:'竜王：敵の群れの真ん中に特大の爆発',
 jump:'高く飛び上がり、近くの敵へ落ちて打ち砕く',highjump:'もっと高く飛んで、威力2倍',rasen:'前へ6回すばやく突く',yarinage:'敵をつらぬく槍を投げる',ryunoiki:'前へ竜の炎を吐く',ryukon:'しばらく攻撃+50%'};
for(const k in TDESC)if(TECH[k])TECH[k].d=TDESC[k];

/* ---------- 技の見本（拠点から、かかしを相手に技を見る） ---------- */
ET.dummy={s:'slime',p:'dummyP',hp:1e9,sp:0,dmg:0,r:12,sc:3,ai:'still',kb:.5,sq:1};ENN.dummy='かかし';PAL.dummyP={g:'#c8b88a',d:'#8a7a50',e:'#3a2a1a',w:'#fff'};
let PV=null;
function startPreview(k){const j0=S.job,oj=k!=='__chg'&&JK.find(j=>JOBS[j].techs.includes(k));if(oj&&oj!==S.job)S.job=oj;const keep={n:S.tech[k]?S.tech[k].n:0,teq:(S.teq[S.job]||[]).slice(),job:j0};start(1);bgmLow();G.sp='preview';G.ns=1;G.rooms=0;G.need=1e9;G.crack=null;G.banner=null;G.AL=[];
 for(let i=0;i<5;i++){const e=spawn('dummy',LW/2+(i-2)*30,A.y1-150-(i%2)*26);e.hx=e.x;e.hy=e.y}
 PV={k,keep,t:1.2};$('#pad').hidden=true;$('#pvBox').hidden=false;$('#pvName').textContent=k==='__chg'?'ため攻撃：'+CHG[S.job]:TECH[k].n;$('#pvDesc').textContent=k==='__chg'?'攻撃ボタンを長押しして、離すと出る。1秒ためると最大':(TECH[k].d||'')+'　（待ち時間 '+TECH[k].cd+'秒）'}
function previewUpd(dt){if(!PV||!G||G.sp!=='preview')return;const P=G.P;P.hp=P.max;
 for(const e of G.E){if(e.d.ai!=='still')continue;if(!e.fly&&Math.hypot(e.x-e.hx,e.y-e.hy)>2){e.x+=(e.hx-e.x)*Math.min(1,dt*2);e.y+=(e.hy-e.y)*Math.min(1,dt*2)}e.hp=e.max=1e9}
 PV.t-=dt;if(PV.t>0)return;PV.t=3;P.x=LW/2;P.y=A.y1-90;P.face=-Math.PI/2;P.dash=0;P.jump=null;P.jz=0;P.cd=[0,0];
 if(PV.k==='__chg'){P.sw=-9;chargeFire(1);return}
 const had=!!S.tech[PV.k];if(!had)S.tech[PV.k]={n:PV.keep.n};S.teq[S.job]=[PV.k,PV.keep.teq[1]];useTech(0);S.tech[PV.k].n=PV.keep.n;if(!had)delete S.tech[PV.k];S.teq[S.job]=PV.keep.teq.slice()}
function endPreview(){if(!PV)return;S.teq[S.job]=PV.keep.teq.slice();S.job=PV.keep.job;calc();PV=null;G=null;$('#pvBox').hidden=true;$('#pad').hidden=true;fit();camp()}

/* ---------- はじめての人への説明 ---------- */
const TUT=[
 ['ようこそ','ピコーン・クエスト4は、魔物を倒して装備を集め、ジョブを育てていく見下ろし型のアクションRPG。1回の出撃で1つの層をすすむ。'],
 ['うごく','画面下の操作エリアの左側をドラッグすると歩く。パソコンなら WASD か 矢印キー。'],
 ['攻撃と吹っ飛ばし','攻撃ボタン（J・スペース）で攻撃。3回目の攻撃で敵を吹っ飛ばす。吹っ飛んだ敵は壁で跳ね返り、ほかの敵を巻きこむ。'],
 ['JUST','攻撃のあと、主人公のまわりの輪が縮みきって金色に光った瞬間にもう一度攻撃すると「JUST」。必ず吹っ飛ばし、ダメージ1.8倍。'],
 ['回避','回避ボタン（K・Shift）で前へ転がる。地面の赤い予兆が消える直前に避けると「ジャスト回避」で、時間がゆっくりになる。'],
 ['ひらめき','JUSTを決めると、ときどき「ピコーン！」と技をひらめく。技を強い敵のそばで使うと、その先の技をひらめくことも。頭上に電球が出た敵がねらい目。技は技ボタン（U・I）で使う。'],
 ['ため攻撃','攻撃ボタンを長押しすると力がたまり、離すとジョブごとのため攻撃が出る。1秒ためると最大。'],
 ['盾の敵','青い盾をまとった敵には、ふつうの攻撃はほとんど効かない。JUST・ため攻撃・吹っ飛ばした敵をぶつけると大きく削れる。盾の敵の攻撃をジャスト回避すると盾にひびが入り、3秒間はどの攻撃でも削れる。12回叩いても割れる。'],
 ['部屋を進む','1つの層は4つの部屋。敵を倒すと部屋のボスが出て、倒すと奥へ進む。4部屋目の番人を倒すと層を突破。'],
 ['拠点','出撃のあとは拠点に戻る。拾った装備を付ける・ジョブを育てる・カードを挿す・鍛冶で装備を作る。わからないときは、各タブの上の説明を見てね。']];
let tutI=0;
/* ひらめきの流れを図で見せる */
const TUTF={'ひらめき':'<div class="tfig"><div><b>💡</b><span>頭上に電球が出た<br>敵を見つける</span></div><i>→</i><div><b>⚔</b><span>そばで技を使う<br>（JUSTでもOK）</span></div><i>→</i><div><b class="pk">ピコーン！</b><span>新しい技を<br>ひらめく</span></div></div><p class="tfn">ひらめいた技はその場で使える。強い敵ほどひらめきやすい。</p>'};
let tutAt=0;function showTut(){tutI=0;$('#tut').hidden=false;tutDraw()}
/* チュートリアル中はスペース・Jなどで進まない（ボタンにフォーカスがあってもキーで押されないように） */
addEventListener('keydown',e=>{const t=$('#tut');if(t&&!t.hidden&&(e.code==='Space'||e.code==='KeyJ'||e.code==='Enter')){e.preventDefault();e.stopImmediatePropagation()}},true);
function tutDraw(){tutAt=performance.now();const[t,d]=TUT[tutI];$('#tutT').textContent=t;$('#tutD').textContent=d;{const f=$('#tutFig');if(f)f.innerHTML=TUTF[t]||''}$('#tutN').textContent=(tutI+1)+' / '+TUT.length;$('#tutNext').textContent=tutI<TUT.length-1?'つぎへ':'はじめる';$('#tutPrev').style.visibility=tutI?'visible':'hidden'}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='tutNext'){if(performance.now()-tutAt<600)return;b.blur();if(tutI<TUT.length-1){tutI++;tutDraw()}else{$('#tut').hidden=true;S.tut=1;save()}}else if(b.id==='tutPrev'){if(tutI>0){tutI--;tutDraw()}}else if(b.id==='pvBack')endPreview()});
/* 戦闘中のひとことヒント（はじめて起きたときに1回だけ） */
const HINTS={shield:'盾にひびが入った！3秒間はどの攻撃でも盾を削れる',shieldE:'青い盾の敵：JUST・ため攻撃で削れる。攻撃をジャスト回避すると盾にひびが入る',drop:'装備が落ちた！突破すると持ち帰れる。拠点の「装備」タブで付けよう',tech:'技をひらめいた！画面右下の技ボタンで使える。この技を強い敵のそばで使うと、次の技をひらめくかも。拠点の「スキル」タブで系統図を見られる',room:'部屋を突破！4部屋目の番人を倒すと、この層をクリア',elite:'エリート出現。頭の上の能力に注意。盾はJUST・ため攻撃・ぶつけた敵で崩せる。ジャスト回避でひびが入り、12回叩いても割れる',card:'カードを手に入れた！拠点の「カード」タブで装備の◇に挿せる',ally:'魔物が仲間になった！拠点の「仲間」タブで連れていく仲間を選べる',bullet:'弾を撃つ敵。近接攻撃をタイミングよく振ると弾き返せる',crack:'壁にひびがある。吹っ飛ばした敵をぶつけると…？',boss:'ボスの攻撃は赤い予兆を見てよけよう。消える直前に回避するとジャスト回避'};
function hint(k){if(!S||S.hints[k]||!G||G.sp==='preview')return;S.hints[k]=1;showHintOv(HINTS[k])}
function drawHint(){if(!G||!G.hint)return;const h=G.hint;h.t+=1/60;if(h.t>h.d){G.hint=null;return}const a=Math.min(1,h.t*4,(h.d-h.t)*2),w=LW-24;g.save();g.globalAlpha=a;g.font='700 11px "M PLUS Rounded 1c",sans-serif';const lines=[];let cur='';for(const ch of h.s){if(g.measureText(cur+ch).width>w-36){lines.push(cur);cur=ch}else cur+=ch}lines.push(cur);const hh=14+lines.length*15,y=64;
 g.fillStyle='rgba(21,19,26,.88)';g.fillRect(12,y,w,hh);g.fillStyle='#ffd34e';g.fillRect(12,y,4,hh);g.font='800 13px "M PLUS Rounded 1c",sans-serif';g.fillText('💡',20,y+20);g.font='700 11px "M PLUS Rounded 1c",sans-serif';g.fillStyle='#f2ede4';lines.forEach((l,i)=>g.fillText(l,40,y+19+i*15));g.restore()}
