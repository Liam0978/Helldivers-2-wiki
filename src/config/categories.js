// Configuration centralisée des catégories, factions et liens du menu latéral
const CATEGORIES = {
  // Catalogue (singulier + pluriel pour éviter les 404 dans l'URL)
  pack: { table: 'pack', label: 'Packs', groupe: 'catalogue', ficheSlug: 'pack', menuSlug: 'pack' },
  packs: { table: 'pack', label: 'Packs', groupe: 'catalogue', ficheSlug: 'pack', menuSlug: 'pack' },

  stratageme: { table: 'stratageme', label: 'Stratagèmes', groupe: 'catalogue', ficheSlug: 'stratageme', menuSlug: 'stratageme' },
  stratagemes: { table: 'stratageme', label: 'Stratagèmes', groupe: 'catalogue', ficheSlug: 'stratageme', menuSlug: 'stratageme' },

  arme: { table: 'arme', label: 'Armes', groupe: 'catalogue', ficheSlug: 'arme', menuSlug: 'arme' },
  armes: { table: 'arme', label: 'Armes', groupe: 'catalogue', ficheSlug: 'arme', menuSlug: 'arme' },

  equipement: { table: 'equipement', label: 'Équipements', groupe: 'catalogue', ficheSlug: 'equipement', menuSlug: 'equipement' },
  equipements: { table: 'equipement', label: 'Équipements', groupe: 'catalogue', ficheSlug: 'equipement', menuSlug: 'equipement' },

  amelioration: { table: 'amelioration', label: 'Améliorations', groupe: 'catalogue', ficheSlug: 'amelioration', menuSlug: 'amelioration' },
  ameliorations: { table: 'amelioration', label: 'Améliorations', groupe: 'catalogue', ficheSlug: 'amelioration', menuSlug: 'amelioration' },

  // Factions ennemies
  terminides: {
    table: 'ennemi',
    label: 'Terminides',
    groupe: 'faction',
    faction: 'Terminides',
    ficheSlug: 'ennemi',
    menuSlug: 'terminides'
  },
  automatons: {
    table: 'ennemi',
    label: 'Automatons',
    groupe: 'faction',
    faction: 'Automatons',
    ficheSlug: 'ennemi',
    menuSlug: 'automatons'
  },
  illuministes: {
    table: 'ennemi',
    label: 'Illuministes',
    groupe: 'faction',
    faction: 'Illuministes',
    ficheSlug: 'ennemi',
    menuSlug: 'illuministes'
  },
  illumines: {
    table: 'ennemi',
    label: 'Illuministes',
    groupe: 'faction',
    faction: 'Illuministes',
    ficheSlug: 'ennemi',
    menuSlug: 'illuministes'
  },
  'illuminés': {
    table: 'ennemi',
    label: 'Illuministes',
    groupe: 'faction',
    faction: 'Illuministes',
    ficheSlug: 'ennemi',
    menuSlug: 'illuministes'
  },

  // Accès global aux ennemis (/liste/ennemi, /liste/ennemis, /liste/factions ou /fiche/ennemi/:id)
  ennemi: { table: 'ennemi', label: 'Tous les ennemis', groupe: 'catalogue', ficheSlug: 'ennemi', menuSlug: 'ennemi' },
  ennemis: { table: 'ennemi', label: 'Tous les ennemis', groupe: 'catalogue', ficheSlug: 'ennemi', menuSlug: 'ennemi' },
  factions: { table: 'ennemi', label: 'Ennemis par faction', groupe: 'catalogue', ficheSlug: 'ennemi', menuSlug: 'ennemi' }
};

// Liens affichés dans la barre latérale gauche
function getMenuCategories() {
  return {
    catalogue: [
      { slug: 'pack', label: 'Packs' },
      { slug: 'stratageme', label: 'Stratagèmes' },
      { slug: 'arme', label: 'Armes' },
      { slug: 'equipement', label: 'Équipements' },
      { slug: 'amelioration', label: 'Améliorations' }
    ],
    factions: [
      { slug: 'terminides', label: 'Terminides' },
      { slug: 'automatons', label: 'Automatons' },
      { slug: 'illuministes', label: 'Illuministes' }
    ]
  };
}

// Normalise le chemin des images vers /images/...
function formatImagePath(img) {
  if (!img) return null;
  if (img.startsWith('/') || img.startsWith('http://') || img.startsWith('https://')) return img;
  return '/images/' + img;
}

module.exports = { CATEGORIES, getMenuCategories, formatImagePath };