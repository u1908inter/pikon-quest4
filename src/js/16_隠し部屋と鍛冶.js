/* ---------- 隠し部屋 ---------- */
function makeCrack(){const sd=['L','R','B'][RI(0,2)],pos=sd==='B'?R(A.x0+70,A.x1-70):R(A.y0+70,A.y1-90),lines=[];for(let i=0;i<4;i++){let u=R(-4,4),f=R(.05,.25);const pl=[[u,f]];for(let j=0;j<5;j++){u+=R(-6,6);f+=R(.08,.18);pl.push([Math.max(-15,Math.min(15,u)),Math.min(.95,f)])}lines.push(pl)}return{sd,pos,hp:2,broken:0,lines,t:0}}
function wallPt(c,u,f){u*=c.sd==='B'?1.4:2.4;let fl,tp;if(c.sd==='B'){fl=pj(c.pos+u,A.y0);tp=[fl[0],fl[1]-WH]}else{const xw=c.sd==='L'?A.x0:A.x1,yw=c.pos+u,t=(yw-A.y0)/(A.y1-A.y0);fl=pj(xw,yw);tp=[fl[0]+(c.sd==='L'?-1:1)*46*t*WH/52,fl[1]-WH*(1+.7*t)]}return[fl[0]+(tp[0]-fl[0])*f,fl[1]+(tp[1]-fl[1])*f]}
function crackHit(e,sp){const c=G.crack;if(!c||c.broken||sp<170)return;const sd=e.x<=A.x0+e.r+.5?'L':e.x>=A.x1-e.r-.5?'R':e.y<=A.y0+e.r+.5?'B':'';if(sd!==c.sd)return;const d=sd==='B'?e.x-c.pos:e.y-c.pos;if(Math.abs(d)>30)return;
 c.hp--;c.t=.25;G.shake=Math.max(G.shake,7);part(e.x,e.y-12,14,'#a08060',180);if(c.hp>0){txt(e.x,e.y-30,'ピシッ','#fff3c0',13);noise(.12,.2,1800);return}
 c.broken=1;S.secret=(S.secret||0)+1;setTimeout(checkUnlock,2600);SE.boom();part(e.x,e.y-12,40,'#8a6a48',260);G.stop=Math.max(G.stop,.15);G.flash=.2;G.flashC='#ffd34e';G.banner={a:'隠し部屋！',b:'壁の向こうに宝箱が見つかった',t:0,d:2.4,c:'#f5b800'};
 const n=2+(Math.random()<.35?1:0);for(let i=0;i<n;i++){let x,y;if(sd==='L'){x=A.x0+40+i*26;y=c.pos+R(-20,20)}else if(sd==='R'){x=A.x1-40-i*26;y=c.pos+R(-20,20)}else{x=c.pos+(i-(n-1)/2)*32;y=A.y0+44}G.CH.push({x,y,t:0})}}
function updSecret(dt){if(G.crack)G.crack.t=Math.max(0,G.crack.t-dt);const P=G.P;for(const c of G.CH){c.t+=dt;if(c.open){c.ot+=dt;continue}if(Math.hypot(c.x-P.x,c.y-P.y)<22){c.open=1;c.ot=0;openChest(c)}}G.CH=G.CH.filter(c=>!c.open||c.ot<.8)}
function openChest(c){const L=G.L,o={x:c.x,y:c.y};SE.drop(2);part(c.x,c.y-10,24,'#ffd34e',200,1);drop(o,gen(1,L));drop(o,gen(Math.random()<.5?1:0,L));if(Math.random()<.35)drop(o,mkSet(JSETOF[S.job],L));if(Math.random()<.2){const m=stE().m,k=m[RI(0,m.length-1)];if(CARD[k])gotCard(k,0,o)}}
function drawCrack(){const c=G.crack;if(!c)return;const sh=c.t>0?R(-1.5,1.5):0;g.save();g.translate(sh,0);
 if(c.broken){const pts=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI;pts.push(wallPt(c,Math.cos(a)*16,.02+Math.sin(a)*.78))}g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();const cx=pts[6][0],cy=(pts[0][1]+pts[6][1])/2,gr=g.createRadialGradient(cx,cy,2,cx,cy,30);gr.addColorStop(0,'rgba(255,220,120,.55)');gr.addColorStop(.5,'rgba(40,24,10,.95)');gr.addColorStop(1,'#120a04');g.fillStyle=gr;g.fill();g.lineWidth=2;g.strokeStyle='rgba(0,0,0,.6)';g.stroke()}
 else{const m=wallPt(c,0,.45),pu=.5+.5*Math.sin(rt*2.2);g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(m[0],m[1],0,m[0],m[1],22);gl.addColorStop(0,`rgba(255,220,140,${.1+.14*pu})`);gl.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=gl;g.fillRect(m[0]-24,m[1]-24,48,48);g.restore();g.lineCap='round';for(const pl of c.lines){g.beginPath();pl.forEach(([u,f],i)=>{const p=wallPt(c,u,f);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.strokeStyle='rgba(20,12,6,.75)';g.lineWidth=c.hp<2?3:2.2;g.stroke();g.beginPath();pl.forEach(([u,f],i)=>{const p=wallPt(c,u,f);i?g.lineTo(p[0]+.8,p[1]+.8):g.moveTo(p[0]+.8,p[1]+.8)});g.strokeStyle='rgba(255,240,200,.25)';g.lineWidth=.8;g.stroke()}}
 g.restore()}
function drawChest(c){const[x,y,k]=pj(c.x,c.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y,12*k,4*k,0,0,TAU);g.fill();if(c.open)g.globalAlpha=Math.max(0,1-c.ot/.8);const bob=c.open?-c.ot*20:Math.sin(rt*3+c.x)*-1.2;put('chest','chest',x,y+bob*k,2.6,false,0,.35,k);g.globalAlpha=1;
 if(!c.open){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y-14*k,0,x,y-14*k,26*k);gr.addColorStop(0,`rgba(255,210,90,${.35+.15*Math.sin(rt*4)})`);gr.addColorStop(1,'rgba(255,210,90,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y-14*k,26*k,0,TAU);g.fill();g.restore()}}

/* ---------- 鍛冶 ---------- */
const MATN={iron:'鉄くず',gem:'魔石',soul:'魂のかけら'};
function salvage(it){const m=S.mat;if(it.rar===0)m.iron+=2;else if(it.rar===1){m.iron+=2;m.gem+=1}else if(it.rar===2){m.iron+=3;m.gem+=1;m.soul+=1}else m.soul+=3}
function removeItem(u){for(const[sl]of SLOTS)if(S.eq[sl]===u)S.eq[sl]=0;S.inv=S.inv.filter(i=>i.u!==u)}
const CRAFT={n:{iron:8,gem:2},hq:{iron:16,gem:5,soul:1}};
const canPay=c=>Object.keys(c).every(k=>S.mat[k]>=c[k]),pay=c=>{for(const k in c)S.mat[k]-=c[k]};
function craftItem(sl,hq){const L=Math.max(1,S.clr),t=Math.min(2,1+Math.floor(L/3)),it={slot:sl,rar:1,u:S.uid++,cs:hq?Math.max(2,slotRoll()):slotRoll()};let n=sl==='weapon'?job().wn[t]:BASE[sl][t];if(sl==='weapon')it.wt=job().wt;baseSt(it,sl,t,L+(hq?2:0));const a=AFX[RI(0,3)],v=hq?a[3]:RI(a[2],a[3]);it[a[0]]=(it[a[0]]||0)+v;it.af=a[0];it.afv=v;it.n=a[1]+n;dressItem(it,1);if(sl==='weapon'){rollTrait(it,hq)}return it}
function reroll(it){if(!it.af)return false;const old=AFX.find(a=>a[0]===it.af);it[it.af]-=it.afv;if(!it[it.af])delete it[it.af];const a=AFX[RI(0,3)],v=RI(a[2],a[3]);it[a[0]]=(it[a[0]]||0)+v;it.af=a[0];it.afv=v;it.n=a[1]+it.n.slice(old[1].length);return true}
const EXTN={blast:'爆裂の力（吹っ飛んだ敵が壁で大爆発）',pikon:'ピコーンの力（ひらめく確率2倍）',shadow:'盗賊王の力（ジャスト回避のあと2秒間すべて会心）'};
let smMode='re',smHq=0;
const SMM={re:['付け直し','魔石3で、名前の前の効果（鋭い・広い・強い・速い）を引き直す'],sv:['分解','装備をこわして素材にする。付けている装備は分解できない'],ex:['力の抽出','ユニーク装備をこわして、その力だけを取り出す。取り出した力は1つだけ身にまとえる']};
function campSmith(){const m=S.mat;$('#mat').innerHTML=Object.keys(MATN).map(k=>`<span>${MATN[k]} <b>${m[k]}</b></span>`).join('');
 const c=smHq?CRAFT.hq:CRAFT.n,ok=canPay(c);$('#craftC').innerHTML=`<button class="${smHq?'':'sel'}" data-hq="0">ふつう</button><button class="${smHq?'sel':''}" data-hq="1">上質</button><span class="note" style="align-self:center">${Object.keys(c).map(k=>MATN[k]+c[k]).join('・')}${smHq?'　効果最大・◇2つ以上':''}</span>`;
 $('#craft').innerHTML=SLOTS.map(([s,n])=>`<button data-craft="${s}"${ok?'':' disabled'}>${n}</button>`).join('');
 $('#smMode').innerHTML=Object.keys(SMM).map(k=>`<button class="${smMode===k?'sel':''}" data-sm="${k}">${SMM[k][0]}</button>`).join('');$('#smNote').textContent=SMM[smMode][1];
 const eqd=new Set(Object.values(S.eq));let L=S.inv.slice();if(smMode==='re')L=L.filter(i=>i.af);if(smMode==='sv')L=L.filter(i=>!eqd.has(i.u));if(smMode==='ex')L=L.filter(i=>i.fx&&!S.ext.includes(i.fx));L.sort((a,b)=>eqd.has(b.u)-eqd.has(a.u)||b.rar-a.rar||b.u-a.u);L=L.slice(0,40);
 const tag=i=>smMode==='re'?(eqd.has(i.u)?'装備中・':'')+'引き直す':smMode==='sv'?'分解':'抽出';
 $('#smList').innerHTML=L.length?L.map(i=>`<button class="it" data-sm-u="${i.u}"><span class="sl">${SLOTS.find(s=>s[0]===i.slot)[1]}</span><span><span class="nm" style="color:${RCL[i.rar]}">${esc(i.n)}</span><span class="ds">${esc(desc(i))}</span></span><span class="tag">${tag(i)}</span></button>`).join(''):`<p class="note">${smMode==='ex'?'力を取り出せるユニーク装備を持っていない。':'対象の装備がない。'}</p>`;
 $('#ext').innerHTML=S.ext.length?S.ext.map(k=>`<button class="pa${S.extOn===k?' on':''}" data-ext="${k}"><span class="ck">${S.extOn===k?'✓':''}</span><span><span class="nm">${EXTN[k]}</span></span></button>`).join(''):'<p class="note">まだ力を取り出していない。</p>'}
function smithClick(b){const d=b.dataset;
 if(d.hq!==undefined){smHq=+d.hq;return 1}
 if(d.sm){smMode=d.sm;return 1}
 if(d.craft){const c=smHq?CRAFT.hq:CRAFT.n;if(!canPay(c))return 1;pay(c);const it=craftItem(d.craft,smHq);S.inv.push(it);SE.drop(1);toast(it.n+' を作った');save();return 1}
 if(d.ext){S.extOn=S.extOn===d.ext?'':d.ext;SE.pick();save();return 1}
 if(d.smU){const it=find(+d.smU);if(!it)return 1;
  if(smMode==='re'){if(S.mat.gem<3){toast('魔石が足りない');return 1}S.mat.gem-=3;reroll(it);SE.pick();toast(it.n+' になった')}
  else if(smMode==='sv'){salvage(it);removeItem(it.u);noise(.15,.15,2500)}
  else if(smMode==='ex'){S.ext.push(it.fx);if(!S.extOn)S.extOn=it.fx;removeItem(it.u);SE.pikon();toast('力を取り出した')}
  save();return 1}
 return 0}
function salvageAll(){const eqd=new Set(Object.values(S.eq));let n=0;for(const i of S.inv.slice())if(i.rar===0&&!eqd.has(i.u)&&!(i.cards||[]).length){salvage(i);removeItem(i.u);n++}save();toast(n?n+'個を分解した':'分解できるふつうの装備がない')}
function toast(t){const o=$('#toast');o.textContent=t;o.classList.remove('on');void o.offsetWidth;o.classList.add('on')}
