import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C,getPos,dist} from '../lib/tools.js';
import {PLACES,ST,thumb,CEN} from '../data/places.js';
import {MapV} from '../components/ui.jsx';

export function Carte(){const x=useContext(C);const p=PLACES.find(p=>p.id===x.sel)||PLACES.find(p=>p.city===x.city);const[o,setO]=useState(null);
 useEffect(()=>{getPos().then(r=>setO(r&&dist(r,p)<30000?r:null))},[p.id]);
 const a=o||CEN(p.city),m=Math.round(dist(a,p)*1.25),min=Math.max(1,Math.round(m/75));
 const steps=`Départ ${o?'de votre position':'du centre-ville (position simulée)'}. Marchez environ ${m} mètres vers ${p.name}. Durée estimée ${min} minutes. Itinéraire non vérifié : pentes et trottoirs inconnus.`;
 return <div className="view" style={{position:'relative',height:'calc(100vh - 72px)',minHeight:520,padding:16}}>
  <div style={{height:'100%'}}><MapV items={PLACES.filter(q=>q.city===p.city)} sel={p.id} onSel={x.open} route={{a,b:p}}/></div>
  <div className="card" style={{position:'absolute',left:36,top:36,maxWidth:340}}><h3>Itinéraire accessible</h3><p className="mut">De votre position à {p.name}</p><b>{m} m · {min} min</b><p className="mut" style={{marginTop:6}}>⚠ Itinéraire non vérifié (données manquantes).</p><button className="btn sm" style={{marginTop:8}} onClick={()=>window.agent.say(steps)}>🔊 Lire l’itinéraire</button></div>
  <div className="card row" style={{position:'absolute',left:36,bottom:36,maxWidth:340,flexWrap:'nowrap'}}><div className="th" style={thumb(p)}/><div><b>{p.name}</b><div className="mut">{p.cat} · {ST[p.st][0]}</div><button className="btn p sm" style={{marginTop:8}} onClick={()=>x.propose({name:'open_maps',dest:p})}>Y aller</button></div></div></div>}

