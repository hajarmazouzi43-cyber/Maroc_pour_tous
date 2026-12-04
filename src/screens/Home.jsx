import {HeroTour} from '../components/HeroTour.jsx';
import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';
import {T} from '../data/i18n.js';
import {Count,IC} from '../components/ui.jsx';
import {PLACES,thumb} from '../data/places.js';
import {Agent} from '../agent/Agent.jsx';

export const STEPS=[['1','🧭','Faites le test','2 minutes pour adapter l’application à vous : taille du texte, voix, contraste.','test'],['2','🗺️','Explorez les lieux','Choisissez une ville, touchez un lieu : rampe, toilettes, ascenseur, avec la fiabilité de l’info.','explorer'],['3','🤖','Parlez à Rahala','Posez une question, dictez-la, ou demandez d’envoyer votre position à un proche.','assistant']];
const GAL=PLACES.filter(p=>p.x.photo);
export function Home(){const x=useContext(C),t=T[x.lang];const d=x.progress.filter(s=>s.done).length;
 const start=()=>x.go(x.user?(x.ans?'explorer':'test'):'auth');
 return <div className="view wrap">
  <section className="hero"><div><span className="lab">✨ {t.lab}</span>
   <h1>{t.a} <span className="grad">{t.b}</span><br/>{t.c}</h1><p className="sub">{t.sub}</p>
   <div className="row" style={{margin:'28px 0 0'}}><button className="btn p big" onClick={start}>{x.user?'Explorer les lieux →':'Commencer gratuitement →'}</button><button className="btn big" onClick={()=>x.setGuide(true)}>▶ Comment ça marche</button></div>
   <div className="proof"><div className="av" aria-hidden="true">{[['A','#FF6B57'],['B','#3D4FF0'],['C','#19D3C5']].map(([l,c])=><b key={l} style={{background:c}}>{l}</b>)}</div><span>+<b><Count to={12000}/></b> {t.pf}</span></div></div>
   <HeroTour/></section>
  <section><h2 className="sec">Sites emblématiques</h2><p className="mut sech">12 monuments du Maroc : touchez une photo pour voir la fiche d’accessibilité.</p>
   <div className="gal-w"><div className="gal">{[...GAL,...GAL].map((p,k)=><button key={k} className="gi" style={thumb(p)} onClick={()=>{x.setCity(p.city);x.user?x.open(p.id):x.go('auth')}} aria-label={p.name}><span>{p.name}<small>{p.city}</small></span></button>)}</div></div></section>
  <section><h2 className="sec">Comment utiliser Maroc Pour Tous</h2><p className="mut sech">Trois étapes, aucune connaissance technique.</p>
   <div className="steps">{STEPS.map(([n,e,h,p,k])=><button key={n} className="card h step" onClick={()=>x.go(x.user?k:'auth')}><span className="n">{n}</span><span className="e">{e}</span><h3>{h}</h3><p className="mut">{p}</p></button>)}</div></section>
  {x.user&&<section className="card ck"><div className="row" style={{justifyContent:'space-between'}}><h3>Votre parcours · {d}/{x.progress.length}</h3><div className="bar" style={{width:160}}><i style={{width:d/x.progress.length*100+'%'}}/></div></div>
   <ul>{x.progress.map((s,i)=><li key={i} className={s.done?'ok':''}><span className="d">{s.done?'✓':i+1}</span><span style={{flex:1}}>{s.l}</span>{!s.done&&<button className="btn sm" onClick={()=>x.go(s.k)}>Y aller</button>}</li>)}</ul></section>}
  <div className="fts">{[['a','Lieux audités'],['b','LSE & arabe'],['c','Audio-guides'],['d','Avis vérifiés']].map(([k,l])=><div key={k} className="card h ft">{IC[k]}{l}</div>)}</div>
  <p className="mut" style={{textAlign:'center',paddingBottom:30}}>Les données affichées sont des données de démonstration. <button className="chip" onClick={()=>x.go('kit')}>Kit UI</button></p></div>}

