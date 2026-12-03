const { CATEGORIES, getMenuCategories } = require('../config/categories');
const model = require('../models/wikiModel');

// Récupère les données de l'accueil, puis affiche la page.
async function afficherAccueil(req, res, next) {
  try {
    const donneesAccueil = await model.getDonneesAccueil();

    res.render('accueil', {
      menu: getMenuCategories(),
      activeSlug: null,
      packMisEnAvant: donneesAccueil.packMisEnAvant,
      statsGlobales: donneesAccueil.statsGlobales
    });
  } catch (error) {
    next(error);
  }
}

async function afficherListe(req, res, next) {
  try {
    const categorieSlug = req.params.categorie.toLowerCase();
    const categorie = CATEGORIES[categorieSlug];

    if (!categorie) {
      return res.status(404).send('Catégorie introuvable.');
    }

    // Les factions ont leur URL, mais leurs données sont dans la catégorie « ennemi ».
    const tableSlug = categorie.ficheSlug || categorieSlug;
    const items = await model.getListeParCategorie(tableSlug, categorie);

    res.render('liste', {
      menu: getMenuCategories(),
      activeSlug: categorie.menuSlug || categorieSlug,
      titre: categorie.label,
      tableSlug,
      items
    });
  } catch (error) {
    next(error);
  }
}

async function afficherFiche(req, res, next) {
  try {
    const categorieSlug = req.params.categorie.toLowerCase();
    const identifiant = Number(req.params.id);
    const categorie = CATEGORIES[categorieSlug];

    // L'identifiant doit être un nombre entier positif.
    if (!categorie || !Number.isInteger(identifiant) || identifiant <= 0) {
      return res.status(404).send('Fiche introuvable.');
    }

    const tableSlug = categorie.ficheSlug || categorieSlug;
    const donneesFiche = await model.getFicheDetaillee(tableSlug, identifiant);

    if (!donneesFiche) {
      return res.status(404).send('Élément introuvable.');
    }

    res.render('fiche-produit', {
      menu: getMenuCategories(),
      tableSlug,
      fiche: donneesFiche.fiche,
      elementsLies: donneesFiche.elementsLies,
      retourListeUrl: donneesFiche.retourListeUrl,
      activeSlug: donneesFiche.activeSlug
    });
  } catch (error) {
    next(error);
  }
}

async function afficherRecherche(req, res, next) {
  try {
    const filtres = {
      q: (req.query.q || '').trim(),
      type: req.query.type || 'all',
      echantillon: req.query.echantillon || '',
      cat_stratageme: req.query.cat_stratageme || '',
      faction: req.query.faction || '',
      penetration: req.query.penetration || ''
    };
    const resultats = await model.rechercher(filtres);

    res.render('recherche', {
      menu: getMenuCategories(),
      filtres,
      categoriesStratageme: resultats.categoriesStratageme,
      resultats: resultats.resultats
    });
  } catch (error) {
    next(error);
  }
}

async function afficherDestroyer(req, res, next) {
  try {
    const nomsDestroyer = await model.getNomsDestroyer();

    res.render('destroyer', {
      menu: getMenuCategories(),
      prefixes: nomsDestroyer.prefixes,
      suffixes: nomsDestroyer.suffixes
    });
  } catch (error) {
    next(error);
  }
}

async function afficherAdminBd(req, res, next) {
  try {
    const identifiantAModifier = Number(req.query.edit);
    let identifiantValide = null;
    if (Number.isInteger(identifiantAModifier) && identifiantAModifier > 0) {
      identifiantValide = identifiantAModifier;
    }

    const donneesAdmin = await model.getAdminData(req.query.table, identifiantValide);

    res.render('admin-db', {
      menu: getMenuCategories(),
      message: req.query.msg || null,
      messageType: req.query.type || 'success',
      tablesConfig: donneesAdmin.tablesConfig,
      activeTable: donneesAdmin.activeTable,
      currentConfig: donneesAdmin.currentConfig,
      rows: donneesAdmin.rows,
      editItem: donneesAdmin.editItem
    });
  } catch (error) {
    next(error);
  }
}

async function creerEntreeBd(req, res) {
  const { table } = req.params;
  const messageSucces = 'Enregistrement ajouté.';

  try {
    await model.createRow(table, req.body);
    // On encode les valeurs pour qu'elles passent correctement dans l'URL.
    res.redirect(
      `/admin/bd?table=${encodeURIComponent(table)}&msg=${encodeURIComponent(messageSucces)}`
    );
  } catch (error) {
    const message = encodeURIComponent(error.message);
    res.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${message}`);
  }
}

async function modifierEntreeBd(req, res) {
  const { table, id } = req.params;
  const messageSucces = 'Enregistrement mis à jour.';

  try {
    await model.updateRow(table, Number(id), req.body);
    res.redirect(
      `/admin/bd?table=${encodeURIComponent(table)}&msg=${encodeURIComponent(messageSucces)}`
    );
  } catch (error) {
    const message = encodeURIComponent(error.message);
    res.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${message}`);
  }
}

async function supprimerEntreeBd(req, res) {
  const { table, id } = req.params;
  const messageSucces = 'Enregistrement supprimé.';

  try {
    await model.deleteRow(table, Number(id));
    res.redirect(
      `/admin/bd?table=${encodeURIComponent(table)}&msg=${encodeURIComponent(messageSucces)}`
    );
  } catch (error) {
    const message = encodeURIComponent(error.message);
    res.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${message}`);
  }
}

module.exports = {
  afficherAccueil,
  afficherListe,
  afficherFiche,
  afficherRecherche,
  afficherDestroyer,
  afficherAdminBd,
  creerEntreeBd,
  modifierEntreeBd,
  supprimerEntreeBd
};
