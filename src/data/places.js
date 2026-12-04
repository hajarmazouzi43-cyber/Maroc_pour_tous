import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';

import img_koutoubia from '../assets/monuments/koutoubia.jpg';
import img_hassan2 from '../assets/monuments/hassan2.jpg';
import img_tour_hassan from '../assets/monuments/tour-hassan.jpg';
import img_bab_mansour from '../assets/monuments/bab-mansour.jpg';
import img_bahia from '../assets/monuments/bahia.jpg';
import img_majorelle from '../assets/monuments/majorelle.jpg';
import img_benhaddou from '../assets/monuments/benhaddou.jpg';
import img_volubilis from '../assets/monuments/volubilis.jpg';
import img_fes from '../assets/monuments/fes.jpg';
import img_essaouira from '../assets/monuments/essaouira.jpg';
import img_chefchaouen from '../assets/monuments/chefchaouen.jpg';
import img_tinmel from '../assets/monuments/tinmel.jpg';
export const IMG={koutoubia:img_koutoubia,hassan2:img_hassan2,tour_hassan:img_tour_hassan,bab_mansour:img_bab_mansour,bahia:img_bahia,majorelle:img_majorelle,benhaddou:img_benhaddou,volubilis:img_volubilis,fes:img_fes,essaouira:img_essaouira,chefchaouen:img_chefchaouen,tinmel:img_tinmel};
export const N=null;
// acc: e=entrée, w=toilettes, l=ascenseur, p=parking PMR (nb), a=audio/braille ; 1 ok · 2 partiel · 0 non · null inconnu
export const P=(id,name,city,cat,lat,lng,[e,w,l,p,a],st,rt,note,x={})=>({id,name,city,cat,lat,lng,acc:{e,w,l,p,a},st,rt,note,x});
export const PLACES=[
P(11,'Mosquée Koutoubia','Marrakech','Monument',31.6237,-7.9936,[1,1,N,1,1],'d',4.8,'Rampe d’accès, toilettes adaptées, stationnement PMR à 80 m (déclaré).',{photo:IMG.koutoubia,desc:'Minaret du XIIe siècle, 77 m.'}),
P(12,'Jemaa el-Fnaa','Marrakech','Place',31.6258,-7.9891,[1,N,N,N,N],'d',4.3,'Place ouverte ; peu d’informations disponibles.'),
P(13,'Palais Bahia','Marrakech','Monument',31.6215,-7.9833,[2,N,N,N,N],'d',4.6,'Cours avec seuils et marches ; infos incomplètes.',{photo:IMG.bahia,desc:'Palais et jardins du XIXe.'}),
P(14,'Jardin Majorelle','Marrakech','Jardin',31.6417,-8.0033,[2,N,N,N,N],'d',4.7,'Chemins plats mais graviers par endroits.',{photo:IMG.majorelle,desc:'Jardin botanique et villa bleue.'}),
P(15,'Dar Zitoun (démo)','Marrakech','Restaurant',31.6263,-7.9899,[0,N,N,N,N],'d',4.5,'Très bien noté, mais escalier à l’entrée.',{cuisine:'Marocaine',price:'€€',halal:1}),
P(16,'Riad Terrasse (démo)','Marrakech','Restaurant',31.6290,-7.9850,[1,1,N,N,N],'d',4.2,'Entrée de plain-pied.',{cuisine:'Tajines',price:'€',halal:1}),
P(17,'Hôtel Atlas Access (partenaire fictif)','Marrakech','Hôtel',31.6310,-8.0090,[1,1,1,2,N],'d',4.4,'Partenaire fictif de démonstration.'),
P(1,'CHU Ibn Rochd','Casablanca','Hôpital',33.5736,-7.5897,[1,1,1,6,0],'u',0,'Anciens pavillons avec marches.'),
P(2,'Gare Casa-Port','Casablanca','Transport',33.5992,-7.6119,[1,1,1,8,1],'u',0,'Accès de plain-pied, bandes podotactiles, annonces sonores.'),
P(3,'Twin Center','Casablanca','Shopping',33.5861,-7.6319,[1,2,1,4,0],'u',0,'Toilettes PMR fermées à clé.'),
P(4,'Parc de la Ligue Arabe','Casablanca','Parc',33.5883,-7.6242,[1,0,0,0,0],'u',0,'Allées plates, pas de toilettes adaptées.'),
P(5,'Morocco Mall','Casablanca','Shopping',33.5761,-7.7058,[1,1,1,15,1],'u',0,'Plain-pied, toilettes PMR ouvertes, braille, prêt de fauteuils.'),
P(6,'Mosquée Hassan II','Casablanca','Monument',33.6084,-7.6327,[2,1,1,10,2],'u',0,'Esplanade vaste, rampes parfois raides.',{photo:IMG.hassan2,desc:'2e plus grande mosquée du monde.'}),
P(7,'Cinéma Megarama','Casablanca','Loisirs',33.5925,-7.6742,[1,1,1,3,0],'u',0,'Ascenseur présent, pas de boucle magnétique.'),
P(8,'Marché Central','Casablanca','Marché',33.5939,-7.6136,[0,0,0,0,0],'u',0,'Trois marches sans rampe, allées étroites.'),
P(9,'Bibliothèque municipale','Casablanca','Culture',33.5912,-7.6064,[0,0,0,0,0],'u',0,'Cinq marches sans rampe, porte étroite.'),
P(10,'Café Maarif','Casablanca','Café',33.5815,-7.6345,[0,0,0,0,0],'u',0,'Deux marches sans rampe.'),
P(21,'Table du Maarif (démo)','Casablanca','Restaurant',33.5820,-7.6340,[1,2,N,N,N],'u',4.0,'Entrée de plain-pied, toilettes à confirmer.',{cuisine:'Marocaine',price:'€€',halal:1}),
P(22,'Tajine du Port (démo)','Casablanca','Restaurant',33.6010,-7.6150,[0,0,N,N,N],'u',3.8,'Marches à l’entrée.',{cuisine:'Poisson',price:'€',halal:1}),
P(23,'Casa Voyageurs Access (partenaire fictif)','Casablanca','Hôtel',33.5900,-7.6200,[1,1,1,3,N],'u',0,'Partenaire fictif de démonstration.'),
P(31,'Tour Hassan','Rabat','Monument',34.0243,-6.8223,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.tour_hassan,desc:'Minaret inachevé et colonnes.'}),
P(32,'Bab Mansour','Meknès','Monument',33.8935,-5.5547,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.bab_mansour,desc:'Porte monumentale aux zelliges.'}),
P(33,'Volubilis','Meknès','Site antique',34.0722,-5.553,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.volubilis,desc:'Ruines romaines et mosaïques.'}),
P(34,'Aït Benhaddou','Ouarzazate','Ksar',31.0472,-7.1318,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.benhaddou,desc:'Ksar fortifié en terre.'}),
P(35,'Médina de Fès','Fès','Médina',34.0654,-4.9733,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.fes,desc:'Ruelles et artisanat ancestral.'}),
P(36,'Essaouira','Essaouira','Cité fortifiée',31.5125,-9.77,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.essaouira,desc:'Remparts et port de pêche.'}),
P(37,'Chefchaouen','Chefchaouen','Médina',35.1688,-5.2636,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.chefchaouen,desc:'Ville bleue du nord.'}),
P(38,'Mosquée Tinmel','Haut Atlas','Monument',30.98,-8.36,[N,N,N,N,N],'u',0,'Informations d’accessibilité non disponibles.',{photo:IMG.tinmel,desc:'Ruines almohades.'})
];
export const CITIES=[...new Set(PLACES.map(p=>p.city))];
export const EXPS=[['Souk des teinturiers','Marrakech','Visite guidée, rues pavées : à confirmer'],['Coopérative féminine d’argan','Marrakech','Atelier assis, accès non vérifié'],['Cours de cuisine marocaine','Casablanca','Plan de travail réglable : inconnu'],['Atelier de zellige','Casablanca','Artisan, accès non vérifié']];
export const DISH=[['Harira','Nationale','céleri, gluten'],['Tajine','Nationale','selon recette'],['Pastilla','Fès','gluten, œuf, fruits à coque'],['Msemen','Nationale','gluten'],['Sfenj','Nationale','gluten, œuf'],['Rfissa','Nationale','gluten, céleri']];
export const FEATS={wheelchair:{l:'Fauteuil roulant',w:{e:.4,l:.25,w:.2,p:.15}},blind:{l:'Malvoyant',w:{a:.35,e:.25,w:.15,l:.15,p:.1}},deaf:{l:'Malentendant',w:{a:.3,e:.3,w:.2,l:.2}},senior:{l:'Senior',w:{e:.35,l:.3,w:.2,p:.15}},family:{l:'Famille',w:{e:.35,w:.3,l:.2,p:.15}}};
// F08 : inconnu = 0 et plafonne le score à 60
export function score(pf,p){let s=0,u=false;for(const[k,w]of Object.entries(FEATS[pf].w)){const v=p.acc[k];if(v==null){u=true;continue}s+=w*(k==='p'?(v>0?1:0):v===2?.5:v?1:0)}const r=Math.round(s*100),n=Object.keys(FEATS[pf].w).filter(k=>p.acc[k]!=null).length;return{s:u?Math.min(r,60):r,u,n}}
export const TX={e:{1:'Plain-pied ou rampe',2:'Pente ou marches partielles',0:'Marches sans rampe'},w:{1:'Adaptées, ouvertes',2:'Adaptées, fermées à clé',0:'Non adaptées'},l:{1:'Fonctionnel',0:'Aucun'},a:{1:'Audio et braille',2:'Annonces seulement',0:'Aucun'}};
export const ROWS=[['Entrée','e'],['Toilettes','w'],['Ascenseur','l'],['Stationnement PMR','p'],['Audio / braille','a']];
export const cell=(k,v)=>v==null?['Information inconnue','un','Inconnu']:k==='p'?(v>0?[v>1?v+' places PMR':'Place PMR','ok','OK']:['Aucune place','no','Non']):[TX[k][v],v===1?'ok':v===2?'pa':'no',v===1?'OK':v===2?'Partiel':'Non'];
export const ST={v:['Vérifié','ok'],d:['Déclaré','dc'],u:['Non vérifié','un']};
export const hue=id=>(id*47)%360;
export const thumb=p=>p.x.photo?{background:`center/cover url(${p.x.photo})`}:{background:`linear-gradient(150deg,hsl(${hue(p.id)} 45% 55%),hsl(${(hue(p.id)+50)%360} 55% 35%))`};
export const CEN=c=>{const a=PLACES.filter(p=>p.city===c);return{lat:a.reduce((s,p)=>s+p.lat,0)/a.length,lng:a.reduce((s,p)=>s+p.lng,0)/a.length}};
export const SEED_RV=[
 {pid:15,t:'Délicieux mais un escalier à l’entrée, impossible en fauteuil.',a:2,r:5,d:'démo'},
 {pid:15,t:'Cuisine top, par contre il y a des marches à l’entrée sans rampe.',a:2,r:5,d:'démo'},
 {pid:15,t:'Très bon tajine. Attention : escalier pour entrer.',a:2,r:4,d:'démo'},
 {pid:16,t:'Accueil chaleureux, entrée sans marche.',a:5,r:4,d:'démo'}];
// F25 : alerte si ≥3 avis indépendants citent le même problème ou moyenne accès < 3 (repli mots-clés)
export const KW=[['un escalier à l’entrée',/escalier|marche/i],['des toilettes inadaptées',/toilette/i],['une porte étroite',/étroit|etroit/i],['l’absence de rampe',/sans rampe|pas de rampe/i]];
export function analyze(rs){const o=[];KW.forEach(([n,re])=>{const k=rs.filter(r=>re.test(r.t)&&r.a<=3).length;if(k>=3)o.push({n,k})});if(rs.length>=3){const av=rs.reduce((s,r)=>s+r.a,0)/rs.length;if(av<3)o.push({n:'une accessibilité moyenne faible ('+av.toFixed(1)+'/5)',k:rs.length})}return o}

