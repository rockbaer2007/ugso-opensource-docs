---
title: Documentation des plugins
description: Accès à la documentation des plugins ATLAS et aux guides de développement.
---

# Documentation des plugins

La documentation des plugins dispose de sa propre rubrique :

[Ouvrir la documentation des plugins ATLAS](/fr/projects/atlas-plugins/).

Cette page conserve les anciens liens vers la documentation des plugins.

## Ouverture directe des plugins avec Ingress à partir de 0.1.336

**ATLAS App 0.1.336** et **l’intégration ATLAS Runtime 0.1.307** permettent d’ouvrir les plugins depuis la barre latérale HA sans ouvrir ATLAS auparavant. Le lanceur utilise votre connexion HA existante, recherche l’adresse Ingress actuelle et établit la session avant de charger le plugin. Il renouvelle les sessions expirées sans recharger un éditeur ouvert. Aucun jeton d’accès HA n’est placé dans les URL ni transmis aux plugins.

1. Mettre à jour ATLAS App et installer ou mettre à jour **l’intégration ATLAS Runtime 0.1.307** via Marketplace. Redémarrer HA après une installation normale de l’intégration. Les options existantes sont conservées.
2. Dans **Plugin Hub → aide de la barre latérale**, vérifier l’identifiant de l’application. Il est détecté dans HA, même au retour d’un plugin. Sinon, saisir l’identifiant indiqué sur la page d’informations de l’application HA, par exemple `local_atlas`.
3. **Copier l’URL** et remplacer uniquement l’URL du tableau de bord Page Web existant. Conserver le titre, le chemin, la visibilité et les permissions. Un nouvel élément peut aussi utiliser le bloc `panel_iframe` proposé.

Exemple à adapter avec votre adresse HA et votre identifiant :

```text
https://homeassistant.example/atlas_frontend/frontend/atlas-sidebar.html?addon=local_atlas&plugin=atlas.plugin.icon-library&language=de&theme=auto
```

Le lanceur doit être intégré dans Home Assistant et respecte les droits existants. Il ne connecte pas un utilisateur sans connexion HA et ne démarre pas une application arrêtée. En cas d’erreur, il propose un nouvel essai et l’entrée ATLAS habituelle. Remplacer les anciens liens fixes `/api/hassio_ingress/`, qui peuvent encore répondre 401 sans session. Les accès Standalone/Docker conservent leur adresse, leur port et leur préfixe de proxy inverse.

Le **29/11/2026**, les six ouvertures ont été vérifiées sur **.193, HA 2026.11.3 sur le port 80** : `homeassistant-card-editor`, `file-studio`, `automation-exporter-editor`, `terminal`, `icon-library` et `icon-studio`. La bibliothèque s’est ouverte directement, sans ouverture préalable d’ATLAS, et a chargé 7 447 icônes. Le Hub et l’Administration génèrent les nouveaux liens pour les six plugins. Aucune commande de terminal n’a été exécutée. Les nouveaux fichiers frontend ont été testés avec le backend App 0.1.335 existant ; sa version en cours d’exécution n’a pas été modifiée. Le renouvellement après expiration est également couvert par des tests automatisés.

Les sources PC et les fichiers modifiés ont été sauvegardés avant le test, avec une sauvegarde HA complète de 314,39 Mo. Les réglages des plugins, les projets partagés et les tableaux de bord existants ne sont ni migrés ni remplacés ; un tableau de bord séparé **ATLAS Pluginstart Test** sert au test.

## Test réel des quatre entrées de plugins existantes sur .197

Le **29/11/2026**, les quatre entrées existantes de la barre latérale ont été mises à jour et vérifiées sur **.197, HA 2026.11.3 sur le port 8123**, avec **ATLAS App 0.1.336 / ATLAS Runtime 0.1.307** : **ATLAS Icon Bibliothek**, **ATLAS Icon Studio**, **ATLAS Studio** (File Studio) et **ATLAS Terminal**. Une sauvegarde HA locale complète de **7,46 Go** a d’abord été créée et vérifiée. Runtime a été installé via Marketplace, puis Home Assistant a été redémarré.

Les quatre URL enregistrées ont réussi une nouvelle vérification d’ouverture directe après chargement indépendant des pages. La bibliothèque s’est ouverte directement après le redémarrage HA, sans ouverture préalable d’ATLAS, corrigeant l’ancienne erreur **401: Unauthorized**. Elle a ensuite chargé **7 447 icônes MDI**. Seules les URL cibles ont changé ; les noms, chemins des tableaux de bord, icônes, visibilité et droits d’accès ont été conservés.

Les réglages vérifiés des plugins ont été conservés. Le changement d’origine du navigateur, du port 4176 à l’adresse HA, a nécessité de rétablir les largeurs des colonnes de File Studio (**311/302 px**) et la taille de police du Terminal (**19 px**), puis de les vérifier après rechargement. Le jeton d’accès existant du Terminal a été transféré uniquement avec l’accord explicite de l’utilisateur, sans être affiché ni consigné. Icon Studio a conservé ses trois icônes, la grille de points et la surface de dessin 2×. Aucune commande de terminal n’a été exécutée. L’expiration forcée d’une session n’a pas été testée en conditions réelles ; les tests automatisés de session restent distincts.
