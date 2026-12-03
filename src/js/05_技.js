/* ---------- 技 ---------- */
const TECH={senpu:{n:'旋風剣',s:'旋風',cd:4},ryusei:{n:'流星突き',s:'流星',cd:5},meteor:{n:'メテオ',s:'メテオ',cd:6},frost:{n:'氷の輪',s:'氷輪',cd:5},rain:{n:'矢の雨',s:'矢雨',cd:5},pierce:{n:'貫通矢',s:'貫通',cd:4}},TBTN=['#bC','#bD'];
const tlv=k=>S.tech[k]?Math.min(3,1+Math.floor(S.tech[k].n/8)):0;

