const path = require('path');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;
const dbPath = path.join(__dirname, 'db', 'wiki_helldivers2.db');
const db = new sqlite3.Database(dbPath);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const CATEGORIES = {
  pack: { table: 'pack', label: 'Packs', groupe: 'catalogue' },
  stratageme: { table: 'stratageme', label: 'Stratagèmes', groupe: 'catalogue' },
  arme: { table: 'arme', label: 'Armes', groupe: 'catalogue' },
  equipement: { table: 'equipement', label: 'Équipements', groupe: 'catalogue' },
  amelioration: { table: 'amelioration', label: 'Améliorations', groupe: 'catalogue' },
  terminides: { table: 'ennemi', label: 'Terminides', groupe: 'faction', faction: 'Terminides', ficheSlug: 'ennemi' },
  automatons: { table: 'ennemi', label: 'Automatons', groupe: 'faction', faction: 'Automatons', ficheSlug: 'ennemi' },
  illuministes: { table: 'ennemi', label: 'Illuministes', groupe: 'faction', faction: 'Illuministes', ficheSlug: 'ennemi' },
  ennemi: { table: 'ennemi', label: 'Tous les ennemis', groupe: 'catalogue', ficheSlug: 'ennemi' }
};

function allAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function getAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function getMenuCategories() {
  return {
    catalogue: [
      { slug: 'pack', label: 'Pack' },
      { slug: 'stratageme', label: 'Stratagème' },
      { slug: 'arme', label: 'Armes' },
      { slug: 'equipement', label: 'Équipement' },
      { slug: 'amelioration', label: 'Améliorations' }
    ],
    factions: [
      { slug: 'terminides', label: 'Terminides' },
      { slug: 'automatons', label: 'Automatons' },
      { slug: 'illuministes', label: 'Illuministes' }
    ]
  };
}

function normaliserFiche(categorieSlug, row) {
  const stats = [];
  const typeReel = CATEGORIES[categorieSlug]?.ficheSlug || categorieSlug;

  if (typeReel === 'arme') {
    stats.push(
      { label: 'Catégorie', valeur: row.categorie_arme },
      { label: 'Dégâts', valeur: row.degats },
      { label: 'Cadence', valeur: row.cadence ? `${row.cadence} cps/min` : null },
      { label: 'Chargeur', valeur: row.capacite_chargeur },
      { label: 'Pénétration', valeur: row.penetration }
    );
  } else if (typeReel === 'ennemi') {
    stats.push(
      { label: 'Faction', valeur: row.faction },
      { label: 'Menace', valeur: row.niveau_menace },
      { label: 'Point faible', valeur: row.point_faible }
    );
  } else if (typeReel === 'equipement') {
    stats.push(
      { label: 'Type', valeur: row.type_equipement },
      { label: 'Passif', valeur: row.passif },
      { label: 'Bonus', valeur: row.valeur_bonus }
    );
  } else if (typeReel === 'pack') {
    stats.push(
      { label: 'Type de pack', valeur: row.type_pack },
      {
        label: 'Coût',
        valeur: row.prix_super_credits === 0 ? 'Gratuit' : `${row.prix_super_credits} Super-Crédits`
      }
    );
  } else if (typeReel === 'stratageme') {
    stats.push(
      { label: 'Catégorie', valeur: row.categorie_stratageme },
      { label: 'Code', valeur: row.code_entree },
      { label: 'Recharge', valeur: row.temps_recharge ? `${row.temps_recharge} s` : null },
      { label: 'Utilisations', valeur: row.utilisations_max }
    );
  } else if (typeReel === 'amelioration') {
    stats.push(
      { label: 'Module', valeur: row.module_vaisseau },
      { label: 'Échantillons communs', valeur: row.cout_echantillons_communs },
      { label: 'Échantillons rares', valeur: row.cout_echantillons_rares },
      { label: 'Super échantillons', valeur: row.cout_echantillons_super },
      { label: 'Effet', valeur: row.effet }
    );
  }

  return {
    id: row.id,
    nom: row.nom,
    description: row.description || 'Aucune description disponible.',
    image: row.image || null,
    stats: stats.filter((s) => s.valeur !== null && s.valeur !== undefined && s.valeur !== '')
  };
}

// 1. Page d'accueil : menu catégories à gauche + pack mis en avant à droite
app.get('/', async (req, res, next) => {
  try {
    const menu = getMenuCategories();
    const packMisEnAvant = await getAsync('SELECT * FROM pack ORDER BY id DESC LIMIT 1');
    res.render('accueil', {
      menu,
      activeSlug: null,
      packMisEnAvant
    });
  } catch (err) {
    next(err);
  }
});

// 2. Page intermédiaire : liste des éléments d'une catégorie ou d'une faction
app.get('/liste/:categorie', async (req, res, next) => {
  try {
    const slug = req.params.categorie.toLowerCase();
    const cfg = CATEGORIES[slug];

    if (!cfg) {
      return res.status(404).send('Catégorie introuvable.');
    }

    const menu = getMenuCategories();
    let rows = [];

    if (cfg.faction) {
      rows = await allAsync(
        `SELECT * FROM ${cfg.table} WHERE LOWER(faction) = LOWER(?) ORDER BY id ASC`,
        [cfg.faction]
      );
    } else {
      rows = await allAsync(`SELECT * FROM ${cfg.table} ORDER BY id ASC`);
    }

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
      activeSlug: slug,
      titre: cfg.label,
      items
    });
  } catch (err) {
    next(err);
  }
});

// 3. Page produit : fiche détaillée d'un élément
app.get('/fiche/:categorie/:id', async (req, res, next) => {
  try {
    const categorie = req.params.categorie.toLowerCase();
    const id = Number(req.params.id);
    const cfg = CATEGORIES[categorie];

    if (!cfg || !Number.isInteger(id) || id <= 0) {
      return res.status(404).send('Fiche introuvable.');
    }

    const menu = getMenuCategories();
    const row = await getAsync(`SELECT * FROM ${cfg.table} WHERE id = ?`, [id]);

    if (!row) {
      return res.status(404).send('Élément introuvable dans cette catégorie.');
    }

    const fiche = normaliserFiche(categorie, row);
    let elementsLies = [];
    let retourListeUrl = `/liste/${categorie}`;

    if (categorie === 'ennemi' && row.faction) {
      retourListeUrl = `/liste/${row.faction.toLowerCase()}`;
    }

    if (categorie === 'pack') {
      const armes = await allAsync(
        `SELECT a.id, a.nom FROM arme a
         INNER JOIN pack_arme pa ON pa.arme_id = a.id
         WHERE pa.pack_id = ?`,
        [id]
      );
      const equipements = await allAsync(
        `SELECT e.id, e.nom FROM equipement e
         INNER JOIN pack_equipement pe ON pe.equipement_id = e.id
         WHERE pe.pack_id = ?`,
        [id]
      );
      elementsLies = [
        ...armes.map((a) => ({ label: `Arme : ${a.nom}`, url: `/fiche/arme/${a.id}` })),
        ...equipements.map((e) => ({ label: `Équipement : ${e.nom}`, url: `/fiche/equipement/${e.id}` }))
      ];
    }

    res.render('fiche-produit', {
      menu,
      activeSlug: categorie === 'ennemi' && row.faction ? row.faction.toLowerCase() : categorie,
      fiche,
      elementsLies,
      retourListeUrl
    });
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Erreur interne du serveur.');
});

app.listen(PORT, () => {
  console.log(`Wiki Helldivers 2 lancé sur http://localhost:${PORT}`);
});