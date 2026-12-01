const { CATEGORIES } = require('../config/categories');

// Transforme une ligne SQL brute en objet propre prêt à être affiché dans fiche-produit.ejs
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
      { label: 'Blindage', valeur: row.blindage },
      { label: 'PV', valeur: row.pv },
      { label: 'Point faible', valeur: row.point_faible || row.points_faibles }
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
    // On retire les statistiques vides ou nulles
    stats: stats.filter((s) => s.valeur !== null && s.valeur !== undefined && s.valeur !== '')
  };
}

module.exports = { normaliserFiche };