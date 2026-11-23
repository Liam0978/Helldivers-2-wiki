INSERT INTO arme (id, nom, description, image, categorie_arme, degats, cadence, capacite_chargeur, penetration) VALUES
(1, 'AR-23 Libérateur', 'Fusil d''assaut standard des Helldivers, fiable et polyvalent contre les Terminides comme contre les Automatons.', '/images/ar23-liberateur.png', 'Fusil d''assaut', 70, 640, 45, 'Légère'),
(2, 'SG-8 Punisher', 'Fusil à pompe à fort recul capable de repousser les cibles proches avec un lourd pouvoir d''arrêt.', '/images/sg8-punisher.png', 'Fusil à pompe', 405, 80, 16, 'Légère');

INSERT INTO ennemi (id, nom, description, image, faction, niveau_menace, point_faible) VALUES
(1, 'Chasseur Terminide', 'Insecte rapide et agile qui harcèle les escouades en bondissant sur les flancs.', '/images/chasseur-terminide.png', 'Terminides', 'Faible à moyen', 'Tête et thorax'),
(2, 'Chargeur', 'Colosse blindé qui fonce droit sur l''escouade ; vulnérable une fois sa carapace frontale exposée ou dans l''arrière-train.', '/images/chargeur.png', 'Terminides', 'Élevé', 'Arrière-train et pattes après esquive');

INSERT INTO equipement (id, nom, description, image, type_equipement, passif, valeur_bonus) VALUES
(1, 'SA-12 Servo-Assisté', 'Armure renforcée augmentant la portée de lancer et la résistance des membres.', '/images/sa12-servo.png', 'Armure moyenne', 'Servo-Assisté', '+30% portée de lancer, +50% PV des membres');

INSERT INTO pack (id, nom, description, image, prix_super_credits, type_pack) VALUES
(1, 'Helldivers Mobilisés', 'Obligation de guerre de base incluant l''équipement d''entrée de gamme pour Super-Terre.', '/images/pack-mobilises.png', 0, 'Obligation de guerre standard'),
(2, 'Vétérans d''acier', 'Pack thématique orienté assaut lourd, explosifs et armures renforcées.', '/images/pack-veterans-acier.png', 1000, 'Obligation de guerre premium');

INSERT INTO stratageme (id, nom, description, image, categorie_stratageme, code_entree, temps_recharge, utilisations_max) VALUES
(1, 'Frappe orbitale de précision', 'Tir ciblé à haute énergie depuis l''orbite, idéal contre les cibles lourdes et bâtiments.', '/images/frappe-orbitale.png', 'Orbital', 'D D H', 90, 'Illimité');

INSERT INTO amelioration (id, nom, description, image, module_vaisseau, cout_echantillons_communs, cout_echantillons_rares, cout_echantillons_super, effet) VALUES
(4, 'Extension du magasin d''armement', 'Optimise le stockage et l''alimentation des armes à bord du Super Destroyer.', '/images/amelioration-magasin.png', 'Pont', 60, 40, 10, 'Augmente la capacité de munitions des armes de soutien');

INSERT INTO pack_arme (pack_id, arme_id) VALUES
(1, 1),
(2, 2);

INSERT INTO pack_equipement (pack_id, equipement_id) VALUES
(2, 1);