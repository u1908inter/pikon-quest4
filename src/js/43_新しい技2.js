/* ===== 新しい技・第2弾（残り9ジョブの3段目と隠し技）。見た目はすべて専用 ===== */
Object.assign(TECH,{
 senretsu:{n:'千裂拳',s:'千裂',cd:9,d:'拳の残像を扇状に連打し、最後に正面へ巨大な拳を叩きこむ'},
 kikoho:{n:'気功砲',s:'気砲',cd:11,d:'太い気の光線を1.6秒照射する。照射中も向きを変えられる'},
 tenshoryu:{n:'天昇竜',s:'天昇',cd:9,d:'竜の形の気が立ちのぼり、まわりの敵を何度も巻き上げる'},
 muga:{n:'無我の境地',s:'無我',cd:18,d:'6秒間、ふつうの攻撃がすべてJUSTになる'},
 hyakuju:{n:'百獣の鞭',s:'百獣',cd:8,d:'鞭が獣の頭の形になり、前方へ3回噛みつく'},
 soukou:{n:'総攻撃',s:'総攻',cd:14,d:'仲間全員が、それぞれの持ち技を一斉に放つ'},
 kizuna:{n:'絆の守り',s:'絆',cd:18,d:'10秒間、受けるダメージが半分になり、倒れた仲間がすぐ起きる'},
 gattai:{n:'魔獣合体',s:'合体',cd:22,d:'仲間の力が集まり、巨大な魔獣となって10秒暴れ回る'},
 gosso:{n:'ごっそり',s:'根こそぎ',cd:12,d:'まわりの敵全員から、一度に盗む'},
 yamiuchi:{n:'闇討ち',s:'闇討',cd:10,d:'闇にまぎれ、いちばん強い敵の背後から急所を一突き（必ず会心）'},
 dokuarashi:{n:'猛毒の嵐',s:'毒嵐',cd:11,d:'毒の霧がうずを巻き、中の敵に毒が重なっていく（4秒）'},
 tozokuo:{n:'盗賊王',s:'盗王',cd:20,d:'12秒間、倒した敵が必ず装備を落とす'},
 tennosabaki:{n:'天の裁き',s:'天裁',cd:10,d:'白い羽根が舞い落ち、触れた場所に光が降る'},
 kiseki:{n:'奇跡',s:'奇跡',cd:24,d:'20秒以内に倒れるダメージを受けたら、一度だけ全回復して立ち上がる'},
 seiiki:{n:'聖域',s:'聖域',cd:14,d:'足もとに魔法陣を張る。中の敵は遅くなり、敵の弾は消える（6秒）'},
 shinsei:{n:'神聖なる光',s:'神光',cd:22,d:'画面全体が白く光り、全部の敵に大ダメージ。自分は全回復'},
 mbaku:{n:'魔法剣・爆',s:'爆剣',cd:9,d:'剣を突き立て、前方へ溶岩の柱が地割れのように噴き上がる'},
 mgou:{n:'魔法剣・轟',s:'轟剣',cd:13,d:'頭上に雷雲がわき、8秒間ふつうの攻撃のたびに落雷する'},
 mhyoga:{n:'魔法剣・氷河',s:'氷河',cd:10,d:'前方に氷の柱が並んで突き出し、触れた敵を閉じこめる'},
 mniji:{n:'魔法剣・虹',s:'虹剣',cd:20,d:'10秒間、ふつうの攻撃のたびに炎・雷・氷のどれかが出る'},
 fuuma:{n:'風魔手裏剣',s:'風魔',cd:8,d:'巨大な手裏剣を投げ、ブーメランのように戻ってくる'},
 tajuu:{n:'多重影分身',s:'多重',cd:16,d:'8秒間、分身が4体になって一緒に斬りかかる'},
 kakurei:{n:'隠れ身一閃',s:'一閃',cd:10,d:'姿を消して前へ抜け、一拍おいて通り道の敵が斬れる'},
 oboro:{n:'奥義・朧',s:'朧',cd:20,d:'10秒間、攻撃を受けると分身が身代わりになり反撃する'},
 tenkou:{n:'天光聖剣',s:'天光',cd:10,d:'空から巨大な光の剣が降って突き刺さり、まわりを打ち砕く'},
 furaku:{n:'不落の砦',s:'砦',cd:16,d:'4秒間その場で盾を構え、攻撃を防いで相手へはね返す'},
 seikojin:{n:'聖光陣',s:'聖陣',cd:16,d:'光の剣6本を円形に刺す。内側では回復し、剣にふれた敵は焼かれる（6秒）'},
 shinseiken:{n:'神聖剣',s:'神剣',cd:20,d:'剣が巨大化して一回転し、まわりの広い範囲をなぎ払う'},
 fushicho:{n:'不死鳥',s:'不死鳥',cd:16,d:'炎の鳥が画面を横切って焼く。30秒以内に倒れたら一度だけ復活'},
 tsukime:{n:'月の女神',s:'月',cd:18,d:'夜になり満月が出る。敵は眠って止まり、自分と仲間は回復'},
 kyoshin:{n:'天空の巨神',s:'巨神',cd:16,d:'巨大な腕が空から降りてきて、敵の群れを3回叩きつぶす'},
 zenin:{n:'全員集合',s:'集合',cd:30,d:'6体の幻獣が一斉に現れて、それぞれの技を放つ'},
 tenryu:{n:'天竜落とし',s:'天竜',cd:11,d:'画面の外まで跳び、影の場所へ炎をまとって落ちる。あとに炎が残る'},
 ryugaso:{n:'竜牙槍',s:'竜牙',cd:9,d:'投げた槍が途中で5本の牙に分かれ、敵を追いかける'},
 ryuka:{n:'竜化',s:'竜化',cd:22,d:'10秒間竜の姿になり、ふつうの攻撃が炎の息になる'},
 ryujin:{n:'竜神降臨',s:'竜神',cd:24,d:'竜の幻影が空を回り、6秒間地上へ火の玉を落とし続ける'}});
const T3={bu:['senretsu','kikoho','tenshoryu','muga'],mamono:['hyakuju','soukou','kizuna','gattai'],tozoku:['gosso','yamiuchi','dokuarashi','tozokuo'],soryo:['tennosabaki','kiseki','seiiki','shinsei'],mken:['mbaku','mgou','mhyoga','mniji'],ninja:['fuuma','tajuu','kakurei','oboro'],paladin:['tenkou','furaku','seikojin','shinseiken'],summon:['fushicho','tsukime','kyoshin','zenin'],dragoon:['tenryu','ryugaso','ryuka','ryujin']};
Object.assign(HIDC,{muga:'HPが2割以下のときに、JUSTを決める（通算30回）',gattai:'仲間を3体連れて、ボスを倒す（通算10回）',tozokuo:'敵から盗む（通算300回）',shinsei:'ダメージを受けずにボスを倒す（通算5回）',mniji:'魔法剣をまとったまま敵を倒す（通算500体）',oboro:'分身がいるあいだに、JUSTを決める（通算100回）',shinseiken:'女神の盾で防ぐ（通算300回）',zenin:'召喚した幻獣で、ボスにとどめを刺す（通算10回）',ryujin:'ジャンプ中にボスを倒す（通算10回）'});
for(const j in T3){const T=TREE[j],[a,b,c,h]=T3[j];T.L[0].push(a);T.L[1].push(b);T.L[2].push(c);T.H=h;
 T.L.forEach((ln,l)=>ln.forEach((k,s)=>{TINFO[k]={j,l,s,pre:s?ln[s-1]:null}}));TINFO[h]={j,l:-1,s:3,pre:null,hid:1};
 JOBS[j].techs=[0,1,2].flatMap(s=>T.L.map(ln=>ln[s]).filter(Boolean)).concat([h])}
PAL.dragonR={e:'#ffd34e',y:'#ffd34e',m:'#2f8f4a',c:'#1a4a2a',k:'#ff6a30',q:'#7fd06a'};
/* --- 武闘家 --- */
XT.senretsu=(lv,m)=>{const P=G.P;for(let i=0;i<22;i++)later(i*.04,()=>{const a=P.face+R(-.6,.6),d=R(24,72),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;G.FX.push({k:'x_gfist',x,y,a,t:0,d:.18});hitC(x,y,22,ST.atk*.55*m,{});if(i%2)noise(.03,.08,2400)});
 later(.95,()=>{const x=P.x+Math.cos(P.face)*46,y=P.y+Math.sin(P.face)*46;G.FX.push({k:'x_bfist',x,y,a:P.face,t:0,d:.4});G.shake=10;SE.slam();hitC(x,y,58,ST.atk*4*m,e=>({kx:Math.cos(P.face)*620,ky:Math.sin(P.face)*620,launch:!e.d.boss}))})};
XT.kikoho=(lv,m)=>{const P=G.P;P.beamT=G.t+1.9;G.FX.push({k:'x_kbeam',t:0,d:1.9});tone('sawtooth',110,1.9,.07,160,0,{br:3,at:.3});
 for(let i=0;i<16;i++)later(.3+i*.1,()=>{const a=P.face,L=arenaLen(P.x,P.y,a);for(const e of G.E){if(e.dead||!onLine(e,P.x,P.y,a,L,36))continue;damage(e,ST.atk*.75*m,{kx:Math.cos(a)*90,ky:Math.sin(a)*90,src:'tech'})}})};
XT.tenshoryu=(lv,m)=>{const P=G.P,x=P.x,y=P.y;G.FX.push({k:'x_drise',x,y,t:0,d:1.1});tone('sine',300,1,.06,1200,0,{at:.2});
 for(let i=0;i<3;i++)later(.15+i*.3,()=>{for(const e of G.E){if(e.dead)continue;const d=Math.hypot(e.x-x,e.y-y);if(d>100+e.r)continue;damage(e,ST.atk*1.7*m,{kx:(x-e.x)*2,ky:(y-e.y)*2,launch:!e.d.boss,src:'tech'})}})};
XT.muga=()=>{const P=G.P;P.mugaT=G.t+6;G.slow=Math.max(G.slow||0,.5);G.FX.push({k:'x_gaura',t:0,d:6});txt(P.x,P.y-70,'無我の境地','#ffd34e',15,1.4);tone('sine',523,1.2,.06,1046,0,{at:.3})};
/* --- 魔物使い --- */
XT.hyakuju=(lv,m)=>{const P=G.P;for(let i=0;i<3;i++)later(i*.22,()=>{const a=P.face+(i-1)*.35,x=P.x+Math.cos(a)*50,y=P.y+Math.sin(a)*50;G.FX.push({k:'x_bite',x,y,a,t:0,d:.25});noise(.06,.14,1200);hitC(x,y,38,ST.atk*2.2*m,e=>({kx:Math.cos(a)*260,ky:Math.sin(a)*260}))})};
XT.soukou=()=>{const P=G.P;G.FX.push({k:'x_rally',t:0,d:.8});txt(P.x,P.y-70,'総攻撃！','#ff9ac0',15,1.2);for(const o of G.AL){if(o.down)continue;o.skT=0;o.atkUp=G.t+5;txt(o.x,o.y-30,'！','#ff4a4a',16,.6)}tone('square',660,.12,.05,0,0,{rv:0});tone('square',990,.16,.05,0,.1,{rv:0})};
XT.kizuna=()=>{const P=G.P;P.kizT=G.t+10;P.kizRev=1;G.FX.push({k:'x_threads',t:0,d:10});txt(P.x,P.y-70,'絆の守り','#ffb0d0',14,1.2);tone('sine',784,.5,.05,1046)};
XT.gattai=(lv,m)=>{const P=G.P,a=G.AL.find(o=>!o.down);const t=a?a.a.t:'slime',d=ET[t]||ET.slime;G.FX.push({k:'x_beast',s:d.s,p:d.p,t:0,d:10});G.flash=.3;G.flashC='#ffb0d0';SE.boss();
 for(let i=0;i<20;i++)later(.4+i*.48,()=>{G.shake=Math.max(G.shake,7);G.FX.push({k:'shock',x:P.x,y:P.y,r:84,t:0,d:.35});hitC(P.x,P.y,84,ST.atk*2.4*m,e=>{const b=Math.atan2(e.y-P.y,e.x-P.x);return{kx:Math.cos(b)*420,ky:Math.sin(b)*420,launch:!e.d.boss}});SE.slam()})};
/* --- 盗賊 --- */
XT.gosso=()=>{const P=G.P;let n=0;for(const e of G.E){if(e.dead||Math.hypot(e.x-P.x,e.y-P.y)>260)continue;stealFrom(e);n++;for(let i=0;i<5;i++){const t=R(.25,.5);G.PT.push({x:e.x,y:e.y,vx:(P.x-e.x)/t,vy:(P.y-e.y)/t,t:0,d:t,c:'#ffd34e',s:3,gl:1,ghost:1,puff:1,h:20})}}G.FX.push({k:'x_bag',t:0,d:.9});noise(.4,.1,3000,{ty:'bandpass',f2:800})};
XT.yamiuchi=(lv,m)=>{const P=G.P,t=G.E.filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<360).sort((a,b)=>b.hp-a.hp)[0];G.FX.push({k:'x_dark',t:0,d:.9});P.inv=Math.max(P.inv,.8);if(!t)return;
 later(.3,()=>{if(t.dead)return;const a=Math.atan2(t.y-P.y,t.x-P.x);P.x=clampX(t.x+Math.cos(a)*(t.r+14));P.y=clampY(t.y+Math.sin(a)*(t.r+14));P.face=a+Math.PI;
  later(.15,()=>{G.FX.push({k:'x_rslash',x:t.x,y:t.y,t:0,d:.4});G.stop=Math.max(G.stop,.12);const ct=P.critT;P.critT=G.t+.05;damage(t,ST.atk*8*m,{src:'tech'});P.critT=ct;noise(.1,.25,5000,{ty:'highpass'})})})};
XT.dokuarashi=(lv,m)=>{const P=G.P,x=P.x,y=P.y;G.FX.push({k:'x_miasma',x,y,t:0,d:4});noise(4,.06,700,{at:.5});
 for(let i=0;i<13;i++)later(i*.3,()=>{for(const e of G.E){if(e.dead||Math.hypot(e.x-x,e.y-y)>105+e.r)continue;const d0=e.ps&&e.ps.t>0?e.ps.d:0;e.ps={t:3,k:.5,d:Math.min(ST.atk*2,d0+ST.atk*.12*m)};damage(e,ST.atk*.2*m,{src:'tech'})}})};
XT.tozokuo=()=>{const P=G.P;P.kingT=G.t+12;G.FX.push({k:'x_coins',t:0,d:12});txt(P.x,P.y-70,'盗賊王','#ffd34e',15,1.3);SE.drop(3)};
/* --- 僧侶 --- */
XT.tennosabaki=(lv,m)=>{const P=G.P;for(let i=0;i<26;i++)later(i*.09,()=>{const x=clampX(P.x+R(-190,190)),y=clampY(P.y+R(-140,140)),sd=Math.random()*9;G.FX.push({k:'x_feather',x,y,sd,t:0,d:.7});later(.7,()=>{G.FX.push({k:'x_glow',x,y,t:0,d:.35});hitC(x,y,32,ST.atk*1.6*m,{});if(once('tns',70))tone('sine',1568+R(-200,200),.2,.03)})})};
XT.kiseki=()=>{const P=G.P;P.kisekiT=G.t+20;G.FX.push({k:'x_halo',t:0,d:20});txt(P.x,P.y-70,'奇跡の加護','#fff3b0',14,1.2);tone('sine',1046,.8,.05,0,0,{det:6})};
XT.seiiki=()=>{const P=G.P,x=P.x,y=P.y,f={k:'x_sanct',x,y,r:115,t:0,d:6};G.FX.push(f);tone('triangle',660,1,.05,0,0,{det:8,at:.2});
 for(let i=0;i<30;i++)later(i*.2,()=>{for(const e of G.E){if(e.dead||Math.hypot(e.x-x,e.y-y)>115+e.r)continue;e.sl=Math.max(e.sl||0,.5)}G.EB=G.EB.filter(b=>{const hit=Math.hypot(b.x-x,b.y-y)<115;if(hit)part(b.x,b.y,4,'#fff6c8',80,1);return!hit})})};
XT.shinsei=(lv,m)=>{const P=G.P;G.FX.push({k:'x_white',t:0,d:1.4});G.flash=.5;G.flashC='#ffffff';G.stop=Math.max(G.stop,.25);tone('sine',1046,1.4,.07,0,0,{det:8,at:.1});
 later(.3,()=>{for(const e of G.E)if(!e.dead)damage(e,ST.atk*6*m,{src:'tech'});heal(P.max)})};
/* --- 魔法剣士 --- */
XT.mbaku=(lv,m)=>{const P=G.P,a=P.face;for(let i=0;i<7;i++)later(i*.08,()=>{const x=clampX(P.x+Math.cos(a)*(30+i*30)),y=clampY(P.y+Math.sin(a)*(30+i*30));G.FX.push({k:'x_erupt',x,y,t:0,d:.5});G.shake=Math.max(G.shake,4);if(i%2)SE.slam();hitC(x,y,34,ST.atk*2.4*m,e=>({kx:Math.cos(a)*200,ky:Math.sin(a)*200,launch:!e.d.boss}))})};
XT.mgou=()=>{const P=G.P;P.gouT=G.t+8;G.FX.push({k:'x_cloud',t:0,d:8});tone('sawtooth',80,.8,.05,60,0,{br:2,at:.3});txt(P.x,P.y-70,'魔法剣・轟','#ffe066',14,1)};
XT.mhyoga=(lv,m)=>{const P=G.P,a=P.face;for(let i=0;i<6;i++)later(i*.07,()=>{const x=clampX(P.x+Math.cos(a)*(34+i*30)),y=clampY(P.y+Math.sin(a)*(34+i*30));G.FX.push({k:'x_ice',x,y,t:0,d:1.6,sd:i});noise(.08,.1,6000,{ty:'highpass'});hitC(x,y,28,ST.atk*2*m,e=>{if(!e.d.boss)e.sl=Math.max(e.sl||0,3);return{}})})};
XT.mniji=()=>{const P=G.P;P.nijiT=G.t+10;G.FX.push({k:'x_rainb',t:0,d:10});txt(P.x,P.y-70,'魔法剣・虹','#ffb0f0',14,1.2);tone('triangle',784,.6,.05,1568,0,{det:10})};
/* --- 忍者 --- */
XT.fuuma=(lv,m)=>{const P=G.P,a=P.face,f={k:'x_bshuri',x:P.x,y:P.y,t:0,d:1.3};G.FX.push(f);const out=new Set(),back=new Set();noise(1.2,.06,2000,{ty:'bandpass',q:2});
 for(let i=0;i<=24;i++)later(i*.05,()=>{const q=i<=12?i/12:(24-i)/12,base=i<=12?[f.sx??(f.sx=P.x),f.sy??(f.sy=P.y)]:[P.x,P.y];const D=Math.min(230,arenaLen(base[0],base[1],a));f.x=clampX(base[0]+Math.cos(a)*D*q);f.y=clampY(base[1]+Math.sin(a)*D*q);const set=i<=12?out:back;for(const e of G.E){if(e.dead||set.has(e))continue;if(Math.hypot(e.x-f.x,e.y-f.y)<30+e.r){set.add(e);damage(e,ST.atk*2.3*m,{src:'tech'})}}})};
XT.tajuu=()=>{const P=G.P;P.clone4T=G.t+8;P.cloneT=Math.max(P.cloneT||0,G.t+8);for(let i=0;i<4;i++){const a=P.face+Math.PI/4+i*Math.PI/2;G.FX.push({k:'x_smoke',x:P.x+Math.cos(a)*34,y:P.y+Math.sin(a)*34,t:0,d:.5})}txt(P.x,P.y-70,'多重影分身','#c0c4d0',14,1.1);noise(.3,.14,1500)};
XT.kakurei=(lv,m)=>{const P=G.P,a=P.face,x0=P.x,y0=P.y,L=Math.min(170,arenaLen(x0,y0,a)-10);G.FX.push({k:'x_smoke',x:x0,y:y0,t:0,d:.5});P.x=clampX(x0+Math.cos(a)*L);P.y=clampY(y0+Math.sin(a)*L);P.inv=Math.max(P.inv,.6);G.FX.push({k:'x_smoke',x:P.x,y:P.y,t:0,d:.5});noise(.06,.12,6000,{ty:'highpass'});
 const vic=G.E.filter(e=>!e.dead&&onLine(e,x0,y0,a,L,40));later(.3,()=>{vic.forEach((e,i)=>later(i*.04,()=>{if(e.dead)return;G.FX.push({k:'x_bloom',x:e.x,y:e.y,t:0,d:.35,sd:i});damage(e,ST.atk*4.5*m,{src:'tech'})}));if(vic.length)noise(.15,.2,4500,{ty:'highpass'})})};
XT.oboro=()=>{const P=G.P;P.oboroT=G.t+10;G.FX.push({k:'x_mist',t:0,d:10});txt(P.x,P.y-70,'奥義・朧','#c8d0e0',14,1.2);noise(.6,.06,900,{at:.2})};
/* --- 聖騎士 --- */
XT.tenkou=(lv,m,n)=>{const P=G.P,tx=clampX(n?n.x:P.x+Math.cos(P.face)*110),ty=clampY(n?n.y:P.y+Math.sin(P.face)*110),f={k:'x_bsword',x:tx,y:ty,t:0,d:1.3};G.FX.push(f);tone('sine',1320,.5,.05,440);
 later(.45,()=>{G.shake=12;G.flash=.15;G.flashC='#fff6c8';SE.boom();G.FX.push({k:'shock',x:tx,y:ty,r:105,t:0,d:.4});hitC(tx,ty,105,ST.atk*5*m,e=>{const b=Math.atan2(e.y-ty,e.x-tx);return{kx:Math.cos(b)*480,ky:Math.sin(b)*480,launch:!e.d.boss}})})};
XT.furaku=()=>{const P=G.P;P.fortT=G.t+4;P.fortX=P.x;P.fortY=P.y;G.FX.push({k:'x_fort',t:0,d:4});txt(P.x,P.y-70,'不落の砦','#ffe9a8',14,1);tone('square',300,.3,.06,0,0,{br:3})};
XT.seikojin=(lv,m)=>{const P=G.P,x=P.x,y=P.y,r=92;G.FX.push({k:'x_sring',x,y,r,t:0,d:6});tone('triangle',880,.6,.05,1320,0,{det:8});
 for(let i=0;i<30;i++)later(i*.2,()=>{if(Math.hypot(P.x-x,P.y-y)<r)heal(P.max*.006,1);for(const e of G.E){if(e.dead)continue;const d=Math.hypot(e.x-x,e.y-y);if(Math.abs(d-r)<18+e.r)damage(e,ST.atk*.9*m,{kx:(e.x-x)/d*220,ky:(e.y-y)/d*220,src:'tech'})}})};
XT.shinseiken=(lv,m)=>{const P=G.P,a0=P.face;G.FX.push({k:'x_bspin',x:P.x,y:P.y,a:a0,t:0,d:.7});P.inv=Math.max(P.inv,.7);noise(.6,.2,1500,{ty:'bandpass',f2:400,rv:1});const hit=new Set();
 for(let i=0;i<12;i++)later(i*.05,()=>{const a=a0+i/12*TAU;for(const e of G.E){if(e.dead||hit.has(e))continue;const d=Math.hypot(e.x-P.x,e.y-P.y),ea=Math.atan2(e.y-P.y,e.x-P.x);if(d<190+e.r&&Math.abs(Math.atan2(Math.sin(ea-a),Math.cos(ea-a)))<.45){hit.add(e);damage(e,ST.atk*6*m,{kx:Math.cos(ea)*520,ky:Math.sin(ea)*520,launch:!e.d.boss,src:'tech'})}}})};
/* --- 召喚士 --- */
XT.fushicho=(lv,m)=>{const P=G.P,y=P.y,dir=Math.cos(P.face)>=0?1:-1,f={k:'x_phoenix',y,dir,t:0,d:1.2};G.FX.push(f);P.phxT=G.t+30;tone('sawtooth',440,1,.05,1320,0,{br:4,at:.2});const hit=new Set();
 for(let i=0;i<=12;i++)later(i*.1,()=>{const x=dir>0?A.x0+(A.x1-A.x0)*i/12:A.x1-(A.x1-A.x0)*i/12;for(const e of G.E){if(e.dead||hit.has(e))continue;if(Math.abs(e.x-x)<40&&Math.abs(e.y-y)<70+e.r){hit.add(e);damage(e,ST.atk*3.2*m,{src:'tech'});e.fireT=G.t+3}}})};
XT.tsukime=(lv,m)=>{const P=G.P;G.FX.push({k:'x_moon',t:0,d:4});tone('sine',392,2,.05,0,0,{det:6,at:.6});for(const e of G.E){if(e.dead)continue;if(!e.d.boss)e.sl=Math.max(e.sl||0,4);else e.sl=Math.max(e.sl||0,1.2);e.zzT=G.t+4}heal(P.max*.3);for(const o of G.AL){if(o.down){o.down=0;o.dt=0}o.hp=Math.min(o.max,o.hp+o.max*.5)}};
XT.kyoshin=(lv,m)=>{for(let i=0;i<3;i++)later(i*.55,()=>{const P=G.P,t=nearN(8,300).sort((a,b)=>nearN(9,70,b.x,b.y).length-nearN(9,70,a.x,a.y).length)[0],x=t?t.x:clampX(P.x+R(-80,80)),y=t?t.y:clampY(P.y+R(-60,60));G.FX.push({k:'x_arm',x,y,t:0,d:.6});
 later(.35,()=>{G.shake=12;SE.slam();for(let j=0;j<14;j++)G.PT.push({x:x+R(-40,40),y:y+R(-14,14),vx:R(-60,60),vy:R(-30,10),t:0,d:.7,c:'#b8a888',s:R(4,7),ghost:1,puff:1});hitC(x,y,82,ST.atk*3.4*m,e=>({launch:false}))})})};
XT.zenin=(lv,m)=>{const ks=['s_fire','s_ice','s_thun','s_earth','s_gem','s_dragon'];G.FX.push({k:'x_six',t:0,d:2.4});SE.boss();ks.forEach((k,i)=>later(.5+i*.3,()=>{try{summonOnce(k,m*.6,1)}catch(e){}}))};
/* --- 竜騎士 --- */
XT.tenryu=(lv,m,n)=>{const P=G.P,tx=clampX(n?n.x:P.x+Math.cos(P.face)*120),ty=clampY(n?n.y:P.y+Math.sin(P.face)*120);P.hideT=G.t+1;P.inv=Math.max(P.inv,1.1);G.FX.push({k:'x_dshadow',x:tx,y:ty,t:0,d:1});tone('sine',200,.9,.05,90,0,{at:.6});
 later(1,()=>{P.x=tx;P.y=ty;G.shake=14;SE.boom();G.FX.push({k:'x_flare',x:tx,y:ty,t:0,d:.6});hitC(tx,ty,110,ST.atk*5*m,e=>{const b=Math.atan2(e.y-ty,e.x-tx);return{kx:Math.cos(b)*520,ky:Math.sin(b)*520,launch:!e.d.boss}});G.FX.push({k:'x_ffloor',x:tx,y:ty,t:0,d:2.5});
  for(let i=0;i<8;i++)later(.3+i*.3,()=>hitC(tx,ty,70,ST.atk*.5*m,{}))})};
XT.ryugaso=(lv,m)=>{const P=G.P,a=P.face,sx=P.x+Math.cos(a)*90,sy=P.y+Math.sin(a)*90;G.FX.push({k:'x_spear',x:sx,y:sy,a,t:0,d:.3,st:0});noise(.1,.1,2500);
 later(.18,()=>{for(let f=0;f<5;f++){const fg={k:'x_fang',x:sx,y:sy,a:a+(f-2)*.5,t:0,d:1.2};G.FX.push(fg);const hit=new Set();for(let i=0;i<22;i++)later(i*.05,()=>{const t=nearest(fg.x,fg.y,240);if(t){const ta=Math.atan2(t.y-fg.y,t.x-fg.x);let d=Math.atan2(Math.sin(ta-fg.a),Math.cos(ta-fg.a));fg.a+=Math.max(-.35,Math.min(.35,d))}fg.x=clampX(fg.x+Math.cos(fg.a)*22);fg.y=clampY(fg.y+Math.sin(fg.a)*22);for(const e of G.E){if(e.dead||hit.has(e))continue;if(Math.hypot(e.x-fg.x,e.y-fg.y)<e.r+12){hit.add(e);damage(e,ST.atk*2*m,{src:'tech'})}}})}SE.slam()})};
XT.ryuka=()=>{const P=G.P;P.dragT=G.t+10;G.flash=.25;G.flashC='#7fd06a';SE.boss();for(let i=0;i<24;i++){const a=i/24*TAU;G.PT.push({x:P.x,y:P.y,vx:Math.cos(a)*140,vy:Math.sin(a)*90,t:0,d:.6,c:'#7fd06a',s:3,gl:1,h:20})}txt(P.x,P.y-80,'竜化！','#7fd06a',16,1.2)};
XT.ryujin=(lv,m)=>{G.FX.push({k:'x_dsky',t:0,d:6.4});SE.boss();for(let i=0;i<15;i++)later(.4+i*.4,()=>{const P=G.P,t=nearN(6,320)[RI(0,5)]||null,x=t?t.x:clampX(P.x+R(-150,150)),y=t?t.y:clampY(P.y+R(-110,110));G.FX.push({k:'x_fball',x,y,t:0,d:.4});later(.4,()=>{G.FX.push({k:'x_flare',x,y,t:0,d:.45});G.shake=Math.max(G.shake,5);hitC(x,y,52,ST.atk*2.2*m,{});if(once('rj',120))SE.boom()})})};
/* ===== 技の効果を支える処理 ===== */
/* 竜化：竜の姿で、ふつうの攻撃が炎の息になる／轟：ふつうの攻撃のたびに落雷／虹：ふつうの攻撃のたびに属性 */
{const _sw=swing;swing=function(step,just){const r=_sw.apply(this,arguments);const P=G.P;
 if(G.t<(P.dragT||0)){const a=P.face;G.FX.push({k:'x_breath',x:P.x,y:P.y,a,t:0,d:.35});for(const e of G.E){if(e.dead)continue;const d=Math.hypot(e.x-P.x,e.y-P.y),ea=Math.atan2(e.y-P.y,e.x-P.x);if(d<130+e.r&&Math.abs(Math.atan2(Math.sin(ea-a),Math.cos(ea-a)))<.5){damage(e,ST.atk*1.4,{src:'breath'});e.fireT=G.t+2}}if(once('brth',150))noise(.3,.1,900,{f2:300})}
 if(G.t<(P.gouT||0)){const t=nearest(P.x,P.y,140);if(t){G.FX.push({k:'x_zap',x:t.x,y:t.y,t:0,d:.25,sd:Math.random()*9});damage(t,ST.atk*1.6,{src:'tech'});if(once('gou',90))SE.thunder()}}
 if(G.t<(P.nijiT||0)){const t=nearest(P.x,P.y,90);if(t){const el=RI(0,2);G.FX.push({k:'x_rbslash',x:P.x,y:P.y,a:P.face,c:el,t:0,d:.25});if(el===0){G.FX.push({k:'x_flare',x:t.x,y:t.y,t:0,d:.35});hitC(t.x,t.y,40,ST.atk*1.2,{})}else if(el===1){G.FX.push({k:'x_zap',x:t.x,y:t.y,t:0,d:.25,sd:Math.random()*9});damage(t,ST.atk*1.5,{src:'tech'})}else{if(!t.d.boss)t.sl=Math.max(t.sl||0,2);G.FX.push({k:'x_ice',x:t.x,y:t.y,t:0,d:.8,sd:1});damage(t,ST.atk*1.1,{src:'tech'})}}}
 return r}}
/* 無我の境地：ふつうの攻撃がすべてJUST（JWに組みこみ）／砦：その場から動けない */
/* ダメージを受けたとき：絆・奇跡・朧・砦・不死鳥 */
{const _h=hurt;hurt=function(dmg){const P=G&&G.P;if(!P||P.inv>0||G.end)return _h.apply(this,arguments);
 if(G.t<(P.fortT||0)){P.inv=.3;const t=nearest(P.x,P.y,160);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.3,r:50});txt(P.x,P.y-52,'はね返した！','#ffe9a8',12,.7);if(t)damage(t,ST.atk*3,{kx:(t.x-P.x)*3,ky:(t.y-P.y)*3,src:'tech'});return}
 if(G.t<(P.oboroT||0)){P.inv=.5;G.FX.push({k:'x_smoke',x:P.x,y:P.y,t:0,d:.5});txt(P.x,P.y-52,'朧','#c8d0e0',13,.7);P.cloneT=Math.max(P.cloneT||0,G.t+2);hitC(P.x,P.y,80,ST.atk*3,e=>({kx:(e.x-P.x)*4,ky:(e.y-P.y)*4}));return}
 if(G.t<(P.kizT||0))dmg*=.5;
 const before=P.hp,r=_h.call(this,dmg);
 if(P.hp<=0&&before>0){if(G.t<(P.kisekiT||0)){P.kisekiT=0;P.hp=P.max;P.inv=1.5;G.FX.push({k:'x_wings',t:0,d:1.2});txt(P.x,P.y-80,'奇跡！','#fff3b0',18,1.4);SE.pikon();if(G.end&&G.end.k==='over'){G.end=null;G.banner=null}}
  else if(G.t<(P.phxT||0)){P.phxT=0;P.hp=Math.round(P.max*.5);P.inv=1.5;G.FX.push({k:'x_flare',x:P.x,y:P.y,t:0,d:.7});txt(P.x,P.y-80,'不死鳥の炎で復活！','#ff9a3c',15,1.4);SE.pikon();if(G.end&&G.end.k==='over'){G.end=null;G.banner=null}}}
 return r}}
/* 毎フレーム：砦で動かない、絆で仲間がすぐ起きる、盗賊王 */
{const _hu=hirameUpd;hirameUpd=function(dt){_hu(dt);if(!G||G.end)return;const P=G.P;if(G.t<(P.fortT||0)){P.x=P.fortX;P.y=P.fortY;P.mvx=0;P.mvy=0}
 if(G.t<(P.kizT||0))for(const o of G.AL)if(o.down){o.down=0;o.dt=0;o.hp=Math.round(o.max*.6);part(o.x,o.y-10,10,'#ffb0d0',120,1)}}}
/* 分身4体 */
{const _cp=clonePos;clonePos=function(i){const P=G.P;if(G.t<(P.clone4T||0)){const a=P.face+Math.PI/4+i*Math.PI/2;return[P.x+Math.cos(a)*34,P.y+Math.sin(a)*34]}return _cp(i)}}
/* 盗んだ回数、倒したときの処理（盗賊王・隠し技の条件） */
{const _st=stealFrom;stealFrom=function(e){const was=e.stolen;const r=_st.apply(this,arguments);if(!was&&e.stolen&&G)hidAdd('tozokuo');return r}}
{const _hk=hirameKill;hirameKill=function(e){_hk(e);if(!G)return;const P=G.P,lt=G.lt&&G.t-G.lt.t<2?G.lt.k:null,tk2=TKC||lt;
 if(G.t<(P.kingT||0)&&!e.d.metal)drop(e,gen(Math.random()<.5?1:0,G.L+1));
 if(P.ench&&G.t<P.ench.t)hidAdd('mniji');
 if(e.d.boss){if(S.party.length>=3)hidAdd('gattai');if(!G.hurtN)hidAdd('shinsei');if(P.jump)hidAdd('ryujin');if(tk2&&/^s_/.test(tk2))hidAdd('zenin')}}}
/* JUSTのたびに：無我（HP2割以下で3回）・朧（分身中に10回） */
{const _je=justEvent;justEvent=function(){_je.apply(this,arguments);if(!G||G.sp==='preview')return;const P=G.P;if(P.hp<=P.max*.2)hidAdd('muga');if(G.t<(P.cloneT||0))hidAdd('oboro')}}
/* 女神の盾で防いだ回数（通算） */
{const _tx=txt;txt=function(x,y,s){if(s==='防いだ！'&&S&&S.job==='paladin')hidAdd('shinseiken');return _tx.apply(this,arguments)}}
/* ===== 専用の見た目（第2弾） ===== */
const ring=(x,y,rx,ry,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.stroke()};
{const _dx2=drawX;drawX=function(f,p){const K=f.k,P=G.P,fd=p>.85?(1-p)/.15:p<.1?p/.1:1;g.save();g.globalCompositeOperation='source-over';let done=1;
 if(K==='x_gfist'){const[x,y,k]=pj(f.x,f.y);g.globalAlpha=(1-p)*.7;g.fillStyle='#ffe0b0';g.strokeStyle='#8a5a30';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y-16*k,(8+p*4)*k,(7+p*3)*k,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(x-6*k,y-19*k);g.lineTo(x+6*k,y-19*k);g.stroke()}
 else if(K==='x_bfist'){const[x,y,k]=pj(f.x,f.y),s=(18+p*10)*k;g.globalAlpha=1-p;g.fillStyle='#ffd0a0';g.strokeStyle='#15131a';g.lineWidth=3;g.beginPath();g.ellipse(x,y-20*k,s*1.2,s,0,0,TAU);g.fill();g.stroke();for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(x+i*s*.5,y-20*k-s*.6);g.lineTo(x+i*s*.5,y-20*k-s*.1);g.stroke()}g.globalCompositeOperation='lighter';ring(x,y,s*2.4*(.6+p),s*.9*(.6+p),`rgba(255,220,150,${1-p})`,3)}
 else if(K==='x_kbeam'){if(G.t<(P.beamT||0)){const a=P.face,L=arenaLen(P.x,P.y,a),[x,y,k]=pj(P.x,P.y),[x2,y2]=pj(P.x+Math.cos(a)*L,P.y+Math.sin(a)*L),w=(p<.16?p/.16:1)*(1+Math.sin(G.t*40)*.06);g.globalCompositeOperation='lighter';g.lineCap='round';g.strokeStyle='rgba(255,150,50,.55)';g.lineWidth=40*w*k;g.beginPath();g.moveTo(x,y-16*k);g.lineTo(x2,y2-16*k);g.stroke();g.strokeStyle='rgba(255,240,200,.95)';g.lineWidth=14*w*k;g.stroke();if(p<.16){g.fillStyle='rgba(255,200,120,.8)';g.beginPath();g.arc(x+Math.cos(a)*14*k,y-16*k,(6+p*60)*k,0,TAU);g.fill()}}}
 else if(K==='x_drise'){const[x,y,k]=pj(f.x,f.y);g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const q=i/14,h=(q*150*p+q*40)*k,a=q*TAU*2+p*8,r=(36*(1-q*.5))*k;g.fillStyle=`rgba(255,${180-q*80},60,${(1-p)*(1-q*.4)})`;g.beginPath();g.arc(x+Math.cos(a)*r,y-h+Math.sin(a)*r*.35,(9-q*4)*k,0,TAU);g.fill()}const hh=(150*p+40)*k;g.fillStyle=`rgba(255,240,180,${1-p})`;g.beginPath();g.moveTo(x-8*k,y-hh);g.lineTo(x+8*k,y-hh);g.lineTo(x,y-hh-16*k);g.fill()}
 else if(K==='x_gaura'){const[x,y,k]=pj(P.x,P.y);g.globalCompositeOperation='lighter';g.globalAlpha=fd*.75;const gr=g.createRadialGradient(x,y-16*k,4,x,y-16*k,34*k);gr.addColorStop(0,'rgba(255,230,120,.7)');gr.addColorStop(1,'rgba(255,200,40,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y-16*k,34*k,0,TAU);g.fill();if(Math.random()<.4)G.PT.push({x:P.x+R(-12,12),y:P.y,vx:0,vy:0,t:0,d:.5,c:'#ffe27a',s:2.5,gl:1,ghost:1,h:R(0,30),rise:30})}
 else if(K==='x_bite'){const[x,y,k]=pj(f.x,f.y),o=p<.5?1-p*2:0,s=26*k;g.fillStyle='#f2ede4';g.strokeStyle='#15131a';g.lineWidth=2;g.globalAlpha=1-p*.8;for(const sg of[-1,1]){g.beginPath();const yy=y-18*k+sg*(4+o*14)*k;g.moveTo(x-s,yy);for(let i=0;i<=5;i++)g.lineTo(x-s+i*s*.4,yy+sg*(i%2?-1:1)*-7*k);g.lineTo(x+s,yy);g.stroke()}g.fillStyle='#ff3a20';g.beginPath();g.arc(x-s*.6,y-18*k-(10+o*14)*k,3*k,0,TAU);g.fill()}
 else if(K==='x_rally'){g.globalCompositeOperation='lighter';const[x,y,k]=pj(P.x,P.y);for(const o of G.AL){if(o.down)continue;const[u,v]=pj(o.x,o.y);g.strokeStyle=`rgba(255,150,200,${1-p})`;g.lineWidth=2.5;g.setLineDash([6,5]);g.beginPath();g.moveTo(x,y-14*k);g.lineTo(u,v-12*k);g.stroke()}}
 else if(K==='x_threads'){if(G.t<(P.kizT||0)){const[x,y,k]=pj(P.x,P.y);g.globalCompositeOperation='lighter';g.globalAlpha=fd*(.6+.3*Math.sin(G.t*6));for(const o of G.AL){const[u,v]=pj(o.x,o.y);g.strokeStyle='#ffb0d0';g.lineWidth=1.8;g.beginPath();g.moveTo(x,y-14*k);g.quadraticCurveTo((x+u)/2,(y+v)/2-30*k,u,v-12*k);g.stroke()}}}
 else if(K==='x_beast'){const[x,y,k]=pj(P.x,P.y);g.globalAlpha=fd*.85;try{put(f.s,f.p,x,y-(6+Math.abs(Math.sin(G.t*5))*8)*k,7.5,false,0,P.face-Math.PI/2,k)}catch(e){}g.globalCompositeOperation='lighter';g.globalAlpha=fd*.3;ring(x,y,60*k,22*k,'#ffb0d0',3)}
 else if(K==='x_bag'){const[x,y,k]=pj(P.x,P.y),s=(1+Math.sin(p*Math.PI)*.3)*k;g.globalAlpha=fd;g.fillStyle='#a07040';g.strokeStyle='#15131a';g.lineWidth=2;g.beginPath();g.ellipse(x,y-48*k,14*s,12*s,0,0,TAU);g.fill();g.stroke();g.fillStyle='#ffd34e';g.font=`800 ${12*s}px sans-serif`;g.textAlign='center';g.fillText('¥',x,y-44*k)}
 else if(K==='x_dark'){g.globalAlpha=(p<.3?p/.3:1-(p-.3)/.7)*.6;g.fillStyle='#05030a';g.fillRect(-30,-30,LW+60,LH+60)}
 else if(K==='x_rslash'){const[x,y,k]=pj(f.x,f.y);g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,40,40,${1-p})`;g.lineWidth=(6-p*4)*k;g.lineCap='round';g.beginPath();g.moveTo(x-34*k,y-40*k);g.lineTo(x+34*k,y+4*k);g.stroke();g.strokeStyle=`rgba(255,220,220,${1-p})`;g.lineWidth=2;g.stroke()}
 else if(K==='x_miasma'){const[x,y,k]=pj(f.x,f.y);g.globalAlpha=fd*.75;for(let i=0;i<16;i++){const a=i/16*TAU+G.t*(i%2?1.2:-.9),r=(30+((i*37)%70))*k;g.fillStyle=i%3?'rgba(150,70,190,.45)':'rgba(110,200,90,.35)';g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r*.4-10*k,(16+i%4*4)*k,0,TAU);g.fill()}}
 else if(K==='x_coins'){if(Math.random()<.35*fd){const a=R(0,TAU);G.PT.push({x:P.x+Math.cos(a)*R(10,40),y:P.y+Math.sin(a)*R(5,20),vx:0,vy:0,t:0,d:.7,c:'#ffd34e',s:4,gl:1,ghost:1,h:R(40,70),rise:-50})}const[x,y,k]=pj(P.x,P.y);g.globalCompositeOperation='lighter';g.globalAlpha=fd*.4;ring(x,y,22*k,8*k,'#ffd34e',2)}
 else if(K==='x_feather'){const[x,y,k]=pj(f.x,f.y),hh=(1-p)*170*k,sw=Math.sin(p*9+f.sd)*14*k,fx=x+sw,fy=y-hh-6*k;g.globalAlpha=Math.min(1,p*4);g.translate(fx,fy);g.rotate(Math.sin(p*9+f.sd)*.6);g.fillStyle='#ffffff';g.strokeStyle='#c8c0b0';g.lineWidth=1;g.beginPath();g.ellipse(0,0,4*k,10*k,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(0,-10*k);g.lineTo(0,12*k);g.stroke()}
 else if(K==='x_glow'){const[x,y,k]=pj(f.x,f.y);g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y-6*k,0,x,y-6*k,40*k);gr.addColorStop(0,`rgba(255,255,230,${1-p})`);gr.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y-6*k,40*k,0,TAU);g.fill()}
 else if(K==='x_halo'){if(G.t<(P.kisekiT||0)){const[x,y,k]=pj(P.x,P.y);g.globalCompositeOperation='lighter';g.globalAlpha=.8;ring(x,y-46*k+Math.sin(G.t*3)*2*k,10*k,3.5*k,'#fff3b0',2.5)}}
 else if(K==='x_wings'){const[x,y,k]=pj(P.x,P.y),s=Math.min(1,p*3)*k;g.globalAlpha=1-p;g.fillStyle='#ffffff';g.strokeStyle='#d8d0c0';for(const sg of[-1,1]){g.beginPath();g.moveTo(x,y-24*k);g.quadraticCurveTo(x+sg*50*s,y-70*s,x+sg*70*s,y-30*s);g.quadraticCurveTo(x+sg*40*s,y-20*s,x,y-18*k);g.fill();g.stroke()}}
 else if(K==='x_sanct'){const[x,y,k]=pj(f.x,f.y),r=f.r*k*Math.min(1,p*6);g.globalCompositeOperation='lighter';g.globalAlpha=fd;ring(x,y,r,r*.38,'rgba(255,246,200,.9)',2.5);ring(x,y,r*.8,r*.3,'rgba(255,246,200,.6)',1.5);g.strokeStyle='rgba(255,246,200,.75)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<=6;i++){const a=i*2/6*TAU+G.t*.6,u=x+Math.cos(a)*r*.8,v=y+Math.sin(a)*r*.3;i?g.lineTo(u,v):g.moveTo(u,v)}g.stroke();g.beginPath();for(let i=0;i<=6;i++){const a=(i*2+1)/6*TAU+G.t*.6,u=x+Math.cos(a)*r*.8,v=y+Math.sin(a)*r*.3;i?g.lineTo(u,v):g.moveTo(u,v)}g.stroke()}
 else if(K==='x_white'){g.globalAlpha=p<.2?p/.2:1-(p-.2)/.8;g.fillStyle='#ffffff';g.fillRect(-30,-30,LW+60,LH+60)}
 else if(K==='x_erupt'){const[x,y,k]=pj(f.x,f.y),h=(p<.3?p/.3:1-(p-.3)/.7)*60*k;g.fillStyle='#5a2a14';g.beginPath();g.moveTo(x-12*k,y);g.lineTo(x-4*k,y-h*.8);g.lineTo(x+3*k,y-h);g.lineTo(x+12*k,y);g.fill();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,120,30,${1-p})`;g.beginPath();g.moveTo(x-7*k,y);g.lineTo(x+1*k,y-h*1.1);g.lineTo(x+8*k,y);g.fill()}
 else if(K==='x_cloud'){if(G.t<(P.gouT||0)){const[x,y,k]=pj(P.x,P.y);g.globalAlpha=fd*.85;g.fillStyle='#3a3a4a';for(let i=0;i<5;i++){g.beginPath();g.arc(x+(i-2)*11*k,y-72*k+Math.sin(G.t*2+i)*2*k,(10+(i%2)*4)*k,0,TAU);g.fill()}if(Math.floor(G.t*7)%5===0){g.fillStyle='rgba(255,240,120,.5)';g.beginPath();g.arc(x,y-70*k,22*k,0,TAU);g.fill()}}}
 else if(K==='x_zap'){const[x,y,k]=pj(f.x,f.y),pt=jag(x,y-120*k,x,y-8*k,6,7*k,f.sd);g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,240,140,${1-p})`;g.lineWidth=3;g.beginPath();pt.forEach(([u,v],j)=>j?g.lineTo(u,v):g.moveTo(u,v));g.stroke()}
 else if(K==='x_ice'){const[x,y,k]=pj(f.x,f.y),h=Math.min(1,p*8)*(36+f.sd%3*8)*k;g.globalAlpha=p>.75?(1-p)/.25:1;g.fillStyle='rgba(190,235,255,.9)';g.strokeStyle='#5aa0d0';g.lineWidth=1.5;g.beginPath();g.moveTo(x-10*k,y);g.lineTo(x-3*k,y-h);g.lineTo(x+4*k,y-h*.85);g.lineTo(x+10*k,y);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x-2*k,y-h*.8,2*k,h*.5)}
 else if(K==='x_rainb'){if(G.t<(P.nijiT||0)){const[x,y,k]=pj(P.x,P.y);g.globalCompositeOperation='lighter';g.globalAlpha=fd*.5;['#ff5a50','#ffd34e','#7fe08a','#7fc0ff','#c08aff'].forEach((c,i)=>ring(x,y,(16+i*3)*k,(6+i)*k,c,1.5))}}
 else if(K==='x_rbslash'){const[x,y,k]=pj(f.x,f.y),c=['#ff6a3c','#ffe066','#9fdcff'][f.c];g.globalCompositeOperation='lighter';g.strokeStyle=c;g.globalAlpha=1-p;g.lineWidth=5*k;g.beginPath();g.arc(x,y-14*k,44*k,f.a-1,f.a+1);g.stroke()}
 else if(K==='x_bshuri'){const[x,y,k]=pj(f.x,f.y),s=26*k,ro=G.t*22;g.translate(x,y-18*k);g.rotate(ro);g.fillStyle='#8d99ae';g.strokeStyle='#15131a';g.lineWidth=2;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,r=i%2?s*.32:s;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke();g.fillStyle='#15131a';g.beginPath();g.arc(0,0,4*k,0,TAU);g.fill()}
 else if(K==='x_smoke'){const[x,y,k]=pj(f.x,f.y);g.globalAlpha=(1-p)*.8;g.fillStyle='#c8c8d0';for(let i=0;i<6;i++){const a=i/6*TAU;g.beginPath();g.arc(x+Math.cos(a)*14*k*(.5+p),y-12*k+Math.sin(a)*8*k*(.5+p),(9+p*8)*k,0,TAU);g.fill()}}
 else if(K==='x_bloom'){const[x,y,k]=pj(f.x,f.y);g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(230,240,255,${1-p})`;g.lineWidth=2.5;for(let i=0;i<3;i++){const a=f.sd+i*1.05,L=(10+p*26)*k;g.beginPath();g.moveTo(x-Math.cos(a)*L,y-14*k-Math.sin(a)*L);g.lineTo(x+Math.cos(a)*L,y-14*k+Math.sin(a)*L);g.stroke()}}
 else if(K==='x_mist'){if(G.t<(P.oboroT||0)){const[x,y,k]=pj(P.x,P.y);g.globalAlpha=fd*.4;g.fillStyle='#d0d8e8';for(let i=0;i<8;i++){const a=i/8*TAU+G.t;g.beginPath();g.arc(x+Math.cos(a)*22*k,y-12*k+Math.sin(a)*9*k,12*k,0,TAU);g.fill()}}}
 else if(K==='x_bsword'){const[x,y,k]=pj(f.x,f.y),q=Math.min(1,p/.35),yy=y-(1-q*q)*260*k,s=k*1.6;g.globalAlpha=p>.8?(1-p)/.2:1;g.fillStyle='rgba(255,250,220,.95)';g.strokeStyle='#d8b84e';g.lineWidth=2;g.beginPath();g.moveTo(x,yy+4*s);g.lineTo(x-7*s,yy-20*s);g.lineTo(x-7*s,yy-70*s);g.lineTo(x+7*s,yy-70*s);g.lineTo(x+7*s,yy-20*s);g.closePath();g.fill();g.stroke();g.fillStyle='#d8b84e';g.fillRect(x-18*s,yy-76*s,36*s,6*s);g.fillRect(x-3*s,yy-96*s,6*s,20*s);if(q>=1){g.globalCompositeOperation='lighter';ring(x,y,(40+p*80)*k,(14+p*28)*k,`rgba(255,240,170,${1-p})`,3)}}
 else if(K==='x_fort'){if(G.t<(P.fortT||0)){const a=P.face,[x,y,k]=pj(P.x+Math.cos(a)*22,P.y+Math.sin(a)*22);g.globalCompositeOperation='lighter';g.globalAlpha=fd*(.7+.2*Math.sin(G.t*8));g.fillStyle='rgba(255,236,150,.35)';g.strokeStyle='#ffe9a8';g.lineWidth=3;g.beginPath();g.ellipse(x,y-22*k,30*k,26*k,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(x,y-44*k);g.lineTo(x,y);g.moveTo(x-18*k,y-22*k);g.lineTo(x+18*k,y-22*k);g.stroke()}}
 else if(K==='x_sring'){const[x,y,k]=pj(f.x,f.y);g.globalAlpha=fd;for(let i=0;i<6;i++){const a=i/6*TAU,[u,v,kk]=pj(f.x+Math.cos(a)*f.r,f.y+Math.sin(a)*f.r*.9),h=Math.min(1,p*10)*30*kk;g.fillStyle='rgba(255,250,220,.95)';g.strokeStyle='#d8b84e';g.lineWidth=1.5;g.beginPath();g.moveTo(u,v);g.lineTo(u-4*kk,v-h*.7);g.lineTo(u-4*kk,v-h);g.lineTo(u+4*kk,v-h);g.lineTo(u+4*kk,v-h*.7);g.closePath();g.fill();g.stroke();g.fillStyle='#d8b84e';g.fillRect(u-8*kk,v-h-3*kk,16*kk,3*kk)}g.globalCompositeOperation='lighter';ring(x,y,f.r*k,f.r*.9*k*.38*2.4/2.4,'rgba(255,240,170,.35)',1.5)}
 else if(K==='x_bspin'){const[x,y,k]=pj(f.x,f.y),a=f.a+p*TAU,L=190;g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const b=a-i*.12,[u,v]=pj(f.x+Math.cos(b)*L,f.y+Math.sin(b)*L);g.strokeStyle=`rgba(255,250,210,${(1-p)*(1-i*.18)})`;g.lineWidth=(16-i*3)*k;g.lineCap='round';g.beginPath();g.moveTo(x,y-16*k);g.lineTo(u,v-16*k);g.stroke()}}
 else if(K==='x_phoenix'){const x0=f.dir>0?A.x0:A.x1,x1=f.dir>0?A.x1:A.x0,wx=x0+(x1-x0)*p,[x,y,k]=pj(wx,f.y),fl=Math.sin(G.t*20)*10*k;g.globalCompositeOperation='lighter';for(let i=1;i<8;i++){const[u,v]=pj(wx-f.dir*i*18,f.y);g.fillStyle=`rgba(255,${150-i*12},40,${.6-i*.07})`;g.beginPath();g.arc(u,v-40*k,(10-i)*k,0,TAU);g.fill()}g.fillStyle='rgba(255,180,60,.95)';g.beginPath();g.moveTo(x+f.dir*18*k,y-40*k);g.lineTo(x-f.dir*10*k,y-52*k-fl);g.lineTo(x-f.dir*4*k,y-40*k);g.lineTo(x-f.dir*10*k,y-28*k+fl);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+f.dir*12*k,y-41*k,2*k,0,TAU);g.fill()}
 else if(K==='x_moon'){const a=p<.15?p/.15:p>.8?(1-p)/.2:1;g.globalAlpha=a*.55;g.fillStyle='#0a0a28';g.fillRect(-30,-30,LW+60,LH+60);g.globalAlpha=a;g.fillStyle='#fff6c8';g.beginPath();g.arc(LW*.72,A.y0-10,36,0,TAU);g.fill();g.fillStyle='rgba(255,246,200,.15)';g.beginPath();g.arc(LW*.72,A.y0-10,60,0,TAU);g.fill();g.fillStyle='#e8dca8';g.beginPath();g.arc(LW*.72-10,A.y0-16,7,0,TAU);g.arc(LW*.72+12,A.y0,5,0,TAU);g.fill();g.fillStyle='#c8d0ff';g.font='800 12px sans-serif';for(const e of G.E){if(e.dead||!(e.zzT>G.t))continue;const[u,v,k]=pj(e.x,e.y);g.fillText('Zz',u+8*k,v-(e.r*2+8)*k-Math.sin(G.t*3)*3)}}
 else if(K==='x_arm'){const[x,y,k]=pj(f.x,f.y),q=Math.min(1,p/.55),yy=y-(1-q*q)*240*k;g.globalAlpha=p>.85?(1-p)/.15:1;g.fillStyle='#9a8a70';g.strokeStyle='#4a3a28';g.lineWidth=2;g.fillRect(x-16*k,yy-260*k,32*k,230*k);g.strokeRect(x-16*k,yy-260*k,32*k,230*k);g.fillStyle='#b8a888';g.beginPath();g.ellipse(x,yy-22*k,34*k,22*k,0,0,TAU);g.fill();g.stroke();for(let i=-2;i<=1;i++){g.beginPath();g.moveTo(x+i*13*k+6*k,yy-40*k);g.lineTo(x+i*13*k+6*k,yy-14*k);g.stroke()}if(q>=1){g.globalCompositeOperation='source-over';ring(x,y,(30+p*60)*k,(12+p*20)*k,'rgba(90,70,40,.6)',3)}}
 else if(K==='x_six'){const ks=['s_fire','s_ice','s_thun','s_earth','s_gem','s_dragon'],a=p<.15?p/.15:p>.85?(1-p)/.15:1;g.globalAlpha=a*.85;ks.forEach((kk,i)=>{const v=SUMV[kk],an=i/6*TAU-Math.PI/2+p*.6,x=LW/2+Math.cos(an)*110,y=A.y0+90+Math.sin(an)*50;try{put(v[0],v[1],x,y,4,false,0,0,1)}catch(e){}})}
 else if(K==='x_dshadow'){const[x,y,k]=pj(f.x,f.y);g.fillStyle=`rgba(10,6,20,${.25+.45*p})`;g.beginPath();g.ellipse(x,y,(14+p*40)*k,(6+p*15)*k,0,0,TAU);g.fill();g.strokeStyle='rgba(255,90,40,.7)';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,110*k,40*k,0,0,TAU);g.stroke()}
 else if(K==='x_ffloor'){const[x,y,k]=pj(f.x,f.y);g.globalCompositeOperation='lighter';g.globalAlpha=fd*.7;for(let i=0;i<12;i++){const a=i/12*TAU,r=(20+((i*29)%46))*k,hh=(8+Math.abs(Math.sin(G.t*8+i))*14)*k,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r*.38;g.fillStyle=i%2?'rgba(255,120,30,.8)':'rgba(255,200,60,.7)';g.beginPath();g.moveTo(u-5*k,v);g.lineTo(u,v-hh);g.lineTo(u+5*k,v);g.fill()}}
 else if(K==='x_fang'){const[x,y,k]=pj(f.x,f.y),a=f.a;g.globalCompositeOperation='lighter';g.globalAlpha=p>.85?(1-p)/.15:1;g.fillStyle='rgba(180,255,200,.9)';g.translate(x,y-16*k);g.rotate(Math.atan2(Math.sin(a)*.6,Math.cos(a)));g.beginPath();g.moveTo(14*k,0);g.lineTo(-8*k,-5*k);g.lineTo(-4*k,0);g.lineTo(-8*k,5*k);g.closePath();g.fill()}
 else if(K==='x_dsky'){const a=fd,cx=LW/2,cy=A.y0+40,an=p*TAU*1.5;g.globalAlpha=a*.55;g.fillStyle='#15131a';for(let i=0;i<10;i++){const b=an-i*.12,x=cx+Math.cos(b)*130,y=cy+Math.sin(b)*36;g.beginPath();g.arc(x,y,(14-i)*1.2,0,TAU);g.fill()}const hx=cx+Math.cos(an)*130,hy=cy+Math.sin(an)*36;g.beginPath();g.moveTo(hx-40,hy);g.lineTo(hx,hy-14);g.lineTo(hx+40,hy);g.lineTo(hx,hy+6);g.fill()}
 else if(K==='x_fball'){const[x,y,k]=pj(f.x,f.y),q=p,yy=y-(1-q)*200*k;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,150,40,.9)';g.beginPath();g.arc(x+(1-q)*40*k,yy,8*k,0,TAU);g.fill();g.strokeStyle='rgba(255,90,20,.6)';g.lineWidth=5*k;g.beginPath();g.moveTo(x+(1-q)*40*k,yy);g.lineTo(x+(1-q)*40*k+16*k,yy-30*k);g.stroke()}
 else if(K==='x_breath'){const[x,y,k]=pj(f.x,f.y);g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const b=f.a+R(-.45,.45),d=(20+p*110)*Math.random()+20,[u,v]=pj(f.x+Math.cos(b)*d,f.y+Math.sin(b)*d);g.fillStyle=`rgba(255,${120+R(0,100)},40,${.7*(1-p)})`;g.beginPath();g.arc(u,v-18*k,(6+p*8)*k,0,TAU);g.fill()}}
 else done=0;
 g.restore();if(!done)return _dx2(f,p)}}
/* 攻撃しない補助の技は、◆の「威力」ではなく「再使用短縮」がつくように */
for(const k of ['kizuna','kiseki','tozokuo','muga','tsukime','gosso'])TA_NODMG.add(k);
onCamp(()=>{if(!S.inv||S.nodm2)return;S.nodm2=1;for(const it of S.inv)for(const a of it.tas||[])if(a.t==='dmg'&&TA_NODMG.has(a.k)){a.t='cd';a.v=Math.min(40,Math.round(a.v*.3))}save()});
/* しばらく強くなる技は、効果が続くあいだ◆の威力がのる */
const TBUF={mgou:8,mniji:10,ryuka:10,tajuu:8,gattai:10,oboro:10};
