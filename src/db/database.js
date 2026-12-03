const chemin = require('path');
const sqlite3 = require('sqlite3').verbose();

const baseDeDonnees = new sqlite3.Database(chemin.join(__dirname, '..', '..', 'db', 'wiki_helldivers2.db'));
baseDeDonnees.run('PRAGMA foreign_keys = ON;');

// Execute une requete SELECT et renvoie toutes les lignes trouvees sous forme de Promesse
function executerLecturePlusieurs (requeteSql, parametres = [])
{
    return new Promise(function (resoudre, rejeter)
    {
        baseDeDonnees.all(requeteSql, parametres, function (erreur, lignes)
        {
            if (erreur)
            {
                rejeter(erreur);
            }
            else
            {
                resoudre(lignes);
            }
        });
    });
}

// Execute une requete SELECT et renvoie une seule ligne sous forme de Promesse
function executerLectureUnique (requeteSql, parametres = [])
{
    return new Promise(function (resoudre, rejeter)
    {
        baseDeDonnees.get(requeteSql, parametres, function (erreur, ligne)
        {
            if (erreur)
            {
                rejeter(erreur);
            }
            else
            {
                resoudre(ligne);
            }
        });
    });
}

// Execute une requete INSERT, UPDATE ou DELETE sous forme de Promesse
function executerModification (requeteSql, parametres = [])
{
    return new Promise(function (resoudre, rejeter)
    {
        baseDeDonnees.run(requeteSql, parametres, function (erreur)
        {
            if (erreur)
            {
                rejeter(erreur);
            }
            else
            {
                resoudre(this);
            }
        });
    });
}

module.exports = {
    baseDeDonnees,
    executerLecturePlusieurs,
    executerLectureUnique,
    executerModification
};
