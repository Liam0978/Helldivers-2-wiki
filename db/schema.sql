PRAGMA foreign_keys = ON;

-- ==========================================
-- 1. TABLES DE RÉFÉRENCE
-- ==========================================

CREATE TABLE IF NOT EXISTS pack (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  prix INTEGER NOT NULL DEFAULT 0,
  type_pack TEXT NOT NULL,
  date_sortie TEXT,
  description TEXT,
  image TEXT
);

CREATE TABLE IF NOT EXISTS type_stratageme (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE IF NOT EXISTS type_arme (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL UNIQUE,
  emplacement TEXT NOT NULL,
  sous_categorie TEXT
);

CREATE TABLE IF NOT EXISTS type_equipement (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS type_echantillon (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL UNIQUE,
  difficulte_min INTEGER NOT NULL DEFAULT 1,
  image TEXT
);

CREATE TABLE IF NOT EXISTS faction (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL UNIQUE,
  description TEXT,
  secteur TEXT,
  couleur_theme TEXT,
  image_embleme TEXT
);

CREATE TABLE IF NOT EXISTS type_ennemi (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE IF NOT EXISTS prefixe_navire (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  libelle TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS suffixe_navire (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  libelle TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS amelioration (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  cout_requisition INTEGER NOT NULL DEFAULT 0,
  description_effet TEXT,
  branche TEXT,
  niveau_tier INTEGER NOT NULL DEFAULT 1,
  image TEXT
);

-- ==========================================
-- 2. TABLES PRINCIPALES
-- ==========================================

CREATE TABLE IF NOT EXISTS stratageme (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  combinaison TEXT NOT NULL,
  cout_requisition INTEGER,
  niveau_deblocage INTEGER,
  description TEXT,
  temps_appel REAL,
  temps_recharge INTEGER,
  nb_utilisations INTEGER,
  condition_obtention TEXT,
  icone TEXT,
  id_type_stratageme INTEGER NOT NULL,
  FOREIGN KEY (id_type_stratageme) REFERENCES type_stratageme(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS arme (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  degats INTEGER,
  degats_durables INTEGER,
  penetration_blindage INTEGER,
  cadence_tir INTEGER,
  recul INTEGER,
  capacite_chargeur INTEGER,
  nb_chargeurs INTEGER,
  modes_tir TEXT,
  effets TEXT,
  prix_supercredit INTEGER,
  condition_obtention TEXT,
  description TEXT,
  image TEXT,
  id_type_arme INTEGER NOT NULL,
  FOREIGN KEY (id_type_arme) REFERENCES type_arme(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS equipement (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  resistance INTEGER,
  vitesse INTEGER,
  regen_endurance INTEGER,
  effets TEXT,
  prix_supercredit INTEGER,
  condition_obtention TEXT,
  description TEXT,
  image TEXT,
  id_type_equipement INTEGER NOT NULL,
  FOREIGN KEY (id_type_equipement) REFERENCES type_equipement(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS ennemi (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL,
  description TEXT,
  blindage TEXT,
  pv INTEGER,
  degats INTEGER,
  vitesse REAL,
  points_faibles TEXT,
  capacites_speciales TEXT,
  image TEXT,
  id_type_ennemi INTEGER NOT NULL,
  id_faction INTEGER NOT NULL,
  FOREIGN KEY (id_type_ennemi) REFERENCES type_ennemi(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  FOREIGN KEY (id_faction) REFERENCES faction(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS elements_mis_en_avant (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  categorie TEXT NOT NULL,
  id_element INTEGER NOT NULL,
  UNIQUE (categorie, id_element)
);

-- ==========================================
-- 3. TABLES D'ASSOCIATION (RELATIONS N-N)
-- ==========================================

CREATE TABLE IF NOT EXISTS couter (
  id_amelioration INTEGER NOT NULL,
  id_type_echantillon INTEGER NOT NULL,
  quantite INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (id_amelioration, id_type_echantillon),
  FOREIGN KEY (id_amelioration) REFERENCES amelioration(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (id_type_echantillon) REFERENCES type_echantillon(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS avoir_stratageme (
  id_stratageme INTEGER NOT NULL,
  id_pack INTEGER NOT NULL,
  medailles INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (id_stratageme, id_pack),
  FOREIGN KEY (id_stratageme) REFERENCES stratageme(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (id_pack) REFERENCES pack(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS avoir_arme (
  id_arme INTEGER NOT NULL,
  id_pack INTEGER NOT NULL,
  medailles INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (id_arme, id_pack),
  FOREIGN KEY (id_arme) REFERENCES arme(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (id_pack) REFERENCES pack(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS avoir_equipement (
  id_equipement INTEGER NOT NULL,
  id_pack INTEGER NOT NULL,
  medailles INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (id_equipement, id_pack),
  FOREIGN KEY (id_equipement) REFERENCES equipement(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (id_pack) REFERENCES pack(id) ON DELETE CASCADE ON UPDATE CASCADE
);