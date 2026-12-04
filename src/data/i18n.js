import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';
import {Explorer} from '../screens/Explorer.jsx';

export const T={
 fr:{nav:['Explorer','Mon profil','Assistant','Contribuer'],cta:'Commencer',lab:'Tourisme accessible · Maroc',a:'Le Maroc',b:'accessible',c:'à tous.',sub:'Trouvez, vérifiez et partagez l’accessibilité des lieux au Maroc avec l’aide de l’IA.',b1:'Explorer Marrakech',b2:'Voir la démo',pf:'voyageurs nous font confiance'},
 en:{nav:['Explore','My profile','Assistant','Contribute'],cta:'Get started',lab:'Accessible tourism · Morocco',a:'Morocco',b:'accessible',c:'for all.',sub:'Find, check and share the accessibility of places in Morocco with the help of AI.',b1:'Explore Marrakech',b2:'Watch the demo',pf:'travellers trust us'},
 ar:{nav:['استكشف','ملفي','المساعد','ساهم'],cta:'ابدأ',lab:'سياحة متاحة · المغرب',a:'المغرب',b:'متاح',c:'للجميع.',sub:'اعثر على إمكانية الوصول للأماكن في المغرب وتحقق منها وشاركها بمساعدة الذكاء الاصطناعي.',b1:'استكشف مراكش',b2:'شاهد العرض',pf:'مسافر يثقون بنا'}
};

