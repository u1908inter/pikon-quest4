/* ===== 拠点を描きなおしたあとに走らせる処理（あとから足した機能はここに登録する） ===== */
const CAMP_HOOKS=[];function onCamp(f){CAMP_HOOKS.push(f)}
{const _camp=camp;camp=function(){const r=_camp.apply(this,arguments);for(const f of CAMP_HOOKS){try{f()}catch(e){console.error(e)}}return r}}
