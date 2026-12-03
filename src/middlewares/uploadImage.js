const systemeFichiers = require('fs');
const chemin = require('path');
const multer = require('multer');

const DOSSIER_IMAGES = chemin.join(__dirname, '..', '..', 'public', 'images');
const SIGNATURE_PNG = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

// Dossier propose par defaut quand le chemin n'est pas saisi dans le formulaire
const DOSSIERS_PAR_TABLE = {
    pack: 'packs',
    stratageme: 'stratagems',
    arme: 'weapons',
    equipement: 'gear',
    amelioration: 'upgrades',
    ennemi: 'enemies'
};

// Lecture du fichier envoye par le formulaire (garde en memoire, 5 Mo maximum)
const lireFichierEnvoye = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 }
}).single('fichier_image');

function redirigerAvecErreur (reponse, table, message)
{
    reponse.redirect(`/admin/bd?table=${encodeURIComponent(table)}&type=error&msg=${encodeURIComponent(message)}`);
}

// Middleware des formulaires d'ajout et de modification :
// si une image PNG est jointe, elle est enregistree dans public/images/<chemin saisi>
function enregistrerImageEnvoyee (requete, reponse, suivant)
{
    const table = requete.params.table;

    lireFichierEnvoye(requete, reponse, function (erreurLecture)
    {
        if (erreurLecture)
        {
            const message = erreurLecture.code === 'LIMIT_FILE_SIZE'
                ? 'Image trop lourde (5 Mo maximum).'
                : 'Envoi de l’image impossible : ' + erreurLecture.message;
            return redirigerAvecErreur(reponse, table, message);
        }

        // Aucune image jointe : le formulaire se comporte comme avant
        if (!requete.file)
        {
            return suivant();
        }

        // Le champ du chemin s'appelle "icone" pour les stratagemes, "image" pour les autres tables
        const nomChamp = table === 'stratageme' ? 'icone' : 'image';
        let cheminImage = typeof requete.body[nomChamp] === 'string' ? requete.body[nomChamp].trim() : '';

        // Chemin vide ou termine par "/" : on ajoute le nom du fichier choisi
        if (cheminImage === '' || cheminImage.endsWith('/'))
        {
            const dossier = cheminImage !== '' ? cheminImage : (DOSSIERS_PAR_TABLE[table] || '') + '/';
            cheminImage = dossier + requete.file.originalname;
        }

        // On accepte "weapons/arme.png" comme "/images/weapons/arme.png"
        cheminImage = cheminImage.replace(/\\/g, '/').replace(/^\/?images\//, '').replace(/^\/+/, '');

        if (!/^[a-zA-Z0-9_\-]+(\/[a-zA-Z0-9_\-]+)*\.png$/.test(cheminImage))
        {
            return redirigerAvecErreur(reponse, table, 'Chemin d’image invalide : utilisez par exemple /images/weapons/mon_arme.png (lettres, chiffres, _ et - uniquement).');
        }

        if (!requete.file.buffer.subarray(0, 8).equals(SIGNATURE_PNG))
        {
            return redirigerAvecErreur(reponse, table, 'Le fichier envoyé n’est pas un vrai PNG.');
        }

        const cheminComplet = chemin.join(DOSSIER_IMAGES, cheminImage);
        if (!cheminComplet.startsWith(DOSSIER_IMAGES + chemin.sep))
        {
            return redirigerAvecErreur(reponse, table, 'Chemin d’image non autorisé.');
        }

        if (systemeFichiers.existsSync(cheminComplet) && requete.body.remplacer_image !== '1')
        {
            return redirigerAvecErreur(reponse, table, `Une image existe déjà à l’emplacement /images/${cheminImage}. Choisissez un autre chemin ou cochez « Remplacer l’image existante ».`);
        }

        try
        {
            systemeFichiers.mkdirSync(chemin.dirname(cheminComplet), { recursive: true });
            systemeFichiers.writeFileSync(cheminComplet, requete.file.buffer);
        }
        catch (erreurEcriture)
        {
            return redirigerAvecErreur(reponse, table, 'Écriture de l’image impossible : ' + erreurEcriture.message);
        }

        // Le chemin est enregistre dans la base au meme format que le reste du site : /images/<dossier>/<fichier>.png
        requete.body[nomChamp] = '/images/' + cheminImage;
        suivant();
    });
}

module.exports = { enregistrerImageEnvoyee };
