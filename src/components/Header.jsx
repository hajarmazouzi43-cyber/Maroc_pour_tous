import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';
import {T} from '../data/i18n.js';

export function Header(){const x=useContext(C),t=T[x.lang];
 const nav=[['accueil','Accueil'],['explorer',t.nav[0]],['profil',t.nav[1]],['assistant',t.nav[2]],['contribuer',t.nav[3]]];
 return <header><div className="wrap hd">
  <button className="logo" onClick={()=>x.go('accueil')}><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M2 20V11a9 9 0 0118 0v9z" fill="#3D4FF0"/></svg>Maroc Pour Tous</button>
  {x.user&&<nav aria-label="Principal">{nav.map(([k,l])=><button key={k} className={x.view===k?'on':''} onClick={()=>x.go(k)}>{l}</button>)}</nav>}
  <div className="rt"><div className="lg" role="group" aria-label="Langue">{['fr','ar','en'].map(l=><button key={l} aria-pressed={x.lang===l} onClick={()=>x.setLang(l)}>{l.toUpperCase()}</button>)}</div>
   <button className="btn sm" onClick={()=>x.setGuide(true)}>❓ Aide</button>{x.user?<><button className="btn sm a" onClick={()=>x.go('sos')}>SOS</button><button className="btn sm" onClick={()=>x.go('profil')}>{x.user.name}</button></>:<button className="btn sm a" onClick={()=>x.go('auth')}>{T[x.lang].cta}</button>}</div></div></header>}

