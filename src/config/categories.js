const factionCfg = (label, slug) => ({ label, faction: label, ficheSlug: 'ennemi', menuSlug: slug });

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

const getMenuCategories = () => ({
  catalogue: ['pack', 'stratageme', 'arme', 'equipement', 'amelioration'].map((slug) => ({ slug, label: CATEGORIES[slug].label })),
  factions: ['terminides', 'automatons', 'illuministes'].map((slug) => ({ slug, label: CATEGORIES[slug].label }))
});

const formatImagePath = (img) => (!img ? null : /^(https?:\/\/|\/)/.test(img) ? img : `/images/${img}`);

module.exports = { CATEGORIES, getMenuCategories, formatImagePath };