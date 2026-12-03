const {
    executerLecturePlusieurs,
    executerLectureUnique,
    executerModification
} = require('../db/database');
const { CATEGORIES, formaterCheminImage } = require('../config/categories');

// Configuration en memoire de l'element mis en avant sur la page d'accueil
let elementsMisEnAvant = [];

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
function filtrerStatistiquesValides (listeStats)
{
    const resultat = [];
    for (let i = 0; i < listeStats.length; i++)
    {
        const stat = listeStats[i];
        if (stat.valeur !== null && stat.valeur !== undefined && stat.valeur !== '')
        {
            resultat.push(stat);
        }
    }
    return resultat;
}

// Recupere les obligations de guerre (packs) liees a un element via une table N-N
async function obtenirLiensPacks (nomTableLiaison, colonneIdElement, idElement, prefixeLabel = 'Obligation de guerre : ')
{
    const lignes = await executerLecturePlusieurs(
        `SELECT p.id, p.nom, l.medailles FROM pack p
         INNER JOIN ${nomTableLiaison} l ON l.id_pack = p.id WHERE l.${colonneIdElement} = ?`,
        [idElement]
    );

    const liens = [];
    for (let i = 0; i < lignes.length; i++)
    {
        const pack = lignes[i];
        liens.push({
            label: `${prefixeLabel}${pack.nom} (${pack.medailles} médailles)`,
            url: `/fiche/pack/${pack.id}`
        });
    }
    return liens;
}


// Ajoute un element a la selection des elements mis en avant
function definirElementMisEnAvant(categorieSlug, idElement)
{
    const existeDeja = elementsMisEnAvant.some(element =>
        element.categorie === categorieSlug && element.id === idElement
    );

    if (!existeDeja)
    {
        elementsMisEnAvant.push({
            categorie: categorieSlug,
            id: idElement
        });
    }
}

// Recupere les informations completes d'un element
async function obtenirElementMisEnAvant(categorieSlug, idElement)
{
    const configCategorie = CATEGORIES[categorieSlug];

    if (!configCategorie)
    {
        return null;
    }

    const ligne = await executerLectureUnique(
        `SELECT * FROM ${configCategorie.table} WHERE id = ?`,
        [idElement]
    );

    if (!ligne)
    {
        return null;
    }

    return {
        id: ligne.id,
        categorieSlug: categorieSlug,
        categorieLabel: configCategorie.label,
        nom: ligne.nom,
        description: ligne.description || ligne.description_effet || 'Aucune description disponible.',
        image: formaterCheminImage(ligne.image || ligne.icone || null),
        url: `/fiche/${categorieSlug}/${ligne.id}`
    };
}

// Recupere tous les elements mis en avant
async function obtenirElementsMisEnAvant()
{
    if (elementsMisEnAvant.length === 0)
    {
        const dernierPack = await executerLectureUnique(
            'SELECT id FROM pack ORDER BY id DESC LIMIT 1'
        );

        if (!dernierPack)
        {
            return [];
        }

        return [await obtenirElementMisEnAvant('pack', dernierPack.id)];
    }

    const elements = await Promise.all(
        elementsMisEnAvant.map(element =>
            obtenirElementMisEnAvant(element.categorie, element.id)
        )
    );

    return elements.filter(Boolean);
}

// Recupere l'element mis en avant et les compteurs globaux pour la page d'accueil
async function obtenirDonneesAccueil ()
{
    const [
        elementsMisEnAvant,
        totalArmes,
        totalStratagemes,
        totalEquipements,
        totalAmeliorations,
        totalPacks,
        totalEnnemis
    ] = await Promise.all([
        obtenirElementsMisEnAvant(),
        executerLectureUnique('SELECT COUNT(*) AS total FROM arme'),
        executerLectureUnique('SELECT COUNT(*) AS total FROM stratageme'),
        executerLectureUnique('SELECT COUNT(*) AS total FROM equipement'),
        executerLectureUnique('SELECT COUNT(*) AS total FROM amelioration'),
        executerLectureUnique('SELECT COUNT(*) AS total FROM pack'),
        executerLectureUnique('SELECT COUNT(*) AS total FROM ennemi')
    ]);

    return {
        elementsMisEnAvant: elementsMisEnAvant,
        statsGlobales: {
            armes: totalArmes.total,
            stratagemes: totalStratagemes.total,
            equipements: totalEquipements.total,
            ameliorations: totalAmeliorations.total,
            packs: totalPacks.total,
            ennemis: totalEnnemis.total
        }
    };
}

// Recupere et formate la liste des elements d'une categorie donnee
async function obtenirListeParCategorie (slugCategorie, configCategorie = {})
{
    if (slugCategorie === 'arme')
    {
        const lignes = await executerLecturePlusieurs(
            'SELECT a.*, ta.nom AS type_nom, ta.emplacement FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme ORDER BY a.id'
        );

        const resultat = [];
        for (let i = 0; i < lignes.length; i++)
        {
            const ligne = lignes[i];
            const meta = [];
            if (ligne.emplacement)
            {
                meta.push({ texte: ligne.emplacement });
            }
            if (ligne.degats)
            {
                meta.push({ texte: `${ligne.degats} dégâts` });
            }
            if (ligne.penetration_blindage)
            {
                meta.push({ texte: `Pén. ${ligne.penetration_blindage}`, classe: 'badge-yellow' });
            }

            resultat.push({
                id: ligne.id,
                categorieSlug: 'arme',
                categorieLabel: 'Arme',
                nom: ligne.nom,
                description: ligne.description || '',
                badge: ligne.type_nom,
                url: `/fiche/arme/${ligne.id}`,
                meta: meta,
                badges: meta
            });
        }
        return resultat;
    }

    if (slugCategorie === 'stratageme')
    {
        const lignes = await executerLecturePlusieurs(
            'SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme ORDER BY s.id'
        );

        const resultat = [];
        for (let i = 0; i < lignes.length; i++)
        {
            const ligne = lignes[i];
            const meta = [];
            if (ligne.combinaison)
            {
                meta.push({ texte: ligne.combinaison, classe: 'badge-yellow' });
            }
            if (ligne.temps_recharge)
            {
                meta.push({ texte: `${ligne.temps_recharge}s` });
            }

            resultat.push({
                id: ligne.id,
                categorieSlug: 'stratageme',
                categorieLabel: 'Stratagème',
                nom: ligne.nom,
                description: ligne.description || '',
                badge: ligne.type_nom,
                url: `/fiche/stratageme/${ligne.id}`,
                meta: meta,
                badges: meta
            });
        }
        return resultat;
    }

    if (slugCategorie === 'amelioration')
    {
        const [lignes, couts] = await Promise.all([
            executerLecturePlusieurs('SELECT * FROM amelioration ORDER BY niveau_tier, id'),
            executerLecturePlusieurs(
                'SELECT c.id_amelioration, c.quantite, te.id AS id_type, te.nom FROM couter c INNER JOIN type_echantillon te ON te.id = c.id_type_echantillon ORDER BY te.id'
            )
        ]);

        const classesBadges = { 1: 'badge-commun', 2: 'badge-rare', 3: 'badge-super' };
        const resultat = [];

        for (let i = 0; i < lignes.length; i++)
        {
            const ligne = lignes[i];
            const meta = [];

            for (let j = 0; j < couts.length; j++)
            {
                const cout = couts[j];
                if (cout.id_amelioration === ligne.id)
                {
                    meta.push({
                        texte: `${cout.quantite} ${cout.nom}`,
                        classe: classesBadges[cout.id_type] || ''
                    });
                }
            }

            resultat.push({
                id: ligne.id,
                categorieSlug: 'amelioration',
                categorieLabel: 'Amélioration',
                nom: ligne.nom,
                description: ligne.description_effet || '',
                url: `/fiche/amelioration/${ligne.id}`,
                badge: ligne.branche ? `${ligne.branche} (Tier ${ligne.niveau_tier})` : `Tier ${ligne.niveau_tier}`,
                meta: meta,
                badges: meta
            });
        }
        return resultat;
    }

    if (slugCategorie === 'equipement')
    {
        const lignes = await executerLecturePlusieurs(
            'SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement ORDER BY e.id'
        );

        const resultat = [];
        for (let i = 0; i < lignes.length; i++)
        {
            const ligne = lignes[i];
            const meta = [];
            if (ligne.effets)
            {
                meta.push({ texte: ligne.effets, classe: 'badge-yellow' });
            }
            if (ligne.resistance)
            {
                meta.push({ texte: `Armure ${ligne.resistance}` });
            }

            resultat.push({
                id: ligne.id,
                categorieSlug: 'equipement',
                categorieLabel: 'Équipement',
                nom: ligne.nom,
                description: ligne.description || '',
                badge: ligne.type_nom,
                url: `/fiche/equipement/${ligne.id}`,
                meta: meta,
                badges: meta
            });
        }
        return resultat;
    }

    if (slugCategorie === 'pack')
    {
        const lignes = await executerLecturePlusieurs('SELECT * FROM pack ORDER BY id');

        const resultat = [];
        for (let i = 0; i < lignes.length; i++)
        {
            const ligne = lignes[i];
            const meta = [{ texte: ligne.type_pack, classe: 'badge-yellow' }];
            if (ligne.date_sortie)
            {
                meta.push({ texte: ligne.date_sortie });
            }

            resultat.push({
                id: ligne.id,
                categorieSlug: 'pack',
                categorieLabel: 'Pack',
                nom: ligne.nom,
                description: ligne.description || '',
                url: `/fiche/pack/${ligne.id}`,
                badge: ligne.prix === 0 ? 'Gratuit' : `${ligne.prix} SC`,
                meta: meta,
                badges: meta
            });
        }
        return resultat;
    }

    if (slugCategorie === 'ennemi')
    {
        const clauseWhere = configCategorie.faction ? 'WHERE LOWER(f.nom) = LOWER(?)' : '';
        const parametres = configCategorie.faction ? [configCategorie.faction] : [];

        const lignes = await executerLecturePlusieurs(
            `SELECT en.*, f.nom AS faction_nom, te.nom AS type_nom FROM ennemi en
             INNER JOIN faction f ON f.id = en.id_faction
             LEFT JOIN type_ennemi te ON te.id = en.id_type_ennemi ${clauseWhere} ORDER BY en.id`,
            parametres
        );

        const resultat = [];
        for (let i = 0; i < lignes.length; i++)
        {
            const ligne = lignes[i];
            const meta = [];
            if (ligne.type_nom)
            {
                meta.push({ texte: ligne.type_nom });
            }
            if (ligne.blindage)
            {
                meta.push({ texte: `Blindage : ${ligne.blindage}`, classe: 'badge-yellow' });
            }
            if (ligne.pv)
            {
                meta.push({ texte: `${ligne.pv} PV` });
            }

            resultat.push({
                id: ligne.id,
                categorieSlug: 'ennemi',
                categorieLabel: 'Ennemi',
                nom: ligne.nom,
                description: ligne.description || '',
                badge: ligne.faction_nom,
                url: `/fiche/ennemi/${ligne.id}`,
                meta: meta,
                badges: meta
            });
        }
        return resultat;
    }

    return [];
}

// Recupere le detail complet d'un element pour sa page fiche
async function obtenirFicheDetaillee (categorie, idElement)
{
    let retourListeUrl = `/liste/${categorie}`;
    let activeSlug = categorie;

    if (categorie === 'arme')
    {
        const ligne = await executerLectureUnique(
            'SELECT a.*, ta.nom AS type_nom, ta.emplacement, ta.sous_categorie FROM arme a LEFT JOIN type_arme ta ON ta.id = a.id_type_arme WHERE a.id = ?',
            [idElement]
        );
        if (!ligne)
        {
            return null;
        }

        const elementsLies = await obtenirLiensPacks('avoir_arme', 'id_arme', idElement);
        return {
            retourListeUrl: retourListeUrl,
            activeSlug: activeSlug,
            elementsLies: elementsLies,
            fiche: {
                id: ligne.id,
                nom: ligne.nom,
                description: ligne.description || 'Aucune description disponible.',
                image: formaterCheminImage(ligne.image),
                stats: filtrerStatistiquesValides([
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
                ])
            }
        };
    }

    if (categorie === 'stratageme')
    {
        const ligne = await executerLectureUnique(
            'SELECT s.*, ts.nom AS type_nom FROM stratageme s LEFT JOIN type_stratageme ts ON ts.id = s.id_type_stratageme WHERE s.id = ?',
            [idElement]
        );
        if (!ligne)
        {
            return null;
        }

        const elementsLies = await obtenirLiensPacks('avoir_stratageme', 'id_stratageme', idElement);
        return {
            retourListeUrl: retourListeUrl,
            activeSlug: activeSlug,
            elementsLies: elementsLies,
            fiche: {
                id: ligne.id,
                nom: ligne.nom,
                description: ligne.description || 'Aucune description disponible.',
                image: formaterCheminImage(ligne.icone),
                stats: filtrerStatistiquesValides([
                    { label: 'Catégorie', valeur: ligne.type_nom },
                    { label: 'Combinaison', valeur: ligne.combinaison, isCode: true },
                    { label: 'Temps d’appel', valeur: ligne.temps_appel ? `${ligne.temps_appel} s` : null },
                    { label: 'Temps de recharge', valeur: ligne.temps_recharge ? `${ligne.temps_recharge} s` : null },
                    { label: 'Utilisations', valeur: ligne.nb_utilisations ?? 'Illimité' },
                    { label: 'Coût réquisition', valeur: ligne.cout_requisition !== null ? `${ligne.cout_requisition} R` : null },
                    { label: 'Niveau requis', valeur: ligne.niveau_deblocage },
                    { label: 'Obtention', valeur: ligne.condition_obtention }
                ])
            }
        };
    }

    if (categorie === 'equipement')
    {
        const ligne = await executerLectureUnique(
            'SELECT e.*, te.nom AS type_nom FROM equipement e LEFT JOIN type_equipement te ON te.id = e.id_type_equipement WHERE e.id = ?',
            [idElement]
        );
        if (!ligne)
        {
            return null;
        }

        const elementsLies = await obtenirLiensPacks('avoir_equipement', 'id_equipement', idElement);
        return {
            retourListeUrl: retourListeUrl,
            activeSlug: activeSlug,
            elementsLies: elementsLies,
            fiche: {
                id: ligne.id,
                nom: ligne.nom,
                description: ligne.description || 'Aucune description disponible.',
                image: formaterCheminImage(ligne.image),
                stats: filtrerStatistiquesValides([
                    { label: 'Type d’équipement', valeur: ligne.type_nom },
                    { label: 'Indice d’armure', valeur: ligne.resistance },
                    { label: 'Vitesse', valeur: ligne.vitesse },
                    { label: 'Régén. endurance', valeur: ligne.regen_endurance },
                    { label: 'Passif', valeur: ligne.effets },
                    { label: 'Prix Super-Boutique', valeur: ligne.prix_supercredit ? `${ligne.prix_supercredit} SC` : null },
                    { label: 'Obtention', valeur: ligne.condition_obtention }
                ])
            }
        };
    }

    if (categorie === 'amelioration')
    {
        const ligne = await executerLectureUnique('SELECT * FROM amelioration WHERE id = ?', [idElement]);
        if (!ligne)
        {
            return null;
        }

        const couts = await executerLecturePlusieurs(
            'SELECT c.quantite, te.nom FROM couter c INNER JOIN type_echantillon te ON te.id = c.id_type_echantillon WHERE c.id_amelioration = ? ORDER BY te.id',
            [idElement]
        );

        const stats = [
            { label: 'Module / Branche', valeur: ligne.branche },
            { label: 'Niveau (Tier)', valeur: `Tier ${ligne.niveau_tier}` },
            { label: 'Coût réquisition', valeur: `${ligne.cout_requisition} R` }
        ];

        for (let i = 0; i < couts.length; i++)
        {
            stats.push({ label: couts[i].nom, valeur: `${couts[i].quantite}` });
        }

        return {
            retourListeUrl: retourListeUrl,
            activeSlug: activeSlug,
            elementsLies: [],
            fiche: {
                id: ligne.id,
                nom: ligne.nom,
                description: ligne.description_effet || 'Aucune description disponible.',
                image: formaterCheminImage(ligne.image),
                stats: stats
            }
        };
    }

    if (categorie === 'ennemi')
    {
        const ligne = await executerLectureUnique(
            'SELECT en.*, f.nom AS faction_nom, te.nom AS type_nom FROM ennemi en INNER JOIN faction f ON f.id = en.id_faction LEFT JOIN type_ennemi te ON te.id = en.id_type_ennemi WHERE en.id = ?',
            [idElement]
        );
        if (!ligne)
        {
            return null;
        }

        if (ligne.faction_nom)
        {
            activeSlug = ligne.faction_nom.toLowerCase();
            retourListeUrl = `/liste/${activeSlug}`;
        }

        return {
            retourListeUrl: retourListeUrl,
            activeSlug: activeSlug,
            elementsLies: [],
            fiche: {
                id: ligne.id,
                nom: ligne.nom,
                description: ligne.description || 'Aucune description disponible.',
                image: formaterCheminImage(ligne.image),
                stats: filtrerStatistiquesValides([
                    { label: 'Faction', valeur: ligne.faction_nom },
                    { label: 'Classe', valeur: ligne.type_nom },
                    { label: 'Blindage', valeur: ligne.blindage },
                    { label: 'Points de vie', valeur: ligne.pv ? `${ligne.pv} PV` : null },
                    { label: 'Dégâts', valeur: ligne.degats },
                    { label: 'Vitesse', valeur: ligne.vitesse ? `${ligne.vitesse} m/s` : null },
                    { label: 'Points faibles', valeur: ligne.points_faibles },
                    { label: 'Capacités spéciales', valeur: ligne.capacites_speciales }
                ])
            }
        };
    }

    if (categorie === 'pack')
    {
        const ligne = await executerLectureUnique('SELECT * FROM pack WHERE id = ?', [idElement]);
        if (!ligne)
        {
            return null;
        }

        const [armes, equipements, stratagemes] = await Promise.all([
            executerLecturePlusieurs('SELECT a.id, a.nom, aa.medailles FROM arme a INNER JOIN avoir_arme aa ON aa.id_arme = a.id WHERE aa.id_pack = ?', [idElement]),
            executerLecturePlusieurs('SELECT e.id, e.nom, ae.medailles FROM equipement e INNER JOIN avoir_equipement ae ON ae.id_equipement = e.id WHERE ae.id_pack = ?', [idElement]),
            executerLecturePlusieurs('SELECT s.id, s.nom, ast.medailles FROM stratageme s INNER JOIN avoir_stratageme ast ON ast.id_stratageme = s.id WHERE ast.id_pack = ?', [idElement])
        ]);

        const elementsLies = [];
        for (let i = 0; i < armes.length; i++)
        {
            elementsLies.push({ label: `Arme : ${armes[i].nom} (${armes[i].medailles} médailles)`, url: `/fiche/arme/${armes[i].id}` });
        }
        for (let i = 0; i < equipements.length; i++)
        {
            elementsLies.push({ label: `Équipement : ${equipements[i].nom} (${equipements[i].medailles} médailles)`, url: `/fiche/equipement/${equipements[i].id}` });
        }
        for (let i = 0; i < stratagemes.length; i++)
        {
            elementsLies.push({ label: `Stratagème : ${stratagemes[i].nom} (${stratagemes[i].medailles} médailles)`, url: `/fiche/stratageme/${stratagemes[i].id}` });
        }

        return {
            retourListeUrl: retourListeUrl,
            activeSlug: activeSlug,
            fiche: {
                id: ligne.id,
                nom: ligne.nom,
                description: ligne.description || 'Aucune description disponible.',
                image: formaterCheminImage(ligne.image),
                stats: filtrerStatistiquesValides([
                    { label: 'Type de pack', valeur: ligne.type_pack },
                    { label: 'Coût', valeur: ligne.prix === 0 ? 'Gratuit' : `${ligne.prix} Super-Crédits` },
                    { label: 'Date de sortie', valeur: ligne.date_sortie }
                ])
            },
            elementsLies: elementsLies
        };
    }

    return null;
}

// Recherche globale multi-criteres dans toutes les categories
async function rechercherElements (filtres)
{
    const lignesTypes = await executerLecturePlusieurs('SELECT nom FROM type_stratageme ORDER BY id');
    const categoriesStratageme = [];
    for (let i = 0; i < lignesTypes.length; i++)
    {
        categoriesStratageme.push(lignesTypes[i].nom);
    }

    const toutesCategories = ['arme', 'stratageme', 'amelioration', 'equipement', 'pack', 'ennemi'];
    let categoriesCibles = toutesCategories;

    if (filtres.type !== 'all' && toutesCategories.includes(filtres.type))
    {
        categoriesCibles = [filtres.type];
    }

    const promessesListes = [];
    for (let i = 0; i < categoriesCibles.length; i++)
    {
        promessesListes.push(obtenirListeParCategorie(categoriesCibles[i]));
    }

    const listes = await Promise.all(promessesListes);
    let resultats = listes.flat();

    // Filtre par mot-cle dans le nom ou la description
    if (filtres.q)
    {
        const rechercheMinuscule = filtres.q.toLowerCase();
        const filtrageMotCle = [];

        for (let i = 0; i < resultats.length; i++)
        {
            const item = resultats[i];
            const dansNom = item.nom.toLowerCase().includes(rechercheMinuscule);
            const dansDescription = item.description.toLowerCase().includes(rechercheMinuscule);

            if (dansNom || dansDescription)
            {
                filtrageMotCle.push(item);
            }
        }
        resultats = filtrageMotCle;
    }

    // Filtre par type d'echantillon requis sur les ameliorations
    if (filtres.echantillon)
    {
        const correspondanceEchantillon = { communs: 'commun', rares: 'rare', super: 'super' };
        const motEchantillon = correspondanceEchantillon[filtres.echantillon] || filtres.echantillon;
        const filtrageEchantillon = [];

        for (let i = 0; i < resultats.length; i++)
        {
            const item = resultats[i];
            if (item.url.startsWith('/fiche/amelioration/'))
            {
                let correspond = false;
                for (let j = 0; j < item.meta.length; j++)
                {
                    if (item.meta[j].texte.toLowerCase().includes(motEchantillon))
                    {
                        correspond = true;
                    }
                }
                if (correspond)
                {
                    filtrageEchantillon.push(item);
                }
            }
        }
        resultats = filtrageEchantillon;
    }

    // Filtre par categorie de stratageme
    if (filtres.cat_stratageme)
    {
        const filtrageStratageme = [];
        for (let i = 0; i < resultats.length; i++)
        {
            const item = resultats[i];
            if (item.url.startsWith('/fiche/stratageme/') && item.badge === filtres.cat_stratageme)
            {
                filtrageStratageme.push(item);
            }
        }
        resultats = filtrageStratageme;
    }

    // Filtre par faction ennemie
    if (filtres.faction)
    {
        const filtrageFaction = [];
        for (let i = 0; i < resultats.length; i++)
        {
            const item = resultats[i];
            if (item.url.startsWith('/fiche/ennemi/') && item.badge === filtres.faction)
            {
                filtrageFaction.push(item);
            }
        }
        resultats = filtrageFaction;
    }

    // Filtre par niveau de penetration d'armure
    if (filtres.penetration)
    {
        const correspondancePenetration = {
            'Légère': ['Pén. 1', 'Pén. 2', 'Léger'],
            'Moyenne': ['Pén. 3', 'Moyen'],
            'Lourde': ['Pén. 4', 'Lourd'],
            'Anti-char': ['Pén. 5', 'Pén. 6', 'Antichar']
        };
        const motsClesPenetration = correspondancePenetration[filtres.penetration] || [];
        const filtragePenetration = [];

        for (let i = 0; i < resultats.length; i++)
        {
            const item = resultats[i];
            let correspond = false;

            for (let j = 0; j < item.meta.length; j++)
            {
                for (let k = 0; k < motsClesPenetration.length; k++)
                {
                    if (item.meta[j].texte.includes(motsClesPenetration[k]))
                    {
                        correspond = true;
                    }
                }
            }

            if (correspond)
            {
                filtragePenetration.push(item);
            }
        }
        resultats = filtragePenetration;
    }

    return {
        categoriesStratageme: categoriesStratageme,
        resultats: resultats
    };
}

// Recupere les prefixes et suffixes officiels du Super Destroyer
async function obtenirNomsDestroyer ()
{
    const [lignesPrefixes, lignesSuffixes] = await Promise.all([
        executerLecturePlusieurs('SELECT libelle FROM prefixe_navire ORDER BY id'),
        executerLecturePlusieurs('SELECT libelle FROM suffixe_navire ORDER BY id')
    ]);

    const prefixes = [];
    for (let i = 0; i < lignesPrefixes.length; i++)
    {
        prefixes.push(lignesPrefixes[i].libelle);
    }

    const suffixes = [];
    for (let i = 0; i < lignesSuffixes.length; i++)
    {
        suffixes.push(lignesSuffixes[i].libelle);
    }

    return {
        prefixes: prefixes,
        suffixes: suffixes
    };
}

// Recupere les donnees necessaires a la page d'administration de la base
async function obtenirDonneesAdmin (nomTableDemande, idEdition)
{
    const activeTable = CONFIG_TABLES_ADMIN[nomTableDemande] ? nomTableDemande : 'arme';
    const currentConfig = CONFIG_TABLES_ADMIN[activeTable];

    const rows = await executerLecturePlusieurs(`SELECT * FROM ${activeTable} ORDER BY id DESC`);
    let editItem = null;

    if (idEdition)
    {
        editItem = await executerLectureUnique(`SELECT * FROM ${activeTable} WHERE id = ?`, [idEdition]);
    }

    return {
        tablesConfig: CONFIG_TABLES_ADMIN,
        activeTable: activeTable,
        currentConfig: currentConfig,
        rows: rows,
        editItem: editItem,
        elementMisEnAvant: configElementMisEnAvant
    };
}

// Convertit et valide les champs reçus depuis le formulaire d'administration.
function preparerValeursFormulaire (config, donneesFormulaire)
{
    const colonnes = [];
    const valeurs = [];

    for (let i = 0; i < config.fields.length; i++)
    {
        const champ = config.fields[i];
        const valeurBrute = donneesFormulaire[champ.name];
        const valeurVide = valeurBrute === undefined || valeurBrute === null || String(valeurBrute).trim() === '';

        if (champ.required && valeurVide)
        {
            throw new Error(`Le champ « ${champ.label} » est obligatoire.`);
        }

        colonnes.push(champ.name);

        if (valeurVide)
        {
            valeurs.push(null);
        }
        else if (champ.type === 'number')
        {
            const valeurNumerique = Number(valeurBrute);
            if (!Number.isFinite(valeurNumerique))
            {
                throw new Error(`Le champ « ${champ.label} » doit être un nombre valide.`);
            }
            valeurs.push(valeurNumerique);
        }
        else
        {
            valeurs.push(String(valeurBrute));
        }
    }

    return { colonnes: colonnes, valeurs: valeurs };
}

// Ajoute un nouvel enregistrement dans la table choisie
async function creerEnregistrement (nomTable, donneesFormulaire)
{
    const config = CONFIG_TABLES_ADMIN[nomTable];
    if (!config)
    {
        throw new Error('Table invalide.');
    }

    const donnees = preparerValeursFormulaire(config, donneesFormulaire);
    const marqueurs = donnees.colonnes.map(function () { return '?'; });

    await executerModification(
        `INSERT INTO ${nomTable} (${donnees.colonnes.join(', ')}) VALUES (${marqueurs.join(', ')})`,
        donnees.valeurs
    );
}

// Met à jour un enregistrement existant dans la table choisie
async function modifierEnregistrement (nomTable, idElement, donneesFormulaire)
{
    const config = CONFIG_TABLES_ADMIN[nomTable];
    if (!config)
    {
        throw new Error('Table invalide.');
    }
    if (!Number.isInteger(idElement) || idElement <= 0)
    {
        throw new Error('Identifiant invalide.');
    }

    const donnees = preparerValeursFormulaire(config, donneesFormulaire);
    const affectations = donnees.colonnes.map(function (colonne) { return `${colonne} = ?`; });
    donnees.valeurs.push(idElement);

    const resultat = await executerModification(
        `UPDATE ${nomTable} SET ${affectations.join(', ')} WHERE id = ?`,
        donnees.valeurs
    );

    if (resultat.changes === 0)
    {
        throw new Error('Aucun enregistrement correspondant à cet identifiant.');
    }
}

// Supprime un enregistrement dans la table choisie
async function supprimerEnregistrement (nomTable, idElement)
{
    const config = CONFIG_TABLES_ADMIN[nomTable];
    if (!config)
    {
        throw new Error('Table invalide.');
    }
    if (!Number.isInteger(idElement) || idElement <= 0)
    {
        throw new Error('Identifiant invalide.');
    }

    const resultat = await executerModification(`DELETE FROM ${nomTable} WHERE id = ?`, [idElement]);
    if (resultat.changes === 0)
    {
        throw new Error('Aucun enregistrement correspondant à cet identifiant.');
    }
}

module.exports = {
    definirElementMisEnAvant,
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