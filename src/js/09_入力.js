/* ---------- 入力 ---------- */
const keys={};let stick=null;
const zone=$('#zone'),base=$('#base'),knob=$('#knob');
function stickUI(){if(!stick){base.style.left=knob.style.left='50%';base.style.top=knob.style.top='50%';base.style.opacity='.6';return}const r=zone.getBoundingClientRect(),dx=stick.x-stick.ox,dy=stick.y-stick.oy,l=Math.hypot(dx,dy),m=Math.min(l,42)/(l||1);base.style.opacity='1';base.style.left=(stick.ox-r.left)+'px';base.style.top=(stick.oy-r.top)+'px';knob.style.left=(stick.ox-r.left+dx*m)+'px';knob.style.top=(stick.oy-r.top+dy*m)+'px'}
zone.addEventListener('pointerdown',e=>{e.preventDefault();au();stick={id:e.pointerId,ox:e.clientX,oy:e.clientY,x:e.clientX,y:e.clientY};try{zone.setPointerCapture(e.pointerId)}catch(_){}stickUI()});
zone.addEventListener('pointermove',e=>{if(stick&&e.pointerId===stick.id){stick.x=e.clientX;stick.y=e.clientY;stickUI()}});
const up=e=>{if(stick&&e.pointerId===stick.id){stick=null;stickUI()}};zone.addEventListener('pointerup',up);zone.addEventListener('pointercancel',up);
function inputVec(){let x=0,y=0;if(keys.ArrowLeft||keys.KeyA)x--;if(keys.ArrowRight||keys.KeyD)x++;if(keys.ArrowUp||keys.KeyW)y--;if(keys.ArrowDown||keys.KeyS)y++;
 if(stick){const dx=stick.x-stick.ox,dy=stick.y-stick.oy,l=Math.hypot(dx,dy);if(l>6){const m=Math.min(1,l/40);x=dx/l*m;y=dy/l*m}}const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}return[x,y]}
addEventListener('keydown',e=>{au();keys[e.code]=true;if(!G||e.repeat)return;if(e.code==='KeyJ'||e.code==='Space'){atkPress();e.preventDefault()}if(e.code==='KeyK'||e.code==='ShiftLeft'||e.code==='ShiftRight')dodgePress();if(e.code==='KeyU')useTech(0);if(e.code==='KeyI')useTech(1)});
addEventListener('keyup',e=>{keys[e.code]=false});
const bind=(id,f)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();au();if(G)f()});
bind('#bA',()=>atkPress());let btnA=null;$('#bA').addEventListener('pointerdown',e=>{btnA=e.pointerId});addEventListener('pointerup',e=>{if(e.pointerId===btnA)btnA=null});addEventListener('pointercancel',e=>{if(e.pointerId===btnA)btnA=null});const heldAtk=()=>!!(keys.KeyJ||keys.Space||btnA!==null);bind('#bB',()=>dodgePress());bind('#bC',()=>useTech(0));bind('#bD',()=>useTech(1));

