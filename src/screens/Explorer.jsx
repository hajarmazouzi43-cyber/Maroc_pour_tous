import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C} from '../lib/tools.js';
import {CITIES,PLACES,EXPS,DISH,FEATS,score,ST,thumb} from '../data/places.js';
import {MapV} from '../components/ui.jsx';

export function Explorer(){const x=useContext(C);const[q,setQ]=useState('');const[tab,setTab]=useState('lieux');
 const F={lieux:p=>!['Restaurant','Hôtel'].includes(p.cat),restos:p=>p.cat==='Restaurant',hotels:p=>['Hôtel','Transport'].includes(p.cat)};
 const items=PLACES.filter(p=>p.city===x.city&&(F[tab]||(()=>true))(p)&&(p.name+p.cat).toLowerCase().includes(q.toLowerCase())).map(p=>({...p,sc:score(x.pf,p)})).sort((a,b)=>b.sc.s-a.sc.s);
 const all=PLACES.filter(p=>p.city===x.city);
 return <div className="view exp">
  <aside className="side col"><h2>Explorer</h2><p className="mut">Touchez un lieu pour voir son accessibilité. Le score indique l’adéquation avec votre profil.</p>
   <label htmlFor="sq" className="sr">Recherche</label><input id="sq" style={{marginTop:14}} placeholder="Marrakech, médina…" value={q} onChange={e=>setQ(e.target.value)}/>
   <label>Ville</label><div className="chips">{CITIES.map(c=><button key={c} className="chip" aria-pressed={x.city===c} onClick={()=>x.setCity(c)}>{c}</button>)}</div>
   <label>Mon profil</label><div className="chips">{Object.entries(FEATS).map(([k,v])=><button key={k} className="chip" aria-pressed={x.pf===k} onClick={()=>x.setPf(k)}>{v.l}</button>)}</div>
   <label>Catégorie</label><div className="chips">{[['lieux','Lieux'],['restos','Restaurants'],['hotels','Hôtels & transports'],['exp','Expériences']].map(([k,l])=><button key={k} className="chip" aria-pressed={tab===k} onClick={()=>setTab(k)}>{l}</button>)}</div></aside>
  <div className="col" aria-live="polite">
   {tab==='exp'?<>{EXPS.filter(e=>e[1]===x.city).map(e=><div key={e[0]} className="card" style={{marginBottom:12}}><b>{e[0]}</b><p className="mut">{e[2]} <span className="pill dc">démo</span></p></div>)}
    <h3 style={{margin:'16px 0 8px'}}>Plats</h3>{DISH.map(d=><div key={d[0]} className="card" style={{marginBottom:8,padding:12}}><b>{d[0]}</b> <span className="mut">· {d[1]} · allergènes déclarés : {d[2]}</span></div>)}</>
   :items.map(p=><button key={p.id} className="card h pc" onClick={()=>x.open(p.id)}><div className="th" style={thumb(p)}/><div><b>{p.name}</b><div className="mut">{p.cat} · {ST[p.st][0]}</div><div style={{marginTop:6}}><span className="pill dc">{p.rt?p.rt+' ★':'Pas d’avis'}</span> <span className={'pill '+(p.sc.u?'pa':'ok')}>{p.sc.n?'Adéquation '+p.sc.s:'Infos à confirmer'}</span></div></div></button>)}
   {!items.length&&tab!=='exp'&&<p className="mut">Aucun résultat.</p>}</div>
  <MapV items={all} sel={x.sel} onSel={x.open}/></div>}

