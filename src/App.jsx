import {setLang as setLangG} from './lib/i18n.js';
import {LOCALE,LANG} from './lib/i18n.js';
import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {C,ls,usePS,api,sha,LANGS,TTS,getPos,ext} from './lib/tools.js';
import {CEN,SEED_RV} from './data/places.js';
import {buildProfile} from './lib/profile.js';
import {Header} from './components/Header.jsx';
import {Home} from './screens/Home.jsx';
import {Auth} from './screens/Auth.jsx';
import {Test} from './screens/Test.jsx';
import {Explorer} from './screens/Explorer.jsx';
import {Detail} from './screens/Detail.jsx';
import {Carte} from './screens/Carte.jsx';
import {Assist} from './screens/Assistant.jsx';
import {Profil} from './screens/Profil.jsx';
import {Contrib} from './screens/Contribuer.jsx';
import {Sos} from './screens/Sos.jsx';
import {Kit} from './screens/Kit.jsx';
import {Gate} from './components/Gate.jsx';
import {Agent} from './agent/Agent.jsx';
import {Guide} from './components/Guide.jsx';

export default function App(){
 const[user,setUser]=usePS('user',null),[ans,setAns]=usePS('ans',null),[contacts,setContacts]=usePS('ct',[{name:'Samir',phone:'',ch:'whatsapp',rel:'fils'}]),[rvs,setRvs]=usePS('rv',SEED_RV),[ctr,setCtr]=usePS('ctr',[]),[audit,setAudit]=usePS('audit',[]),[seen,setSeen]=usePS('seen',false);
 const[guide,setGuide]=useState(false),[lang,setLang]=useState('fr'),[view,setView]=useState(user?(ans?'accueil':'test'):'auth'),[sel,setSel]=useState(11),[city,setCity]=useState('Marrakech'),[pf,setPf]=useState('wheelchair'),[gate,setGate]=useState(null),[toastT,setToast]=useState(''),[online,setOn]=useState(navigator.onLine),[pending,pre]=useState(''),[ctrPre,setCtrPre]=useState(null);
 const[msgs,setMsgs]=useState([{r:'b',text:'Bonjour ! Je suis Rahala. Demandez-moi l’accessibilité d’un lieu, un restaurant, ou envoyez votre position.'}]);
 setLangG(lang);
 const profile=useMemo(()=>ans?buildProfile(ans):null,[ans]);
 const toast=t=>{setToast(t);setTimeout(()=>setToast(''),3200)};
 const go=v=>{window.scrollTo(0,0);setView(v);try{location.hash=v}catch(e){}};
 const open=id=>{setSel(id);setView('lieu');setSeen(true)};
 const log=(a,s)=>{const l={t:new Date().toLocaleTimeString(LOCALE[LANG]),a,s,u:user?.email||'invité'};setAudit(o=>[l,...o].slice(0,50));api('POST','/location/share',l)};
 const login=u=>{setUser(u);go(ans?'accueil':'test');setTimeout(()=>window.agent.pulse(),300)};
 const logout=()=>{setUser(null);go('auth')};
 const wipe=()=>{['user','ans','ct','rv','ctr','audit','users','seen'].forEach(k=>{try{localStorage.removeItem('mpt_'+k)}catch(e){}});setUser(null);setAns(null);setContacts([]);setRvs(SEED_RV);setCtr([]);setAudit([]);go('auth');toast('Compte et données supprimés')};
 useEffect(()=>{if(!ls.g('users',[]).length)sha('demo1234').then(h=>ls.s('users',[{email:'demo@maroc.ma',name:'Hajar B.',h}]))},[]);
 useEffect(()=>{if(ans){const p=buildProfile(ans);document.documentElement.style.setProperty('--fs',ans.pr.font);document.documentElement.dataset.hc=(ans.pr.hc||ans.d.includes('visual'))?1:0;TTS.on=p.output_modes.includes('voice');TTS.rate=ans.pr.vs;TTS.vib=ans.pr.vib&&p.output_modes.includes('haptic');setPf(ans.d.includes('motor')?'wheelchair':ans.d.includes('visual')?'blind':ans.d.includes('hearing')?'deaf':'senior')}},[ans]);
 useEffect(()=>{TTS.lang=LANGS[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'},[lang]);
 useEffect(()=>{const a=()=>setOn(true),b=()=>setOn(false);addEventListener('online',a);addEventListener('offline',b);return()=>{removeEventListener('online',a);removeEventListener('offline',b)}},[]);
 useEffect(()=>{const h=()=>{const v=location.hash.slice(1);if(user&&['accueil','explorer','carte','assistant','profil','contribuer','sos','kit'].includes(v))setView(v)};addEventListener('hashchange',h);return()=>removeEventListener('hashchange',h)},[user]);
 const propose=a=>{let n=a.name,c=a.c;
  if(n==='call_contact'&&profile?.action_overrides?.call_contact){n='draft_message';a={...a,text:`Bonjour ${c.name}, je suis sourd(e). Pouvez-vous m’écrire ?`}}
  const sendTo=t=>{const ph=(c.phone||'').replace(/\D/g,'');if(!ph)return toast('Ajoutez le numéro de '+c.name+' dans Profil');ext(c.ch==='sms'?`sms:+${ph}?body=${encodeURIComponent(t)}`:`https://wa.me/${ph}?text=${encodeURIComponent(t)}`)};
  const where=async()=>{const p=(await getPos())||CEN(city);return `https://maps.google.com/?q=${p.lat},${p.lng}`};
  const M={
   share_location:()=>({title:'Partage de position',announce:`Je prépare l’envoi de votre position à ${c?.name}. Rien n’est envoyé sans votre validation.`,run:async()=>sendTo('Voici ma position : '+await where())}),
   call_contact:()=>({title:'Appel',announce:`Appeler ${c?.name} ?`,run:()=>ext('tel:+'+(c.phone||'').replace(/\D/g,''))}),
   draft_message:()=>({title:'Message',announce:`Message préparé pour ${c?.name} : ${a.text}`,run:()=>sendTo(a.text)}),
   sos:()=>({title:'SOS',sos:1,announce:'Alerte SOS : message avec votre position envoyé à votre contact de confiance. Ne remplace pas les secours.',run:async()=>sendTo('SOS ! J’ai besoin d’aide. Ma position : '+await where())}),
   open_maps:()=>({title:'Ouvrir Maps',announce:`Ouvrir Maps vers ${a.dest?.name} ?`,run:()=>ext(`https://www.google.com/maps/dir/?api=1&destination=${a.dest.lat},${a.dest.lng}&travelmode=walking`)}),
   open_ride_app:()=>({title:'Application de transport',announce:'Ouvrir inDrive. Je ne confirme jamais une course à votre place.',run:()=>ext('https://indrive.com/')}),
   tel:()=>({title:'Appel '+a.num,announce:`Appeler le ${a.num} ?`,run:()=>ext('tel:'+a.num)})};
  if(!M[n])return;if(['share_location','call_contact','draft_message','sos'].includes(n)&&!c)return toast('Ajoutez d’abord un contact de confiance (Profil).');
  setGate(M[n]())};
 const progress=[{k:'test',l:'Faire le test d’accessibilité',done:!!ans},{k:'explorer',l:'Ouvrir la fiche d’un lieu',done:seen},{k:'assistant',l:'Poser une question à Rahala',done:msgs.some(m=>m.r==='u')},{k:'explorer',l:'Laisser un avis',done:rvs.some(r=>r.d!=='démo')},{k:'contribuer',l:'Contribuer (signaler une info)',done:ctr.length>0}];
 const x={progress,setGuide,user,ans,setAns,contacts,setContacts,rvs,setRvs,ctr,setCtr,ctrPre,setCtrPre,lang,setLang,view,go,sel,open,city,setCity,pf,setPf,toast,profile,msgs,setMsgs,propose,audit,log,login,logout,wipe,pending,pre,closeGate:()=>setGate(null)};
 const v=!user&&view!=='accueil'&&view!=='kit'?'auth':user&&!ans&&view!=='test'&&view!=='auth'?'test':view;
 const S={accueil:Home,auth:Auth,test:Test,explorer:Explorer,lieu:Detail,carte:Carte,assistant:Assist,profil:Profil,contribuer:Contrib,sos:Sos,kit:Kit}[v]||Home;
 return <C.Provider value={x}><Header/>{!online&&<div className="off" role="status">Mode hors-ligne : fiches en cache, réponses limitées.</div>}
  <main key={v}><S/></main>
  {user&&!['assistant','sos','auth','accueil','test'].includes(v)&&<button className="fab" aria-label="Ouvrir Rahala" onClick={()=>go('assistant')}><Agent label="Rahala"/></button>}
  {gate&&<Gate g={{...gate,run:()=>{setGate(null);gate.run()}}}/>}{toastT&&<div className="toast" role="status">{toastT}</div>}{guide&&<Guide/>}<span className="demo">Données de démo</span></C.Provider>}

