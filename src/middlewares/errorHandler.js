// Route inconnue (404)
function notFoundHandler(req, res) {
  res.status(404).send('Page introuvable.');
}

// Erreur interne serveur ou SQLite (500)
function serverErrorHandler(err, req, res, next) {
  console.error('Erreur serveur :', err);
  res.status(500).send('Erreur interne du serveur.');
}

module.exports = { notFoundHandler, serverErrorHandler };