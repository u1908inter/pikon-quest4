/* ===== セーブの書き出し・読み込み（機種変更やブラウザのデータ消去にそなえて） ===== */
const b64e=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
const b64d=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
async function zip(u,mode){const cs=mode==='c'?new CompressionStream('gzip'):new DecompressionStream('gzip');return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(cs)).arrayBuffer())}
async function exportSave(){save();const js=new TextEncoder().encode(JSON.stringify(S));try{if(window.CompressionStream)return'PQ4Z:'+b64e(await zip(js,'c'))}catch(_){}return'PQ4:'+b64e(js)}
async function importSave(t){t=(t||'').trim().replace(/\s+/g,'');let u;if(t.startsWith('PQ4Z:'))u=await zip(b64d(t.slice(5)),'d');else if(t.startsWith('PQ4:'))u=b64d(t.slice(4));else throw new Error('ピコーン・クエスト4のセーブではない');
 const o=JSON.parse(new TextDecoder().decode(u));if(!o||typeof o!=='object'||!o.eq||!o.jobs)throw new Error('セーブの中身が読めない');return o}
let svArm=0;
function svBox(mode,txt){const o=$('#svBox');if(!o)return;svArm=0;
 if(mode==='out')o.innerHTML=`<p class="note" style="margin:0 0 4px">この文字をコピーして、メモなどに保存しておく。新しい端末では「読み込む」にはりつける。</p><textarea id="svTxt" readonly rows="4">${txt}</textarea><div class="row2"><button id="svCopy">コピーする</button><button id="svFile">ファイルに保存</button><button id="svClose">とじる</button></div>`;
 else if(mode==='in')o.innerHTML=`<p class="note" style="margin:0 0 4px">書き出した文字をはりつけるか、保存したファイルをえらぶ。<b style="color:#d04040">いまのセーブは上書きされる。</b></p><textarea id="svIn" rows="4" placeholder="PQ4Z:…"></textarea><div class="row2"><button id="svPick">ファイルをえらぶ</button><button id="svLoad" class="warnb">読み込む</button><button id="svClose">とじる</button></div><input type="file" id="svFileIn" accept=".txt,text/plain" hidden>`;
 else o.innerHTML=''}
document.addEventListener('click',async e=>{const t=e.target.closest('#svOut,#svImp,#svCopy,#svFile,#svClose,#svPick,#svLoad');if(!t)return;e.stopPropagation();au();SE.pick();
 if(t.id==='svOut'){svBox('out',await exportSave())}
 else if(t.id==='svImp')svBox('in');
 else if(t.id==='svClose')svBox('');
 else if(t.id==='svCopy'){const v=$('#svTxt').value;try{await navigator.clipboard.writeText(v);toast('コピーした')}catch(_){$('#svTxt').select();document.execCommand&&document.execCommand('copy');toast('コピーした')}}
 else if(t.id==='svFile'){const v=$('#svTxt').value,d=new Date(),n='pq4-save-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'.txt',a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v],{type:'text/plain'}));a.download=n;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
 else if(t.id==='svPick')$('#svFileIn').click();
 else if(t.id==='svLoad'){const v=$('#svIn').value;let o;try{o=await importSave(v)}catch(err){toast('読み込めなかった：'+err.message);return}
  if(!svArm){svArm=1;t.textContent='もう一度押すと上書きする';t.classList.add('warn');return}
  try{localStorage.setItem('pq4-save',JSON.stringify(o))}catch(_){toast('保存できなかった');return}toast('読み込んだ。はじめから開きなおします');setTimeout(()=>location.reload(),600)}},true);
document.addEventListener('change',e=>{if(e.target.id!=='svFileIn')return;const f=e.target.files[0];if(!f)return;f.text().then(v=>{$('#svIn').value=v.trim();toast('ファイルを読みこんだ。「読み込む」を押してね')})});
