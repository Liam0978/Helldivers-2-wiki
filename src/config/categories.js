
const factionCfg = (label, slug) => ({
  table: 'ennemi',
  label,
  faction: label,
  ficheSlug: 'ennemi',
  menuSlug: slug
});

const CATEGORIES = {
  pack: {
    table: 'pack',
    label: 'Packs'
  },
  stratageme: {
    table: 'stratageme',
    label: 'Stratagèmes'
  },
  arme: {
    table: 'arme',
    label: 'Armes'
  },
  equipement: {
    table: 'equipement',
    label: 'Équipements'
  },
  amelioration: {
    table: 'amelioration',
    label: 'Améliorations'
  },
  ennemi: {
    table: 'ennemi',
    label: 'Tous les ennemis',
    ficheSlug: 'ennemi'
  },
  terminides: factionCfg('Terminides', 'terminides'),
  automatons: factionCfg('Automatons', 'automatons'),
  illuministes: factionCfg('Illuministes', 'illuministes'),
  illumines: factionCfg('Illuministes', 'illuministes'),
  'illuminés': factionCfg('Illuministes', 'illuministes')
};

const getMenuCategories = () => ({
  catalogue: ['pack', 'stratageme', 'arme', 'equipement', 'amelioration']
    .map((slug) => ({
      slug,
      label: CATEGORIES[slug].label
    })),
  factions: ['terminides', 'automatons', 'illuministes']
    .map((slug) => ({
      slug,
      label: CATEGORIES[slug].label
    }))
});

const formatImagePath = (img) => {
  if (!img) return null;

  return /^(https?:\/\/|\/)/.test(img)
    ? img
    : `/images/${img}`;
};

module.exports = {
  CATEGORIES,
  getMenuCategories,
  formatImagePath
};
