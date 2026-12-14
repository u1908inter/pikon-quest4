/* 試作：URLに ?girl を付けたときだけ、主人公をスプライトにする（画像は proto/heroine_ジョブ名.png。全14ジョブ） */
(()=>{if(!/[?&]girl/.test(location.search))return;
 const HV='__HKV__',IM={};
 /* 今のジョブの画像だけを、必要になったときに読み込む */
 const img=j=>{if(!HV[j])return null;if(!IM[j]){IM[j]=new Image();IM[j].src='proto/heroine_'+j+'.png?v='+HV[j]}return IM[j]};
 /* 1コマ161px四方・8列。待機6・走り12・攻撃8（斬撃の光を重ねたもの）・ダメージ2 */
 const C=161,AX=80.5,AY=149,SCL=.35,IDLE=0,RUN=6,ATK=18,HIT=26,ATT=.3,HTT=.3;
 {const _h=hurt;hurt=function(){const P=G&&G.P,b=P&&P.hp,r=_h.apply(this,arguments);if(P&&P.hp<b)P.ghT=G.t;return r}}
 const _dh=drawHero;
 drawHero=function(P){
  const im=img(S.job);if(!im||!im.naturalWidth||P.dragT>G.t)return _dh(P);
  if(P.hideT>G.t)return;const[x,y,k]=pj(P.x,P.y);softSh(x,y,11*k,4*k,.5);
  if(P.inv>0&&!P.dash&&Math.floor(rt*20)%2)return;
  const mv=inputVec(),moving=!!(mv[0]||mv[1]),se=G.t-P.sw,he=G.t-(P.ghT===undefined?-9:P.ghT);
  /* 向き：攻撃中は攻撃の向き、移動中は入力の向き。真上・真下のときは直前の向きのまま */
  const hx=se<ATT?Math.cos(P.face):moving?mv[0]:0;if(Math.abs(hx)>.2)P.gfl=hx<0;
  let f;
  if(he<HTT)f=HIT+(he<HTT/2?0:1);
  else if(se<ATT&&!(moving&&se>.2))f=ATK+Math.min(7,Math.floor(se/ATT*8)); /* 移動しながらのときは、振り終わったらすぐ走りに戻す */
  else if(moving||P.dash>0)f=RUN+((Math.floor((P.wd||0)*5.7)%12)+12)%12; /* 移動距離でコマを進める：約72pxで1周（足がすべらない速さ） */
  else f=IDLE+Math.floor(rt*7)%6;
  /* 攻撃の踏み込みは絵に入っているので、斬る瞬間に少し前へ出すだけ */
  let dx=0,dy=0,rot=0,sq=1;if(f>=ATK&&f<HIT){const p=se/ATT;if(p>.3&&p<.8)dx=(P.gfl?-1:1)*3*Math.sin((p-.3)/.5*Math.PI)}
  g.save();g.translate(x+dx*k,y+dy*k);if(rot)g.rotate((P.gfl?-1:1)*rot);g.scale(1,sq);g.scale(k*SCL*(P.gfl?-1:1),k*SCL);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(im,(f%8)*C,Math.floor(f/8)*C,C,C,-AX,-AY,C,C);g.restore()};
})();
