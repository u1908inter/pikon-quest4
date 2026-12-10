/* ===== 画面の仕上げ（やわらかい影・遠くのかすみ・色調・光の粒・手ごたえ・ボスのカメラ） ===== */
const fxOn=()=>!(S&&S.fxLo);
/* やわらかい影（一度だけ作った影の絵を引きのばして使う） */
let SHC=null;
function softSh(x,y,rx,ry,a){if(!fxOn()){g.fillStyle=`rgba(0,0,0,${a*.8})`;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill();return}
 if(!SHC){SHC=document.createElement('canvas');SHC.width=SHC.height=64;const c=SHC.getContext('2d'),gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.75)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,64,64)}
 g.save();g.globalAlpha*=a;g.drawImage(SHC,x-rx*1.25,y-ry*1.25,rx*2.5,ry*2.5);g.restore()}
/* ステージごとの色 */
const GRADE={grass:['#ffcf8a',.10,'rgba(210,235,255,.22)','#fff2c4'],forest:['#7fe0a0',.10,'rgba(150,200,170,.30)','#c8ffb0'],cave:['#5a7aff',.12,'rgba(40,40,80,.38)','#a0b4ff'],desert:['#ffb060',.12,'rgba(255,225,180,.28)','#ffe0a0'],snow:['#a8d8ff',.12,'rgba(235,245,255,.34)','#ffffff'],hell:['#ff3a20',.13,'rgba(70,10,20,.40)','#ff8a50']};
const grd=()=>GRADE[THK_]||GRADE.grass;
/* 奥ほどかすむ */
function farHaze(){if(!fxOn())return;const[,y0]=pj(LW/2,A.y0),[,y1]=pj(LW/2,A.y0+(A.y1-A.y0)*.42),c=grd()[2];const gr=g.createLinearGradient(0,y0-70,0,y1);gr.addColorStop(0,c);gr.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));g.fillStyle=gr;g.fillRect(-40,y0-70,LW+80,y1-y0+70)}
/* 色調 */
function grade(){if(!fxOn())return;const[c,a]=grd();g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=a*2.2;g.fillStyle=c;g.fillRect(-20,-20,LW+40,LH+40);g.restore();
 g.save();const vg=g.createRadialGradient(LW/2,LH*.45,LH*.35,LW/2,LH*.45,LH*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(6,4,14,.32)');g.fillStyle=vg;g.fillRect(-20,-20,LW+40,LH+40);g.restore()}
/* 手前に浮かぶ、ぼやけた光の玉 */
const BOK=Array.from({length:7},(_,i)=>({x:Math.random(),y:Math.random()*.8,r:18+Math.random()*30,s:.004+Math.random()*.008,p:Math.random()*TAU}));
function bokeh(dt){if(!fxOn())return;const c=grd()[3];g.save();g.globalCompositeOperation='lighter';for(const b of BOK){b.p+=dt*.6;b.x+=b.s*dt*(THK_==='desert'?3:1);b.y+=Math.sin(b.p)*dt*.004;if(b.x>1.15)b.x=-.15;const x=b.x*LW,y=A.y0+b.y*(LH-A.y0),a=.05+.03*Math.sin(b.p*1.7),gr=g.createRadialGradient(x,y,0,x,y,b.r);gr.addColorStop(0,c+'00');gr.addColorStop(.0001,hexA(c,a));gr.addColorStop(1,hexA(c,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,b.r,0,TAU);g.fill()}g.restore()}
function hexA(h,a){h=hx(h);return`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`}
/* JUSTの一瞬、画面の色が反転 */
/* JUSTの光：画面を反転させず、うすく光らせる。0.4秒以内には続けて光らない（点滅をおさえる設定なら光らない） */
function justFlash(dt){if(!(G.jfx>0))return;if(G.jfx>=.099){if(G.t-(G._jt==null?-9:G._jt)<.4){G.jfx=0;return}G._jt=G.t}G.jfx-=dt;if(!fxOn()||S.noFlash)return;g.save();g.globalAlpha=Math.min(1,G.jfx/.1)*.16;g.fillStyle='#fff6d8';g.fillRect(-20,-20,LW+40,LH+40);g.restore()}
/* 当たった瞬間の火花 */
function hitSpark(e,crit){if(!G||!fxOn())return;G.spkN=(G.spkN||0);if(G.spkT===G.t&&G.spkN>6)return;if(G.spkT!==G.t){G.spkT=G.t;G.spkN=0}G.spkN++;
 G.FX.push({k:'spark',x:e.x+R(-4,4),y:e.y,h:e.r*1.1,t:0,d:crit?.22:.15,a:R(0,TAU),n:crit?8:5,big:crit})}
/* 倒した敵は光の粒になって消える */
function deathFx(e){if(!fxOn())return;const c=e.d.boss?'#ffd34e':e.d.elite?'#ff9a3c':'#f2ede4',n=e.d.boss?40:e.d.elite?18:9;for(let i=0;i<n;i++)G.PT.push({x:e.x+R(-e.r,e.r),y:e.y+R(-e.r*.4,e.r*.4),vx:0,vy:0,t:-R(0,.15),d:R(.5,1),c,s:R(1.5,3),gl:1,h:R(0,e.r*2),ghost:1,rise:R(20,50)})}
/* 走ると土ぼこり */
const DUSTC={grass:'#d8e8b0',forest:'#b8d0a0',cave:'#a8a0b8',desert:'#f0d8a0',snow:'#ffffff',hell:'#a06050'};
function fxUpd(dt){if(!G||G.end||!fxOn())return;const P=G.P,mv=inputVec(),moving=!!(mv[0]||mv[1]);G.dsT=(G.dsT||0)-dt;if((moving||P.dash>0)&&G.dsT<=0&&!P.jump){G.dsT=P.dash>0?.03:.13;const c=DUSTC[THK_]||'#ddd';for(let i=0;i<(P.dash>0?2:1);i++)G.PT.push({x:P.x+R(-5,5)-mv[0]*6,y:P.y+R(-2,2)-mv[1]*4,vx:R(-12,12),vy:R(-8,4),t:0,d:R(.35,.55),c,s:R(2.5,4),ghost:1,puff:1})}}
/* ボスが出たとき・倒したとき、少し寄る */
function camT(dt){const c=G.cam;if(!c)return;c.t+=dt;const p=c.t/c.d;if(p>=1){G.cam=null;return}const env=p<.18?1-Math.pow(1-p/.18,3):p<.6?1:1-Math.pow((p-.6)/.4,2),z=1+(c.z-1)*env;const[fx,fy]=pj(c.x,c.y),cx=LW/2+(fx-LW/2)*.6,cy=LH*.45+(fy-LH*.45)*.6;g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy)}
/* 火花の絵（効果の描画にまぜる） */
function drawSpark(f,p){const[x,y,k]=pj(f.x,f.y),yy=y-f.h*k;g.save();g.lineCap='round';for(let i=0;i<f.n;i++){const a=f.a+i/f.n*TAU,l0=(4+p*(f.big?26:16))*k,l1=l0+(f.big?16:10)*(1-p)*k;g.strokeStyle=f.big?`rgba(255,226,120,${1-p})`:`rgba(255,250,230,${1-p})`;g.lineWidth=(f.big?2.6:1.8)*(1-p*.6);g.beginPath();g.moveTo(x+Math.cos(a)*l0,yy+Math.sin(a)*l0*.8);g.lineTo(x+Math.cos(a)*l1,yy+Math.sin(a)*l1*.8);g.stroke()}
 if(p<.4){g.fillStyle=`rgba(255,255,255,${(.4-p)*2})`;g.beginPath();g.arc(x,yy,(f.big?9:6)*k*(1-p),0,TAU);g.fill()}g.restore()}
/* 設定 */
document.addEventListener('click',e=>{if(!e.target.closest('#fxT'))return;S.fxLo=!S.fxLo;save();$('#fxT').textContent='画面の演出：'+(S.fxLo?'軽め':'きれい')});
onCamp(()=>{const b=$('#fxT');if(b)b.textContent='画面の演出：'+(S.fxLo?'軽め':'きれい')});

/* 画面の点滅をおさえる（JUSTや大技で画面全体が光らない） */
document.addEventListener('click',e=>{if(!e.target.closest('#flT'))return;S.noFlash=!S.noFlash;save();$('#flT').textContent='画面の点滅：'+(S.noFlash?'おさえる':'ふつう')});
onCamp(()=>{const b=$('#flT');if(b)b.textContent='画面の点滅：'+(S.noFlash?'おさえる':'ふつう')});
