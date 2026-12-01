const express = require('express');
const ctrl = require('../controllers/wikiController');

const router = express.Router();

router.get('/', ctrl.afficherAccueil);
router.get('/liste/:categorie', ctrl.afficherListe);
router.get('/fiche/:categorie/:id', ctrl.afficherFiche);
router.get('/recherche', ctrl.afficherRecherche);
router.get('/destroyer', ctrl.afficherDestroyer);

router.get('/admin/bd', ctrl.afficherAdminBd);
router.post('/admin/bd/:table/create', ctrl.creerEntreeBd);
router.post('/admin/bd/:table/update/:id', ctrl.modifierEntreeBd);
router.post('/admin/bd/:table/delete/:id', ctrl.supprimerEntreeBd);

module.exports = router;