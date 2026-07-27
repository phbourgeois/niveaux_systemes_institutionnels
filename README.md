# Niveaux des systèmes institutionnels

Tableau interactif des principaux dispositifs français et européens de
résilience, de la commune à l’Union européenne.

## Adresse

https://phbourgeois.github.io/niveaux_systemes_institutionnels/

## Structure

```text
.
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── data/
│   └── dispositifs.json
├── scripts/
│   └── validate-data.mjs
├── .nojekyll
└── README.md
```

`index.html` définit la page, `assets/styles.css` sa présentation,
`assets/app.js` son comportement interactif et `data/dispositifs.json` les
contenus de la matrice.

## Publication avec GitHub Pages

Déposer tous les éléments ci-dessus directement à la racine de la branche
`main`, puis sélectionner **Settings → Pages → Deploy from a branch → main →
/(root)**.

## Vérification des données

```bash
node scripts/validate-data.mjs
```
