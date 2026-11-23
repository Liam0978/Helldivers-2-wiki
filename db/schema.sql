PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS pack (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  description TEXT,
  image TEXT,
  prix_super_credits INTEGER,
  type_pack TEXT
);

CREATE TABLE IF NOT EXISTS arme (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  description TEXT,
  image TEXT,
  categorie_arme TEXT,
  degats INTEGER,
  cadence INTEGER,
  capacite_chargeur INTEGER,
  penetration TEXT
);

CREATE TABLE IF NOT EXISTS stratageme (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  description TEXT,
  image TEXT,
  categorie_stratageme TEXT,
  code_entree TEXT,
  temps_recharge INTEGER,
  utilisations_max TEXT
);

CREATE TABLE IF NOT EXISTS equipement (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  description TEXT,
  image TEXT,
  type_equipement TEXT,
  passif TEXT,
  valeur_bonus TEXT
);

CREATE TABLE IF NOT EXISTS ennemi (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  description TEXT,
  image TEXT,
  faction TEXT,
  niveau_menace TEXT,
  point_faible TEXT
);

CREATE TABLE IF NOT EXISTS amelioration (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  description TEXT,
  image TEXT,
  module_vaisseau TEXT,
  cout_echantillons_communs INTEGER DEFAULT 0,
  cout_echantillons_rares INTEGER DEFAULT 0,
  cout_echantillons_super INTEGER DEFAULT 0,
  effet TEXT
);

CREATE TABLE IF NOT EXISTS pack_arme (
  pack_id INTEGER NOT NULL,
  arme_id INTEGER NOT NULL,
  PRIMARY KEY (pack_id, arme_id),
  FOREIGN KEY (pack_id) REFERENCES pack(id) ON DELETE CASCADE,
  FOREIGN KEY (arme_id) REFERENCES arme(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS pack_equipement (
  pack_id INTEGER NOT NULL,
  equipement_id INTEGER NOT NULL,
  PRIMARY KEY (pack_id, equipement_id),
  FOREIGN KEY (pack_id) REFERENCES pack(id) ON DELETE CASCADE,
  FOREIGN KEY (equipement_id) REFERENCES equipement(id) ON DELETE CASCADE
);