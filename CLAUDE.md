# Petits Loups – Stats U9 (PWA hors-ligne)

App statique (HTML/CSS/JS vanilla, zéro dépendance) pour saisir buts, passes, tirs, arrêts, pénalités et étoiles
pendant un tournoi de hockey U9, **sans réseau** à la patinoire.

## Architecture
- `public/index.html` : toute l'app (vues Matchs / Live / Stats / Équipe), données dans `localStorage` (clé `petitsloups_v1`).
- `public/sw.js` : service worker cache-first → fonctionne hors-ligne après 1re ouverture.
- `vercel.json` : `outputDirectory = public`, pas de build.

## Mise en ligne (à faire par Claude Code)
1. `git init && git add . && git commit -m "Petits Loups v1"`
2. `gh repo create stevM2-cmd/petits-loups --public --source=. --push`
3. Vercel : importer le repo (framework « Other », pas de build) ou `npx vercel --prod`.
4. Ouvrir l'URL sur le téléphone **avec réseau**, puis « Ajouter à l'écran d'accueil ». Ensuite hors-ligne OK.

## Règles de design (UI/UX Pro Max)
- Mobile-first, cibles tactiles ≥ 48 px, saisie en 2 taps max (action → joueur), annulation via toast.
- Palette glace : navy #0B1F3A, rouge #D7263D, glace #E8F3FB. Icônes SVG, pas d'emoji. Polices système (hors-ligne).
- Contraste ≥ 4.5:1, focus visible, prefers-reduced-motion respecté.

## Pistes v2
- Chrono de période, temps de glace par joueur, sync entre 2 téléphones (QR code / export JSON), photo d'équipe.
