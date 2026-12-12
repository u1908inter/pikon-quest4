/* ===== 試作：なめらかな絵と細かい演出（URL に ?hq をつけたときだけ） ===== */
var HQ=/[?&]hq\b/.test(location.search);
/* 箱の絵を2倍の細かさで描いてから縮める（ぼかしは使わない）。面は少しグラデーション、縁どりは細かい段差で */
function frameHQ(k,p,s,i,ph){const SS=2,a=i/NF*TAU,ca=Math.cos(a),sa=Math.sin(a),u0=s*2,u=u0*SS,P=p==='W'?null:p.startsWith('D:')?grey(PAL[p.slice(2)]):PAL[p];
 const Wk=WALK[k],sw0=Wk?Math.sin(ph/NPH*TAU):0;
 const pts=vox(k).map(([x,h,z,ch])=>{if(Wk&&sw0){if(h<=Wk.h){const gp=Wk.ax==='z'?(x<0?-1:1):(Math.floor((x+5.5)/3)%2?1:-1),o=Wk.amp*sw0*gp*(Wk.h-h+1)/(Wk.h+1);if(Wk.ax==='z'){z+=o;if(o>0)h+=o*.25}else x+=o}else if(Wk.arm&&h>=4&&h<=5&&Math.abs(x)>3.5){z-=Wk.amp*.7*sw0*(x<0?-1:1)}}return[x*ca-z*sa,h,x*sa+z*ca,ch,x,z]}).sort((A,B)=>A[2]-B[2]||A[1]-B[1]);
 const W0=Math.ceil(16*u0),oy0=Math.ceil((12*CP+4.5*SP)*u0)+4,H0=Math.ceil(oy0+(4.5*SP+1)*u0)+4,ox0=W0/2,W=W0*SS,H=H0*SS,ox=ox0*SS,oy=oy0*SS;
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d',{willReadFrequently:true})]};
 const [c,x]=mk(),[dc,dx]=mk();
 const FZ={};for(const q of pts){const kk=q[4]+','+q[1];if(!(kk in FZ)||q[5]>FZ[kk])FZ[kk]=q[5]}
 const ES=new Set(pts.filter(q=>q[3]==='e').map(q=>q[4]+','+q[1]));
 /* 1) 色だけの下絵（面の明暗は控えめに） */
 for(const [X,h,Z,ch,vx,vz] of pts){const col=P?(P[ch]||(ch==='q'?'#ff8fab':ch==='e'?'#1a1330':null)):'#ffffff';if(!col)continue;
  const px=ox+X*u-u*.55,py=oy-(h+1)*u*CP+Z*u*SP,fw=u*1.12,th=u*SP,sh=u*CP;
  {const g1=x.createLinearGradient(0,py-th,0,py);g1.addColorStop(0,shade(col,1.26));g1.addColorStop(1,shade(col,1.12));x.fillStyle=g1;x.fillRect(px,py-th,fw,th+1);const b=.86+.06*X/6-.02*Z,g2=x.createLinearGradient(0,py,0,py+sh);g2.addColorStop(0,shade(col,b*1.03));g2.addColorStop(1,shade(col,b*.9));x.fillStyle=g2;x.fillRect(px,py,fw,sh+1)}
  /* 目などの細部は別の層に、くっきり描く */
    if(!k.startsWith('hero3')&&P&&ch==='e'&&ca>.12&&vz===FZ[vx+','+h]&&!ES.has(vx+','+(h+1))){dx.fillStyle='#ffffff';dx.beginPath();dx.ellipse(px+fw*.34,py+sh*.32,fw*.2,sh*.24,0,0,TAU);dx.fill()}
  if(k.startsWith('hero3')&&P&&ca>.3&&vz===FZ[vx+','+h]){if(ch==='e'){dx.fillStyle=h===8?'#1a1330':'#2c2460';dx.beginPath();dx.ellipse(px+fw/2,py+sh/2,fw*.5,sh*.55,0,0,TAU);dx.fill();if(h===8){dx.fillStyle='#ffffff';dx.beginPath();dx.ellipse(px+fw*.36,py+sh*.34,fw*.2,sh*.22,0,0,TAU);dx.fill()}}else if(h===7&&(vx===-2.5||vx===2.5)){dx.fillStyle='rgba(255,110,140,.4)';dx.beginPath();dx.ellipse(px+fw/2,py+sh*.55,fw*.5,sh*.3,0,0,TAU);dx.fill()}}}
 /* 2) ぼかさずに：2倍の細かさのまま縁どりを付け、縮めるときに角をなめらかにする */
 x.drawImage(dc,0,0);
 const [sl,sx]=mk();sx.drawImage(c,0,0);sx.globalCompositeOperation='source-in';sx.fillStyle='rgba(12,6,22,.92)';sx.fillRect(0,0,W,H);
 const [fin,fx]=mk();for(let t=0;t<16;t++){const an=t/16*TAU;fx.drawImage(sl,Math.cos(an)*SS*2,Math.sin(an)*SS*2)}fx.drawImage(c,0,0);
 /* 4) 縮めて仕上げ */
 const o=document.createElement('canvas');o.width=W0;o.height=H0;const ox2=o.getContext('2d');ox2.imageSmoothingEnabled=true;ox2.imageSmoothingQuality='high';ox2.drawImage(fin,0,0,W0,H0);
 return{c:o,ax:ox0,ay:oy0,hh:12*CP*u0}}

/* 細かい火花：当たったときと倒したとき。光は「加算」で重ねる */
if(HQ){const HP=[];let hs=12345;const hr=()=>(hs=(hs*16807)%2147483647)/2147483647;
 {const _d=damage;damage=function(e,amt,o){const r=_d.apply(this,arguments);try{if(G&&e&&fxOn()&&HP.length<420){const n=e.dead?18:7,c=e.dead?(e.d.boss?'#ffd34e':'#ffffff'):'#fff2b8';for(let j=0;j<n;j++){const an=hr()*TAU,sp=(e.dead?140:90)+hr()*(e.dead?260:160);HP.push({x:e.x,y:e.y,z:e.r*1.2+hr()*e.r,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp*.7,vz:60+hr()*120,t:0,d:.25+hr()*.35,c,w:.7+hr()*1.1})}if(e.dead)HP.push({ring:1,x:e.x,y:e.y,t:0,d:.32,r:e.r})}}catch(_){}return r}}
 {const _dr=draw;draw=function(rdt){_dr.apply(this,arguments);if(!G||!HP.length)return;g.save();g.globalCompositeOperation='lighter';
  for(let j=HP.length-1;j>=0;j--){const q=HP[j];q.t+=rdt;if(q.t>=q.d){HP.splice(j,1);continue}const f=1-q.t/q.d;
   if(q.ring){const[sx,sy,k]=pj(q.x,q.y);g.strokeStyle='rgba(255,236,170,'+(f*.7)+')';g.lineWidth=2*k*f+.5;g.beginPath();g.ellipse(sx,sy-q.r*k*.6,(q.r+40*(1-f))*k,(q.r+40*(1-f))*k*.6,0,0,TAU);g.stroke();continue}
   const ox=q.x,oy=q.y,oz=q.z;q.x+=q.vx*rdt;q.y+=q.vy*rdt;q.z+=q.vz*rdt;q.vz-=420*rdt;q.vx*=.9;q.vy*=.9;if(q.z<0){q.z=0;q.vz*=-.3}
   const[a1,b1,k]=pj(ox,oy),[a2,b2]=pj(q.x,q.y);g.strokeStyle=q.c;g.globalAlpha=f;g.lineWidth=q.w*k;g.lineCap='round';g.beginPath();g.moveTo(a1,b1-oz*k);g.lineTo(a2,b2-q.z*k);g.stroke()}
  g.restore()}}}
