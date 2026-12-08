/* ---------- 画面と床 ---------- */
const KF=.62;let S0=104,SB=600;
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d));SC=cv.width/LW;LH=cv.height/SC;S0=110;SB=LH-20-9*CURV;A={x0:16,y0:100,x1:LW-16,y1:100+Math.max(150,(SB-S0)/.72)};rotChk();makePillars();makeFloor();placePause()}
/* 奥行き：奥ほど小さく、手前ほど大きく見せる */
const CURV=1.4;
function pj(x,y){const t=(y-A.y0)/(A.y1-A.y0),k=KF+(1-KF)*t,n=(1+KF)/2,nx=(x-LW/2)/((A.x1-A.x0)/2),ny=t*2-1,dr=CURV*(nx*nx*14+ny*ny*(ny<0?18:9))*k;return[LW/2+(x-LW/2)*k*(1-.06*CURV*nx*nx),S0+(SB-S0)*(KF*t+(1-KF)*t*t/2)/n+dr,k,(SB-S0)*k/n/(A.y1-A.y0)]}
const wxB=sx=>LW/2+(sx-LW/2)/KF,wyB=sx=>pj(wxB(sx),A.y0)[1];
let PIL=[];
function makePillars(){PIL=[];const n=4;for(let i=0;i<n;i++){const y=A.y0+30+(A.y1-A.y0-60)*i/(n-1);PIL.push({x:A.x0+4,y,w:18,h:84,t:i===1||i===2,v:RI(0,2),ph:R(0,6),fl:Math.random()<.5,sc:R(.85,1.15),cj:R(-14,14)},{x:A.x1-4,y,w:18,h:84,t:i===1||i===2,v:RI(0,2),ph:R(0,6),fl:Math.random()<.5,sc:R(.85,1.15),cj:R(-14,14)})}}
function fpoly(pts,f){g.fillStyle=f;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
function drawPillar(p){const hw=p.w/2,c=[[p.x-hw,p.y-hw],[p.x+hw,p.y-hw],[p.x+hw,p.y+hw],[p.x-hw,p.y+hw]].map(([x,y])=>pj(x,y)),up=(q,h)=>[q[0],q[1]-h*q[2]],T=c.map(q=>up(q,p.h)),L=p.x<LW/2;
 const sh=[[p.x-hw,p.y+hw],[p.x+hw,p.y+hw],[p.x+hw+(L?14:-14),p.y+hw+16],[p.x-hw+(L?14:-14),p.y+hw+16]].map(([x,y])=>pj(x,y));fpoly(sh,'rgba(0,0,0,.3)');
 const side=L?[c[1],c[2],T[2],T[1]]:[c[0],c[3],T[3],T[0]];fpoly(side,'#2e2446');fpoly([c[3],c[2],T[2],T[3]],'#463862');
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;for(let i=1;i<7;i++){const f=i/7,a=up(c[3],p.h*f),b=up(c[2],p.h*f),s0=up(side[0],p.h*f),s1=up(side[1],p.h*f);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.moveTo(s0[0],s0[1]);g.lineTo(s1[0],s1[1]);g.stroke()}
 const capT=[[p.x-hw-3,p.y-hw-3],[p.x+hw+3,p.y-hw-3],[p.x+hw+3,p.y+hw+3],[p.x-hw-3,p.y+hw+3]].map(([x,y])=>up(pj(x,y),p.h+2));
 fpoly([up(pj(p.x-hw-3,p.y+hw+3),p.h-6),up(pj(p.x+hw+3,p.y+hw+3),p.h-6),capT[2],capT[3]],'#5a4a80');fpoly(capT,'#8a78b4');
 fpoly([up(c[3],0),up(c[2],0),up(c[2],7),up(c[3],7)],'#3a2e54');
 fpoly([c[3],T[3],[T[3][0]+3*c[3][2],T[3][1]],[c[3][0]+3*c[3][2],c[3][1]]],'rgba(255,255,255,.06)');
 if(p.t){const tp=up(pj(p.x+(L?hw+3:-hw-3),p.y+hw),p.h*.62);g.fillStyle='#5a3a1a';g.fillRect(tp[0]-1.5,tp[1],3,10*tp[2]);p.fx=tp}}
function pillarLight(){if(!TH.light)return;g.save();g.globalCompositeOperation='lighter';for(const p of PIL){if(!p.fx||(TH.light===1&&!p.t))continue;const[fx,fy]=p.fx,f=1+Math.sin(rt*11+p.y)*.08+Math.sin(rt*6.1+p.y)*.06;
 const[gx,gy,k,vy]=pj(p.x+(p.x<LW/2?40:-40),p.y+10);const lg=g.createRadialGradient(0,0,0,0,0,80*k*f);lg.addColorStop(0,'rgba(255,150,60,.22)');lg.addColorStop(1,'rgba(255,120,40,0)');g.save();g.translate(gx,gy);g.scale(1,vy/k);g.fillStyle=lg;g.beginPath();g.arc(0,0,80*k*f,0,TAU);g.fill();g.restore();
 const gr=g.createRadialGradient(fx,fy-4,0,fx,fy-4,30*f);gr.addColorStop(0,'rgba(255,180,80,.6)');gr.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=gr;g.beginPath();g.arc(fx,fy-4,30*f,0,TAU);g.fill();g.fillStyle='#ffd27a';g.fillRect(fx-2,fy-8+Math.sin(rt*20+p.y),4,6);g.fillStyle='#fff3c0';g.fillRect(fx-1,fy-5,2,3)}g.restore()}
const torchX=()=>{const bl=pj(A.x0,A.y0)[0],br=pj(A.x1,A.y0)[0];return[bl+34,(bl+br)/2,br-34]};

/* 画面の縦が足りないとき（スマホの横向きなど）は、縦向きにするよう案内してポーズ */
function rotChk(){const o=document.getElementById('rotOv');if(!o)return;const w=document.getElementById('wrap'),h=w?w.getBoundingClientRect().height:innerHeight,bad=h>0&&h<440;if(o.hidden!==!bad)o.hidden=!bad;if(bad&&typeof G!=='undefined'&&G&&!G.pause&&!G.end&&typeof setPause==='function')setPause(1)}
addEventListener('resize',()=>{try{rotChk()}catch(e){}});
