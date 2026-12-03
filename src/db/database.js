
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// Connexion à la base de données SQLite
const db = new sqlite3.Database(
  path.join(__dirname, '..', '..', 'db', 'wiki_helldivers2.db'),
  (err) => {
    if (err) {
      console.error('Erreur de connexion à la base de données :', err.message);
    } else {
      console.log('Connexion à la base de données SQLite réussie.');
    }
  }
);

// Activation des clés étrangères
db.run('PRAGMA foreign_keys = ON;');

// Récupère plusieurs lignes
const allAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });

// Récupère une seule ligne
const getAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });

// Exécute une requête de modification
const runAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });

// Exports
module.exports = {
  db,
  allAsync,
  getAsync,
  runAsync
};
