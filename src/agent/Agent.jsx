import React,{useState,useEffect,useMemo} from 'react';
/* ===== Rahala : voyageuse en chaise roulante (SVG dessiné à la main) =====
   États : idle · listening · thinking · speaking · happy · error · sos
   API : window.agent.setState(s) · say(texte) · pulse()   (dégradés dans <defs> d'index.html) */
const bus={s:'idle',l:new Set(),t:0};
const setS=s=>{bus.s=s;bus.l.forEach(f=>f(s))};
const live=t=>{const e=document.getElementById('live');if(e)e.textContent=t};
window.agent={
  setState:setS,
  say(t){clearTimeout(bus.t);setS('speaking');live(t);bus.t=setTimeout(()=>setS('idle'),Math.max(1200,t.length*62))},
  pulse(){clearTimeout(bus.t);setS('happy');bus.t=setTimeout(()=>setS('idle'),900)}
};
const useAgent=()=>{const[s,set]=useState(bus.s);useEffect(()=>{bus.l.add(set);return()=>bus.l.delete(set)},[]);return s};
addEventListener('pointermove',e=>{document.documentElement.style.setProperty('--tilt',((e.clientX/innerWidth-.5)*10).toFixed(2))});

const SKIN='#E8B58C',SH='#FF6B57';
function Arm({n,ids,far}){
  const sh=far?'#D9503C':SH,sk=far?'#D9A67B':SKIN;
  return <g transform={far?'translate(-9 3)':undefined}>
    <g className={'ua u-'+n} id={ids?'arm-'+n:undefined}>
      <line x1="98" y1="78" x2="113" y2="99" stroke={sh} strokeWidth="11" strokeLinecap="round"/>
      <g className={'fa f-'+n}>
        <line x1="113" y1="99" x2="140" y2="106" stroke={sk} strokeWidth="8" strokeLinecap="round"/>
        <g className="hand" id={ids?'hand-'+n:undefined}><circle cx="143" cy="107" r="6" fill={sk}/><circle cx="148" cy="106" r="2.6" fill={sk}/></g>
      </g>
    </g>
  </g>;
}
function Agent({ids,label='Rahala, assistante',rolling}){
  const s=useAgent();
  const bd=useMemo(()=>(2.5+Math.random()*3.5).toFixed(1)+'s',[]);
  const i=n=>ids?n:undefined;
  const spokes=[...Array(12)].map((_,k)=>{const a=k*Math.PI/6;return <line key={k} x1={96+7*Math.cos(a)} y1={160+7*Math.sin(a)} x2={96+34*Math.cos(a)} y2={160+34*Math.sin(a)} stroke="#D5DAF0" strokeWidth="1.2"/>});
  return <div role="img" aria-label={label+' : '+s} className={rolling?'rolling':''}>
  <svg className={'wc s-'+s} viewBox="0 0 240 220" aria-hidden="true">
    <g className="g-shadow" id={i('shadow')}><ellipse cx="120" cy="206" rx="78" ry="7" fill="#12162E" opacity=".22"/></g>
    <g className="g-body" id={i('body')}>
      <g className="g-glow" id={i('glow')}><circle cx="120" cy="110" r="104" fill="url(#gGlow)"/><circle className="sos" cx="120" cy="110" r="100" fill="none" stroke="#FF3B3B" strokeWidth="6"/></g>
      <Arm n="left" ids={ids} far/>
      <path d="M72 134 L63 80" stroke="url(#gFrame)" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <path d="M63 80 L48 77" stroke="#1E2442" strokeWidth="7" strokeLinecap="round" fill="none"/>
      <rect x="62" y="82" width="12" height="48" rx="5" fill="url(#gSeat)"/>
      <rect x="66" y="124" width="90" height="10" rx="5" fill="url(#gSeat)"/>
      <path d="M72 138 L156 138" stroke="url(#gFrame)" strokeWidth="5" strokeLinecap="round"/>
      <path d="M154 136 L176 174" stroke="#4A5BF5" strokeWidth="5" strokeLinecap="round" fill="none"/>
      <rect x="166" y="177" width="32" height="5" rx="2.5" fill="#1E2442"/>
      <path d="M160 138 L167 186" stroke="#4A5BF5" strokeWidth="5" strokeLinecap="round" fill="none"/>
      <g className="caster"><circle cx="167" cy="193" r="11" fill="url(#gTire)"/><circle cx="167" cy="193" r="4" fill="#B8C0E4"/><line x1="167" y1="193" x2="167" y2="184" stroke="#B8C0E4" strokeWidth="1.5"/></g>
      <g className="g-torso" id={i('torso')}>
        <rect x="78" y="68" width="35" height="62" rx="15" fill="url(#gShirt)"/>
        <path d="M92 126 L142 126" stroke="url(#gPants)" strokeWidth="19" strokeLinecap="round"/>
        <path d="M142 126 L175 168" stroke="#26306A" strokeWidth="15" strokeLinecap="round"/>
        <path d="M168 172 q14 -5 28 2 q3 7 -4 8 h-24z" fill="#F4F6FF" stroke="#B8C0E4" strokeWidth="1"/>
      </g>
      <g className="g-head" id={i('head')}>
        <rect x="95" y="58" width="9" height="14" rx="4" fill="#D9A67B"/>
        <circle cx="97" cy="46" r="18" fill="url(#gSkin)"/>
        <path d="M79 46 C77 26 114 22 116 42 C108 34 92 33 79 46Z" fill="#2B2118"/>
        <path d="M79 44 C74 52 78 62 86 62 C82 56 82 50 84 46Z" fill="#2B2118"/>
        <circle cx="88" cy="49" r="3.6" fill="#D9A67B"/>
        <path d="M115 50 q3 3 0 5" fill="none" stroke="#C98F66" strokeWidth="1.5" strokeLinecap="round"/>
        <g className="g-eyes" id={i('eyes')} style={{animationDuration:bd}}><ellipse cx="103" cy="46" rx="2" ry="2.6" fill="#1B1C1F"/><ellipse cx="111" cy="46" rx="2" ry="2.6" fill="#1B1C1F"/></g>
        <g className="g-mouth" id={i('mouth')}><path d="M103 57 q5 5 10 0" fill="none" stroke="#8A3F2E" strokeWidth="2" strokeLinecap="round"/></g>
      </g>
      <Arm n="right" ids={ids}/>
      <g className="wheel">
        <circle cx="96" cy="160" r="42" fill="none" stroke="url(#gTire)" strokeWidth="7"/>
        <circle cx="96" cy="160" r="35" fill="none" stroke="#C6CCE8" strokeWidth="2"/>
        {spokes}<circle cx="96" cy="160" r="7" fill="url(#gFrame)"/><circle cx="96" cy="160" r="2.5" fill="#fff"/>
      </g>
      <g className="fx th"><circle cx="132" cy="22" r="3" fill="#19D3C5"/><circle cx="144" cy="14" r="4" fill="#19D3C5"/><circle cx="158" cy="8" r="5" fill="#19D3C5"/></g>
      <g className="fx sp"><path d="M124 38q7 9 0 18" fill="none" stroke="#19D3C5" strokeWidth="3" strokeLinecap="round"/><path d="M132 32q11 14 0 30" fill="none" stroke="#19D3C5" strokeWidth="3" strokeLinecap="round"/><path d="M140 26q15 19 0 42" fill="none" stroke="#19D3C5" strokeWidth="3" strokeLinecap="round"/></g>
    </g>
  </svg></div>;
}
export {bus,setS,useAgent,Agent};
