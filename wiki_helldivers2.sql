-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mer. 18 nov. 2026 à 08:38
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `wiki_helldivers2`
--

-- --------------------------------------------------------

--
-- Structure de la table `amelioration`
--

CREATE TABLE `amelioration` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `cout_requisition` int(11) NOT NULL,
  `description_effet` text NOT NULL,
  `branche` varchar(50) NOT NULL,
  `niveau_tier` int(11) NOT NULL,
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `amelioration`
--

INSERT INTO `amelioration` (`id`, `nom`, `cout_requisition`, `description_effet`, `branche`, `niveau_tier`, `image`) VALUES
(1, 'Donation de soutien', 2000, 'Les armes de soutien arrivent avec le maximum de chargeurs.', 'Pont', 1, 'upgrades/donation.webp'),
(2, 'Optimisation de l\'espace de chargement', 5000, 'Augmente de 50 % le nombre d\'utilisations de l\'Aigle avant réarmement.', 'Hangar', 1, 'upgrades/hangar_space.webp'),
(3, 'Lubrification à la main', 4000, 'Réduit le temps de déploiement des armes de soutien de 1 seconde.', 'Atelier d\'ingénierie', 1, 'upgrades/lubrication.webp'),
(4, 'Extension du magasin d\'armement', 10000, 'Ajoute 1 utilisation supplémentaire par réarmement pour l\'Aigle.', 'Hangar', 3, 'upgrades/expanded_bay.webp'),
(5, 'Emballage supérieur', 15000, 'Les caisses de ravitaillement remplissent intégralement les armes de soutien.', 'Centre administratif patriotique', 4, 'upgrades/superior_packing.webp');

-- --------------------------------------------------------

--
-- Structure de la table `arme`
--

CREATE TABLE `arme` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `degats` int(11) DEFAULT NULL,
  `degats_durables` int(11) DEFAULT NULL,
  `penetration_blindage` int(11) DEFAULT NULL,
  `cadence_tir` int(11) DEFAULT NULL,
  `recul` int(11) DEFAULT NULL,
  `capacite_chargeur` int(11) DEFAULT NULL,
  `nb_chargeurs` int(11) DEFAULT NULL,
  `modes_tir` varchar(100) DEFAULT NULL,
  `effets` varchar(255) DEFAULT NULL,
  `prix_supercredit` int(11) DEFAULT NULL,
  `condition_obtention` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `id_type_arme` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `arme`
--

INSERT INTO `arme` (`id`, `nom`, `degats`, `degats_durables`, `penetration_blindage`, `cadence_tir`, `recul`, `capacite_chargeur`, `nb_chargeurs`, `modes_tir`, `effets`, `prix_supercredit`, `condition_obtention`, `description`, `image`, `id_type_arme`) VALUES
(1, 'AR-23 Libérateur', 70, 14, 2, 640, 15, 45, 7, 'Auto, Rafale, Semi', NULL, NULL, 'Arme de départ', 'Fusil d\'assaut standard des forces de la Super-Terre.', 'weapons/liberator.webp', 1),
(2, 'P-2 Pacificateur', 75, 15, 2, 900, 23, 15, 5, 'Semi', NULL, NULL, 'Arme de départ', 'Pistolet semi-automatique fiable à courte portée.', 'weapons/peacemaker.webp', 4),
(3, 'JAR-5 Dominateur', 275, 90, 3, 250, 75, 15, 6, 'Semi, Rafale', 'Recul élevé / Impact lourd', NULL, 'Obligation de guerre : Vétérans acier', 'Tire des projectiles autopropulsés à fort impact.', 'weapons/dominator.webp', 1),
(4, 'LAS-16 Faucille', 55, 5, 2, 750, 2, NULL, 3, 'Auto', 'Surchauffe thermique', NULL, 'Obligation de guerre : Avant-garde révolutionnaire', 'Fusil laser tirant en rafales continues sans consommer de balles.', 'weapons/sickle.webp', 3),
(5, 'R-36 Érupteur', 455, 225, 3, 25, 75, 5, 6, 'Verrou', 'Explosif / Éclats', NULL, 'Obligation de guerre : Détonation démocratique', 'Fusil à verrou tirant des obus explosifs à fragmentation.', 'weapons/eruptor.webp', 1),
(6, 'SG-22 Bushwhacker', 405, 81, 2, 650, 170, 3, 10, 'Simple, Tout tirer', 'Recul massif', NULL, 'Obligation de guerre : Commandos vipères', 'Fusil à pompe secondaire à trois canons sciés.', 'weapons/bushwhacker.webp', 4),
(7, 'G-4 Gaz', 3, 3, 6, NULL, NULL, NULL, 4, NULL, 'Nuage de gaz corrosif', NULL, 'Obligation de guerre : Agents chimiques', 'Grenade libérant un nuage toxique qui désoriente et ronge les ennemis.', 'weapons/g4_gas.webp', 5);

-- --------------------------------------------------------

--
-- Structure de la table `avoir_arme`
--

CREATE TABLE `avoir_arme` (
  `id_arme` int(11) NOT NULL,
  `id_pack` int(11) NOT NULL,
  `medailles` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `avoir_arme`
--

INSERT INTO `avoir_arme` (`id_arme`, `id_pack`, `medailles`) VALUES
(3, 2, 80),
(4, 3, 20),
(5, 4, 60),
(6, 5, 55),
(7, 6, 30);

-- --------------------------------------------------------

--
-- Structure de la table `avoir_equipement`
--

CREATE TABLE `avoir_equipement` (
  `id_equipement` int(11) NOT NULL,
  `id_pack` int(11) NOT NULL,
  `medailles` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `avoir_equipement`
--

INSERT INTO `avoir_equipement` (`id_equipement`, `id_pack`, `medailles`) VALUES
(3, 2, 18),
(4, 3, 18),
(5, 4, 18),
(6, 5, 40),
(7, 6, 40);

-- --------------------------------------------------------

--
-- Structure de la table `avoir_stratageme`
--

CREATE TABLE `avoir_stratageme` (
  `id_stratageme` int(11) NOT NULL,
  `id_pack` int(11) NOT NULL,
  `medailles` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `avoir_stratageme`
--

INSERT INTO `avoir_stratageme` (`id_stratageme`, `id_pack`, `medailles`) VALUES
(4, 6, 85),
(5, 6, 110),
(6, 7, 110),
(7, 7, 85),
(8, 7, 65);

-- --------------------------------------------------------

--
-- Structure de la table `couter`
--

CREATE TABLE `couter` (
  `id_amelioration` int(11) NOT NULL,
  `id_type_echantillon` int(11) NOT NULL,
  `quantite` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `couter`
--

INSERT INTO `couter` (`id_amelioration`, `id_type_echantillon`, `quantite`) VALUES
(1, 1, 60),
(2, 1, 80),
(3, 1, 60),
(4, 1, 150),
(4, 2, 150),
(4, 3, 15),
(5, 1, 200),
(5, 2, 150),
(5, 3, 20);

-- --------------------------------------------------------

--
-- Structure de la table `ennemi`
--

CREATE TABLE `ennemi` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `blindage` varchar(50) NOT NULL,
  `pv` int(11) NOT NULL,
  `degats` int(11) DEFAULT NULL,
  `vitesse` decimal(5,2) DEFAULT NULL,
  `points_faibles` varchar(255) DEFAULT NULL,
  `capacites_speciales` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `id_type_ennemi` int(11) NOT NULL,
  `id_faction` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `ennemi`
--

INSERT INTO `ennemi` (`id`, `nom`, `description`, `blindage`, `pv`, `degats`, `vitesse`, `points_faibles`, `capacites_speciales`, `image`, `id_type_ennemi`, `id_faction`) VALUES
(1, 'Charognard', 'Petit Terminide rapide attaquant en meute.', 'Sans blindage (0)', 60, 25, 6.50, 'Tête, Corps entier', 'Peut appeler une brèche de Terminides.', 'enemies/scavenger.webp', 1, 1),
(2, 'Chargeur', 'Quadrupède massif doté d\'une carapace frontale impénétrable aux armes légères.', 'Lourd (4)', 2400, 150, 7.20, 'Abdomen orange arrière, Tête (antichar)', 'Charge à grande vitesse et renverse les joueurs.', 'enemies/charger.webp', 3, 1),
(3, 'Titan corrosif', 'Colosse crachant un jet d\'acide mortel à moyenne portée.', 'Antichar (5)', 6000, 300, 5.00, 'Sacs ventraux, Tête', 'Crachat acide corrosif et piétinement.', 'enemies/bile_titan.webp', 4, 1),
(4, 'Trooper', 'Fantassin Automaton standard armé d\'un fusil laser.', 'Léger (1)', 125, 35, 4.00, 'Tête, Torse', 'Tire une fusée éclairante pour appeler des vaisseaux de largage.', 'enemies/trooper.webp', 1, 2),
(5, 'Hulk Bruiser', 'Exosquelette lourd équipé d\'un lance-roquettes et d\'un canon laser.', 'Lourd (4)', 1800, 200, 4.50, 'Œil rouge frontal, Radiateur dorsal', 'Tirs de suppression continus et roquettes.', 'enemies/hulk_bruiser.webp', 3, 2),
(6, 'Sans-voix', 'Citoyen contrôlé mentalement attaquant en hordes compactes au corps-à-corps.', 'Sans blindage (0)', 100, 30, 5.20, 'Tête', 'Submerge les positions par le nombre.', 'enemies/voteless.webp', 1, 3),
(7, 'Superviseur', 'Soldat Illuministe équipé d\'une armure ablative et d\'une lance énergétique.', 'Moyen (3)', 600, 85, 4.80, 'Tête, Jetpack (variante volante)', 'Déploie un bouclier énergétique personnel temporaire.', 'enemies/overseer.webp', 2, 3),
(8, 'Moissonneur', 'Tripode géant doté d\'un bouclier régénératif et d\'un rayon plasma dévastateur.', 'Lourd (4)', 3000, 400, 3.80, 'Œil central, Articulations des pattes', 'Bouclier énergétique et rayon laser balayant la zone.', 'enemies/harvester.webp', 4, 3);

-- --------------------------------------------------------

--
-- Structure de la table `equipement`
--

CREATE TABLE `equipement` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `resistance` int(11) DEFAULT NULL,
  `vitesse` int(11) DEFAULT NULL,
  `regen_endurance` int(11) DEFAULT NULL,
  `effets` varchar(255) DEFAULT NULL,
  `prix_supercredit` int(11) DEFAULT NULL,
  `condition_obtention` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `id_type_equipement` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `equipement`
--

INSERT INTO `equipement` (`id`, `nom`, `resistance`, `vitesse`, `regen_endurance`, `effets`, `prix_supercredit`, `condition_obtention`, `description`, `image`, `id_type_equipement`) VALUES
(1, 'B-01 Tactique', 150, 500, 100, 'Rembourrage supplémentaire', NULL, 'Équipement de départ', 'Armure standard offrant une protection équivalente à une armure lourde.', 'gear/b01_tactical.webp', 2),
(2, 'CE-74 Brise-lignes', 50, 550, 125, 'Kit d\'ingénierie', 250, 'Super Boutique', 'Armure légère offrant +2 grenades et un recul réduit accroupi.', 'gear/ce74_breaker.webp', 1),
(3, 'SA-25 Soldat d\'acier', 100, 500, 100, 'Servomoteurs assistés', NULL, 'Obligation de guerre : Vétérans acier', 'Augmente la portée de lancer de 30 % et la résistance des membres.', 'gear/sa25_steel_trooper.webp', 2),
(4, 'EX-03 Prototype 3', 100, 500, 100, 'Conduit électrique', NULL, 'Obligation de guerre : Avant-garde révolutionnaire', 'Réduit de 95 % les dégâts d\'arc électrique subis.', 'gear/ex03_prototype3.webp', 2),
(5, 'CE-27 Ground Breaker', 100, 500, 100, 'Kit d\'ingénierie', NULL, 'Obligation de guerre : Détonation démocratique', 'Tenue renforcée pour les sapeurs et spécialistes en démolition.', 'gear/ce27_ground_breaker.webp', 2),
(6, 'PH-9 Prédateur', 50, 550, 125, 'Physique de pointe', NULL, 'Obligation de guerre : Commandos vipères', 'Améliore le maniement des armes lourdes et double les dégâts de mêlée.', 'gear/ph9_predator.webp', 1),
(7, 'AF-50 Matière nocive', 50, 550, 125, 'Filtration avancée', NULL, 'Obligation de guerre : Agents chimiques', 'Réduit de 80 % les dégâts infligés par les nuages de gaz.', 'gear/af50_noxious.webp', 1);

-- --------------------------------------------------------

--
-- Structure de la table `faction`
--

CREATE TABLE `faction` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `secteur` varchar(100) NOT NULL,
  `couleur_theme` varchar(20) DEFAULT NULL,
  `image_embleme` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `faction`
--

INSERT INTO `faction` (`id`, `nom`, `description`, `secteur`, `couleur_theme`, `image_embleme`) VALUES
(1, 'Terminides', 'Créatures insectoïdes agressives produisant l\'Élément-710.', 'Bordure Galactique Est', '#FFA500', 'factions/terminids.webp'),
(2, 'Automatons', 'Armée de robots socialistes déterminée à détruire la Super-Terre.', 'Bordure Galactique Ouest', '#DC143C', 'factions/automatons.webp'),
(3, 'Illuministes', 'Ancienne civilisation extraterrestre dotée d\'une technologie avancée.', 'Secteur Galactique Sud', '#9370DB', 'factions/illuminates.webp');

-- --------------------------------------------------------

--
-- Structure de la table `pack`
--

CREATE TABLE `pack` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `prix` int(11) NOT NULL DEFAULT 1000,
  `type_pack` varchar(50) NOT NULL,
  `date_sortie` date NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `pack`
--

INSERT INTO `pack` (`id`, `nom`, `prix`, `type_pack`, `date_sortie`, `description`, `image`) VALUES
(1, 'Helldivers Mobilize!', 0, 'Standard', '2024-02-08', 'Obligation de guerre standard offerte à tous les Helldivers.', 'packs/mobilize.webp'),
(2, 'Vétérans acier', 1000, 'Premium', '2024-02-08', 'Équipement lourd et armes incendiaires ou explosives.', 'packs/steeled_veterans.webp'),
(3, 'Avant-garde révolutionnaire', 1000, 'Premium', '2024-03-14', 'Armes énergétiques expérimentales et armures isolantes.', 'packs/cutting_edge.webp'),
(4, 'Détonation démocratique', 1000, 'Premium', '2024-04-11', 'Arsenal spécialisé dans les explosifs et la démolition.', 'packs/democratic_detonation.webp'),
(5, 'Commandos vipères', 1000, 'Premium', '2024-06-13', 'Matériel adapté au combat rapproché en jungle dense.', 'packs/viper_commandos.webp'),
(6, 'Agents chimiques', 1000, 'Premium', '2024-09-19', 'Armes et stratagèmes dispersant des agents corrosifs.', 'packs/chemical_agents.webp'),
(7, 'Légendes urbaines', 1000, 'Premium', '2024-12-12', 'Stratagèmes défensifs et équipement de combat urbain.', 'packs/urban_legends.webp');

-- --------------------------------------------------------

--
-- Structure de la table `prefixe_navire`
--

CREATE TABLE `prefixe_navire` (
  `id` int(11) NOT NULL,
  `libelle` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `prefixe_navire`
--

INSERT INTO `prefixe_navire` (`id`, `libelle`) VALUES
(4, 'SES Bouclier de'),
(3, 'SES Étoile de'),
(1, 'SES Fierté de'),
(2, 'SES Marteau de'),
(5, 'SES Poing de');

-- --------------------------------------------------------

--
-- Structure de la table `stratageme`
--

CREATE TABLE `stratageme` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `combinaison` varchar(50) NOT NULL,
  `cout_requisition` int(11) DEFAULT NULL,
  `niveau_deblocage` int(11) DEFAULT NULL,
  `description` text NOT NULL,
  `temps_appel` decimal(5,2) NOT NULL,
  `temps_recharge` int(11) NOT NULL,
  `nb_utilisations` int(11) DEFAULT NULL,
  `condition_obtention` varchar(255) DEFAULT NULL,
  `icone` varchar(255) DEFAULT NULL,
  `id_type_stratageme` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `stratageme`
--

INSERT INTO `stratageme` (`id`, `nom`, `combinaison`, `cout_requisition`, `niveau_deblocage`, `description`, `temps_appel`, `temps_recharge`, `nb_utilisations`, `condition_obtention`, `icone`, `id_type_stratageme`) VALUES
(1, 'Frappe de précision orbitale', 'Droite, Droite, Haut', 0, 1, 'Tir unique d\'artillerie orbitale à fort pouvoir perforant.', 3.45, 90, NULL, 'Stratagème de départ', 'stratagems/orbital_precision.webp', 2),
(2, 'Bombe de 500 kg de l\'Aigle', 'Haut, Droite, Bas, Bas, Bas', 10000, 15, 'Largage d\'une bombe massive détruisant presque toutes les cibles proches.', 3.45, 150, 2, NULL, 'stratagems/eagle_500kg.webp', 3),
(3, 'Autocanon AC-8', 'Bas, Gauche, Bas, Haut, Haut, Droite', 7000, 10, 'Canon automatique antichar livré avec un sac à dos de munitions.', 4.75, 480, NULL, NULL, 'stratagems/autocannon.webp', 1),
(4, 'TX-41 Stérilisateur', 'Bas, Gauche, Haut, Bas, Gauche', NULL, NULL, 'Pulvérisateur projetant un brouillard chimique corrosif et aveuglant.', 4.75, 480, NULL, 'Obligation de guerre : Agents chimiques', 'stratagems/sterilizer.webp', 1),
(5, 'AX/TX-13 Chien de garde Souffle toxique', 'Bas, Haut, Gauche, Haut, Droite, Haut', NULL, NULL, 'Drone autonome aspergeant les ennemis proches de gaz caustique.', 7.75, 480, NULL, 'Obligation de guerre : Agents chimiques', 'stratagems/dog_breath.webp', 5),
(6, 'E/AT-12 Emplacement antichar', 'Bas, Haut, Gauche, Droite, Droite, Droite', NULL, NULL, 'Tourelle manuelle équipée d\'un canon antichar à longue portée.', 7.75, 180, NULL, 'Obligation de guerre : Légendes urbaines', 'stratagems/at_emplacement.webp', 4),
(7, 'SH-51 Bouclier directionnel', 'Bas, Haut, Gauche, Droite, Haut, Haut', NULL, NULL, 'Bouclier énergétique portable déployant une barrière frontale large.', 7.75, 300, NULL, 'Obligation de guerre : Légendes urbaines', 'stratagems/directional_shield.webp', 5),
(8, 'A/FLAM-40 Sentinelle lance-flammes', 'Bas, Haut, Droite, Bas, Haut, Haut', NULL, NULL, 'Tourelle automatisée projetant un jet de flammes à courte portée.', 4.75, 150, NULL, 'Obligation de guerre : Légendes urbaines', 'stratagems/flame_sentry.webp', 4);

-- --------------------------------------------------------

--
-- Structure de la table `suffixe_navire`
--

CREATE TABLE `suffixe_navire` (
  `id` int(11) NOT NULL,
  `libelle` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `suffixe_navire`
--

INSERT INTO `suffixe_navire` (`id`, `libelle`) VALUES
(2, 'l\'Aube'),
(1, 'la Démocratie'),
(4, 'la Justice'),
(3, 'la Liberté'),
(5, 'la Super-Terre');

-- --------------------------------------------------------

--
-- Structure de la table `type_arme`
--

CREATE TABLE `type_arme` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `emplacement` varchar(50) NOT NULL,
  `sous_categorie` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `type_arme`
--

INSERT INTO `type_arme` (`id`, `nom`, `emplacement`, `sous_categorie`) VALUES
(1, 'Fusil d\'assaut', 'Principale', 'Balistique'),
(2, 'Fusil à pompe', 'Principale', 'Balistique'),
(3, 'Arme énergétique', 'Principale', 'Énergie'),
(4, 'Pistolet', 'Secondaire', 'Arme de poing'),
(5, 'Grenade', 'Grenade', 'Explosif');

-- --------------------------------------------------------

--
-- Structure de la table `type_echantillon`
--

CREATE TABLE `type_echantillon` (
  `id` int(11) NOT NULL,
  `nom` varchar(50) NOT NULL,
  `difficulte_min` int(11) NOT NULL,
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `type_echantillon`
--

INSERT INTO `type_echantillon` (`id`, `nom`, `difficulte_min`, `image`) VALUES
(1, 'Échantillon commun', 1, 'samples/common.webp'),
(2, 'Échantillon rare', 4, 'samples/rare.webp'),
(3, 'Super échantillon', 6, 'samples/super.webp');

-- --------------------------------------------------------

--
-- Structure de la table `type_ennemi`
--

CREATE TABLE `type_ennemi` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `type_ennemi`
--

INSERT INTO `type_ennemi` (`id`, `nom`, `description`) VALUES
(1, 'Éclaireur', 'Unités rapides et nombreuses appelant souvent des renforts.'),
(2, 'Infanterie moyenne', 'Combattants dotés d\'un blindage léger à intermédiaire.'),
(3, 'Blindé lourd', 'Unités massives nécessitant des armes antichars.'),
(4, 'Élite / Titan', 'Menaces colossales capables d\'anéantir une escouade.'),
(5, 'Volant', 'Unités aériennes effectuant des frappes ou de la reconnaissance.');

-- --------------------------------------------------------

--
-- Structure de la table `type_equipement`
--

CREATE TABLE `type_equipement` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `type_equipement`
--

INSERT INTO `type_equipement` (`id`, `nom`) VALUES
(1, 'Armure légère'),
(3, 'Armure lourde'),
(2, 'Armure moyenne'),
(5, 'Cape'),
(4, 'Casque');

-- --------------------------------------------------------

--
-- Structure de la table `type_stratageme`
--

CREATE TABLE `type_stratageme` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `type_stratageme`
--

INSERT INTO `type_stratageme` (`id`, `nom`, `description`) VALUES
(1, 'Arme de soutien', 'Armes lourdes larguées en nacelle pour équiper un Helldiver.'),
(2, 'Frappe orbitale', 'Bombardements de précision ou de zone tirés depuis le Super Destroyer.'),
(3, 'Aigle', 'Soutien aérien rapide effectué par le chasseur Eagle-1.'),
(4, 'Sentinelle', 'Tourelles automatisées et emplacements défensifs déployables.'),
(5, 'Sac à dos', 'Équipements dorsaux utilitaires, boucliers ou drones de soutien.');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `amelioration`
--
ALTER TABLE `amelioration`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `arme`
--
ALTER TABLE `arme`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`),
  ADD KEY `fk_arme_type` (`id_type_arme`);

--
-- Index pour la table `avoir_arme`
--
ALTER TABLE `avoir_arme`
  ADD PRIMARY KEY (`id_arme`),
  ADD KEY `fk_avoir_arme_pack` (`id_pack`);

--
-- Index pour la table `avoir_equipement`
--
ALTER TABLE `avoir_equipement`
  ADD PRIMARY KEY (`id_equipement`),
  ADD KEY `fk_avoir_equipement_pack` (`id_pack`);

--
-- Index pour la table `avoir_stratageme`
--
ALTER TABLE `avoir_stratageme`
  ADD PRIMARY KEY (`id_stratageme`),
  ADD KEY `fk_avoir_stratageme_pack` (`id_pack`);

--
-- Index pour la table `couter`
--
ALTER TABLE `couter`
  ADD PRIMARY KEY (`id_amelioration`,`id_type_echantillon`),
  ADD KEY `fk_couter_echantillon` (`id_type_echantillon`);

--
-- Index pour la table `ennemi`
--
ALTER TABLE `ennemi`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`),
  ADD KEY `fk_ennemi_type` (`id_type_ennemi`),
  ADD KEY `fk_ennemi_faction` (`id_faction`);

--
-- Index pour la table `equipement`
--
ALTER TABLE `equipement`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`),
  ADD KEY `fk_equipement_type` (`id_type_equipement`);

--
-- Index pour la table `faction`
--
ALTER TABLE `faction`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `pack`
--
ALTER TABLE `pack`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `prefixe_navire`
--
ALTER TABLE `prefixe_navire`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `libelle` (`libelle`);

--
-- Index pour la table `stratageme`
--
ALTER TABLE `stratageme`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`),
  ADD KEY `fk_stratageme_type` (`id_type_stratageme`);

--
-- Index pour la table `suffixe_navire`
--
ALTER TABLE `suffixe_navire`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `libelle` (`libelle`);

--
-- Index pour la table `type_arme`
--
ALTER TABLE `type_arme`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `type_echantillon`
--
ALTER TABLE `type_echantillon`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `type_ennemi`
--
ALTER TABLE `type_ennemi`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `type_equipement`
--
ALTER TABLE `type_equipement`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `type_stratageme`
--
ALTER TABLE `type_stratageme`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `amelioration`
--
ALTER TABLE `amelioration`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `arme`
--
ALTER TABLE `arme`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `ennemi`
--
ALTER TABLE `ennemi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `equipement`
--
ALTER TABLE `equipement`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `faction`
--
ALTER TABLE `faction`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `pack`
--
ALTER TABLE `pack`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `prefixe_navire`
--
ALTER TABLE `prefixe_navire`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `stratageme`
--
ALTER TABLE `stratageme`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `suffixe_navire`
--
ALTER TABLE `suffixe_navire`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `type_arme`
--
ALTER TABLE `type_arme`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `type_echantillon`
--
ALTER TABLE `type_echantillon`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `type_ennemi`
--
ALTER TABLE `type_ennemi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `type_equipement`
--
ALTER TABLE `type_equipement`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `type_stratageme`
--
ALTER TABLE `type_stratageme`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `arme`
--
ALTER TABLE `arme`
  ADD CONSTRAINT `fk_arme_type` FOREIGN KEY (`id_type_arme`) REFERENCES `type_arme` (`id`);

--
-- Contraintes pour la table `avoir_arme`
--
ALTER TABLE `avoir_arme`
  ADD CONSTRAINT `fk_avoir_arme_item` FOREIGN KEY (`id_arme`) REFERENCES `arme` (`id`),
  ADD CONSTRAINT `fk_avoir_arme_pack` FOREIGN KEY (`id_pack`) REFERENCES `pack` (`id`);

--
-- Contraintes pour la table `avoir_equipement`
--
ALTER TABLE `avoir_equipement`
  ADD CONSTRAINT `fk_avoir_equipement_item` FOREIGN KEY (`id_equipement`) REFERENCES `equipement` (`id`),
  ADD CONSTRAINT `fk_avoir_equipement_pack` FOREIGN KEY (`id_pack`) REFERENCES `pack` (`id`);

--
-- Contraintes pour la table `avoir_stratageme`
--
ALTER TABLE `avoir_stratageme`
  ADD CONSTRAINT `fk_avoir_stratageme_item` FOREIGN KEY (`id_stratageme`) REFERENCES `stratageme` (`id`),
  ADD CONSTRAINT `fk_avoir_stratageme_pack` FOREIGN KEY (`id_pack`) REFERENCES `pack` (`id`);

--
-- Contraintes pour la table `couter`
--
ALTER TABLE `couter`
  ADD CONSTRAINT `fk_couter_amelioration` FOREIGN KEY (`id_amelioration`) REFERENCES `amelioration` (`id`),
  ADD CONSTRAINT `fk_couter_echantillon` FOREIGN KEY (`id_type_echantillon`) REFERENCES `type_echantillon` (`id`);

--
-- Contraintes pour la table `ennemi`
--
ALTER TABLE `ennemi`
  ADD CONSTRAINT `fk_ennemi_faction` FOREIGN KEY (`id_faction`) REFERENCES `faction` (`id`),
  ADD CONSTRAINT `fk_ennemi_type` FOREIGN KEY (`id_type_ennemi`) REFERENCES `type_ennemi` (`id`);

--
-- Contraintes pour la table `equipement`
--
ALTER TABLE `equipement`
  ADD CONSTRAINT `fk_equipement_type` FOREIGN KEY (`id_type_equipement`) REFERENCES `type_equipement` (`id`);

--
-- Contraintes pour la table `stratageme`
--
ALTER TABLE `stratageme`
  ADD CONSTRAINT `fk_stratageme_type` FOREIGN KEY (`id_type_stratageme`) REFERENCES `type_stratageme` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
