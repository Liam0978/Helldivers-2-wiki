// Point d'entree principal : demarre le serveur web Express
const application = require('./src/app');

const PORT_SERVEUR = process.env.PORT || 3000;

application.listen(PORT_SERVEUR, function ()
{
    console.log(`Wiki Helldivers 2 lance sur http://localhost:${PORT_SERVEUR}`);
});
