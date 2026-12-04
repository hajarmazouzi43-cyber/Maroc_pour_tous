# Maroc Pour Tous — Front-end (React + Vite)

Thème clair « Bleu Majorelle », animations, **Rahala** : voyageuse en chaise roulante dessinée en SVG (7 états), 12 monuments avec photos, interface **FR / EN / AR** (RTL).

## Lancer
```bash
npm install
npm run dev        # développement : http://localhost:5173
npm run build      # produit dist/index.html (UN SEUL fichier, s'ouvre par double-clic)
```
`dist/index.html` est déjà fourni : idéal pour la démo du hackathon, même sans serveur.

## Compte démo
`demo@maroc.ma` / `demo1234` — ou « Continuer en invité ».

## Parcours utilisateur (simple)
1. **Connexion / Inscription / Invité** → 2. **Test d'accessibilité** (2 min, voix possible) →
3. **Accueil** avec guide « Comment ça marche » et liste « Votre parcours » →
4. Explorer → fiche lieu → avis · Rahala · Contribuer · Profil · SOS.
Bouton **❓ Aide** toujours visible dans l'en-tête.

## Structure
```
src/
  main.jsx · App.jsx            point d'entrée, état global, routage d'écrans
  agent/Agent.jsx               chaise roulante SVG, 7 états, window.agent.setState/say/pulse
  lib/tools.js                  stockage, voix (STT/TTS), API_BASE, outils
  lib/profile.js                profil JSON (contrat B, contrainte la plus stricte)
  lib/coordinator.js            agent coordinateur : choisit les outils, PROPOSE les actions
  assets/monuments/             12 photos (extraites du PDF « Monuments »)
  data/places.js · i18n.js      lieux + photos, score d'adéquation, textes d'accueil
  data/dict.js                  DICTIONNAIRE FR → EN / AR (ajouter ici une traduction)
  lib/i18n.js · jsx-runtime.js  moteur de traduction : le JSX traduit tout seul les textes
  components/                   Header, Gate (confirmation + audit), Guide, ui
  screens/                      Home, Auth, Test, Explorer, Detail, Carte,
                                Assistant, Profil, Contribuer, Sos, Kit
  styles/                       base · components · screens · agent
```

## Brancher le backend (P3)
Dans `src/lib/tools.js` : `const API_BASE='https://…/v1'`. Les routes du contrat A
(`/auth/*`, `/places`, `/assistant/message`, `/reviews`, `/location/*`) remplaceront les mocks.
Données de `src/data/places.js` = seed SQL Casablanca + 7 lieux fictifs Marrakech (marqués « démo »).

## Règles du cahier des charges respectées
- Une valeur **inconnue** n'est jamais affichée « accessible » ; elle plafonne le score à 60.
- Rahala ne devine pas : « Je n'ai pas d'information vérifiée sur ce point ».
- Aucune action (appel, WhatsApp, position, SOS, Maps, inDrive) sans **confirmation** + journal d'audit.
- Données de démo toujours marquées « démo ».

## Limites connues
Reconnaissance de photo simulée ; carte stylisée (pas de tuiles externes) ; STT/TTS = API du navigateur.

## Traductions (FR / EN / AR)
Le français est la langue source. Chaque texte affiché passe par `tr()` automatiquement
(runtime JSX `@i18n`, voir `vite.config.js`). Pour ajouter une phrase : une ligne
`['français','English','العربية']` dans `src/data/dict.js` (`D3` = phrases exactes, `F3` = fragments
de phrases dynamiques). L'arabe passe en RTL et utilise la police Cairo. Rahala comprend aussi les
mots-clés EN/AR (`lib/coordinator.js`) et lit ses réponses dans la langue choisie.

## Lieux et photos
12 monuments (Koutoubia, Hassan II, Tour Hassan, Bab Mansour, Bahia, Majorelle, Aït Benhaddou,
Volubilis, Médina de Fès, Essaouira, Chefchaouen, Tinmel). Leur accessibilité est **inconnue**
(« Infos à confirmer ») tant que P1/P3 ne l'ont pas renseignée dans `places.js`.
