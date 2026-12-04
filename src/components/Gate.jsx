import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C,LANGS,listen} from '../lib/tools.js';

export function Gate({g}){const x=useContext(C);const to=x.profile?.confirmation?.timeout_sec||30;const[st,setSt]=useState('ask');const[n,setN]=useState(to);const done=useRef(false);const[rec,setRec]=useState(null);
 const end=(s,run)=>{if(done.current)return;done.current=true;x.log(g.title,s);if(run)g.run();else x.closeGate();window.agent.setState('idle')};
 useEffect(()=>{window.agent.say(g.announce);if(g.sos)window.agent.setState('sos')},[]);
 useEffect(()=>{const i=setInterval(()=>setN(k=>k-1),1000);return()=>clearInterval(i)},[st]);
 useEffect(()=>{if(n>0)return;st==='ask'?end('délai dépassé'):end('exécuté',true)},[n]);
 const ok=()=>{if(g.sos&&st==='ask'){setSt('win');setN(5)}else end('exécuté',true)};
 const vc=()=>{const r=listen(LANGS[x.lang],t=>{const s=t.toLowerCase();if(/\b(non|annule|stop)\b/.test(s))end('refusé');else if(/\b(oui|confirme|yes|ok)\b/.test(s))ok()},()=>setRec(null));setRec(r)};
 return <div className="ov" role="alertdialog" aria-modal="true" aria-label={g.title}><div className="gt"><h2>{g.title}</h2><p style={{margin:'12px 0'}}>{g.announce}</p>
  <div className="bar"><i style={{width:(n/(st==='win'?5:to))*100+'%',background:'var(--terra)'}}/></div><p className="mut" style={{margin:'8px 0 16px'}}>{st==='win'?'Envoi dans '+n+' s · vous pouvez annuler':'Sans réponse dans '+n+' s, l’action est annulée.'}</p>
  <div className="row">{st==='ask'&&<button className="btn p" autoFocus onClick={ok}>Confirmer</button>}<button className="btn" onClick={()=>end('annulé')}>Annuler</button>{x.profile?.confirmation?.mode==='voice'&&st==='ask'&&<button className="btn" onClick={vc} aria-pressed={!!rec}>🎤 Répondre « oui »</button>}</div></div></div>}

