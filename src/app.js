const chemin = require('path');
const express = require('express');
const routesWiki = require('./routes/wikiRoutes');
const { gererPageIntrouvable, gererErreurServeur } = require('./middlewares/errorHandler');

const application = express();

// Configuration du moteur d'affichage EJS et du dossier des vues
application.set('view engine', 'ejs');
application.set('views', chemin.join(__dirname, '..', 'views'));

// Activation des fichiers statiques (CSS, images) et de la lecture des formulaires POST
application.use(express.static(chemin.join(__dirname, '..', 'public')));
application.use(express.urlencoded({ extended: true }));

// Enregistrement de toutes les routes du site
application.use('/', routesWiki);

// Gestion des erreurs (404 et 500)
application.use(gererPageIntrouvable);
application.use(gererErreurServeur);

module.exports = application;
