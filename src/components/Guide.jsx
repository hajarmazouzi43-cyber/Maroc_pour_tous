import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';

export const G=[['🧭','Faites le test','Dites-nous vos besoins : texte, voix et contraste s’adaptent.','test'],['🗺️','Explorez','Choisissez une ville, touchez un lieu : rampe, toilettes, ascenseur et fiabilité de l’info.','explorer'],['🤖','Parlez à Rahala','Écrivez ou dictez 🎤. Elle ne devine jamais : si elle ne sait pas, elle le dit.','assistant'],['⭐','Donnez votre avis','Notez l’accessibilité sur 6 critères pour aider les autres voyageurs.','explorer'],['🆘','En cas de besoin','Le bouton SOS prévient votre contact de confiance. Rien n’est envoyé sans votre confirmation.','sos']];
export function Guide(){const x=useContext(C);
 return <div className="ov" role="dialog" aria-modal="true" aria-label="Guide rapide" onClick={()=>x.setGuide(false)}><div className="gt guide" onClick={e=>e.stopPropagation()}>
  <h2>Bienvenue ! Voici comment ça marche</h2><p className="mut" style={{marginTop:6}}>5 étapes, à votre rythme.</p>
  <ol>{G.map(([e,h,p,k])=><li key={h}><span>{e}</span><div><b>{h}</b><div className="mut">{p}</div></div><button className="btn sm" onClick={()=>{x.setGuide(false);x.go(x.user?k:'auth')}}>Y aller</button></li>)}</ol>
  <button className="btn p w" onClick={()=>x.setGuide(false)}>J’ai compris</button></div></div>}
