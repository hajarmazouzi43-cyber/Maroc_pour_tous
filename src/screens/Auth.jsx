import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C,ls,api,sha} from '../lib/tools.js';
import {Agent} from '../agent/Agent.jsx';

export function Auth(){const x=useContext(C);const[m,setM]=useState('in');const[f,setF]=useState({name:'',email:'',pw:'',pw2:'',ok:false});const[er,setEr]=useState({});const[busy,setBusy]=useState(false);
 const set=k=>e=>setF({...f,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
 const str=['Faible','Faible','Moyen','Bon','Fort'][[f.pw.length>=8,/[A-Z]/.test(f.pw),/\d/.test(f.pw),/\W/.test(f.pw)].filter(Boolean).length];
 const submit=async e=>{e.preventDefault();const E={};
  if(!/^\S+@\S+\.\S+$/.test(f.email))E.email='Adresse e-mail invalide';
  if(f.pw.length<8)E.pw='8 caractères minimum';
  if(m==='up'){if(!f.name.trim())E.name='Nom requis';if(f.pw!==f.pw2)E.pw2='Les mots de passe diffèrent';if(!f.ok)E.ok='Consentement requis (loi 09-08)'}
  setEr(E);if(Object.keys(E).length)return;setBusy(true);
  await api('POST','/auth/'+(m==='up'?'register':'login'),{email:f.email,password:f.pw,name:f.name});
  const us=ls.g('users',[]),h=await sha(f.pw);
  if(m==='up'){if(us.find(u=>u.email===f.email)){setEr({email:'Un compte existe déjà'});setBusy(false);return}us.push({email:f.email,name:f.name.trim(),h});ls.s('users',us);x.login({email:f.email,name:f.name.trim()})}
  else{const u=us.find(u=>u.email===f.email&&u.h===h);if(!u){setEr({pw:'E-mail ou mot de passe incorrect'});setBusy(false);return}x.login({email:u.email,name:u.name})}
  setBusy(false)};
 const Fld=({k,l,t='text',ac})=><div><label htmlFor={'f'+k}>{l}</label><input id={'f'+k} type={t} autoComplete={ac} value={f[k]} onChange={set(k)} aria-invalid={!!er[k]} aria-describedby={er[k]?'e'+k:undefined}/>{er[k]&&<div className="err" id={'e'+k} role="alert">{er[k]}</div>}</div>;
 return <div className="view wrap auth">
  <div><span className="lab">Tourisme accessible · Maroc</span><h1 style={{fontSize:'clamp(36px,5vw,60px)',margin:'18px 0'}}>Bienvenue sur<br/><span className="g">Maroc Pour Tous</span></h1><p className="sub">Créez un compte, ou continuez en invité. Un court test d’accessibilité adapte ensuite l’interface à vous.</p><div style={{width:200,marginTop:20}}><Agent/></div></div>
  <form className="card" onSubmit={submit} noValidate style={{padding:28}}>
   <div className="tabs2" role="tablist">{[['in','Connexion'],['up','Inscription']].map(([k,l])=><button type="button" key={k} role="tab" aria-selected={m===k} onClick={()=>{setM(k);setEr({})}}>{l}</button>)}</div>
   {m==='up'&&<Fld k="name" l="Nom" ac="name"/>}
   <Fld k="email" l="E-mail" t="email" ac="email"/>
   <Fld k="pw" l="Mot de passe" t="password" ac={m==='up'?'new-password':'current-password'}/>
   {m==='up'&&<><div className="mut" style={{marginTop:4}}>Robustesse : {str}</div><Fld k="pw2" l="Confirmer le mot de passe" t="password" ac="new-password"/>
    <label style={{display:'flex',gap:10,alignItems:'flex-start',fontWeight:400}}><input type="checkbox" style={{width:22,minHeight:22,marginTop:2}} checked={f.ok} onChange={set('ok')}/>J’accepte le traitement de mes données (handicap, position) selon la loi 09-08. Suppression possible à tout moment.</label>{er.ok&&<div className="err" role="alert">{er.ok}</div>}</>}
   <button className="btn p w" style={{marginTop:18}} disabled={busy}>{m==='up'?'Créer mon compte':'Se connecter'}</button>
   <button type="button" className="btn w" style={{marginTop:10}} onClick={()=>x.login({email:'',name:'Invité',guest:1})}>Continuer en invité</button>
   <p className="mut" style={{marginTop:14,textAlign:'center'}}>Compte démo : demo@maroc.ma / demo1234</p></form></div>}

