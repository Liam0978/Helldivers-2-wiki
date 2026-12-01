const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'wiki_helldivers2.db');
const schemaPath = path.join(__dirname, 'schema.sql');
const seedPath = path.join(__dirname, 'seed.sql');

if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
}

const db = new sqlite3.Database(dbPath);
const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
const seedSQL = fs.readFileSync(seedPath, 'utf8');

function executerSQL(requete, nomFichier) {
  return new Promise((resolve, reject) => {
    db.exec(requete, (error) => {
      if (error) {
        reject(new Error(`${nomFichier} : ${error.message}`));
        return;
      }

      resolve();
    });
  });
}

async function initialiserBase() {
  try {
    await executerSQL('PRAGMA foreign_keys = ON;', 'Erreur PRAGMA');
    await executerSQL(schemaSQL, 'Erreur schema.sql');
    await executerSQL(seedSQL, 'Erreur seed.sql');

    console.log('Base SQLite créée et remplie avec succès :', dbPath);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    db.close();
  }
}

initialiserBase();
