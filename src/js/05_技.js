/* ---------- 技 ---------- */
const TECH={senpu:{n:'旋風剣',s:'旋風',cd:4},ryusei:{n:'流星突き',s:'流星',cd:5},meteor:{n:'メテオ',s:'メテオ',cd:6},frost:{n:'氷の輪',s:'氷輪',cd:5},rain:{n:'矢の雨',s:'矢雨',cd:5},pierce:{n:'貫通矢',s:'貫通',cd:4},hyaku:{n:'百裂拳',s:'百裂',cd:5},kikou:{n:'気功波',s:'気功',cd:5},gorei:{n:'号令',s:'号令',cd:8},nawa:{n:'捕獲の縄',s:'捕縄',cd:7},nusumu:{n:'ぬすむ',s:'盗む',cd:5},kagenui:{n:'影縫い',s:'影縫',cd:5},iyashi:{n:'癒しの光',s:'癒し',cd:9},seichu:{n:'聖なる柱',s:'聖柱',cd:6}},TBTN=['#bC','#bD'];
const tlv=k=>S.tech[k]?Math.min(3,1+Math.floor(S.tech[k].n/8)):0;

