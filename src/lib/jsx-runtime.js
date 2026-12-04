import * as R from 'react/jsx-runtime';
import {tr} from './i18n.js';
/* JSX runtime : traduit automatiquement textes, placeholders, aria-label, title et alt */
const ATTR=['placeholder','aria-label','title','alt'],SKIP={pre:1,script:1,style:1,code:1};
export function fix(type,props){
  if(typeof type!=='string'||SKIP[type]||!props)return props;
  let o=props;const cp=()=>{if(o===props)o={...props}};
  for(const k of ATTR)if(typeof props[k]==='string'){cp();o[k]=tr(props[k])}
  const c=props.children;
  if(typeof c==='string'){cp();o.children=tr(c)}
  else if(Array.isArray(c)&&c.some(x=>typeof x==='string')){cp();o.children=c.map(x=>typeof x==='string'?tr(x):x)}
  return o}
export const jsx=(t,p,k)=>R.jsx(t,fix(t,p),k);
export const jsxs=(t,p,k)=>R.jsxs(t,fix(t,p),k);
export const Fragment=R.Fragment;
