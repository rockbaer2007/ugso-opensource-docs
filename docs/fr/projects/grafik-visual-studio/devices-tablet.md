---
title: Appareils et tablette
description: Tuiles, marqueurs sur plan, retour de tablette et capacités des paquets dans Studio 0.1.297.
---

# Appareils et tablette

## Test réussi sur une vraie tablette Android {#android-tablet-323}

Vérifié le **21 décembre 2026**, Studio **0.1.323**, HA **2026.12.3**, Pi .179, après sauvegarde HA complète récente de 233,96 Mo. L’utilisateur a manipulé une vraie tablette Android dans un navigateur. Dix widgets propres en lecture seule sur deux pages : état/élévation/azimut solaires, sauvegarde et horloge. Les résultats suivants viennent de la tablette selon l’utilisateur ; les contrôles du serveur sont des preuves distinctes.

| Phase physique | Résultat confirmé par l’utilisateur |
| --- | --- |
| Écran éteint puis réveil | « Tablet Details » conservée, horloge actuelle, valeurs solaires visibles |
| Wi-Fi de la tablette désactivé/réactivé | Page conservée, valeurs réapparues automatiquement |
| Économie d’énergie avec écran éteint | Page conservée, heure/valeurs actuelles ; réglage d’énergie précédent rétabli |

Pour **les trois phases**, l’utilisateur a signalé **aucune erreur ni nécessité de rechargement manuel**. Aucun accès direct au DOM/à la console de la tablette ; modèle, version Android, navigateur exact et exceptions de batterie non documentés. Intervalles demandés : 5 minutes, 30 secondes et 10 minutes, sans chronométrage indépendant. Environ huit minutes entre le relevé initial d’économie d’énergie et le retour : un test d’exactement dix minutes n’est pas établi. Durées précises de reconnexion et valeurs numériques de la tablette absentes. Résultat limité à un appareil Android avec navigateur ; iPadOS, autres appareils, Doze prolongé, itinérance Wi-Fi et connexions expirées non vérifiés.

**Serveur vérifié séparément :** HA prêt, valeurs actuelles, échantillons de l’application **CPU 0–0,2 % / RAM 29,07–29,34 Mo**, fin **0 % / 29,19 Mo**. Ce ne sont pas des mesures de RAM de la tablette ou du Pi entier. Diagnostic de l’éditeur PC sans erreur isolée. Test supprimé de façon récupérable ; projet initial/paramètres conservés. Aucune commande d’appareil, écriture d’état/statistique HA ni redémarrage. Aucun défaut reproductible ni nouvelle mise à jour applicative nécessaire. [Rapport public DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/android-tablet-pi179-20261221.md).

## Vérification actuelle du retour – 0.1.323 {#tablet-return-323}

Vérifié sur Pi .179 / HA 2026.12.3 après sauvegarde complète, avec dix widgets propres en lecture seule sur deux pages : **1280 × 800, 800 × 1280, 1024 × 768 et 768 × 1024**, navigation et actualisation automatique de l’horloge/attributs solaires au retour. Arrêter temporairement Studio rend les valeurs HA inconnues ; le redémarrer les rétablit sur la même page de détails sans rechargement manuel de la runtime. Projets, paramètres et paquets conservés, test supprimé de façon récupérable, aucun appareil commandé.

Les tests distincts de **deux heures et d’une heure** réalisés ensuite confirment les valeurs automatiques et l’absence de croissance durable de mémoire dans ce périmètre. Ces vérifications antérieures du navigateur/serveur n’incluaient pas de tablette physique ; le [test Android ultérieur](#android-tablet-323) et ses limites sont documentés plus haut. [Test du navigateur](./editor#tablet-return-323) · [Mesures des deux tests de stabilité](./editor#stability-pi179-323).

## Interface française et libellés historiques clarifiés {#french-ui-321}

Nouveau dans **0.1.321** : l’interface propre au Studio prend entièrement en charge **Deutsch, English et Français** : menus, dialogues, barres d’outils, palette, propriétés et aides. Choisir **Paramètres → Langue → Langue de l’application**. **Automatique (Home Assistant)** reconnaît aussi les variantes `fr-FR`, `fr-CH` et `de-DE` ; les autres langues utilisent l’anglais. Ce choix ne concerne que ce navigateur et reste mémorisé après rechargement.

**Langue des widgets** est un réglage distinct du projet. **Automatique (langue de l’application)** suit la langue choisie ; une langue explicitement définie reste conservée. Les options de langue existantes des widgets ou dialogues restent applicables. Les dates suivent la langue résolue des widgets. Le changement de langue traduit l’interface sans migration des projets ni connexion HA supplémentaire.

**Les contenus personnels restent littéraux :** noms des projets, pages et widgets, valeurs saisies, en-têtes/données de tableau, ID d’entité, chemins et valeurs enregistrées des sélections. Même les noms « Speichern » ou « Einstellungen » ne sont pas traduits. Identifiants techniques, valeurs CSS, marques et diagnostics des fournisseurs externes restent d’origine. Les paquets de widgets tiers nécessitent leurs propres traductions ; aucun contenu externe n’est traduit automatiquement.

Les anciens libellés sont clarifiés : **Éditeur prêt** remplace le message de structure initiale, **Entité Home Assistant** remplace l’ancien Object ID et **Débordement de page** désigne l’ancien sélecteur Body overflow. Clés enregistrées et comportement compatibles. Les barres d’outils affichent **Modifier** et **Aligner**. Les valeurs implicites des options HTML sont fixées avant traduction afin de préserver les valeurs enregistrées.

**Vérification :** 551 tests Node/225 Python réussis (57/1 ignorés). Test Chrome séparé : français automatique, changement DE/EN/FR, enregistrement/rechargement, propriétés/palette traduites, contenus personnels littéraux et 390 × 844. Test natif .193 / HA **2026.12.2** avec quatre widgets propres, dialogues éditeur/entités/fichiers/projets, date et runtime ; préférence automatique initiale du navigateur restaurée. Sauvegarde complète récente **734,66 Mo** plus application/projets. Projets initiaux identiques, options, paquets et Core conservés ; essais exportés et nettoyés. Aucun appareil commandé ni droit d’écriture/télécommande élargi ; .197 inchangé.


## Conditions des cellules de tableau {#table-cells-320}

Nouveau dans **0.1.320** : activer **Conditions des cellules** dans le **Tableau** interactif, puis définir **Nombre de conditions de cellule** (0–20). Tableaux nouveaux et existants sans conditions par défaut. Chaque règle définit colonne vérifiée, opérateur/valeur de comparaison, colonne cible facultative, couleur du texte et fond/dégradé. Cible vide : colonne vérifiée. Une couleur vide ne remplace rien. Tableau de base existant inchangé.

Colonnes par clé ou indice à partir de 0. Indices selon l’ordre configuré, colonnes masquées comprises, ou ordre détecté en mode automatique. Une clé existante prime sur un indice identique. Colonnes masquées et champs JSON non affichés peuvent fournir la valeur vérifiée ; une cible explicite doit correspondre à une colonne configurée. Formules évaluées avant formatage. Colonnes vérifiées/cibles absentes ignorées.

**Égal/Différent** comparent les nombres numériquement, sinon le texte scalaire ou booléen comme texte (`true`/`false`). **Supérieur/Inférieur/Supérieur ou égal/Inférieur ou égal** exigent des nombres finis des deux côtés ; valeurs vides, absentes et `unknown`/`unavailable` ne satisfont aucun seuil numérique. Ces textes peuvent être vérifiés explicitement par égalité. Aucun script exécuté ni HTML provenant des valeurs. Les couleurs ne chargent aucune ressource externe.

**Toutes les règles de cellule correspondantes s’appliquent.** Une règle ultérieure remplace seulement sa propriété de couleur non vide. Texte/fond de cellule prioritaires sur couleurs de ligne ; première règle de ligne correspondante inchangée. Couleurs liées aux données après tri, filtrage et pagination. Exemple : `power >= 80` colore la cellule de puissance ; `status = error` peut ajouter son fond. Nouvelles données d’attribut HA : réévaluation automatique via la connexion HA partagée existante.

**Comparaison originale :** [Inventwo v3.4.2 / source 7b3ae20f](https://github.com/inventwo/ioBroker.vis-2-widgets-inventwo/tree/7b3ae20f9deb210c69d15854d3d4a57ceb5b42da), `docs/en/widgets/table-widget.md` et `src-widgets/src/InventwoWidgetTable.tsx`. Source de développement actuelle, adaptation HA indépendante ; migration vis-1 complète non promise. Règle HA supplémentaire : états indisponibles exclus des seuils numériques. Aucun nouveau minuteur, droit d’écriture ou commande d’appareil. Groupes CSS, styles, Industrial et projets conservés.

**Vérification :** 546 tests Node/225 Python réussis (56/1 ignorés). Test Chrome DE/EN/FR : éditeur, activation/désactivation, enregistrement/rechargement, colonne masquée, priorité, actualisation automatique d’attribut HA, tri, filtres, pagination et 390 × 844. Test natif .193 / HA 2026.12.2 avec cinq tableaux propres : attribut HA 150 → 20 actualisé automatiquement, couleur de seuil retirée et fond de statut conservé ; formules, colonnes automatiques, règles désactivées et JSON invalide vérifiés. Sauvegarde complète 734,50 Mo plus application/projets. Projet initial identique, options, paquets et Core conservés ; essais exportés/nettoyés, état HA temporaire supprimé avec 404 confirmé. Aucun appareil commandé ; .197 inchangé.


## HA Input et horloge à segments {#input-segment-319}

Nouveau dans **0.1.319**, ensemble **Interactif** : **HA Input** accepte texte, nombre, heure, date et date/heure. Choisir une entité puis désactiver volontairement la lecture seule : `input_text` pour le texte, `input_number` pour les nombres et `input_datetime` avec capacités `has_date`/`has_time` adaptées. Les nouveaux widgets sont en lecture seule par défaut. Sans entité, les valeurs restent des essais locaux du runtime.

**Appliquer** ou Entrée envoie une fois ; Échap/**Abandonner** restaure la dernière valeur. La validation à la perte de focus est désactivée par défaut. Le rafraîchissement préserve les brouillons ; un envoi en cours bloque les doublons. Une erreur conserve le brouillon pour un nouvel essai explicite. Nombres avec virgule ou point, limites et pas de l’assistant ; boutons plus/moins séparés, à gauche ou à droite. Libellé, espace réservé, préfixe/suffixe et longueur maximale sont configurables. Texte affiché littéralement. Assistants absents ou indisponibles bloqués. Le serveur vérifie de nouveau domaine, capacités, valeurs, limites et pas ; droits projet/page/action existants applicables. Dates/heures ISO locales, sans horodatage Unix ni conversion UTC automatique.

**Segment Clock** ajoute une horloge 12/24 heures, fuseau, zéro initial, petites secondes optionnelles, deux-points clignotants, date et segments pointus/rectangulaires. Épaisseur, espacement, arrondi, inclinaison, taille et couleurs active/inactive réglables. Fuseau invalide : tirets. Utilise le rythme partagé existant ; horloges numériques/Flip et boîtiers Industrial conservés. Cinq groupes CSS disponibles ; effets supplémentaires désactivés au départ.

**Comparaison originale :** Inventwo v3.4.2, source `7b3ae20f9deb210c69d15854d3d4a57ceb5b42da` ; Input et affichage à segments sont en WORK IN PROGRESS upstream. Adaptation HA indépendante sans prétendre à une équivalence complète : assistants natifs et calendriers du navigateur, sans formats d’horodatage ioBroker arbitraires ni cadrans personnalisés.

**Vérifié :** 540 tests Node et 225 Python réussis (55/1 ignorés). Test Chrome séparé DE/EN/FR : erreur/nouvel essai, virgule, pas, Échap, dates/heures, lecture seule, affichage des horloges, thèmes clair/sombre et 390 × 844. Test natif .193 / HA 2026.12.2 avec douze widgets propres : saisies locales sans entité, assistant existant en lecture seule et trois requêtes API invalides rejetées. Écritures HA réussies testées localement avec des mocks, sans appareils réels. Sauvegarde complète 734,36 Mo plus application/projets ; projet initial, options et valeur de l’assistant conservés. Essais exportés/nettoyés ; aucun appareil commandé. .197 inchangé.


## Choisir météo et chauffage par zone HA {#ha-areas-318}

Nouveau dans **0.1.318** : les champs d’entité des graphiques météo, aperçu des pièces chauffées, paramètres de chauffage, température Technic, météo/chauffage Industrial et thermostats proposent **Choisir la zone HA** (symbole maison). Sélecteur habituel et saisie directe restent disponibles. Les champs de visibilité et d’en-tête gardent leur sélection habituelle.

Choisir une zone, rechercher les entités, sélectionner un résultat puis **Appliquer**. **Toutes les zones** et **Sans zone** sont des choix explicites, par exemple pour une entité météo sans pièce. La zone de l’entité prime sur celle de l’appareil. Appareils/entités désactivés, entités masquées, entrées de diagnostic/configuration et états absents sont exclus. `unknown`/`unavailable` restent visibles ; préparer une association ne commande aucun appareil. Les thermostats affichent uniquement `climate` ; la consigne Technic accepte aussi `input_number`. Les autres champs conservent leur sélection multidomaine ; capacités HA toujours vérifiées lors des commandes.

Seul le champ choisi change après Appliquer. `haAreaId` mémorise le filtre du prochain dialogue. **Aucun changement automatique de pièce dans le runtime :** l’identifiant d’entité reste associé même si les zones HA sont renommées ou réaffectées. Une zone disparue ne sélectionne aucun remplacement. Annuler/Échap et erreur de lecture préservent les associations ; **Relire** abandonne les résultats périmés. 200 résultats au maximum ; préciser la recherche.

Utilise l’API de catalogue existante en lecture seule. Aucune nouvelle connexion HA, minuterie ou modification des zones, assistants, identifiants et statistiques. Droits existants conservés. Widgets, groupes CSS, styles et boîtiers Industrial inchangés. Aucune migration ni nouveau paquet obligatoire.

**Vérification :** 535 tests Node/220 Python réussis (54/1 ignorés dans les suites générales). Test Chrome séparé DE/EN/FR : priorité de zone, domaines, recherche, annulation, enregistrement/rechargement, zone disparue, erreur/relecture, texte littéral et 390 × 844. Test .193 / HA 2026.12.2 avec quatre widgets propres et zones HA existantes en lecture seule ; aucun appareil commandé. Sauvegarde complète de 734,11 Mo plus copie application/projets. Projet initial et options conservés ; tests exportés/nettoyés. .197 inchangé.


**Studio 0.1.297** ajoute le groupe intégré **Appareils** dans la palette. Aucune installation de paquet supplémentaire nécessaire. [Mise à jour GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.297).

## Lecteur multimédia : lecture aléatoire, répétition et album {#media-player-317}

Nouveau dans **0.1.317**, pour les types intégrés `device-media-tile` et `device-media-floorplan`. Les widgets existants conservent leur présentation ; aucune migration automatique de projet ni paquet supplémentaire. Les boîtiers Industrial restent inchangés.

Deux groupes supplémentaires de l’onglet WIDGET sont initialement désactivés :

- **Extensions du lecteur multimédia** (`mediaExtrasEnabled`) : masquer Arrêter si nécessaire, ajouter Lecture aléatoire et Répétition, afficher séparément titre du média, interprète et album. Sans ce groupe, Arrêter reste visible comme auparavant si l’appareil le permet.
- **Tailles du lecteur multimédia** (`mediaSizesEnabled`) : polices titre/interprète/album de 8 à 64 px, hauteur des commandes de 24 à 80 px et texte des commandes de 10 à 32 px. Les valeurs vides héritent du style précédent. Les valeurs importées sont bornées pour l’affichage ; positions et dimensions des widgets restent inchangées.

**Commandes HA :** Lecture aléatoire utilise `media_player.shuffle_set` avec un vrai booléen ; Répétition utilise `media_player.repeat_set` avec `off`, `one` ou `all`. Les libellés sont traduits, les valeurs techniques restent stables. Interface et serveur revérifient domaine de l’entité, disponibilité et capacités HA (`SHUFFLE_SET` 32768, `REPEAT_SET` 262144). Les commandes non prises en charge sont masquées. Un état aléatoire inconnu désactive le basculement ; Répétition indique d’abord un état inconnu et n’envoie qu’après un choix valide explicite.

L’éditeur et Lecture seule n’envoient aucune commande. Les entrées restent désactivées pendant une requête ; aucune relance automatique ni modification optimiste de l’état HA. Une erreur est signalée ; un nouvel essai volontaire reste possible. Les droits existants côté serveur restent effectifs.

**Informations :** `media_title`, `media_artist` avec repli sur `media_album_artist`, et `media_album_name` sont affichés comme texte. Les seuls changements d’attributs actualisent l’affichage même si l’état de lecture reste identique. Les informations vides ou indisponibles sont masquées. Les marqueurs du plan présentent ces informations dans la fenêtre. Les textes longs reviennent à la ligne et les petites tuiles peuvent défiler verticalement. Les nouvelles commandes suivent le thème de l’application ; entités, couleurs, actions et tailles enregistrées sont conservées.

**Comparaison originale :** [VIS-2 README](https://github.com/ioBroker/ioBroker.vis-2/blob/06b5e8d1e83aa182386fe8eae8011b7a1efe90c0/README.md#L438) et `packages/iobroker.vis-2/src-vis/src/Vis/Widgets/Standard/devices/mediaDevice.tsx`, vérifiés le 20 décembre 2026. Master actuel 06b5e8d1e83aa182386fe8eae8011b7a1efe90c0, dernière version v2.20.19. Les changements du lecteur issus de #757 restent WORK IN PROGRESS. Réalisation HA originale sans code VIS-2 copié ; aucune équivalence complète ou pixel par pixel annoncée.

**Vérification :** 531 tests Node/220 Python réussis, 53/1 ignorés dans les suites générales ; test Chrome séparé DE/EN/FR : éditeur/runtime, anciens widgets, changements d’attributs, commandes typées avec réponses locales de test, perte de capacités, valeurs inconnues, erreur/nouvel essai, fenêtre du plan, 96 × 72 et 390 × 844, thèmes clair/sombre. Aucun appareil commandé. Sauvegarde complète récente sur .193 : 733,96 Mo et copie séparée projets/options. Testé sur .193 / HA 2026.12.2 avec dix widgets propres et quatre états multimédias temporaires : enregistrement/rechargement, tailles facultatives, ancienne présentation inchangée, fenêtre du plan, actualisation automatique des attributs et perte/reprise réussis. Widgets de test en lecture seule ; commandes invalides refusées par le serveur. Projet initial conservé octet par octet, options et paquets inchangés ; projet/historique exportés et tests nettoyés. Aucun appareil commandé ni redémarrage de Core ; .197 inchangé.


## Ajouter des appareils

Développer le groupe, glisser un widget sur la surface puis choisir son entité HA dans les propriétés. **Interrupteur, variateur, lumière colorée, thermostat et mesure** existent en **tuile** et en **marqueur sur plan avec fenêtre contextuelle** : dix entrées. Position et dimensions restent libres ; il ne s’agit pas d’une grille adaptative automatique. Les cinq groupes CSS standard sont disponibles ; les nouveaux groupes optionnels restent désactivés. Langues des widgets : DE/EN/FR ; interface générale de Studio : DE/EN.

![Tuiles et marqueurs sur plan, démonstration locale](/images/grafik-visual-studio/devices-desktop-297.jpg)

| Widget | Source et commandes |
| --- | --- |
| Interrupteur | `switch`, `light` ou `input_boolean` ; marche/arrêt |
| Variateur | `light` ; luminosité selon les capacités HA |
| Lumière colorée | `light` ; marche/arrêt, luminosité et RGB selon les modes pris en charge |
| Thermostat | `climate` ; consigne unique respectant limites et pas natifs |
| Mesure | État et unité ; lecture seule |

Le mode d’exécution propose uniquement les commandes prises en charge par l’entité. **Lecture seule** interdit l’écriture. L’éditeur ne commande aucun appareil ; les entités indisponibles sont désactivées. La validation serveur reste active. Une requête acceptée ne confirme pas le retour physique de l’appareil. Pour les fonctions avancées comme les plages de température, utiliser [Technic/Climate](./ha-quellen-climate).

## Retour de tablette et page d’accueil

Dans **Paramètres → Général**, l’option d’actualisation au retour de la tablette recharge les valeurs HA lorsque la page redevient visible, est restaurée ou retrouve le réseau. La page entière n’est pas rechargée. Les temporisateurs suspendus par le navigateur ou la tablette sont pris en compte au retour.

Le délai et la page d’accueil après inactivité désignent une page visible du projet courant. **0 seconde = désactivé**, valeur par défaut. Les dialogues ouverts, écritures en cours et modifications actives reportent la navigation. Aucun réglage kiosque ni droit d’accès n’est modifié.

![Vue à 1280 × 800, démonstration locale](/images/grafik-visual-studio/devices-tablet-297.jpg)

![Fenêtre de lumière sur tablette, démonstration locale](/images/grafik-visual-studio/devices-tablet-popup-297.jpg)

## Valeurs dans les titres

Les titres des cadres et appareils peuvent afficher un état HA ou un attribut, avec décimales et unité. Sélectionner l’entité et l’attribut éventuel dans le groupe de propriétés correspondant. Les titres existants sont conservés ; les valeurs HA sont insérées comme texte.

## Rendu et capacités des paquets

Appareils, météo, pièces chauffées, vue des fenêtres, notification au propriétaire, listes d’états Technic et palettes Material chargent leurs modules de rendu à la demande. Les modules communs de l’éditeur restent chargés normalement. Les demandes simultanées partagent un chargement.

Les manifestes installés sont vérifiés toutes les **30 secondes** et au retour. Les modifications actualisent la palette sans redémarrage. Cela n’installe pas automatiquement les mises à jour proposées dans le catalogue. Un remplacement invalide conserve le catalogue précédent ; les définitions retirées restent en mémoire pour les projets ouverts mais disparaissent de la palette des nouveaux widgets. Les projets ne sont pas migrés automatiquement. Voir [l’installation des paquets](./widget-packages).

`optionalCapabilities` est une déclaration optionnelle du manifeste : `entity-state`, `history`, `light-color`, `climate`. La liste indique leur prise en charge. Une capacité inconnue ne donne aucun droit. Les anciens manifestes restent valides ; les commandes dépendent toujours de HA et des capacités de l’entité.

![Import avec deux widgets et affichage des capacités sur le système de test ARM (Pi 5)](/images/grafik-visual-studio/package-import-297.jpg)

## Vérification et limites

Le **8 novembre 2026**, tests sur **[système de test ARM (Pi 5)](/fr/collection/test-systems#testsystem-arm) / HA 2026.11.0 / Raspberry Pi 5 ARM64** et **[système de test PC (64)](/fr/collection/test-systems#testsystem-pc) / HA 2026.10.4 / Proxmox amd64** : sauvegarde/rechargement du projet, commande réelle d’un assistant HA temporaire avec retour d’état et retour après inactivité. Sur le système de test ARM (Pi 5), dialogue du marqueur et import local manuel du paquet 1.1.0 avec deux widgets et affichage des capacités également vérifiés. Paquet et assistants de test ensuite supprimés ; délai remis à 0 seconde. Studio reste installé sur les deux systèmes, projets et réglages existants conservés.

Luminosité, RGB et thermostat testés avec des entités locales simulées. Vues contrôlées dans un navigateur de bureau à 1440 × 1000 et dans une vue tablette à 1280 × 800. Cela ne confirme ni une tablette physique ni tous les types de lampes/chauffages. 394 vérifications JavaScript et 109 Python réussies, plus 7 vérifications JavaScript ciblées et 17 Python pour les paquets. [Rapport technique](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/devices-tablet-0.1.297.md).

Implémentation HA indépendante sans code ni illustrations VIS-2 copiés. Web Components et conteneur de grille adaptative restent des projets ultérieurs distincts.
