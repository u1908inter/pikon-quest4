/* ---------- セーブ ---------- */
const DEF={inv:[],eq:{weapon:0,hand:0,head:0,body:0,feet:0},tech:{},clr:0,best:{},uid:1,gotU:0};
let S,ST,selL=1,dbgSt='';
function load(){try{S=JSON.parse(localStorage.getItem('pq-next-proto'))}catch(e){S=null}if(!S||!S.eq)S=JSON.parse(JSON.stringify(DEF));S.eq=Object.assign({},DEF.eq,S.eq);S.tech=S.tech||{};S.best=S.best||{};S.inv=S.inv||[];if(!S.inv.length&&S.uid===1){const w={slot:'weapon',rar:0,n:'銅の剣',atk:8,u:S.uid++};S.inv.push(w);S.eq.weapon=w.u}}
function save(){try{localStorage.setItem('pq-next-proto',JSON.stringify(S))}catch(e){}}

