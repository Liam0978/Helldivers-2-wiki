## Présentation

Ce site est un wiki portant sur le jeu Helldivers 2.

## Stack technique

Javascript, HTMl, CSS, SQLite

## Organisation du code

- `server.js` démarre le serveur HTTP.
- `src/app.js` configure Express, les fichiers statiques et la gestion des erreurs.
- `src/routes/wikiRoutes.js` associe chaque URL à une fonction du contrôleur.
- `src/controllers/wikiController.js` lit la requête, appelle le modèle et choisit la vue.
- `src/models/wikiModel.js` récupère et prépare les données de la base SQLite.
- `src/db/database.js` ouvre la base de données et fournit les fonctions de requête.
- `src/config/categories.js` centralise les catégories et les noms utilisés dans le menu.
- `views/` contient les pages EJS affichées aux utilisateurs.

Pour suivre une requête, on peut partir de son URL dans `src/routes/wikiRoutes.js`,
puis lire la fonction correspondante dans le contrôleur. Celle-ci demande les
données nécessaires au modèle, puis les transmet à une vue dans `views/`.

## Prérequis

Node.js 26.13.1 LTS minimum

## Lancement

Les commandes exactes, dans l'ordre, à exécuter depuis un clone vierge du dépôt :

```bash
git clone <url-du-depot>
cd <dossier>
# installation des dépendances
# création de la base de données / migrations / seed
# démarrage
```

URL de l'application une fois lancée : http://localhost:XXXX

## Correspondance avec le sujet

Pour chaque exigence (D1 à D4, F1 à F14, N1 à N4), la page, l'URL ou le fichier où on peut la vérifier.
Indiquez aussi quelles sont vos entités A et B, vos relations 1-N, votre relation N-N et ce que contient votre seed.
