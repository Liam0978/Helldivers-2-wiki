Fiche Projet

Pitch :
Le but de notre application web sera un wiki sur le jeu Helldivers2. Cette application référencera les ressources, les packs, les outils, existant dans le jeu. En utilisant une base de données relationnelle.

Membres du Groupe : 
-Liam Avoine
-Jocelyn Guillon
-Mathis Thévenet

Entités :

Pack
Stratagèmes
Type_de_Stratagème
Armes
Type_d_Armes
equipement
Type_d_Equipement
avoir_Stratageme
avoir_Arme
avoir_Equipement
Faction
Ennemi
Type_D_Ennemi
prefixe_navire
suffixe_navire
Amelioration
Type_d_echantillon

Ennemi (A)
Pack (B)

Stack technique :
SQlite
Node.js
Express
VS Code
GitHub
Discord
Word
Gemini

Mise en avant :
Header (modif, construction nom destroyer, échantillion, recherche global)
Body (Trois catégories (ennemi, pack, amélioration destroyer))

Seed :
USE wiki_helldivers2;
 
-- ==========================================
-- 1. TABLES DE RÉFÉRENCE
-- ==========================================
 
INSERT INTO pack (id, nom, prix, type_pack, date_sortie, description, image) VALUES
(1, 'Helldivers Mobilize!', 0, 'Standard', '2024-02-08', 'Obligation de guerre standard offerte à tous les Helldivers.', 'packs/mobilize.webp'),
(2, 'Vétérans acier', 1000, 'Premium', '2024-02-08', 'Équipement lourd et armes incendiaires ou explosives.', 'packs/steeled_veterans.webp'),
(3, 'Avant-garde révolutionnaire', 1000, 'Premium', '2024-03-14', 'Armes énergétiques expérimentales et armures isolantes.', 'packs/cutting_edge.webp'),
(4, 'Détonation démocratique', 1000, 'Premium', '2024-04-11', 'Arsenal spécialisé dans les explosifs et la démolition.', 'packs/democratic_detonation.webp'),
(5, 'Commandos vipères', 1000, 'Premium', '2024-06-13', 'Matériel adapté au combat rapproché en jungle dense.', 'packs/viper_commandos.webp'),
(6, 'Agents chimiques', 1000, 'Premium', '2024-09-19', 'Armes et stratagèmes dispersant des agents corrosifs.', 'packs/chemical_agents.webp'),
(7, 'Légendes urbaines', 1000, 'Premium', '2024-12-12', 'Stratagèmes défensifs et équipement de combat urbain.', 'packs/urban_legends.webp');
 
INSERT INTO type_stratageme (id, nom, description) VALUES
(1, 'Arme de soutien', 'Armes lourdes larguées en nacelle pour équiper un Helldiver.'),
(2, 'Frappe orbitale', 'Bombardements de précision ou de zone tirés depuis le Super Destroyer.'),
(3, 'Aigle', 'Soutien aérien rapide effectué par le chasseur Eagle-1.'),
(4, 'Sentinelle', 'Tourelles automatisées et emplacements défensifs déployables.'),
(5, 'Sac à dos', 'Équipements dorsaux utilitaires, boucliers ou drones de soutien.');
 
INSERT INTO type_arme (id, nom, emplacement, sous_categorie) VALUES
(1, 'Fusil d''assaut', 'Principale', 'Balistique'),
(2, 'Fusil à pompe', 'Principale', 'Balistique'),
(3, 'Arme énergétique', 'Principale', 'Énergie'),
(4, 'Pistolet', 'Secondaire', 'Arme de poing'),
(5, 'Grenade', 'Grenade', 'Explosif');
 
INSERT INTO type_equipement (id, nom) VALUES
(1, 'Armure légère'),
(2, 'Armure moyenne'),
(3, 'Armure lourde'),
(4, 'Casque'),
(5, 'Cape');
 
INSERT INTO type_echantillon (id, nom, difficulte_min, image) VALUES
(1, 'Échantillon commun', 1, 'samples/common.webp'),
(2, 'Échantillon rare', 4, 'samples/rare.webp'),
(3, 'Super échantillon', 6, 'samples/super.webp');
 
INSERT INTO faction (id, nom, description, secteur, couleur_theme, image_embleme) VALUES
(1, 'Terminides', 'Créatures insectoïdes agressives produisant l''Élément-710.', 'Bordure Galactique Est', '#FFA500', 'factions/terminids.webp'),
(2, 'Automatons', 'Armée de robots socialistes déterminée à détruire la Super-Terre.', 'Bordure Galactique Ouest', '#DC143C', 'factions/automatons.webp'),
(3, 'Illuministes', 'Ancienne civilisation extraterrestre dotée d''une technologie avancée.', 'Secteur Galactique Sud', '#9370DB', 'factions/illuminates.webp');
 
INSERT INTO type_ennemi (id, nom, description) VALUES
(1, 'Éclaireur', 'Unités rapides et nombreuses appelant souvent des renforts.'),
(2, 'Infanterie moyenne', 'Combattants dotés d''un blindage léger à intermédiaire.'),
(3, 'Blindé lourd', 'Unités massives nécessitant des armes antichars.'),
(4, 'Élite / Titan', 'Menaces colossales capables d''anéantir une escouade.'),
(5, 'Volant', 'Unités aériennes effectuant des frappes ou de la reconnaissance.');
 
INSERT INTO prefixe_navire (id, libelle) VALUES
(1, 'SES Fierté de'),
(2, 'SES Marteau de'),
(3, 'SES Étoile de'),
(4, 'SES Bouclier de'),
(5, 'SES Poing de');
 
INSERT INTO suffixe_navire (id, libelle) VALUES
(1, 'la Démocratie'),
(2, 'l''Aube'),
(3, 'la Liberté'),
(4, 'la Justice'),
(5, 'la Super-Terre');
 
INSERT INTO amelioration (id, nom, cout_requisition, description_effet, branche, niveau_tier, image) VALUES
(1, 'Donation de soutien', 2000, 'Les armes de soutien arrivent avec le maximum de chargeurs.', 'Pont', 1, 'upgrades/donation.webp'),
(2, 'Optimisation de l''espace de chargement', 5000, 'Augmente de 50 % le nombre d''utilisations de l''Aigle avant réarmement.', 'Hangar', 1, 'upgrades/hangar_space.webp'),
(3, 'Lubrification à la main', 4000, 'Réduit le temps de déploiement des armes de soutien de 1 seconde.', 'Atelier d''ingénierie', 1, 'upgrades/lubrication.webp'),
(4, 'Extension du magasin d''armement', 10000, 'Ajoute 1 utilisation supplémentaire par réarmement pour l''Aigle.', 'Hangar', 3, 'upgrades/expanded_bay.webp'),
(5, 'Emballage supérieur', 15000, 'Les caisses de ravitaillement remplissent intégralement les armes de soutien.', 'Centre administratif patriotique', 4, 'upgrades/superior_packing.webp');
 
-- ==========================================
-- 2. TABLES PRINCIPALES
-- ==========================================
 
INSERT INTO stratageme (id, nom, combinaison, cout_requisition, niveau_deblocage, description, temps_appel, temps_recharge, nb_utilisations, condition_obtention, icone, id_type_stratageme) VALUES
(1, 'Frappe de précision orbitale', 'Droite, Droite, Haut', 0, 1, 'Tir unique d''artillerie orbitale à fort pouvoir perforant.', 3.45, 90, NULL, 'Stratagème de départ', 'stratagems/orbital_precision.webp', 2),
(2, 'Bombe de 500 kg de l''Aigle', 'Haut, Droite, Bas, Bas, Bas', 10000, 15, 'Largage d''une bombe massive détruisant presque toutes les cibles proches.', 3.45, 150, 2, NULL, 'stratagems/eagle_500kg.webp', 3),
(3, 'Autocanon AC-8', 'Bas, Gauche, Bas, Haut, Haut, Droite', 7000, 10, 'Canon automatique antichar livré avec un sac à dos de munitions.', 4.75, 480, NULL, NULL, 'stratagems/autocannon.webp', 1),
(4, 'TX-41 Stérilisateur', 'Bas, Gauche, Haut, Bas, Gauche', NULL, NULL, 'Pulvérisateur projetant un brouillard chimique corrosif et aveuglant.', 4.75, 480, NULL, 'Obligation de guerre : Agents chimiques', 'stratagems/sterilizer.webp', 1),
(5, 'AX/TX-13 Chien de garde Souffle toxique', 'Bas, Haut, Gauche, Haut, Droite, Haut', NULL, NULL, 'Drone autonome aspergeant les ennemis proches de gaz caustique.', 7.75, 480, NULL, 'Obligation de guerre : Agents chimiques', 'stratagems/dog_breath.webp', 5),
(6, 'E/AT-12 Emplacement antichar', 'Bas, Haut, Gauche, Droite, Droite, Droite', NULL, NULL, 'Tourelle manuelle équipée d''un canon antichar à longue portée.', 7.75, 180, NULL, 'Obligation de guerre : Légendes urbaines', 'stratagems/at_emplacement.webp', 4),
(7, 'SH-51 Bouclier directionnel', 'Bas, Haut, Gauche, Droite, Haut, Haut', NULL, NULL, 'Bouclier énergétique portable déployant une barrière frontale large.', 7.75, 300, NULL, 'Obligation de guerre : Légendes urbaines', 'stratagems/directional_shield.webp', 5),
(8, 'A/FLAM-40 Sentinelle lance-flammes', 'Bas, Haut, Droite, Bas, Haut, Haut', NULL, NULL, 'Tourelle automatisée projetant un jet de flammes à courte portée.', 4.75, 150, NULL, 'Obligation de guerre : Légendes urbaines', 'stratagems/flame_sentry.webp', 4);
 
INSERT INTO arme (id, nom, degats, degats_durables, penetration_blindage, cadence_tir, recul, capacite_chargeur, nb_chargeurs, modes_tir, effets, prix_supercredit, condition_obtention, description, image, id_type_arme) VALUES
(1, 'AR-23 Libérateur', 70, 14, 2, 640, 15, 45, 7, 'Auto, Rafale, Semi', NULL, NULL, 'Arme de départ', 'Fusil d''assaut standard des forces de la Super-Terre.', 'weapons/liberator.webp', 1),
(2, 'P-2 Pacificateur', 75, 15, 2, 900, 23, 15, 5, 'Semi', NULL, NULL, 'Arme de départ', 'Pistolet semi-automatique fiable à courte portée.', 'weapons/peacemaker.webp', 4),
(3, 'JAR-5 Dominateur', 275, 90, 3, 250, 75, 15, 6, 'Semi, Rafale', 'Recul élevé / Impact lourd', NULL, 'Obligation de guerre : Vétérans acier', 'Tire des projectiles autopropulsés à fort impact.', 'weapons/dominator.webp', 1),
(4, 'LAS-16 Faucille', 55, 5, 2, 750, 2, NULL, 3, 'Auto', 'Surchauffe thermique', NULL, 'Obligation de guerre : Avant-garde révolutionnaire', 'Fusil laser tirant en rafales continues sans consommer de balles.', 'weapons/sickle.webp', 3),
(5, 'R-36 Érupteur', 455, 225, 3, 25, 75, 5, 6, 'Verrou', 'Explosif / Éclats', NULL, 'Obligation de guerre : Détonation démocratique', 'Fusil à verrou tirant des obus explosifs à fragmentation.', 'weapons/eruptor.webp', 1),
(6, 'SG-22 Bushwhacker', 405, 81, 2, 650, 170, 3, 10, 'Simple, Tout tirer', 'Recul massif', NULL, 'Obligation de guerre : Commandos vipères', 'Fusil à pompe secondaire à trois canons sciés.', 'weapons/bushwhacker.webp', 4),
(7, 'G-4 Gaz', 3, 3, 6, NULL, NULL, NULL, 4, NULL, 'Nuage de gaz corrosif', NULL, 'Obligation de guerre : Agents chimiques', 'Grenade libérant un nuage toxique qui désoriente et ronge les ennemis.', 'weapons/g4_gas.webp', 5);
 
INSERT INTO equipement (id, nom, resistance, vitesse, regen_endurance, effets, prix_supercredit, condition_obtention, description, image, id_type_equipement) VALUES
(1, 'B-01 Tactique', 150, 500, 100, 'Rembourrage supplémentaire', NULL, 'Équipement de départ', 'Armure standard offrant une protection équivalente à une armure lourde.', 'gear/b01_tactical.webp', 2),
(2, 'CE-74 Brise-lignes', 50, 550, 125, 'Kit d''ingénierie', 250, 'Super Boutique', 'Armure légère offrant +2 grenades et un recul réduit accroupi.', 'gear/ce74_breaker.webp', 1),
(3, 'SA-25 Soldat d''acier', 100, 500, 100, 'Servomoteurs assistés', NULL, 'Obligation de guerre : Vétérans acier', 'Augmente la portée de lancer de 30 % et la résistance des membres.', 'gear/sa25_steel_trooper.webp', 2),
(4, 'EX-03 Prototype 3', 100, 500, 100, 'Conduit électrique', NULL, 'Obligation de guerre : Avant-garde révolutionnaire', 'Réduit de 95 % les dégâts d''arc électrique subis.', 'gear/ex03_prototype3.webp', 2),
(5, 'CE-27 Ground Breaker', 100, 500, 100, 'Kit d''ingénierie', NULL, 'Obligation de guerre : Détonation démocratique', 'Tenue renforcée pour les sapeurs et spécialistes en démolition.', 'gear/ce27_ground_breaker.webp', 2),
(6, 'PH-9 Prédateur', 50, 550, 125, 'Physique de pointe', NULL, 'Obligation de guerre : Commandos vipères', 'Améliore le maniement des armes lourdes et double les dégâts de mêlée.', 'gear/ph9_predator.webp', 1),
(7, 'AF-50 Matière nocive', 50, 550, 125, 'Filtration avancée', NULL, 'Obligation de guerre : Agents chimiques', 'Réduit de 80 % les dégâts infligés par les nuages de gaz.', 'gear/af50_noxious.webp', 1);
 
INSERT INTO ennemi (id, nom, description, blindage, pv, degats, vitesse, points_faibles, capacites_speciales, image, id_type_ennemi, id_faction) VALUES
(1, 'Charognard', 'Petit Terminide rapide attaquant en meute.', 'Sans blindage (0)', 60, 25, 6.50, 'Tête, Corps entier', 'Peut appeler une brèche de Terminides.', 'enemies/scavenger.webp', 1, 1),
(2, 'Chargeur', 'Quadrupède massif doté d''une carapace frontale impénétrable aux armes légères.', 'Lourd (4)', 2400, 150, 7.20, 'Abdomen orange arrière, Tête (antichar)', 'Charge à grande vitesse et renverse les joueurs.', 'enemies/charger.webp', 3, 1),
(3, 'Titan corrosif', 'Colosse crachant un jet d''acide mortel à moyenne portée.', 'Antichar (5)', 6000, 300, 5.00, 'Sacs ventraux, Tête', 'Crachat acide corrosif et piétinement.', 'enemies/bile_titan.webp', 4, 1),
(4, 'Trooper', 'Fantassin Automaton standard armé d''un fusil laser.', 'Léger (1)', 125, 35, 4.00, 'Tête, Torse', 'Tire une fusée éclairante pour appeler des vaisseaux de largage.', 'enemies/trooper.webp', 1, 2),
(5, 'Hulk Bruiser', 'Exosquelette lourd équipé d''un lance-roquettes et d''un canon laser.', 'Lourd (4)', 1800, 200, 4.50, 'Œil rouge frontal, Radiateur dorsal', 'Tirs de suppression continus et roquettes.', 'enemies/hulk_bruiser.webp', 3, 2),
(6, 'Sans-voix', 'Citoyen contrôlé mentalement attaquant en hordes compactes au corps-à-corps.', 'Sans blindage (0)', 100, 30, 5.20, 'Tête', 'Submerge les positions par le nombre.', 'enemies/voteless.webp', 1, 3),
(7, 'Superviseur', 'Soldat Illuministe équipé d''une armure ablative et d''une lance énergétique.', 'Moyen (3)', 600, 85, 4.80, 'Tête, Jetpack (variante volante)', 'Déploie un bouclier énergétique personnel temporaire.', 'enemies/overseer.webp', 2, 3),
(8, 'Moissonneur', 'Tripode géant doté d''un bouclier régénératif et d''un rayon plasma dévastateur.', 'Lourd (4)', 3000, 400, 3.80, 'Œil central, Articulations des pattes', 'Bouclier énergétique et rayon laser balayant la zone.', 'enemies/harvester.webp', 4, 3);
 
-- ==========================================
-- 3. TABLES D'ASSOCIATION
-- ==========================================
 
INSERT INTO couter (id_amelioration, id_type_echantillon, quantite) VALUES
(1, 1, 60),
(2, 1, 80),
(3, 1, 60),
(4, 1, 150),
(4, 2, 150),
(4, 3, 15),
(5, 1, 200),
(5, 2, 150),
(5, 3, 20);
 
INSERT INTO avoir_stratageme (id_stratageme, id_pack, medailles) VALUES
(4, 6, 85),
(5, 6, 110),
(6, 7, 110),
(7, 7, 85),
(8, 7, 65);
 
INSERT INTO avoir_arme (id_arme, id_pack, medailles) VALUES
(3, 2, 80),
(4, 3, 20),
(5, 4, 60),
(6, 5, 55),
(7, 6, 30);
 
INSERT INTO avoir_equipement (id_equipement, id_pack, medailles) VALUES
(3, 2, 18),
(4, 3, 18),
(5, 4, 18),
(6, 5, 40),
(7, 6, 40);
