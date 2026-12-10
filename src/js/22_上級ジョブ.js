/* ---------- 上級ジョブ（2つのジョブのマスターで開放） ---------- */
const mastered=k=>(S.jobs[k]&&S.jobs[k].lv>=MASTER);
Object.assign(JOBS,{
 mken:{c:'#5b3cc4',n:'魔法剣士',w:'剣',wt:'sword',atk:'melee',adv:1,d:'剣に属性をまとわせて戦う。魔法剣の間は、斬った敵に炎の爆発や雷の連鎖が起きる',pal:'heroMK',hp:136,mel:{r:[52,64],arc:[1.9,2.4],dm:[1.4,2.25],kn:1},techs:['mfire','mthun'],wn:['魔法の剣','ルーンソード','アポカリプス'],unl:()=>mastered('kenshi')&&mastered('mahou'),hint:'剣と魔法をきわめた者だけが、ふたつを重ねられるという'},
 ninja:{c:'#2b2d42',n:'忍者',w:'短剣2本',wt:'dagger',atk:'melee',adv:1,d:'二刀流で1回の攻撃が2回当たる。分身の術で、自分の影も一緒に斬りかかる',pal:'heroNJ',hp:95,techs:['bunshin','shuri'],wn:['くない','忍者刀','村正'],mel:{r:[40,50],arc:[1.8,2.2],dm:[.7,1.2],kn:1},win:{min:.08,a:.22,b:.33,end:.5},spd:18,crit:8,unl:()=>mastered('tozoku')&&mastered('bu'),hint:'影のように動き、拳のように速い。そんな者が東の国にいたらしい'}});
JK.push('mken','ninja');
Object.assign(PASS,{
 mken:[['majin','魔刃','魔法剣の時間+50%',2],['tekkai','鉄壁','受けるダメージ-15%',4],['mikiri','見切り','ジャスト回避の受付が長くなる',6],['tsuima','追撃の魔力','魔法剣の追加効果のダメージ+60%',9],['oiuchi','追い打ち','吹っ飛んでいる敵へのダメージ+40%',12],['shippu','疾風','移動速度+12%',15]],
 ninja:[['nito','二刀の極み','2撃目のダメージが50%から80%に',2],['karuwaza','軽業','回避の間隔-35%',4],['kyusho','急所','会心のダメージが2倍から3倍に',6],['kagej','影の術','分身の時間+50%',9],['ansatsu','暗殺','HPが満タンの敵へのダメージ+60%',12],['shippu','疾風','移動速度+12%',15]]});
Object.assign(SET,{
 madoken:{n:'魔導剣',job:'mken',b:[[2,'魔法剣の時間+4秒'],[4,'魔法剣が炎と雷を同時にまとう'],[6,'追加効果のダメージ×5']]},
 kagero:{n:'陽炎',job:'ninja',b:[[2,'分身が2体になる'],[4,'ジャスト回避すると、分身が3秒現れる'],[6,'分身の攻撃ダメージ×5']]}});
Object.assign(JSETOF,{mken:'madoken',ninja:'kagero'});
Object.assign(TECH,{mfire:{n:'魔法剣・炎',s:'炎剣',cd:9},mthun:{n:'魔法剣・雷',s:'雷剣',cd:9},bunshin:{n:'分身の術',s:'分身',cd:10},shuri:{n:'手裏剣',s:'手裏',cd:4}});
Object.assign(PAL,{heroMK:{h:'#2a1a50',s:'#ffd2a8',e:'#222',b:'#5b3cc4',w:'#c9b8ff',l:'#2a2050',c:'#3a2690'},heroNJ:{h:'#111',s:'#ffd2a8',e:'#222',b:'#2b2d42',w:'#8d99ae',l:'#1a1b26',c:'#ef233c'}});
CHG.mken='魔法回転斬り';CHG.ninja='影走り';
// 斬った敵ごとの追加効果（魔法剣）
function meleeOnHit(e,dmg,just){const P=G.P;techHitExtra(e,dmg);if(S.job==='mken'&&(!P.ench||G.t>P.ench.t)){if(!e.dead)G.B.push({x:0,y:0,t:.04,f:()=>{if(G&&!G.end)magicBoom(e.x,e.y,30,ST.atk*.8,'#c9b8ff',1,1)}});return}if(!P.ench||G.t>P.ench.t)return;const m=1.3*(hasP('tsuima')?1.6:1)*(sb('madoken')>=6?5:1),both=sb('madoken')>=4;
 if(P.ench.k==='fire'||both)G.B.push({x:0,y:0,t:.05,f:()=>{if(G&&!G.end)magicBoom(e.x,e.y,36,ST.atk*.9*m,'#ff7a3c',1,1)}});
 if(P.ench.k==='thun'||both){let src=e;const hit=new Set([e]);for(let i=0;i<3;i++){let n=null,bd=105;for(const o of G.E){if(o.dead||hit.has(o))continue;const d=Math.hypot(o.x-src.x,o.y-src.y);if(d<bd){bd=d;n=o}}if(!n)break;hit.add(n);G.FX.push({k:'bolt',x1:src.x,y1:src.y-src.r,x2:n.x,y2:n.y-n.r,t:0,d:.18});damage(n,ST.atk*.9*m,{kx:0,ky:0,src:'thunder'});src=n}}}
// 近接の当たり判定（忍者の2撃目と分身で使う）
function meleeHit(x,y,face,rng,arc,dmg,kn,launch){let n=0;for(const e of G.E){if(e.dead)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d>rng+e.r)continue;let a=Math.atan2(dy,dx)-face;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>arc/2&&d>e.r+8)continue;const an=Math.atan2(dy,dx);damage(e,dmg,{kx:Math.cos(an)*kn,ky:Math.sin(an)*kn,launch:launch&&!e.d.boss});n++}return n}
function clonePos(i){const P=G.P,s=i?1:-1,a=P.face+Math.PI*.75*s;return[P.x+Math.cos(a)*26,P.y+Math.sin(a)*26]}
function advSwing(step,just,rng,arc,dmg){const P=G.P;runeSwing();
 if(S.job==='ninja'){const m=hasP('nito')?.8:.5;G.B.push({x:0,y:0,t:.07,f:()=>{if(!G||G.end)return;const n=meleeHit(P.x,P.y,P.face,rng,arc,dmg*m,step===2?300:90,false);G.FX.push({k:'slash',x:P.x,y:P.y-16,a:P.face,r:rng*.9,arc,t:0,d:.12,just:false,step:0,wt:'dagger',dir:-1});if(n)SE.hit()}})}
 if(P.cloneT>G.t){const nc=sb('kagero')>=2?2:1,cm=.6*(sb('kagero')>=6?5:1);for(let i=0;i<nc;i++){const[cx,cy]=clonePos(i);G.B.push({x:0,y:0,t:.04+i*.03,f:()=>{if(!G||G.end)return;meleeHit(cx,cy,P.face,rng,arc,dmg*cm,step===2?420:120,step===2||just);G.FX.push({k:'slash',x:cx,y:cy-16,a:P.face,r:rng,arc,t:0,d:.14,just,step,wt:'dagger'})}})}}}
function drawClones(){const P=G.P;if(!(P.cloneT>G.t))return;const nc=sb('kagero')>=2?2:1,ox=P.x,oy=P.y;for(let i=0;i<nc;i++){const[cx,cy]=clonePos(i);P.x=cx;P.y=cy;g.save();g.globalAlpha=.42+.08*Math.sin(rt*10+i);g.filter='brightness(.35) saturate(.5)';drawHero(P);g.restore()}P.x=ox;P.y=oy}
function drawEnch(){const P=G.P;if(!P.ench||G.t>P.ench.t)return;const both=sb('madoken')>=4;if(Math.random()<.5){const c=both?(Math.random()<.5?'#ff7a3c':'#9fd8ff'):P.ench.k==='fire'?'#ff7a3c':'#9fd8ff';G.PT.push({x:P.x+Math.cos(P.face)*R(6,18),y:P.y+Math.sin(P.face)*R(6,18),vx:R(-20,20),vy:R(-20,20),t:0,d:.35,c,s:2,gl:1,h:R(10,22),ghost:1})}}
function advTech(k,lv,mult){const P=G.P;
 if(k==='mfire'||k==='mthun'){const d=(8+lv*1.5)*(hasP('majin')?1.5:1)+(sb('madoken')>=2?4:0);P.ench={k:k==='mfire'?'fire':'thun',t:G.t+d};txt(P.x,P.y-64,k==='mfire'?'炎をまとった':'雷をまとった',k==='mfire'?'#ff9a3c':'#9fd8ff',13,1);G.FX.push({k:'ring',x:P.x,y:P.y,t:0,d:.35,r:50});tone('sine',k==='mfire'?330:880,.3,.06,k==='mfire'?660:1760);part(P.x,P.y-16,18,k==='mfire'?'#ff7a3c':'#9fd8ff',160,1);return 1}
 if(k==='bunshin'){P.cloneT=G.t+(7+lv*1.5)*(hasP('kagej')?1.5:1);txt(P.x,P.y-64,'分身の術！','#c0c4d0',13,1);part(P.x,P.y-12,20,'#8d99ae',160,1);noise(.2,.12,1500);return 1}
 if(k==='shuri'){const N=6+lv;for(let i=0;i<N;i++){const a=P.face+(i/N)*TAU;G.SH.push({k:'arrow',star:1,x:P.x,y:P.y,vx:Math.cos(a)*480,vy:Math.sin(a)*480,dmg:ST.atk*.9*mult,launch:false,bn:0,maxbn:1,pc:2,life:1,hit:new Set()})}noise(.1,.08,4000);return 1}
 return 0}
function advCharge(c,m,full){const P=G.P,fa=P.face,cx=Math.cos(fa),cy=Math.sin(fa);
 if(S.job==='mken'){const r=(60+34*c)*(1+ST.area/100);G.FX.push({k:'spin',x:P.x,y:P.y-12,r,t:0,d:.38,lv:full?3:2});tone('sawtooth',260,.3,.07,900);for(const e of G.E){if(e.dead)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>r+e.r)continue;const a=Math.atan2(dy,dx);damage(e,ST.atk*2.2*m,{kx:Math.cos(a)*560,ky:Math.sin(a)*560,launch:true,src:'chg'});meleeOnHit(e,0,full)}if(full)magicBoom(P.x,P.y,r*.8,ST.atk*1.2,'#c9b8ff',1);return 1}
 if(S.job==='ninja'){P.dx=cx;P.dy=cy;P.dash=full?.24:.16;P.inv=.3;P.thrust=m*.9;P.hitT=new Set();G.FX.push({k:'streak',x:P.x,y:P.y-14,a:fa,t:0,d:.3,lv:3});if(full)P.cloneT=Math.max(P.cloneT||0,G.t+3);noise(.12,.1,3000);return 1}
 return 0}
/* ---------- サポート枠（マスターしたジョブの便利系アビリティを借りる） ---------- */
const SUPK=['mikiri','shippu','karuwaza','shoheki','yobikake','shiiku','mamori','takara','gouyoku','saisei','tekkai'];
const supSlots=()=>(S.abBest||0)>=10?2:1,sups=()=>(S.sup[S.job]=S.sup[S.job]||[]);
function supPool(){const L=[];for(const j of JK){if(j===S.job||!mastered(j))continue;for(const p of PASS[j])if(SUPK.includes(p[0])&&!PASS[S.job].some(q=>q[0]===p[0])&&!L.some(x=>x[1]===p[0]))L.push([j,p[0],p[1],p[2]])}return L}
function campSup(){{const h=$('#supH');if(h)h.textContent='サポート枠（'+supSlots()+'つまで付けられる）'}const pool=supPool(),sl=sups().filter(k=>pool.some(p=>p[1]===k));S.sup[S.job]=sl;
 $('#sup').innerHTML=pool.length?pool.map(([j,k,n,d])=>{const on=sl.includes(k);return`<button class="pa${on?' on':''}" data-sup="${k}"><span class="ck">${on?'✓':''}</span><span><span class="nm">${n}<small style="font-weight:500;color:var(--dim)">（${JOBS[j].n}）</small></span><span class="ds" style="display:block;font-size:12px;color:var(--dim)">${esc(d)}</span></span></button>`}).join('')+`<p class="note">サポート枠 ${sl.length}/${supSlots()}${supSlots()<2?'（深淵10層を突破すると2枠）':''}</p>`:'<p class="note">ほかのジョブをマスター（Lv'+MASTER+'）すると、そのジョブの便利なアビリティ（移動速度・回避・宝探しなど）を1つ借りられる。攻撃力を上げるものは借りられない。</p>'}
function supClick(b){const k=b.dataset.sup;if(!k)return 0;const sl=sups(),i=sl.indexOf(k);if(i>=0)sl.splice(i,1);else if(sl.length<supSlots())sl.push(k);else{SE.hurt();return 1}save();calc();SE.pick();return 1}
