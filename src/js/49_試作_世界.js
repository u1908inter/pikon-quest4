/* 試作：URLに ?girl を付けたときだけ、敵と地面をChatGPT版の絵にする（proto/world_mobs.png・world_ground.jpg）
   キングスライムとメタル系のスライム（king・slimeS）は既存の作品に似ているので使わず、元の見た目のまま */
(()=>{if(!/[?&]girl/.test(location.search))return;
 const PV='__PV__',R={"maknight":[0,0,160,165],"dummyP":[162,0,147,160],"demon":[311,0,158,159],"maou":[471,0,165,159],"scorpionB":[638,0,161,158],"fir":[801,0,131,157],"crystal":[0,167,130,156],"sandstone":[132,167,141,156],"golem":[275,167,161,155],"darkskull":[438,167,155,155],"tree":[595,167,147,154],"giant":[744,167,159,153],"snowman":[0,325,141,153],"yeti":[143,325,153,153],"scorpion":[298,325,159,151],"trent":[459,325,156,150],"lord":[617,325,154,150],"golemS":[773,325,159,150],"fenrir":[0,480,158,148],"mush":[160,480,139,147],"ghost":[301,480,157,147],"cactus":[460,480,152,144],"imp":[614,480,153,143],"skull":[769,480,157,139],"wolf":[0,630,155,135],"bat":[157,630,164,132],"slimeR":[323,630,147,127],"slimeG":[472,630,132,122],"slime":[606,630,148,117],"slimePK":[756,630,148,117],"icebat":[0,767,155,103]};
 const mob=new Image(),gr=new Image();mob.src='proto/world_mobs.png?v='+PV['world_mobs.png'];gr.src='proto/world_ground.jpg?v='+PV['world_ground.jpg'];
 const TH6=['grass','forest','cave','desert','snow','hell'],FLY={bat:1,icebat:1,ghost:1,imp:1},VC={};
 /* 洞窟と魔界も、ブロックの床ではなく絵の地面にする */
 THEMES.cave.ground='soft';THEMES.hell.ground='soft';
 gr.onload=()=>{try{if(G&&!G.end)makeFloor()}catch(e){}};
 const _gt=groundTex;groundTex=function(){const i=TH6.indexOf(THK_);if(i<0||!gr.naturalWidth)return _gt();
  const s=1.5,W=Math.max(1,Math.ceil((A.x1-A.x0)*s)),H=Math.max(1,Math.ceil((A.y1-A.y0)*s)),c=document.createElement('canvas');c.width=W;c.height=H;
  const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(gr,i*506,0,506,877,0,0,W,H);return{c,s}};
 /* ダメージで白くなる・倒れて暗くなる見た目は、絵をその色で塗った版を作っておく */
 function tile(id,mode){const r=R[id];if(!r||!mob.naturalWidth)return null;const key=id+mode;if(VC[key])return VC[key];
  const c=document.createElement('canvas');c.width=r[2];c.height=r[3];const q=c.getContext('2d');q.drawImage(mob,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);
  if(mode){q.globalCompositeOperation='source-atop';q.fillStyle=mode==='W'?'rgba(255,245,224,.83)':'rgba(35,15,45,.65)';q.fillRect(0,0,r[2],r[3])}return VC[key]=c}
 /* 白く光っているときは色の名前が来ないので、その位置にいる敵（と仲間）から探す */
 function who(k,x){if(!G)return null;for(const L of[G.E,G.AL||[]])for(const e of L){const d=e.d;if(!d||d.s!==k)continue;if(Math.abs(pj(e.x,e.y)[0]-x)<.6)return e.pal||d.p}return null}
 const _put=put;
 put=function(k,p,x,y,s,flip,rot,yaw,m,ph,sq){
  let id=p,mode='';if(p==='W'){id=who(k,x);mode='W'}else if(typeof p==='string'&&p.startsWith('D:')){id=p.slice(2);mode='D'}
  const c=id&&tile(id,mode);if(!c)return _put.apply(this,arguments);
  const w=(FLY[id]?18:16)*s,h=(/^slime/.test(id)?11:14.7)*s,a=Math.min(w/c.width,h/c.height);
  const hx=G&&G.P?pj(G.P.x,G.P.y)[0]:x;
  g.save();g.translate(x,y);if(m&&m!==1)g.scale(m,m);if(sq&&sq!==1)g.scale(1/Math.sqrt(sq),sq);if(rot)g.rotate(rot);
  if(hx>x)g.scale(-1,1); /* 絵は左向きなので、主人公のいる方を向かせる */
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,-c.width*a/2,-c.height*a,c.width*a,c.height*a);g.restore()};
})();
