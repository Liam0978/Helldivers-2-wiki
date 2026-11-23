const { allAsync, getAsync } = require('../db/database');

// Vérifie si une colonne existe dans une table (permet de supporter la colonne "faction" ET "id_faction")
async function colonneExiste(table, colonne) {
  const colonnes = await allAsync(`PRAGMA table_info(${table})`);
  return colonnes.some((col) => col.name === colonne);
}

// Récupère le dernier pack pour la page d'accueil
async function getPackMisEnAvant() {
  return getAsync('SELECT * FROM pack ORDER BY id DESC LIMIT 1');
}

// Récupère tous les éléments d'une catégorie ou d'une faction (Terminides, Automatons, Illuministes)
async function getElementsParCategorie(cfg) {
  if (cfg.faction) {
    const utiliseIdFaction = await colonneExiste('ennemi', 'id_faction');

    // Cas 1 : schéma relationnel complet avec table faction + clé étrangère id_faction
    if (utiliseIdFaction) {
      return allAsync(
        `SELECT e.*, f.nom AS faction
         FROM ennemi e
         LEFT JOIN faction f ON f.id = e.id_faction
         WHERE LOWER(f.nom) = LOWER(?) OR e.id_faction = ?
         ORDER BY e.id ASC`,
        [cfg.faction, cfg.factionId]
      );
    }

    // Cas 2 : schéma SQLite simplifié avec colonne texte "faction"
    return allAsync(
      `SELECT * FROM ${cfg.table} WHERE LOWER(faction) = LOWER(?) ORDER BY id ASC`,
      [cfg.faction]
    );
  }

  return allAsync(`SELECT * FROM ${cfg.table} ORDER BY id ASC`);
}

// Récupère un élément précis par son ID pour sa fiche détaillée
async function getElementParId(cfg, id) {
  if (cfg.table === 'ennemi') {
    const utiliseIdFaction = await colonneExiste('ennemi', 'id_faction');
    if (utiliseIdFaction) {
      return getAsync(
        `SELECT e.*, f.nom AS faction
         FROM ennemi e
         LEFT JOIN faction f ON f.id = e.id_faction
         WHERE e.id = ?`,
        [id]
      );
    }
  }

  return getAsync(`SELECT * FROM ${cfg.table} WHERE id = ?`, [id]);
}

// Récupère les armes et équipements inclus dans un pack
async function getContenuPack(packId) {
  const armes = await allAsync(
    `SELECT a.id, a.nom FROM arme a
     INNER JOIN pack_arme pa ON pa.arme_id = a.id
     WHERE pa.pack_id = ?`,
    [packId]
  );

  const equipements = await allAsync(
    `SELECT e.id, e.nom FROM equipement e
     INNER JOIN pack_equipement pe ON pe.equipement_id = e.id
     WHERE pe.pack_id = ?`,
    [packId]
  );

  return [
    ...armes.map((a) => ({ label: `Arme : ${a.nom}`, url: `/fiche/arme/${a.id}` })),
    ...equipements.map((e) => ({ label: `Équipement : ${e.nom}`, url: `/fiche/equipement/${e.id}` }))
  ];
}

module.exports = {
  getPackMisEnAvant,
  getElementsParCategorie,
  getElementParId,
  getContenuPack
};