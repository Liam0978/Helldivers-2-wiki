const { allAsync, getAsync, runAsync } = require('../db/database');
const { formatImagePath } = require('../config/categories');

// Les fiches n'affichent pas les statistiques sans valeur.
const stat = (label, valeur, isCode = false) => {
  const valeurPresente =
    valeur !== null &&
    valeur !== undefined &&
    valeur !== '';

  return valeurPresente ? { label, valeur, isCode } : null;
};

const BADGES_ECHANTILLONS = {
  1: 'badge-commun',
  2: 'badge-rare',
  3: 'badge-super'
};

// 1. ACCUEIL : dernier pack + compteurs par table
async function getDonneesAccueil() {
  const packMisEnAvant = await getAsync('SELECT * FROM pack ORDER BY id DESC LIMIT 1');
  const armes = await getAsync('SELECT COUNT(*) AS total FROM arme');
  const stratagemes = await getAsync('SELECT COUNT(*) AS total FROM stratageme');
  const equipements = await getAsync('SELECT COUNT(*) AS total FROM equipement');
  const ameliorations = await getAsync('SELECT COUNT(*) AS total FROM amelioration');
  const packs = await getAsync('SELECT COUNT(*) AS total FROM pack');
  const ennemis = await getAsync('SELECT COUNT(*) AS total FROM ennemi');

  return {
    packMisEnAvant,
    statsGlobales: {
      armes: armes.total,
      stratagemes: stratagemes.total,
      equipements: equipements.total,
      ameliorations: ameliorations.total,
      packs: packs.total,
      ennemis: ennemis.total
    }
  };
}

// 2. LISTES PAR CATÉGORIE
async function getListeParCategorie(slug, cfg) {
  if (slug === 'arme') {
    const rows = await allAsync(`
      SELECT a.*, ta.nom AS type_nom, ta.emplacement
      FROM arme a
      LEFT JOIN type_arme ta ON ta.id = a.id_type_arme
      ORDER BY a.id
    `);

    return rows.map((arme) => {
      const meta = [];

      if (arme.emplacement) {
        meta.push({ texte: arme.emplacement });
      }
      if (arme.degats) {
        meta.push({ texte: `${arme.degats} dégâts` });
      }
      if (arme.penetration_blindage) {
        meta.push({
          texte: `Pén. ${arme.penetration_blindage}`,
          classe: 'badge-yellow'
        });
      }

      return {
        id: arme.id,
        nom: arme.nom,
        description: arme.description || '',
        badge: arme.type_nom,
        url: `/fiche/arme/${arme.id}`,
        meta
      };
    });
  }

  if (slug === 'stratageme') {
    const rows = await allAsync(`
      SELECT s.*, ts.nom AS type_nom
      FROM stratageme s
      LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme
      ORDER BY s.id
    `);

    return rows.map((stratageme) => {
      const meta = [];

      if (stratageme.combinaison) {
        meta.push({
          texte: stratageme.combinaison,
          classe: 'badge-yellow'
        });
      }
      if (stratageme.temps_recharge) {
        meta.push({ texte: `${stratageme.temps_recharge}s` });
      }

      return {
        id: stratageme.id,
        nom: stratageme.nom,
        description: stratageme.description || '',
        badge: stratageme.type_nom,
        url: `/fiche/stratageme/${stratageme.id}`,
        meta
      };
    });
  }

  if (slug === 'amelioration') {
    const rows = await allAsync('SELECT * FROM amelioration ORDER BY niveau_tier, id');
    const couts = await allAsync(
      'SELECT c.id_amelioration, c.quantite, te.id AS id_type, te.nom FROM couter c JOIN type_echantillon te ON te.id = c.id_type_echantillon ORDER BY te.id'
    );
    return rows.map((amelioration) => {
      const meta = [];
      const coutsAmelioration = couts.filter(
        (cout) => cout.id_amelioration === amelioration.id
      );

      for (const cout of coutsAmelioration) {
        meta.push({
          texte: `${cout.quantite} ${cout.nom}`,
          classe: BADGES_ECHANTILLONS[cout.id_type] || 'badge-commun'
        });
      }

      let badge = `Tier ${amelioration.niveau_tier}`;
      if (amelioration.branche) {
        badge = `${amelioration.branche} (Tier ${amelioration.niveau_tier})`;
      }

      return {
        id: amelioration.id,
        nom: amelioration.nom,
        description: amelioration.description_effet || '',
        url: `/fiche/amelioration/${amelioration.id}`,
        badge,
        meta
      };
    });
  }

  if (slug === 'equipement') {
    const rows = await allAsync(`
      SELECT e.*, te.nom AS type_nom
      FROM equipement e
      LEFT JOIN type_equipement te ON te.id = e.id_type_equipement
      ORDER BY e.id
    `);

    return rows.map((equipement) => {
      const meta = [];

      if (equipement.effets) {
        meta.push({
          texte: equipement.effets,
          classe: 'badge-yellow'
        });
      }
      if (equipement.resistance) {
        meta.push({ texte: `Armure ${equipement.resistance}` });
      }

      return {
        id: equipement.id,
        nom: equipement.nom,
        description: equipement.description || '',
        badge: equipement.type_nom,
        url: `/fiche/equipement/${equipement.id}`,
        meta
      };
    });
  }

  if (slug === 'pack') {
    const rows = await allAsync('SELECT * FROM pack ORDER BY id');

    return rows.map((pack) => {
      const meta = [{ texte: pack.type_pack, classe: 'badge-yellow' }];

      if (pack.date_sortie) {
        meta.push({ texte: pack.date_sortie });
      }

      return {
        id: pack.id,
        nom: pack.nom,
        description: pack.description || '',
        url: `/fiche/pack/${pack.id}`,
        badge: pack.prix === 0 ? 'Gratuit' : `${pack.prix} SC`,
        meta
      };
    });
  }

  if (slug === 'ennemi') {
    let sql = `
      SELECT en.*, f.nom AS faction_nom, te.nom AS type_nom
      FROM ennemi en
      JOIN faction f ON f.id = en.id_faction
      LEFT JOIN type_ennemi te ON te.id = en.id_type_ennemi
    `;
    const params = [];

    if (cfg.faction) {
      sql += ' WHERE LOWER(f.nom) = LOWER(?)';
      params.push(cfg.faction);
    }

    sql += ' ORDER BY en.id';
    const rows = await allAsync(sql, params);

    return rows.map((ennemi) => {
      const meta = [];

      if (ennemi.type_nom) {
        meta.push({ texte: ennemi.type_nom });
      }
      if (ennemi.blindage) {
        meta.push({
          texte: `Blindage : ${ennemi.blindage}`,
          classe: 'badge-yellow'
        });
      }
      if (ennemi.pv) {
        meta.push({ texte: `${ennemi.pv} PV` });
      }

      return {
        id: ennemi.id,
        nom: ennemi.nom,
        description: ennemi.description || '',
        badge: ennemi.faction_nom,
        url: `/fiche/ennemi/${ennemi.id}`,
        meta
      };
    });
  }

  return [];
}

// 3. FICHE DÉTAILLÉE + ÉLÉMENTS LIÉS (relations N-N)
async function getFicheDetaillee(categorie, id) {
  let fiche = null;
  let elementsLies = [];
  let retourListeUrl = `/liste/${categorie}`;
  let activeSlug = categorie;

  if (categorie === 'arme') {
    const r = await getAsync('SELECT a.*, ta.nom AS type_nom, ta.emplacement, ta.sous_categorie FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme WHERE a.id = ?', [id]);
    if (!r) return null;
    fiche = {
      id: r.id, nom: r.nom, description: r.description || 'Aucune description disponible.', image: formatImagePath(r.image),
      stats: [
        stat('Type d’arme', r.type_nom), stat('Emplacement', r.emplacement), stat('Sous-catégorie', r.sous_categorie),
        stat('Dégâts / Durables', r.degats !== null ? `${r.degats} (${r.degats_durables ?? 0} durables)` : null),
        stat('Pénétration blindage', r.penetration_blindage), stat('Cadence de tir', r.cadence_tir && `${r.cadence_tir} cps/min`),
        stat('Recul', r.recul), stat('Chargeur / Réserve', `${r.capacite_chargeur ?? 'Illimité'} × ${r.nb_chargeurs ?? 0}`),
        stat('Modes de tir', r.modes_tir), stat('Effets', r.effets), stat('Obtention', r.condition_obtention)
      ].filter(Boolean)
    };
    const packs = await allAsync('SELECT p.id, p.nom, aa.medailles FROM pack p JOIN avoir_arme aa ON aa.id_pack = p.id WHERE aa.id_arme = ?', [id]);
    elementsLies = packs.map((p) => ({ label: `Obligation de guerre : ${p.nom} (${p.medailles} médailles)`, url: `/fiche/pack/${p.id}` }));
  } else if (categorie === 'stratageme') {
    const r = await getAsync('SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme WHERE s.id = ?', [id]);
    if (!r) return null;
    fiche = {
      id: r.id, nom: r.nom, description: r.description || 'Aucune description disponible.', image: formatImagePath(r.icone),
      stats: [
        stat('Catégorie', r.type_nom), stat('Combinaison', r.combinaison, true),
        stat('Temps d’appel', r.temps_appel && `${r.temps_appel} s`), stat('Temps de recharge', r.temps_recharge && `${r.temps_recharge} s`),
        stat('Utilisations', r.nb_utilisations ?? 'Illimité'), stat('Coût réquisition', r.cout_requisition !== null ? `${r.cout_requisition} R` : null),
        stat('Niveau requis', r.niveau_deblocage), stat('Obtention', r.condition_obtention)
      ].filter(Boolean)
    };
    const packs = await allAsync('SELECT p.id, p.nom, ast.medailles FROM pack p JOIN avoir_stratageme ast ON ast.id_pack = p.id WHERE ast.id_stratageme = ?', [id]);
    elementsLies = packs.map((p) => ({ label: `Obligation de guerre : ${p.nom} (${p.medailles} médailles)`, url: `/fiche/pack/${p.id}` }));
  } else if (categorie === 'equipement') {
    const r = await getAsync('SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement WHERE e.id = ?', [id]);
    if (!r) return null;
    fiche = {
      id: r.id, nom: r.nom, description: r.description || 'Aucune description disponible.', image: formatImagePath(r.image),
      stats: [
        stat('Type d’équipement', r.type_nom), stat('Indice d’armure', r.resistance), stat('Vitesse', r.vitesse),
        stat('Régén. endurance', r.regen_endurance), stat('Passif', r.effets),
        stat('Prix Super-Boutique', r.prix_supercredit && `${r.prix_supercredit} SC`), stat('Obtention', r.condition_obtention)
      ].filter(Boolean)
    };
    const packs = await allAsync('SELECT p.id, p.nom, ae.medailles FROM pack p JOIN avoir_equipement ae ON ae.id_pack = p.id WHERE ae.id_equipement = ?', [id]);
    elementsLies = packs.map((p) => ({ label: `Obligation de guerre : ${p.nom} (${p.medailles} médailles)`, url: `/fiche/pack/${p.id}` }));
  } else if (categorie === 'amelioration') {
    const r = await getAsync('SELECT * FROM amelioration WHERE id = ?', [id]);
    if (!r) return null;
    const couts = await allAsync('SELECT c.quantite, te.nom FROM couter c JOIN type_echantillon te ON te.id = c.id_type_echantillon WHERE c.id_amelioration = ? ORDER BY te.id', [id]);
    const stats = [
      stat('Module / Branche', r.branche),
      stat('Niveau (Tier)', `Tier ${r.niveau_tier}`),
      stat('Coût réquisition', `${r.cout_requisition} R`)
    ];

    for (const cout of couts) {
      stats.push(stat(cout.nom, `${cout.quantite}`));
    }

    fiche = {
      id: r.id, nom: r.nom, description: r.description_effet || 'Aucune description disponible.', image: formatImagePath(r.image),
      stats: stats.filter(Boolean)
    };
  } else if (categorie === 'ennemi') {
    const r = await getAsync('SELECT en.*, f.nom AS faction_nom, te.nom AS type_nom FROM ennemi en JOIN faction f ON f.id = en.id_faction LEFT JOIN type_ennemi te ON te.id = en.id_type_ennemi WHERE en.id = ?', [id]);
    if (!r) return null;
    if (r.faction_nom) { activeSlug = r.faction_nom.toLowerCase(); retourListeUrl = `/liste/${activeSlug}`; }
    fiche = {
      id: r.id, nom: r.nom, description: r.description || 'Aucune description disponible.', image: formatImagePath(r.image),
      stats: [
        stat('Faction', r.faction_nom), stat('Classe', r.type_nom), stat('Blindage', r.blindage),
        stat('Points de vie', r.pv && `${r.pv} PV`), stat('Dégâts', r.degats), stat('Vitesse', r.vitesse && `${r.vitesse} m/s`),
        stat('Points faibles', r.points_faibles), stat('Capacités spéciales', r.capacites_speciales)
      ].filter(Boolean)
    };
  } else if (categorie === 'pack') {
    const r = await getAsync('SELECT * FROM pack WHERE id = ?', [id]);
    if (!r) return null;
    fiche = {
      id: r.id, nom: r.nom, description: r.description || 'Aucune description disponible.', image: formatImagePath(r.image),
      stats: [stat('Type de pack', r.type_pack), stat('Coût', r.prix === 0 ? 'Gratuit' : `${r.prix} Super-Crédits`), stat('Date de sortie', r.date_sortie)].filter(Boolean)
    };
    const armes = await allAsync(
      'SELECT a.id, a.nom, aa.medailles FROM arme a JOIN avoir_arme aa ON aa.id_arme = a.id WHERE aa.id_pack = ?',
      [id]
    );
    const equipements = await allAsync(
      'SELECT e.id, e.nom, ae.medailles FROM equipement e JOIN avoir_equipement ae ON ae.id_equipement = e.id WHERE ae.id_pack = ?',
      [id]
    );
    const stratagemes = await allAsync(
      'SELECT s.id, s.nom, ast.medailles FROM stratageme s JOIN avoir_stratageme ast ON ast.id_stratageme = s.id WHERE ast.id_pack = ?',
      [id]
    );

    for (const arme of armes) {
      elementsLies.push({
        label: `Arme : ${arme.nom} (${arme.medailles} médailles)`,
        url: `/fiche/arme/${arme.id}`
      });
    }

    for (const equipement of equipements) {
      elementsLies.push({
        label: `Équipement : ${equipement.nom} (${equipement.medailles} médailles)`,
        url: `/fiche/equipement/${equipement.id}`
      });
    }

    for (const stratageme of stratagemes) {
      elementsLies.push({
        label: `Stratagème : ${stratageme.nom} (${stratageme.medailles} médailles)`,
        url: `/fiche/stratageme/${stratageme.id}`
      });
    }
  }

  return { fiche, elementsLies, retourListeUrl, activeSlug };
}

// 4. RECHERCHE MULTI-CRITÈRES
async function rechercher(filtres) {
  const typesStratageme = await allAsync('SELECT nom FROM type_stratageme ORDER BY id');
  const armes = await allAsync(
    'SELECT a.*, ta.nom AS type_nom FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme'
  );
  const stratagemes = await allAsync(
    'SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme'
  );
  const ameliorations = await allAsync('SELECT * FROM amelioration');
  const coutsAmeliorations = await allAsync(
    'SELECT c.id_amelioration, c.id_type_echantillon, c.quantite, te.nom FROM couter c JOIN type_echantillon te ON te.id = c.id_type_echantillon ORDER BY te.id'
  );
  const equipements = await allAsync(
    'SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement'
  );
  const packs = await allAsync('SELECT * FROM pack');
  const ennemis = await allAsync(
    'SELECT en.*, f.nom AS faction_nom FROM ennemi en JOIN faction f ON f.id = en.id_faction'
  );

  const texteRecherche = filtres.q.toLowerCase();
  const echantillonId = {
    communs: 1,
    rares: 2,
    super: 3
  }[filtres.echantillon];
  const reglesPenetration = {
    'Légère': {
      arme: (penetration) => penetration <= 2,
      ennemi: /sans blindage|léger/i
    },
    'Moyenne': {
      arme: (penetration) => penetration === 3,
      ennemi: /moyen/i
    },
    'Lourde': {
      arme: (penetration) => penetration === 4,
      ennemi: /lourd/i
    },
    'Anti-char': {
      arme: (penetration) => penetration >= 5,
      ennemi: /anti-?char/i
    }
  }[filtres.penetration];

  // Chaque type est converti au même format avant d'appliquer les filtres.
  const resultatsArmes = armes.map((arme) => ({
    type: 'arme',
    categorieLabel: 'Arme',
    nom: arme.nom,
    description: arme.description || '',
    url: `/fiche/arme/${arme.id}`,
    penArme: arme.penetration_blindage,
    badges: [
      arme.type_nom && { texte: arme.type_nom },
      arme.degats && { texte: `${arme.degats} dégâts` }
    ].filter(Boolean)
  }));

  const resultatsStratagemes = stratagemes.map((stratageme) => ({
    type: 'stratageme',
    categorieLabel: 'Stratagème',
    nom: stratageme.nom,
    description: stratageme.description || '',
    url: `/fiche/stratageme/${stratageme.id}`,
    catStratageme: stratageme.type_nom,
    badges: [
      stratageme.type_nom && { texte: stratageme.type_nom },
      stratageme.combinaison && {
        texte: stratageme.combinaison,
        classe: 'badge-yellow'
      }
    ].filter(Boolean)
  }));

  const resultatsAmeliorations = ameliorations.map((amelioration) => {
    const coutsAmelioration = coutsAmeliorations.filter(
      (cout) => cout.id_amelioration === amelioration.id
    );

    return {
      type: 'amelioration',
      categorieLabel: 'Amélioration',
      nom: amelioration.nom,
      description: amelioration.description_effet || '',
      url: `/fiche/amelioration/${amelioration.id}`,
      echIds: coutsAmelioration
        .filter((cout) => cout.quantite > 0)
        .map((cout) => cout.id_type_echantillon),
      badges: coutsAmelioration.map((cout) => ({
        texte: `${cout.quantite} ${cout.nom}`,
        classe: BADGES_ECHANTILLONS[cout.id_type_echantillon] || 'badge-commun'
      }))
    };
  });

  const resultatsEquipements = equipements.map((equipement) => ({
    type: 'equipement',
    categorieLabel: 'Équipement',
    nom: equipement.nom,
    description: equipement.description || '',
    url: `/fiche/equipement/${equipement.id}`,
    badges: [
      equipement.type_nom && { texte: equipement.type_nom },
      equipement.effets && {
        texte: equipement.effets,
        classe: 'badge-yellow'
      }
    ].filter(Boolean)
  }));

  const resultatsPacks = packs.map((pack) => ({
    type: 'pack',
    categorieLabel: 'Obligation de guerre',
    nom: pack.nom,
    description: pack.description || '',
    url: `/fiche/pack/${pack.id}`,
    badges: [
      {
        texte: pack.prix === 0 ? 'Gratuit' : `${pack.prix} SC`,
        classe: 'badge-yellow'
      }
    ]
  }));

  const resultatsEnnemis = ennemis.map((ennemi) => ({
    type: 'ennemi',
    categorieLabel: 'Ennemi',
    nom: ennemi.nom,
    description: ennemi.description || '',
    url: `/fiche/ennemi/${ennemi.id}`,
    faction: ennemi.faction_nom,
    blindage: ennemi.blindage || '',
    badges: [
      { texte: ennemi.faction_nom },
      ennemi.blindage && {
        texte: `Blindage : ${ennemi.blindage}`,
        classe: 'badge-yellow'
      }
    ].filter(Boolean)
  }));

  // L'ordre des catégories ici détermine aussi l'ordre des résultats affichés.
  const tousLesResultats = resultatsArmes.concat(
    resultatsStratagemes,
    resultatsAmeliorations,
    resultatsEquipements,
    resultatsPacks,
    resultatsEnnemis
  );

  // Un résultat doit satisfaire chacun des filtres sélectionnés.
  const resultats = tousLesResultats.filter((resultat) => {
    if (filtres.type !== 'all' && resultat.type !== filtres.type) {
      return false;
    }

    const texteElement = `${resultat.nom} ${resultat.description}`.toLowerCase();
    if (texteRecherche && !texteElement.includes(texteRecherche)) {
      return false;
    }

    if (
      echantillonId &&
      !(resultat.echIds && resultat.echIds.includes(echantillonId))
    ) {
      return false;
    }

    if (
      filtres.cat_stratageme &&
      resultat.catStratageme !== filtres.cat_stratageme
    ) {
      return false;
    }

    if (filtres.faction && resultat.faction !== filtres.faction) {
      return false;
    }

    if (reglesPenetration) {
      if (resultat.type === 'arme') {
        return (
          Number.isFinite(resultat.penArme) &&
          reglesPenetration.arme(resultat.penArme)
        );
      }

      return (
        resultat.type === 'ennemi' &&
        reglesPenetration.ennemi.test(resultat.blindage)
      );
    }

    return true;
  });

  return {
    categoriesStratageme: typesStratageme.map((type) => type.nom),
    resultats
  };
}

// 5. NOMS DE DESTROYER
async function getNomsDestroyer() {
  const prefixes = await allAsync('SELECT libelle FROM prefixe_navire ORDER BY id');
  const suffixes = await allAsync('SELECT libelle FROM suffixe_navire ORDER BY id');
  return { prefixes: prefixes.map((p) => p.libelle), suffixes: suffixes.map((s) => s.libelle) };
}

// 6. ADMINISTRATION CRUD (/admin/bd)
function f(name, label, type = 'text', extra = {}) {
  return { name, label, type, ...extra };
}

async function getTablesAdminConfig() {
  const typesArme = await allAsync('SELECT id, nom FROM type_arme ORDER BY id');
  const typesStrat = await allAsync('SELECT id, nom FROM type_stratageme ORDER BY id');
  const typesEquip = await allAsync('SELECT id, nom FROM type_equipement ORDER BY id');
  const factions = await allAsync('SELECT id, nom FROM faction ORDER BY id');
  const typesEnnemi = await allAsync('SELECT id, nom FROM type_ennemi ORDER BY id');
  const opts = (list) =>
    list.map((row) => ({
      value: row.id,
      label: `${row.id} — ${row.nom}`
    }));

  return {
    arme: {
      label: 'Armes',
      columns: [
        f('nom', 'Nom'),
        f('degats', 'Dégâts'),
        f('penetration_blindage', 'Pén.')
      ],
      fields: [
        f('nom', 'Nom', 'text', { required: true }),
        f('id_type_arme', 'Type d’arme', 'select', {
          options: opts(typesArme),
          required: true
        }),
        f('degats', 'Dégâts', 'number'),
        f('penetration_blindage', 'Pénétration', 'number'),
        f('cadence_tir', 'Cadence', 'number'),
        f('capacite_chargeur', 'Chargeur', 'number'),
        f('modes_tir', 'Modes de tir'),
        f('condition_obtention', 'Obtention'),
        f('image', 'Image'),
        f('description', 'Description', 'textarea')
      ]
    },
    stratageme: {
      label: 'Stratagèmes',
      columns: [
        f('nom', 'Nom'),
        f('combinaison', 'Combinaison'),
        f('temps_recharge', 'Recharge (s)')
      ],
      fields: [
        f('nom', 'Nom', 'text', { required: true }),
        f('id_type_stratageme', 'Type', 'select', {
          options: opts(typesStrat),
          required: true
        }),
        f('combinaison', 'Combinaison', 'text', {
          required: true,
          placeholder: 'Haut, Droite, Bas'
        }),
        f('temps_appel', 'Appel (s)', 'number'),
        f('temps_recharge', 'Recharge (s)', 'number'),
        f('cout_requisition', 'Coût R', 'number'),
        f('condition_obtention', 'Obtention'),
        f('icone', 'Icône'),
        f('description', 'Description', 'textarea')
      ]
    },
    equipement: {
      label: 'Équipements',
      columns: [
        f('nom', 'Nom'),
        f('resistance', 'Armure'),
        f('effets', 'Passif')
      ],
      fields: [
        f('nom', 'Nom', 'text', { required: true }),
        f('id_type_equipement', 'Type', 'select', {
          options: opts(typesEquip),
          required: true
        }),
        f('resistance', 'Armure', 'number'),
        f('vitesse', 'Vitesse', 'number'),
        f('regen_endurance', 'Endurance', 'number'),
        f('effets', 'Passif'),
        f('condition_obtention', 'Obtention'),
        f('image', 'Image'),
        f('description', 'Description', 'textarea')
      ]
    },
    amelioration: {
      label: 'Améliorations',
      columns: [
        f('nom', 'Nom'),
        f('branche', 'Branche'),
        f('niveau_tier', 'Tier'),
        f('cout_requisition', 'Coût R')
      ],
      fields: [
        f('nom', 'Nom', 'text', { required: true }),
        f('branche', 'Branche'),
        f('niveau_tier', 'Tier', 'number', { required: true }),
        f('cout_requisition', 'Coût R', 'number', { required: true }),
        f('image', 'Image'),
        f('description_effet', 'Effet', 'textarea')
      ]
    },
    pack: {
      label: 'Packs',
      columns: [
        f('nom', 'Nom'),
        f('type_pack', 'Type'),
        f('prix', 'Prix (SC)')
      ],
      fields: [
        f('nom', 'Nom', 'text', { required: true }),
        f('type_pack', 'Type', 'select', {
          options: ['Standard', 'Premium'],
          required: true
        }),
        f('prix', 'Prix (SC)', 'number', { required: true }),
        f('date_sortie', 'Date de sortie', 'text', {
          placeholder: '2024-02-08'
        }),
        f('image', 'Image'),
        f('description', 'Description', 'textarea')
      ]
    },
    ennemi: {
      label: 'Ennemis',
      columns: [
        f('nom', 'Nom'),
        f('blindage', 'Blindage'),
        f('pv', 'PV')
      ],
      fields: [
        f('nom', 'Nom', 'text', { required: true }),
        f('id_faction', 'Faction', 'select', {
          options: opts(factions),
          required: true
        }),
        f('id_type_ennemi', 'Type', 'select', {
          options: opts(typesEnnemi),
          required: true
        }),
        f('blindage', 'Blindage', 'text', { placeholder: 'Lourd (4)' }),
        f('pv', 'PV', 'number'),
        f('degats', 'Dégâts', 'number'),
        f('points_faibles', 'Points faibles'),
        f('capacites_speciales', 'Capacités'),
        f('image', 'Image'),
        f('description', 'Description', 'textarea')
      ]
    }
  };
}

function extraireValeurs(config, body) {
  // Seuls les champs déclarés dans la configuration peuvent être écrits en base.
  const cols = config.fields.map((field) => field.name);
  const vals = config.fields.map((field) => {
    const raw = body[field.name];
    if (raw === undefined || raw === '') return field.type === 'number' && field.required ? 0 : null;
    return field.type === 'number' || field.name.startsWith('id_') ? Number(raw) : raw.trim();
  });
  return { cols, vals };
}

async function getAdminData(table, editId) {
  const tablesConfig = await getTablesAdminConfig();
  const activeTable = tablesConfig[table] ? table : 'arme';
  const rows = await allAsync(`SELECT * FROM ${activeTable} ORDER BY id DESC`);
  let editItem = null;

  if (editId) {
    editItem = await getAsync(`SELECT * FROM ${activeTable} WHERE id = ?`, [editId]);
  }

  return { tablesConfig, activeTable, currentConfig: tablesConfig[activeTable], rows, editItem };
}

async function createRow(table, body) {
  const config = (await getTablesAdminConfig())[table];
  if (!config) throw new Error('Table invalide.');
  const { cols, vals } = extraireValeurs(config, body);
  await runAsync(`INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`, vals);
}

async function updateRow(table, id, body) {
  const config = (await getTablesAdminConfig())[table];
  if (!config) throw new Error('Table invalide.');
  const { cols, vals } = extraireValeurs(config, body);
  vals.push(id);
  await runAsync(`UPDATE ${table} SET ${cols.map((col) => `${col} = ?`).join(', ')} WHERE id = ?`, vals);
}

async function deleteRow(table, id) {
  if (!(await getTablesAdminConfig())[table]) throw new Error('Table invalide.');
  await runAsync(`DELETE FROM ${table} WHERE id = ?`, [id]);
}

module.exports = { getDonneesAccueil, getListeParCategorie, getFicheDetaillee, rechercher, getNomsDestroyer, getAdminData, createRow, updateRow, deleteRow };