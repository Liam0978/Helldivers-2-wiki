// Construit la configuration d'une faction ennemie pour le menu et les listes
function creerConfigFaction (nomAffiche, slugMenu)
{
    return {
        table: 'ennemi',
        label: nomAffiche,
        faction: nomAffiche,
        ficheSlug: 'ennemi',
        menuSlug: slugMenu
    };
}

// Dictionnaire central des categories accessibles dans l'URL
const CATEGORIES = {
    pack: { table: 'pack', label: 'Packs' },
    stratageme: { table: 'stratageme', label: 'Stratagèmes' },
    arme: { table: 'arme', label: 'Armes' },
    equipement: { table: 'equipement', label: 'Équipements' },
    amelioration: { table: 'amelioration', label: 'Améliorations' },
    ennemi: { table: 'ennemi', label: 'Tous les ennemis', ficheSlug: 'ennemi' },
    terminides: creerConfigFaction('Terminides', 'terminides'),
    automatons: creerConfigFaction('Automatons', 'automatons'),
    illuministes: creerConfigFaction('Illuministes', 'illuministes'),
    illumines: creerConfigFaction('Illuministes', 'illuministes'),
    'illuminés': creerConfigFaction('Illuministes', 'illuministes')
};

// Genere les listes de liens affichees dans la barre laterale gauche
function obtenirCategoriesMenu ()
{
    const slugsCatalogue = ['pack', 'stratageme', 'arme', 'equipement', 'amelioration'];
    const slugsFactions = ['terminides', 'automatons', 'illuministes'];

    const catalogue = [];
    for (let i = 0; i < slugsCatalogue.length; i++)
    {
        const slug = slugsCatalogue[i];
        catalogue.push({ slug: slug, label: CATEGORIES[slug].label });
    }

    const factions = [];
    for (let i = 0; i < slugsFactions.length; i++)
    {
        const slug = slugsFactions[i];
        factions.push({ slug: slug, label: CATEGORIES[slug].label });
    }

    return {
        catalogue: catalogue,
        factions: factions
    };
}

// Formate le chemin d'une image stockee en base de donnees
function formaterCheminImage (cheminImage)
{
    if (!cheminImage)
    {
        return null;
    }

    if (/^(https?:\/\/|\/)/.test(cheminImage))
    {
        return cheminImage;
    }

    return `/images/${cheminImage}`;
}

module.exports = {
    CATEGORIES,
    obtenirCategoriesMenu,
    formaterCheminImage
};
