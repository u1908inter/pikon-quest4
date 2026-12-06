/* ---------- 伝説の装備（第8層より深くで、まれに出る） ---------- */
function legend(it){it.rar=5;it.lg=1;it.n='伝説の'+it.n;for(const k of['atk','hp','crit','area','spd','def','luck'])if(it[k])it[k]=Math.round(it[k]*1.8);if(it.afv)it.afv=Math.round(it.afv*1.8);if(it.rg)for(const k in it.rg)if(k!=='vamp')it.rg[k]=it.rg[k].map(v=>Math.round(v*1.8));it.cs=Math.max(it.cs||0,2);
 if(it.slot==='weapon'){if(!it.tr)rollTrait(it,1);else{const t=(WTR[it.wt]||[]).find(q=>q[0]===it.tr[0]);if(t&&t[4]){it.tr[1]=Math.max(it.tr[1],RVM(t[3],t[4]));it.trg=[Math.round((t[3]+t[4])/2),t[4]]}}}
 else if(!SFX.some(a=>it.n.endsWith(a[1]))){const a=SFX[RI(0,SFX.length-1)];it[a[0]]=(it[a[0]]||0)+RVM(a[2],a[3]);addRg(it,a[0],Math.round((a[2]+a[3])/2),a[3]);it.n+=a[1]}rollTA(it,1);return it}
function legendRoll(e){if(!S.ending||(G.L<8&&!G.ab))return;const p=(e.d.boss?.05:e.d.elite?.008:e.d.metal?.05:.0006)*(1+(ST.luck||0)/100);if(Math.random()<p)drop(e,legend(gen(1,G.L)))}
/* ---------- はぐれ銀スライム（超低確率の仲間） ---------- */
function ginRoll(){if(G.boss||G.end||G.E.some(e=>e.d.metal)||(Math.random()>=1/150&&!window.GIN))return;window.GIN=0;const e=spawn('gin');e.life=10;G.banner={a:'！？',b:'はぐれ銀スライムがあらわれた！',t:0,d:1.8,c:'#9aa8b8'};tone('square',1600,.08,.05,2400);tone('square',2000,.1,.05,0,.08)}
function ginMove(e,dt){const P=G.P,dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;e.life-=dt;
 if(e.life<=0){e.dead=1;e.gone=1;part(e.x,e.y-8,14,'#dfe7f0',160,1);txt(e.x,e.y-30,'にげだした','#cfd8e3',12,1.2);return}
 const sp=e.d.sp*(e.sl>0?.35:1)*(d<110?1:.45);e.wa=(e.wa||R(0,TAU))+R(-3,3)*dt;let vx=d<110?dx/d:Math.cos(e.wa),vy=d<110?dy/d:Math.sin(e.wa);
 if(e.x<A.x0+30)vx=Math.abs(vx)+.5;if(e.x>A.x1-30)vx=-Math.abs(vx)-.5;if(e.y<A.y0+30)vy=Math.abs(vy)+.5;if(e.y>A.y1-30)vy=-Math.abs(vy)-.5;const l=Math.hypot(vx,vy)||1;
 e.x+=vx/l*sp*dt;e.y+=vy/l*sp*dt;e.wd=(e.wd||0)+sp*dt/30;if(Math.random()<.2)G.PT.push({x:e.x+R(-8,8),y:e.y,vx:0,vy:0,t:0,d:.4,c:'#ffffff',s:2,gl:1,h:R(4,18),ghost:1})}
/* ---------- 前作の特典（同じサイトにある3のセーブを読む） ---------- */
function pq3Gift(){if(S.pq3g)return;let sv=null;try{sv=JSON.parse(localStorage.getItem('pq3-vs')||'null')}catch(_){}if(!sv||!((sv.runs||0)>0||(sv.clears||0)>0||(sv.lv||1)>1))return;
 S.pq3g=1;const got=[];const a=mk('pq3a');S.inv.push(a);got.push(a.n);if(sv.ending){const w=mk('pq3w');S.inv.push(w);got.push(w.n)}
 if(Object.keys(sv.allies||{}).length){const al={t:'slime',lv:5,xp:0,cap:RI(60,80),id:S.uid++,pq3:1};S.allies.push(al);if(S.party.length<PMAX())S.party.push(al.id);got.push('なつかしのスライム（仲間）')}
 save();setTimeout(()=>{SE.pikon();toast('ピコーン・クエスト3のセーブを見つけた！記念に '+got.join('、')+' をもらった')},400)}
