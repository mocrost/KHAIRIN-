# KHAIRIN — prototype gratuit

## Contenu
- `index.html` : page d'accueil trilingue (français, darija, anglais)
- `style.css` : identité visuelle noir et or, avec accents verts
- `app.js` : changement de langue et menu mobile
- `manifest.webmanifest` et `sw.js` : base PWA installable
- `icon.svg` : icône provisoire KHAIRIN

## Important
Ceci est un prototype statique. L'inscription, les comptes utilisateurs, les annonces publiées par les membres et la base de données ne sont PAS encore activés. Ne collectez pas de CV ou de données personnelles avec cette version. Les offres renvoient vers des sites externes.

## Publication gratuite depuis Android avec GitHub Pages
1. Créez/connectez-vous à https://github.com dans Chrome.
2. Appuyez sur `+` puis `New repository`.
3. Nom : `khairin`; visibilité : `Public`; créez le dépôt.
4. Dans le dépôt, choisissez `Add file` > `Upload files`.
5. Téléversez tous les fichiers de ce dossier (pas le dossier ZIP lui-même).
6. Appuyez sur `Commit changes`.
7. Ouvrez `Settings` > `Pages`.
8. Dans `Build and deployment`, choisissez `Deploy from a branch`, branche `main`, dossier `/ (root)`, puis `Save`.
9. Attendez la publication. L'adresse sera du type `https://VOTRE-NOM.github.io/khairin/`.

Pour installer la PWA sur Android : ouvrez l'adresse publiée dans Chrome, menu ⋮, puis `Installer l'application` ou `Ajouter à l'écran d'accueil`.

La vraie inscription sécurisée nécessite ensuite un backend d'authentification, une base de données, une politique de confidentialité et des contrôles anti-abus. Ne mettez jamais de clés secrètes dans les fichiers publics.
