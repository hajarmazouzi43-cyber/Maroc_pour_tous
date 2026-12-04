import {LOCALE,LANG} from '../lib/i18n.js';
import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {Carte} from '../screens/Carte.jsx';

export function Count({to}){const r=useRef(),[v,s]=useState(0);useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/1600);s(Math.round(to*(1-(1-p)**3)));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});o.observe(r.current);return()=>o.disconnect()},[]);return <span ref={r}>{v.toLocaleString(LOCALE[LANG])}</span>}
export const Tg=({on,set,label})=><div className="card tg"><span>{label}</span><button className="sw" role="switch" aria-checked={on} aria-label={label} onClick={()=>set(!on)}/></div>;
export const Stars=({v,set})=><span className="st5" role="group">{[1,2,3,4,5].map(i=><button type="button" key={i} aria-label={i+' sur 5'} aria-pressed={v>=i} onClick={()=>set(i)}>★</button>)}</span>;
export const IC={a:<svg viewBox="0 0 32 32"><circle cx="13" cy="6" r="2.5"/><path d="M13 11v9h8l3 7M13 15h7"/><circle cx="12" cy="23" r="6"/></svg>,b:<svg viewBox="0 0 32 32"><path d="M11 18V7a2 2 0 014 0v8M15 13V9a2 2 0 014 0v6M19 14a2 2 0 014 0v7c0 5-3 7-8 7s-7-3-8-6l-2-5a2 2 0 014-1l1 2"/></svg>,c:<svg viewBox="0 0 32 32"><path d="M6 19v-3a10 10 0 0120 0v3"/><rect x="4" y="18" width="6" height="9" rx="3"/><rect x="22" y="18" width="6" height="9" rx="3"/></svg>,d:<svg viewBox="0 0 32 32"><circle cx="16" cy="14" r="9"/><path d="M12 14l3 3 6-7M11 22l-2 8 7-3 7 3-2-8"/></svg>};
export function MapV({items,sel,onSel,route}){
 const la=items.map(i=>i.lat),ln=items.map(i=>i.lng);if(route){la.push(route.a.lat);ln.push(route.a.lng)}
 const a0=Math.min(...la),a1=Math.max(...la),n0=Math.min(...ln),n1=Math.max(...ln);
 const X=l=>10+((l-n0)/((n1-n0)||1))*80,Y=l=>90-((l-a0)/((a1-a0)||1))*80;
 return <div className="map" role="group" aria-label="Carte stylisée (démo)">
  {route&&<svg className="rl" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={`${X(route.a.lng)},${Y(route.a.lat)} ${X(route.b.lng)},${Y(route.a.lat)} ${X(route.b.lng)},${Y(route.b.lat)}`} fill="none" stroke="#FF6B57" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/></svg>}
  {route&&<span className="pin" style={{left:X(route.a.lng)+'%',top:Y(route.a.lat)+'%',borderColor:'#18191D'}} title="Vous"/>}
  {items.map(p=><button key={p.id} className={'pin'+(sel===p.id?' on':'')} style={{left:X(p.lng)+'%',top:Y(p.lat)+'%'}} aria-label={p.name} onClick={()=>onSel(p.id)}/>)}
 </div>}

