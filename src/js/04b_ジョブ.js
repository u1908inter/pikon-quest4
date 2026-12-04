/* ---------- ジョブ ---------- */
const JOBS={
 kenshi:{c:'#1f5fff',n:'剣士',w:'剣',wt:'sword',atk:'melee',d:'近接で斬る。3発目とJUSTで敵を吹っ飛ばし、壁で跳ね返らせる',pal:'hero',hp:110,techs:['senpu','ryusei'],wn:['銅の剣','鉄の剣','鋼の剣']},
 mahou:{c:'#7b3cf0',n:'魔法使い',w:'杖',wt:'staff',atk:'magic',d:'離れて魔法弾を撃つ。3発目とJUSTの弾は着弾で爆ぜて、まわりを吹っ飛ばす',pal:'heroM',hp:85,techs:['meteor','frost'],wn:['木の杖','鉄の杖','魔石の杖']},
 kari:{c:'#0f9a5a',n:'狩人',w:'弓',wt:'bow',atk:'bow',d:'遠くから矢を射る。矢は壁で跳ね返る。3発目とJUSTは3本同時に射って吹っ飛ばす',pal:'heroH',hp:95,techs:['rain','pierce'],wn:['短弓','長弓','合成弓']},
 bu:{c:'#e8590c',n:'武闘家',w:'拳',wt:'fist',atk:'melee',d:'速い連打で戦う。ジャスト回避のすぐあとの一撃は「反撃」になり、必ずJUSTで吹っ飛ばす',pal:'heroF',hp:105,techs:['hyaku','kikou'],wn:['革の手甲','鉄の手甲','竜の手甲'],mel:{r:[38,48],arc:[1.6,2.1],dm:[.62,1.15],kn:1.1},win:{min:.07,a:.19,b:.29,end:.44},spd:15,unl:()=>(S.st.jd||0)>=50,hint:'ジャスト回避を極めた者のもとに、拳の師が訪れるという'},
 mamono:{c:'#c2255c',n:'魔物使い',w:'鞭',wt:'whip',atk:'melee',d:'長い鞭で離れて叩く。連れていける仲間が3体になり、仲間がぐんと強くなる',pal:'heroT',hp:100,techs:['gorei','nawa'],wn:['革の鞭','鎖の鞭','竜の鞭'],mel:{r:[72,84],arc:[1.1,1.5],dm:[.72,1.2],kn:.9},unl:()=>S.allies.length>0,hint:'魔物と心を通わせた者は、新しい道を歩めるらしい'},
 tozoku:{c:'#0b7285',n:'盗賊',w:'短剣',wt:'dagger',atk:'melee',d:'すばやい短剣で急所を狙う。会心が出やすく、技「ぬすむ」で敵からアイテムを奪う',pal:'heroR',hp:92,techs:['nusumu','kagenui'],wn:['ナイフ','ダガー','アサシンダガー'],mel:{r:[40,50],arc:[1.7,2.1],dm:[.75,1.3],kn:1},win:{min:.09,a:.24,b:.35,end:.52},spd:10,crit:10,unl:()=>(S.secret||0)>0,hint:'壁の向こうの宝を見つけた者に、盗賊ギルドが声をかけるそうだ'},
 soryo:{c:'#b8860b',n:'僧侶',w:'槌',wt:'mace',atk:'melee',d:'重い槌で大きく吹っ飛ばす。自分と仲間を癒し、光の柱で敵を打つ',pal:'heroP',hp:120,techs:['iyashi','seichu'],wn:['木槌','鉄の槌','聖なる槌'],mel:{r:[50,60],arc:[2.0,2.6],dm:[1.15,1.95],kn:1.25},win:{min:.2,a:.42,b:.56,end:.8},unl:()=>(S.st.p5||0)>0,hint:'第5層まで一度も倒れずに進んだ者に、光の加護が宿るという'}};
const JBASE=['kenshi','mahou','kari'],jobOpen=k=>JBASE.includes(k)||(S.unl||[]).includes(k);
const JK=Object.keys(JOBS),MASTER=20;
const job=()=>JOBS[S.job]||JOBS.kenshi;
const JW=()=>{const J=job(),w=J.win?Object.assign({},J.win):J.atk==='melee'?{min:.12,a:.31,b:.43,end:.62}:{min:.45,a:.56,b:.68,end:.95};if(bcOn('time')){const h=w.b-w.a;w.a=Math.max(w.min+.01,w.a-h);w.b+=h;w.end+=h}const tj=trb('just');if(tj){const h=(w.b-w.a)*.06*tj;w.a=Math.max(w.min+.01,w.a-h/2);w.b+=h/2}const q=wtr('quick');if(q){const f=1-q/100;for(const k in w)w[k]*=f}return w};
const tk=()=>job().techs;
const jst=k=>(S.jobs[k||S.job]=S.jobs[k||S.job]||{lv:1,xp:0});
const xpNeed=lv=>Math.round(24+lv*lv*7);
function gainXP(e){if(!S.job)return;const j=jst(),add=Math.max(1,Math.round(e.max/G.hm/11*(e.d.boss?3:1)));if(j.lv>=MASTER){j.xp=0;return}j.xp+=add;let up=0;while(j.lv<MASTER&&j.xp>=xpNeed(j.lv)){j.xp-=xpNeed(j.lv);j.lv++;up++}
 if(up){const old=ST.hp;calc();G.P.max=ST.hp;G.P.hp=Math.min(ST.hp,G.P.hp+(ST.hp-old)+10);SE.lv();txt(G.P.x,G.P.y-70,job().n+' Lv'+j.lv+(j.lv>=MASTER?' マスター！':'！'),'#7fe0ff',14,1.4)}}
const wtOf=it=>it.wt||(it.slot==='weapon'?'sword':'');
function starterWeapon(k){const J=JOBS[k];let w=S.inv.find(i=>i.slot==='weapon'&&wtOf(i)===J.wt);if(!w){w={slot:'weapon',rar:0,n:J.wn[0],atk:8,wt:J.wt,u:S.uid++};S.inv.push(w)}return w}
function setJob(k){S.job=k;jst(k);S.party=S.party.slice(0,PMAX());const cur=find(S.eq.weapon);if(!cur||(wtOf(cur)!==JOBS[k].wt&&wtOf(cur)!=='any')){const best=S.inv.filter(i=>i.slot==='weapon'&&wtOf(i)===JOBS[k].wt).sort((a,b)=>(b.atk||0)-(a.atk||0))[0]||starterWeapon(k);S.eq.weapon=best.u}save()}

/* ---------- 飛び道具（魔法弾・矢） ---------- */
function aimFace(range){const P=G.P,[ix,iy]=inputVec(),n=nearest(P.x,P.y,range);if(n)P.face=Math.atan2(n.y-P.y,n.x-P.x);else if(ix||iy)P.face=Math.atan2(iy,ix)}
function shoot(step,just){const P=G.P,J=job();aimFace(300);P.sw=G.t;P.just=just;
 if(just){SE.just();G.jc++;txt(P.x,P.y-56,'JUST!','#ffd34e',18,.7);part(P.x,P.y-16,14,'#ffd34e',160,1);justEvent()}
 const big=step===2||just,m=(just?1.8:1)*(G.t<(P.yoinT||0)?1.4:1),sx=P.x+Math.cos(P.face)*12,sy=P.y+Math.sin(P.face)*12;
 if(J.atk==='magic'){const sp=340,no=wtr('multi')?2:1;for(let oi=0;oi<no;oi++){const fa=P.face+(no>1?(oi-.5)*.22:0);G.SH.push({k:'orb',x:sx,y:sy,vx:Math.cos(fa)*sp,vy:Math.sin(fa)*sp,dmg:ST.atk*(big?.95:.55)*m*(sb('taiken')>=6?5:1),boom:big?(just?56:40):sb('taiken')>=6?36:0,life:1.1,hit:new Set(),just})}tone('sine',big?520:760,.14,.06,big?260:1200);part(sx,sy-14,6,'#c08aff',80,1)}
 else{const n=big?(sb('kaze')>=6?5:3):1;for(let i=0;i<n;i++){const a=P.face+(i-(n-1)/2)*.17,sp=560;G.SH.push({k:'arrow',x:sx,y:sy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg:ST.atk*(big?.48:.55)*m*(sb('kaze')>=6?5:1),launch:big,bn:0,maxbn:(just?2:1)+(hasP('chodan')?1:0)+(sb('kaze')>=2?1:0)+(wtr('bnc')?1:0),pc:wtr('pierce')?1:0,life:1.4,hit:new Set(),just})}noise(.07,.08,2500);tone('triangle',big?380:520,.08,.05,200)}
 P.kx=-Math.cos(P.face)*40;P.ky=-Math.sin(P.face)*40}
function magicBoom(x,y,r,dmg,col,sub){r*=(sb('taiken')>=2?1.3:1)*(1+wtr('blastr')/100);if(!sub&&hasP('yoha'))G.B.push({x,y,t:.25,f:()=>magicBoom(x+R(-12,12),y+R(-12,12),r*.55,dmg*.45,col,1)});if(!sub&&sb('taiken')>=4)for(let i=1;i<=3;i++)G.B.push({x,y,t:i*.4,f:()=>{G.FX.push({k:'shock',x,y,t:0,d:.35,r:r*.6});part(x,y,6,'#ff7a3a',60,1);for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-x,e.y-y)<r*.6+e.r)damage(e,ST.atk*.45,{src:'chain'})}}});G.FX.push({k:'boom',x,y,t:0,d:.35,r});part(x,y,18,col||'#c08aff',220,1);SE.boom();G.shake=Math.max(G.shake,5);G.stop=Math.max(G.stop,.04);
 for(const e of G.E){if(e.dead)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d>r+e.r)continue;const a=Math.atan2(dy,dx);damage(e,dmg,{kx:Math.cos(a)*440,ky:Math.sin(a)*440,launch:true,src:'magic'})}}
function updShots(dt){for(const e of G.E)if(e.sl>0)e.sl-=dt;
 for(const s of G.SH){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.k==='orb'&&Math.random()<.7)G.PT.push({x:s.x,y:s.y,vx:R(-20,20),vy:R(-20,20),t:0,d:.3,c:s.just?'#ffd34e':'#c08aff',s:3,gl:1,h:14,vh:0,ghost:1});
  let w=0;if(s.x<A.x0){s.x=A.x0;s.vx=Math.abs(s.vx);w=1}if(s.x>A.x1){s.x=A.x1;s.vx=-Math.abs(s.vx);w=1}if(s.y<A.y0){s.y=A.y0;s.vy=Math.abs(s.vy);w=1}if(s.y>A.y1){s.y=A.y1;s.vy=-Math.abs(s.vy);w=1}
  if(w){if(s.k==='orb'){if(s.boom)magicBoom(s.x,s.y,s.boom,s.dmg);else part(s.x,s.y,6,'#c08aff',90,1);s.dead=1;continue}if(s.bn>=s.maxbn){s.dead=1;continue}s.bn++;s.dmg*=1.08;s.hit.clear();if(sb('kaze')>=4&&s.k==='arrow'){const n=nearest(s.x,s.y,220);if(n){const sp=Math.hypot(s.vx,s.vy),a=Math.atan2(n.y-s.y,n.x-s.x);s.vx=Math.cos(a)*sp;s.vy=Math.sin(a)*sp}}part(s.x,s.y,5,'#ffe9b0',100,1);SE.bounce()}
  for(const e of G.E){if(e.dead||s.hit.has(e))continue;if(Math.hypot(e.x-s.x,e.y-s.y)>e.r+(s.wave?14:6))continue;s.hit.add(e);const a=Math.atan2(s.vy,s.vx);if(s.nui)e.sl=Math.max(e.sl||0,2.5);
   if(s.k==='orb'){if(s.boom)magicBoom(s.x,s.y,s.boom,s.dmg);else damage(e,s.dmg,{kx:Math.cos(a)*120,ky:Math.sin(a)*120});s.dead=1;break}
   const kn=s.k==='pierce'?560:s.launch?440:110;damage(e,s.dmg,{kx:Math.cos(a)*kn,ky:Math.sin(a)*kn,launch:s.k==='pierce'||s.launch,src:'atk'});G.stop=Math.max(G.stop,s.launch||s.k==='pierce'?.04:.015);if(s.k!=='pierce'){if(s.pc>0){s.pc--;continue}s.dead=1;break}}
  if(s.life<=0)s.dead=1}
 G.SH=G.SH.filter(s=>!s.dead)}
function drawShots(){for(const s of G.SH){const[x,y,k]=pj(s.x,s.y),hy=y-14*k;if(s.wave){const r=11*k,gr=g.createRadialGradient(x,hy,0,x,hy,r*2.2);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(.45,'rgba(255,150,60,.85)');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.beginPath();g.arc(x,hy,r*2.2,0,TAU);g.fill();continue}if(s.nui){const a=Math.atan2(s.vy,s.vx);g.save();g.translate(x,hy);g.rotate(a);g.fillStyle='#cfe3ea';g.fillRect(-5*k,-1*k,9*k,2*k);g.fillStyle='#14363f';g.fillRect(-7*k,-1.3*k,3*k,2.6*k);g.restore();continue}
 if(s.k==='orb'){const r=(s.boom?7:5)*k,gr=g.createRadialGradient(x,hy,0,x,hy,r*2.4);gr.addColorStop(0,s.just?'rgba(255,240,180,1)':'rgba(240,210,255,1)');gr.addColorStop(.4,s.just?'rgba(255,200,80,.8)':'rgba(170,110,255,.8)');gr.addColorStop(1,'rgba(120,60,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,hy,r*2.4,0,TAU);g.fill()}
 else{const[tx,ty]=pj(s.x-s.vx*.035,s.y-s.vy*.035),tyy=ty-14*k;g.strokeStyle=s.k==='pierce'?'rgba(255,220,120,.95)':s.just?'rgba(255,230,150,.95)':'rgba(255,245,220,.9)';g.lineWidth=(s.k==='pierce'?3.5:2)*k;g.beginPath();g.moveTo(tx,tyy);g.lineTo(x,hy);g.stroke();if(s.k==='pierce'){g.fillStyle='rgba(255,210,90,.35)';g.beginPath();g.arc(x,hy,(s.big?16:8)*k,0,TAU);g.fill()}}}}
/* ジョブの技（魔法使い・狩人） */
function techJob(k,lv,mult,n){if(techJob2(k,lv,mult,n))return;const P=G.P,tx=n?n.x:P.x+Math.cos(P.face)*140,ty=n?n.y:P.y+Math.sin(P.face)*140;
 if(k==='meteor'){const r=88*(1+.2*(lv-1))*(1+ST.area/100);G.FX.push({k:'ring',x:tx,y:ty,t:0,d:.45,r});G.B.push({x:tx,y:ty,t:.45,f:()=>{G.FX.push({k:'strike',x:tx,y:ty,t:0,d:.25});magicBoom(tx,ty,r,ST.atk*4*mult,'#ff9a3c');G.shake=Math.max(G.shake,10);G.stop=Math.max(G.stop,.08)}});tone('sawtooth',200,.45,.06,60)}
 else if(k==='frost'){const r=112*(1+.18*(lv-1))*(1+ST.area/100);G.FX.push({k:'spin',x:P.x,y:P.y-12,r,t:0,d:.4,lv});part(P.x,P.y-12,24+lv*8,'#bfefff',240,1);
  for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-P.x,e.y-P.y)>r+e.r)continue;e.sl=3+lv;damage(e,ST.atk*1.7*mult,{src:'chain',kx:0,ky:0});part(e.x,e.y-e.r,5,'#bfefff',80,1)}tone('sine',1400,.4,.06,500);G.stop=Math.max(G.stop,.06)}
 else if(k==='rain'){const N=12+lv*4,r=72*(1+ST.area/100);for(let i=0;i<N;i++){const a=R(0,TAU),d=Math.sqrt(Math.random())*r,x=tx+Math.cos(a)*d,y=ty+Math.sin(a)*d;G.B.push({x,y,t:.1+i*.05,f:()=>{G.FX.push({k:'bolt',x1:x+6,y1:y-90,x2:x,y2:y,t:0,d:.12});part(x,y,4,'#ffe9b0',90);for(const e of G.E){if(e.dead)continue;if(Math.hypot(e.x-x,e.y-y)<22+e.r)damage(e,ST.atk*1.15*mult,{kx:R(-80,80),ky:R(-80,80),src:'atk'})}if(once('rain',40))noise(.05,.06,3000)}})}}
 else if(k==='pierce'){const sp=720;G.SH.push({k:'pierce',x:P.x,y:P.y,vx:Math.cos(P.face)*sp,vy:Math.sin(P.face)*sp,dmg:ST.atk*3*mult,bn:0,maxbn:4+lv,life:2.2,hit:new Set()});tone('square',700,.25,.06,1800);G.shake=Math.max(G.shake,3)}}
