import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {useAgent,Agent} from '../agent/Agent.jsx';

export function Kit(){const s=useAgent();
 return <div className="view wrap" style={{padding:'32px 24px'}}><h1>UI Kit Maroc Pour Tous</h1><p className="mut">Composants et fondation visuelle</p>
  <div className="row" style={{margin:'20px 0'}}>{[['Green','#3D4FF0'],['Terra','#FF6B57'],['Cream','#F0EDE6'],['Ink','#18191D'],['Cyan','#00D4C8']].map(([n,c])=><div key={n} style={{textAlign:'center'}}><div className="sw3" style={{background:c}}/><div className="mut">{n}</div></div>)}</div>
  <h2>Display bold · Inter 700</h2><p>Body regular · Inter 400</p><p className="lab" style={{margin:'10px 0'}}>Label uppercase · 12px · tracking</p>
  <div className="row" style={{margin:'16px 0'}}><button className="btn p">Primary</button><button className="btn">Secondary</button><button className="btn a">Alert</button></div>
  <div className="row"><div className="card" style={{width:200}}>Card default</div><div className="card" style={{width:200,background:'transparent'}}>Card outlined</div></div>
  <h3 style={{margin:'24px 0 8px'}}>Agent Rahala · état : {s}</h3><div style={{width:180}}><Agent label="Rahala"/></div>
  <div className="chips">{['idle','listening','thinking','speaking','happy','error','sos'].map(k=><button key={k} className="chip" aria-pressed={s===k} onClick={()=>window.agent.setState(k)}>{k}</button>)}<button className="chip" onClick={()=>window.agent.say('Bonjour, je suis Rahala.')}>say()</button><button className="chip" onClick={()=>window.agent.pulse()}>pulse()</button></div></div>}

