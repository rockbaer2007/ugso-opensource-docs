# Guide d’utilisation

Ce guide s’adresse aux débutants. Ouvre HA Logic Studio Pro dans Home Assistant, sélectionne **Nouveau projet**, puis choisis un éditeur et un nom. Pour les exemples, crée un interrupteur dans **Paramètres → Appareils et services → Entrées**. Les exemples utilisent `input_boolean.studio_test`. Utilise l’identifiant réel de ton entrée.

## Bibliothèque de recettes et versions du projet {#recipes-versions}

À partir de **0.1.162**, les deux entrées apparaissent à côté des projets. Dans **Bibliothèque de recettes**, choisir une recette, saisir un nom et associer les entités adaptées. Un appareil peut limiter la sélection ; les identifiants d’entité stables sont enregistrés. Vérifier l’aperçu, **Ouvrir comme nouveau projet**, puis enregistrer dans l’éditeur. Aucun démarrage automatique, transfert vers HA ni extension des autorisations.

| Recette | Comportement |
| --- | --- |
| Éclairage sur mouvement | Automatisation HA : allumer sur mouvement ; éteindre dix secondes après la fin, mode restart. |
| Surveiller la puissance | Automatisation HA : activer un assistant au-delà de 100 W ; associer un capteur numérique de puissance. |
| Reproduire deux états | Automatisation HA : reproduire les interrupteurs au démarrage HA et aux changements on/off ; pas d’auto-référence. |
| Journaliser au démarrage | JavaScript Studio : attendre HA, puis lire et journaliser un capteur une fois. |

Pour une mise à jour, choisir la même recette et un **Projet de recette existant**. Comparer ancien modèle, code local et nouveau modèle côte à côte. Autoriser explicitement le remplacement des modifications locales ou ouvrir un nouveau projet. La mise à jour remplace le code complet sans fusion automatique et désactive le démarrage automatique du projet. Après vérification, installer le YAML via l’export/la liaison existants. Seules les recettes incluses sont utilisées.

Dans **Versions du projet**, choisir un projet et une version, comparer puis confirmer **Restaurer cette version**. Enregistrer et arrêter le projet choisi auparavant. Un conflit entre navigateurs bloque la reprise. Seul ce projet Studio est restauré ; son état enregistré précédent reste dans l’historique, les autres projets et dossiers restent inchangés. Les projets supprimés restent sélectionnables. Un dossier manquant est remplacé par la racine. Le projet ne démarre pas automatiquement ; vérifier entités, scripts globaux et autorisations avant de le relancer.

Au maximum **30 versions par utilisateur/projet** restent dans les données de l’app ; les versions plus anciennes expirent automatiquement. L’historique commence avec 0.1.162 et conserve la version initiale d’un projet existant lors de sa première modification. Les projets inchangés et les modifications de dossiers seules ne créent pas de version. L’historique est inclus dans la sauvegarde HA des données de l’app, sans remplacer une sauvegarde complète. Il ne restaure ni fichiers HA, appareils, assistants, statistiques, données du runtime, ni changements non enregistrés. [Détails DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/recipes-versions.md).

**Test réel 0.1.162 :** Association des appareils, recette de lecture au démarrage, comparaison, protection contre l’écrasement et restauration individuelle de projets supprimés réussies sur .193 / HA 2026.12.2. Les projets actifs ou non enregistrés ne sont pas remplacés. Les nouveaux identifiants restent distincts après suppression/rechargement. YAML vérifié, jamais activé. Les 86 projets, cinq dossiers, fichiers et autorisations initiaux restent inchangés ; projets de test retirés, historique récupérable conservé. 316 tests Node et 78 tests Python ainsi que la vérification du conteneur réussis.

## Quel éditeur choisir ?

**Catalogue des blocs depuis 0.1.142 :** l’entrée dédiée à côté des projets présente les 215 blocs Blocks JS et 179 blocs Blocks A par catégorie, avec images agrandissables, fonctions et recherche. L’éditeur ouvert et les brouillons non enregistrés sont conservés. [Utilisation DE/EN/FR](./user-guide/blocks-js#bausteinuebersicht).

- **Plan fonctionnel** pour les signaux, minuteries et compteurs sur un canevas.
- **Rules** pour les règles SI → ALORS ou SINON.
- **Blocks A** pour assembler des automatisations Home Assistant à partir de blocs.
- **Blocks JS** pour assembler des scripts et importer des projets ioBroker.
- **JavaScript** ou **TypeScript** pour écrire des scripts.
- **HA-YAML** pour modifier, vérifier et visualiser des automatisations et des scripts.

## Commandes communes

- **Enregistrer** conserve les modifications. Le bouton orange signale des modifications en attente. Le bouton gris indique que tout est enregistré.
- **Annuler** abandonne les modifications depuis le dernier enregistrement et restaure la version enregistrée.
- **Test** utilise la simulation dans les éditeurs de scripts. Dans le plan fonctionnel, tu peux basculer les entrées simulées.
- **Play** démarre la version enregistrée dans le moteur d’exécution pour le plan fonctionnel, Blocks JS, JavaScript et TypeScript. Les actions HA autorisées peuvent y modifier les entités réelles. **Stop** arrête l’exécution.
- **Vérifier** indique les problèmes avant l’export ou l’exécution. **Exporter** crée un fichier que tu peux utiliser dans Home Assistant.
- Le **mode expert** du menu du projet affiche des outils supplémentaires. Le **journal** affiche les résultats et les erreurs du projet ouvert.

## Éditeurs

- [Plan fonctionnel](./user-guide/function-plan)
- [Rules](./user-guide/rules)
- [Blocks A](./user-guide/blocks-a)
- [Blocks JS](./user-guide/blocks-js)
- [JavaScript](./user-guide/javascript)
- [TypeScript](./user-guide/typescript)
- [HA-YAML](./user-guide/ha-yaml)
- [Signaler un problème et contribuer](./user-guide/feedback)
