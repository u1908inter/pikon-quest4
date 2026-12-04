/* ---------- セーブ ---------- */
const DEF={inv:[],eq:{weapon:0,hand:0,head:0,body:0,feet:0},tech:{},clr:0,best:{},uid:1,gotU:0,job:'',jobs:{},pas:{},cards:{},bcards:{},album:{},bc:'',allies:[],party:[],secret:0,teq:{},sup:{},ending:0,abOpen:1,abBest:0,abT:{},ap:0,pg:{},st:{jd:0,streak:0,p5:0},unl:[],mat:{iron:0,gem:0,soul:0},ext:[],extOn:''};
let S,ST,selL=1,dbgSt='';
function load(){try{S=JSON.parse(localStorage.getItem('pq4-save'))}catch(e){S=null}if(!S||!S.eq)S=JSON.parse(JSON.stringify(DEF));S.eq=Object.assign({},DEF.eq,S.eq);S.tech=S.tech||{};S.best=S.best||{};S.inv=S.inv||[];S.jobs=S.jobs||{};S.pas=S.pas||{};for(const k of ['cards','bcards','album'])S[k]=S[k]||{};S.bc=S.bc||'';S.allies=S.allies||[];S.party=S.party||[];S.mat=Object.assign({iron:0,gem:0,soul:0},S.mat);S.ext=S.ext||[];S.extOn=S.extOn||'';S.secret=S.secret||0;S.teq=S.teq||{};S.sup=S.sup||{};S.abOpen=S.abOpen||1;S.abT=S.abT||{};S.pg=S.pg||{};S.ap=S.ap||0;S.st=Object.assign({jd:0,streak:0,p5:0},S.st);S.unl=S.unl||[];S.job=S.job||'';if(!S.inv.length&&S.uid===1){}}
function save(){try{localStorage.setItem('pq4-save',JSON.stringify(S))}catch(e){}}

