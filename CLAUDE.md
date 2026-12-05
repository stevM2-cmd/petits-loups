# Petits Loups – Stats U9 (PWA hors-ligne)

App statique (HTML/CSS/JS vanilla, zéro dépendance) pour saisir buts, passes, tirs, arrêts, pénalités et étoiles
pendant un tournoi de hockey U9, **sans réseau** à la patinoire.

## Architecture
- `public/index.html` : toute l'app (vues Matchs / Live / Stats / Équipe), données dans `localStorage` (clé `ptitsloups_toronto_v3`). Pour pousser des numéros/joueurs sans perdre les stats : modifier `DEFAULT` et incrémenter `DATA_VERSION` (fusion douce au chargement).
- `public/sw.js` : service worker réseau d'abord (timeout 3,5 s) puis cache → mises à jour en 5G, hors-ligne à la patinoire. Incrémenter le nom du cache à chaque ajout de fichier.
- `vercel.json` : `outputDirectory = public`, pas de build.

## Mise en ligne (à faire par Claude Code)
1. `git init && git add . && git commit -m "Petits Loups v1"`
2. `gh repo create stevM2-cmd/petits-loups --public --source=. --push`
3. Vercel : importer le repo (framework « Other », pas de build) ou `npx vercel --prod`.
4. Ouvrir l'URL sur le téléphone **avec réseau**, puis « Ajouter à l'écran d'accueil ». Ensuite hors-ligne OK.

## Règles de design (UI/UX Pro Max)
- Mobile-first, cibles tactiles ≥ 48 px, saisie en 2 taps max (action → joueur), annulation via toast.
- Charte Comètes de Meudon (cometes92.com) : rouge #C60000, jaune #FFCD00, noir #0A0A0A, blanc. Logo : `public/logo.png` (app, icônes, rapport Word). Icônes SVG, pas d'emoji. Polices système (hors-ligne).
- Contraste ≥ 4.5:1, focus visible, prefers-reduced-motion respecté.

## Pistes v2
- Chrono de période, temps de glace par joueur, sync entre 2 téléphones (QR code / export JSON), photo d'équipe.

## Fonctions clés
- Onglet Photos : IndexedDB `ptl-photos` (photo 1600 px + vignette 400 px), ★ = incluse dans le rapport Word (12 max).
- Gardien par match (`m.goalie`, joueurs `pos:G` = G/J) ; rotation auto des lignes (`m.clock` : ancre + ligne, `S.shiftSec`, recalage en touchant la ligne, Wake Lock, vibration).
- Partage en direct : Supabase « Cometes de Meudon », table `ptl_tournament_state` (lecture publique) + RPC `ptl_publish` (code marqueur haché dans `ptl_tournament_keys`). Téléphone marqueur = code saisi ou `#admin=CODE` ; sans données locales = mode spectateur (actualisation 15 s).
- 12 matchs Toronto préchargés (Bercy, 5-6 déc. 2026), lignes sur la glace (L1-L3) et +/-, export `.docx` généré en JS (zip « stored » maison, logo embarqué), CSV, JSON.
