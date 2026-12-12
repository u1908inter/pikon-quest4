/* ===== 試作：女性の主人公（剣士）。URL に ?girl をつけたときだけ ===== */
if(/[?&]girl\b/.test(location.search)){
 const F=["...hhhhhh...","..hhhhhhhh..","..hssssssh..","..hsessesh..","..hsessesh..","....bbbb..w.",".sbbbbbbbsw.",".sbbrrbbbsw.","..kkkkkkkk..",".kkkkkkkkkk.","...ll..ll...","..ll....ll.."];
 const B=["...hhhhhh...","..hhhhhhhh..","..hhhhhhhh..","..hhhhhhhh..","..hhhhhhhh..",".w.hhhhhhh..",".wshhhhhhhs.",".wshhhhhhhs.","..hhhhhhhh..",".kkkkkkkkkk.","...ll..ll...","..ll....ll.."];
 /* 後ろ頭のリボン */
 const ex=[[-0.6,11,-4.6,'r'],[0.6,11,-4.6,'r'],[-1.6,11.5,-4.6,'r'],[1.6,11.5,-4.6,'r'],[-1.6,10.5,-4.6,'r'],[1.6,10.5,-4.6,'r'],[-3.5,8,2.3,'h'],[-3.5,8,1.15,'h'],[-3.5,8,0,'h'],[-3.5,7,2.3,'h'],[-3.5,7,1.15,'h'],[-3.5,7,0,'h'],[-3.5,6,2.3,'h'],[-3.5,6,1.15,'h'],[-3.5,6,0,'h'],[-3.5,5,2.3,'h'],[-3.5,5,1.15,'h'],[-3.5,5,0,'h'],[3.5,8,2.3,'h'],[3.5,8,1.15,'h'],[3.5,8,0,'h'],[3.5,7,2.3,'h'],[3.5,7,1.15,'h'],[3.5,7,0,'h'],[3.5,6,2.3,'h'],[3.5,6,1.15,'h'],[3.5,6,0,'h'],[3.5,5,2.3,'h'],[3.5,5,1.15,'h'],[3.5,5,0,'h']];
 PAL.heroG=Object.assign({},PAL.hero,{h:'#4a2b22',b:'#3a7bd5',c:'#26509a',r:'#ff5d8f',k:'#f1eefb',l:'#5a3a2a'});
 JSPR.kenshi=[F,B,{},ex];/* 細く：体は横と奥行きを0.7倍、頭は0.88倍にしぼる */
 VOX['hero3:kenshi']=voxJ(F,B).concat(ex).map(([x,h,z,c])=>{const m=h<7?.7:.88;return[x*m,h,z*m,c]});WALK['hero3:kenshi']=WALK.hero3;JOBS.kenshi.pal='heroG';
}
/* 立ち絵（試作）：タイトル画面の回る主人公のかわりに出す */
if(/[?&]girl\b/.test(location.search)){const t=document.getElementById('titleCv');if(t){const im=new Image();im.src='heroine.png';im.alt='主人公';im.style.cssText='position:relative;height:min(46vh,380px);width:auto;margin:0 0 6px;filter:drop-shadow(4px 6px 0 rgba(21,19,26,.3))';t.replaceWith(im)}}
