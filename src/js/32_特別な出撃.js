/* ===== 特別な出撃（賞金首・欲張りスライムの隠れ家・宝の地図のランク） ===== */
/* ---------- 宝の地図のランク ---------- */
const MAPQ={
 b:{n:'銅',c:'#d08a4a',hm:1.6,dm:1.3,ch:3,lg:.35,bl:1,red:0,gem:2},
 s:{n:'銀',c:'#a9b8c8',hm:2.3,dm:1.55,ch:4,lg:.6,bl:2,red:0,gem:4},
 g:{n:'金',c:'#f5b800',hm:3.2,dm:1.85,ch:5,lg:1,bl:3,red:.02,gem:8}};
function mapsN(){if(!S.mapR){S.mapR={b:S.maps||0,s:0,g:0};S.maps=0}return S.mapR.b+S.mapR.s+S.mapR.g}
/* 銀・金の地図の宝箱は中身が増える */
const _openChest=openChest;
openChest=function(c){_openChest(c);if(!c.q||c.q==='b')return;const o={x:c.x,y:c.y},L=G.L+(c.q==='g'?3:2);drop(o,gen(1,L));if(Math.random()<(c.q==='g'?.6:.3))drop(o,mkSet(JSETOF[dropJob()],L));if(c.q==='g'&&S.ending&&Math.random()<.12)drop(o,legend(gen(1,L)))};

/* ---------- 今日の賞金首 ---------- */
const BTY_PRE=['怒れる','嵐を呼ぶ','不死身の','血に飢えた','黒鉄の','狂乱の','百戦錬磨の','月夜の','呪われし','欲深き'];
function dayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dayHash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%1000003;return h}
function bountyInfo(){const date=dayKey(),h=dayHash(date+'bty'),ths=Object.keys(STE),th=ths[h%ths.length],t=STE[th].b,pool=['shield','fast','fire'],aff=[];
 let x=h;const n=S.ending?3:2;while(aff.length<n){const k=pool[x%pool.length];if(!aff.includes(k))aff.push(k);x=Math.floor(x/3)+7}
 const tp=taPool(S.job),tk=tp.length?tp[dayHash(date+S.job)%tp.length]:null;
 return{date,th,t,aff,tk,nm:BTY_PRE[Math.floor(h/7)%BTY_PRE.length]+(ET[t].n||ENN[t]||t),got:!!(S.bounty&&S.bounty[date])}}
function bountyStart(){const b=bountyInfo();G.bty=b;if(setTheme(b.th)){}stTK=b.th;curBK=STAGE_BGM[b.th]||null;bgm(curBK);G.hm*=1.3;G.dm*=1.15;G.need=45;
 G.banner={a:'今日の賞金首',b:b.nm+' を討て',t:0,d:2.6,c:'#e8352b'}}
/* 番人が出たとき、賞金首に仕立てる */
function bountyAff(e){if(!G||G.sp!=='bounty'||!e.d.boss||e.type!==G.bty.t||G.btyOn)return;G.btyOn=1;const b=G.bty;
 e.aff=b.aff.slice();e.max=e.hp=Math.round(e.d.hp*G.hm*2*(1+.2*e.aff.length));e.sh=e.shm=0;if(e.aff.includes('fast'))e.sp*=1.6;if(e.aff.includes('shield')){e.sh=e.shm=Math.round(e.max*.4);hint('shieldE')}e.ft=0;
 e.nm=b.nm;e.scm=1.15;e.bty=1;setTimeout(()=>{if(G&&G.sp==='bounty')G.banner={a:'賞金首 出現',b:b.nm+'（'+e.aff.map(a=>AFF[a].n).join('・')+'）',t:0,d:2.4,c:'#e8352b'}},50)}
/* 討伐のごほうび（その日はじめての1回だけ確定） */
function bountyLoot(e){if(!e.bty)return;const b=G.bty,L=G.L+2;S.bounty=S.bounty||{};if(S.bounty[b.date]){drop(e,gen(1,L));return}S.bounty[b.date]=1;G.btyGot=1;
 drop(e,mkSet(JSETOF[S.job]||JSETOF[dropJob()],L));
 let it=null;for(let i=0;i<30;i++){const c=gen(1,L);if(c.tj===S.job||i===29){it=c;break}}
 if(b.tk&&it){const nd=TA_NODMG.has(b.tk);if(nd)it.tas=[{k:b.tk,t:'cd',v:RV(23,30),lo:15,hi:30}];else{const[lo,hi]=DSC(50,100,.015,.035);it.tas=[{k:b.tk,t:'dmg',v:RV(Math.round((lo+hi)/2),hi),lo,hi}]}}
 if(it)drop(e,it);if(S.ending&&Math.random()<.25)drop(e,legend(gen(1,L)));S.mat.gem+=6;S.mat.soul+=2;
 txt(e.x,e.y-70,'賞金を手に入れた！','#ffd34e',15,1.8);SE.pikon()}
function bountyResult(k){if(G.sp!=='bounty')return'';return`<tr><td>今日の賞金首</td><td>${k==='clear'?(G.btyGot?'討伐！ 今日の賞金を受け取った':'討伐！（今日の賞金は受け取り済み）'):'取り逃がした'}</td></tr>`}

/* ---------- 欲張りスライムの隠れ家 ---------- */
ET.greed={s:'slime',p:'slimeG',hp:10,sp:150,dmg:0,r:18,sc:5,ai:'flee'};
const greedP=()=>.03*(1+(ST.luck||0)/200);
/* ふつうの出撃の途中でまれに金色の裂け目がひらく。突破すれば入れる */
function greedUpd(dt){if(!G||G.end)return;
 if(!G.sp&&!G.grR&&G.t>20&&!G.fade){G.grR=1;if(Math.random()<greedP()||window.__greed){G.greed=1;G.grX=R(A.x0+60,A.x1-60);G.grY=R(A.y0+40,A.y0+90);SE.pikon();G.banner={a:'金色の裂け目',b:'この層を突破すれば、欲張りスライムの隠れ家へ',t:0,d:2.8,c:'#f5b800'}}}
 if(G.sp!=='greed')return;const e=G.grE;if(!e)return;G.grT-=dt;
 if(!e.dead){e.nm='欲張りスライム　残り'+Math.max(0,Math.ceil(G.grT))+'秒';while(e.hp<e.max*(1-.1*(e.gn+1))&&e.gn<9){e.gn++;const o={x:e.x,y:e.y};drop(o,gen(Math.random()<.55?1:0,G.L+1));S.mat.gem+=1;part(e.x,e.y-14,16,'#ffd34e',200,1);txt(e.x,e.y-34,'ポロッ','#ffd34e',11,.7)}
  if(Math.random()<.35)G.PT.push({x:e.x+R(-12,12),y:e.y-R(4,20),vx:0,vy:-20,t:0,d:.6,c:'#ffd34e',s:2,gl:1});
  if(G.grT<=0){e.dead=1;e.gone=1;part(e.x,e.y-12,30,'#ffd34e',220,1);txt(e.x,e.y-36,'にげられた！','#ffd34e',14,1.4);G.boss=null;clearStage();G.banner={a:'にげられた',b:'拾った宝は持って帰れる',t:0,d:9,c:'#f5b800'}}}}
function greedStart(){G.need=1e9;G.ns=1;setTheme('desert');stTK='desert';G.grT=30;
 const e=spawn('greed',LW/2,(A.y0+A.y1)/2-40);e.pal='slimeG';e.life=999;e.max=e.hp=Math.max(200,Math.round(ST.atk*55));e.gn=0;e.nm='欲張りスライム';e.greedy=1;G.grE=e;G.boss=e;SE.boss();
 G.banner={a:'欲張りスライムの隠れ家',b:'30秒以内に追いつめろ。たたくたびに宝を落とす',t:0,d:2.6,c:'#f5b800'}}
function greedLoot(e){if(!e.greedy)return;const o={x:e.x,y:e.y},L=G.L+3;SE.drop(4);G.flash=.3;G.flashC='#ffe27a';part(e.x,e.y-14,60,'#ffd34e',300,1);
 for(let i=0;i<4;i++)drop(o,gen(1,L));drop(o,mkSet(JSETOF[dropJob()],L));drop(o,Math.random()<.5?mk(BOOKU[RI(0,BOOKU.length-1)]):mkSet(JSETOF[S.job]||JSETOF[dropJob()],L));
 if(S.ending&&Math.random()<.3)drop(o,legend(gen(1,L)));if(Math.random()<1/60)drop(o,mk('ougon'));S.mat.gem+=10;S.mat.iron+=20;txt(e.x,e.y-60,'お宝ザクザク！','#ffd34e',16,1.8)}
/* 裂け目の見た目 */
function drawGreed(){if(!G||!G.greed||G.sp)return;const[x,y,k]=pj(G.grX,G.grY),t=G.t;g.save();g.globalCompositeOperation='lighter';
 const r=(16+Math.sin(t*4)*2)*k;const gr=g.createRadialGradient(x,y,0,x,y,r*2.2);gr.addColorStop(0,'rgba(255,226,120,.75)');gr.addColorStop(1,'rgba(255,190,40,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r*2.2,r*1.1,0,0,TAU);g.fill();
 g.strokeStyle='#fff3b0';g.lineWidth=2.5*k;g.beginPath();g.moveTo(x-r*.9,y-r*.2);g.lineTo(x-r*.3,y+r*.15);g.lineTo(x+r*.1,y-r*.25);g.lineTo(x+r*.5,y+r*.2);g.lineTo(x+r*.95,y-r*.1);g.stroke();g.restore()}
/* ---------- 特別な出撃の画面 ---------- */
function campSpecial(){const b=bountyInfo(),nm=mapsN(),R0=S.mapR;
 const qb=q=>{const Q=MAPQ[q],n=R0[q]||0;return`<button class="mq mq-${q}" ${n?`data-sp="map:${q}"`:'disabled'}><b>${Q.n}</b><small>${n}枚</small></button>`};
 $('#special').innerHTML=
 `<button class="spb2 bounty" data-sp="bounty"><span class="sph2"><b>今日の賞金首</b><em>${b.got?'今日の賞金 受け取り済み':'今日の賞金 まだ'}</em></span>`+
 `<span class="spg">うれしい：1日1回、討伐すると賞金が確定でもらえる。自分のジョブのセット装備・今日の技が強くなる「◆」つきの青装備・魔石${S.ending?'。伝説の装備が出ることも':''}</span>`+
 `<span class="spd">今日の獲物は <b>${b.nm}</b>（${THEMES[b.th].n}）。特徴：${b.aff.map(a=>AFF[a].n).join('・')}。${b.tk&&TECH[b.tk]?'今日の技：'+TECH[b.tk].n+'（'+job().n+'）。':''}HPが高く手ごわい。日付が変わると別の獲物になる。</span></button>`+
 `<div class="spb2 map${nm?'':' off'}"><span class="sph2"><b>宝の地図で出撃</b><em>${nm?'地図 '+nm+'枚':'地図がない'}</em></span>`+
 `<span class="spg">うれしい：ユニーク・セット装備が手に入りやすい。ランクが高いほど敵も宝も豪華</span>`+
 `<span class="spd">銅：宝箱3つ。銀：宝箱4つ・敵がもっと強い・伝説が出やすい。金：宝箱5つ・とても強い・エンディング後は番人が伝説を必ず落とし、赤の装備が出ることも。地図はボスがたまに落とす（深淵では銀・金が出やすい）。</span>`+
 `<span class="mqs">${['b','s','g'].map(qb).join('')}</span></div>`+
 `<div class="spb2 greed off"><span class="sph2"><b>欲張りスライムの隠れ家</b><em>どこかに入口がある</em></span>`+
 `<span class="spg">うれしい：たたくたびに宝を落とし、たおすと宝が山ほど出る</span>`+
 `<span class="spd">ふつうの出撃の途中、まれに「金色の裂け目」がひらく。その層を突破すると入れる。逃げ足が速く、30秒で逃げてしまう。</span></div>`}
