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
