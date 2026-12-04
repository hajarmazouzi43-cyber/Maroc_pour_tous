import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C,LANGS,speak,listen} from '../lib/tools.js';
import {coord} from '../lib/coordinator.js';
import {Agent} from '../agent/Agent.jsx';

export function Assist(){const x=useContext(C);const[v,setV]=useState(x.pending||'');const[rec,setRec]=useState(null);const[face,setFace]=useState(false);const[ft,setFt]=useState('');const[fr,setFr]=useState('');const[mode,setMode]=useState('monument');const end=useRef();
 useEffect(()=>{end.current.scrollTop=1e9},[x.msgs]);useEffect(()=>{x.pre('')},[]);
 const send=txt=>{txt=(typeof txt==='string'?txt:v).trim();if(!txt)return;setV('');x.setMsgs(m=>[...m,{r:'u',t:txt}]);window.agent.setState('thinking');
  setTimeout(()=>{const a=coord(txt,x);x.setMsgs(m=>[...m,{r:'b',...a}]);window.agent.say(a.text);if(a.action)setTimeout(()=>x.propose(a.action),700)},900)};
 
  const mic=()=>{if(rec){rec.stop();setRec(null);return}const r=listen(LANGS[x.lang],t=>setV(t),()=>setRec(null));if(!r)return x.toast('Dictée non supportée par ce navigateur');setRec(r);window.agent.setState('listening')};
 const photo=e=>{if(!e.target.files[0])return;e.target.value='';window.agent.setState('thinking');
  const R={monument:['Je crois reconnaître la Mosquée Koutoubia (confiance 62 %). Autre candidat : Palais Bahia. Je ne suis pas sûre. La photo n’est pas conservée.',['vision monument']],environnement:['Description : espace ouvert devant vous, quelques personnes. Attention : je ne peux pas dire que le passage est sûr.',['describe_environment']],panneau:['Texte lu : « مدخل ». Traduction : Entrée (fr) · Entrance (en).',['ocr + traduction']]}[mode];
  setTimeout(()=>{x.setMsgs(m=>[...m,{r:'u',t:'📷 Photo ('+mode+')'},{r:'b',text:R[0]+' (analyse simulée en démo)',tools:R[1]}]);window.agent.say(R[0])},1000)};
 const faceMic=()=>{if(rec){rec.stop();setRec(null);return}const r=listen(LANGS[x.lang],setFt,()=>setRec(null));if(!r)return x.toast('Micro non supporté');setRec(r)};
 const QP=['Où sont les toilettes ?','Je suis sourd, pouvez-vous écrire ?','Pouvez-vous répéter plus lentement ?','J’ai besoin d’une rampe ou d’un ascenseur'];
 const SG=['Lieux PMR à '+x.city,'Programme de la journée','Restaurant populaire pas cher','Audio-guides','Signalétique LSF','Transports adaptés','Envoie ma position à mon fils','Appelle '+(x.contacts[0]?.name||'Samir'),'Écris à un hôtel accessible','Ouvre Maps vers Koutoubia','Ouvre inDrive'];
 return <div className="view as">
  <div className="col"><h3 style={{marginBottom:6}}>Suggestions</h3><p className="mut" style={{marginBottom:12}}>Touchez une idée, ou écrivez / dictez 🎤 votre question.</p>{SG.map(s=><button key={s} className="card h opt" style={{padding:'12px 16px',marginBottom:8}} onClick={()=>send(s)}>{s}</button>)}
   <button className="btn w" style={{marginTop:8}} aria-pressed={face} onClick={()=>setFace(!face)}>💬 Mode face à face</button></div>
  <div className="chat"><div className="ch"><div className="a"><Agent label="Rahala"/></div><div><b>Rahala</b><div style={{fontSize:'.8rem',opacity:.85}}>En ligne · Prête à vous aider</div></div></div>
   <div className="msgs" ref={end} aria-live="polite">{x.msgs.map((m,i)=><div key={i} className={'m '+m.r} style={{whiteSpace:'pre-line'}}>{m.text||m.t}{(m.tools||m.src)&&<div className="tl">{m.tools?.map(t=><span key={t}>🔧 {t}</span>)}{m.src?.map(s=><span key={s} className="s">📎 {s}</span>)}</div>}</div>)}</div>
   {face&&<div className="cf" style={{flexDirection:'column',alignItems:'stretch'}}><span className="mut">{rec?'● Enregistrement en cours · aucun audio sauvegardé':'Interlocuteur (avec son accord)'}</span><div className="row"><button className="btn sm" onClick={faceMic}>{rec?'Stop':'🎤 Écouter'}</button><span style={{flex:1}}>{ft||'…'}</span></div><div className="row"><input style={{flex:1}} aria-label="Votre réponse" value={fr} onChange={e=>setFr(e.target.value)} placeholder="Votre réponse écrite"/><button className="btn sm p" onClick={()=>speak(fr,true)}>🔊 Lire</button></div></div>}
   <div className="cf" style={{overflowX:'auto'}}>{QP.map(q=><button key={q} className="chip" style={{whiteSpace:'nowrap'}} onClick={()=>{speak(q,true);x.setMsgs(m=>[...m,{r:'u',t:q}])}}>{q}</button>)}</div>
   <form className="cf" onSubmit={e=>{e.preventDefault();send()}}>
    <select aria-label="Type de photo" style={{width:'auto'}} value={mode} onChange={e=>setMode(e.target.value)}><option value="monument">Monument</option><option value="environnement">Environnement</option><option value="panneau">Panneau</option></select>
    <label className="ib" style={{display:'grid',placeItems:'center',margin:0,cursor:'pointer'}} aria-label="Photo">📷<input type="file" accept="image/*" capture="environment" className="sr" onChange={photo}/></label>
    {(x.profile?.voice_input_enabled||true)&&<button type="button" className="ib" aria-pressed={!!rec&&!face} aria-label="Dictée" onClick={mic}>🎤</button>}
    <input aria-label="Votre question" placeholder="Écrivez votre question…" value={v} onChange={e=>setV(e.target.value)}/><button className="btn a sm" aria-label="Envoyer">➤</button></form></div></div>}

