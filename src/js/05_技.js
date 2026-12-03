/* ---------- 技 ---------- */
const TECH={senpu:{n:'旋風剣',cd:4,b:'#bC'},ryusei:{n:'流星突き',cd:5,b:'#bD'}},TK=['senpu','ryusei'];
const tlv=k=>S.tech[k]?Math.min(3,1+Math.floor(S.tech[k].n/8)):0;

