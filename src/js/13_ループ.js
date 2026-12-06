/* ---------- ループ ---------- */
let last=0;
function loop(ts){requestAnimationFrame(loop);FRB=0;const dt=Math.min(.033,(ts-last)/1000||0);last=ts;
 pauseBtn();if(G){if(G.cardShow||G.pause||G.hintP){}else if(G.stop>0)G.stop-=dt;else{const s=G.slow>0?.3:1;if(G.slow>0)G.slow-=dt;update(dt*s)}}
 draw(dt);warmStep();if(!G&&S&&S.job&&!$('#camp').hidden)drawShow()}
const hcv=$('#heroCv'),hg=hcv.getContext('2d');
function drawShow(){const f=frame(heroK(),heroPal(),3,rt*.9);hg.setTransform(1,0,0,1,0,0);hg.clearRect(0,0,hcv.width,hcv.height);hg.imageSmoothingEnabled=false;const sc=Math.min(hcv.width/(f.c.width/2),hcv.height/(f.c.height/2))*.74,w=f.c.width/2*sc,h=f.c.height/2*sc;hg.drawImage(f.c,(hcv.width-w)/2,hcv.height-h+Math.sin(rt*2)*3,w,h)}

