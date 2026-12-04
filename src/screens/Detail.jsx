import {LOCALE,LANG} from '../lib/i18n.js';
import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';
import {PLACES,FEATS,score,ROWS,cell,ST,thumb,analyze} from '../data/places.js';
import {Stars} from '../components/ui.jsx';

export function Detail(){const x=useContext(C);const p=PLACES.find(p=>p.id===x.sel)||PLACES[0];
 const rs=x.rvs.filter(r=>r.pid===p.id);const ok=rs.filter(r=>!r.sus);const al=analyze(ok);const sc=score(x.pf,p);
 const[cr,setCr]=useState([3,3,3,3,3,3]);const[tx,setTx]=useState('');const[sh,setSh]=useState(false);
 const avg=ok.length?(ok.reduce((s,r)=>s+r.r,0)/ok.length).toFixed(1):p.rt||'—';
 const CR=['Entrée','Rampe / ascenseur','Toilettes','Circulation','Personnel','Information'];
 const sub=()=>{const t=tx.trim();if(t.length<8)return x.toast('Commentaire trop court');
  const sus=/https?:|www\.|(.)\1{5,}/i.test(t)||x.rvs.some(r=>r.t===t);
  const a=Math.round(cr.slice(0,3).reduce((s,v)=>s+v,0)/3*10)/10,r=Math.round(cr.reduce((s,v)=>s+v,0)/6*10)/10;
  x.setRvs([{pid:p.id,t,a,r,d:new Date().toLocaleDateString(LOCALE[LANG]),sus,pf:sh?FEATS[x.pf].l:undefined},...x.rvs]);setTx('');
  x.toast(sus?'Avis suspect : envoyé en modération':'Merci pour votre avis !');window.agent.pulse()};
 return <div className="view"><div className="ban" style={thumb(p)} role="img" aria-label={'Illustration '+p.name}><button className="btn sm back" onClick={()=>x.go('explorer')}>← Retour</button></div>
  <div className="wrap" style={{paddingTop:20,paddingBottom:60}}>
   <div className="row" style={{justifyContent:'space-between'}}><div><h1 style={{fontSize:'clamp(30px,4vw,46px)'}}>{p.name}</h1><p className="mut">{p.cat} · {p.city}</p>{p.x.desc&&<p style={{marginTop:6}}>{p.x.desc}</p>}</div><div style={{textAlign:'end'}}><span className={'pill '+ST[p.st][1]}>{ST[p.st][0]}</span> <span className="pill dc">démo</span><div style={{fontSize:'2rem',fontWeight:700}}>{avg} ★</div></div></div>
   {al.length>0&&<div className="alert" role="alert">⚠ Note positive, mais {al[0].k} avis signalent {al[0].n}.</div>}
   <div className="d2" style={{marginTop:16}}><div>
    <div className="agrid">{ROWS.map(([l,k])=>{const[t,c,b]=cell(k,p.acc[k]);return <div key={k} className="card"><b>{l}</b><p className="mut" style={{margin:'6px 0 10px'}}>{t}</p><span className={'pill '+c}>{b}</span></div>})}</div>
    <p className="mut" style={{margin:'12px 0'}}>Source : seed du projet, non vérifié sur le terrain. Une valeur inconnue n’est jamais présentée comme accessible.</p>
    <div className="card" style={{marginBottom:14}}><div className="row" style={{justifyContent:'space-between'}}><b>Adéquation · {FEATS[x.pf].l}</b><b>{sc.n?sc.s+'/100':'—'}</b></div><div className="bar" style={{margin:'10px 0'}}><i style={{width:sc.s+'%'}}/></div>{sc.u&&<p className="mut">Score plafonné à 60 : certaines informations sont inconnues.</p>}</div>
    <div className="row"><button className="btn p" onClick={()=>x.go('carte')}>Itinéraire</button><button className="btn" onClick={()=>{x.setMsgs(m=>m);x.go('assistant');x.pre('Est-ce que '+p.name+' est accessible ?')}}>🤖 Demander à Rahala</button><button className="btn" onClick={()=>{x.setCtrPre({place:p.name});x.go('contribuer')}}>Corriger une info</button></div></div>
   <div className="card"><div className="row" style={{justifyContent:'space-between'}}><h3>Avis récents</h3><span className="pill dc">{avg} ★</span></div>
    {rs.slice(0,3).map((r,i)=><div key={i} style={{margin:'12px 0',fontSize:'.9rem'}}>« {r.t} »<div className="mut">{r.d}{r.pf?' · profil '+r.pf:''}{r.sus?' · en modération':''}</div></div>)}{!rs.length&&<p className="mut" style={{margin:'12px 0'}}>Pas encore d’avis.</p>}
    <hr style={{border:0,borderTop:'1px solid var(--line)'}}/><b>Laisser un avis</b>
    {CR.map((l,i)=><div key={l} className="row" style={{justifyContent:'space-between'}}><span className="mut">{l}</span><Stars v={cr[i]} set={v=>setCr(c=>c.map((y,j)=>j===i?v:y))}/></div>)}
    <label htmlFor="rt">Commentaire</label><textarea id="rt" value={tx} onChange={e=>setTx(e.target.value)}/>
    <label style={{display:'flex',gap:8,fontWeight:400}}><input type="checkbox" style={{width:20,minHeight:20}} checked={sh} onChange={e=>setSh(e.target.checked)}/>Afficher mon profil (facultatif)</label>
    <button className="btn p w" style={{marginTop:12}} onClick={sub}>Laisser un avis</button></div></div></div></div>}

