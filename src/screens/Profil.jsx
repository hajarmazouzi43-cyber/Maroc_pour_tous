import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';
import {PLACES} from '../data/places.js';
import {Tg} from '../components/ui.jsx';

export function Profil(){const x=useContext(C);const a=x.ans||{d:[],pr:{font:1,hc:false,vs:1,vib:true},t:{}};const[c,setC]=useState({name:'',phone:'',ch:'whatsapp',rel:''});const[js,setJs]=useState(false);
 const up=f=>x.setAns({...a,...f(a)});const pr=(k,v)=>{up(o=>({pr:{...o.pr,[k]:v}}))};
 const TG=[['Fauteuil roulant manuel'],['Besoin de rampes'],['Toilettes adaptées'],['Guidage audio'],['Langue des signes'],['Lecteur d’écran']];
 return <div className="view wrap pf">
  <div className="card" style={{textAlign:'center',padding:28}}><div className="avt">{x.user.name[0]}</div><h2 style={{fontSize:'1.5rem'}}>{x.user.name}</h2><p className="mut">{x.city}, Maroc</p><span className="pill dc" style={{margin:'10px 0'}}>{x.profile?.profile_id||'Profil'}</span>
   {[['Lieux',x.rvs.length+PLACES.length],['Avis',x.rvs.filter(r=>!r.d||r.d!=='démo').length],['Contributions',x.ctr.length]].map(([l,v])=><div key={l} className="stat"><span className="mut">{l}</span><b>{v}</b></div>)}
   <button className="btn p w" style={{marginTop:14}} onClick={()=>x.go('test')}>Modifier le profil</button><button className="btn w" style={{marginTop:8}} onClick={x.logout}>Se déconnecter</button></div>
  <div><h2 style={{marginBottom:6}}>Préférences d’accessibilité</h2><p className="mut" style={{marginBottom:16}}>Vos réglages s’appliquent tout de suite à toute l’application.</p>
   {TG.map(([l])=><Tg key={l} label={l} on={!!a.t[l]} set={v=>up(o=>({t:{...o.t,[l]:v}}))}/>)}
   <div className="card" style={{marginBottom:12}}><label htmlFor="z1" style={{marginTop:0}}>Taille du texte : {Math.round(a.pr.font*100)} %</label><input id="z1" type="range" min="1" max="1.6" step=".1" value={a.pr.font} onChange={e=>pr('font',+e.target.value)}/>
    <label htmlFor="z2">Vitesse de la voix : {a.pr.vs}×</label><input id="z2" type="range" min=".7" max="1.4" step=".1" value={a.pr.vs} onChange={e=>pr('vs',+e.target.value)}/></div>
   <Tg label="Contraste élevé" on={a.pr.hc} set={v=>pr('hc',v)}/><Tg label="Vibrations" on={a.pr.vib} set={v=>pr('vib',v)}/>
   <h3 style={{margin:'24px 0 12px'}}>Contacts d’urgence</h3>
   {x.contacts.map((k,i)=><div key={i} className="card tg"><span><b>{k.name}</b> <span className="mut">{k.rel} · {k.ch} · {k.phone||'numéro manquant'}</span></span><button className="btn sm" onClick={()=>x.setContacts(x.contacts.filter((_,j)=>j!==i))}>Retirer</button></div>)}
   <div className="card"><div className="ctn"><div><label htmlFor="n1">Nom</label><input id="n1" value={c.name} onChange={e=>setC({...c,name:e.target.value})}/></div><div><label htmlFor="n2">Téléphone (212…)</label><input id="n2" inputMode="tel" value={c.phone} onChange={e=>setC({...c,phone:e.target.value})}/></div><div><label htmlFor="n3">Canal</label><select id="n3" value={c.ch} onChange={e=>setC({...c,ch:e.target.value})}><option value="whatsapp">WhatsApp</option><option value="sms">SMS</option></select></div><div><label htmlFor="n4">Relation</label><input id="n4" value={c.rel} onChange={e=>setC({...c,rel:e.target.value})}/></div></div>
    <button className="btn p" style={{marginTop:12}} onClick={()=>{if(!c.name)return;x.setContacts([...x.contacts,c]);setC({name:'',phone:'',ch:'whatsapp',rel:''})}}>Ajouter</button></div>
   <h3 style={{margin:'24px 0 12px'}}>Profil JSON (F05)</h3><pre>{JSON.stringify(x.profile,null,1)}</pre>
   <h3 style={{margin:'24px 0 12px'}}>Journal d’audit</h3>{x.audit.length?x.audit.slice(0,8).map((l,i)=><div key={i} className="mut">{l.t} · {l.a} · <b>{l.s}</b></div>):<p className="mut">Aucune action.</p>}
   <h3 style={{margin:'24px 0 12px'}}>Vie privée (loi 09-08)</h3><div className="row"><button className="btn sm" onClick={()=>setJs(!js)}>Exporter mes données</button><button className="btn sm a" onClick={x.wipe}>Supprimer mon compte</button></div>
   {js&&<pre style={{marginTop:10}}>{JSON.stringify({user:x.user,profile:x.profile,contacts:x.contacts,avis:x.rvs.filter(r=>r.d!=='démo')},null,1)}</pre>}</div></div>}

