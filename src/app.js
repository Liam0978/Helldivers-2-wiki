const path = require('path');
const express = require('express');
const wikiRoutes = require('./routes/wikiRoutes');
const { notFoundHandler, serverErrorHandler } = require('./middlewares/errorHandler');

const app = express();

// Configuration du moteur de templates EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Fichiers statiques (CSS, images) et lecture des formulaires POST
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));

// Branchement de toutes les routes du wiki
app.use('/', wikiRoutes);

// Gestion des erreurs (toujours en dernier)
app.use(notFoundHandler);
app.use(serverErrorHandler);

// Exportation de l'application pour le serveur
module.exports = app;