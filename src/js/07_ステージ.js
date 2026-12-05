/* ---------- ステージ（見た目） ---------- */
const STG=['grass','forest','cave','desert','snow','hell'];
const THEMES={
 grass:{n:'草原',sky:['#5fa8e6','#cfe9f7'],hz:'hills',hzc:['#6aa85c','#4f8f46'],cloud:1,ground:'soft',f:[[88,152,72],[80,142,66]],deco:'grass',edge:'hedge',wf:[52,108,50],wt:'#86cc70',g2:[124,176,84],prop:'tree',pt:'petal',vg:'rgba(20,40,10,.26)',lamp:'rgba(255,240,180,.08)',light:0},
 forest:{n:'森',sky:['#16301f','#3a6342'],hz:'trees',hzc:['#132a1c','#1c3e28'],ground:'soft',f:[[54,92,48],[47,83,44]],deco:'leaf',edge:'hedge',wf:[30,66,36],wt:'#4f8a4a',g2:[98,74,42],prop:'bigtree',pt:'firefly',vg:'rgba(3,12,6,.55)',lamp:'rgba(160,220,140,.12)',light:0},
 cave:{n:'洞窟',back:'brick',ground:'block',f:[[38,30,56],[45,36,65]],edge:'brick',wf:[42,34,62],wt:'#5b4b80',prop:'pillar',pt:'dust',vg:'rgba(6,2,14,.62)',lamp:'rgba(140,120,200,.16)',light:1},
 desert:{n:'砂漠',sky:['#f09a52','#ffe2ac'],hz:'dunes',hzc:['#dba05a','#c98d48'],sun:1,ground:'soft',f:[[224,186,114],[216,178,106]],deco:'sand',edge:'strata',wf:[180,128,76],wt:'#e6bd7e',g2:[240,210,148],prop:'cactus',pt:'sand',vg:'rgba(60,30,10,.24)',lamp:'rgba(255,230,160,.08)',light:0},
 snow:{n:'雪山',sky:['#86acd4','#e8f1fb'],hz:'mountains',hzc:['#93abc6','#b9cbe0'],cloud:1,ground:'soft',f:[[228,237,247],[216,228,242]],deco:'snow',edge:'ice',wf:[146,178,212],wt:'#f6fbff',g2:[198,212,236],prop:'pine',pt:'snow',vg:'rgba(20,30,60,.26)',lamp:'rgba(255,255,255,.06)',light:0},
 hell:{n:'魔界',back:'brick',ground:'block',f:[[50,20,28],[58,24,32]],lava:1,edge:'brick',wf:[58,24,34],wt:'#8a2e40',prop:'spire',pt:'ember',vg:'rgba(20,0,4,.6)',lamp:'rgba(255,90,40,.14)',light:2}};
let TH=THEMES.grass,THK_='grass';
const thOf=L=>STG[(L-1)%STG.length];
function setTheme(k){if(THK_===k)return false;THK_=k;TH=THEMES[k];return true}
const rgb=(a,v,m)=>{v=v||0;m=m||1;return`rgb(${Math.max(0,Math.min(255,Math.round(a[0]*m+v)))},${Math.max(0,Math.min(255,Math.round(a[1]*m+v)))},${Math.max(0,Math.min(255,Math.round(a[2]*m+v)))})`};
function horizon(x,base){const W=LW;
 if(TH.sun){const gr=x.createRadialGradient(W*.72,base-70,0,W*.72,base-70,70);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(.25,'rgba(255,240,180,.9)');gr.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=gr;x.fillRect(0,0,W,base)}
 if(TH.cloud){x.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<4;i++){const cx=R(0,W),cy=R(56,base-50),w=R(30,60);for(let j=0;j<4;j++){x.beginPath();x.ellipse(cx+j*w*.35-w*.5,cy+(j%2)*3,w*.32,w*.16,0,0,TAU);x.fill()}}}
 const hz=TH.hz,c=TH.hzc;
 if(hz==='hills'){for(let L=0;L<2;L++){x.fillStyle=c[L];for(let i=-1;i<8;i++){const cx=i*W/6+R(-20,20)+L*25,r=R(50,80)-L*10;x.beginPath();x.ellipse(cx,base+4,r,r*.42+L*4,0,Math.PI,TAU);x.fill()}x.fillRect(0,base,W,6)}}
 if(hz==='dunes'){for(let L=0;L<2;L++){x.fillStyle=c[L];x.beginPath();x.moveTo(0,base+4);const ph=R(0,6),am=14-L*4;for(let xx=0;xx<=W;xx+=6)x.lineTo(xx,base-(L?6:18)-Math.sin(xx/(60-L*15)+ph)*am-Math.sin(xx/23+ph)*3);x.lineTo(W,base+4);x.closePath();x.fill()}}
 if(hz==='mountains'){for(let L=0;L<2;L++){for(let i=-1;i<6;i++){const cx=i*W/4+R(-20,20)+L*40,h=R(60,95)-L*28,w=h*1.1;x.fillStyle=c[L];x.beginPath();x.moveTo(cx-w,base+4);x.lineTo(cx,base-h);x.lineTo(cx+w,base+4);x.closePath();x.fill();if(!L){x.fillStyle='#f4f8ff';x.beginPath();x.moveTo(cx-w*.28,base-h*.72);x.lineTo(cx,base-h);x.lineTo(cx+w*.28,base-h*.72);x.lineTo(cx+w*.1,base-h*.66);x.lineTo(cx-w*.08,base-h*.74);x.closePath();x.fill()}}}}
 if(hz==='trees'){for(let L=0;L<2;L++){x.fillStyle=c[L];for(let xx=-10;xx<W+10;xx+=R(14,22)){const h=R(40,70)-L*16,r=R(9,14);x.fillRect(xx-2,base-h*.5,4,h*.5+4);x.beginPath();x.moveTo(xx-r,base-h*.35);x.lineTo(xx,base-h);x.lineTo(xx+r,base-h*.35);x.closePath();x.fill()}}}}
function mkNoise(seed){const P=new Uint8Array(512),p=[...Array(256).keys()];let sd=seed;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=255;i>0;i--){const j=Math.floor(rnd()*(i+1));[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)P[i]=p[i&255];
 return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,X=xi&255,Y=yi&255,a=P[P[X]+Y],b=P[P[X+1]+Y],c=P[P[X]+Y+1],d=P[P[X+1]+Y+1],u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return(a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v)/255}}
function fbm(n,x,y,o){let s=0,a=.5,f=1,t=0;for(let i=0;i<o;i++){s+=a*n(x*f,y*f);t+=a;f*=2.03;a*=.5}return s/t}
/* 地面：起伏（高さ）を作り、光の当たり方で陰影をつけた1枚の絵 */
function groundTex(){const s=1.5,W=Math.ceil((A.x1-A.x0)*s),H=Math.ceil((A.y1-A.y0)*s),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),img=x.createImageData(W,H),d=img.data,n=mkNoise(7),n2=mkNoise(13),hm=new Float32Array(W*H),cm=new Float32Array(W*H),ty=TH.deco,AW=A.x1-A.x0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const wx=i/s,wy=j/s;let h,m;
  if(ty==='grass'){h=fbm(n,wx/42,wy/42,3)*8+n2(wx/2.6,wy/1.6)*1.8;m=fbm(n2,wx/60,wy/60,3)}
  else if(ty==='leaf'){h=fbm(n,wx/30,wy/30,3)*7+n2(wx/3.5,wy/3.5)*1.5;m=fbm(n2,wx/34,wy/34,3)}
  else if(ty==='sand'){const w=fbm(n,wx/55,wy/55,2)*34;h=Math.sin((wy+w)/6.5)*1.25+fbm(n,wx/120,wy/90,3)*22;m=fbm(n2,wx/70,wy/70,2)}
  else{h=fbm(n,wx/50,wy/50,4)*14+n2(wx/5,wy/5)*.7;m=fbm(n2,wx/55,wy/55,2)}
  const id=j*W+i;hm[id]=h;cm[id]=Math.max(0,Math.min(1,(m-.32)*2.8))}
 const L0=-.42,L1=-.55,L2=.72,LL=Math.hypot(L0,L1,L2),c0=TH.f[0],c1=TH.g2||TH.f[1];
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const id=j*W+i,nx=(hm[id-(i>0?1:0)]-hm[id+(i<W-1?1:0)])*s*.5,ny=(hm[id-(j>0?W:0)]-hm[id+(j<H-1?W:0)])*s*.5,nl=Math.hypot(nx,ny,1),sh=Math.max(0,(nx*L0+ny*L1+L2)/nl/LL);
  const wx=i/s,wy=j/s,dw=Math.min(wx,AW-wx),ao=(Math.min(1,dw/28)*.32+.68)*(Math.min(1,wy/34)*.22+.78);let lit=(.5+.62*sh)*ao;
  const m=cm[id],hh=hm[id];let r=c0[0]+(c1[0]-c0[0])*m,g2=c0[1]+(c1[1]-c0[1])*m,b=c0[2]+(c1[2]-c0[2])*m;
  if(ty==='grass'){r+=(hh-5)*2.4;g2+=(hh-5)*2}else if(ty==='sand'){const cr=Math.max(0,hh-12)*1.6;r+=cr;g2+=cr;b+=cr*.6}else if(ty==='snow'){b+=(1-sh)*34;r-=(1-sh)*16}
  d[id*4]=Math.max(0,Math.min(255,r*lit));d[id*4+1]=Math.max(0,Math.min(255,g2*lit));d[id*4+2]=Math.max(0,Math.min(255,b*lit*(ty==='snow'?1.04:1)));d[id*4+3]=255}
 x.putImageData(img,0,0);return{c,s}}
let WH=52;
function makeFloor(){WH=TH.back==='brick'?52:28;const c=document.createElement('canvas'),q=Math.min(3,Math.max(2,Math.ceil(SC)));c.q=q;c.width=LW*q;c.height=Math.ceil(LH)*q;const x=c.getContext('2d');x.scale(q,q);
 const poly=(pts,f)=>{x.fillStyle=f;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()};
 const[bl,by]=pj(A.x0,A.y0),br=pj(A.x1,A.y0)[0],[fl,fy]=pj(A.x0,A.y1),fr=pj(A.x1,A.y1)[0];
 // 空と遠景
 if(TH.sky){const sg=x.createLinearGradient(0,44,0,by-WH);sg.addColorStop(0,TH.sky[0]);sg.addColorStop(1,TH.sky[1]);x.fillStyle=sg;x.fillRect(0,0,LW,by);horizon(x,by-WH);x.fillStyle=rgb(TH.wf,0,.72);x.fillRect(0,by-WH,LW,LH)}
 else{x.fillStyle='#0e0a16';x.fillRect(0,0,LW,LH)}
 // 横の壁
 const top=(xw,yw)=>{const t=(yw-A.y0)/(A.y1-A.y0),[px,py]=pj(xw,yw),dx=(xw<LW/2?-1:1)*46*t*WH/52;return[px+dx,py-WH*(1+.7*t)]};
 const E=TH.edge,seg=E==='brick'?16:E==='ice'?28:E==='strata'?9999:14,gap=E==='brick'?.02:E==='ice'?.012:0,rows=E==='strata'?5:E==='hedge'?4:6,sm=[1,.88,1.07,.94,1.03];
 const lp=(xw,yw,f)=>{const a=pj(xw,yw),b=top(xw,yw);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};
 for(const xw of [A.x0,A.x1]){const L=xw<LW/2;for(let r=0;r<rows;r++){const f0=r/rows,f1=(r+1)/rows,off=r%2?seg/2:0;for(let yy=A.y0-off;yy<A.y1;yy+=seg){const ya=Math.max(A.y0,yy),yb=Math.min(A.y1,yy+seg-(gap?1.2:0));if(yb<=ya)continue;const t=(ya-A.y0)/(A.y1-A.y0);
    poly([lp(xw,ya,f0+gap),lp(xw,yb,f0+gap),lp(xw,yb,f1-gap),lp(xw,ya,f1-gap)],rgb(TH.wf,(E==='hedge'?RI(-8,8):RI(0,10))+16*t,E==='strata'?sm[r]:1))}}
  if(E==='hedge')for(let i=0;i<260;i++){const p=lp(xw,R(A.y0,A.y1),R(.05,1));x.fillStyle=Math.random()<.5?rgb(TH.wf,24):rgb(TH.wf,-14);x.fillRect(p[0],p[1],2.2,2.2)}
  if(E==='ice')for(let i=0;i<20;i++){const y0=R(A.y0,A.y1),a=lp(xw,y0,R(.1,.5)),b=lp(xw,y0+R(10,30),R(.5,1));x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
  for(let f=0;f<.32;f+=.08)poly([lp(xw,A.y0,f),lp(xw,A.y1,f),lp(xw,A.y1,f+.08),lp(xw,A.y0,f+.08)],`rgba(0,0,0,${.3*(1-f/.32)})`);
  if(TH.sky)for(let f=.76;f<1;f+=.08)poly([lp(xw,A.y0,f),lp(xw,A.y1,f),lp(xw,A.y1,f+.08),lp(xw,A.y0,f+.08)],`rgba(255,255,230,${.1*(f-.7)/.3})`);
  if(E==='hedge')for(let yy=A.y0;yy<A.y1;yy+=7){const p=top(xw,yy),t=(yy-A.y0)/(A.y1-A.y0),r=(3.5+t*3)*(.8+Math.random()*.4);x.fillStyle=rgb(TH.wf,10+t*14);x.beginPath();x.arc(p[0],p[1],r,0,TAU);x.fill();x.fillStyle=rgb(TH.wf,30+t*14);x.beginPath();x.arc(p[0]-r*.25,p[1]-r*.3,r*.5,0,TAU);x.fill()}
  const t0=top(xw,A.y0),t1=top(xw,A.y1),d=L?-1:1;poly([t0,t1,[t1[0]+d*16,t1[1]-6],[t0[0]+d*7,t0[1]-3]],TH.wt);x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1.5;x.beginPath();x.moveTo(t0[0],t0[1]);x.lineTo(t1[0],t1[1]);x.stroke();
  const g0=pj(xw,A.y0),g1=pj(xw,A.y1);x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=3;x.beginPath();x.moveTo(g0[0],g0[1]);x.lineTo(g1[0],g1[1]);x.stroke()}
 // 奥の壁
 const bw=24*KF,brw=TH.back==='brick'?5:E==='strata'?3:2,bh=WH/brw,bq=(x0,x1,y0r,y1r,f)=>poly([[x0,wyB(x0)-WH+y0r],[x1,wyB(x1)-WH+y0r],[x1,wyB(x1)-WH+y1r],[x0,wyB(x0)-WH+y1r]],f);
 for(let sx=bl;sx<br;sx+=4)bq(sx,Math.min(br,sx+4.5),0,WH,rgb(TH.wf,-14));
 for(let r=0;r<brw;r++)for(let bx=bl-(r%2?bw/2:0);bx<br;bx+=(E==='strata'?999:bw)){const x0=Math.max(bl,bx),x1=Math.min(br,E==='strata'?br:bx+bw-(gap?1:0));if(x1>x0){const col=rgb(TH.wf,12+(E==='hedge'?RI(-8,8):RI(0,10)),E==='strata'?sm[r]:1);if(E==='strata'){for(let s2=x0;s2<x1;s2+=6)bq(s2,Math.min(x1,s2+6.5),r*bh,(r+1)*bh,col)}else bq(x0,x1,r*bh+(gap?1:0),(r+1)*bh-(gap?.5:0),col)}}
 if(E==='hedge')for(let i=0;i<160;i++){const sx=R(bl,br);x.fillStyle=Math.random()<.5?rgb(TH.wf,24):rgb(TH.wf,-14);x.fillRect(sx,wyB(sx)-R(0,WH),2,2)}
 for(let sx=bl;sx<br;sx+=4){const e2=Math.min(br,sx+4.5),y0=wyB(sx),wg=x.createLinearGradient(0,y0-WH,0,y0);wg.addColorStop(0,TH.sky?'rgba(255,255,230,.12)':'rgba(0,0,0,0)');wg.addColorStop(.6,'rgba(0,0,0,0)');wg.addColorStop(1,'rgba(0,0,0,.35)');bq(sx,e2,0,WH,wg);bq(sx,e2,-3,0,TH.wt)}
 if(E==='hedge')for(let xx=bl;xx<br;xx+=5){const r=3*(.8+Math.random()*.4);x.fillStyle=rgb(TH.wf,8);x.beginPath();x.arc(xx,wyB(xx)-WH,r,0,TAU);x.fill()}
 const OL=[],NO=24;for(let i=0;i<=NO;i++)OL.push(pj(A.x0+(A.x1-A.x0)*i/NO,A.y0));for(let i=1;i<=NO;i++)OL.push(pj(A.x1,A.y0+(A.y1-A.y0)*i/NO));for(let i=NO-1;i>=0;i--)OL.push(pj(A.x0+(A.x1-A.x0)*i/NO,A.y1));for(let i=NO-1;i>0;i--)OL.push(pj(A.x0,A.y0+(A.y1-A.y0)*i/NO));
 // 床
 poly(OL,TH.ground==='block'?(TH.lava?'#0c0509':'#100b1a'):rgb(TH.f[0]));
 const T=24;
 if(TH.ground==='block'){for(let yy=A.y0;yy<A.y1-.1;yy+=T)for(let xx=A.x0;xx<A.x1-.1;xx+=T){const y2=Math.min(A.y1,yy+T)-1.4,x2=Math.min(A.x1,xx+T)-1.4,x1=xx+1.4,y1=yy+1.4,o=(Math.round((xx-A.x0)/T)+Math.round((yy-A.y0)/T))%2,v=Math.random()*7,h=2.5+Math.random()*1.5;
   const a=pj(x1,y1),b=pj(x2,y1),cc=pj(x2,y2),d=pj(x1,y2),u=q=>[q[0],q[1]-h*q[2]];
   poly([d,cc,u(cc),u(d)],rgb(TH.f[o],v,.55));poly([u(a),u(b),u(cc),u(d)],rgb(TH.f[o],v));
   x.strokeStyle='rgba(255,255,255,.09)';x.lineWidth=.8;x.beginPath();x.moveTo(u(a)[0],u(a)[1]);x.lineTo(u(b)[0],u(b)[1]);x.stroke();
   if(Math.random()<.12){const p=pj(xx+R(5,17),yy+R(5,17));x.fillStyle='rgba(0,0,0,.28)';x.fillRect(p[0],p[1]-h*p[2],3*p[2],1.5*p[2])}}
  if(TH.lava){/* 魔界：黒い石畳に、かすかに光るひびと魔法陣 */
   for(let i=0;i<22;i++){let px=R(A.x0+20,A.x1-20),py=R(A.y0+20,A.y1-20);const pts=[[px,py]];for(let j=0;j<RI(3,6);j++){px+=R(-14,14);py+=R(-10,10);pts.push([px,py])}
    for(const[w,c]of[[3,'rgba(150,20,60,.18)'],[1,'rgba(255,90,120,.45)']]){x.strokeStyle=c;x.lineWidth=w;x.lineJoin='round';x.beginPath();pts.forEach(([a,b],j)=>{const p=pj(a,b);j?x.lineTo(p[0],p[1]-3*p[2]):x.moveTo(p[0],p[1]-3*p[2])});x.stroke()}}
   const cx=(A.x0+A.x1)/2,cy=(A.y0+A.y1)/2,ring=(r,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();for(let i=0;i<=48;i++){const a=i/48*TAU,p=pj(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.9);i?x.lineTo(p[0],p[1]-3*p[2]):x.moveTo(p[0],p[1]-3*p[2])}x.stroke()};
   ring(120,2,'rgba(170,60,220,.22)');ring(104,1,'rgba(170,60,220,.18)');x.strokeStyle='rgba(170,60,220,.16)';x.lineWidth=1;x.beginPath();for(let i=0;i<=5;i++){const a=-Math.PI/2+i*2/5*TAU,p=pj(cx+Math.cos(a)*104,cy+Math.sin(a)*104*.9);i?x.lineTo(p[0],p[1]-3*p[2]):x.moveTo(p[0],p[1]-3*p[2])}x.stroke()}
  for(let i=0;i<7;i++){const w=5,al=.32*(1-i/7);poly([pj(A.x0+i*w,A.y0),pj(A.x0+i*w+w,A.y0),pj(A.x0+i*w+w,A.y1),pj(A.x0+i*w,A.y1)],`rgba(0,0,0,${al})`);poly([pj(A.x1-i*w-w,A.y0),pj(A.x1-i*w,A.y0),pj(A.x1-i*w,A.y1),pj(A.x1-i*w-w,A.y1)],`rgba(0,0,0,${al})`);poly([pj(A.x0,A.y0+i*w),pj(A.x1,A.y0+i*w),pj(A.x1,A.y0+i*w+w),pj(A.x0,A.y0+i*w+w)],`rgba(0,0,0,${al*.8})`)}}
 else{const GT=groundTex(),C=24,su=a=>(a-A.x0)*GT.s,sv=b=>(b-A.y0)*GT.s;for(let yy=A.y0;yy<A.y1-.01;yy+=C)for(let xx=A.x0;xx<A.x1-.01;xx+=C){const x2=Math.min(A.x1,xx+C),y2=Math.min(A.y1,yy+C),p00=pj(xx,yy),p10=pj(x2,yy),p11=pj(x2,y2),p01=pj(xx,y2);texTri(x,GT.c,[su(xx),sv(yy)],[su(x2),sv(yy)],[su(x2),sv(y2)],p00,p10,p11);texTri(x,GT.c,[su(xx),sv(yy)],[su(x2),sv(y2)],[su(xx),sv(y2)],p00,p11,p01)}
  if(0)for(let yy=A.y0;yy<A.y1-.1;yy+=T)for(let xx=A.x0;xx<A.x1-.1;xx+=T){const o=(Math.round((xx-A.x0)/T)+Math.round((yy-A.y0)/T))%2,y2=Math.min(A.y1,yy+T),x2=Math.min(A.x1,xx+T);poly([pj(xx,yy),pj(x2,yy),pj(x2,y2),pj(xx,y2)],rgb(TH.f[0],(o?-3:2)+R(-2,2)))}
  const dot=(xw,yw,w,h,col)=>{const p=pj(xw,yw);x.fillStyle=col;x.fillRect(p[0],p[1],w*p[2],h*p[2])},rp=()=>[R(A.x0+4,A.x1-4),R(A.y0+4,A.y1-4)];
  if(TH.deco==='grass'||TH.deco==='leaf'){for(let i=0;i<260;i++){const[a,b]=rp(),p=pj(a,b);x.strokeStyle=Math.random()<.5?rgb(TH.f[0],-26):rgb(TH.f[0],22);x.lineWidth=1;x.beginPath();for(let j=-1;j<=1;j++){x.moveTo(p[0]+j*1.6*p[2],p[1]);x.lineTo(p[0]+j*2.4*p[2],p[1]-R(3,5)*p[2])}x.stroke()}}
  if(TH.deco==='grass')for(let i=0;i<40;i++){const[a,b]=rp();dot(a,b,2.4,2.4,['#fff','#ffe66b','#ff9ac0'][RI(0,2)])}
  if(TH.deco==='leaf'){for(let i=0;i<0;i++){const[a,b]=rp(),p=pj(a,b);x.fillStyle='rgba(20,40,16,.35)';x.beginPath();x.ellipse(p[0],p[1],R(10,22)*p[2],R(4,8)*p[2],0,0,TAU);x.fill()}for(let i=0;i<70;i++){const[a,b]=rp();dot(a,b,2.4,1.4,['#b8742a','#8a4a1e','#c9a04a'][RI(0,2)])}}
  if(TH.deco==='sand'&&0){for(let yy=A.y0+6;yy<A.y1;yy+=R(9,14)){x.strokeStyle=Math.random()<.5?'rgba(255,240,200,.45)':'rgba(150,100,50,.25)';x.lineWidth=1;x.beginPath();const ph=R(0,6);for(let xx=A.x0;xx<=A.x1;xx+=6){const p=pj(xx,yy+Math.sin(xx/22+ph)*3);xx===A.x0?x.moveTo(p[0],p[1]):x.lineTo(p[0],p[1])}x.stroke()}for(let i=0;i<40;i++){const[a,b]=rp();dot(a,b,2,1.6,'rgba(120,80,40,.5)')}}
  if(TH.deco==='snow'){for(let i=0;i<0;i++){const[a,b]=rp(),p=pj(a,b);x.fillStyle='rgba(120,150,200,.16)';x.beginPath();x.ellipse(p[0],p[1],R(14,30)*p[2],R(5,10)*p[2],0,0,TAU);x.fill()}for(let i=0;i<90;i++){const[a,b]=rp();dot(a,b,1.4,1.4,'#fff')}let fx=R(A.x0+30,A.x1-30),fyy=A.y1-10;for(let i=0;i<9;i++){dot(fx+(i%2?5:-5),fyy,3,2,'rgba(110,140,190,.35)');fx+=R(-4,4);fyy-=22}}
  for(let i=0;i<7;i++){const[a,b]=rp(),p=pj(a,b),s=R(3,6)*p[2],col=TH.deco==='snow'?[200,210,224]:TH.deco==='sand'?[170,120,70]:[110,110,120];x.fillStyle=rgb(col,-30);x.fillRect(p[0]-s,p[1]-s*.4,s*2,s*.8);x.fillStyle=rgb(col);x.fillRect(p[0]-s,p[1]-s*1.2,s*2,s*.9)}}
 // 奥のかすみ
 const fh=(fy-by)*.45,fg=x.createLinearGradient(0,by,0,by+fh);if(TH.sky){fg.addColorStop(0,hexA(TH.sky[1],.45));fg.addColorStop(1,hexA(TH.sky[1],0))}else{fg.addColorStop(0,'rgba(10,6,20,.6)');fg.addColorStop(1,'rgba(10,6,20,0)')}x.save();x.beginPath();OL.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.clip();x.fillStyle=fg;x.fillRect(0,by,LW,fh);x.restore();for(let sx=bl;sx<br;sx+=4){const e2=Math.min(br,sx+4.5);poly([[sx,wyB(sx)],[e2,wyB(e2)],[e2,wyB(e2)+4],[sx,wyB(sx)+4]],'rgba(0,0,0,.3)')}
 // 手前のふち
 x.fillStyle=rgb(TH.wf,0,.8);x.fillRect(0,fy,LW,LH-fy);x.fillStyle=TH.wt;x.fillRect(0,fy,LW,3);
 if(TH.back==='brick')for(const tx of torchX()){const ty0=wyB(tx);x.fillStyle='#5a3a1a';x.fillRect(tx-2,ty0-WH+18,4,16);x.fillStyle='#3a2410';x.fillRect(tx-5,ty0-WH+16,10,4)}
 FLOOR=c}
function texTri(x,img,s0,s1,s2,d0,d1,d2){const cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3,inf=p=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*.7,p[1]+dy/l*.7]},e0=inf(d0),e1=inf(d1),e2=inf(d2);
 x.save();x.beginPath();x.moveTo(e0[0],e0[1]);x.lineTo(e1[0],e1[1]);x.lineTo(e2[0],e2[1]);x.closePath();x.clip();
 const[u0,v0]=s0,[u1,v1]=s1,[u2,v2]=s2,den=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0),a=((d1[0]-d0[0])*(v2-v0)-(d2[0]-d0[0])*(v1-v0))/den,c=((d2[0]-d0[0])*(u1-u0)-(d1[0]-d0[0])*(u2-u0))/den,b=((d1[1]-d0[1])*(v2-v0)-(d2[1]-d0[1])*(v1-v0))/den,d=((d2[1]-d0[1])*(u1-u0)-(d1[1]-d0[1])*(u2-u0))/den;
 x.transform(a,b,c,d,d0[0]-a*u0-c*v0,d0[1]-b*u0-d*v0);const mu=Math.max(0,Math.floor(Math.min(u0,u1,u2))-2),mv=Math.max(0,Math.floor(Math.min(v0,v1,v2))-2),Mu=Math.min(img.width,Math.ceil(Math.max(u0,u1,u2))+2),Mv=Math.min(img.height,Math.ceil(Math.max(v0,v1,v2))+2);if(Mu>mu&&Mv>mv)x.drawImage(img,mu,mv,Mu-mu,Mv-mv,mu,mv,Mu-mu,Mv-mv);x.restore()}
function hexA(h,a){return`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`}
function box(xc,yc,w,d,h0,h1,cf,cs,ct){const c=[[xc-w/2,yc-d/2],[xc+w/2,yc-d/2],[xc+w/2,yc+d/2],[xc-w/2,yc+d/2]].map(([a,b])=>pj(a,b)),up=(q,h)=>[q[0]+SWAY*h*q[2],q[1]-h*q[2]],B=c.map(q=>up(q,h0)),T=c.map(q=>up(q,h1)),L=xc<LW/2;
 fpoly(L?[B[1],B[2],T[2],T[1]]:[B[0],B[3],T[3],T[0]],cs);fpoly([B[3],B[2],T[2],T[3]],cf);fpoly(T,ct);return T}
function pshadow(p,w){const L=p.x<LW/2,s=L?1:-1;fpoly([[p.x-w,p.y+4],[p.x+w,p.y+4],[p.x+w+s*14,p.y+18],[p.x-w+s*14,p.y+18]].map(([a,b])=>pj(a,b)),'rgba(0,0,0,.28)')}
