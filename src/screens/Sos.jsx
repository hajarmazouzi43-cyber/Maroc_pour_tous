import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';

export function Sos(){const x=useContext(C);
 return <div className="view sosv"><div style={{maxWidth:460,margin:'auto'}}><h1 style={{color:'var(--terra)',fontSize:'2.6rem'}}>Mode urgence</h1><p className="mut" style={{marginTop:10}}>Partagez votre position avec vos contacts d’urgence.</p>
  <button className="sosb" onClick={()=>x.propose({name:'sos',c:x.contacts[0]})}>SOS</button>
  {x.profile?.action_overrides?.sos&&<p className="mut" style={{marginBottom:14}}>Version écrite : message texte avec position (sans appel).</p>}
  {x.contacts.map((k,i)=><div key={i} className="card tg"><b>{k.name}</b><span style={{color:'var(--terra)',fontWeight:700}}>{k.phone?'+'+k.phone.replace(/\D/g,''):'+212 6XX XXX XXX'}</span></div>)}
  <div className="row" style={{justifyContent:'center',marginTop:16}}><button className="btn" onClick={()=>x.propose({name:'tel',num:'19'})}>Police 19</button><button className="btn" onClick={()=>x.propose({name:'tel',num:'15'})}>Protection civile 15</button></div>
  <p className="mut" style={{marginTop:20}}>Ce service ne remplace pas les secours. Double confirmation, annulation possible 5 secondes.</p></div></div>}

