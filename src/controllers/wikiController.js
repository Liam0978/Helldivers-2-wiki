const { CATEGORIES, getMenuCategories } = require('../config/categories');
const model = require('../models/wikiModel');

const afficherAccueil = async (req, res, next) => {
  try {
    res.render('accueil', { menu: getMenuCategories(), activeSlug: null, ...(await model.getDonneesAccueil()) });
  } catch (err) { next(err); }
};

const afficherListe = async (req, res, next) => {
  try {
    const slug = req.params.categorie.toLowerCase();
    const cfg = CATEGORIES[slug];
    if (!cfg) return res.status(404).send('Catégorie introuvable.');
    const ficheSlug = cfg.ficheSlug || slug;
    const items = await model.getListeParCategorie(ficheSlug, cfg);
    res.render('liste', { menu: getMenuCategories(), activeSlug: cfg.menuSlug || slug, titre: cfg.label, tableSlug: ficheSlug, items });
  } catch (err) { next(err); }
};

const afficherFiche = async (req, res, next) => {
  try {
    const slug = req.params.categorie.toLowerCase();
    const id = Number(req.params.id);
    const cfg = CATEGORIES[slug];
    if (!cfg || !Number.isInteger(id) || id <= 0) return res.status(404).send('Fiche introuvable.');
    const ficheSlug = cfg.ficheSlug || slug;
    const data = await model.getFicheDetaillee(ficheSlug, id);
    if (!data) return res.status(404).send('Élément introuvable.');
    res.render('fiche-produit', { menu: getMenuCategories(), tableSlug: ficheSlug, ...data });
  } catch (err) { next(err); }
};

const afficherRecherche = async (req, res, next) => {
  try {
    const filtres = {
      q: (req.query.q || '').trim(),
      type: req.query.type || 'all',
      echantillon: req.query.echantillon || '',
      cat_stratageme: req.query.cat_stratageme || '',
      faction: req.query.faction || '',
      penetration: req.query.penetration || ''
    };
    res.render('recherche', { menu: getMenuCategories(), filtres, ...(await model.rechercher(filtres)) });
  } catch (err) { next(err); }
};

const afficherDestroyer = async (req, res, next) => {
  try {
    res.render('destroyer', { menu: getMenuCategories(), ...(await model.getNomsDestroyer()) });
  } catch (err) { next(err); }
};

const afficherAdminBd = async (req, res, next) => {
  try {
    const editId = Number(req.query.edit);
    const data = await model.getAdminData(req.query.table, Number.isInteger(editId) && editId > 0 ? editId : null);
    res.render('admin-db', { menu: getMenuCategories(), message: req.query.msg || null, messageType: req.query.type || 'success', ...data });
  } catch (err) { next(err); }
};

const actionAdminBd = (fn, msg) => async (req, res) => {
  const { table, id } = req.params;
  try {
    await fn(table, Number(id), req.body);
    res.redirect(`/admin/bd?table=${encodeURIComponent(table)}&msg=${encodeURIComponent(msg)}`);
  } catch (err) {
    res.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${encodeURIComponent(err.message)}`);
  }
};

module.exports = {
  afficherAccueil,
  afficherListe,
  afficherFiche,
  afficherRecherche,
  afficherDestroyer,
  afficherAdminBd,
  creerEntreeBd: actionAdminBd((t, _, body) => model.createRow(t, body), 'Enregistrement ajouté.'),
  modifierEntreeBd: actionAdminBd((t, id, body) => model.updateRow(t, id, body), 'Enregistrement mis à jour.'),
  supprimerEntreeBd: actionAdminBd((t, id) => model.deleteRow(t, id), 'Enregistrement supprimé.')
};