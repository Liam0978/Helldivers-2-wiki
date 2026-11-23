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

db.serialize(() => {
  db.exec('PRAGMA foreign_keys = ON;', (pragmaErr) => {
    if (pragmaErr) {
      console.error('Erreur PRAGMA :', pragmaErr.message);
      process.exit(1);
    }

    db.exec(schemaSQL, (schemaErr) => {
      if (schemaErr) {
        console.error('Erreur schema.sql :', schemaErr.message);
        process.exit(1);
      }

      db.exec(seedSQL, (seedErr) => {
        if (seedErr) {
          console.error('Erreur seed.sql :', seedErr.message);
          process.exit(1);
        }

        console.log('Base SQLite créée et remplie avec succès :', dbPath);
        db.close();
      });
    });
  });
});