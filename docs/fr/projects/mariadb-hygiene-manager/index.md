---
title: UGSo MariaDB Hygiene Manager
description: Extension de RS DB Hygiene Manager pour MariaDB, analyse en lecture seule et interface adaptée DE/EN/FR.
---

# UGSo MariaDB Hygiene Manager

**Version 0.1.13** · Application HA dans le dépôt collectif UGSo · Interface DE/EN/FR

::: info Développement original : Raketenschnecke
**La conception fondamentale et le développement original reviennent à Andreas Felsch (Raketenschnecke), auteur de [RS DB Hygiene Manager](https://github.com/Raketenschnecke/rs-db-hygiene-manager). UGSo a étendu et adapté son travail.**

Il s’agit d’un fork, pas d’une création indépendante. Cockpit, indicateurs clairs, graphiques, tables, moteur de règles et prévisions reposent sur son excellent travail. Licence MIT originale, copyright et liens vers le projet original sont conservés. Merci à Raketenschnecke pour cette base !
:::

## Ajouts UGSo

- Adaptateur MariaDB en lecture pour Recorder : adaptations SQL/types, contrôles de schéma, résultats en flux et tailles estimées des tables/index.
- Maîtrise de charge MariaDB : requêtes bornées, pauses, pages d’attributs avec reprise manuelle et points de contrôle. Aucun quota CPU fixe.
- Interface UGSo compacte avec boutons DE/EN/FR et Auto/Clair/Sombre. Les vues claires du projet original sont conservées.
- Comptage sans suppression et intégration distincte via Recorder HA, avec autorisations, transactions bornées et contrôle de cible.
- Corrections du diagnostic de connexion et de la fermeture PyMySQL. Avis selon le moteur depuis 0.1.12 ; 0.1.13 empêche de retraduire les fragments déjà traduits et corrige « Attributess ».

## Installation depuis le dépôt collectif

[UGSo HA Apps sur GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons) · [Ajouter le dépôt à Home Assistant](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Frockbaer2007%2Fugso-ha-mqtt-addons) · [Sources et licence MIT](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager) · [ZIP de version](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ugso-mariadb-hygiene-v0.1.13)

Ajouter le dépôt au magasin d’applications HA puis installer **UGSo MariaDB Hygiene Manager**. L’intégration distincte n’est pas nécessaire pour analyser et n’est ni installée ni activée automatiquement.

### Configurer MariaDB

`db_typ: mariadb` est le choix par défaut. L’application MariaDB officielle utilise généralement `core-mariadb`, port `3306`. Base et identifiants doivent correspondre à la source Recorder existante. Utiliser un compte distinct limité à SELECT pour l’analyse. Une CA TLS facultative active la vérification du certificat et du nom d’hôte. Conserver l’URL Recorder existante ; aucune migration automatique de l’historique.

### Configurer SQLite

Choisir `db_typ: sqlite`. Chemin habituel : `/homeassistant/home-assistant_v2.db`, ouvert en lecture seule. Le chemin d’analyse SQLite hérité reste disponible. Les délais MariaDB et pages MariaDB avec reprise ne garantissent pas la charge SQLite.

## Remplacer une installation locale par l’application du dépôt

**Une mise à jour ordinaire de la même application conserve paramètres et données. Passer de `local_…` à l’application du dépôt crée une installation distincte, sans transfert automatique.**

1. Sauvegarder l’ancienne application et ses données ; protéger aussi l’historique Recorder par la procédure de sauvegarde existante.
2. Configurer la nouvelle application sans analyse automatique ni autorisation de suppression. Utiliser la même source et les mêmes identifiants.
3. Exporter les règles de l’ancienne application et les importer avec les commandes de règles de la nouvelle.
4. Caches, points de reprise et journaux ne sont pas copiés automatiquement. Leur conservation complète nécessite une migration de données vérifiée séparément ; 0.1.13 ne fournit pas d’assistant. Autre possibilité : lancer délibérément une nouvelle analyse.
5. Comparer connexion, règles et vues. Conserver l’ancienne installation et sa sauvegarde jusqu’au contrôle ; ne pas exécuter des tâches automatiques en parallèle.

L’historique Recorder reste dans la base MariaDB/SQLite existante. Ne pas configurer un Recorder vide de remplacement ni désinstaller l’ancienne application avant vérification.

## Charge et vérifications réelles

Analyses au démarrage/la nuit et attributs lourds désactivés par défaut. Requêtes d’analyse MariaDB limitées à cinq secondes, pauses adaptatives de 0,5–30 secondes et budget coopératif de trois minutes. Pages de 500 états et 100 entités au maximum, avec reprise manuelle. Agrégation et sortie locales également avec pauses. Des pointes de charge restent possibles.

| Vérification | Résultat réel |
| --- | --- |
| 0.1.13 locale | 112 tests Python avec MariaDB réelle isolée et 16 tests d’interface réussis, y compris aperçu HTTP SQLite artificiel |
| MariaDB sur HA 2026.11.3 / schéma 53 | Deux installations vérifiées ; analyse principale en lecture seule du Pi en 29,8 secondes |
| SQLite sur HA 2026.11.3 / schéma 53 | Analyse avec 0.1.11 en 0,4 seconde : 97 208 états, 507 entités, 7 378 événements ; tables et graphiques vérifiés |
| Avis SQLite 0.1.12 | DE/EN/FR vérifiés sur HA, dialogues annulés, aucune nouvelle analyse |
| Ancienne analyse MariaDB volumineuse | 1 309 719 groupes, 16 700 lignes de sortie identiques ; pics CPU échantillonnés de 8,92 % application et 5,71 % MariaDB |
| Test HA de suppression borné | Exactement une ancienne ligne de test de cinq minutes supprimée, données protégées inchangées ; aucune qualification générale de tous les scénarios |

Les mesures CPU sont des échantillons par application, pas la charge totale ni une garantie pour un autre matériel. La correction 0.1.13 est vérifiée localement ; dernier test des textes sur HA : 0.1.12. Analyse des attributs SQLite et intégration de suppression SQLite sur HA réel non qualifiées. Des tables statistiques vides ne valident pas des tables remplies.

## Autoriser le nettoyage délibérément

Le schéma Recorder 53 est actuellement autorisé pour la suppression. Les analyses lisent seulement. Le nettoyage nécessite l’intégration UGSo distincte, une identité base/serveur correcte, une analyse récente, une prévisualisation contrôlée et une autorisation explicite. Le comptage ne supprime rien. Ne pas désactiver la purge HA ou conserver des décennies seulement pour masquer les messages jaunes : sans remplacement fonctionnel, le nettoyage automatique s’arrêterait.

EN/FR sont assistés par traduction automatique et vérifiés techniquement ; une relecture humaine exhaustive des aides héritées reste à faire. [Rapports détaillés](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager/tree/main/docs).
