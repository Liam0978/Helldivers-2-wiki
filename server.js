// Point d'entrée de l'application : démarre uniquement le serveur HTTP
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Wiki Helldivers 2 lancé sur http://localhost:${PORT}`);
});