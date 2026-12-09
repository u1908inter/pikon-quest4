/* ===== アクセス解析（GoatCounter）：節目ごとに、セーブごとに1回だけ送る =====
   パスは pq4-〇〇。github.io 以外は pq4-x-〇〇、PLiCy は pq4-plicy-〇〇。試作用のボタンを使ったセーブでは送らない */
function track(k,title){try{const gc=window.goatcounter;if(!gc||typeof gc.count!=='function'||!S||S.dbgU)return;S.trk=S.trk||{};if(S.trk[k])return;S.trk[k]=1;save();const h=location.hostname,site=h.includes('github.io')?'':h.includes('plicy')?'plicy-':'x-';gc.count({path:'pq4-'+site+k,title:'PQ4 '+title,event:true})}catch(_){}}
document.addEventListener('click',e=>{if(e.target.closest('#dbg button,#dbgTech button,#dcard,#dbcard,#dlg,#dmusic,#dgin,#d10,#dend,#dally,#dunl')&&S){S.dbgU=1;save()}},true);
onCamp(()=>{if(!S||!S.job)return;const st=S.st||{};
 if((st.runs||0)>=1)track('start','はじめて 出撃');
 for(let l=1;l<=Math.min(10,S.clr||0);l++)track('L'+l,'第'+l+'層 突破');
 if(S.ending)track('ending','エンディング');
 for(let d=10;d<=Math.min(300,S.abBest||0);d+=10)track('ab'+d,'深淵 '+d+'層');
 if(st.shin)track('shin','真・魔王 撃破');
 (S.unl||[]).forEach(j=>JOBS[j]&&track('job-'+j,'ジョブ '+JOBS[j].n));
 for(const j of JK)if(S.jobs&&S.jobs[j]&&mastered(j))track('m-'+j,'マスター '+JOBS[j].n);
 for(const k of REDK)if(S.book&&S.book['u:'+k])track('red-'+k,'赤の装備 '+UNI[k].n);
 const n=Object.keys(S.tech||{}).length;for(const m of [10,30,60,100])if(n>=m)track('t'+m,'技 '+m+'個')});
window.addEventListener('error',e=>{try{const m0=String(e.message||'');let hh=0;for(let i=0;i<m0.length;i++)hh=(hh*31+m0.charCodeAt(i))|0;track('err'+(Math.abs(hh)%100000),'エラー '+m0.slice(0,80))}catch(_){}});
