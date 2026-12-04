const { CATEGORIES } = require('../config/categories');

// Transforme une ligne SQL brute en objet propre pret a etre affiche dans fiche-produit.ejs
function normaliserFiche (categorieSlug, ligneSql)
{
    const statistiques = [];
    let typeReel = categorieSlug;

    if (CATEGORIES[categorieSlug] && CATEGORIES[categorieSlug].ficheSlug)
    {
        typeReel = CATEGORIES[categorieSlug].ficheSlug;
    }

    if (typeReel === 'arme')
    {
        statistiques.push(
            { label: 'Catégorie', valeur: ligneSql.categorie_arme },
            { label: 'Dégâts', valeur: ligneSql.degats },
            { label: 'Cadence', valeur: ligneSql.cadence ? `${ligneSql.cadence} cps/min` : null },
            { label: 'Chargeur', valeur: ligneSql.capacite_chargeur },
            { label: 'Pénétration', valeur: ligneSql.penetration }
        );
    }
    else if (typeReel === 'ennemi')
    {
        statistiques.push(
            { label: 'Faction', valeur: ligneSql.faction },
            { label: 'Menace', valeur: ligneSql.niveau_menace },
            { label: 'Blindage', valeur: ligneSql.blindage },
            { label: 'PV', valeur: ligneSql.pv },
            { label: 'Point faible', valeur: ligneSql.point_faible || ligneSql.points_faibles }
        );
    }
    else if (typeReel === 'equipement')
    {
        statistiques.push(
            { label: 'Type', valeur: ligneSql.type_equipement },
            { label: 'Passif', valeur: ligneSql.passif },
            { label: 'Bonus', valeur: ligneSql.valeur_bonus }
        );
    }
    else if (typeReel === 'pack')
    {
        statistiques.push(
            { label: 'Type de pack', valeur: ligneSql.type_pack },
            {
                label: 'Coût',
                valeur: ligneSql.prix_super_credits === 0 ? 'Gratuit' : `${ligneSql.prix_super_credits} Super-Crédits`
            }
        );
    }
    else if (typeReel === 'stratageme')
    {
        statistiques.push(
            { label: 'Catégorie', valeur: ligneSql.categorie_stratageme },
            { label: 'Code', valeur: ligneSql.code_entree },
            { label: 'Recharge', valeur: ligneSql.temps_recharge ? `${ligneSql.temps_recharge} s` : null },
            { label: 'Utilisations', valeur: ligneSql.utilisations_max }
        );
    }
    else if (typeReel === 'amelioration')
    {
        statistiques.push(
            { label: 'Module', valeur: ligneSql.module_vaisseau },
            { label: 'Échantillons communs', valeur: ligneSql.cout_echantillons_communs },
            { label: 'Échantillons rares', valeur: ligneSql.cout_echantillons_rares },
            { label: 'Super échantillons', valeur: ligneSql.cout_echantillons_super },
            { label: 'Effet', valeur: ligneSql.effet }
        );
    }

    const statistiquesValides = [];
    for (let i = 0; i < statistiques.length; i++)
    {
        const stat = statistiques[i];
        if (stat.valeur !== null && stat.valeur !== undefined && stat.valeur !== '')
        {
            statistiquesValides.push(stat);
        }
    }

    return {
        id: ligneSql.id,
        nom: ligneSql.nom,
        description: ligneSql.description || 'Aucune description disponible.',
        image: ligneSql.image || null,
        stats: statistiquesValides
    };
}

module.exports = { normaliserFiche };
