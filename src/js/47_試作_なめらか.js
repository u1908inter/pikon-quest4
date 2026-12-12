/* ===== 試作：細かい演出（URL に ?hq をつけたときだけ） ===== */
var HQ=/[?&]hq\b/.test(location.search);
/* 細かい火花：当たったときと倒したとき。光は「加算」で重ねる */
if(HQ){const HP=[];let hs=12345;const hr=()=>(hs=(hs*16807)%2147483647)/2147483647;
 {const _d=damage;damage=function(e,amt,o){const r=_d.apply(this,arguments);try{if(G&&e&&fxOn()&&HP.length<420){const n=e.dead?26:10,c=e.dead?(e.d.boss?'#ffd34e':'#ffe9a8'):'#fff6d0';for(let j=0;j<n;j++){const an=hr()*TAU,sp=(e.dead?140:90)+hr()*(e.dead?260:160);HP.push({x:e.x,y:e.y,z:e.r*1.2+hr()*e.r,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp*.7,vz:60+hr()*120,t:0,d:.25+hr()*.35,c,w:1.2+hr()*1.6})}if(e.dead)HP.push({ring:1,x:e.x,y:e.y,t:0,d:.32,r:e.r})}}catch(_){}return r}}
 {const _dr=draw;draw=function(rdt){_dr.apply(this,arguments);if(!G||!HP.length)return;g.save();g.globalCompositeOperation='lighter';
  for(let j=HP.length-1;j>=0;j--){const q=HP[j];q.t+=rdt;if(q.t>=q.d){HP.splice(j,1);continue}const f=1-q.t/q.d;
   if(q.ring){const[sx,sy,k]=pj(q.x,q.y);g.strokeStyle='rgba(255,226,140,'+(f*.9)+')';g.lineWidth=3*k*f+.8;g.beginPath();g.ellipse(sx,sy-q.r*k*.6,(q.r+40*(1-f))*k,(q.r+40*(1-f))*k*.6,0,0,TAU);g.stroke();continue}
   const ox=q.x,oy=q.y,oz=q.z;q.x+=q.vx*rdt;q.y+=q.vy*rdt;q.z+=q.vz*rdt;q.vz-=420*rdt;q.vx*=.9;q.vy*=.9;if(q.z<0){q.z=0;q.vz*=-.3}
   const[a1,b1,k]=pj(ox,oy),[a2,b2]=pj(q.x,q.y);g.strokeStyle=q.c;g.globalAlpha=f;g.lineWidth=q.w*k;g.lineCap='round';g.beginPath();g.moveTo(a1,b1-oz*k);g.lineTo(a2,b2-q.z*k);g.stroke();g.globalAlpha=f*.35;g.fillStyle=q.c;g.beginPath();g.arc(a2,b2-q.z*k,q.w*2.2*k,0,TAU);g.fill()}
  g.restore()}}}
