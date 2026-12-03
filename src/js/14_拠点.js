/* ---------- 拠点 ---------- */
function jobCv(k){const f=frame('hero3',JOBS[k].pal,3,.5),c=document.createElement('canvas');c.width=f.c.width;c.height=f.c.height;c.getContext('2d').drawImage(f.c,0,0);return c}
function jobSel(){const o=$('#jobsel');o.hidden=false;$('#camp').hidden=true;
 o.innerHTML=`<div class="logo">ジョブをえらぶ</div><p class="sub">あとから拠点でいつでも替えられます。レベルはジョブごとに別々です。</p>`+JK.map(k=>`<button class="jobc" data-pick="${k}"><span class="pv"></span><span><span class="jn">${JOBS[k].n}<span class="jw">${JOBS[k].w}</span></span><span class="jd">${esc(JOBS[k].d)}</span></span></button>`).join('')+`<p class="note">遊んでいると、新しいジョブが少しずつ開放されます。</p>`;
 o.querySelectorAll('[data-pick]').forEach(b=>b.querySelector('.pv').replaceWith(jobCv(b.dataset.pick)))}
$('#jobsel').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(!b)return;au();setJob(b.dataset.pick);SE.pikon();$('#jobsel').hidden=true;camp()});
function camp(){if(!S.job)return jobSel();calc();const c=$('#camp');c.hidden=false;
 $('#jobs').innerHTML=JK.map(k=>{const j=S.jobs[k],lv=j?j.lv:1,cur=k===S.job,xp=j?(lv>=MASTER?1:j.xp/xpNeed(lv)):0;return`<button class="jobc${cur?' sel':''}" data-job="${k}"><span class="pv"></span><span style="flex:1"><span class="jn">${JOBS[k].n}<span class="jw">${JOBS[k].w}　Lv${lv}${lv>=MASTER?'　マスター':''}</span></span><span class="jd">${cur?'いまのジョブ':'タップで替える'}</span><span class="xpb"><i style="width:${Math.round(xp*100)}%"></i></span></span></button>`}).join('')+`<div class="jobc lock"><span>？？？　遊んでいると開放されるジョブがあと11ある</span></div>`;
 $('#jobs').querySelectorAll('[data-job]').forEach(b=>b.querySelector('.pv').replaceWith(jobCv(b.dataset.job)));
 $('#stats').innerHTML=`<span><b>${job().n}</b> Lv${jst().lv}</span><span>攻撃 <b>${ST.atk}</b></span><span>HP <b>${ST.hp}</b></span><span>会心 <b>${ST.crit}%</b></span><span>範囲 <b>+${ST.area}%</b></span><span>速さ <b>+${ST.spd}%</b></span>`;
 const mx=Math.min(30,S.clr+1);selL=Math.min(selL,mx);$('#lay').innerHTML=Array.from({length:mx},(_,i)=>`<button class="${i+1===selL?'sel':''}" data-l="${i+1}">${i+1}</button>`).join('');
 $('#best').textContent='第'+selL+'層：'+THEMES[thOf(selL)].n+'　'+(S.best[selL]?'自己ベスト '+fmt(S.best[selL]):'まだ突破していない');if(dbgSt)$('#best').textContent+='（ステージは'+THEMES[dbgSt].n+'に固定中）';if(setTheme(dbgSt||thOf(selL)))fit();
 $('#dbg').innerHTML=[['','自動'],...STG.map(k=>[k,THEMES[k].n])].map(([k,n])=>`<button class="${k===dbgSt?'sel':''}" data-st="${k}" style="padding:0 10px">${n}</button>`).join('');
 $('#eq').innerHTML=SLOTS.map(([s,n])=>{const it=find(S.eq[s]);return `<button class="it" data-un="${s}"><span class="sl">${n}</span><span><span class="nm" style="color:${it?RC[it.rar]:'#5c5470'}">${it?esc(it.n):'なし'}</span><span class="ds">${it?esc(desc(it)):''}</span></span>${it?'<span class="tag">外す</span>':''}</button>`}).join('');
 const st=SET.raijin,n=ST.rj;$('#set').innerHTML=`<p style="color:${n?'#5be37a':'#a99fbe'};font-size:14px">${st.n}セット（${n}/3）</p>`+st.b.map(([k,t])=>`<p class="${n>=k?'on':''}">${k}つ：${t}</p>`).join('');
 const eqd=new Set(Object.values(S.eq));const inv=S.inv.filter(i=>!eqd.has(i.u)).sort((a,b)=>b.rar-a.rar||b.u-a.u).slice(0,60);
 $('#inv').innerHTML=inv.length?inv.map(i=>`<button class="it" data-eq="${i.u}"><span class="sl">${SLOTS.find(s=>s[0]===i.slot)[1]}</span><span><span class="nm" style="color:${RC[i.rar]}">${esc(i.n)}</span><span class="ds">${esc(desc(i))}</span></span><span class="tag">${i.slot==='weapon'&&wtOf(i)!==job().wt&&wtOf(i)!=='any'?'このジョブは不可':'装備'}</span></button>`).join(''):'<p class="note">まだ何も持っていない</p>';
 $('#tech').innerHTML=tk().map(k=>S.tech[k]?`<p style="margin:2px 0">${TECH[k].n}　Lv${tlv(k)}　<span class="note">使った回数 ${S.tech[k].n}</span></p>`:`<p style="margin:2px 0;color:#5c5470">？？？（${job().n}の技。JUST やジャスト回避でひらめく）</p>`).join('')}
$('#camp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;au();
 if(b.dataset.st!==undefined){dbgSt=b.dataset.st;camp()}else if(b.dataset.l){selL=+b.dataset.l;camp()}else if(b.dataset.un){S.eq[b.dataset.un]=0;save();camp()}else if(b.dataset.job){if(b.dataset.job!==S.job){setJob(b.dataset.job);SE.lv();camp()}}else if(b.dataset.eq){const it=find(+b.dataset.eq);if(it&&it.slot==='weapon'&&wtOf(it)!==job().wt&&wtOf(it)!=='any'){SE.hurt();return}if(it){S.eq[it.slot]=it.u;save();SE.pick();camp()}}});
$('#go').onclick=()=>{au();start(selL)};
$('#gift').onclick=()=>{for(const k of ['blast','rjH','rjB','rjF'])if(!S.inv.some(i=>i.k===k))S.inv.push(mk(k));save();$('#gift').textContent='持ち物に入れました';camp()};
$('#trash').onclick=()=>{const eqd=new Set(Object.values(S.eq));S.inv=S.inv.filter(i=>i.rar>0||eqd.has(i.u));save();camp()};
let rs=0;$('#reset').onclick=()=>{if(!rs){rs=1;$('#reset').textContent='もう一度押すと消えます';return}try{localStorage.removeItem('pq4-save')}catch(e){}load();rs=0;$('#reset').textContent='データを消す';camp()};

/*@@DEV@@*/
load();fit();new ResizeObserver(()=>fit()).observe(cv);camp();requestAnimationFrame(loop);
}
