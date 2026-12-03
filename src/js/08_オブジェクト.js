/* ---------- 木などのオブジェクト（箱を組む形・ばらつき・揺れ） ---------- */
let SWAY=0;
const shc=(c,v)=>{const h=hx(c);return rgb([parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],v)};
function drawProp(p){const t=TH.prop;if(t==='pillar')return drawPillar(p);const v=p.v%3,s=p.sc,j=p.cj||0,X=p.x,Y=p.y;
 const sw=(a,b)=>Math.sin(rt*a+p.ph)*b+Math.sin(rt*a*2.3+p.ph*1.7)*b*.3;
 const B=(xo,w,d,h0,h1,cf,cs,ct,k)=>{SWAY=k||0;box(X+xo,Y,w,d,h0*s,h1*s,shc(cf,j),shc(cs,j),shc(ct,j));SWAY=0};
 if(t==='tree'){pshadow(p,12*s);const k=sw(1.2,.035);B(0,6,6,0,v===1?28:22,'#7a4e2a','#5a361c','#8a5e36',k);
  if(v===0){B(0,28,26,20,40,'#4f9a44','#3b7a34','#6cbc5c',k);B(0,18,17,40,52,'#5aa84c','#448a3c','#82d06c',k)}
  else if(v===1){B(0,24,22,24,38,'#4a9440','#387232','#66b458',k);B(0,18,16,38,50,'#55a248','#40823a','#78c866',k);B(0,10,10,50,58,'#5eae50','#4a8e42','#8ad874',k)}
  else{B(0,34,30,18,32,'#4c9842','#3a7834','#68b85a',k);B(-4,16,14,32,42,'#58a64a','#42863c','#7ece68',k);B(5,12,12,32,40,'#58a64a','#42863c','#7ece68',k)}}
 else if(t==='bigtree'){pshadow(p,16*s);const k=sw(1,.025);B(0,11,10,0,v===2?54:62,'#5a3a22','#3e2614','#6a4a2a',k);
  if(v===0){B(0,36,32,50,74,'#2f6a34','#22502a','#3f8a44',k);B(0,26,24,74,90,'#357a3a','#28602e','#4c9c4e',k)}
  else if(v===1){B(0,40,34,48,66,'#2c6632','#204c28','#3c8642',k);B(-3,30,26,66,82,'#33743a','#265a2c','#48964c',k);B(2,16,16,82,92,'#3a803e','#2c6632','#52a456',k)}
  else{B(0,42,36,44,70,'#2a6230','#1e4826','#3a823f',k);B(6,20,18,70,80,'#357a3a','#28602e','#4c9c4e',k)}}
 else if(t==='cactus'){pshadow(p,8*s);const k1='#4caf50',k2='#357a38',k3='#6ccf6a',hh=v===2?42:50;B(0,10,10,0,hh,k1,k2,k3);
  const arm=(sd,y0,y1)=>{B(sd*8,6,6,y0,y0+6,k1,k2,k3);B(sd*11,6,6,y0,y1,k1,k2,k3)};
  if(v===0){arm(-1,20,38);arm(1,28,44)}else if(v===1){arm(-1,26,42)}else{arm(-1,16,30);arm(1,22,34)}
  const tp=pj(X,Y);fpoly([[tp[0]-2,tp[1]-(hh+2)*s*tp[2]],[tp[0]+2,tp[1]-(hh+2)*s*tp[2]],[tp[0]+2,tp[1]-(hh-1)*s*tp[2]],[tp[0]-2,tp[1]-(hh-1)*s*tp[2]]],'#ff7ab8')}
 else if(t==='pine'){pshadow(p,12*s);const k=sw(1.1,.03);B(0,5,5,0,12,'#6a4a2a','#4a3018','#7a5a36',k);const n=v===1?4:3,top=v===2?52:48;
  for(let i=0;i<n;i++){const f=i/n,w=30-f*20,h0=10+f*(top-12),h1=h0+(top-10)/n+4;B(0,w,w*.92,h0,h1,'#2f6a4a','#22503a','#f4f9ff',k)}}
 else if(t==='spire'){pshadow(p,10*s);const hh=v===0?62:v===1?54:70;B(0,18,18,0,10,'#2a1420','#1a0a12','#4a2030');B(0,13,13,10,hh,'#3a1a28','#22101a','#5a2a3a');if(v===1){B(-9,7,7,6,30,'#3a1a28','#22101a','#5a2a3a')}
  SWAY=0;const T=box(X,Y,8,8,hh*s,(hh+12)*s,'#4a2030','#2a1420','#ff6a3a');p.fx=[(T[0][0]+T[2][0])/2,(T[0][1]+T[2][1])/2]}}
