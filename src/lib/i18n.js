import {D3,F3} from '../data/dict.js';
/* Traduction à l'exécution : tr(texte français) → texte dans la langue courante.
   Le français est la langue source ; les clés absentes restent en français. */
export let LANG='fr';
export const LOCALE={fr:'fr-FR',en:'en-US',ar:'ar-MA'};
export const setLang=l=>{LANG=l};
const IDX={en:1,ar:2};
const lc=s=>s[0].toLowerCase()+s.slice(1);
const D={en:new Map(),ar:new Map()},K=[];
for(const t of D3){for(const l of['en','ar']){const v=t[IDX[l]];D[l].set(t[0],v);if(t[0].length>3&&t[0][0]!==lc(t[0])[0]){D[l].set(lc(t[0]),l==='en'&&/^[A-Z][a-z]/.test(v)?lc(v):v)}}if(t[0].length>=3)K.push(t[0],lc(t[0]))}
const KEYS=[...new Set(K)].sort((a,b)=>b.length-a.length);
const FR=F3.map(t=>t).sort((a,b)=>b[0].length-a[0].length);
const L=/\p{L}/u;
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const RX=new Map();
const rx=k=>{let r=RX.get(k);if(!r){r=new RegExp('(?<![\\p{L}])'+esc(k)+'(?![\\p{L}])','gu');RX.set(k,r)}return r};
function core(s,f){const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);return m[2]?m[1]+f(m[2])+m[3]:s}
function one(s,l){
  const d=D[l].get(s);if(d!==undefined)return d;
  if(s.includes(' · ')&&s.length<160){const p=s.split(' · ');const q=p.map(x=>core(x,y=>{const e=D[l].get(y);return e!==undefined?e:frag(y,l)}));return q.join(' · ')}
  return frag(s,l)}
function frag(s,l){
  if(s.length<3||!L.test(s))return s;
  let o=s;const i=IDX[l];
  for(const f of FR)if(o.includes(f[0]))o=o.split(f[0]).join(f[i]);
  for(const k of KEYS){if(o.includes(k)){const v=D[l].get(k);if(v!==undefined&&v!==k)o=o.replace(rx(k),v)}}
  return o}
export function tr(s){
  if(LANG==='fr'||typeof s!=='string'||!s)return s;
  return core(s,x=>one(x,LANG));
}
export const trTo=(s,l)=>l==='fr'||!s?s:core(s,x=>one(x,l));
