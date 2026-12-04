const {
    allAsync,
    getAsync,
    runAsync
} = require('../db/database');

const { 
    CATEGORIES, formatImagePath 
} = require('../config/categories');

// Configuration des tables accessibles dans l'interface d'administration
const CONFIG_TABLES_ADMIN = {
    arme: {
        label: 'Armes',
        columns: [
            { name: 'nom', label: 'Nom' },
            { name: 'degats', label: 'Dégâts' },
            { name: 'penetration_blindage', label: 'Pénétration' },
            { name: 'id_type_arme', label: 'ID Type' }
        ],
        fields: [
            { name: 'nom', label: 'Nom de l’arme', type: 'text', required: true },
            { name: 'degats', label: 'Dégâts', type: 'number' },
            { name: 'degats_durables', label: 'Dégâts durables', type: 'number' },
            { name: 'penetration_blindage', label: 'Pénétration blindage', type: 'number' },
            { name: 'cadence_tir', label: 'Cadence de tir', type: 'number' },
            { name: 'recul', label: 'Recul', type: 'number' },
            { name: 'capacite_chargeur', label: 'Capacité chargeur', type: 'number' },
            { name: 'nb_chargeurs', label: 'Nombre de chargeurs', type: 'number' },
            { name: 'modes_tir', label: 'Modes de tir', type: 'text' },
            { name: 'effets', label: 'Effets', type: 'text' },
            { name: 'prix_supercredit', label: 'Prix Super-Crédits', type: 'number' },
            { name: 'condition_obtention', label: 'Condition d’obtention', type: 'text' },
            { name: 'image', label: 'Chemin image', type: 'text' },
            { name: 'id_type_arme', label: 'ID Type d’arme', type: 'number', required: true },
            { name: 'description', label: 'Description', type: 'textarea' }
        ]
    },
    stratageme: {
        label: 'Stratagèmes',
        columns: [
            { name: 'nom', label: 'Nom' },
            { name: 'combinaison', label: 'Combinaison' },
            { name: 'temps_recharge', label: 'Recharge (s)' },
            { name: 'id_type_stratageme', label: 'ID Type' }
        ],
        fields: [
            { name: 'nom', label: 'Nom du stratagème', type: 'text', required: true },
            { name: 'combinaison', label: 'Combinaison', type: 'text', required: true },
            { name: 'cout_requisition', label: 'Coût réquisition', type: 'number' },
            { name: 'niveau_deblocage', label: 'Niveau déblocage', type: 'number' },
            { name: 'temps_appel', label: 'Temps d’appel (s)', type: 'number' },
            { name: 'temps_recharge', label: 'Temps de recharge (s)', type: 'number' },
            { name: 'nb_utilisations', label: 'Nombre d’utilisations', type: 'number' },
            { name: 'condition_obtention', label: 'Condition d’obtention', type: 'text' },
            { name: 'icone', label: 'Chemin icône', type: 'text' },
            { name: 'id_type_stratageme', label: 'ID Type stratagème', type: 'number', required: true },
            { name: 'description', label: 'Description', type: 'textarea' }
        ]
    },
    equipement: {
        label: 'Équipements',
        columns: [
            { name: 'nom', label: 'Nom' },
            { name: 'resistance', label: 'Armure' },
            { name: 'vitesse', label: 'Vitesse' },
            { name: 'id_type_equipement', label: 'ID Type' }
        ],
        fields: [
            { name: 'nom', label: 'Nom de l’équipement', type: 'text', required: true },
            { name: 'resistance', label: 'Indice d’armure', type: 'number' },
            { name: 'vitesse', label: 'Vitesse', type: 'number' },
            { name: 'regen_endurance', label: 'Régén. endurance', type: 'number' },
            { name: 'effets', label: 'Passif / Effets', type: 'text' },
            { name: 'prix_supercredit', label: 'Prix Super-Crédits', type: 'number' },
            { name: 'condition_obtention', label: 'Condition d’obtention', type: 'text' },
            { name: 'image', label: 'Chemin image', type: 'text' },
            { name: 'id_type_equipement', label: 'ID Type équipement', type: 'number', required: true },
            { name: 'description', label: 'Description', type: 'textarea' }
        ]
    },
    amelioration: {
        label: 'Améliorations',
        columns: [
            { name: 'nom', label: 'Nom' },
            { name: 'branche', label: 'Branche' },
            { name: 'niveau_tier', label: 'Tier' },
            { name: 'cout_requisition', label: 'Coût (R)' }
        ],
        fields: [
            { name: 'nom', label: 'Nom de l’amélioration', type: 'text', required: true },
            { name: 'cout_requisition', label: 'Coût réquisition', type: 'number', required: true },
            { name: 'branche', label: 'Branche / Module', type: 'text' },
            { name: 'niveau_tier', label: 'Niveau (Tier)', type: 'number', required: true },
            { name: 'image', label: 'Chemin image', type: 'text' },
            { name: 'description_effet', label: 'Description de l’effet', type: 'textarea' }
        ]
    },
    pack: {
        label: 'Packs',
        columns: [
            { name: 'nom', label: 'Nom' },
            { name: 'type_pack', label: 'Type' },
            { name: 'prix', label: 'Prix (SC)' },
            { name: 'date_sortie', label: 'Date sortie' }
        ],
        fields: [
            { name: 'nom', label: 'Nom du pack', type: 'text', required: true },
            { name: 'prix', label: 'Prix en Super-Crédits', type: 'number', required: true },
            { name: 'type_pack', label: 'Type de pack', type: 'text', required: true },
            { name: 'date_sortie', label: 'Date de sortie (AAAA-MM-JJ)', type: 'text' },
            { name: 'image', label: 'Chemin image', type: 'text' },
            { name: 'description', label: 'Description', type: 'textarea' }
        ]
    },
    ennemi: {
        label: 'Ennemis',
        columns: [
            { name: 'nom', label: 'Nom' },
            { name: 'blindage', label: 'Blindage' },
            { name: 'pv', label: 'PV' },
            { name: 'id_faction', label: 'ID Faction' }
        ],
        fields: [
            { name: 'nom', label: 'Nom de l’ennemi', type: 'text', required: true },
            { name: 'blindage', label: 'Blindage', type: 'text' },
            { name: 'pv', label: 'Points de vie', type: 'number' },
            { name: 'degats', label: 'Dégâts', type: 'number' },
            { name: 'vitesse', label: 'Vitesse', type: 'number' },
            { name: 'points_faibles', label: 'Points faibles', type: 'text' },
            { name: 'capacites_speciales', label: 'Capacités spéciales', type: 'text' },
            { name: 'image', label: 'Chemin image', type: 'text' },
            { name: 'id_type_ennemi', label: 'ID Type ennemi', type: 'number', required: true },
            { name: 'id_faction', label: 'ID Faction', type: 'number', required: true },
            { name: 'description', label: 'Description', type: 'textarea' }
        ]
    }
};

// Filtre un tableau de statistiques pour retirer celles qui sont vides
function filtrerStatistiquesValides (listeStats) {
    return listeStats.filter((stat) => stat.valeur !== null && stat.valeur !== undefined && stat.valeur !== '');
}
// Récupère les obligations de guerre (packs) liées à un élément via une table N-N
async function obtenirLiensPacks (nomTableLiaison, colonneIdElement, idElement) {
    const lignes = await allAsync(
        `SELECT p.id, p.nom, l.medailles FROM pack p
         INNER JOIN ${nomTableLiaison} l ON l.id_pack = p.id
         WHERE l.${colonneIdElement} = ?`,
        [idElement]
    );
    return lignes.map(function (pack) {
        return {
            label: `Obligation de guerre : ${pack.nom} (${pack.medailles} médailles)`,
            url: `/fiche/pack/${pack.id}`
        };
    });
}
// Construit un élément normalisé pour les vues liste et recherche
function creerItemListe (categorieSlug, categorieLabel, ligne, description, badge, meta) {
    return {
        id: ligne.id,
        categorieSlug: categorieSlug,
        categorieLabel: categorieLabel,
        nom: ligne.nom,
        description: description || '',
        badge: badge,
        url: `/fiche/${categorieSlug}/${ligne.id}`,
        meta: meta,
        badges: meta
    };
}
// Construit l'objet de retour normalisé d'une fiche détaillée
function creerResultatFiche (categorie, ligne, stats, options = {}) {
    const activeSlug = options.activeSlug || categorie;
    const statsFinales = options.filtrer === false ? stats : filtrerStatistiquesValides(stats);
    return {
        retourListeUrl: `/liste/${activeSlug}`,
        activeSlug: activeSlug,
        elementsLies: options.elementsLies || [],
        fiche: {
            id: ligne.id,
            nom: ligne.nom,
            description: options.description || 'Aucune description disponible.',
            image: formatImagePath(options.image),
            stats: statsFinales
        }
    };
}

// Vérifie si l'élément est déjà mis en avant.
async function estElementMisEnAvant (categorieSlug, idElement) {
    const element = await getAsync(
        'SELECT id FROM elements_mis_en_avant WHERE categorie = ? AND id_element = ?',
        [categorieSlug, idElement]
    );
    return Boolean(element);
}

// Ajoute l'élément à l'accueil s'il n'y est pas, sinon le retire.
async function basculerElementMisEnAvant (categorieSlug, idElement) {
    if (await estElementMisEnAvant(categorieSlug, idElement)) {
        await runAsync(
            'DELETE FROM elements_mis_en_avant WHERE categorie = ? AND id_element = ?',
            [categorieSlug, idElement]
        );
        return false;
    }

    await runAsync(
        'INSERT INTO elements_mis_en_avant (categorie, id_element) VALUES (?, ?)',
        [categorieSlug, idElement]
    );
    return true;
}

// Indique si un élément est actuellement mis en avant sur la page d'accueil.
async function elementEstMisEnAvant (categorieSlug, idElement) {
    const element = await getAsync(
        'SELECT id FROM elements_mis_en_avant WHERE categorie = ? AND id_element = ?',
        [categorieSlug, idElement]
    );
    return Boolean(element);
}

// Récupère les informations complètes d'un élément mis en avant
async function obtenirElementMisEnAvant (categorieSlug, idElement) {
    const configCategorie = CATEGORIES[categorieSlug];
    if (!configCategorie) {
        return null;
    }
    const ligne = await getAsync(
        `SELECT * FROM ${configCategorie.table} WHERE id = ?`,
        [idElement]
    );
    if (!ligne) {
        return null;
    }
    return {
        id: ligne.id,
        categorieSlug: categorieSlug,
        categorieLabel: configCategorie.label,
        nom: ligne.nom,
        description: ligne.description || ligne.description_effet || 'Aucune description disponible.',
        image: formatImagePath(ligne.image || ligne.icone || null),
        url: `/fiche/${categorieSlug}/${ligne.id}`
    };
}

// Récupère tous les éléments mis en avant
async function obtenirElementsMisEnAvant () {
    const selections = await allAsync(
        'SELECT categorie, id_element FROM elements_mis_en_avant ORDER BY id'
    );
    const elements = [];

    for (const selection of selections) {
        const element = await obtenirElementMisEnAvant(
            selection.categorie,
            selection.id_element
        );

        if (element) {
            elements.push(element);
        }
    }

    return elements;
}
// Récupère les éléments mis en avant et les compteurs globaux pour la page d'accueil
async function obtenirDonneesAccueil () {
    const tables = ['arme', 'stratageme', 'equipement', 'amelioration', 'pack', 'ennemi'];
    const [misEnAvant, ...totaux] = await Promise.all([
        obtenirElementsMisEnAvant(),
        ...tables.map(function (table) {
            return getAsync(`SELECT COUNT(*) AS total FROM ${table}`);
        })
    ]);
    return {
        elementsMisEnAvant: misEnAvant,
        statsGlobales: {
            armes: totaux[0].total,
            stratagemes: totaux[1].total,
            equipements: totaux[2].total,
            ameliorations: totaux[3].total,
            packs: totaux[4].total,
            ennemis: totaux[5].total
        }
    };
}
// Récupère et formate la liste des éléments d'une catégorie donnée
async function obtenirListeParCategorie (slugCategorie, configCategorie = {}) {
    switch (slugCategorie) {
        case 'arme':
        {
            const lignes = await allAsync(
                'SELECT a.*, ta.nom AS type_nom, ta.emplacement FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme ORDER BY a.id'
            );
            return lignes.map(function (ligne) {
                const meta = [
                    ligne.emplacement && { texte: ligne.emplacement },
                    ligne.degats && { texte: `${ligne.degats} dégâts` },
                    ligne.penetration_blindage && { texte: `Pén. ${ligne.penetration_blindage}`, classe: 'badge-yellow' }
                ].filter(Boolean);
                return creerItemListe('arme', 'Arme', ligne, ligne.description, ligne.type_nom, meta);
            });
        }
        case 'stratageme':
        {
            const lignes = await allAsync(
                'SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme ORDER BY s.id'
            );
            return lignes.map(function (ligne) {
                const meta = [
                    ligne.combinaison && { texte: ligne.combinaison, classe: 'badge-yellow' },
                    ligne.temps_recharge && { texte: `${ligne.temps_recharge}s` }
                ].filter(Boolean);
                return creerItemListe('stratageme', 'Stratagème', ligne, ligne.description, ligne.type_nom, meta);
            });
        }
        case 'amelioration':
        {
            const [lignes, couts] = await Promise.all([
                allAsync('SELECT * FROM amelioration ORDER BY niveau_tier, id'),
                allAsync(
                    'SELECT c.id_amelioration, c.quantite, te.id AS id_type, te.nom FROM couter c INNER JOIN type_echantillon te ON te.id = c.id_type_echantillon ORDER BY te.id'
                )
            ]);
            const classesBadges = { 1: 'badge-commun', 2: 'badge-rare', 3: 'badge-super' };
            return lignes.map(function (ligne) {
                const badge = ligne.branche
                    ? `${ligne.branche} (Tier ${ligne.niveau_tier})`
                    : `Tier ${ligne.niveau_tier}`;
                const meta = couts
                    .filter((cout) => cout.id_amelioration === ligne.id)
                    .map(function (cout) {
                        return {
                            texte: `${cout.quantite} ${cout.nom}`,
                            classe: classesBadges[cout.id_type] || ''
                        };
                    });
                return creerItemListe('amelioration', 'Amélioration', ligne, ligne.description_effet, badge, meta);
            });
        }
        case 'equipement':
        {
            const lignes = await allAsync(
                'SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement ORDER BY e.id'
            );
            return lignes.map(function (ligne) {
                const meta = [
                    ligne.effets && { texte: ligne.effets, classe: 'badge-yellow' },
                    ligne.resistance && { texte: `Armure ${ligne.resistance}` }
                ].filter(Boolean);
                return creerItemListe('equipement', 'Équipement', ligne, ligne.description, ligne.type_nom, meta);
            });
        }
        case 'pack':
        {
            const lignes = await allAsync('SELECT * FROM pack ORDER BY id');
            return lignes.map(function (ligne) {
                const badge = ligne.prix === 0 ? 'Gratuit' : `${ligne.prix} SC`;
                const meta = [
                    { texte: ligne.type_pack, classe: 'badge-yellow' },
                    ligne.date_sortie && { texte: ligne.date_sortie }
                ].filter(Boolean);
                return creerItemListe('pack', 'Pack', ligne, ligne.description, badge, meta);
            });
        }
        case 'ennemi':
        {
            const clauseWhere = configCategorie.faction ? 'WHERE LOWER(f.nom) = LOWER(?)' : '';
            const parametres = configCategorie.faction ? [configCategorie.faction] : [];
            const lignes = await allAsync(
                `SELECT en.*, f.nom AS faction_nom, te.nom AS type_nom FROM ennemi en
                 INNER JOIN faction f ON f.id = en.id_faction
                 LEFT JOIN type_ennemi te ON te.id = en.id_type_ennemi ${clauseWhere} ORDER BY en.id`,
                parametres
            );
            return lignes.map(function (ligne) {
                const meta = [
                    ligne.type_nom && { texte: ligne.type_nom },
                    ligne.blindage && { texte: `Blindage : ${ligne.blindage}`, classe: 'badge-yellow' },
                    ligne.pv && { texte: `${ligne.pv} PV` }
                ].filter(Boolean);
                return creerItemListe('ennemi', 'Ennemi', ligne, ligne.description, ligne.faction_nom, meta);
            });
        }
        default:
        {
            return [];
        }
    }
}

// Récupère le détail complet d'un élément pour sa page fiche
async function obtenirFicheDetaillee (categorie, idElement) {
    switch (categorie) {
        case 'arme':
        {
            const ligne = await getAsync(
                'SELECT a.*, ta.nom AS type_nom, ta.emplacement, ta.sous_categorie FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme WHERE a.id = ?',
                [idElement]
            );
            if (!ligne) {
                return null;
            }
            const elementsLies = await obtenirLiensPacks('avoir_arme', 'id_arme', idElement);
            return creerResultatFiche('arme', ligne, [
                { label: 'Type d’arme', valeur: ligne.type_nom },
                { label: 'Emplacement', valeur: ligne.emplacement },
                { label: 'Sous-catégorie', valeur: ligne.sous_categorie },
                { label: 'Dégâts / Durables', valeur: ligne.degats !== null ? `${ligne.degats} (${ligne.degats_durables ?? 0} durables)` : null },
                { label: 'Pénétration blindage', valeur: ligne.penetration_blindage },
                { label: 'Cadence de tir', valeur: ligne.cadence_tir ? `${ligne.cadence_tir} cps/min` : null },
                { label: 'Recul', valeur: ligne.recul },
                { label: 'Chargeur / Réserve', valeur: `${ligne.capacite_chargeur ?? 'Illimité'} × ${ligne.nb_chargeurs ?? 0}` },
                { label: 'Modes de tir', valeur: ligne.modes_tir },
                { label: 'Effets', valeur: ligne.effets },
                { label: 'Obtention', valeur: ligne.condition_obtention }
            ], {
                description: ligne.description,
                image: ligne.image,
                elementsLies: elementsLies
            });
        }
        case 'stratageme':
        {
            const ligne = await getAsync(
                'SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme WHERE s.id = ?',
                [idElement]
            );
            if (!ligne) {
                return null;
            }
            const elementsLies = await obtenirLiensPacks('avoir_stratageme', 'id_stratageme', idElement);
            return creerResultatFiche('stratageme', ligne, [
                { label: 'Catégorie', valeur: ligne.type_nom },
                { label: 'Combinaison', valeur: ligne.combinaison, isCode: true },
                { label: 'Temps d’appel', valeur: ligne.temps_appel ? `${ligne.temps_appel} s` : null },
                { label: 'Temps de recharge', valeur: ligne.temps_recharge ? `${ligne.temps_recharge} s` : null },
                { label: 'Utilisations', valeur: ligne.nb_utilisations ?? 'Illimité' },
                { label: 'Coût réquisition', valeur: ligne.cout_requisition !== null ? `${ligne.cout_requisition} R` : null },
                { label: 'Niveau requis', valeur: ligne.niveau_deblocage },
                { label: 'Obtention', valeur: ligne.condition_obtention }
            ], {
                description: ligne.description,
                image: ligne.icone,
                elementsLies: elementsLies
            });
        }
        case 'equipement':
        {
            const ligne = await getAsync(
                'SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement WHERE e.id = ?',
                [idElement]
            );
            if (!ligne) {
                return null;
            }
            const elementsLies = await obtenirLiensPacks('avoir_equipement', 'id_equipement', idElement);
            return creerResultatFiche('equipement', ligne, [
                { label: 'Type d’équipement', valeur: ligne.type_nom },
                { label: 'Indice d’armure', valeur: ligne.resistance },
                { label: 'Vitesse', valeur: ligne.vitesse },
                { label: 'Régén. endurance', valeur: ligne.regen_endurance },
                { label: 'Passif', valeur: ligne.effets },
                { label: 'Prix Super-Boutique', valeur: ligne.prix_supercredit ? `${ligne.prix_supercredit} SC` : null },
                { label: 'Obtention', valeur: ligne.condition_obtention }
            ], {
                description: ligne.description,
                image: ligne.image,
                elementsLies: elementsLies
            });
        }
        case 'amelioration':
        {
            const ligne = await getAsync('SELECT * FROM amelioration WHERE id = ?', [idElement]);
            if (!ligne) {
                return null;
            }
            const couts = await allAsync(
                'SELECT c.quantite, te.nom FROM couter c INNER JOIN type_echantillon te ON te.id = c.id_type_echantillon WHERE c.id_amelioration = ? ORDER BY te.id',
                [idElement]
            );
            const stats = [
                { label: 'Module / Branche', valeur: ligne.branche },
                { label: 'Niveau (Tier)', valeur: `Tier ${ligne.niveau_tier}` },
                { label: 'Coût réquisition', valeur: `${ligne.cout_requisition} R` },
                ...couts.map(function (cout) {
                    return { label: cout.nom, valeur: `${cout.quantite}` };
                })
            ];
            return creerResultatFiche('amelioration', ligne, stats, {
                description: ligne.description_effet,
                image: ligne.image,
                filtrer: false
            });
        }
        case 'ennemi':
        {
            const ligne = await getAsync(
                'SELECT en.*, f.nom AS faction_nom, te.nom AS type_nom FROM ennemi en INNER JOIN faction f ON f.id = en.id_faction LEFT JOIN type_ennemi te ON te.id = en.id_type_ennemi WHERE en.id = ?',
                [idElement]
            );
            if (!ligne) {
                return null;
            }
            const activeSlug = ligne.faction_nom ? ligne.faction_nom.toLowerCase() : 'ennemi';
            return creerResultatFiche('ennemi', ligne, [
                { label: 'Faction', valeur: ligne.faction_nom },
                { label: 'Classe', valeur: ligne.type_nom },
                { label: 'Blindage', valeur: ligne.blindage },
                { label: 'Points de vie', valeur: ligne.pv ? `${ligne.pv} PV` : null },
                { label: 'Dégâts', valeur: ligne.degats },
                { label: 'Vitesse', valeur: ligne.vitesse ? `${ligne.vitesse} m/s` : null },
                { label: 'Points faibles', valeur: ligne.points_faibles },
                { label: 'Capacités spéciales', valeur: ligne.capacites_speciales }
            ], {
                description: ligne.description,
                image: ligne.image,
                activeSlug: activeSlug
            });
        }
        case 'pack':
        {
            const ligne = await getAsync('SELECT * FROM pack WHERE id = ?', [idElement]);
            if (!ligne) {
                return null;
            }
            const [armes, equipements, stratagemes] = await Promise.all([
                allAsync('SELECT a.id, a.nom, aa.medailles FROM arme a INNER JOIN avoir_arme aa ON aa.id_arme = a.id WHERE aa.id_pack = ?', [idElement]),
                allAsync('SELECT e.id, e.nom, ae.medailles FROM equipement e INNER JOIN avoir_equipement ae ON ae.id_equipement = e.id WHERE ae.id_pack = ?', [idElement]),
                allAsync('SELECT s.id, s.nom, ast.medailles FROM stratageme s INNER JOIN avoir_stratageme ast ON ast.id_stratageme = s.id WHERE ast.id_pack = ?', [idElement])
            ]);
            const elementsLies = [
                ...armes.map(function (a) {
                    return { label: `Arme : ${a.nom} (${a.medailles} médailles)`, url: `/fiche/arme/${a.id}` };
                }),
                ...equipements.map(function (e) {
                    return { label: `Équipement : ${e.nom} (${e.medailles} médailles)`, url: `/fiche/equipement/${e.id}` };
                }),
                ...stratagemes.map(function (s) {
                    return { label: `Stratagème : ${s.nom} (${s.medailles} médailles)`, url: `/fiche/stratageme/${s.id}` };
                })
            ];
            return creerResultatFiche('pack', ligne, [
                { label: 'Type de pack', valeur: ligne.type_pack },
                { label: 'Coût', valeur: ligne.prix === 0 ? 'Gratuit' : `${ligne.prix} Super-Crédits` },
                { label: 'Date de sortie', valeur: ligne.date_sortie }
            ], {
                description: ligne.description,
                image: ligne.image,
                elementsLies: elementsLies
            });
        }
        default:
        {
            return null;
        }
    }
}
// Recherche globale multi-critères dans toutes les catégories
async function rechercherElements (filtres) {
    const toutesCategories = ['arme', 'stratageme', 'amelioration', 'equipement', 'pack', 'ennemi'];
    const categoriesCibles = (filtres.type !== 'all' && toutesCategories.includes(filtres.type))
        ? [filtres.type]
        : toutesCategories;
    const [lignesTypes, listes] = await Promise.all([
        allAsync('SELECT nom FROM type_stratageme ORDER BY id'),
        Promise.all(categoriesCibles.map((categorie) => obtenirListeParCategorie(categorie)))
    ]);
    let resultats = listes.flat();
        if (filtres.q) {
        const rechercheMinuscule = filtres.q.toLowerCase();
        resultats = resultats.filter(function (item) {
            return item.nom.toLowerCase().includes(rechercheMinuscule)
                || item.description.toLowerCase().includes(rechercheMinuscule);
        });
    }
    if (filtres.echantillon) {
        const correspondanceEchantillon = { communs: 'commun', rares: 'rare', super: 'super' };
        const motEchantillon = correspondanceEchantillon[filtres.echantillon] || filtres.echantillon;
        resultats = resultats.filter(function (item) {
            return item.url.startsWith('/fiche/amelioration/') && item.meta.some((meta) => meta.texte.toLowerCase().includes(motEchantillon));
        });
    }
    if (filtres.cat_stratageme) {
        resultats = resultats.filter((item) => item.url.startsWith('/fiche/stratageme/') && item.badge === filtres.cat_stratageme);
    }
    if (filtres.faction) {
        resultats = resultats.filter((item) => item.url.startsWith('/fiche/ennemi/') && item.badge === filtres.faction);
    }
    if (filtres.penetration) {
        const correspondancePenetration = {
            'Légère': ['Pén. 1', 'Pén. 2', 'Léger'],
            'Moyenne': ['Pén. 3', 'Moyen'],
            'Lourde': ['Pén. 4', 'Lourd'],
            'Anti-char': ['Pén. 5', 'Pén. 6', 'Antichar']
        };
        const motsClesPenetration = correspondancePenetration[filtres.penetration] || [];
        resultats = resultats.filter(function (item) {
            return item.meta.some(function (meta) {
                return motsClesPenetration.some((motCle) => meta.texte.includes(motCle));
            });
        });
    }
    return {
        categoriesStratageme: lignesTypes.map((type) => type.nom),
        resultats: resultats
    };
}
// Récupère les préfixes et suffixes officiels du Super Destroyer
async function obtenirNomsDestroyer () {
    const [lignesPrefixes, lignesSuffixes] = await Promise.all([
        allAsync('SELECT libelle FROM prefixe_navire ORDER BY id'),
        allAsync('SELECT libelle FROM suffixe_navire ORDER BY id')
    ]);
    return {
        prefixes: lignesPrefixes.map((ligne) => ligne.libelle),
        suffixes: lignesSuffixes.map((ligne) => ligne.libelle)
    };
}
// Récupère les données nécessaires à la page d'administration de la base
async function obtenirDonneesAdmin (nomTableDemande, idEdition) {
    const activeTable = CONFIG_TABLES_ADMIN[nomTableDemande] ? nomTableDemande : 'arme';
    const [rows, editItem] = await Promise.all([
        allAsync(`SELECT * FROM ${activeTable} ORDER BY id DESC`),
        idEdition
            ? getAsync(`SELECT * FROM ${activeTable} WHERE id = ?`, [idEdition])
            : null
    ]);

    const selections = await allAsync(
        'SELECT id_element FROM elements_mis_en_avant WHERE categorie = ?',
        [activeTable]
    );

    for (const row of rows) {
        row.misEnAvant = selections.some(
            (selection) => selection.id_element === row.id
        );
    }

    return {
        tablesConfig: CONFIG_TABLES_ADMIN,
        activeTable: activeTable,
        currentConfig: CONFIG_TABLES_ADMIN[activeTable],
        rows: rows,
        editItem: editItem
    };
}
// Vérifie que la table cible et (optionnellement) l'identifiant sont valides
function validerTableEtId (nomTable, idElement = null) {
    const config = CONFIG_TABLES_ADMIN[nomTable];
    if (!config) {
        throw new Error('Table invalide.');
    }
    if (idElement !== null && (!Number.isInteger(idElement) || idElement <= 0)) {
        throw new Error('Identifiant invalide.');
    }
    return config;
}
// Convertit et valide les champs reçus depuis le formulaire d'administration
function preparerValeursFormulaire (config, donneesFormulaire) {
    const colonnes = [];
    const valeurs = [];
    for (const champ of config.fields) {
        const valeurBrute = donneesFormulaire[champ.name];
        const valeurVide = valeurBrute === undefined || valeurBrute === null || String(valeurBrute).trim() === '';
        if (champ.required && valeurVide) {
            throw new Error(`Le champ « ${champ.label} » est obligatoire.`);
        }
        colonnes.push(champ.name);
        if (valeurVide) {
            valeurs.push(null);
        }
        else if (champ.type === 'number') {
            const valeurNumerique = Number(valeurBrute);
            if (!Number.isFinite(valeurNumerique)) {
                throw new Error(`Le champ « ${champ.label} » doit être un nombre valide.`);
            }
            valeurs.push(valeurNumerique);
        }
        else {
            valeurs.push(String(valeurBrute));
        }
    }
    return { colonnes: colonnes, valeurs: valeurs };
}
// Ajoute un nouvel enregistrement dans la table choisie
async function creerEnregistrement (nomTable, donneesFormulaire) {
    const config = validerTableEtId(nomTable);
    const donnees = preparerValeursFormulaire(config, donneesFormulaire);
    const marqueurs = donnees.colonnes.map(() => '?');
    await runAsync(
        `INSERT INTO ${nomTable} (${donnees.colonnes.join(', ')}) VALUES (${marqueurs.join(', ')})`,
        donnees.valeurs
    );
}
// Met à jour un enregistrement existant dans la table choisie
async function modifierEnregistrement (nomTable, idElement, donneesFormulaire) {
    const config = validerTableEtId(nomTable, idElement);
    const donnees = preparerValeursFormulaire(config, donneesFormulaire);
    const affectations = donnees.colonnes.map(function (colonne) {
        return `${colonne} = ?`;
    });
    donnees.valeurs.push(idElement);
    const resultat = await runAsync(
        `UPDATE ${nomTable} SET ${affectations.join(', ')} WHERE id = ?`,
        donnees.valeurs
    );
    if (resultat.changes === 0) {
        throw new Error('Aucun enregistrement correspondant à cet identifiant.');
    }
}
// Supprime un enregistrement dans la table choisie
async function supprimerEnregistrement (nomTable, idElement) {
    validerTableEtId(nomTable, idElement);
    const resultat = await runAsync(
        `DELETE FROM ${nomTable} WHERE id = ?`,
        [idElement]
    );
    if (resultat.changes === 0) {
        throw new Error('Aucun enregistrement correspondant à cet identifiant.');
    }
    await runAsync(
        'DELETE FROM elements_mis_en_avant WHERE categorie = ? AND id_element = ?',
        [nomTable, idElement]
    );
}
module.exports = {
    estElementMisEnAvant,
    basculerElementMisEnAvant,
    elementEstMisEnAvant,
    obtenirDonneesAccueil,
    obtenirListeParCategorie,
    obtenirFicheDetaillee,
    rechercherElements,
    obtenirNomsDestroyer,
    obtenirDonneesAdmin,
    creerEnregistrement,
    modifierEnregistrement,
    supprimerEnregistrement
};