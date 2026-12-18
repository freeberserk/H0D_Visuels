## 0.2.4 — Dent de Scie mi-blanche

- Visuel `assets/machines/elysium/dent-de-scie-elysium.webp` actualisé avec le WebP fourni par le MJ ; association portrait et token à `sawtooth-mi-blanche` uniquement.
- La Dent de Scie sauvage et le Faucheur ELYSIUM restent inchangés ; aucune migration automatique des Actors existants.

## 0.2.3 — Bibliothèque Factions

- Correctif de défilement, filtre références artistiques, profils uniques manuels.
- Import du lot Factions (117 images), sans découpage ; huit PNJ Longue Corde classés comme profils uniques avec leurs archétypes de rattachement ; quatre images anonymes restent à classer.
- Validation réelle BAC requise pour le rendu et le fonctionnement en jeu.

# Journal des versions

## 0.2.2 — Lot Machines validé

- Illustration `wolverine-elysium.webp` associée à `glouton-elys` (Glouton ELYS).
- Illustration `ravager.webp` associée à `ravager-young` (Ravageur jeune / affaibli).
- Images ELYSIUM `dent-de-scie-elysium.webp` et `faucheur-elysium.webp` conservées dans le module, sans association : fiches spécifiques à créer ultérieurement dans Machine Builder.
- Les 54 images restent incluses, aucune fiche Actor existante n'est modifiée ; la version des autres builders reste inchangée.

## 0.2.1 — Lot Faune validé

- Nouvelles associations : Loup solitaire, Sanglier territorial, Cerf / herbivore rapide et Serpent venimeux.
- Quatre variantes graphiques du profil générique Petit nuisible : fouine, lézard, renard et rat standard.
- Les fichiers `chevre.webp` et `oiseau.webp` restent non associés, sans créer de profils supplémentaires.
- Aucun changement des caractéristiques, des Actors existants ou des fichiers d'images.

## 0.2.0 — Galerie d’images intégrée

- Interface galerie illustrée, recherche, catégories et association aux profils.
- 54 fichiers WebP inclus dans le module : 29 machines, 13 faune, 12 composants, 28 profils initialement associés, 26 images à classer.
- Le workflow empêche toute publication si les images attendues sont absentes.

## 0.1.0 — Premier module installable (Foundry VTT v14)

- Bibliothèque commune pour Faction, Creature, Machine et Equipment Builders.
- Contrat API `game.h0dVisuels` : `getChoices`, `pickForBuilder`, `visualUrl`, `manageVariants`, `openPicker`.
- Ajout, qualification et approbation explicites des variantes par le MJ ; registre stocké dans les réglages du monde.
- Tirage aléatoire, sélection manuelle, modes masculin/féminin annotés et équilibrage des apparences lorsque les deux catégories existent.
- Interface MJ pour l'ajout de chemins de portraits et tokens, ainsi qu'un sélecteur pour les fiches de personnages déjà créées.
- Aucun portrait, token ou fichier privé intégré à cette première version.
- Aucune migration automatique des fiches ou tokens présents dans les scènes.

