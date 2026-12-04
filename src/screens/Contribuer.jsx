import {LOCALE,LANG} from '../lib/i18n.js';
import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';
import {PLACES} from '../data/places.js';

export function Contrib(){const x=useContext(C);const[f,setF]=useState({place:x.ctrPre?.place||'',type:'Rampe d’accès',obs:'',photo:''});
 const sub=e=>{e.preventDefault();if(!f.place||f.obs.trim().length<5)return x.toast('Complétez le lieu et l’observation');x.setCtr([{...f,id:Date.now(),st:'attente',date:new Date().toLocaleDateString(LOCALE[LANG])},...x.ctr]);setF({...f,obs:'',photo:''});x.toast('Contribution envoyée : en attente de vérification');window.agent.pulse()};
 const mod=(id,st)=>{x.setCtr(x.ctr.map(c=>c.id===id?{...c,st}:c));x.log('Modération '+id,st)};
 return <div className="view wrap" style={{maxWidth:640,padding:'32px 24px'}}>
  <form className="card" style={{padding:28}} onSubmit={sub}><h2 style={{textAlign:'center'}}>Contribuer à l’accessibilité</h2><p className="mut" style={{textAlign:'center'}}>Une rampe cassée ? Une info fausse ? Dites-le en 30 secondes : votre contribution sera vérifiée.</p>
   <label htmlFor="c1">Nom du lieu</label><input id="c1" list="pl" value={f.place} onChange={e=>setF({...f,place:e.target.value})}/><datalist id="pl">{PLACES.map(p=><option key={p.id} value={p.name}/>)}</datalist>
   <label htmlFor="c2">Type d’information</label><select id="c2" value={f.type} onChange={e=>setF({...f,type:e.target.value})}>{['Rampe d’accès','Toilettes','Ascenseur','Stationnement PMR','Obstacle signalé','Autre'].map(t=><option key={t}>{t}</option>)}</select>
   <label htmlFor="c3">Votre observation</label><textarea id="c3" placeholder="La rampe nord est en réparation…" value={f.obs} onChange={e=>setF({...f,obs:e.target.value})}/>
   <label htmlFor="c4">Photo (optionnel)</label><input id="c4" type="file" accept="image/*" onChange={e=>setF({...f,photo:e.target.files[0]?.name||''})}/><p className="mut">La photo n’est pas stockée par défaut en démo.</p>
   <button className="btn p w" style={{marginTop:16}}>Envoyer la contribution</button></form>
  <h3 style={{margin:'28px 0 12px'}}>Vérification (back-office démo)</h3>
  {x.ctr.map(c=><div key={c.id} className="card" style={{marginBottom:10}}><b>{c.place}</b> · {c.type} <span className={'pill '+(c.st==='verifié'?'ok':c.st==='rejeté'?'no':'pa')}>{c.st}</span><p className="mut">{c.obs} ({c.date})</p>{c.st==='attente'&&<div className="row" style={{marginTop:8}}><button className="btn sm p" onClick={()=>mod(c.id,'verifié')}>Valider</button><button className="btn sm" onClick={()=>mod(c.id,'rejeté')}>Rejeter</button></div>}</div>)}{!x.ctr.length&&<p className="mut">Aucune contribution.</p>}</div>}

