const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// Chemin vers le fichier SQLite dans /db/wiki_helldivers2.db
const dbPath = path.join(__dirname, '..', '..', 'db', 'wiki_helldivers2.db');
const db = new sqlite3.Database(dbPath);

// Exécute une requête SELECT qui renvoie plusieurs lignes
function allAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Exécute une requête SELECT qui renvoie une seule ligne
function getAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

module.exports = { db, allAsync, getAsync };