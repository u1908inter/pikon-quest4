/* 試作：URLに ?girl を付けたときだけ、剣士をスプライトの主人公にする（画像は proto/heroine_kenshi.png） */
(()=>{if(!/[?&]girl/.test(location.search))return;
 const im=new Image();im.src='proto/heroine_kenshi.png';
 const CW=200,CH=170,AX=80,AY=162,SCL=.35,RUN=0,ATK=16,IDLE=32,ATT=.3;
 const _dh=drawHero;
 drawHero=function(P){
  if(!im.naturalWidth||S.job!=='kenshi'||P.dragT>G.t)return _dh(P);
  if(P.hideT>G.t)return;const[x,y,k]=pj(P.x,P.y);softSh(x,y,11*k,4*k,.5);
  if(P.inv>0&&!P.dash&&Math.floor(rt*20)%2)return;
  const mv=inputVec(),moving=!!(mv[0]||mv[1]),se=G.t-P.sw;
  /* 向き：攻撃中は攻撃の向き、移動中は入力の向き。真上・真下のときは直前の向きのまま */
  const hx=se<ATT?Math.cos(P.face):moving?mv[0]:0;if(Math.abs(hx)>.2)P.gfl=hx<0;
  let f,sy=1;
  if(se<ATT)f=ATK+Math.min(15,Math.floor(se/ATT*16));
  else if(moving||P.dash>0)f=RUN+((Math.floor((P.wd||0)*9)%16)+16)%16; /* 移動距離でコマを進める：約60pxで1周（足がすべらない速さ） */
  else{f=IDLE;sy=1+Math.sin(rt*2.4)*.012}
  g.save();g.translate(x,y);g.scale(k*SCL*(P.gfl?-1:1),k*SCL*sy);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(im,(f%8)*CW,Math.floor(f/8)*CH,CW,CH,-AX,-AY,CW,CH);g.restore()};
})();
