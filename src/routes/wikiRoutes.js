const express = require('express');
const controleurWiki = require('../controllers/wikiController');
const { enregistrerImageEnvoyee } = require('../middlewares/uploadImage');

const routeur = express.Router();

// Pages principales de consultation
routeur.get('/', controleurWiki.afficherAccueil);
routeur.get('/liste/:categorie', controleurWiki.afficherListe);
routeur.get('/fiche/:categorie/:id', controleurWiki.afficherFiche);
routeur.get('/recherche', controleurWiki.afficherRecherche);
routeur.get('/destroyer', controleurWiki.afficherDestroyer);

// Mise en avant d'un element sur la page d'accueil
routeur.post('/mettre-en-avant/:categorie/:id', controleurWiki.mettreEnAvantElement);

// Administration de la base de donnees
routeur.get('/admin/bd', controleurWiki.afficherAdminBd);
routeur.post('/admin/bd/:table/create', enregistrerImageEnvoyee, controleurWiki.creerEntreeBd);
routeur.post('/admin/bd/:table/update/:id', enregistrerImageEnvoyee, controleurWiki.modifierEntreeBd);
routeur.post('/admin/bd/:table/delete/:id', controleurWiki.supprimerEntreeBd);

module.exports = routeur;
