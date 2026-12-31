<a id="mqtt-projets"></a>
<a id="statut"></a>

# Applications HA UGSo {#ugso-ha-apps}

**Statut des projets :** **UGSo Logic Studio** original et **Blocks for HA** sont archivés / deprecated. Leurs guides et projets existants sont conservés. **HA Logic Studio Pro reste actuel.**

Ce dépôt commun constitue le point de publication central pour toutes les applications Home Assistant de UGSo Software : applications MQTT, Grafik Visual Studio, « Blocks for HA » et projets futurs. Chaque application dispose de son propre sous-répertoire, de sa propre version et de sa propre documentation. L'URL du dépôt existant reste inchangée.

## Applications HA UGSo et autres projets {#ugso-ha-apps-und-weitere-projekte}

Les versions ci-dessous désignent des états fonctionnels documentés antérieurement, pas nécessairement la dernière publication. Consultez chaque page de projet pour son état maintenu et ses téléchargements actuels.

| Projet | Documentation |
| --- | --- |
| [UGSo MariaDB Hygiene Manager](/fr/projects/mariadb-hygiene-manager/) | 0.1.13 : extension MariaDB de RS DB Hygiene Manager. Développement fondamental par Andreas Felsch / Raketenschnecke ; UGSo a étendu et adapté ce travail. Test SQLite en lecture seule, charge et transfert d’une application locale documentés. |
| [Festtags-Card-Editor](/fr/projects/festtags-card-editor/) | 0.1.12 : cinq programmations de Noël, capteurs de fêtes, images/GIF personnels et neige avec diamètre en pixels. GIF et 30 flocons animés confirmés dans Chrome ; documentation DE/EN/FR. |
| [HA Logic Studio Pro](/fr/projects/logic-studio/#ha-logic-studio-pro) | **Actuel.** Environnement commun avec plans fonctionnels, Rules, Blocks A, Blocks JS, JavaScript, TypeScript et HA-YAML, gestion des projets et moteur d’exécution. |
| <img class="package-icon" src="/images/logic-studio/icon.svg" width="32" height="32" alt="" aria-hidden="true"> [UGSo Logic Studio (archivé)](/fr/projects/logic-studio/#ugso-logic-studio-archive) | **Archivé / deprecated.** Paquet de statut 0.1.13, éditeur 0.1.12. Développement arrêté ; les projets, réglages et exports existants restent utilisables. |
| <img class="package-icon" src="/images/packages/projects-dashboard-user-manager.png" width="32" height="32" alt="" aria-hidden="true"> [Gestion des utilisateurs du tableau de bord](/fr/projects/dashboard-user-manager/) | 0.1.4 : Utilisateurs présentés sous forme de colonnes avec cases à cocher, affectation groupée ou individuelle, interface disponible en DE/EN/FR et sauvegarde du tableau de bord avant l'enregistrement. |
| <img class="package-icon" src="/images/packages/projects-callmebot.png" width="32" height="32" alt="" aria-hidden="true"> [CallMeBot WhatsApp](/fr/projects/callmebot/) | Application HA expérimentale 0.1.4 : Profils de destinataires, messages WhatsApp via MQTT, interface en DE/EN/FR et blocs Blockly dédiés. |
| <img class="package-icon" src="/images/packages/projects-callmebot-signal.png" width="32" height="32" alt="" aria-hidden="true"> [CallMeBot Signal](/fr/projects/callmebot-signal/) | Application HA expérimentale 0.1.0 : Messages Signal, profils basés sur un numéro de téléphone ou un UUID, espace de nommage MQTT dédié et intégration Blockly avec sélection de profils (DE/EN/FR). |
| <img class="package-icon" src="/images/packages/projects-blocks-for-ha.png" width="32" height="32" alt="" aria-hidden="true"> [Blocks for HA (archivé)](/fr/projects/blocks-for-ha/) | **Archivé / deprecated.** Paquet de statut 0.1.67, éditeur 0.1.66. Développement arrêté ; les projets et exports existants restent utilisables. |
| <img class="package-icon" src="/images/packages/projects-grafik-visual-studio.png" width="32" height="32" alt="" aria-hidden="true"> [Grafik Visual Studio](/fr/projects/grafik-visual-studio/) | Éditeur graphique et moteur d'exécution pour les visualisations dans Home Assistant. |

Ces projets se trouvent dans le même dépôt (repository) que les applications MQTT suivantes.

## Autres extensions frontend

| Projet | Documentation |
| --- | --- |
| <img class="package-icon" src="/images/packages/projects-sidebar-colors.svg" width="32" height="32" alt="" aria-hidden="true"> [Couleurs du menu latéral](/fr/projects/sidebar-colors/) | 0.1.1 : couleurs et opacité par entrée dans l’éditeur natif du menu HA. DE/EN/FR, synchronisées par utilisateur ; [dépôt GitHub](https://github.com/rockbaer2007/ha-sidebar-colors) distinct, pour HACS et Marketplace. Pas une application Supervisor. |
| <img class="package-icon" src="/images/packages/projects-sidebar-manager.svg" width="32" height="32" alt="" aria-hidden="true"> [Sidebar Manager](/fr/projects/sidebar-manager/) | 0.1.10 : couleurs/opacité, dossiers avec icônes, tri commun, séparateurs uniquement dépliés et liens dans un nouvel onglet ou une iframe. DE/EN/FR, [GitHub](https://github.com/rockbaer2007/ha-sidebar-manager), plugin frontend compatible HACS. |
| <img class="package-icon" src="/images/automation-status-card/icon.svg" width="32" height="32" alt="" aria-hidden="true"> [Automation Status Card](/fr/projects/automation-status-card/) | 0.1.3 : liste automatique, lignes/défilement réglables, commande facultative, sélection et diagnostics des exécutions/traces. DE/EN/FR ; vérifié sur HA 2026.10.4. |

## Dépôt d'add-ons commun {#gemeinsames-add-on-repository}

Les projets MQTT sont désormais principalement distribués via un dépôt d'add-ons commun pour Home Assistant. Il suffit d'ajouter une seule URL de dépôt dans Home Assistant ; les différents projets apparaîtront ensuite individuellement dans la boutique d'add-ons (Add-on Store).

URL du dépôt pour Home Assistant :

```text
https://github.com/rockbaer2007/ugso-ha-mqtt-addons
```

Modules complémentaires inclus :

- FRITZ!Box to MQTT
- Heizöl to MQTT
- Parcel to MQTT (développement arrêté)
- <img class="package-icon" src="/images/packages/projects-mqtt-client.png" width="32" height="32" alt="" aria-hidden="true"> [Client MQTT](/fr/projects/mqtt-client/) : permet de transmettre des appareils et des valeurs sélectionnés depuis Home Assistant vers ioBroker ou un broker MQTT externe. **0.1.16** ajoute la prise en charge des changements d'état en temps réel (avec un mécanisme de secours par interrogation), des statuts détaillés, un nettoyage confirmé des anciens sujets « retain » (persistants), des commandes de contrôle supplémentaires, la sauvegarde des paramètres au format JSON et la gestion de certificats TLS personnalisés. Les paramètres existants restent valides ; les données « retain » ne sont pas supprimées automatiquement. Le broker HA déjà en place demeure inchangé.

- [Ouvrir le dépôt commun de modules complémentaires sur GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons)

Les anciens dépôts individuels restent accessibles en tant qu'archives historiques et renvoient vers ce dépôt commun.

## <img class="package-icon" src="/images/packages/projects-fritzbox-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> FRITZ!Box to MQTT {#fritz-box-to-mqtt}

**FRITZ!Box to MQTT**

Une application pour Home Assistant qui expose les données de la FRITZ!Box sous forme d'entités via la découverte MQTT (MQTT Discovery). Elle combine le protocole TR-064, des requêtes sur l'interface web/Lua de la FRITZ!Box et la surveillance des appels en temps réel.

- <img class="package-icon" src="/images/packages/projects-fritzbox-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> [Ouvrir la documentation de FRITZ!Box-to-MQTT](/fr/projects/fritzbox-to-mqtt/)
- [Ouvrir le dépôt individuel archivé sur GitHub](https://github.com/rockbaer2007/fritzbox-to-mqtt)

## <img class="package-icon" src="/images/packages/projects-heizoel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> Heizöl to MQTT {#heizol-to-mqtt}

**Heizöl to MQTT**

Une application pour Home Assistant qui met à disposition les prix du fioul domestique (provenant d'Esyoil et Heizöl24) sous forme d'entités via la découverte MQTT (MQTT Discovery). Actuellement, les meilleurs prix ainsi que jusqu'à six offres de fournisseurs par source et par quantité sont publiés.

- <img class="package-icon" src="/images/packages/projects-heizoel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> [Ouvrir la documentation de Heizöl-to-MQTT](/fr/projects/heizoel-to-mqtt/)
- [Ouvrir le dépôt archivé sur GitHub](https://github.com/rockbaer2007/heizoel-to-mqtt)
- Adapté de : [TA2k/ioBroker.heizoel](https://github.com/TA2k/ioBroker.heizoel)

## <img class="package-icon" src="/images/packages/projects-parcel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> Parcel to MQTT {#parcel-to-mqtt}

**Parcel to MQTT**

**Développement arrêté :** Parcel Tracker est un projet bien plus abouti. Par conséquent, nous cessons le développement de notre propre solution. Nous vous invitons à découvrir [Parcel Tracker, par SoerenKaiser99](https://github.com/SoerenKaiser99/parcel_tracker). La documentation existante est conservée à titre d'archive.

Une application pour Home Assistant qui intègre le suivi de colis sous forme d'entités via « MQTT Discovery ». La version actuelle prend en charge les listes de colis issues d'un compte DHL, les numéros de suivi DHL (optionnels) ainsi que le suivi des colis Hermes.

- <img class="package-icon" src="/images/packages/projects-parcel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> [Ouvrir la documentation de Parcel-to-MQTT](/fr/projects/parcel-to-mqtt/)
- [Ouvrir le paquet dans le dépôt d'add-ons partagé](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/parcel_to_mqtt)
- [Ouvrir le dépôt archivé sur GitHub](https://github.com/rockbaer2007/parcel-to-mqtt)
- Adapté de : [TA2k/ioBroker.parcel](https://github.com/TA2k/ioBroker.parcel)

## Autres domaines de projet {#weitere-projektbereiche}

- [Ouvrir les projets C#](/fr/projects/)
- [Ouvrir divers projets](/fr/projects-diverse/)
- <img class="package-icon" src="/images/packages/projects-atlas.png" width="32" height="32" alt="" aria-hidden="true"> [Ouvrir ATLAS](/fr/projects/atlas/)
