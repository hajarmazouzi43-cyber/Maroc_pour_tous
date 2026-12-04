import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C,LANGS,speak,listen} from '../lib/tools.js';
import {buildProfile} from '../lib/profile.js';
import {Tg} from '../components/ui.jsx';
import {Profil} from './Profil.jsx';
import {setS} from '../agent/Agent.jsx';

export const DIS=[['visual','Visuel','Aveugle ou malvoyant : réponses vocales'],['hearing','Auditif','Sourd ou malentendant : texte, boutons, vibrations'],['motor','Moteur','Fauteuil, mobilité réduite : cibles larges'],['cognitive','Cognitif','Langage simple, plus de temps'],['none','Aucun','Interface standard']];
export function Test(){const x=useContext(C);const[s,setS]=useState(0);const[a,setA]=useState(x.ans||{d:[],pr:{font:1,hc:false,vs:1,vib:true},t:{}});const[ct,setCt]=useState({name:'',phone:'',ch:'whatsapp',rel:''});const[rec,setRec]=useState(null);
 const tog=k=>setA(o=>({...o,d:o.d.includes(k)?o.d.filter(y=>y!==k):k==='none'?['none']:[...o.d.filter(y=>y!=='none'),k]}));
 const pr=(k,v)=>setA(o=>({...o,pr:{...o.pr,[k]:v}}));
 const MAP=[[/visuel|aveugle|vision|voir|visual|blind|بصر|كفيف/,'visual'],[/auditif|sourd|entend|hearing|deaf|سمع|أصم/,'hearing'],[/moteur|fauteuil|marche|motor|wheelchair|حرك|كرسي/,'motor'],[/cognitif|comprend|cognitive|ذهن/,'cognitive'],[/aucun|rien|non|none|nothing|لا/,'none']];
 const voice=()=>{if(rec){rec.stop();setRec(null);return}speak('Dites : visuel, auditif, moteur, cognitif ou aucun.',true);setTimeout(()=>{const r=listen(LANGS[x.lang],t=>MAP.forEach(([re,k])=>re.test(t.toLowerCase())&&setA(o=>o.d.includes(k)?o:{...o,d:[...o.d.filter(y=>y!=='none'),k]})),()=>setRec(null));if(!r)x.toast('Reconnaissance vocale non supportée ici');setRec(r)},2800)};
 const fin=()=>{if(ct.name&&ct.phone)x.setContacts([...x.contacts.filter(c=>c.phone),{...ct}]);x.setAns(a);x.go('accueil');x.setGuide(true);window.agent.pulse();setTimeout(()=>window.agent.say('Votre profil est prêt. Bienvenue !'),400)};
 const pf=buildProfile(a);
 return <div className="view wrap" style={{maxWidth:720,padding:'32px 24px'}}>
  <p className="mut" style={{marginBottom:8}}>Étape {s+1} sur 3 · environ 2 minutes</p><div className="prog" role="progressbar" aria-valuenow={s+1} aria-valuemin="1" aria-valuemax="3"><i style={{width:(s+1)/3*100+'%'}}/></div>
  {s===0&&<><h2>Quel est votre profil d’accessibilité ?</h2><p className="mut" style={{margin:'8px 0 20px'}}>Plusieurs choix possibles. Si vous passez, nous activons le mode le plus sûr (texte + boutons).</p>
   {DIS.map(([k,l,d])=><button key={k} className="card opt" aria-pressed={a.d.includes(k)} onClick={()=>tog(k)}><b>{l}</b><span className="mut">{d}</span></button>)}
   <button className="btn" onClick={voice} aria-pressed={!!rec}>{rec?'● Écoute… (cliquer pour arrêter)':'🎤 Répondre à la voix'}</button></>}
  {s===1&&<><h2>Vos préférences</h2>
   <label htmlFor="pl">Langue</label><select id="pl" value={x.lang} onChange={e=>x.setLang(e.target.value)}><option value="fr">Français</option><option value="ar">العربية</option><option value="en">English</option></select>
   <label htmlFor="pz">Taille du texte : {Math.round(a.pr.font*100)} %</label><input id="pz" type="range" min="1" max="1.6" step=".1" value={a.pr.font} onChange={e=>{pr('font',+e.target.value);document.documentElement.style.setProperty('--fs',e.target.value)}}/>
   <label htmlFor="pv">Vitesse de la voix : {a.pr.vs}×</label><input id="pv" type="range" min=".7" max="1.4" step=".1" value={a.pr.vs} onChange={e=>pr('vs',+e.target.value)}/>
   <div style={{marginTop:14}}><Tg on={a.pr.hc} set={v=>{pr('hc',v);document.documentElement.dataset.hc=v?1:0}} label="Contraste élevé"/><Tg on={a.pr.vib} set={v=>pr('vib',v)} label="Vibrations"/></div></>}
  {s===2&&<><h2>Contact de confiance</h2><p className="mut" style={{margin:'8px 0'}}>Facultatif. Utilisé uniquement après votre confirmation.</p>
   <div className="ctn"><div><label htmlFor="cn">Nom</label><input id="cn" value={ct.name} onChange={e=>setCt({...ct,name:e.target.value})}/></div><div><label htmlFor="cp">Téléphone (212…)</label><input id="cp" inputMode="tel" value={ct.phone} onChange={e=>setCt({...ct,phone:e.target.value})}/></div>
   <div><label htmlFor="cc">Canal préféré</label><select id="cc" value={ct.ch} onChange={e=>setCt({...ct,ch:e.target.value})}><option value="whatsapp">WhatsApp</option><option value="sms">SMS</option></select></div><div><label htmlFor="cr">Relation</label><input id="cr" placeholder="fils, ami…" value={ct.rel} onChange={e=>setCt({...ct,rel:e.target.value})}/></div></div>
   <label>Profil JSON généré (contrat B)</label><pre>{JSON.stringify(pf,null,1)}</pre></>}
  <div className="row" style={{marginTop:24,justifyContent:'space-between'}}><button className="btn" disabled={!s} onClick={()=>setS(s-1)}>Retour</button>
   {s<2?<button className="btn p" onClick={()=>setS(s+1)}>Suivant</button>:<button className="btn a" onClick={fin}>Terminer</button>}</div></div>}

