function factionCfg(label, slug) {
  return {
    label,
    faction: label,
    ficheSlug: 'ennemi',
    menuSlug: slug
  };
}

const CATEGORIES = {
  pack: { label: 'Packs' },
  stratageme: { label: 'Stratagèmes' },
  arme: { label: 'Armes' },
  equipement: { label: 'Équipements' },
  amelioration: { label: 'Améliorations' },
  ennemi: { label: 'Tous les ennemis', ficheSlug: 'ennemi' },
  terminides: factionCfg('Terminides', 'terminides'),
  automatons: factionCfg('Automatons', 'automatons'),
  illuministes: factionCfg('Illuministes', 'illuministes'),
  illumines: factionCfg('Illuministes', 'illuministes'),
  'illuminés': factionCfg('Illuministes', 'illuministes')
};

function getMenuCategories() {
  return {
    catalogue: [
      { slug: 'pack', label: CATEGORIES.pack.label },
      { slug: 'stratageme', label: CATEGORIES.stratageme.label },
      { slug: 'arme', label: CATEGORIES.arme.label },
      { slug: 'equipement', label: CATEGORIES.equipement.label },
      { slug: 'amelioration', label: CATEGORIES.amelioration.label }
    ],
    factions: [
      { slug: 'terminides', label: CATEGORIES.terminides.label },
      { slug: 'automatons', label: CATEGORIES.automatons.label },
      { slug: 'illuministes', label: CATEGORIES.illuministes.label }
    ]
  };
}

function formatImagePath(image) {
  if (!image) return null;

  if (
    image.startsWith('http://') ||
    image.startsWith('https://') ||
    image.startsWith('/')
  ) {
    return image;
  }

  return `/images/${image}`;
}

module.exports = { CATEGORIES, getMenuCategories, formatImagePath };