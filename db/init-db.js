const systemeFichiers = require('fs');
const chemin = require('path');
const sqlite3 = require('sqlite3').verbose();

const cheminBaseDeDonnees = chemin.join(__dirname, 'wiki_helldivers2.db');
const cheminSchemaSql = chemin.join(__dirname, 'schema.sql');
const cheminSeedSql = chemin.join(__dirname, 'seed.sql');
let baseDeDonnees;

// Une base existante contenant des tables n'est jamais écrasée.
// En revanche, SQLite peut créer un fichier vide si le serveur est lancé avant init-db.
// Ce fichier vide peut être remplacé sans perdre de données.
function ouvrirBaseAInitialiser ()
{
    if (!systemeFichiers.existsSync(cheminBaseDeDonnees))
    {
        return creerBaseDeDonnees();
    }

    const baseExistante = new sqlite3.Database(cheminBaseDeDonnees, function (erreurOuverture)
    {
        if (erreurOuverture)
        {
            console.error('Impossible de vérifier la base existante :', erreurOuverture.message);
            process.exit(1);
        }

        baseExistante.get("SELECT COUNT(*) AS total FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'", function (erreurLecture, resultat)
        {
            if (erreurLecture)
            {
                console.error('Impossible de vérifier le contenu de la base :', erreurLecture.message);
                baseExistante.close(function () { process.exit(1); });
                return;
            }

            baseExistante.close(function (erreurFermeture)
            {
                if (erreurFermeture)
                {
                    console.error('Impossible de fermer la base existante :', erreurFermeture.message);
                    process.exit(1);
                    return;
                }

                if (resultat.total > 0)
                {
                    console.error('Initialisation annulée : une base contenant déjà des tables existe.');
                    console.error('Aucune donnée n’a été modifiée.');
                    process.exit(1);
                    return;
                }

                systemeFichiers.unlinkSync(cheminBaseDeDonnees);
                creerBaseDeDonnees();
            });
        });
    });
}

function creerBaseDeDonnees ()
{
baseDeDonnees = new sqlite3.Database(cheminBaseDeDonnees, function (erreurOuverture)
{
    if (erreurOuverture)
    {
        console.error('Impossible de créer la base de données :', erreurOuverture.message);
        process.exit(1);
    }

    const contenuSchemaSql = systemeFichiers.readFileSync(cheminSchemaSql, 'utf8');
    const contenuSeedSql = systemeFichiers.readFileSync(cheminSeedSql, 'utf8');

    baseDeDonnees.serialize(function ()
    {
        baseDeDonnees.exec('PRAGMA foreign_keys = ON;', function (erreurPragma)
        {
            if (erreurPragma)
            {
                terminerAvecErreur('Erreur PRAGMA :', erreurPragma);
                return;
            }

            baseDeDonnees.exec(contenuSchemaSql, function (erreurSchema)
            {
                if (erreurSchema)
                {
                    terminerAvecErreur('Erreur schema.sql :', erreurSchema);
                    return;
                }

                baseDeDonnees.exec(contenuSeedSql, function (erreurSeed)
                {
                    if (erreurSeed)
                    {
                        terminerAvecErreur('Erreur seed.sql :', erreurSeed);
                        return;
                    }

                    baseDeDonnees.close(function (erreurFermeture)
                    {
                        if (erreurFermeture)
                        {
                            console.error('Erreur lors de la fermeture de la base :', erreurFermeture.message);
                            process.exit(1);
                        }
                        console.log('Base SQLite créée et remplie avec succès :', cheminBaseDeDonnees);
                    });
                });
            });
        });
    });
});
}

function terminerAvecErreur (message, erreur)
{
    console.error(message, erreur.message);
    baseDeDonnees.close(function ()
    {
        if (systemeFichiers.existsSync(cheminBaseDeDonnees))
        {
            systemeFichiers.unlinkSync(cheminBaseDeDonnees);
        }
        process.exit(1);
    });
}

ouvrirBaseAInitialiser();
