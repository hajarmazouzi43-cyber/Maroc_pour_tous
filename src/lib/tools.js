import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import '../agent/Agent.jsx';
import {tr} from './i18n.js';

export const C=React.createContext();
export const ls={g:(k,d)=>{try{const v=localStorage.getItem('mpt_'+k);return v?JSON.parse(v):d}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem('mpt_'+k,JSON.stringify(v))}catch(e){}}};
export const usePS=(k,d)=>{const[v,s]=useState(()=>ls.g(k,d));useEffect(()=>{ls.s(k,v)},[v]);return[v,s]};
export const API_BASE=''; // URL FastAPI de P3 (ex. https://xxx/v1). Vide = mock local
export async function api(m,path,body){if(!API_BASE)return null;try{const r=await fetch(API_BASE+path,{method:m,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});return r.ok?await r.json():null}catch(e){return null}}
export const sha=async s=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return btoa(s)}};
export const LANGS={fr:'fr-FR',ar:'ar-SA',en:'en-US'};
export const TTS={on:false,rate:1,lang:'fr-FR',vib:true};
export const speak=(t,f)=>{if(!(TTS.on||f)||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tr(t));u.lang=TTS.lang;u.rate=TTS.rate;speechSynthesis.speak(u)}catch(e){}};
export const buzz=()=>{try{TTS.vib&&navigator.vibrate&&navigator.vibrate(120)}catch(e){}};
export const _say=window.agent.say;window.agent.say=t=>{const u=tr(t);_say(u);speak(u);buzz()};
export function listen(lang,onRes,onEnd){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;const r=new SR();r.lang=lang;r.interimResults=true;r.onresult=e=>onRes([...e.results].map(x=>x[0].transcript).join(' '));r.onend=onEnd;r.onerror=onEnd;try{r.start()}catch(e){return null}return r}
export const getPos=()=>new Promise(r=>{if(!navigator.geolocation)return r(null);navigator.geolocation.getCurrentPosition(p=>r({lat:p.coords.latitude,lng:p.coords.longitude}),()=>r(null),{timeout:6000})});
export const ext=u=>window.open(u,'_blank','noopener');
export const dist=(a,b)=>{const R=6371e3,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r,h=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};

