const path = require('path');
const express = require('express');
const wikiRoutes = require('./routes/wikiRoutes');
const { notFoundHandler, serverErrorHandler } = require('./middlewares/errorHandler');

const app = express();

// Configuration du moteur de templates EJS (dossier views à la racine)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Dossier des fichiers statiques (CSS, images)
app.use(express.static(path.join(__dirname, '..', 'public')));

// Branchement des routes principales du wiki
app.use('/', wikiRoutes);

// Gestion des erreurs (page introuvable 404 puis erreur serveur 500)
app.use(notFoundHandler);
app.use(serverErrorHandler);

module.exports = app;