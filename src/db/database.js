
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

// Crée la table qui conserve les éléments choisis pour la page d'accueil.
const databaseReady = new Promise((resolve, reject) => {
  db.get(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'elements_mis_en_avant'",
    (checkError, table) => {
      if (checkError) return reject(checkError);

      db.run(`
        CREATE TABLE IF NOT EXISTS elements_mis_en_avant (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          categorie TEXT NOT NULL,
          id_element INTEGER NOT NULL,
          UNIQUE (categorie, id_element)
        )
      `, (createError) => {
        if (createError) return reject(createError);
        if (table) return resolve();

        db.run(`
          INSERT INTO elements_mis_en_avant (categorie, id_element)
          SELECT 'pack', MAX(id) FROM pack HAVING COUNT(id) > 0
        `, (insertError) => {
          if (insertError) return reject(insertError);
          resolve();
        });
      });
    }
  );
});

// Récupère plusieurs lignes
async function allAsync(sql, params = []) {
  await databaseReady;

  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Récupère une seule ligne
async function getAsync(sql, params = []) {
  await databaseReady;

  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

// Exécute une requête de modification
async function runAsync(sql, params = []) {
  await databaseReady;

  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

// Exports
module.exports = {
  db,
  allAsync,
  getAsync,
  runAsync
};
