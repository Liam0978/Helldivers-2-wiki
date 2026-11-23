const express = require('express');
const {
  afficherAccueil,
  afficherListe,
  afficherFiche
} = require('../controllers/wikiController');

const router = express.Router();

router.get('/', afficherAccueil);
router.get('/liste/:categorie', afficherListe);
router.get('/fiche/:categorie/:id', afficherFiche);
router.get(['/pack', '/packs'], (req, res) => res.redirect('/liste/pack'));
router.get(['/terminides', '/automatons', '/illuministes', '/factions'], (req, res) => {
  res.redirect(`/liste${req.path}`);
});
module.exports = router;