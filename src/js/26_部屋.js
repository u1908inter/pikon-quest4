/* ---------- 部屋を進む（小ボス → 中ボス → 大ボス → エリアボス） ---------- */
const ROOMN=['','小ボスの部屋','中ボスの部屋','大ボスの部屋','番人の間'];
const roomNeed=(L,r)=>r<4?44+7*L:0;
function roomInit(){G.rooms=4;G.room=1;G.rk=0;G.need=roomNeed(G.L,1);G.kept=[]}
const roomKills=()=>G.rooms?G.rk:G.kills;
function roomBoss(){const r=G.room,se=stE();let e;
 if(r===4){e=spawn(G.L===MAXL?'maou':se.b,LW/2,A.y0+50);return}
 if(r<3){e=spawn(se.e,LW/2,A.y0+50);e.max=e.hp=Math.round(e.max*(r===1?3:5));e.scm=r===1?1.3:1.5;e.r*=r===1?1.2:1.35;e.nm=(r===1?'小ボス・':'中ボス・')+ENN[se.e];e.rb=1;if(r===2&&!e.aff){e.aff=['shield'];e.sh=e.shm=Math.round(e.max*.4);hint('shieldE')}G.boss=e;SE.boss();G.banner={a:r===1?'小ボス':'中ボス',b:ENN[se.e]+'が立ちはだかる',t:0,d:1.8,c:'#ff9a3c'};return}
 const others=Object.keys(STE).filter(k=>STE[k]!==se).map(k=>STE[k].b),t=others[RI(0,others.length-1)];e=spawn(t,LW/2,A.y0+50);e.max=e.hp=Math.round(e.max*.55);e.bigB=1;e.nm='大ボス・'+e.d.n;G.banner={a:'大ボス',b:'よその地の番人 '+e.d.n+' があらわれた',t:0,d:2,c:'#ff6b6b'}}
function roomClear(){const P=G.P;G.boss=null;G.bossT=0;G.rk=0;for(const e of G.E)if(!e.dead){e.dead=1;e.gone=1;part(e.x,e.y-e.r,8,'#ccc',100)}G.tele=[];G.EB=[];G.HZ=[];
 for(const o of G.D)if(!o.it.heart)G.kept.push(o.it);G.D=[];P.hp=Math.min(P.max,P.hp+Math.round(P.max*.15));
 hint('room');SE.clear();G.banner={a:'部屋突破！',b:'奥へ進む… 次は'+ROOMN[G.room+1],t:0,d:2.2,c:'#ffd34e'};G.fade={t:0,d:2.2,sw:0}}
function roomFade(dt){const f=G.fade;f.t+=dt;if(!f.sw&&f.t>=f.d*.55){f.sw=1;const P=G.P;G.room++;G.need=roomNeed(G.L,G.room);P.x=LW/2;P.y=A.y1-30;P.kx=P.ky=0;P.jump=null;P.jz=0;makePillars();G.CH=[];G.crack=Math.random()<crackP()?makeCrack():null;G.spawnT=1.2;G.eliteT=25;for(const o of G.AL){o.x=P.x+R(-24,24);o.y=P.y+12;if(o.down){o.down=0;o.dt=0;o.hp=Math.round(o.max*.5)}}}
 if(f.t>=f.d)G.fade=null}
function drawFade(){if(!G||!G.fade)return;const f=G.fade,q=f.t/f.d,a=q<.4?0:q<.55?(q-.4)/.15:q<.75?1:1-(q-.75)/.25;if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);g.fillStyle='#0d0a14';g.fillRect(0,0,LW,LH);g.globalAlpha=Math.min(1,a);g.font='800 22px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillStyle='#f2ede4';g.fillText(ROOMN[Math.min(4,G.room+(f.sw?0:1))],LW/2,LH*.42);g.font='700 12px "M PLUS Rounded 1c",sans-serif';g.fillStyle='#b9b2a6';g.fillText((STORY[G.L]?STORY[G.L][0]:TH.n)+'　'+Math.min(4,G.room+(f.sw?0:1))+' / 4',LW/2,LH*.42+24);g.restore()}
