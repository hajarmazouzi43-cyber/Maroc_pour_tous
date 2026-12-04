import {trTo} from './i18n.js';
import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {PLACES,score,ROWS,cell,ST,analyze} from '../data/places.js';
import {Profil} from '../screens/Profil.jsx';


export function coord(text,x){
 const q=text.toLowerCase(),city=x.city,pf=x.pf;
 const pl=PLACES.filter(p=>p.city===city&&!['Restaurant','Hôtel'].includes(p.cat));
 const top=n=>pl.map(p=>({p,s:score(pf,p)})).sort((a,b)=>b.s.s-a.s.s).slice(0,n);
 const fmt=({p,s})=>`${p.name} — ${s.n?`adéquation ${s.s}/100${s.u?' (plafonnée : infos inconnues)':''}`:'infos à confirmer'}`;
 const GEN=new Set(['access','hotel','hôtel','mosquée','mosque','palais','palace','jardin','garden','cinéma','cinema','centre','center','parc','park','gare','station','table','marché','market','bibliothèque','library','municipale','municipal','central','riad','casa','demo','démo','partenaire','fictif','fictional','partner','voyageurs','tajine','port','twin','tour','place','café','cafe']);
 const rxw=w=>new RegExp('(^|[^\\p{L}\\d])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\p{L}\\d])','u');
 const named=PLACES.map(p=>({p,n:[...new Set([p.name,trTo(p.name,'en'),trTo(p.name,'ar')].join(' ').toLowerCase().replace(/\([^)]*\)/g,'').split(/\s+/))].filter(w=>w.length>=2&&!GEN.has(w)&&rxw(w).test(q)).length})).filter(o=>o.n).sort((a,b)=>b.n-a.n)[0]?.p;
 const dest=named||PLACES.find(p=>p.id===x.sel)||top(1)[0].p;
 const c=x.contacts.find(c=>q.includes(c.name.toLowerCase()))||x.contacts.find(c=>c.rel&&[c.rel,trTo(c.rel,'en'),trTo(c.rel,'ar')].some(r=>r&&q.includes(r.toLowerCase())))||x.contacts[0];
 const src=ps=>ps.map(p=>'Fiche '+p.name+' (démo, '+ST[p.st][0].toLowerCase()+')');
 const R=(t,o={})=>({text:t,...o});
 if(/sos|urgence|emergency|طوارئ|نجدة/.test(q))return R('Je prépare une alerte SOS avec votre position. Elle ne remplace pas les secours (19 police, 15 protection civile).',{tools:['sos'],action:{name:'sos',c}});
 if(/position|localisation|localise|location|where am i|موقع/.test(q))return R(c?`Je prépare l’envoi de votre position à ${c.name}. Vous validez avant l’envoi.`:'Ajoutez d’abord un contact de confiance dans Profil.',{tools:['share_location'],action:c&&{name:'share_location',c}});
 if(/appel|téléphone|call|phone|اتصل|مكالمة/.test(q))return R(c?`Je prépare l’appel à ${c.name}.`:'Ajoutez d’abord un contact de confiance dans Profil.',{tools:['call_contact'],action:c&&{name:'call_contact',c}});
 if(/indrive|taxi|course|uber|ride|تاكسي|سيارة أجرة/.test(q))return R('J’ouvre l’application de transport après votre validation. Je ne confirme jamais une course à votre place.',{tools:['open_ride_app'],action:{name:'open_ride_app'}});
 if(/message|whatsapp|écris|ecris|réserv|write|text|book|رسالة|اكتب|احجز/.test(q)){const h=PLACES.find(p=>p.cat==='Hôtel'&&p.city===city);const t=/hôtel|hotel|réserv/.test(q)?`Bonjour, avez-vous une chambre accessible en fauteuil roulant disponible ? (${h.name})`:'Bonjour, pouvez-vous m’écrire votre réponse ? Merci.';return R('Brouillon prêt : « '+t+' » — rien n’est envoyé sans votre validation.',{tools:['draft_message'],action:c&&{name:'draft_message',c,text:t}})}
 if(/maps|itinéraire|itineraire|emmène|aller à|route|directions|navigate|take me|الخرائط|خريطة|مسار|اتجاه/.test(q))return R(`Itinéraire vers ${dest.name} : je prépare l’ouverture de Maps.`,{tools:['get_route','open_maps'],src:src([dest]),action:{name:'open_maps',dest}});
 if(/restaurant|manger|plat|resto|déjeuner|eat|food|lunch|dinner|مطعم|أكل|طعام/.test(q)){let rs=PLACES.filter(p=>p.cat==='Restaurant'&&p.city===city);if(/pas cher|économ|cheap|affordable|رخيص/.test(q))rs=rs.filter(p=>p.x.price==='€');if(/halal/.test(q))rs=rs.filter(p=>p.x.halal);if(!rs.length)return R('Je n’ai pas d’information vérifiée sur ce point.');
  return R(rs.map(p=>{const al=analyze(x.rvs.filter(r=>r.pid===p.id&&!r.sus));return `${p.name} (${p.x.cuisine}, ${p.x.price}) — entrée : ${cell('e',p.acc.e)[0].toLowerCase()}${al.length?' ⚠ '+al[0].k+' avis signalent '+al[0].n:''}`}).join('\n'),{tools:['search_restaurants','get_reviews_summary'],src:src(rs)})}
 if(/programme|journée|aujourd|demi|program|plan|today|schedule|برنامج|اليوم/.test(q)){const t=top(3);return R(['Matin','Midi','Après-midi'].map((m,i)=>m+' : '+(t[i]?fmt(t[i]):'—')).join('\n')+'\nPause régulière conseillée.',{tools:['search_places','get_accessibility'],src:src(t.map(o=>o.p))})}
 if(/audio|braille|صوتي|برايل/.test(q)){const a=pl.filter(p=>p.acc.a===1);return a.length?R('Lieux avec audio ou braille : '+a.map(p=>p.name).join(', ')+'.',{tools:['get_accessibility'],src:src(a)}):R('Je n’ai pas d’information vérifiée sur ce point.')}
 if(/lsf|signes|sign language|إشارة/.test(q))return R('Je n’ai pas d’information vérifiée sur la langue des signes dans ces lieux.');
 if(/transport|gare|tram|hôtel|hotel|station|نقل|محطة|فندق/.test(q)){const a=PLACES.filter(p=>p.city===city&&['Transport','Hôtel'].includes(p.cat));return R(a.map(p=>p.name+' — '+p.note).join('\n'),{tools:['search_places'],src:src(a)})}
 if(named&&!score(pf,named).n)return R('Je n’ai pas d’information vérifiée sur l’accessibilité de '+named.name+'.',{tools:['get_accessibility'],src:src([named])});
 if(named){const p=named,al=analyze(x.rvs.filter(r=>r.pid===p.id&&!r.sus));const s=score(pf,p);return R(`${p.name} : adéquation ${s.s}/100${s.u?' (plafonnée)':''}. `+ROWS.map(([l,k])=>l+' : '+cell(k,p.acc[k])[0].toLowerCase()).join(' · ')+(al.length?` ⚠ Note positive, mais ${al[0].k} avis signalent ${al[0].n}.`:''),{tools:['get_accessibility','get_reviews_summary'],src:src([p])})}
 if(/visiter|lieu|accessible|pmr|fauteuil|sortir|quoi faire|visit|place|wheelchair|what to do|زيارة|مكان|أماكن|كرسي/.test(q)){const t=top(3);return R('Lieux adaptés à votre profil à '+city+' :\n'+t.map(fmt).join('\n'),{tools:['search_places','get_accessibility'],src:src(t.map(o=>o.p))})}
 if(/photo|monument|panneau|picture|صورة/.test(q))return R('Utilisez le bouton photo : choisissez Monument, Environnement ou Panneau.');
 return R('Je n’ai pas d’information vérifiée sur ce point.');
}

