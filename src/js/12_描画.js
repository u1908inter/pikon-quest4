/* ---------- 描画 ---------- */
let rt=0;
function draw(rdt){rt+=rdt;rdtH=rdt;g.setTransform(SC,0,0,SC,0,0);g.imageSmoothingEnabled=false;
 if(!G){g.drawImage(FLOOR,0,0,LW,FLOOR.height/FLOOR.q);torches();for(const q of PIL)drawProp(q);pillarLight();g.fillStyle='rgba(8,4,16,.5)';g.fillRect(0,0,LW,LH);return}
 const P=G.P;let sx=0,sy=0;if(G.shake>0){sx=R(-G.shake,G.shake);sy=R(-G.shake,G.shake);G.shake=Math.max(0,G.shake-rdt*40)}
 g.save();g.translate(sx,sy);camT(rdt);g.drawImage(FLOOR,0,0,LW,FLOOR.height/FLOOR.q);torches();skyFx();floorLight(P);drawCrack();drawHZ();drawPF();drawGreed();
 // 予兆（床の上に遠近をつけて）
 for(const t of G.tele){const p=Math.min(1,t.t/t.d),late=p>.78&&t.dmg;g.save();g.lineWidth=late?3:1.5;g.fillStyle='rgba(255,40,40,.16)';g.strokeStyle=late&&Math.floor(t.t*22)%2?'#ffffff':'rgba(255,90,90,.85)';
  if(t.k==='c'){const[cx,cy,k,vy]=pj(t.x,t.y);g.beginPath();g.ellipse(cx,cy,t.r*k,t.r*vy,0,0,TAU);g.fill();g.stroke();g.fillStyle='rgba(255,60,60,.35)';g.beginPath();g.ellipse(cx,cy,t.r*k*p,t.r*vy*p,0,0,TAU);g.fill()}
  else{const c=Math.cos(t.a),s=Math.sin(t.a),q=(u,v)=>pj(t.x+c*u-s*v,t.y+s*u+c*v),quad=L=>{const a=q(0,-t.w/2),b=q(L,-t.w/2),cc=q(L,t.w/2),d=q(0,t.w/2);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(cc[0],cc[1]);g.lineTo(d[0],d[1]);g.closePath()};
   quad(t.len);g.fill();g.stroke();g.fillStyle='rgba(255,60,60,.35)';quad(t.len*p);g.fill()}g.restore()}
 // ドロップ（地面）
 for(const o of G.D){const[x,y,k]=pj(o.x,o.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y,6*k,2.5*k,0,0,TAU);g.fill();
  if(o.it.heart){put('heart','heart',x,y-o.z*k+2,1.5,false,0,rt*3,k);continue}
  const yy=y-(o.z+5+(o.z?0:Math.sin(rt*4+o.x)*1.5))*k;g.fillStyle=RC[o.it.rar];g.beginPath();g.moveTo(x,yy-5*k);g.lineTo(x+4*k,yy);g.lineTo(x,yy+5*k);g.lineTo(x-4*k,yy);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x-1,yy-3*k,2,2)}
 // 影と体（奥から順に）
 const list=[...G.E.map(e=>({y:e.y,e})),{y:P.y,p:1},...G.AL.map(o=>({y:o.y,o})),...PIL.map(q=>({y:q.y+q.w/2,q})),...G.CH.map(c=>({y:c.y,c}))].sort((a,b)=>a.y-b.y);
 for(const it of list){if(it.p){drawClones();drawHero(P);continue}if(it.o){drawAlly(it.o);continue}if(it.c){drawChest(it.c);continue}if(it.q){drawProp(it.q);continue}const e=it.e,s=e.d.sc*(e.scm||1),[x,y,k]=pj(e.x,e.y);softSh(x,y,e.r*1.1*k,e.r*.45*k,.45);
  const pp=e.pal||e.d.p,pal=e.hf>0?'W':e.dead?'D:'+pp:pp,an=Math.atan2(P.y-e.y,P.x-e.x),side=!!e.d.side,flip=!e.fly&&side&&P.x>e.x,yaw=e.fly?e.rot:side?Math.sin(an)*.6*(flip?-1:1):Math.cos(an)*.7;
  if(e.fly){e.trail.forEach((q,i)=>{const[tx,ty,tk]=pj(q[0],q[1]);g.globalAlpha=.12+i*.05;put(e.d.s,e.dead?'D:'+e.d.p:e.d.p,tx,ty-6*tk,s,false,Math.sin(q[2])*.5,q[2],tk)});g.globalAlpha=1}
  e.yv=e.fly?yaw:angTo(e.yv===undefined?yaw:e.yv,yaw,rdt*10);const wph=(e.wd||0)%1,bob=e.fly?-6:e.d.sq?0:-Math.abs(Math.sin(wph*TAU))*(e.d.boss?3:1.6),sq=e.d.sq&&!e.fly?1+.13*Math.sin((e.wd||0)*TAU+e.sp*9):1,lean=e.fly||e.dead?0:Math.max(-.12,Math.min(.12,e.vx*.0008));
  put(e.d.s,pal,x,y+bob*k,s,flip,e.fly?Math.sin(e.rot)*.5:lean,e.yv,k,e.fly||e.dead?0:phOf(e.wd||0),sq);
  if(!e.dead&&e.d.elite){const w=40*k,hy=y-e.r*2.9*k;g.fillStyle='#000';g.fillRect(x-w/2,hy,w,4);g.fillStyle='#ff9a3c';g.fillRect(x-w/2,hy,w*Math.max(0,e.hp/e.max),4);g.font='700 10px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillStyle='#ff9a3c';g.fillText((e.nm?e.nm.split('・')[0]+(e.aff&&e.aff.length?'　':''):'')+(e.aff&&e.aff.length?e.aff.map(a=>AFF[a].n).join('・'):e.nm?'':'エリート'),x,hy-4)}
  if(!e.dead&&e.aff&&e.aff.length&&!e.d.elite&&!e.d.boss){g.font='700 9px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillStyle=AFF[e.aff[0]].c;g.fillText(AFF[e.aff[0]].n,x,y-e.r*2.6*k)}
  drawShield(e,x,y,k);}
 // 自キャラが隠れないよう、上からうっすら重ねて描き、頭上に目印を出す
 farHaze();drawEB();drawEnch();drawDangle();drawCharge();{g.save();g.globalAlpha=.42;drawHero(P);g.restore()}
 // ひと続きの攻撃の輪
 const el=G.t-P.sw,W=JW(),mid=(W.a+W.b)/2;if(el>W.min&&el<W.end&&!G.end){const[x,y,k]=pj(P.x,P.y),r=Math.max(15,15+34*(mid-.02-el)/(mid-.02-W.min)),perfect=el>=W.a&&el<=W.b;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=perfect?'rgba(255,211,78,.95)':'rgba(255,255,255,.45)';g.lineWidth=perfect?3:1.5;g.beginPath();g.ellipse(x,y-14*k,r*k,r*.8*k,0,0,TAU);g.stroke();if(perfect){g.fillStyle='rgba(255,211,78,.18)';g.fill()}g.restore()}
 // 効果
 g.save();g.globalCompositeOperation='lighter';
 for(const f of G.FX){f.t+=rdt*(G.slow>0?.4:1);const p=f.t/f.d;if(p>1){f.dead=1;continue}
  if(f.k==='pillar'){const[x,y,k]=pj(f.x,f.y),w=(14*(1-p)+4)*k,h=150;g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'rgba(255,246,200,0)');gr.addColorStop(.7,`rgba(255,240,170,${.7*(1-p)})`);gr.addColorStop(1,`rgba(255,255,240,${1-p})`);g.fillStyle=gr;g.fillRect(x-w,y-h,w*2,h);g.fillStyle=`rgba(255,250,210,${.5*(1-p)})`;g.beginPath();g.ellipse(x,y,w*2.2,w*.8,0,0,TAU);g.fill();g.restore();continue}
  if(f.k==='spark'){drawSpark(f,p);continue}if(f.k.charCodeAt(0)===120&&f.k[1]==='_'){drawX(f,p);continue}if(f.k==='summon'){drawSummon(f,p);continue}if(f.k==='meteo'){drawMeteo(f,p);continue}if(f.k==='arrowS'){drawArrowS(f,p);continue}if(f.k==='gcross'){drawGCross(f,p);continue}if(f.k==='hwall'){drawHWall(f,p);continue}if(f.k==='arrowV'){drawArrowV(f,p);continue}
  if(f.k==='punch'){const ex=p<.4?1-Math.pow(1-p/.4,3):1-(p-.4)/.6,sd=f.side*7,ca=Math.cos(f.a),sa=Math.sin(f.a),ox=-sa*sd,oy=ca*sd,d=f.r*.85*ex,PL=PAL[heroPal()]||PAL.heroF;
   const W=(a,b,h)=>{const[x,y,k]=pj(a,b);return[x,y-h*k,k]},sh=W(f.x+ox+ca*4,f.y+oy+sa*4,17),wr=W(f.x+ox*(1-ex*.6)+ca*(4+d),f.y+oy*(1-ex*.6)+sa*(4+d),15),k=wr[2],bend=(1-ex)*7*f.side+2*f.side,el=[(sh[0]+wr[0])/2-Math.sin(Math.atan2(wr[1]-sh[1],wr[0]-sh[0]))*bend*k,(sh[1]+wr[1])/2+Math.cos(Math.atan2(wr[1]-sh[1],wr[0]-sh[0]))*bend*k],an=Math.atan2(wr[1]-el[1],wr[0]-el[0]),sc=(f.big?1.4:1.15)*(1+ex*.15)*k;
   g.save();g.globalCompositeOperation='source-over';g.lineCap='round';g.lineJoin='round';
   if(ex>.45){g.strokeStyle=`rgba(255,255,255,${.85*(1-p)})`;g.lineWidth=1.6;for(let q=-1;q<=1;q++){const px=-Math.sin(an)*q*5*sc,py=Math.cos(an)*q*5*sc;g.beginPath();g.moveTo(wr[0]-Math.cos(an)*12*sc+px,wr[1]-Math.sin(an)*12*sc+py);g.lineTo(wr[0]-Math.cos(an)*(28+14*ex)*sc+px,wr[1]-Math.sin(an)*(28+14*ex)*sc+py);g.stroke()}}
   const seg=(a,b,w,c)=>{g.strokeStyle='#15131a';g.lineWidth=w+2.4;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
   seg(el,wr,3.6*sc,PL.s);seg(sh,el,5.2*sc,PL.b);g.fillStyle=PL.c||PL.b;g.beginPath();g.arc(el[0],el[1],2.7*sc,0,TAU);g.fill();
   g.translate(wr[0],wr[1]);g.rotate(an);g.fillStyle='#15131a';g.fillRect(-3.2*sc,-3*sc,3.4*sc,6*sc);g.fillStyle=PL.w||'#fff';g.fillRect(-2.4*sc,-2.2*sc,2.2*sc,4.4*sc);
   if(f.just){g.fillStyle='rgba(255,211,78,.45)';g.beginPath();g.arc(3.5*sc,0,8*sc,0,TAU);g.fill()}
   g.fillStyle='#15131a';g.beginPath();g.roundRect(-.6*sc,-4.4*sc,8.8*sc,8.8*sc,2.6*sc);g.fill();g.fillStyle=PL.s;g.beginPath();g.roundRect(.4*sc,-3.4*sc,6.8*sc,6.8*sc,2*sc);g.fill();
   g.strokeStyle='rgba(120,60,30,.55)';g.lineWidth=.8*sc;for(const q of[-1.7,0,1.7]){g.beginPath();g.moveTo(4.6*sc,q*sc);g.lineTo(7*sc,q*sc);g.stroke()}g.fillStyle='rgba(255,255,255,.55)';g.fillRect(5.6*sc,-3*sc,1.3*sc,5.6*sc);
   g.fillStyle=PL.s;g.strokeStyle='#15131a';g.lineWidth=1;g.beginPath();g.roundRect(1*sc,(f.side>0?2:-4.4)*sc,3.4*sc,2.4*sc,1*sc);g.fill();g.stroke();g.restore();continue}
  if(f.k==='impact'){const[x,y,k]=pj(f.x,f.y),cy=y-15*k,r=((f.big?26:16)*(.4+p*.8))*k;g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1-p;g.fillStyle=f.big?'#ffd34e':'#ffffff';g.strokeStyle='#15131a';g.lineWidth=2;g.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,rr=i%2?r*.45:r;i?g.lineTo(x+Math.cos(a)*rr,cy+Math.sin(a)*rr*.75):g.moveTo(x+Math.cos(a)*rr,cy+Math.sin(a)*rr*.75)}g.closePath();g.stroke();g.fill();
   if(p<.6){g.font='800 '+Math.round((f.big?15:11)*k)+'px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeText(f.big?'ドゴッ':'ドッ',x,cy-r-3);g.fillStyle='#fff';g.fillText(f.big?'ドゴッ':'ドッ',x,cy-r-3)}g.restore();continue}
  if(f.k==='whip'){const N=16,ex=p<.38?1-Math.pow(1-p/.38,3):1-Math.pow((p-.38)/.62,1.6)*.85,L=f.r*ex,sw=Math.min(1,p/.45),pts=[];
   for(let i=0;i<=N;i++){const q=i/N,lag=Math.max(0,sw-q*.35),an=f.a+f.dir*(lag-.5)*f.arc*.9,d=L*q,wv=Math.sin(q*9-p*26)*(1-q*.4)*7*(1-p);pts.push(pj(f.x+Math.cos(an)*d-Math.sin(an)*wv,f.y+Math.sin(an)*d+Math.cos(an)*wv))}
   const al=p<.7?1:1-(p-.7)/.3;g.save();g.globalCompositeOperation='source-over';g.lineCap='round';g.lineJoin='round';
   for(const [w,c] of [[6,`rgba(21,19,26,${.75*al})`],[3.6,f.just?`rgba(255,200,90,${al})`:`rgba(122,74,42,${al})`],[1.2,`rgba(255,240,210,${.7*al})`]]){g.lineWidth=w*Math.max(.7,1-p*.5);g.strokeStyle=c;g.beginPath();pts.forEach(([x,y,k],i)=>{const yy=y-(14+10*Math.sin(i/N*Math.PI)*(1-sw*.6))*k;i?g.lineTo(x,yy):g.moveTo(x,yy)});g.stroke()}
   if(p<.6){g.globalAlpha=.25*(1-p/.6);g.strokeStyle=f.just?'#ffd34e':'#fff';g.lineWidth=6;g.beginPath();const sp=pts.slice(-5);sp.forEach(([x,y,k],i)=>{i?g.lineTo(x,y-14*k):g.moveTo(x,y-14*k)});g.stroke()}g.restore();continue}
  if(f.k==='crack'){const[x,y,k]=pj(f.x,f.y),cy=y-14*k,r=(6+16*p)*k;g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1-p;g.strokeStyle=f.just?'#ffd34e':'#ffffff';g.lineWidth=2;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU+.3,r0=i%2?r*.45:r*.2;g.moveTo(x+Math.cos(a)*r0,cy+Math.sin(a)*r0*.7);g.lineTo(x+Math.cos(a)*r,cy+Math.sin(a)*r*.7)}g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x,cy,3*(1-p)*k+1,0,TAU);g.fill();if(p<.5){g.font='800 '+Math.round(11*k)+'px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#15131a';g.strokeText('パシッ',x,cy-r-4);g.fillStyle=f.just?'#ffd34e':'#fff';g.fillText('パシッ',x,cy-r-4)}g.restore();continue}
  if(f.k==='slash'){const[x,y,k,vy]=pj(f.x,f.y+16),c=f.just?'255,211,78':'255,255,255';g.save();g.translate(x,y-16*k);g.scale(k,vy);g.rotate(f.a);g.fillStyle=`rgba(${c},${.75*(1-p)})`;g.beginPath();const a0=-f.arc/2+(f.step===1?f.arc*.1:0),a1=f.arc/2;g.arc(0,0,f.r,a0,a1);g.arc(0,0,f.r*(.55+.25*p),a1,a0,true);g.closePath();g.fill();if(f.just){g.strokeStyle=`rgba(255,240,180,${1-p})`;g.lineWidth=2;g.beginPath();g.arc(0,0,f.r+4,a0,a1);g.stroke()}g.restore()}
  else if(f.k==='spin'){const[x,y0,k,vy]=pj(f.x,f.y+12),y=y0-12*k,rr=f.r*(.4+.6*p);g.strokeStyle=`rgba(255,240,170,${1-p})`;g.lineWidth=(10*(1-p)+2)*k;g.beginPath();g.ellipse(x,y,rr*k,rr*vy,0,0,TAU);g.stroke();for(let i=0;i<3+f.lv;i++){const a=p*TAU*1.5+i*TAU/(3+f.lv);g.fillStyle=`rgba(255,255,255,${1-p})`;g.fillRect(x+Math.cos(a)*f.r*.8*k-2,y+Math.sin(a)*f.r*.8*vy-2,4,4)}}
  else if(f.k==='streak'){const[x,y,k,vy]=pj(f.x,f.y+14);g.save();g.translate(x,y-14*k);g.scale(k,vy);g.rotate(f.a);g.fillStyle=`rgba(255,211,78,${.6*(1-p)})`;g.fillRect(-10,-6-f.lv,190*Math.min(1,p*3),12+f.lv*2);g.restore()}
  else if(f.k==='boom'){const[x,y,k]=pj(f.x,f.y),rr=f.r*(.3+.7*Math.sqrt(p))*k;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,`rgba(255,240,180,${1-p})`);gr.addColorStop(.5,`rgba(255,140,40,${.8*(1-p)})`);gr.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rr,0,TAU);g.fill()}
  else if(f.k==='bolt'||f.k==='strike'){let x1,y1,x2,y2,k=1,vy=1;if(f.k==='bolt'){[x1,y1]=pj(f.x1,f.y1);[x2,y2]=pj(f.x2,f.y2)}else{[x2,y2,k,vy]=pj(f.x,f.y);x1=x2+R(-10,10);y1=0}
   g.strokeStyle=`rgba(127,224,255,${1-p})`;g.lineWidth=f.k==='strike'?4:2.5;g.beginPath();g.moveTo(x1,y1);const n=f.k==='strike'?9:6;for(let i=1;i<n;i++){const q=i/n;g.lineTo(x1+(x2-x1)*q+R(-9,9),y1+(y2-y1)*q+R(-9,9))}g.lineTo(x2,y2);g.stroke();g.strokeStyle=`rgba(255,255,255,${1-p})`;g.lineWidth=1;g.stroke();if(f.k==='strike'){g.fillStyle=`rgba(127,224,255,${.3*(1-p)})`;g.beginPath();g.ellipse(x2,y2,58*k,58*vy,0,0,TAU);g.fill()}}
  else if(f.k==='shock'||f.k==='ring'){const[x,y,k,vy]=pj(f.x,f.y),rr=f.r*(.6+.5*p);g.strokeStyle=f.k==='shock'?`rgba(255,120,90,${1-p})`:`rgba(255,240,200,${1-p})`;g.lineWidth=f.k==='shock'?5:2;g.beginPath();g.ellipse(x,y,rr*k,rr*vy,0,0,TAU);g.stroke()}}
 G.FX=G.FX.filter(f=>!f.dead);drawShots();
 for(const q of G.PT){q.t+=rdt;if(q.t<0)continue;const p=q.t/q.d;if(p>1){q.dead=1;continue}if(!q.ghost){q.x+=q.vx*rdt;q.y+=q.vy*rdt;q.vy+=200*rdt;q.vx*=.96}else if(q.puff){q.x+=q.vx*rdt;q.y+=q.vy*rdt}const[x,y,k]=pj(q.x,q.y),yy=y-((q.h||0)+(q.rise||0)*p)*k;g.fillStyle=q.c;if(q.puff){g.globalCompositeOperation='source-over';g.globalAlpha=(1-p)*.45;const r=q.s*k*(1+p*1.6);g.beginPath();g.arc(x,yy-2*k,r,0,TAU);g.fill();g.globalCompositeOperation='lighter';continue}g.globalAlpha=1-p;const s=q.s*k*(q.ghost?1-p:1);g.fillRect(x-s/2,yy-s/2,s,s)}g.globalAlpha=1;G.PT=G.PT.filter(q=>!q.dead);
 // レアの光の柱
 for(const o of G.D){const r=o.it.rar;if(r<2||o.it.heart)continue;const[x,y,k]=pj(o.x,o.y),h=(r===4?260:r===3?190:130)*k,w=(r===4?16:r===3?11:8)*k,pul=.75+.25*Math.sin(rt*6);const gr=g.createLinearGradient(0,y-h,0,y);const c=r===4?'255,74,74':r===3?'255,154,60':'91,227,122';gr.addColorStop(0,`rgba(${c},0)`);gr.addColorStop(1,`rgba(${c},${.55*pul})`);g.fillStyle=gr;g.fillRect(x-w/2,y-h,w,h);g.fillRect(x-w/5,y-h,w/2.5,h);
  const rg=g.createRadialGradient(x,y-4,0,x,y-4,w*2.2);rg.addColorStop(0,`rgba(${c},.7)`);rg.addColorStop(1,`rgba(${c},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y-4,w*2.2,0,TAU);g.fill()}
 pillarLight();dust(rdt);bokeh(rdt);
 g.restore();
 // 光と影
 const[hx,hy]=pj(P.x,P.y);const vg=g.createRadialGradient(hx,hy-20,50,hx,hy-20,Math.max(LW,LH)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,TH.vg);g.fillStyle=vg;g.fillRect(-20,-20,LW+40,LH+40);grade();justFlash(rdt);
 // 文字
 const HB=heroBox();g.textAlign='center';for(const t of G.TX){t.t+=rdt;const p=t.t/t.d;if(p>1){t.dead=1;continue}const[x,y]=pj(t.x,t.y);const yy=y-(1-(1-p)*(1-p))*26,pop=p<.15?1+(.15-p)*4:1;g.font=Math.round(t.z*pop)+"px 'Dela Gothic One',sans-serif";g.globalAlpha=(p>.7?(1-p)/.3:1)*(hitHB(HB,x-g.measureText(t.s).width/2,yy-t.z*pop,x+g.measureText(t.s).width/2,yy+3)?.28:1);g.fillStyle='#000';g.fillText(t.s,x+1,yy+1);g.fillStyle=t.c;g.fillText(t.s,x,yy)}g.globalAlpha=1;G.TX=G.TX.filter(t=>!t.dead);
 g.restore();
 hud(rdt);drawHint();drawFade()}
function torches(){if(TH.back!=='brick')return;g.save();g.globalCompositeOperation='lighter';for(const tx of torchX()){const wy=wyB(tx)-WH;const f=1+Math.sin(rt*13+tx)*.08+Math.sin(rt*7.3+tx)*.06,r=46*f;const gr=g.createRadialGradient(tx,wy+12,0,tx,wy+12,r);gr.addColorStop(0,TH.light===2?'rgba(255,80,40,.6)':'rgba(255,170,70,.55)');gr.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gr;g.beginPath();g.arc(tx,wy+12,r,0,TAU);g.fill();g.fillStyle='#ffd27a';g.fillRect(tx-2,wy+7+Math.sin(rt*20+tx),4,6);g.fillStyle='#fff3c0';g.fillRect(tx-1,wy+10,2,3)}g.restore()}
function skyFx(){if(!TH.sky)return;g.save();
 if(TH.cloud||TH.sun){for(let i=0;i<3;i++){const wx=A.x0+(((rt*(6+i*2)+i*170)%(A.x1-A.x0+260))-130),wy=A.y0+(A.y1-A.y0)*(.2+.3*i),[x,y,k,vy]=pj(wx,wy),r=(90+i*30)*k;g.save();g.translate(x,y);g.scale(1,vy/k);const cg=g.createRadialGradient(0,0,0,0,0,r);cg.addColorStop(0,`rgba(0,10,30,${TH.sun?.1:.14})`);cg.addColorStop(1,'rgba(0,10,30,0)');g.fillStyle=cg;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.restore()}}
 if(TH.pt==='firefly'){g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=.05+.03*Math.sin(rt*.7+i*2),[x0]=pj(A.x0+(A.x1-A.x0)*(.1+i*.24),A.y0),[x1,y1,k]=pj(A.x0+(A.x1-A.x0)*(.3+i*.24),A.y0+(A.y1-A.y0)*(.5+.12*i)),w=26*k;const lg=g.createLinearGradient(0,40,0,y1);lg.addColorStop(0,`rgba(220,255,180,${a})`);lg.addColorStop(1,'rgba(220,255,180,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x0-8,40);g.lineTo(x0+8,40);g.lineTo(x1+w,y1);g.lineTo(x1-w,y1);g.closePath();g.fill()}}
 g.restore()}
function floorLight(P){const[x,y,k,vy]=pj(P.x,P.y);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,vy/k);const r=90*k,lg=g.createRadialGradient(0,0,0,0,0,r);lg.addColorStop(0,TH.lamp);lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.restore()}
const DUST=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),h:Math.random()*70+6,s:Math.random()*.6+.3,p:Math.random()*TAU}));
const PTN={dust:26,petal:22,firefly:18,sand:46,snow:56,ember:34};
function dust(dt){const ty=TH.pt,n=Math.round((PTN[ty]||20)*(S&&S.fxLo?1:1.7));g.save();g.globalCompositeOperation=ty==='snow'||ty==='petal'||ty==='sand'?'source-over':'lighter';
 for(let i=0;i<n;i++){const d=DUST[i];d.p+=dt*d.s*2;
  if(ty==='dust'){d.x+=Math.sin(d.p)*dt*.004;d.y-=dt*.006*d.s}
  else if(ty==='petal'){d.h-=dt*12*d.s;d.x+=dt*.03*d.s+Math.sin(d.p)*dt*.01;if(d.h<0){d.h=80;d.x=Math.random()}}
  else if(ty==='firefly'){d.x+=Math.sin(d.p)*dt*.02;d.y+=Math.cos(d.p*.7)*dt*.02;d.h=20+Math.sin(d.p*1.3)*12}
  else if(ty==='sand'){d.x+=dt*.35*d.s;if(d.x>1){d.x=0;d.y=Math.random()}d.h=4+d.s*14}
  else if(ty==='snow'){d.h-=dt*16*d.s;d.x+=Math.sin(d.p)*dt*.01-dt*.01;if(d.h<0){d.h=90;d.x=Math.random();d.y=Math.random()}}
  else if(ty==='ember'){d.h+=dt*22*d.s;d.x+=Math.sin(d.p)*dt*.01;if(d.h>100){d.h=0;d.x=Math.random();d.y=Math.random()}}
  if(d.x<0)d.x+=1;if(d.x>1)d.x-=1;if(d.y<0)d.y=1;if(d.y>1)d.y=0;
  const[x,y,k]=pj(A.x0+(A.x1-A.x0)*d.x,A.y0+(A.y1-A.y0)*d.y),yy=y-d.h*k,z=1.6*k;
  if(ty==='dust'){g.fillStyle=`rgba(255,220,170,${.18+.12*Math.sin(d.p*3)})`;g.fillRect(x,yy,z,z)}
  else if(ty==='petal'){g.fillStyle=i%3?'rgba(255,190,215,.9)':'rgba(255,255,255,.9)';g.fillRect(x,yy,z*1.6,z*(1+Math.sin(d.p*3)*.5))}
  else if(ty==='firefly'){const a=.4+.4*Math.sin(d.p*4);g.fillStyle=`rgba(200,255,120,${a})`;g.fillRect(x-1,yy-1,z*1.4,z*1.4);g.fillStyle=`rgba(200,255,120,${a*.25})`;g.beginPath();g.arc(x,yy,6*k,0,TAU);g.fill()}
  else if(ty==='sand'){g.fillStyle='rgba(255,236,190,.55)';g.fillRect(x,yy,10*k*d.s,1.2*k)}
  else if(ty==='snow'){g.fillStyle='rgba(255,255,255,.9)';g.fillRect(x,yy,z*1.3,z*1.3)}
  else if(ty==='ember'){g.fillStyle=`rgba(255,${120+Math.round(80*Math.sin(d.p*5))},40,${.7*(1-d.h/100)+.2})`;g.fillRect(x,yy,z,z)}}
 g.restore()}
let rdtH=0;
function drawHero(P){if(P.hideT>G.t)return;const[x,y,k]=pj(P.x,P.y);softSh(x,y,11*k,4*k,.5);if(P.inv>0&&!P.dash&&Math.floor(rt*20)%2)return;
 const mv=inputVec(),moving=!!(mv[0]||mv[1]),bob=moving?-Math.abs(Math.sin((P.wd||0)*TAU))*1.8:Math.sin(rt*2.4)*.5,spin=P.dash>0&&!P.thrust,back=!spin&&Math.sin(P.face)<-.2;
 const sword=()=>{if(P.dragT>G.t)return;const sw=G.t-P.sw<.14;g.save();g.translate(x,y-16*k);g.scale(k,k);const wt=job().wt;g.rotate((P.yv===undefined?P.face:P.yv+Math.PI/2)+(sw&&(wt==='sword'||wt==='mace'||wt==='dagger')?.9-(G.t-P.sw)*12:0));if(wt==='staff'){g.fillStyle='#8a5a2a';g.fillRect(4,-1.2,22,2.4);g.fillStyle=sw?'#fff3b0':'#c08aff';g.beginPath();g.arc(27,0,3.2,0,TAU);g.fill()}else if(wt==='bow'){g.strokeStyle='#8a5a2a';g.lineWidth=2.4;g.beginPath();g.arc(8,0,11,-1.1,1.1);g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.8;g.beginPath();g.moveTo(8+Math.cos(-1.1)*11,Math.sin(-1.1)*11);g.lineTo(sw?4:8+Math.cos(1.1)*11-3,0);g.lineTo(8+Math.cos(1.1)*11,Math.sin(1.1)*11);g.stroke()}else if(wt==='fist'){if(sw){g.restore();return}const ex=sw?10-(G.t-P.sw)*40:0;g.fillStyle='#f08c2e';g.beginPath();g.arc(7+Math.max(0,ex),0,3.6,0,TAU);g.fill();g.fillStyle='#fff1d6';g.fillRect(3+Math.max(0,ex),-1.5,3,3)}else if(wt==='whip'){const L=sw||P.dang?0:14,cu=sw?Math.sin((G.t-P.sw)*40)*8:6;g.strokeStyle='#7a4a2a';g.lineWidth=1.8;g.beginPath();g.moveTo(5,0);g.quadraticCurveTo(5+L*.5,cu,5+L,sw?0:9);g.stroke();g.fillStyle='#5a3010';g.fillRect(2,-2,4,4)}else if(wt==='spear'){const ex=sw?Math.max(0,8-(G.t-P.sw)*50):0;g.fillStyle='#8a5a2a';g.fillRect(-6+ex,-1.1,30,2.2);g.fillStyle='#d8e4f0';g.beginPath();g.moveTo(24+ex,-3);g.lineTo(33+ex,0);g.lineTo(24+ex,3);g.closePath();g.fill();g.fillStyle='#1c7ed6';g.fillRect(21+ex,-2.2,3,4.4)}else if(wt==='dagger'){g.fillStyle='#cfe3ea';g.beginPath();g.moveTo(8,-1.6);g.lineTo(18,0);g.lineTo(8,1.6);g.closePath();g.fill();g.fillStyle='#14363f';g.fillRect(5,-2.6,3,5.2)}else if(wt==='mace'){g.fillStyle='#8a5a2a';g.fillRect(4,-1.2,16,2.4);g.fillStyle=sw?'#fff6c8':'#d4a017';g.beginPath();g.arc(22,0,4.4,0,TAU);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(20,-1,4,2)}else{g.fillStyle='#dfe8f5';g.fillRect(8,-1.5,16,3);g.fillStyle='#c98a3a';g.fillRect(5,-3,3,6)}g.restore()};
 if(back)sword();
 const tgt=P.face-Math.PI/2;/* 左右が逆に向いていたのを修正 */P.yv=P.yv===undefined?tgt:angTo(P.yv,tgt,rdtH*16);const se=G.t-P.sw,sq=spin?1:se<.07?.86:se<.22?1+.1*Math.sin((se-.07)/.15*Math.PI):moving?1:1+Math.sin(rt*2.4)*.015,lean=moving&&!spin?mv[0]*.1:0;
 put(P.dragT>G.t?'demon':heroK(),P.dragT>G.t?'dragonR':heroPal(),x,y+bob*k,P.dragT>G.t?4.2:3,false,lean,spin?G.t*40:P.yv,k,moving&&!spin?phOf(P.wd||0):0,sq);
 if(!back)sword()}
/* HUD：紙とインクの札に、ジョブの色 */
const DF="'Dela Gothic One','M PLUS Rounded 1c',sans-serif";
function para(x,y,w,h,sk){g.beginPath();g.moveTo(x+sk,y);g.lineTo(x+w+sk,y);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath()}
function plate(x,y,w,h,sk,fill,sh){para(x+(sh||3),y+(sh||3),w,h,sk);g.fillStyle='#15131a';g.fill();para(x,y,w,h,sk);g.fillStyle=fill;g.fill();g.lineWidth=2;g.strokeStyle='#15131a';g.stroke()}
function otext(t,x,y,font,fill,lw){g.font=font;g.lineJoin='round';g.lineWidth=lw||4;g.strokeStyle='#15131a';g.strokeText(t,x,y);g.fillStyle=fill;g.fillText(t,x,y)}
function hud(rdt){const P=G.P,ac=job().c,ink='#15131a',paper='#f2ede4';g.setTransform(SC,0,0,SC,0,0);g.textAlign='left';g.textBaseline='alphabetic';
 {const[mx,my,mk]=pj(P.x,P.y),ty=my-50*mk+Math.sin(rt*5)*2.5;g.beginPath();g.moveTo(mx-7,ty-10);g.lineTo(mx+7,ty-10);g.lineTo(mx,ty);g.closePath();g.fillStyle=ac;g.fill();g.lineWidth=2;g.strokeStyle=ink;g.stroke()}
 // ピンチのとき画面のふちが赤く脈打つ
 const hr=Math.max(0,P.hp/P.max);if(hr<.3&&!G.end){const a=.18+.12*Math.sin(rt*8),vg=g.createRadialGradient(LW/2,LH/2,LH*.3,LW/2,LH/2,LH*.7);vg.addColorStop(0,'rgba(232,53,43,0)');vg.addColorStop(1,`rgba(232,53,43,${a})`);g.fillStyle=vg;g.fillRect(0,0,LW,LH)}
 // HP
 g.globalAlpha=hitHB(heroBox(),0,0,LW,64)?.35:1;G.hpT=G.hpT===undefined?hr:G.hpT+(hr-G.hpT)*Math.min(1,rdt*3);if(G.hpT<hr)G.hpT=hr;
 const hs=(G.hpShk||0)>0?(G.hpShk=Math.max(0,G.hpShk-rdt),R(-3,3)*G.hpShk/.35):0;g.save();g.translate(hs,0);plate(10,10,150,22,8,paper);const bw=140;para(14,14,bw*G.hpT,14,6);g.fillStyle='#ffb3a8';g.fill();para(14,14,bw*hr,14,6);g.fillStyle=hr<.3&&Math.floor(rt*6)%2?'#e8352b':ac;g.fill();
 g.save();para(14,14,bw*hr,14,6);g.clip();g.fillStyle='rgba(255,255,255,.28)';g.fillRect(14,14,bw,5);g.restore();
 otext('HP',18,9,'700 9px "M PLUS Rounded 1c",sans-serif',paper,3);
 g.textAlign='right';otext(Math.ceil(P.hp)+'',150,28,'15px '+DF,paper,4);g.textAlign='left';otext('/ '+P.max,40,9,'700 9px "M PLUS Rounded 1c",sans-serif',paper,3);g.restore();
 // ステージと時間
 plate(10,38,112,18,6,ink,2);g.font='700 11px "M PLUS Rounded 1c",sans-serif';g.fillStyle=paper;g.fillText(G.ab?'深淵　'+G.ab+'層':TH.n+'　第'+G.L+'層'+(G.rooms?'　'+G.room+'/4':''),20,51);
 plate(126,38,50,18,6,paper,2);g.fillStyle=ink;g.textAlign='center';if(G.ab){const rem=AB_T-G.t;g.fillStyle=rem<30?'#e8352b':ink;g.fillText(rem>0?fmt(rem):'時間切れ',154,51)}else g.fillText(fmt(G.t),154,51);g.textAlign='left';
 // ボス
 if(!G.boss){const p=Math.min(1,roomKills()/Math.max(1,G.need)),n=10,on=Math.floor(p*n);g.textAlign='right';otext('BOSS',LW-12,9,'700 9px "M PLUS Rounded 1c",sans-serif',paper,3);g.textAlign='left';
  for(let i=0;i<n;i++){const x=LW-14-(n-i)*12;para(x+2,14+2,9,16,4);g.fillStyle=ink;g.fill();para(x,14,9,16,4);g.fillStyle=i<on?ac:paper;g.fill();g.lineWidth=1.5;g.strokeStyle=ink;g.stroke()}
  if(on>=n-1&&Math.floor(rt*4)%2){g.font='700 10px "M PLUS Rounded 1c",sans-serif';g.fillStyle='#e8352b';g.textAlign='right';g.fillText('まもなく',LW-138,9);g.textAlign='left'}}
 else if(!G.boss.dead){const b=G.boss,r=Math.max(0,b.hp/b.max);if(G.bhB!==b){G.bhB=b;G.bhT=r}G.bhT=r>G.bhT?r:G.bhT+(r-G.bhT)*Math.min(1,rdt*2.2);plate(LW-150,10,138,22,8,paper);para(LW-146,14,128*G.bhT,14,6);g.fillStyle='#ffd0a0';g.fill();para(LW-146,14,128*r,14,6);g.fillStyle='#e8352b';g.fill();
  plate(LW-176,8,34,16,5,'#e8352b',2);g.font='9px '+DF;g.fillStyle=paper;g.fillText('BOSS',LW-170,20);g.textAlign='right';otext(b.nm||b.d.n,LW-16,9,'700 10px "M PLUS Rounded 1c",sans-serif',paper,3);g.textAlign='left'}
 // JUST
 plate(LW-82,38,70,18,6,paper,2);g.save();g.translate(LW-70,47);g.rotate(Math.PI/4);g.fillStyle=ac;g.fillRect(-3.5,-3.5,7,7);g.restore();g.font='700 11px "M PLUS Rounded 1c",sans-serif';g.fillStyle=ink;g.fillText('JUST '+G.jc,LW-61,51);
 // 技の待ち時間
 tk().forEach((k,i)=>{if(!S.tech[k])return;const b=$(TBTN[i]).querySelector('small'),c=Math.max(0,P.cd[i]);const s=c>0?c.toFixed(1):'Lv'+tlv(k);if(b.textContent!==s)b.textContent=s});
 // コンボ
 if(G.combo!==G.cPrev){if(G.combo>(G.cPrev||0))G.cPop=.18;G.cPrev=G.combo}G.cPop=Math.max(0,(G.cPop||0)-rdt);
 g.globalAlpha=1;if(G.combo>=3){g.globalAlpha=hitHB(heroBox(),LW-140,46,LW,128)?.3:1;const z=Math.min(46,26+G.combo*.4)*(1+G.cPop*1.6);g.save();g.translate(LW-14,104);g.transform(1,0,-.22,1,0,0);g.textAlign='right';g.font=Math.round(z)+'px '+DF;g.lineJoin='round';g.fillStyle=ac;g.fillText(G.combo,4,4);g.lineWidth=5;g.strokeStyle=ink;g.strokeText(G.combo,0,0);g.fillStyle=G.combo>=30?'#f5b800':paper;g.fillText(G.combo,0,0);g.restore();
  plate(LW-70,110,56,14,5,ink,2);g.font='9px '+DF;g.fillStyle=paper;g.textAlign='center';g.fillText('COMBO',LW-40,121);g.textAlign='left';g.globalAlpha=1}
 // 帯の文字
 if(G.banner){const b=G.banner;b.t+=rdt;const p=b.t/b.d;if(p>1){G.banner=null}else{if(G.bo!==b){G.bo=b;G.bcy=pj(P.x,P.y)[1]<LH*.55?LH*.68:LH*.3}const cy=G.bcy,inT=Math.min(1,b.t/.18),out=Math.max(0,(b.t-(b.d-.2))/.2),off=(1-(1-Math.pow(1-inT,3)))*LW-out*LW;
  g.save();if(hitHB(heroBox(),0,cy-44,LW,cy+50))g.globalAlpha=.3;g.translate(off,0);para(-30+6,cy-40+6,LW+60,62,22);g.fillStyle=ink;g.fill();para(-30,cy-40,LW+60,62,22);g.fillStyle=['#ff6b6b','#ff9ac0','#f5b800','#9aa8b8'].includes(b.c)?b.c:ac;g.fill();g.lineWidth=3;g.strokeStyle=ink;g.stroke();
  g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<8;i++){para(i*56-20,cy-40,14,62,22);g.fill()}
  if(b.bulb){const bx=LW/2,by=cy-70;const gr=g.createRadialGradient(bx,by,0,bx,by,40);gr.addColorStop(0,'rgba(255,240,150,.9)');gr.addColorStop(1,'rgba(255,211,78,0)');g.fillStyle=gr;g.beginPath();g.arc(bx,by,40,0,TAU);g.fill();g.fillStyle='#fff6c0';g.beginPath();g.arc(bx,by-2,11,0,TAU);g.fill();g.fillStyle='#c9a24a';g.fillRect(bx-5,by+8,10,6);for(let i=0;i<8;i++){const a=i*TAU/8+rt;g.fillStyle='#ffd34e';g.fillRect(bx+Math.cos(a)*22-1.5,by-2+Math.sin(a)*22-1.5,3,3)}}
  const sc=b.t<.25?1+(.25-b.t)*2:1;g.textAlign='center';otext(b.a,LW/2,cy+4,'800 '+Math.round(31*sc)+'px "M PLUS Rounded 1c",sans-serif',paper,6);
  g.font='700 12px "M PLUS Rounded 1c",sans-serif';const tw=Math.min(LW-30,g.measureText(b.b).width+24);plate(LW/2-tw/2,cy+28,tw,20,6,paper,3);g.fillStyle=ink;g.fillText(b.b,LW/2+3,cy+42,LW-40);g.restore();g.textAlign='left'}}
 if(G.cardShow)drawCardShow(rdt);
 if(G.flash>0){if(G.flash>(G._fp||0)+.001){if(G.t-(G._ft==null?-9:G._ft)<.4)G.flash=0;else G._ft=G.t}if(G.flash>0){if(!S.noFlash){g.globalAlpha=Math.min(.22,G.flash*1.2);g.fillStyle=G.flashC;g.fillRect(0,0,LW,LH);g.globalAlpha=1}G.flash-=rdt}G._fp=Math.max(0,G.flash)}}


function heroBox(){const P=G.P,[x,y,k]=pj(P.x,P.y);return[x-16*k,y-46*k,x+16*k,y+6*k]}
const hitHB=(b,x0,y0,x1,y1)=>x0<b[2]&&x1>b[0]&&y0<b[3]&&y1>b[1];
