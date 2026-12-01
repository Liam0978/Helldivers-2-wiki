const { allAsync, getAsync, runAsync } = require('../db/database');
const { formatImagePath } = require('../config/categories');

const stat = (label, valeur, isCode = false) =>
  valeur !== null && valeur !== undefined && valeur !== '' ? { label, valeur, isCode } : null;

const ECH_BADGES = { 1: 'badge-commun', 2: 'badge-rare', 3: 'badge-super' };

// 1. ACCUEIL : dernier pack + compteurs par table
async function getDonneesAccueil() {
  const tables = ['arme', 'stratageme', 'equipement', 'amelioration', 'pack', 'ennemi'];
  const [packMisEnAvant, ...counts] = await Promise.all([
    getAsync('SELECT * FROM pack ORDER BY id DESC LIMIT 1'),
    ...tables.map((t) => getAsync(`SELECT COUNT(*) AS total FROM ${t}`))
  ]);

  return {
    packMisEnAvant,
    statsGlobales: {
      armes: counts[0].total,
      stratagemes: counts[1].total,
      equipements: counts[2].total,
      ameliorations: counts[3].total,
      packs: counts[4].total,
      ennemis: counts[5].total
    }
  };
}

// 2. LISTES PAR CATÉGORIE
async function getListeParCategorie(slug, cfg) {
  if (slug === 'arme') {
    const rows = await allAsync('SELECT a.*, ta.nom AS type_nom, ta.emplacement FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme ORDER BY a.id');
    return rows.map((r) => ({
      id: r.id, nom: r.nom, description: r.description || '', badge: r.type_nom, url: `/fiche/arme/${r.id}`,
      meta: [r.emplacement && { texte: r.emplacement }, r.degats && { texte: `${r.degats} dégâts` }, r.penetration_blindage && { texte: `Pén. ${r.penetration_blindage}`, classe: 'badge-yellow' }].filter(Boolean)
    }));
  }

  if (slug === 'stratageme') {
    const rows = await allAsync('SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme ORDER BY s.id');
    return rows.map((r) => ({
      id: r.id, nom: r.nom, description: r.description || '', badge: r.type_nom, url: `/fiche/stratageme/${r.id}`,
      meta: [r.combinaison && { texte: r.combinaison, classe: 'badge-yellow' }, r.temps_recharge && { texte: `${r.temps_recharge}s` }].filter(Boolean)
    }));
  }

  if (slug === 'amelioration') {
    const [rows, couts] = await Promise.all([
      allAsync('SELECT * FROM amelioration ORDER BY niveau_tier, id'),
      allAsync('SELECT c.id_amelioration, c.quantite, te.id AS id_type, te.nom FROM couter c JOIN type_echantillon te ON te.id = c.id_type_echantillon ORDER BY te.id')
    ]);
    return rows.map((r) => ({
      id: r.id, nom: r.nom, description: r.description_effet || '', url: `/fiche/amelioration/${r.id}`,
      badge: r.branche ? `${r.branche} (Tier ${r.niveau_tier})` : `Tier ${r.niveau_tier}`,
      meta: couts.filter((c) => c.id_amelioration === r.id).map((c) => ({ texte: `${c.quantite} ${c.nom}`, classe: ECH_BADGES[c.id_type] || 'badge-commun' }))
    }));
  }

  if (slug === 'equipement') {
    const rows = await allAsync('SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement ORDER BY e.id');
    return rows.map((r) => ({
      id: r.id, nom: r.nom, description: r.description || '', badge: r.type_nom, url: `/fiche/equipement/${r.id}`,
      meta: [r.effets && { texte: r.effets, classe: 'badge-yellow' }, r.resistance && { texte: `Armure ${r.resistance}` }].filter(Boolean)
    }));
  }

  if (slug === 'pack') {
    const rows = await allAsync('SELECT * FROM pack ORDER BY id');
    return rows.map((r) => ({
      id: r.id, nom: r.nom, description: r.description || '', url: `/fiche/pack/${r.id}`,
      badge: r.prix === 0 ? 'Gratuit' : `${r.prix} SC`,
      meta: [{ texte: r.type_pack, classe: 'badge-yellow' }, r.date_sortie && { texte: r.date_sortie }].filter(Boolean)
    }));
  }

  if (slug === 'ennemi') {
    const sql = `SELECT en.*, f.nom AS faction_nom, te.nom AS type_nom FROM ennemi en JOIN faction f ON f.id = en.id_faction LEFT JOIN type_ennemi te ON te.id = en.id_type_ennemi ${cfg.faction ? 'WHERE LOWER(f.nom) = LOWER(?)' : ''} ORDER BY en.id`;
    const rows = await allAsync(sql, cfg.faction ? [cfg.faction] : []);
    return rows.map((r) => ({
      id: r.id, nom: r.nom, description: r.description || '', badge: r.faction_nom, url: `/fiche/ennemi/${r.id}`,
      meta: [r.type_nom && { texte: r.type_nom }, r.blindage && { texte: `Blindage : ${r.blindage}`, classe: 'badge-yellow' }, r.pv && { texte: `${r.pv} PV` }].filter(Boolean)
    }));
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
    fiche = {
      id: r.id, nom: r.nom, description: r.description_effet || 'Aucune description disponible.', image: formatImagePath(r.image),
      stats: [stat('Module / Branche', r.branche), stat('Niveau (Tier)', `Tier ${r.niveau_tier}`), stat('Coût réquisition', `${r.cout_requisition} R`), ...couts.map((c) => stat(c.nom, `${c.quantite}`))].filter(Boolean)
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
    const [armes, equips, strats] = await Promise.all([
      allAsync('SELECT a.id, a.nom, aa.medailles FROM arme a JOIN avoir_arme aa ON aa.id_arme = a.id WHERE aa.id_pack = ?', [id]),
      allAsync('SELECT e.id, e.nom, ae.medailles FROM equipement e JOIN avoir_equipement ae ON ae.id_equipement = e.id WHERE ae.id_pack = ?', [id]),
      allAsync('SELECT s.id, s.nom, ast.medailles FROM stratageme s JOIN avoir_stratageme ast ON ast.id_stratageme = s.id WHERE ast.id_pack = ?', [id])
    ]);
    elementsLies = [
      ...armes.map((a) => ({ label: `Arme : ${a.nom} (${a.medailles} médailles)`, url: `/fiche/arme/${a.id}` })),
      ...equips.map((e) => ({ label: `Équipement : ${e.nom} (${e.medailles} médailles)`, url: `/fiche/equipement/${e.id}` })),
      ...strats.map((s) => ({ label: `Stratagème : ${s.nom} (${s.medailles} médailles)`, url: `/fiche/stratageme/${s.id}` }))
    ];
  }

  return { fiche, elementsLies, retourListeUrl, activeSlug };
}

// 4. RECHERCHE MULTI-CRITÈRES
async function rechercher(filtres) {
  const [typesStrat, armes, strats, amelios, couts, equips, packs, ennemis] = await Promise.all([
    allAsync('SELECT nom FROM type_stratageme ORDER BY id'),
    allAsync('SELECT a.*, ta.nom AS type_nom FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme'),
    allAsync('SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme'),
    allAsync('SELECT * FROM amelioration'),
    allAsync('SELECT c.id_amelioration, c.id_type_echantillon, c.quantite, te.nom FROM couter c JOIN type_echantillon te ON te.id = c.id_type_echantillon ORDER BY te.id'),
    allAsync('SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement'),
    allAsync('SELECT * FROM pack'),
    allAsync('SELECT en.*, f.nom AS faction_nom FROM ennemi en JOIN faction f ON f.id = en.id_faction')
  ]);

  const q = filtres.q.toLowerCase();
  const echId = { communs: 1, rares: 2, super: 3 }[filtres.echantillon];
  const penRules = {
    'Légère': { arme: (p) => p <= 2, ennemi: /sans blindage|léger/i },
    'Moyenne': { arme: (p) => p === 3, ennemi: /moyen/i },
    'Lourde': { arme: (p) => p === 4, ennemi: /lourd/i },
    'Anti-char': { arme: (p) => p >= 5, ennemi: /anti-?char/i }
  }[filtres.penetration];

  const tous = [
    ...armes.map((r) => ({ type: 'arme', categorieLabel: 'Arme', nom: r.nom, description: r.description || '', url: `/fiche/arme/${r.id}`, penArme: r.penetration_blindage, badges: [r.type_nom && { texte: r.type_nom }, r.degats && { texte: `${r.degats} dégâts` }].filter(Boolean) })),
    ...strats.map((r) => ({ type: 'stratageme', categorieLabel: 'Stratagème', nom: r.nom, description: r.description || '', url: `/fiche/stratageme/${r.id}`, catStratageme: r.type_nom, badges: [r.type_nom && { texte: r.type_nom }, r.combinaison && { texte: r.combinaison, classe: 'badge-yellow' }].filter(Boolean) })),
    ...amelios.map((r) => {
      const sesCouts = couts.filter((c) => c.id_amelioration === r.id);
      return { type: 'amelioration', categorieLabel: 'Amélioration', nom: r.nom, description: r.description_effet || '', url: `/fiche/amelioration/${r.id}`, echIds: sesCouts.filter((c) => c.quantite > 0).map((c) => c.id_type_echantillon), badges: sesCouts.map((c) => ({ texte: `${c.quantite} ${c.nom}`, classe: ECH_BADGES[c.id_type_echantillon] || 'badge-commun' })) };
    }),
    ...equips.map((r) => ({ type: 'equipement', categorieLabel: 'Équipement', nom: r.nom, description: r.description || '', url: `/fiche/equipement/${r.id}`, badges: [r.type_nom && { texte: r.type_nom }, r.effets && { texte: r.effets, classe: 'badge-yellow' }].filter(Boolean) })),
    ...packs.map((r) => ({ type: 'pack', categorieLabel: 'Obligation de guerre', nom: r.nom, description: r.description || '', url: `/fiche/pack/${r.id}`, badges: [{ texte: r.prix === 0 ? 'Gratuit' : `${r.prix} SC`, classe: 'badge-yellow' }] })),
    ...ennemis.map((r) => ({ type: 'ennemi', categorieLabel: 'Ennemi', nom: r.nom, description: r.description || '', url: `/fiche/ennemi/${r.id}`, faction: r.faction_nom, blindage: r.blindage || '', badges: [{ texte: r.faction_nom }, r.blindage && { texte: `Blindage : ${r.blindage}`, classe: 'badge-yellow' }].filter(Boolean) }))
  ];

  const resultats = tous.filter((item) => {
    if (filtres.type !== 'all' && item.type !== filtres.type) return false;
    if (q && !`${item.nom} ${item.description}`.toLowerCase().includes(q)) return false;
    if (echId && !(item.echIds && item.echIds.includes(echId))) return false;
    if (filtres.cat_stratageme && item.catStratageme !== filtres.cat_stratageme) return false;
    if (filtres.faction && item.faction !== filtres.faction) return false;
    if (penRules) return item.type === 'arme' ? Number.isFinite(item.penArme) && penRules.arme(item.penArme) : item.type === 'ennemi' && penRules.ennemi.test(item.blindage);
    return true;
  });

  return { categoriesStratageme: typesStrat.map((t) => t.nom), resultats };
}

// 5. NOMS DE DESTROYER
async function getNomsDestroyer() {
  const [prefixes, suffixes] = await Promise.all([
    allAsync('SELECT libelle FROM prefixe_navire ORDER BY id'),
    allAsync('SELECT libelle FROM suffixe_navire ORDER BY id')
  ]);
  return { prefixes: prefixes.map((p) => p.libelle), suffixes: suffixes.map((s) => s.libelle) };
}

// 6. ADMINISTRATION CRUD (/admin/bd)
const f = (name, label, type = 'text', extra = {}) => ({ name, label, type, ...extra });

async function getTablesAdminConfig() {
  const [typesArme, typesStrat, typesEquip, factions, typesEnnemi] = await Promise.all([
    allAsync('SELECT id, nom FROM type_arme ORDER BY id'),
    allAsync('SELECT id, nom FROM type_stratageme ORDER BY id'),
    allAsync('SELECT id, nom FROM type_equipement ORDER BY id'),
    allAsync('SELECT id, nom FROM faction ORDER BY id'),
    allAsync('SELECT id, nom FROM type_ennemi ORDER BY id')
  ]);
  const opts = (list) => list.map((r) => ({ value: r.id, label: `${r.id} — ${r.nom}` }));

  return {
    arme: {
      label: 'Armes',
      columns: [f('nom', 'Nom'), f('degats', 'Dégâts'), f('penetration_blindage', 'Pén.')],
      fields: [f('nom', 'Nom', 'text', { required: true }), f('id_type_arme', 'Type d’arme', 'select', { options: opts(typesArme), required: true }), f('degats', 'Dégâts', 'number'), f('penetration_blindage', 'Pénétration', 'number'), f('cadence_tir', 'Cadence', 'number'), f('capacite_chargeur', 'Chargeur', 'number'), f('modes_tir', 'Modes de tir'), f('condition_obtention', 'Obtention'), f('image', 'Image'), f('description', 'Description', 'textarea')]
    },
    stratageme: {
      label: 'Stratagèmes',
      columns: [f('nom', 'Nom'), f('combinaison', 'Combinaison'), f('temps_recharge', 'Recharge (s)')],
      fields: [f('nom', 'Nom', 'text', { required: true }), f('id_type_stratageme', 'Type', 'select', { options: opts(typesStrat), required: true }), f('combinaison', 'Combinaison', 'text', { required: true, placeholder: 'Haut, Droite, Bas' }), f('temps_appel', 'Appel (s)', 'number'), f('temps_recharge', 'Recharge (s)', 'number'), f('cout_requisition', 'Coût R', 'number'), f('condition_obtention', 'Obtention'), f('icone', 'Icône'), f('description', 'Description', 'textarea')]
    },
    equipement: {
      label: 'Équipements',
      columns: [f('nom', 'Nom'), f('resistance', 'Armure'), f('effets', 'Passif')],
      fields: [f('nom', 'Nom', 'text', { required: true }), f('id_type_equipement', 'Type', 'select', { options: opts(typesEquip), required: true }), f('resistance', 'Armure', 'number'), f('vitesse', 'Vitesse', 'number'), f('regen_endurance', 'Endurance', 'number'), f('effets', 'Passif'), f('condition_obtention', 'Obtention'), f('image', 'Image'), f('description', 'Description', 'textarea')]
    },
    amelioration: {
      label: 'Améliorations',
      columns: [f('nom', 'Nom'), f('branche', 'Branche'), f('niveau_tier', 'Tier'), f('cout_requisition', 'Coût R')],
      fields: [f('nom', 'Nom', 'text', { required: true }), f('branche', 'Branche'), f('niveau_tier', 'Tier', 'number', { required: true }), f('cout_requisition', 'Coût R', 'number', { required: true }), f('image', 'Image'), f('description_effet', 'Effet', 'textarea')]
    },
    pack: {
      label: 'Packs',
      columns: [f('nom', 'Nom'), f('type_pack', 'Type'), f('prix', 'Prix (SC)')],
      fields: [f('nom', 'Nom', 'text', { required: true }), f('type_pack', 'Type', 'select', { options: ['Standard', 'Premium'], required: true }), f('prix', 'Prix (SC)', 'number', { required: true }), f('date_sortie', 'Date de sortie', 'text', { placeholder: '2024-02-08' }), f('image', 'Image'), f('description', 'Description', 'textarea')]
    },
    ennemi: {
      label: 'Ennemis',
      columns: [f('nom', 'Nom'), f('blindage', 'Blindage'), f('pv', 'PV')],
      fields: [f('nom', 'Nom', 'text', { required: true }), f('id_faction', 'Faction', 'select', { options: opts(factions), required: true }), f('id_type_ennemi', 'Type', 'select', { options: opts(typesEnnemi), required: true }), f('blindage', 'Blindage', 'text', { placeholder: 'Lourd (4)' }), f('pv', 'PV', 'number'), f('degats', 'Dégâts', 'number'), f('points_faibles', 'Points faibles'), f('capacites_speciales', 'Capacités'), f('image', 'Image'), f('description', 'Description', 'textarea')]
    }
  };
}

function extraireValeurs(config, body) {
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
  const [rows, editItem] = await Promise.all([
    allAsync(`SELECT * FROM ${activeTable} ORDER BY id DESC`),
    editId ? getAsync(`SELECT * FROM ${activeTable} WHERE id = ?`, [editId]) : null
  ]);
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
  await runAsync(`UPDATE ${table} SET ${cols.map((c) => `${c} = ?`).join(', ')} WHERE id = ?`, [...vals, id]);
}

async function deleteRow(table, id) {
  if (!(await getTablesAdminConfig())[table]) throw new Error('Table invalide.');
  await runAsync(`DELETE FROM ${table} WHERE id = ?`, [id]);
}

module.exports = { getDonneesAccueil, getListeParCategorie, getFicheDetaillee, rechercher, getNomsDestroyer, getAdminData, createRow, updateRow, deleteRow };