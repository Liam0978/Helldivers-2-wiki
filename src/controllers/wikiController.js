const { CATEGORIES, getMenuCategories } = require('../config/categories');
const {
  getPackMisEnAvant,
  getElementsParCategorie,
  getElementParId,
  getContenuPack
} = require('../models/wikiModel');
const { normaliserFiche } = require('../utils/formatFiche');

// 1. Page d'accueil
async function afficherAccueil(req, res, next) {
  try {
    const menu = getMenuCategories();
    const packMisEnAvant = await getPackMisEnAvant();

    res.render('accueil', {
      menu,
      activeSlug: null,
      packMisEnAvant
    });
  } catch (err) {
    next(err);
  }
}

// 2. Page intermédiaire : liste d'une catégorie ou d'une faction
async function afficherListe(req, res, next) {
  try {
    const slug = req.params.categorie.toLowerCase();
    const cfg = CATEGORIES[slug];

    if (!cfg) {
      return res.status(404).send('Catégorie introuvable.');
    }

    const menu = getMenuCategories();
    const rows = await getElementsParCategorie(cfg);
    const ficheSlug = cfg.ficheSlug || slug;

    const items = rows.map((r) => ({
      id: r.id,
      nom: r.nom,
      description: r.description || '',
      image: r.image || null,
      url: `/fiche/${ficheSlug}/${r.id}`
    }));

    res.render('liste', {
      menu,
      activeSlug: cfg.menuSlug || slug,
      titre: cfg.label,
      items
    });
  } catch (err) {
    next(err);
  }
}

// 3. Page produit : fiche détaillée d'un élément
async function afficherFiche(req, res, next) {
  try {
    const categorie = req.params.categorie.toLowerCase();
    const id = Number(req.params.id);
    const cfg = CATEGORIES[categorie];

    if (!cfg || !Number.isInteger(id) || id <= 0) {
      return res.status(404).send('Fiche introuvable.');
    }

    const menu = getMenuCategories();
    const row = await getElementParId(cfg, id);

    if (!row) {
      return res.status(404).send('Élément introuvable dans cette catégorie.');
    }

    const fiche = normaliserFiche(categorie, row);
    let elementsLies = [];
    let retourListeUrl = `/liste/${categorie}`;
    let activeSlug = categorie;

    // Si c'est un ennemi, le bouton "Retour" ramène vers sa faction (Terminides, Automatons, Illuministes)
    if (categorie === 'ennemi' && row.faction) {
      const factionSlug = row.faction.toLowerCase();
      retourListeUrl = `/liste/${factionSlug}`;
      activeSlug = CATEGORIES[factionSlug]?.menuSlug || factionSlug;
    }

    // Si c'est un pack, on affiche les armes et équipements qu'il contient
    if (categorie === 'pack') {
      elementsLies = await getContenuPack(id);
    }

    res.render('fiche-produit', {
      menu,
      activeSlug,
      fiche,
      elementsLies,
      retourListeUrl
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { afficherAccueil, afficherListe, afficherFiche };