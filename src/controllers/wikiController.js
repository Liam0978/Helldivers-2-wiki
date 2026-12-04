const { CATEGORIES, getMenuCategories } = require('../config/categories');
const modeleWiki = require('../models/wikiModel');

// Les paramètres de requête peuvent être des tableaux (paramètres répétés) :
// on ne conserve que les valeurs textuelles simples.
function lireParametreTexte (valeur, valeurParDefaut = '')
{
    return typeof valeur === 'string' ? valeur.trim() : valeurParDefaut;
}

// Affiche la page d'accueil avec l'element mis en avant et les compteurs
async function afficherAccueil (requete, reponse, suivant)
{
    try
    {
        const donneesAccueil = await modeleWiki.obtenirDonneesAccueil();
        reponse.render('accueil', {
            menu: getMenuCategories(),
            activeSlug: null,
            message: requete.query.msg || null,
            ...donneesAccueil
        });
    }
    catch (erreur)
    {
        suivant(erreur);
    }
}

// Ajoute ou retire l'élément de la page d'accueil.
async function mettreEnAvantElement (requete, reponse, suivant)
{
    try
    {
        const slugCategorie = requete.params.categorie.toLowerCase();
        const idElement = Number(requete.params.id);
        const configCategorie = CATEGORIES[slugCategorie];

        if (!configCategorie || !Number.isInteger(idElement) || idElement <= 0)
        {
            return reponse.status(404).send('Élément impossible à mettre en avant.');
        }

        const slugFiche = configCategorie.ficheSlug || slugCategorie;
        const ficheExistante = await modeleWiki.obtenirFicheDetaillee(slugFiche, idElement);

        if (!ficheExistante)
        {
            return reponse.status(404).send('Élément introuvable.');
        }

        const misEnAvant = await modeleWiki.basculerElementMisEnAvant(
            slugFiche,
            idElement
        );
        const message = misEnAvant
            ? 'Élément mis en avant sur la page principale.'
            : 'Élément retiré de la mise en avant.';

        if (requete.body && requete.body.retour === 'admin')
        {
            return reponse.redirect(
                `/admin/bd?table=${encodeURIComponent(slugFiche)}&msg=${encodeURIComponent(message)}`
            );
        }

        if (requete.body && requete.body.retour === 'fiche')
        {
            return reponse.redirect(`/fiche/${slugFiche}/${idElement}`);
        }

        reponse.redirect('/?msg=' + encodeURIComponent(message));
    }
    catch (erreur)
    {
        suivant(erreur);
    }
}

// Affiche la liste des elements d'une categorie ou d'une faction
async function afficherListe (requete, reponse, suivant)
{
    try
    {
        const slugCategorie = requete.params.categorie.toLowerCase();
        const configCategorie = CATEGORIES[slugCategorie];

        if (!configCategorie)
        {
            return reponse.status(404).send('Catégorie introuvable.');
        }

        const slugFiche = configCategorie.ficheSlug || slugCategorie;
        const items = await modeleWiki.obtenirListeParCategorie(slugFiche, configCategorie);

        reponse.render('liste', {
            menu: getMenuCategories(),
            activeSlug: configCategorie.menuSlug || slugCategorie,
            titre: configCategorie.label,
            tableSlug: slugFiche,
            items: items
        });
    }
    catch (erreur)
    {
        suivant(erreur);
    }
}

// Affiche la fiche detaillee d'un element
async function afficherFiche (requete, reponse, suivant)
{
    try
    {
        const slugCategorie = requete.params.categorie.toLowerCase();
        const idElement = Number(requete.params.id);
        const configCategorie = CATEGORIES[slugCategorie];

        if (!configCategorie || !Number.isInteger(idElement) || idElement <= 0)
        {
            return reponse.status(404).send('Fiche introuvable.');
        }

        const slugFiche = configCategorie.ficheSlug || slugCategorie;
        const donneesFiche = await modeleWiki.obtenirFicheDetaillee(slugFiche, idElement);

        if (!donneesFiche)
        {
            return reponse.status(404).send('Élément introuvable.');
        }

        const misEnAvant = await modeleWiki.elementEstMisEnAvant(slugFiche, idElement);

        reponse.render('fiche-produit', {
            menu: getMenuCategories(),
            tableSlug: slugFiche,
            ...donneesFiche
        });
    }
    catch (erreur)
    {
        suivant(erreur);
    }
}

// Affiche la page de recherche globale avec filtres
async function afficherRecherche (requete, reponse, suivant)
{
    try
    {
        const filtres = {
            q: lireParametreTexte(requete.query.q),
            type: lireParametreTexte(requete.query.type, 'all'),
            echantillon: lireParametreTexte(requete.query.echantillon),
            cat_stratageme: lireParametreTexte(requete.query.cat_stratageme),
            faction: lireParametreTexte(requete.query.faction),
            penetration: lireParametreTexte(requete.query.penetration)
        };

        const donneesRecherche = await modeleWiki.rechercherElements(filtres);

        reponse.render('recherche', {
            menu: getMenuCategories(),
            filtres: filtres,
            ...donneesRecherche
        });
    }
    catch (erreur)
    {
        suivant(erreur);
    }
}

// Affiche l'editeur de nom du Super Destroyer
async function afficherDestroyer (requete, reponse, suivant)
{
    try
    {
        const nomsDestroyer = await modeleWiki.obtenirNomsDestroyer();
        reponse.render('destroyer', {
            menu: getMenuCategories(),
            ...nomsDestroyer
        });
    }
    catch (erreur)
    {
        suivant(erreur);
    }
}

// Affiche la page d'administration de la base de donnees
async function afficherAdminBd (requete, reponse, suivant)
{
    try
    {
        const idEdition = Number(requete.query.edit);
        const idEditionValide = Number.isInteger(idEdition) && idEdition > 0 ? idEdition : null;
        const donneesAdmin = await modeleWiki.obtenirDonneesAdmin(requete.query.table, idEditionValide);

        reponse.render('admin-db', {
            menu: getMenuCategories(),
            message: requete.query.msg || null,
            messageType: requete.query.type || 'success',
            ...donneesAdmin
        });
    }
    catch (erreur)
    {
        suivant(erreur);
    }
}

// Cree une nouvelle entree dans la base de donnees
async function creerEntreeBd (requete, reponse)
{
    const table = requete.params.table;
    try
    {
        await modeleWiki.creerEnregistrement(table, requete.body);
        reponse.redirect(`/admin/bd?table=${encodeURIComponent(table)}&msg=${encodeURIComponent('Enregistrement ajouté.')}`);
    }
    catch (erreur)
    {
        reponse.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${encodeURIComponent(erreur.message)}`);
    }
}

// Modifie une entree existante dans la base de donnees
async function modifierEntreeBd (requete, reponse)
{
    const table = requete.params.table;
    const idElement = Number(requete.params.id);
    try
    {
        await modeleWiki.modifierEnregistrement(table, idElement, requete.body);
        reponse.redirect(`/admin/bd?table=${encodeURIComponent(table)}&msg=${encodeURIComponent('Enregistrement mis à jour.')}`);
    }
    catch (erreur)
    {
        reponse.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${encodeURIComponent(erreur.message)}`);
    }
}

// Supprime une entree existante dans la base de donnees
async function supprimerEntreeBd (requete, reponse)
{
    const table = requete.params.table;
    const idElement = Number(requete.params.id);
    try
    {
        await modeleWiki.supprimerEnregistrement(table, idElement);
        reponse.redirect(`/admin/bd?table=${encodeURIComponent(table)}&msg=${encodeURIComponent('Enregistrement supprimé.')}`);
    }
    catch (erreur)
    {
        reponse.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${encodeURIComponent(erreur.message)}`);
    }
}

module.exports = {
    afficherAccueil,
    mettreEnAvantElement,
    afficherListe,
    afficherFiche,
    afficherRecherche,
    afficherDestroyer,
    afficherAdminBd,
    creerEntreeBd,
    modifierEntreeBd,
    supprimerEntreeBd
};
