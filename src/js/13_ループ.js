/* ---------- ループ ---------- */
let last=0;
function loop(ts){requestAnimationFrame(loop);const dt=Math.min(.033,(ts-last)/1000||0);last=ts;
 if(G){if(G.cardShow){}else if(G.stop>0)G.stop-=dt;else{const s=G.slow>0?.3:1;if(G.slow>0)G.slow-=dt;update(dt*s)}}
 draw(dt)}

