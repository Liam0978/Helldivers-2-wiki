// Renvoie une reponse 404 lorsqu'une page n'existe pas
function gererPageIntrouvable (requete, reponse)
{
    reponse.status(404).send('Page introuvable.');
}

// Renvoie une reponse 500 en cas d'erreur serveur ou SQLite
function gererErreurServeur (erreur, requete, reponse, suivant)
{
    console.error('Erreur serveur :', erreur);
    reponse.status(500).send('Erreur interne du serveur.');
}

module.exports = {
    gererPageIntrouvable,
    gererErreurServeur
};
