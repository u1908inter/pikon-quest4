/* ---------- ドット絵（3と同じ12×12の形式） ---------- */
const SPR={
hero:["...hhhhh....","..hhhhhhh...","..hssssss...","..hsesses...","...sesses...","..bbbbbb..w.",".sbbbbbbb.w.",".sbbbbbbbsw.","..bbbbbb..w.","..bb..bb....","..ll..ll....",".lll..lll..."],
slime:["............","............",".....gg.....","....gggg....","...gwgggg...","..gwgggggg..",".gggeggeggg.",".gggeggeggg.",".gqggggggqg.",".ggggddgggg.","..dddddddd..","............"],
wolf:["............","............",".g.g........",".egg........","gegg........","gqggggggg...",".gggggggggg.","..gggggggg.g","..gg.gg.gg..","..d..d..d...","............","............"],
golem:["...rrrrrr...","..rerrrrer..","..rerrrrer..","..rqrddrqr..","rrrrrrrrrrrr","rrdrrrrrrdrr","rr.rrrrrr.rr","rr.rrddrr.rr","...rrrrrr...","...rr..rr...","..rrr..rrr..","..ddd..ddd.."],
demon:["yy........yy",".yy.mmmm.yy.","..ymmmmmmy..","..mmemmemm..","..mmemmemm..","c.mqmkkmqm.c","cc.mmmmmm.cc","ccmmmmmmmmcc","ccmmmmmmmmcc","cc.mmmmmm.cc","c..mm..mm..c","...kk..kk..."],
heroB:["....hhhhh...","...hhhhhhh..","...hhhhhhh..","...hhhhhhh..","....hhhhh...",".w..bbbbbb..",".w.bbbbbbbs.",".wsbbbbbbbs.",".w..cccccc..","....bb..bb..","....ll..ll..","...lll..lll."],
cactus:["....ff......","....gg......","...gggg.....","...gegeg....","g..gege.....","g..qggq..g..","gggggggg.g..","...ggggggg..","...gggg.....","...gdgg.....","..dddddd....","..dddddd...."],
scorpion:["............","............","............","........oo..",".........oo.","..........o.","..........o.",".....ooooo..","o...eoeooo..","oo.oeoeooo..",".ooooooooo..","..d.d.d.d..."],
skull:["...wwwwww...","..wwwwwwww..","..wwewweww..","..wwewweww..","...wqkkqw...","....bbbb....","..bbbbbbbb..","..b.bbbb.b..","..b.bbbb.b..","....b..b....","....b..b....","...bb..bb..."],
mush:["............","....rrrr....","..rrwrrrrr..",".rrrrrrwrrr.",".rwrrrrrrrr.","..ssssssss..","...sesses...","...sesses...","...qssssq...","....s..s....","...dd..dd...","............"],
chest:["............","............","..bbbbbbbb..",".bggggggggb.",".bbbbbbbbbb.",".bgggyyggggb",".bggggggggb.",".bggggggggb.",".bbbbbbbbbb.","............","............","............"],
ghost:["............","....wwww....","...wwwwww...","..wwewweww..","..wwewweww..","..wqwkkwqw..","..wwwwwwww..","..wwwwwwww..","..wwwwwwww..","..w.ww.ww.w.","............","............"],
snowman:["....hhhh....","....hhhh....","...hhhhhh...","...wewwew...","...wewwew...","...qwoowq...","..wwwwwwww..",".bwwwwwwwwb.","..wwwkwwww..","..wwwwwwww..","...wwwwww...","............"],
trent:["...gggggg...","..gggggggg..",".gggggggggg.",".ggglggglgg.","..gggggggg..","....bbbb....","...bebbeb...","...bebbeb...","..bqbkkbqb..",".bb.bbbb.bb.",".b..bbbb..b.","...bb..bb..."],
bat:["............","............","p....pp....p","pp..pppp..pp","ppppeppepppp","pppqeppeqppp",".pppppppppp.","..pp.pp.pp..","..p..dd..p..","............","............","............"],
heart:["............","..rr...rr...",".rrrr.rrrr..",".rwrrrrrrr..",".rrrrrrrrr..","..rrrrrrr...","...rrrrr....","....rrr.....",".....r......","............","............","............"]};
const PAL={slimePK:{g:'#ffd34e',d:'#e0a800',e:'#1a1330',w:'#ffffff'},slimeG:{g:'#ffcf33',d:'#b8860b',e:'#1a1330',w:'#fff7cc'},maou:{e:'#ffd34e',y:'#ffd34e',m:'#3a1a5a',c:'#1a0a2a',k:'#ff3030',q:'#7a2a9a'},slimeS:{g:'#d5dde8',d:'#7f8b9a',e:'#1a1330',w:'#ffffff'},heroF:{h:'#2a1a10',s:'#ffd2a8',e:'#222',b:'#f08c2e',w:'#fff1d6',l:'#5a3010',c:'#c0561a'},heroT:{h:'#5a2a1a',s:'#ffd2a8',e:'#222',b:'#c2255c',w:'#d9b48a',l:'#3b2a20',c:'#7a1640'},heroR:{h:'#1a1a24',s:'#ffd2a8',e:'#222',b:'#2b5d6a',w:'#9aa8b0',l:'#20252a',c:'#14363f'},heroP:{h:'#e0c070',s:'#ffd2a8',e:'#222',b:'#f4f1e8',w:'#d4a017',l:'#8a7a5a',c:'#c9a227'},chest:{b:'#5a3410',g:'#c98a3a',y:'#ffd34e'},slimeR:{g:'#ff6b6b',d:'#a83232',e:'#111',w:'#fff'},king:{g:'#ffd34e',d:'#c08a1e',e:'#111',w:'#fff'},bat:{p:'#8a5cc8',d:'#4a2a78',e:'#2a1040'},mush:{r:'#e04a3a',w:'#fff',s:'#f1dcb4',e:'#222',d:'#7a5a36'},trent:{e:'#1a1208',g:'#2e7a34',l:'#5fbf5f',b:'#6a4424',k:'#1a1208'},lord:{e:'#ffdd33',g:'#7a3ab8',l:'#c08aff',b:'#3a2a20',k:'#ffdd33'},skull:{e:'#1a1330',w:'#f0f0f0',k:'#111',b:'#c8c8c8'},ghost:{e:'#2a2a55',w:'#dfe8ff',k:'#2a2a55'},golemS:{r:'#8a8f99',d:'#4a4e57',e:'#7fe0ff'},cactus:{g:'#4caf50',d:'#8d6e63',f:'#ff7ab8',e:'#111'},scorpion:{o:'#e07a2e',d:'#7a3a10',e:'#111'},scorpionB:{o:'#5a5ad8',d:'#20206a',e:'#ff0'},giant:{r:'#c9a063',d:'#7a5a2a',e:'#ffef5a'},snowman:{e:'#222',h:'#222',w:'#ffffff',k:'#222',o:'#ff8a2a',b:'#7a5a36'},icebat:{p:'#8fd0ff',d:'#3a7ab8',e:'#ffffff'},yeti:{r:'#eef4fa',d:'#9cb4cc',e:'#3366d6'},fenrir:{g:'#dfe9f5',e:'#3fa9ff',d:'#7a8ca8'},imp:{e:'#2a0a0a',y:'#ff5a4e',m:'#c0442c',r:'#ffdd33',k:'#111',c:'#5a1a1a'},darkskull:{e:'#1a1330',w:'#9a8fb0',k:'#111',b:'#5a4e70'},maknight:{e:'#ff3030',q:'#3a2a50',w:'#3a2a50',k:'#ff3030',b:'#6a4a8a'},heroM:{h:'#2b2340',s:'#ffd2a8',e:'#222',b:'#8a4fd1',w:'#a0703a',l:'#4a2a78',c:'#5e2fa0'},heroH:{h:'#a0522d',s:'#ffd2a8',e:'#222',b:'#3f9a45',w:'#8d6e63',l:'#3b2a20',c:'#2c7232'},hero:{h:'#7a4a2a',s:'#ffd2a8',e:'#222',b:'#3a7bd5',w:'#e8eef5',l:'#3b2a20',c:'#26509a'},
 slime:{g:'#5fd068',d:'#2f8a3a',e:'#111',w:'#fff'},wolf:{g:'#8a8f99',e:'#2a2a40',d:'#4a4e57'},
 golem:{r:'#6b7280',d:'#3a3f48',e:'#2a1a1a'},demon:{e:'#2a1040',y:'#ffd34e',m:'#7a3ab8',r:'#ff3030',k:'#111',c:'#8a1a2a'},heart:{r:'#ff4f7a',w:'#fff'}};
const cache={};
const angTo=(v,t,r)=>{const d=Math.atan2(Math.sin(t-v),Math.cos(t-v));return v+d*Math.min(1,r)};
const phOf=w=>((Math.floor(w*NPH)%NPH)+NPH)%NPH;
const hx=c=>c.length===4?c.replace(/#(.)(.)(.)/,'#$1$1$2$2$3$3'):c;
function grey(B){const o={};for(const k in B){const h=hx(B[k]),r=parseInt(h.slice(1,3),16),gg=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16),v=Math.round(90+(.3*r+.59*gg+.11*b)*.4);o[k]='rgb('+v+','+v+','+(v+16)+')'}return o}
function spr(k,p){const key=k+p;if(cache[key])return cache[key];const P=p==='W'?null:p.startsWith('D:')?grey(PAL[p.slice(2)]):PAL[p],c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');SPR[k].forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch==='.')return;const col=P?P[ch]:'#fff';if(col){x.fillStyle=col;x.fillRect(i,y,1,1)}}));return cache[key]=c}
/* ドット絵を立体（ボクセル）にして、向きごとの絵を作っておく */
const THK={ghost:[2,1],snowman:[3,1],mush:[3,1],slime:[3,1],golem:[3,1],heart:[2,1],demon:[3,0]},VOX={},FR={},SHD={},CP=Math.cos(.62),SP=Math.sin(.62),NF=48,NPH=8;
const WALK={skull:{h:2,ax:'z',amp:1.2},trent:{h:2,ax:'z',amp:1.1},mush:{h:1,ax:'z',amp:1},scorpion:{h:1,ax:'x',amp:1},hero3:{h:2,ax:'z',amp:1.7,arm:1},wolf:{h:3,ax:'x',amp:1.3},golem:{h:2,ax:'z',amp:1.3},demon:{h:1,ax:'z',amp:1.1}};
function vox3(fk,bk){const F=SPR[fk],B=SPR[bk],on=(x,y)=>x>=0&&y>=0&&x<12&&y<12&&F[y][x]!=='.',v=[];
 for(let y=0;y<12;y++)for(let x=0;x<12;x++){if(!on(x,y))continue;let d=1;for(;d<4;d++){let ok=true;for(let j=-d;j<=d&&ok;j++)for(let i=-d;i<=d;i++)if(!on(x+i,y+j)){ok=false;break}if(!ok)break}
  const t=y<=4?3:Math.min(3,d),bc=B[y][11-x];for(let z=-t;z<=t;z++)v.push([x-5.5,11-y,z*1.15,z<0&&bc!=='.'?bc:F[y][x]])}return v}
function vox(k){if(VOX[k])return VOX[k];if(k==='hero3')return VOX[k]=vox3('hero','heroB');const rows=SPR[k],on=(x,y)=>x>=0&&y>=0&&x<12&&y<12&&rows[y][x]!=='.',v=[];
 for(let y=0;y<12;y++)for(let x=0;x<12;x++){if(!on(x,y))continue;let d=1;for(;d<4;d++){let ok=true;for(let j=-d;j<=d&&ok;j++)for(let i=-d;i<=d;i++)if(!on(x+i,y+j)){ok=false;break}if(!ok)break}const th=THK[k]||[2,0],t=Math.min(th[0],d-1+th[1]);for(let z=-t;z<=t;z++)v.push([x-5.5,11-y,z,rows[y][x]])}return VOX[k]=v}
function shade(c,f){const k=c+f;if(SHD[k])return SHD[k];let r,gg,b;if(c.startsWith('rgb')){[r,gg,b]=c.match(/\d+/g).map(Number)}else{c=hx(c);r=parseInt(c.slice(1,3),16);gg=parseInt(c.slice(3,5),16);b=parseInt(c.slice(5,7),16)}const m=v=>Math.max(0,Math.min(255,Math.round(v*f)));return SHD[k]=`rgb(${m(r)},${m(gg)},${m(b)})`}
function frame(k,p,s,yaw,ph){ph=WALK[k]?(ph||0):0;const i=((Math.round(yaw/TAU*NF)%NF)+NF)%NF,key=k+'|'+p+'|'+s+'|'+i+'|'+ph;if(FR[key])return FR[key];
 const a=i/NF*TAU,ca=Math.cos(a),sa=Math.sin(a),u=s*2,P=p==='W'?null:p.startsWith('D:')?grey(PAL[p.slice(2)]):PAL[p];
 const Wk=WALK[k],sw0=Wk?Math.sin(ph/NPH*TAU):0;
 const pts=vox(k).map(([x,h,z,ch])=>{if(Wk&&sw0){if(h<=Wk.h){const gp=Wk.ax==='z'?(x<0?-1:1):(Math.floor((x+5.5)/3)%2?1:-1),o=Wk.amp*sw0*gp*(Wk.h-h+1)/(Wk.h+1);if(Wk.ax==='z'){z+=o;if(o>0)h+=o*.25}else x+=o}else if(Wk.arm&&h>=4&&h<=5&&Math.abs(x)>3.5){z-=Wk.amp*.7*sw0*(x<0?-1:1)}}return[x*ca-z*sa,h,x*sa+z*ca,ch,x,z]}).sort((A,B)=>A[2]-B[2]||A[1]-B[1]);
 const W=Math.ceil(16*u),oy=Math.ceil((12*CP+4.5*SP)*u)+4,H=Math.ceil(oy+(4.5*SP+1)*u)+4,ox=W/2;
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const FZ={};for(const q of pts){const kk=q[4]+','+q[1];if(!(kk in FZ)||q[5]>FZ[kk])FZ[kk]=q[5]}
 const ES=new Set(pts.filter(q=>q[3]==='e').map(q=>q[4]+','+q[1]));
 for(const [X,h,Z,ch,vx,vz] of pts){const col=P?(P[ch]||(ch==='q'?'#ff8fab':ch==='e'?'#1a1330':null)):'#ffffff';if(!col)continue;const px=Math.round(ox+X*u-u*.55),py=Math.round(oy-(h+1)*u*CP+Z*u*SP);
  x.fillStyle=shade(col,1.22);x.fillRect(px,Math.round(py-u*SP),Math.ceil(u*1.1),Math.ceil(u*SP)+1);
  x.fillStyle=shade(col,.8+.07*X/6-.02*Z);x.fillRect(px,py,Math.ceil(u*1.1),Math.ceil(u*CP)+1);
  if(!k.startsWith('hero3')&&P&&ch==='e'&&ca>.12&&vz===FZ[vx+','+h]&&!ES.has(vx+','+(h+1))){const fw=Math.ceil(u*1.1),fh=Math.ceil(u*CP)+1;x.fillStyle='#ffffff';x.fillRect(px+fw*.12,py+fh*.1,Math.max(2,fw*.45),Math.max(2,fh*.5))}
  if(k.startsWith('hero3')&&P&&ca>.3&&vz===FZ[vx+','+h]){const fw=Math.ceil(u*1.1),fh=Math.ceil(u*CP)+1;if(ch==='e'){x.fillStyle=h===8?'#1a1330':'#2c2460';x.fillRect(px,py,fw,fh);if(h===8){x.fillStyle='#ffffff';x.fillRect(px+fw*.15,py+fh*.12,Math.max(2,fw*.42),Math.max(2,fh*.48))}else{x.fillStyle='rgba(140,170,255,.55)';x.fillRect(px+fw*.5,py+fh*.45,fw*.35,fh*.35)}}else if(h===7&&(vx===-2.5||vx===2.5)){x.fillStyle='rgba(255,110,140,.5)';x.fillRect(px,py+fh*.25,fw,fh*.55)}}}
 // ふちどり
 const o=document.createElement('canvas');o.width=W;o.height=H;const ox2=o.getContext('2d'),sil=document.createElement('canvas');sil.width=W;sil.height=H;const sx=sil.getContext('2d');sx.drawImage(c,0,0);sx.globalCompositeOperation='source-in';sx.fillStyle='rgba(12,6,22,.92)';sx.fillRect(0,0,W,H);
 for(const [dx,dy] of [[-2,0],[2,0],[0,-2],[0,2]])ox2.drawImage(sil,dx,dy);ox2.drawImage(c,0,0);
 return FR[key]={c:o,ax:ox,ay:oy,hh:12*CP*u}}
function put(k,p,x,y,s,flip,rot,yaw,m,ph,sq){const f=frame(k,p,s,yaw||0,ph);g.save();g.translate(x,y);if(m&&m!==1)g.scale(m,m);if(sq&&sq!==1)g.scale(1/Math.sqrt(sq),sq);if(rot){g.translate(0,-f.hh/4);g.rotate(rot);g.translate(0,f.hh/4)}if(flip)g.scale(-1,1);g.drawImage(f.c,-f.ax/2,-f.ay/2,f.c.width/2,f.c.height/2);g.restore()}

