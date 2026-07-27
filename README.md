# Systèmes institutionnels de résilience

Cartographie interactive des principaux dispositifs français et européens
mobilisables pour les ressources vitales, de la commune à l’Union européenne.

**Version :** 1.0.0  
**État des dispositifs :** 26 juillet 2026  
**Langue :** français

## Contenu du dépôt

```text
.
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── data/
│   └── dispositifs.json
├── images/
│   ├── architecture-multiechelle-resilience.png
│   ├── ressources-vitales-systemes-existants.png
│   └── capacites-transversales-systemes-existants.png
├── scripts/
│   └── validate-data.mjs
├── .nojekyll
├── LICENSE
├── LICENSE-CONTENT.md
└── SOURCES.md
```

Le site n’utilise aucune bibliothèque externe, aucun cookie, aucune base de
données et aucun service d’analyse d’audience.

## Publier avec GitHub Pages

1. Créer un dépôt GitHub, par exemple `resilience-institutionnelle`.
2. Déposer **le contenu de ce dossier** à la racine du dépôt.
3. Dans GitHub, ouvrir **Settings → Pages**.
4. Dans **Build and deployment**, sélectionner :
   - **Source :** `Deploy from a branch`
   - **Branch :** `main`
   - **Folder :** `/ (root)`
5. Enregistrer.

La page sera ensuite disponible à une adresse de la forme :

```text
https://VOTRE-COMPTE.github.io/resilience-institutionnelle/
```

La documentation officielle est disponible dans le
[guide GitHub Pages](https://docs.github.com/pages/quickstart).

## Prévisualiser localement

Le navigateur peut bloquer le chargement du fichier JSON si `index.html` est
ouvert directement. Depuis la racine du projet, lancer :

```bash
python3 -m http.server 8000
```

Puis ouvrir :

```text
http://localhost:8000
```

## Modifier les données

Les contenus sont centralisés dans `data/dispositifs.json`.

- `systems` contient le nom complet, le rôle et la catégorie de chaque
  dispositif.
- `matrix` contient les ressources et, pour chaque niveau, les identifiants des
  dispositifs à afficher.
- `levels` fixe l’ordre des cinq niveaux institutionnels.
- `kinds` définit les quatre catégories graphiques.

Après chaque modification, vérifier les données :

```bash
node scripts/validate-data.mjs
```

Le site ne nécessite aucune compilation : une modification validée peut être
envoyée directement sur GitHub.

## Méthode et périmètre

La cartographie recense les dispositifs transversaux et les principaux
dispositifs sectoriels. Elle ne prétend pas inventorier chaque arrêté
préfectoral, PPR, PPI, convention d’opérateur ou déclinaison locale.

La colonne « Région / zone » agrège quatre réalités distinctes :

- la collectivité régionale ;
- les services régionaux de l’État ;
- les bassins hydrographiques ;
- les zones de défense et de sécurité.

La présence d’un dispositif dans la matrice ne signifie pas que son déploiement
ou son niveau de maturité sont homogènes dans tous les territoires.

## Sécurité

Ce dépôt ne contient que des informations publiques et générales. Il ne faut
pas y ajouter :

- la localisation détaillée de vulnérabilités critiques ;
- les stocks opérationnels précis ;
- les coordonnées non publiques des responsables de crise ;
- les dépendances techniques protégées ;
- les annexes opérationnelles des plans de secours.

Ces informations doivent rester dans des systèmes authentifiés et protégés.

## Licences

- Code HTML, CSS et JavaScript : licence MIT, voir `LICENSE`.
- Données éditoriales et textes originaux : CC BY 4.0, voir
  `LICENSE-CONTENT.md`.
- Les marques, textes juridiques et contenus liés depuis les sources restent
  soumis aux droits et règles de leurs détenteurs respectifs.
