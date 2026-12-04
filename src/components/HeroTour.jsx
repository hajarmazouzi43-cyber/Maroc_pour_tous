import React,{useState,useEffect,useContext} from 'react';
import {C} from '../lib/tools.js';
import {Agent} from '../agent/Agent.jsx';
/* ===== Visite guidée « Le chemin qui s'ouvre » =====
   Idée : Rahala ne passe plus devant une file de boutons, elle MONTE un sentier
   qui s'élève vers le soleil. Chaque étape est un jalon déjà franchi (coché) ou
   à venir, et le tracé parcouru se remplit au fur et à mesure.
   → message : « vous avancez, et le chemin vous suit » (autonomie, progression).

   IMPORTANT : le sentier ET les jalons sont dessinés dans le MÊME repère SVG
   (viewBox 0 0 1000 360). Les jalons sont donc posés par leurs coordonnées
   réelles sur la courbe : impossible qu'ils flottent à côté du chemin. */
const STOPS=[
 ['🧭','Test d’accessibilité','2 minutes pour adapter le texte, la voix et le contraste à vos besoins.','test'],
 ['🗺️','Lieux et monuments','Rampe, toilettes, ascenseur : chaque information avec son niveau de fiabilité.','explorer'],
 ['💬','Rahala, votre guide','Écrivez ou dictez : elle répond sans jamais inventer.','assistant'],
 ['📍','Itinéraire à pied','Distance, durée et avertissement clair si l’itinéraire n’est pas vérifié.','carte'],
 ['🆘','SOS en un geste','Votre position est envoyée à un proche, après votre confirmation.','sos']];

/* Les jalons posés SUR la courbe du sentier (coordonnées SVG 0 0 1000 360).
   Le sentier part en bas à gauche et monte vers le soleil en haut à droite. */
const STOPS_XY=[[150,306],[340,272],[530,228],[716,176],[880,132]];
/* Position de Rahala : légèrement EN AMONT du jalon actif (elle vient de le franchir),
   ce qui laisse le jalon visible et la chaire sur le chemin. */
const CHAIR_XY=[[96,330],[286,296],[476,252],[662,200],[826,156]];

/* Convertit une coordonnée SVG en % pour positionner un élément HTML dans le stage */
const px=v=>v/1000*100, py=v=>v/360*100;

export function HeroTour(){
 const x=useContext(C);const[i,setI]=useState(0);const[mv,setMv]=useState(false);const[dir,setDir]=useState(1);
 const go=n=>{setDir(n>=i?1:-1);setMv(true);setI(n);setTimeout(()=>setMv(false),1200)};
 useEffect(()=>{const id=setInterval(()=>go((i+1)%STOPS.length),5200);return()=>clearInterval(id)},[i]);
 const S=STOPS[i];
 /* Le soleil se lève à mesure qu'on progresse : la destination n'est jamais loin. */
 const dawn=13+(i/(STOPS.length-1))*3;

 return <div className="tour" aria-label="Visite des fonctionnalités">
  <div className="stage">
   {/* --- Décor : ciel, soleil, collines --- */}
   <div className="sky" aria-hidden="true">
    <div className="sun" style={{top:dawn+'%'}}/>
    <div className="ray r1" style={{top:dawn+'%'}}/><div className="ray r2" style={{top:dawn+'%'}}/><div className="ray r3" style={{top:dawn+'%'}}/>
    <div className="hill h1"/><div className="hill h2"/>
   </div>

   {/* --- Le sentier : une seule courbe, en SVG, qui porte tout le reste --- */}
   <svg className="trail" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
    <defs>
     <linearGradient id="trailG" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stopColor="#C7CFF2"/><stop offset="100%" stopColor="#93A0EC"/>
     </linearGradient>
     <linearGradient id="trailDone" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stopColor="#19D3C5"/><stop offset="55%" stopColor="#4A7BF5"/><stop offset="100%" stopColor="#3D4FF0"/>
     </linearGradient>
    </defs>
    {/* le chemin complet = l'objectif, en pointillés qui défilent */}
    <path className="t-full" d="M30 344 C 110 336 160 322 220 312 S 300 288 340 272 S 470 238 530 228 S 660 190 716 176 S 820 150 880 132 S 950 118 985 112"
          fill="none" stroke="url(#trailG)" strokeWidth="9" strokeLinecap="round" strokeDasharray="2 20"/>
    {/* la portion déjà parcourue = le progrès, en trait plein */}
    <path className="t-done" d="M30 344 C 110 336 160 322 220 312 S 300 288 340 272 S 470 238 530 228 S 660 190 716 176 S 820 150 880 132 S 950 118 985 112"
          fill="none" stroke="url(#trailDone)" strokeWidth="9" strokeLinecap="round"
          style={{'--p':i/(STOPS.length-1)}}/>
   </svg>

   {/* --- Les jalons : posés SUR la courbe (mêmes coordonnées que le chemin) --- */}
   {STOPS.map((s,k)=>(
    <button key={k}
     className={'stop'+(k===i?' on':'')+(k<i?' done':'')}
     style={{left:px(STOPS_XY[k][0])+'%',top:py(STOPS_XY[k][1])+'%'}}
     aria-label={s[1]}
     aria-current={k===i?'step':undefined}
     onClick={()=>go(k)}>
     <span className="ring2" aria-hidden="true"/>
     <span className="em" aria-hidden="true">{s[0]}</span>
     {k<i&&<span className="tick" aria-hidden="true">✓</span>}
    </button>
   ))}

   {/* --- Rahala sur le sentier --- */}
   <div className="chair" style={{left:px(CHAIR_XY[i][0])+'%',top:py(CHAIR_XY[i][1])+'%'}}>
    <div style={{transform:`scaleX(${dir})`}}>
     <Agent ids rolling={mv} label="Rahala"/>
    </div>
   </div>

   {/* --- Étiquette d'encouragement --- */}
   <div className="cheer" aria-hidden="true">{['C’est parti !','Bien joué !','Vous y êtes presque','Dernière étape','Arrivée !'][i]}</div>
  </div>

  <div className="tcard" key={i}>
   <span className="te" aria-hidden="true">{S[0]}</span>
   <div><h3>{S[1]}</h3><p className="mut">{S[2]}</p></div>
   <button className="btn p sm" onClick={()=>x.go(x.user?S[3]:'auth')}>Essayer →</button>
  </div>
  <div className="dots" role="tablist" aria-label="Étapes">
   {STOPS.map((_,k)=><i key={k} className={k===i?'on':''} aria-hidden="true"/>)}
  </div>
 </div>;
}
