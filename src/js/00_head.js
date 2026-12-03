
{
const $=s=>document.querySelector(s);
const cv=$('#cv'),g=cv.getContext('2d');
let LW=360,LH=640,SC=1,A={x0:14,y0:96,x1:346,y1:600},FLOOR=null;
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),TAU=Math.PI*2;

