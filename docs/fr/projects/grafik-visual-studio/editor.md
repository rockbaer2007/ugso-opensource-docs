---
title: Éditeur et raccourcis clavier
---

# Éditeur et raccourcis clavier {#editor-und-tastenkombinationen}

**Nouveau contrôle des coûts journaliers :** [coûts distincts confirmés après une coupure pour la journée en cours jusqu’à 17 h](./energy#daily-cost-outage-323). Aucune disponibilité Recorder ininterrompue ni journée complète de 24 heures affirmée ; mesures privées conservées localement.

**Rapport énergétique complémentaire :** [deux heures avec des compteurs réels et deux changements d'heure automatiques](./energy#multi-hour-check-323). Enregistrement et rechargement vérifiés ; coûts journaliers inconnus si la couverture est incomplète. Les mesures privées restent locales.

## Affichage correct des attributs Material – 0.1.323 {#material-attributes-323}

**0.1.323** corrige la requête partagée pour les affichages Material avec un attribut HA explicitement sélectionné. Auparavant, seul l’état était reçu ; un attribut existant pouvait apparaître comme « — ». Sélectionner l’entité HA et saisir, par exemple, `elevation` ou `azimuth` pour `sun.sun` dans le champ d’attribut. Un champ vide lit toujours l’état. Le changement d’attribut actualise immédiatement l’aperçu. Les valeurs réellement inconnues ou absentes restent inconnues, sans devenir zéro.

Seul l’attribut choisi est demandé, sans transfert global des attributs. La mise à jour de Studio suffit ; paquet Material 1.1.0, projets, identifiants, paramètres et boîtiers Industrial conservés. [Version et ZIP 0.1.323](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.323).

**Vérification :** 555 tests Node et 226 tests Python réussis, avec 58/1 tests ignorés selon l’environnement. Sur Pi .179 / HA 2026.12.3 après sauvegarde complète, sept widgets propres sur deux pages : états, attributs, valeur inconnue, horodatage et graphique Recorder vide. Élévation solaire −40,75° et azimut 282,37° identiques à une requête HA indépendante dans l’éditeur/runtime. Changement `elevation` → `azimuth` → `elevation` et enregistrement/rechargement réussis. Le graphique vide indiquait correctement l’absence de données. Aucun appareil commandé ; projet initial, paramètres et huit versions de paquets conservés ; test supprimé de façon récupérable. Les changements naturels des valeurs ont ensuite été confirmés par les tests de durée ci-dessous.

## Retour de tablette et reconnexion vérifiés {#tablet-return-323}

**Complément du 21 décembre 2026 :** l’utilisateur confirme aussi écran éteint/rallumé, retour du Wi-Fi et économie d’énergie sur une vraie tablette Android : page/valeurs actuelles conservées, aucune erreur ni recharge manuelle. [Rapport complet et limites des mesures](./devices-tablet#android-tablet-323). La section suivante décrit les vérifications antérieures navigateur/serveur du 20 décembre 2026.

Test le **20 décembre 2026**, Pi .179 / HA 2026.12.3 / Studio 0.1.323, après sauvegarde complète, avec dix widgets propres en lecture seule sur deux pages. À **1280 × 800, 800 × 1280, 1024 × 768 et 768 × 1024**, les cinq widgets visibles tenaient dans la fenêtre après stabilisation ; navigation fonctionnelle.

Au retour dans la runtime ouverte, horloge et attributs solaires actualisés, page de détails conservée. Arrêter temporairement Studio rendait les valeurs HA inconnues ; redémarrer l’application les rétablissait dans la même runtime sans rechargement manuel. Les cinq services du projet étaient actifs, sans erreur de widget isolée. 34 tests locaux ciblés couvrent notamment les événements de retour simultanés, la reprise après erreur et une pause simulée des minuteries.

Projet initial, paramètres et versions de paquets conservés ; test et dimensions temporaires nettoyés. Aucune commande d’appareil, écriture d’état/statistique HA, ni redémarrage de Core ou du réseau. **Limite :** tailles de navigateur et retour simulé ne prouvent pas la veille physique Android/iPadOS, l’itinérance Wi-Fi, l’économie d’énergie ou la gestion d’une connexion expirée. L’arrêt de l’application vérifie une indisponibilité du serveur, pas une panne Wi-Fi. [Utilisation sur tablette](./devices-tablet#tablet-return-323).

## Rapports de stabilité sur Pi .179 {#stability-pi179-323}

Deux tests de durée distincts le **21 décembre 2026**, chacun après sauvegarde complète récente, avec HA 2026.12.3 et Studio 0.1.323. Dix widgets propres en lecture seule sur deux pages : état/attributs solaires, sauvegarde et horloge. Runtime maintenue ouverte sans rechargement manuel pendant chaque test.

| Vérification | Test de deux heures | Test complémentaire |
| --- | --- | --- |
| Période, Europe/Berlin | 12:18:41–14:18:51 | 15:29:19–16:29:59 |
| Durée | 2 heures 9 secondes | 1 heure 39 secondes |
| Échantillons complets des ressources de l’application | 128 | 111 |
| Changements de page confirmés par les ID des widgets | au moins 122 | 112 |
| CPU de Studio | 0–1,9 % | 0–1,9 % |
| RAM de Studio | 28,41–29,62 Mo | 28,62–29,39 Mo |
| Premier/dernier échantillon RAM complet | 29,61 / 28,89 Mo | 29,06 / 28,99 Mo |

Actualisation automatique : élévation solaire 16,38° → 12,66° et azimut 177,53° → 205,20° au premier test ; 6,40° → −0,37° et 220,80° → 232,77° au second. Les deux horloges ont avancé. Les cinq services étaient actifs aux contrôles respectifs ; aucune erreur de widget isolée, erreur ou alerte Studio observée dans la console. Aucune croissance durable de mémoire ni défaut reproductible dans ce périmètre. Erreurs d’extension du navigateur et une commande du navigateur répétée avec succès examinées séparément.

Le second test comprend aussi **40 échantillons du Pi à partir de la minute 41,46** : CPU **0–2 %**, RAM affichée **1,7 Go / 8 Go**. Ces valeurs concernent le Pi ; le tableau décrit uniquement Studio. Ce sont des **échantillons**, pas des mesures continues des pointes ; intervalle maximal sans échantillon du second test : 377,749 secondes. Son premier relevé RAM encore vide est exclu des 111 paires complètes.

Les deux pages enregistrées et leurs liaisons sont restées présentes après rechargement de l’éditeur. Projet initial/paramètres conservés, tests supprimés de façon récupérable. Aucune commande d’appareil, écriture d’état/statistique HA ni redémarrage application/Core/réseau pendant les tests de durée. Aucun correctif applicatif ou nouveau ZIP nécessaire pour ces rapports.

**Encore à vérifier :** autres tablettes/navigateurs, iPadOS, veille/itinérance prolongées, comparaison d’une journée de facturation entièrement terminée. Courbes Recorder MQTT réelles, première statistique native et affectations tarifaires séparées sont désormais [vérifiées séparément](./energy#real-meter-check-323). Le [test Android sur un appareil](./devices-tablet#android-tablet-323) est documenté séparément. Dix widgets ne couvrent pas toutes les options ou de nombreux clients simultanés. [Rapport source de deux heures](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/stability-pi179-20261221.md) · [Rapport antérieur du navigateur](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/tablet-return-pi179.md).

## Sept mises à jour de paquets testées sur le Pi {#package-catalog-sync}

Le [catalogue de widgets](https://visualstudio.ugso-software.de/?kind=widget&lang=fr) a été comparé aux paquets originaux plus récents déjà disponibles :

| Paquet | Version précédente | Version testée |
| --- | --- | --- |
| Calendar + | 0.1.1 | 0.1.2 |
| Printer | 0.1.1 | 0.1.2 |
| Energy | 0.1.0 | 0.1.1 |
| Solar | 0.1.3 | 0.1.4 |
| Industrie | 0.11.6 | 0.11.7 |
| Technic | 1.6.0 | 1.6.2 |
| Material Design | 1.0.1 | 1.1.0 |

Les cinq premiers paquets adoptent les noms sans préfixe UGSo. Technic ajoute des préfixes et suffixes aux lignes de texte ; Material Design ajoute notamment des options de saisie, de navigation et de langue. Les types, moteurs de rendu, valeurs par défaut et champs existants restent compatibles. Météo et chauffage reste en 1.7.1. Par prudence, les entrées du catalogue nécessitent Studio 0.1.322 ; l’application reste inchangée.

**Test pratique :** Les sept mises à jour ont été installées sur Pi .179 / HA 2026.12.3 après une sauvegarde complète récente (233,69 Mo). Un ancien projet de test dédié comprenant 94 widgets de huit paquets et 15 pages a été ouvert, contrôlé dans chaque panneau de propriétés, enregistré, rechargé et affiché en runtime. Aucune erreur de widget isolée ni valeur SVG invalide ; services HA actifs. Les affichages sans entité associée ne présentent volontairement aucune mesure réelle. Aucun appareil commandé ; ce test ne couvre pas toutes les options ni toutes les associations réelles. Le projet de test a été supprimé de façon récupérable ; projet original et paramètres conservés.

## Version réelle dans le catalogue de paquets {#package-version-322}

Depuis **0.1.322**, les catalogues de widgets et d’outils comparent la version minimale requise avec celle de l’application en cours. L’ancienne valeur fixe 0.1.260 est supprimée. Calendrier, Imprimante et Solar sont traités correctement lorsque Studio est assez récent ; les paquets installés conservent leur état. Ceux nécessitant une version plus récente restent désactivés.

La version est relue depuis le point d’accès `health` existant à chaque ouverture et avec **Actualiser le catalogue**. Une réponse absente, invalide ou indisponible affiche une erreur en DE/EN/FR sans proposer d’installation non vérifiée. Actualiser après résolution du problème de connexion. Aucune nouvelle connexion HA, installation automatique ou migration de projet. Projets, réglages, définitions de paquets et boîtiers Industrial sont conservés.

[Mise à jour et ZIP 0.1.322](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.322).

**Vérifié :** 551 tests Node/226 Python et un test Chrome séparé en DE/EN/FR pour les deux catalogues, les versions futures, les erreurs et la relance. Mise à jour sur Pi .179 / HA 2026.12.3 après sauvegarde complète (233,69 Mo) ; catalogues et actualisation réussis, projet initial, réglages et huit paquets installés conservés. Aucun appareil commandé.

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


## Préréglages de présentation Material {#material-presets-316}

Nouveau dans **0.1.316** : dans l’onglet WIDGET d’un widget Material compatible, **Préréglages de présentation Material** ouvre trois préréglages UGSo originaux : Compact, Équilibré et Grand. Le paquet Material 1.1.0 existant reste inchangé. Aucune migration automatique du projet.

1. Sélectionner un ou plusieurs widgets de la page actuelle (Ctrl + Maj + clic pour la sélection multiple).
2. Choisir un préréglage. L’aperçu schématique montre le premier widget compatible avec des exemples locaux, ses couleurs Material/Classic et le thème de la page. Ce n’est pas une prévisualisation exacte de la runtime ; modèles de style, CSS et liaisons dynamiques peuvent modifier le résultat.
3. Le tableau indique chaque widget concerné, propriété, valeur précédente et valeur proposée. Seules les options numériques existantes du paquet installé et les groupes de propriétés/CSS déjà actifs sont pris en compte. Par exemple, fontSize reste inchangé si le groupe CSS des polices est désactivé.
4. Confirmer explicitement le remplacement des valeurs de présentation existantes. Choisir un autre préréglage réinitialise cette confirmation. Appliquer reste désactivé sans la confirmation requise.
5. Appliquer modifie seulement le brouillon du projet ; enregistrer ensuite normalement. Un seul retour arrière annule toute l’opération. Annuler ou Échap ne modifie rien. Les changements simultanés du widget ou du schéma du paquet sont refusés.

**Conservés :** identifiants et attributs d’entités, actions, contenu, URL, couleurs, choix du design/thème, unités, plages de valeurs, positions, dimensions, affectations de style et groupes CSS. Selon la famille, seules tailles de police/icône, rayons des coins, hauteurs/espacements des lignes ou épaisseurs des traits sont proposés. Types non compatibles, dialogues, affichage de version, palettes et boîtiers Industrial restent inchangés. L’aperçu n’exécute aucune action, aucun chargement d’image/HTML/iframe, requête HA ou service en arrière-plan.

**Comparaison originale :** nouvelle vérification du commit typhosj/Scrounger b40dd70bc47b17c65d5bc3b9b4139e4513a01ec7. La section des préréglages reste WORK IN PROGRESS ; il s’agit d’une réalisation HA originale et limitée, pas d’une nouvelle version amont annoncée ni d’un portage complet.

**Vérification :** 523 tests Node/216 Python réussis, 52/1 ignorés dans les suites générales ; un test Chrome séparé couvre l’éditeur complet DE/EN/FR, largeur mobile, annulation, confirmation, retour arrière, enregistrement/rechargement et les 49 définitions du paquet avec trois préréglages. Aucun appareil commandé. Testé sur .193 / HA 2026.12.2 avec 58 widgets de test propres, dont les 49 types du paquet Material. Annulation, confirmation réinitialisée, modifications simples/multiples, un retour arrière exact, enregistrement/rechargement, idempotence, DE/EN/FR et groupe CSS des polices désactivé vérifiés. Sauvegarde complète de 733,52 Mo plus copie séparée application/projets. Projet initial conservé octet par octet, options et inventaire des paquets inchangés ; projet/paquet/historique de test exportés et objets de test nettoyés. Aucun appareil commandé, aucune modification des assistants/statistiques HA ni redémarrage de Core. .197 inchangé.


## Gauges et Energy : tailles, sources et injection {#gauge-energy-variants-315}

Nouveau en **0.1.315** : vérification ciblée des dix Gauges et huit types Energy en quatre tailles (96 × 72, 160 × 100, 240 × 240 et 480 × 320), soit 72 cas locaux dans le navigateur. Les tests de l’éditeur complet couvrent aussi attributs, conversion automatique et identifiants HA originaux de l’historique. Aucun appareil commandé.

**Injection :** sans source séparée, la valeur réseau reste signée : importation positive, injection négative. Avec une source d’injection positive séparée, seule la partie positive de l’importation réseau est utilisée et l’injection est soustraite une fois. Exemple : réseau −200 W et injection séparée 200 W donnent −200 W, pas −400 W. Une source d’injection sélectionnée mais inconnue laisse le bilan inconnu ; un vrai zéro reste zéro. Distribution et autonomie partagent le même calcul.

**Sources et unités :** Energy traite lui-même attributs et conversions. Affichage et requêtes Recorder conservent les identifiants originaux des entités, sans identifiants auxiliaires internes au navigateur. Avec conversion activée, 2000 W deviennent 2 kW une seule fois. Les valeurs secondaires des nœuds respectent aussi les options de source. Les unités incompatibles restent inconnues. Aucun renommage ni migration d’entités/statistiques ; paquet Energy existant compatible.

**Petites cartes :** les lignes Energy reviennent à la ligne dans la carte et les commandes restent limitées à sa largeur. Un défilement vertical peut être nécessaire. Les Gauges conservent proportions SVG, valeurs, libellés, couleurs et précision enregistrés. Une petite taille ne remplace pas une vue suffisamment grande et lisible. Boîtiers Industrial inchangés.

**Vérification :** 517 tests Node et 216 Python, plus deux tests Chrome supplémentaires réussis. 51/1 tests ignorés dans les suites générales ; nouveaux tests navigateur exécutés séparément. Sauvegarde complète .193 : 733,23 Mo, plus sauvegarde séparée application/projets. La vérification initiale en 0.1.314 utilisait 39 widgets propres pour reproduire les erreurs Energy et contrôler la géométrie de dix petites Gauges. Test final ci-dessous.


**Test réel .193 / HA 2026.12.2 :** 0.1.315 installé et démarré. Les 39 widgets propres de trois pages vérifiés : dix petites Gauges, dix normales et 19 variantes Energy. Injection séparée −200 W au lieu de −400 W, source absente sans faux zéro/parts et attribut 2000 W converti en 2 kW confirmés. Batterie : 60 %, 2 kW, 6 kWh, deux heures ; diagramme de 24 prix de test dont un négatif. Mise à jour automatique à 110 kWh donnant 33 au lieu de 30 EUR, sans actualisation manuelle. Gauges testées avec zéro, 500, inconnu puis 37,5 ; géométrie valide et aucune carte étroite ne déborde horizontalement. Requête Recorder d’attribut avec identifiant original vérifiée ; absence de référence historique laissée inconnue. Projets originaux conservés octet pour octet, options et paquets inchangés. Projet propre exporté avec paquet/historique puis supprimé de manière réversible ; paquet Energy de test et dix états artificiels retirés. Une connexion HA commune reste prête. Aucun appareil commandé, aucune migration de statistiques ni redémarrage Core.

## Interactif : effets, thèmes et horloges {#interactive-design-314}

Nouveau dans **0.1.314** : la palette Interactive comporte 14 widgets, dont **Effects**, **Digital Clock** et **Flip Clock**. Les horloges numérique et à volets sont également des contenus du Universal Element. Secondes, format 12 heures, fuseau horaire (vide : navigateur), couleurs du texte et du panneau sont réglables. Un fuseau invalide affiche un tiret. Les horloges utilisent le service commun d’une seconde, sans entité HA.

**Effets :** neige, pluie, confettis, bulles, étoiles, matrice, aurore et dégradé. Utiliser le widget dédié ou activer explicitement le groupe **Effets** d’un widget interactif. Nombre (48 maximum), couleur et durée sont bornés. Une entité facultative active l’affichage pour `on`, `true` ou `1` ; arrêt, inconnu et indisponible restent inactifs. L’entité est uniquement lue.

**Bordure animée :** ce groupe supplémentaire est désactivé au départ. Activer pulsation, cycle de couleurs ou tirets mobiles, puis régler couleur, largeur et durée. Effets et bordures n’interceptent aucun clic. Les animations sont suspendues dans l’éditeur et les onglets masqués et respectent la réduction des mouvements. L’horloge à volets anime seulement les chiffres modifiés.

**Thèmes :** dans les modèles de style du projet, choisir **Ajouter un thème** : Graphite, Clair, Océan, Forêt ou Contraste élevé. Chaque choix ajoute une copie indépendante et modifiable. Appliquer modifie le brouillon ; enregistrer ensuite et éventuellement affecter le défaut du projet. Exceptions locales, valeurs existantes et boîtiers Industrial conservés. Les paquets de projet et l’historique contiennent les modèles.

Il s’agit d’une adaptation HA originale avec huit effets CSS bornés et cinq styles, sans portage intégral de la gestion des effets/thèmes Inventwo ni import de ses points de données ioBroker. Inspiration : [Inventwo 3.4.2](https://github.com/inventwo/ioBroker.vis-2-widgets-inventwo/tree/7b3ae20f9deb210c69d15854d3d4a57ceb5b42da). Les nouveaux groupes facultatifs restent désactivés pour les widgets existants.

**Vérification :** 513 tests Node et 216 Python réussis, plus deux tests Chrome isolés : éditeur/runtime complet, mise à jour commune des horloges, limites des effets, minuit et brouillons des thèmes. 49/1 tests ignorés dans les suites générales ; les deux nouveaux tests navigateur exécutés séparément. Sauvegarde complète .193 : 733,11 Mo ; sauvegarde séparée application/projets effectuée. Test réel ci-dessous. Aucun appareil commandé.


**Test réel .193 / HA 2026.12.2 :** 0.1.314 installé et démarré. Seize widgets propres : huit effets, trois bordures, horloges numériques/à volets et contenu Universal. Cadence commune, fuseau invalide, activation automatique par une entité artificielle (marche → arrêt → marche), animations suspendues dans l’éditeur et bordures laissant passer les clics vérifiés. Deux copies Océan indépendantes enregistrées, affectées à tous les widgets propres et contrôlées après rechargement ; propriétés DE/EN/FR vérifiées et choix de langue des widgets corrigé. Projets originaux conservés octet pour octet, options et paquets inchangés. Projet de test exporté avec historique puis supprimé de manière réversible ; entité artificielle retirée. Une connexion HA commune reste prête. Aucun appareil commandé ni redémarrage Core. ZIP et documentation validés pour publication.

## Lignes Technic, saisie Material et détails des jauges {#widget-details-313}

Nouveau en **0.1.313** : Technic **1.6.2** ajoute les lignes `text` dans les pièces/listes, avec préfixe et suffixe littéraux. Zéros initiaux, espaces et accents sont conservés ; unknown/unavailable restent inconnus. Les booléens acceptent ON/OFF en majuscules. Valeurs par défaut, champs et ordre existants sont conservés ; les nouveaux champs sont ajoutés à la fin. Mettre à jour séparément un paquet Technic déjà installé si nécessaire.

Le domaine de l’entité cible détermine le type envoyé par Material. `input_text`/`text` gardent les chaînes même avec un clavier numérique : `00123` et `1e3` ne sont pas convertis. Les cibles numériques acceptent décimales/zéro ; une saisie vide ne devient pas zéro. Validation du navigateur, limites de longueur côté serveur, lecture seule et droits sont conservés. Le paquet Material externe ne nécessite pas de nouvelle version.

Le groupe facultatif **Détails des libellés** est désactivé par défaut. Il propose couleur/libellé multiligne, couleur de l’unité principale et décimales de l’échelle selon l’instrument. Les options sans effet sont masquées ; la précision de la valeur reste distincte. Les anneaux acceptent cinq lignes SVG. Présentation existante et boîtiers Industrial conservés.

**Vérification :** 508 tests Node et 216 Python réussis, plus un test isolé dans Chrome réel. 47/1 ignorés dans les suites générales ; nouveau test navigateur exécuté séparément. Test réel ci-dessous. Aucun appareil commandé localement.


Exemples : `unknown`, `unavailable`, `00123` reste du texte, sans conversion en `123` ; pas de conversion en `1000`.

**Test réel :** 0.1.313 mis à jour/démarré sur .193 / HA 2026.12.2 après sauvegarde complète (732,94 Mo). Projet de test : pièce/liste, saisie Material et deux jauges. Les valeurs 00123 et 1e3 sont écrites sans conversion via le service HA du champ texte puis actualisées automatiquement dans les deux affichages Technic. ON majuscule, couleur de l’unité, libellé multiligne, précision de l’échelle et groupe désactivé vérifiés. Options/enregistrement contrôlés sans erreur JS. Projet original identique octet par octet, options/démarrage conservés ; deux paquets retirés, projet exporté/supprimé de façon récupérable. Une connexion HA ; aucun appareil commandé ni Core redémarré. Nombres invalides/vides, longueurs et autres variantes testés localement ; pas de test exhaustif.

Exemples techniques littéraux : `00123`, `1e3`.


## Isolation des widgets et services du projet {#runtime-health}

### Isolation des erreurs des widgets

Les erreurs d’initialisation, de liaisons de présentation et de rendu sont isolées par widget. Une tuile compacte affiche son nom et **Réessayer** ; les autres widgets continuent. Les données enregistrées sont conservées. Un paquet absent ne bloque plus la sélection ni l’export du projet ; les champs inconnus sont préservés à l’enregistrement.

Une configuration inchangée reste isolée jusqu’à une nouvelle tentative manuelle ou une modification. La liste garde au plus 100 entrées en mémoire, sans messages bruts, traces d’exception ni valeurs HA. Les horloges gérées par l’hôte sont aussi protégées individuellement.

### Services du projet

**Diagnostic de la runtime** affiche les erreurs ainsi que le flux HA partagé, la surveillance de reprise, les horloges et le cycle de vie tablette. Le bouton se trouve en bas à gauche de la runtime et dans la ligne d’état de l’éditeur. Un service arrêté après une erreur peut être relancé séparément.

Les services de confiance démarrent une fois par projet et navigateur ouvert. Ils restent actifs lors des changements de page et des nouveaux rendus. Le changement de projet ou la fermeture libère requêtes, écouteurs et minuteries ; les erreurs asynchrones tardives n’affectent pas les nouvelles instances. Un service défaillant s’arrête sans interrompre les autres. La connexion HA partagée existante reste unique côté serveur.

Il s’agit de **services du navigateur**, pas d’automatisations serveur permanentes : ils ne fonctionnent pas après sa fermeture, et une tablette en veille peut suspendre réseau et minuteries. Les paquets restent déclaratifs, sans services exécutables. Aucune nouvelle action matérielle, autorisation d’écriture ou répétition automatique de commande n’est activée. Projets, réglages, identifiants, statistiques et boîtiers Industrial sont conservés. L’intégration HA facultative reste en 0.1.311, sans mise à jour nécessaire ici.

### Vérifications

**Vérification :** 500 tests Node et 216 Python réussis, avec 46/1 ignorés. Conteneur 0.1.312 mis à jour/démarré sur .193 / HA 2026.12.2 après sauvegarde de tous les contenus (729,22 Mo) et sauvegarde distincte app/options. Les 192 types de 14 ensembles ont été chargés avec des valeurs sûres, sans commande matérielle. Deux défauts volontaires restent isolés du texte sain et d’un capteur ; nouvelle tentative, changement de page, actualisation automatique 21,5 → 42,7, sélection/enregistrement et diagnostics DE/EN/FR vérifiés. Après correction du projet de test et rechargement, aucune erreur isolée, services actifs et aucune erreur JS. Une seule connexion HA partagée. Projet original identique octet par octet, options/démarrage et inventaire initial vide des paquets conservés. Projet exporté avec huit dépendances puis supprimé de manière récupérable ; historique vérifié, huit paquets temporaires et entité de test retirés. Droits/télécommande non activés, Core non redémarré, .197 intact. Erreurs asynchrones/relance/libération simulées localement ; pas de test physique de veille ni de vérification exhaustive des appareils/options ou d’équivalence visuelle.

### Comparaison actuelle des widgets

La [revue du 19 décembre 2026](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/vis2-widget-review-2026-12-19.md) fixe les sources VIS-2, Material Design (typhosj), Technic, Energy et météo/chauffage. Pistes : textes Technic, clavier/modèles Material, lecteur et sélection de pièce. Développement et versions publiées sont distingués. Les 192 types de 14 ensembles ont été chargés localement avec des valeurs sûres, sans commande matérielle. Ce n’est pas une équivalence intégrale ni un test exhaustif des options.

## Télécommande du runtime et des tablettes depuis HA {#runtime-remote}

Studio **0.1.311** ajoute quatre commandes HA pour les navigateurs runtime. L’autorisation dans l’app et le consentement local du navigateur sont désactivés par défaut. Projets, options, identifiants, statistiques et boîtiers Industrial sont conservés ; les commandes n’enregistrent aucun fichier de projet.

```yaml
actions:
  - action: ha_grafik_visual_studio.runtime_command
    data:
      studio_id: "STUDIO_ID_AUS_DIALOG"
      project_id: "main"
      browser_id: "BROWSER_ID_AUS_DIALOG"
      command: show_page
      page_id: "SEITEN_ID_AUS_DIALOG"
```

### Installation

1. Effectuer une sauvegarde HA complète comprenant Studio, puis mettre l’app à jour. Extraire `grafik-runtime-ha-integration-0.1.311.zip` dans `/config/custom_components/` pour obtenir `/config/custom_components/ha_grafik_visual_studio/`. Sauvegarder les anciens fichiers avant leur remplacement. Vérifier la configuration HA et redémarrer Core. Cette intégration facultative appartient à UGSo et non à HA Core.
2. Ajouter **HA Grafik Visual Studio Panels** dans **Paramètres → Appareils et services → Ajouter une intégration**. L’entrée YAML existante `ha_grafik_visual_studio:` reste prise en charge sans ajout. L’intégration fournit les panneaux administrateur précédents et l’action `ha_grafik_visual_studio.runtime_command`.
3. En tant qu’administrateur HA actif, via Ingress HA de confiance, ouvrir **Télécommande du runtime** dans l’éditeur et autoriser l’app. Le dialogue suit la langue DE/EN/FR des widgets. Cette autorisation est indépendante des droits de projet de 0.1.310 : une identité Ingress authentique reste obligatoire.
4. Ouvrir ou recharger le runtime autonome dans le navigateur cible. Son bouton en bas à droite permet de nommer le navigateur et d’enregistrer **Autoriser la télécommande de ce navigateur**. Consentement local, identifiant distinct par onglet. Éditeurs, runtimes intégrés et aperçus ne s’inscrivent jamais comme destinataires.
5. Copier l’action YAML proposée dans le dialogue ou la liste des navigateurs actifs, avec les identifiants exacts du studio, projet, navigateur et page. L’identifiant du studio est propre à l’installation et exclu des exports. `browser_id: all` cible tous les navigateurs actuellement autorisés du projet choisi. Remplacer les paramètres fictifs de l’exemple ci-dessus.

| `command` | Données supplémentaires | Effet |
| --- | --- | --- |
| `show_page` | `page_id` | Afficher une page enregistrée et visible du même projet, selon ses droits actuels |
| `refresh` | Aucune | Actualiser les valeurs HA par la connexion partagée |
| `reload` | Aucune | Accuser réception puis recharger le runtime en conservant la page courante, sans enregistrer le projet |
| `message` | `message`, facultatif `duration: 5` | Texte brut, 1–500 caractères, 3–30 secondes, sans HTML |

L’action HA native est réservée aux administrateurs et aux automatisations système. Elle émet un événement sur la connexion HA partagée existante. Sa réussite confirme **l’envoi, pas l’exécution sur la tablette**. Actualiser les résultats dans Studio : `applied` signifie exécuté ou accepté pour `reload` ; `busy`, `hidden`, `denied`, `expired` et `failed` indiquent un rejet/échec. Espacer les commandes et vérifier les résultats. Aucune commande en attente n’est remplacée ou répétée automatiquement.

### Limites et désactivation

Seuls les runtimes visibles, connectés et autorisés réagissent. Les événements expirent dix secondes après leur création. Aucune file persistante ni reprise après reconnexion, redémarrage du serveur ou retrait des droits. Dialogues ouverts, écritures et manipulations suivies bloquent l’exécution. Les droits sont revérifiés à la requête suivante. Maximum 32 navigateurs ; secrets de session uniquement en mémoire, absents des listes administrateur. L’historique des résultats ne contient pas les textes des messages.

Réveil d’écran, déverrouillage et luminosité ne sont pas fournis. Le réveil du navigateur dépend du système/Companion/kiosque, hors de cette version. Aucun nouvel accès autonome sans Ingress authentifié. Retirer le consentement du navigateur et désactiver l’app pour arrêter. Configuration distincte des imports de projets : `/data/runtime-control.json`, anciennes versions dans `/data/runtime-control-history/`.

**Vérification :** 490 tests Node et 216 Python réussis (46/1 ignorés). Version 0.1.311 installée/démarrée sur .193 / HA 2026.12.2 après sauvegarde complète de 728,26 Mo et sauvegarde distincte app/options. Intégration facultative configurée dans HA ; action HA native, changement de page, actualisation, rechargement sur la page courante et texte brut vérifiés avec quatre accusés `applied`. Un dialogue ouvert a renvoyé `busy` ; l’éditeur a conservé sa page. Autorisations app/navigateur ensuite désactivées, aucun navigateur actif ; DE/EN/FR vérifiés. Panneau éditeur HA natif vérifié après correction de la lecture des détails de l’app, versionnement du module/élément et protection contre la double inscription. Six requêtes directes/usurpées refusées par 403. Projet original identique octet par octet, options/démarrage et paquets conservés ; projet de test supprimé de manière récupérable, export/historique vérifiés et connexion HA prête après redémarrages de Core. Aucun appareil actionné ni statistique modifiée. Non-administrateurs, expiration, fonctionnement hors ligne et retrait des droits simulés localement ; aucune vérification physique de veille/réveil d’une tablette. Tests finaux runtime/panneau sans erreur JS. Conteneur construit sur .193 ; Docker Desktop local arrêté.

## Droits d’accès côté serveur {#access-rights}

**Studio 0.1.310** ajoute une gestion des droits initialement désactivée en DE/EN/FR. Projets, réglages et boîtiers Industrial sont conservés. Les droits résident dans le fichier de l’app `access-rights.json` sous `/data`, séparément des projets et imports ZIP. **Les accès existants restent inchangés avant activation explicite.**

### Configurer les droits

1. Ouvrez Studio via Home Assistant Ingress avec un administrateur HA actif. Choisissez **Droits d’accès** dans le menu supérieur. Le dialogue suit la **Langue des widgets** DE/EN/FR. Seuls les administrateurs HA peuvent consulter ou enregistrer les règles ; ils conservent toujours leur accès de récupération.
2. **Ajouter une règle** : sélectionnez le projet, **Toutes les pages / règle du projet**, un utilisateur ou groupe HA et une autorisation. Protection activée, l’absence de règle de projet correspondante interdit l’accès.
3. Sélectionnez éventuellement une page précise pour le même utilisateur ou groupe. Une règle de page peut seulement restreindre les droits du projet. Sans règle de page, les droits du projet sont hérités. Les surfaces d’onglets propres appartiennent à leur page parente.
4. Pour commander, saisissez les **cibles autorisées** comme identifiants complets d’entité, un par ligne. La cible doit aussi figurer sur la page enregistrée. Une règle de page explicite exige l’autorisation dans les deux listes, projet et page. Une liste vide n’autorise aucune commande HA.
5. Vérifiez les règles, puis cochez **Activer les droits côté serveur** et **Enregistrer les droits**. Les nouvelles requêtes API appliquent immédiatement les droits ; les requêtes en cours ne sont pas annulées. Rechargez les navigateurs déjà ouverts pour mettre aussi leur interface à jour.

| Autorisation | Effet |
| --- | --- |
| Aucun accès | Interdire un projet ou une page |
| Afficher | Lire les pages autorisées et leurs sources HA affectées |
| Afficher et commander | Exécuter aussi les actions natives sur les cibles explicitement autorisées |
| Afficher, commander et modifier | Enregistrer aussi les pages autorisées ; les cibles restent obligatoires |

Les règles personnelles remplacent celles des groupes dans un même périmètre. Un refus explicite est prioritaire entre groupes correspondants ; sinon le rôle le plus élevé et l’union des cibles s’appliquent. Une règle de page explicite intersecte rôle et liste des cibles avec la règle du projet. Maximum 500 règles uniques et 200 cibles par règle, sans joker. Le réglage historique `public`, les règles de visibilité et les boutons masqués ne remplacent pas le contrôle serveur.

### Contrôles du serveur

- Accepter les identifiants d’utilisateur uniquement depuis Supervisor Ingress fiable, après vérification des utilisateurs HA actifs. Un en-tête `X-Remote-User-Id` falsifié dans une requête directe au conteneur/réseau ne suffit pas.
- Filtrer listes et documents de projet. Les pages interdites ne sont jamais transmises au navigateur. Limiter états, attributs, calendriers, météo et historiques aux sources affectées aux pages accessibles ; filtrer aussi la sélection d’entités/actions.
- Pour un projet partiellement accessible, fusionner uniquement les modifications des pages éditables sous verrou du projet, en conservant les autres pages et métadonnées globales. Ajouter/réordonner des pages ou changer les réglages globaux exige les droits d’édition sur toutes les pages. Les révisions existantes détectent les conflits.
- Paquets et versions exigent les droits d’édition sur chaque page concernée ; les droits des pages historiques sont également vérifiés. Recherche globale d’utilisation, fichiers, paquets, création/renommage/suppression de projet, import et notifications restent réservés aux administrateurs HA lorsque la protection est active.
- Vérifier chaque API de commande native avant d’appeler HA. Les actions scène/script/bouton doivent correspondre exactement à une action de widget enregistrée, activée et modifiable sur la page autorisée. Supprimer une confirmation ou modifier les variables de script entraîne un refus. Les contrôles existants de valeurs, capacités et confirmations restent actifs ; aucune répétition automatique.

### Sauvegarde, récupération et limites

Les règles sont enregistrées atomiquement avec contrôle de révision ; les anciennes versions résident dans `/data/access-history`. Un fichier corrompu ou une vérification d’identité HA indisponible bloque l’accès protégé au lieu de rétablir des droits ouverts. Restaurez le fichier depuis une sauvegarde vérifiée de l’app/complète ou la dernière version valide. Ne le retirez pas inconsidérément : un fichier absent signifie le mode initial désactivé. Les imports de projet n’importent jamais les droits ; reconfigurez-les explicitement après un déménagement.

La protection concerne les projets Studio et les API Studio côté serveur. Elle ne protège ni médias HA `/local` publics, ni sites externes, URL intégrées ou destinations HTTP appelées directement par le navigateur. Elle ne remplace ni les droits natifs HA ni la sécurité du réseau/des appareils. Les données autorisées passent par la connexion Supervisor commune ; accordez donc les droits Studio délibérément, indépendamment des restrictions HA purement visuelles. Standalone/Docker n’obtient aucun nouveau système de connexion : la protection activée exige HA Ingress fiable. Les jetons HA restent sur le serveur.


Ouvrez d’abord les anciens projets à surface unique avec `schemaVersion: 1` en administrateur HA et enregistrez-les au format de pages actuel avant de les partager sous protection. Le mode désactivé conserve la compatibilité historique.

Vérification : **482 tests Node et 197 tests Python réussis** (46/1 ignorés). Version 0.1.310 installée et démarrée sur .193 / HA 2026.12.2 après sauvegardes complète et séparée app/options. Identité réelle d’administrateur HA Ingress, protection initialement désactivée, deux règles sur un projet propre de deux pages, cible, enregistrement/rechargement et DE/EN/FR vérifiés. Protection activée, six requêtes directes concernant projet, identité falsifiée, gestion des droits, enregistrement, commande et export ont été refusées avec 403 ; l’administrateur HA réel a conservé son accès. Protection désactivée sans règles rétablie et contrôlée après rechargement. Projet original identique octet par octet, options/démarrage et paquets inchangés ; projet propre retiré de manière récupérable, export/historique vérifiés, connexion HA commune prête, aucune erreur JS en console. Rôles non-administrateurs positifs, enregistrement partiel, héritage et contenu d’action modifié ont été testés localement avec des identités/réponses HA simulées, sans connexion réelle non-administrateur sur .193. Aucun appareil réel commandé ni statistique modifiée. Supervisor a construit et démarré le conteneur de production ; Docker Desktop du PC était arrêté.

## Modèles de style du projet et exceptions locales {#project-styles}

**Studio 0.1.309** ajoute des modèles nommés en DE/EN/FR. Les widgets existants gardent leur apparence jusqu’à une affectation explicite. Les boîtiers Industrial et les connexions/convertisseurs invisibles sont exclus.

1. Ouvrez **CSS → Modèles de style du projet** dans les propriétés ; aucun widget sélectionné n’est nécessaire.
2. Créez, dupliquez ou nommez un modèle. Seuls les champs cochés sont hérités. **Reprendre les valeurs du widget** lit les valeurs communes enregistrées du widget compatible sélectionné.
3. Choisissez éventuellement un **Défaut du projet**. **Modifier seulement les modèles** conserve les affectations. Vous pouvez aussi affecter explicitement le défaut aux widgets sélectionnés ou à tous les widgets compatibles de toutes les pages, y compris les pages d’onglets propres. Les exceptions locales existantes sont conservées.
4. Sous **WIDGET → Modèle de style et exceptions locales**, suivez le défaut ou choisissez un modèle. Chaque champ propose **Modèle**, **Valeur initiale du widget** ou **Valeur locale**. `0` est valable pour le rayon, la marge intérieure et l’épaisseur de bordure.
5. **Appliquer** modifie d’abord le brouillon ; cliquez ensuite sur **Enregistrer**. Annuler abandonne les changements du dialogue. Annuler/rétablir et les versions du projet conservent ces modifications.

Priorité : valeurs enregistrées → modèle affecté → exceptions locales → liaisons dynamiques actives pendant l’exécution. **Valeur initiale du widget** ignore le champ du modèle et utilise la valeur toujours enregistrée du widget. Un changement du défaut ne touche que les widgets qui le suivent ; les modèles choisis directement restent indépendants. Un modèle désactivé ou absent conserve l’apparence initiale. Retirer un modèle ne supprime aucun widget ; corrigez les références manquantes dans le dialogue du widget.

| Champs communs compatibles | Limites |
| --- | --- |
| Couleurs du texte, du fond et de la bordure | Couleurs typées ; aucune URL ni déclaration CSS libre |
| Taille, graisse, famille, style et alignement du texte | 6–160 px ; choix prédéfinis et noms de police limités |
| Épaisseur/style de bordure, rayon et marge intérieure | Bordure 0–32 px ; rayon/marge 0–200 px |
| Ombre | Aucune, petite, douce ou intérieure |

32 modèles au maximum par projet, avec noms uniques. Les modèles affectent la surface commune du contenu ou le cadre extérieur des cartes. Les couleurs internes de graphique, d’état, d’icône ou de segment et la typographie spéciale restent propres au widget. Géométrie, sources, ID d’entité, actions et boîtiers Industrial sont exclus. Les groupes CSS et valeurs enregistrées restent conservés ; le CSS personnalisé explicite avec `!important` suit toujours la cascade CSS.

Les paquets complets et l’historique des versions conservent modèles et exceptions. Un export de widget seul ne contient que la référence du modèle ; si celui-ci manque dans la destination, l’apparence initiale reste utilisée. Utilisez le paquet complet pour transférer toute la bibliothèque.

Vérification : **479 tests Node et 173 tests Python réussis** (46/1 ignorés). Test réel 0.1.309 sur .193 / HA 2026.12.2 avec huit widgets propres : héritage/changement du défaut, modèle choisi, couleur locale et zéros, valeur initiale, modèles désactivés/absents, affectation sélectionnée/globale, annuler/rétablir, enregistrement/rechargement, éditeur et exécution. Dialogues DE/EN/FR vérifiés ; exception de valeur initiale conservée après changement de langue. Le boîtier Industrial reste `#123456`, sans dialogue de modèle et exclu même d’une affectation globale explicite. Les cadres Energy/Calendar héritent du modèle. La priorité des liaisons dynamiques avec une source couleur valide est vérifiée en simulation locale ; les entités de test réel n’ont pas de mesures et n’ont pas été créées. Export/historique vérifiés, aucune erreur JS en console. Projets originaux identiques octet par octet, options/démarrage et paquets conservés ; projet propre supprimé de manière récupérable et seuls les paquets temporaires retirés. Aucun appareil actionné ni statistique HA modifiée.

## Statistiques à long terme et tarifs d’énergie distincts {#energy-statistics}

**Studio 0.1.308** ajoute les statistiques HA natives à long terme aux widgets Energy **Consommation** et **Coûts énergétiques** existants. Le paquet Energy 0.1.1 installé reste compatible. Les deux nouveaux groupes sont désactivés par défaut ; sources Recorder, prix, projets et réglages CSS sont conservés.

### Choisir les statistiques natives

1. Sélectionnez le widget puis **WIDGET → Charger les ID de statistique**. Les suggestions proposent les sommes d’énergie en `Wh`, `kWh` ou `MWh`. Les ID externes comme `provider:energy` fonctionnent sans entité d’état en direct.
2. Activez **Statistiques HA à long terme** et choisissez un **ID de statistique** par série de consommation. Pour les coûts, affectez **consumption** à l’importation et facultativement **export** à l’injection.
3. Choisissez jour/semaine/mois/année, une date de début ou un widget d’intervalle existant. Enregistrez puis vérifiez l’exécution.

Studio lit uniquement `recorder/list_statistic_ids`, `recorder/get_statistics_metadata` et `recorder/statistics_during_period` via la connexion HA commune. HA fournit des valeurs horaires `change`, avec sa gestion des remises à zéro, directement en **kWh**. Les facteurs Recorder et attributs de source conservés ne sont pas appliqués une seconde fois. Aucun accès direct à la base, import, modification ou suppression de statistiques.

Seules les heures complètes sont utilisées ; **Données jusqu’au** indique la limite de requête, pas l’heure de la dernière mesure reçue. HA peut fournir les nouvelles heures avec un décalage. Les heures manquantes/nulles restent inconnues et empêchent les totaux partiels trompeurs ; elles ne deviennent jamais une consommation nulle. Sans heure complète, le calcul est indisponible. Requêtes limitées à 366 jours et huit ID. Le calendrier suit le fuseau du navigateur, y compris l’heure d’été. Les intervalles partiels non alignés sur des heures UTC complètes ne sont pas estimés au prorata.

### Facturer séparément les tarifs

Activez **Tarifs d’énergie distincts** dans le widget de coûts. Ce groupe utilise ses propres statistiques natives et remplace les réglages précédents de coût unique/Recorder. **Un à quatre tarifs** sont possibles, par exemple Maison/compteur 500 et Jardin/compteur 512 :

| Par tarif | Signification |
| --- | --- |
| Nom | Libellé propre |
| Importation · ID de statistique | Somme d’énergie importée propre, obligatoire |
| Injection · ID de statistique | Somme d’énergie injectée facultative |
| Prix d’achat / rémunération par kWh | Prix fixes propres ; `0` est valable |
| Frais fixes par jour | Montant non négatif par jour civil écoulé, jour courant au prorata |
| Devise | Code ISO, par exemple `EUR` ou `CHF` |

Par tarif : **importation × prix d’achat − injection × rémunération + frais fixes × jours écoulés**. Un total est calculé par devise ; les devises différentes restent séparées. Un ID ne peut pas être affecté à plusieurs rôles de tarif, pour éviter le double comptage. Sans source d’injection, le crédit est nul ; une source sélectionnée mais manquante rend le calcul inconnu. Pour les montants, réglez si nécessaire l’option existante de décimales sur 2.

**Les prix fixes s’appliquent à toute la période choisie.** Il ne s’agit pas d’une reconstitution des prix historiques ni d’une facture fournisseur. Le widget existant des prix horaires dynamiques reste indépendant. Les statistiques HA et affectations du tableau Énergie ne sont pas modifiées. Les nouveaux réglages sont conservés dans l’import/export et les versions du projet ; aucune migration automatique des widgets existants.

Vérification : **469 tests Node et 172 tests Python réussis** (46/1 ignorés selon l’environnement). Navigateur local : heures natives, prix/devises distincts, totaux, modification/enregistrement/rechargement et DE/EN/FR vérifiés. Test réel 0.1.308 sur .193 / HA 2026.12.2 : deux statistiques kWh archivées sans entité actuelle reconnues ; champ natif `statistics_unit_of_measurement` pris en charge et testé en régression. **0,019143 kWh** et **6 kWh** correspondent exactement à une requête HA native indépendante. Cinq widgets propres : graphique, coût unique, tarifs distincts, double affectation et source absente. DE/EN/FR dans l’éditeur et l’exécution séparée, prix enregistrés 0,31/0,29, export/historique et quatre requêtes rejetées vérifiés. Chaque archive contient une seule heure du 16 décembre 2026 : les coûts journaliers restent correctement inconnus faute d’heures ; les totaux complets positifs par tarif/devise sont vérifiés en simulation locale. Aucune statistique modifiée ni appareil actionné. Projets originaux identiques octet par octet, options/démarrage conservés ; projet propre supprimé de manière récupérable et paquet Energy temporaire retiré.

## Éditeur d’actions commun {#action-editor}

**0.1.307 :** **Icon Toggle Button** et **Universal Element** partagent les actions HA natives dans **WIDGET → Modifier les actions HA**. Activez explicitement l’éditeur commun, puis choisissez une action ou **Aucune action** pour le **clic simple / Entrée**, le **double clic** et l’**appui long (800 ms)**.

| Action | Appel HA | Données facultatives |
| --- | --- | --- |
| Activer une scène | `scene.turn_on` | Transition de 0 à 300 secondes |
| Démarrer un script | `script.turn_on` | Objet JSON, maximum 32 variables / 8 Ko |
| Arrêter un script | `script.turn_off` | Aucune |
| Appuyer sur un bouton HA | `button.press` | Aucune |
| Appuyer sur un bouton auxiliaire | `input_button.press` | Aucune |

La sélection propose les entités existantes du domaine adapté et les actions disponibles. Les identifiants existants sont conservés en cas de problème de connexion. L’aperçu affiche uniquement l’appel natif ; rien n’est exécuté dans l’éditeur. **Appliquer** modifie le brouillon ; **Enregistrer** ou utiliser l’enregistrement automatique ensuite. Les variables conservent leurs types JSON ; aucun JavaScript ni service arbitraire. Utilisez un script HA pour les séquences, conditions et délais.

Sans activation, le fonctionnement existant reste inchangé. Après activation, ces actions remplacent les clics/appuis précédents ; **Aucune action** ne déclenche jamais une ancienne commande. Les Universal Elements nécessitent un mode interactif ; **Lecture seule**, le passage des clics et les conditions bloquantes restent applicables. Si le double clic est configuré, le clic simple attend 300 ms ; le double clic supprime les actions simples. Un appui long n’ajoute pas de clic au relâchement. Entrée/Espace exécutent l’action simple ; les répétitions d’une touche maintenue sont bloquées.

Chaque action peut demander confirmation. Le serveur revérifie la cible et les services disponibles juste avant l’appel natif unique. Les cibles indisponibles sont bloquées ; `unknown` est admis pour les scènes/boutons sans état, les scripts exigent `on` ou `off`. Les doublons simultanés sont bloqués. Aucune nouvelle tentative automatique après erreur ; vérifier l’état avant de réessayer. La confirmation est une aide d’interface, **pas une autorisation utilisateur côté serveur** ; cette évolution reste ouverte. Les scènes/scripts sélectionnés peuvent agir sur des appareils physiques.

Ces réglages sont conservés dans le projet, l’import/export et l’historique des versions. Projets, identifiants d’entité, réglages existants et groupes CSS ne sont pas modifiés automatiquement. Le dialogue et ses messages suivent la langue des widgets DE/EN/FR ; les identifiants techniques restent inchangés.

Vérification : 460 tests Node et 164 tests Python réussis, avec 46/1 tests ignorés selon l’environnement. Simulation locale : appels natifs scène/script/bouton, séparation des gestes, confirmation et erreurs vérifiés. Test 0.1.307 sur .193 / HA 2026.12.2 réussi : projet propre avec sept widgets et quatre états HA artificiels, sélection des cibles, aperçu natif, DE/EN/FR, variables typées et confirmation après enregistrement/rechargement, lecture seule, indisponibilité/rétablissement, confirmation annulée, export et historique. Trois requêtes invalides bloquées avant transmission. Aucun appareil actionné et aucun appel HA positif pendant le test réel. Projets originaux identiques octet par octet, options/démarrage inchangés ; projet/états de test nettoyés. Transmission positive vérifiée en simulation locale, sans couverture matérielle complète.

## Domaines HA supplémentaires {#device-domains}

**0.1.306 :** **Appareils** propose six types supplémentaires, en tuile et en
marqueur de plan. Les cinq types précédents restent disponibles : onze types /
22 entrées. Images et commandes suivent le thème ; groupes CSS complets conservés.

| Type / domaine HA | Commandes prises en charge |
| --- | --- |
| Volet / `cover` | Ouvrir, arrêter, fermer et position 0–100 %, selon les capacités déclarées |
| Ventilateur / `fan` | Marche, arrêt et vitesse 0–100 %, selon les fonctions disponibles |
| Lecteur multimédia / `media_player` | Lecture, pause, arrêt, titre précédent/suivant et volume 0–100 % |
| Serrure / `lock` | Verrouiller et déverrouiller après confirmation ; sans ouverture du pêne ni code PIN |
| Aspirateur robot / `vacuum` | Démarrer, pause, arrêter et retour à la base, selon les fonctions |
| Contact binaire / `binary_sensor` | Affichage seul : ouvert/fermé pour les contacts d’ouverture, mouvement/aucun mouvement pour mouvement/occupation/présence, sinon actif/inactif |

Commandes désactivées dans l’éditeur. En exécution, choisir une entité adaptée
et désactiver **Lecture seule** sur le widget. États inconnus/indisponibles bloqués ;
actions non prises en charge masquées. Le serveur revérifie état et capacités
avant chaque action. Requêtes concurrentes dédoublonnées ; aucune répétition
automatique après erreur. Vérifier l’état avant un nouvel essai volontaire.

Tout déverrouillage exige une confirmation. Serrures en mouvement/bloquées ou
exigeant un PIN : utiliser les commandes HA natives. Aucun code enregistré.
**Lecture seule** est un réglage de widget, pas un droit utilisateur côté serveur ;
la gestion séparée des droits reste un chantier ouvert.

**Pages → Générer depuis HA** associe ces domaines aux nouveaux types ; les
tuiles générées commencent toujours en **lecture seule**. Pages/widgets existants
non convertis. Les marqueurs ouvrent les mêmes commandes dans une fenêtre.
Les changements actualisent états, curseurs et capacités. Agrandir les tuiles
si de nombreuses actions sont disponibles.

Limites : sans inclinaison/vitesse des volets, préréglages/oscillation des
ventilateurs, sources/URL multimédias, PIN/ouverture du pêne ou cartes/commandes
de pièces propres aux aspirateurs. Autres domaines : affichage de valeur.
Interface générale DE/EN ; propriétés et exécution des appareils DE/EN/FR.
Noms personnels et identifiants d’entité jamais traduits.

Vérification : 451 tests Node et 159 Python réussis, 46/1 ignorés selon
l’environnement. Simulation locale isolée : tuiles, fenêtres, DE/EN/FR,
actions natives, curseurs, annulation/confirmation du déverrouillage et états
en direct vérifiés. Sauvegarde complète .193 / HA 2026.12.2 : 385,34 Mo.
Test réel 0.1.306 sur .193 / HA 2026.12.2 réussi : douze widgets tuile/plan avec six états de test, DE/EN/FR, fenêtres, lecture seule, indisponibilité/retour, enregistrement/rechargement, export et historique. Capacité de volet absente et confirmation de déverrouillage absente : commandes bloquées avant envoi. Aucun appareil actionné. Projets originaux identiques octet par octet, options/démarrage inchangés ; projet et états de test nettoyés. Logiciel testé avec des états artificiels, sans couverture matérielle complète.

## Pages depuis les zones, étages, étiquettes ou appareils HA {#page-generator}

**0.1.305 :** **Pages → Générer depuis HA** ouvre un assistant DE/EN/FR.
Choisir le type et les sources. Les nombres suivent les filtres de domaine,
diagnostic/configuration et entités masquées. Entités/appareils désactivés et états
absents exclus ; unknown/unavailable conservés.

Vérifier les entités et désélectionner des lignes ou résultats. La recherche filtre
uniquement la liste ; utiliser les cases ou **Désélectionner les résultats** pour
exclure des entrées. Le filtre de domaine agit sur le contenu généré. Préfixe et
une à six colonnes d’éditeur facultatifs. L’aperçu indique les vrais noms et nombres.
**Ajouter les pages** complète le brouillon ; enregistrer ensuite ou utiliser
l’enregistrement automatique. Annuler ne change rien. Annulation/rétablissement,
export de page/projet et historique restent disponibles. Pages/identifiants
existants conservés.

La zone de l’entité prime sur celle de l’appareil ; l’étage suit la zone effective.
Étiquettes de l’entité, de l’appareil et de la zone effective combinées. Une entité
apparaît une fois par page ; des sources distinctes peuvent la répéter sur des pages
différentes.

Tuiles existantes pour interrupteurs/input_boolean, éclairages simples/variables/
colorés selon les modes déclarés, thermostats, et affichage d’état/mesure pour les
autres domaines. Toutes commencent en **lecture seule** ; activer volontairement
les commandes par widget plus tard. Aucune commande HA exécutée ; affectations et
entités HA inchangées.

Maximum 20 sources et 20 nouvelles pages par opération, avec 20 tuiles par page.
Les grandes sources sont divisées ; suffixes libres pour préserver les noms.
Runtime avec sections adaptatives ; colonnes d’éditeur pour les positions de base
uniquement. **Relire les sources** actualise les métadonnées ; les modifications HA
ultérieures ne changent pas automatiquement les pages. Listes limitées à 200 sources/
1 000 entités affichées ; préciser la recherche. Types supplémentaires dans le [jeu étendu](#device-domains) depuis 0.1.306.

Vérification locale : 444 tests Node et 155 Python réussis, 46/1 ignorés selon
l’environnement. Navigateur : DE/EN/FR, quatre sources, priorité de zone, étiquettes,
filtres/exclusion, division 20/4, noms, création/annulation/rétablissement/
enregistrement/rechargement, runtime en lecture seule et dialogue 390 × 844.
Sauvegarde complète .193 : 385,23 Mo, HA 2026.12.2, plus copie app/options/projet.
Test réel 0.1.305 sur .193 réussi : pages par étiquette/appareil, filtres,
41 entités réparties en 20/20/1, annulation/rétablissement, enregistrement/rechargement,
runtime en lecture seule et export/historique. Les trois zones n’ont aucune entité
admissible et aucun étage n’est configuré ; sélections vides correctement traitées.
Les quatre sources sont couvertes localement. Projets originaux identiques octet
par octet et options inchangées ; projet de test nettoyé ensuite.

## Liaisons de propriétés et conditions multiples {#property-bindings}

**0.1.304 :** sélectionner un widget → **WIDGET → Lier les propriétés**.
Dialogue DE/EN/FR. Activer explicitement et séparément les liaisons et les
conditions multiples. Aucune migration des projets existants.

Une liaison lit un état d’entité HA ou un attribut primitif : valeur directe,
**nombre × facteur + décalage**, ou résultat conditionnel avec valeurs distinctes
si vrai/faux. Cibles : X/Y, largeur/hauteur, opacité, taille du texte, épaisseur de
bordure, rayon des coins, couleurs du texte/fond/bordure et infobulle. Texte brut
uniquement pour Text. Boîtiers Industrial préservés : X/Y, opacité et infobulle
seulement ; connexions : opacité/infobulle, lineboxes également X/Y.

Les conditions multiples combinent les groupes imbriqués **Toutes (ET)**,
**Au moins une (OU)** et **Aucune**. Comparer état/attribut avec ==, !=, >, >=, <,
<=, Contient, Disponible ou Indisponible. Déplacer/retirer les éléments ou ajouter
des sous-groupes. Masquer ou désactiver le widget si la condition n’est pas remplie.
Les règles existantes de visibilité, groupes et filtres restent actives.
La visibilité ne remplace pas un contrôle d’accès.

**Aperçu en direct → Relire les valeurs actuelles** vérifie sans enregistrer.
**Appliquer** modifie le brouillon ; ensuite **Enregistrer** ou utiliser
l’enregistrement automatique. Annulation, export de projet/page et historique
conservent les règles. Seul le runtime, y compris les onglets appartenant au projet,
utilise les valeurs résolues ; l’éditeur garde la géométrie de base. Les connexions
ancrées suivent les liaisons, aussi en disposition adaptative. Couleurs/texte/bordures
concernent le conteneur du contenu ; les CSS globaux ou styles internes fixes des
graphiques/SVG peuvent demander une vérification visuelle.

`0` et `false` restent valides. Aucune conversion automatique de `on/off` en
`true/false`. Une source absente, inconnue, indisponible ou invalide conserve la
valeur de base. Une condition indéterminée est considérée non remplie ; une branche
ET certainement fausse ou OU certainement vraie peut déjà déterminer le résultat.
Disponible/Indisponible sont des vérifications explicites.

Limites : 16 liaisons à cibles uniques, 16 éléments par groupe, quatre niveaux de
groupes, racine comprise, et 64 nœuds par arbre. Validation des plages numériques
et des couleurs CSS inertes. Aucune expression exécutable, commande HA, URL, HTML
ni modification des cibles de commande. Valeurs de base, réglages et identifiants
conservés.

Vérification locale : 435 tests Node et 151 Python réussis, 46/1 ignorés selon
l’environnement. Navigateur : DE/EN/FR, attribut 0, groupes imbriqués enregistrés/
rechargés, mise à jour, état du commutateur local et géométrie ancrée. Sauvegarde
complète .193 : 384,92 Mo, HA 2026.12.2, plus copie app/options/projet.
Vérifié sur .193 avec HA 2026.12.2 : sélection d’entité, attribut 0, liaisons directes/numériques/conditionnelles, ET/OU/AUCUNE, masquage/désactivation, source indisponible, DE/EN/FR, annulation/rétablissement, enregistrement/rechargement, historique et paquet de projet. Test 50 → 75 : X 110 → 160 px, opacité 0,5 → 0,75 et début de ligne 310 → 360 px ; état du commutateur local conservé. Projets originaux identiques octet par octet, options et interrupteurs de l’app inchangés. Projet de test supprimé de façon récupérable et états temporaires retirés ; aucune commande d’appareil.
[ZIP et vérification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.304).

## Sections adaptatives et réglages de page {#responsive-layout}

**0.1.303 :** **Disposition de la page**, près des onglets ou sous **VUE**,
ouvre un dialogue DE/EN/FR. Les pages existantes gardent leur positionnement libre.
Sélectionner d’abord les widgets dans l’éditeur (Ctrl+Maj+clic pour une sélection
multiple), créer une section et les affecter. Activer **Sections avec retour à la
ligne** dans les réglages, puis enregistrer.

Seul le runtime réorganise la page. Widgets connectés, lignes, collecteurs et
groupes restent ensemble ; la première section est prioritaire. Les sections trop
larges sont réduites uniformément, jamais agrandies. Les widgets sans affectation
restent visibles dans une section supplémentaire. Les noms ne deviennent pas des
titres. Réordonner ou réaffecter conserve positions et ID. Les surfaces d’onglets
propres gardent leur disposition libre.

Profils optionnels selon la largeur disponible : téléphone jusqu’à 767 px
(390 × 844, une colonne), tablette jusqu’à 1199 px (1280 × 800, deux colonnes),
sinon ordinateur (1920 × 1080, trois colonnes). Limites, dimensions et colonnes sont
modifiables. Les pages libres utilisent les dimensions du profil ; les sections
utilisent la largeur disponible et ses colonnes. Sans profil, la largeur de colonne
détermine le retour à la ligne. Marges et écarts sont réglables. Les pages libres
peuvent aussi être réduites à la largeur ou adaptées à la fenêtre.

Taille originale et centrage restent les valeurs par défaut. Navigation, barre
d’application optionnelle et page d’accueil runtime sont réglables ; un lien de
page explicite est prioritaire. **Appliquer** modifie le brouillon ; **Enregistrer**
ou l’enregistrement automatique le conserve. Annulation, export des pages/projets
et historique préservent ces réglages. Limites : 32 sections, douze colonnes.
Positions en pourcentage, CSS global fixe et transformations personnalisées
nécessitent un contrôle visuel ; le contenu des widgets n’est pas remanié
automatiquement. Aucune commande d’appareil HA.

Vérification locale : 420 tests Node et 151 tests Python réussis, 46/1 tests ignorés
selon l’environnement. Navigateur : 390 × 844, 1024 × 768 et 1600 × 900, réorganisation,
page libre inchangée et dialogue DE/EN/FR. Après sauvegarde complète (384,84 Mo),
vérifié sur .193 avec HA 2026.12.2 : limites 767/768 px, lignes connectées, limites
personnalisées 600/1000 px et trois colonnes tablette à 900 px, marge 24 px,
adaptation 960 × 540 avec facteur 0,5, accueil et liens explicites, navigation
masquée, runtime intégré, enregistrement, historique et paquet de projet.
Projets originaux identiques octet par octet, options et interrupteurs de l’app
inchangés. Projet de test supprimé de façon récupérable ; aucune commande d’appareil.
[ZIP et rapport de vérification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.303).

## Connexion HA partagée et recherche d’utilisation {#ha-session-usage}

**0.1.302 :** une connexion WebSocket HA côté serveur alimente les fenêtres
éditeur/runtime de cette app. **HA prêt** exige authentification, abonnement
confirmé, état HA `running` et premier ensemble d’états chargé. Certaines
intégrations/entités peuvent toutefois rester indisponibles.

Les événements actualisent le cache partagé. Les sources visibles reçoivent des
notifications HTTP bornées (20 secondes maximum ; regroupement au plus deux fois
par seconde). Filtres d’attributs conservés ; notifications sans valeurs d’attributs
ni identifiants de connexion. Un contrôle toutes les 30 secondes conserve prévisions,
données du visiteur et reprise. Jusqu’à 1 000 sources par navigateur sont suivies
directement ; les autres utilisent ce contrôle, avec indication dans l’état de
connexion. Les navigateurs masqués suspendent les requêtes. Une coupure efface les
anciennes valeurs ; la reconnexion recharge tous les états, avec attente de 1 à
30 secondes. Actions hors ligne refusées, jamais mises en attente ; aucun nouvel
essai automatique d’une action au résultat incertain. Sorties runtime optionnelles
conservées ; aucune action nouvelle créée par la connexion elle-même.

**Projets → Utilisation des entités :** saisir un ID complet puis **Rechercher**.
Résultats par projet actif enregistré/page/widget/champ, y compris les pages
d’onglets propres imbriquées. Liaisons et texte libre distingués. Un lien ouvre un
nouvel onglet avec le widget sélectionné, sans perdre le brouillon initial. Aucun
remplacement automatique.

Brouillons non enregistrés, archives de versions, projets supprimés et automatisations
HA externes exclus. Aucun résultat n’autorise pas à supprimer une entité. Limites :
1 000 fichiers, 1 Mo par fichier, 100 résultats par page, navigation jusqu’à 10 000
résultats. Fichiers ignorés et limites signalés. Nouveaux dialogues/états DE/EN/FR ;
interface générale DE/EN. Projets, IDs et paramètres non migrés. Vérifié sur .193 avec
HA 2026.12.2 : une connexion partagée, valeurs 11 → 22 → 33 dans l’éditeur et runtime
séparé, trois liaisons dans deux projets, widget sélectionné dans deux onglets
imbriqués et recherche DE/EN/FR. Prêt après redémarrage de l’app. Fichiers originaux
identiques et réglages conservés ; objets de test nettoyés.

## Paquets et versions de projet {#project-packages-history}

**Studio 0.1.301 :** **Projets** ajoute **Exporter le paquet du projet**,
**Importer un paquet de projet** et **Versions du projet**, avec sélecteur
DE/EN/FR. L’interface générale du Studio reste DE/EN.

Le `.gvsp.zip` contient le projet complet (pages/paramètres), les médias
référencés sous `/local/studio/`, les paquets de widgets nécessaires reconstruits
en `.wg` validés, leurs versions/licences et les sommes SHA-256. Le brouillon
actif peut être exporté sans l’enregistrer. **Inclure les médias locaux** peut
être désactivé. URL externes, autres fichiers HA, identifiants de connexion,
paramètres globaux du Studio et outils globaux sont exclus. Les textes et URL
personnels restent inchangés : le ZIP n’est pas anonymisé.

Choisissez le ZIP puis **Vérifier le fichier**. Examinez ressources, versions et
correspondance des entités. Les entités manquantes sont signalées lorsque HA est
accessible. Installer les paquets de données joints manquants exige un accord
explicite ; une version différente déjà installée bloque l’import jusqu’à examen
séparé. Acceptez les médias manquants explicitement ou annulez. **Importer comme
nouveau projet** crée toujours un nouvel ID et un dossier distinct sous
`/local/studio/imports/`. Projets, fichiers et paquets existants ne sont pas
remplacés ; les références internes sont conservées. Import et restauration ne
démarrent pas la runtime et n’exécutent aucune action HA. Une runtime ouverte
volontairement peut ensuite exécuter les widgets en écriture habituels.

Limites : ZIP de 50 Mo, 100 Mo décompressés, 20 Mo par ressource, définition de
projet de 1 Mo. Les médias omis conservent leurs références. Le serveur conserve
au maximum dix aperçus d’import temporaires.

Les définitions modifiées sont versionnées automatiquement, notamment avant
renommage/suppression. Le premier changement conserve l’état initial d’un projet
existant, sans historique rétroactif. Un enregistrement identique n’ajoute rien.
Conservation : **30 versions par projet** ; médias/installations de paquets non
versionnés. Utilisez un ZIP ou une sauvegarde HA pour ceux-ci.

Choisissez une version, examinez les différences et confirmez. L’état actuel est
d’abord conservé ; les autres projets restent inchangés. Les projets supprimés
ont une liste récupérable repliable. Des modifications non enregistrées de ce
projet ou un aperçu intégré actif bloquent la restauration. Rechargez
volontairement les fenêtres runtime externes après restauration.

Chaque enregistrement/restauration vérifie une révision du contenu. Si une autre
fenêtre a enregistré, le brouillon local est conservé et un conflit est signalé.
Exportez-le puis rechargez le projet. Rechargez les anciens onglets après mise
à jour car une révision est désormais nécessaire pour enregistrer.

Vérifications : **406 tests Node et 133 tests Python réussis** ;
46 tests navigateur sans leur environnement dédié et un test Python facultatif
ignorés. Vérifications navigateur supplémentaires : import de ressources,
comparaison/restauration et dialogues DE/EN/FR. Sur **.193 avec HA 2026.12.2**, après
sauvegarde complète : aller-retour d’archive par l’API de l’app avec deux pages,
copie isolée des médias, paramètres conservés, conflit d’enregistrement et
récupération d’un projet de test supprimé ; tests actifs nettoyés. Comparaison et
restauration également vérifiées dans l’éditeur ; projet initial inchangé selon
SHA-256. L’automatisation du navigateur réel a réinitialisé le sélecteur de fichier :
cette interaction n’y est donc pas entièrement confirmée. [Rapport et ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.301).

À partir de **0.1.296**, une langue (DE/EN/FR) peut être définie pour le projet ou le widget, s'appliquant aux paquets et affichages restants, ainsi qu'aux éléments optionnels tels que les [sources HA, les unités et les commandes de climatisation](/fr/projects/grafik-visual-studio/ha-quellen-climate). L'interface générale du Studio reste disponible en DE/EN ; les anciens paramètres demeurent valides.

Depuis **Studio 0.1.299**, **Utilisés récemment** est repliable sous la recherche : jusqu’à douze types de widgets, les mêmes miniatures que la palette et un état de repli conservé dans le navigateur. **▶ / ■ près des onglets** démarrent/arrêtent la runtime sur la surface ; **Nouvel onglet** conserve la fenêtre séparée. [Utilisation actuelle et résultats](./palette-runtime).

À partir du **Studio 0.1.295**, des fonctionnalités supplémentaires sont disponibles, notamment des [fonctions universelles, des dégradés de couleurs radiaux et des icônes « Material » de plus grande taille](/fr/projects/grafik-visual-studio/interaktiv). Les paramètres et le comportement des boutons existants sont conservés ; les nouvelles options peuvent être activées au choix.

Depuis **Studio 0.1.294**, les aperçus des onze **widgets interactifs** occupent leur cadre dans la palette et le sélecteur, en thèmes clair et sombre. La [comparaison avec Inventwo VIS-2 1.10.0](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/inventwo-interactive-audit-2026-10-12.md) reste un rapport historique. Les actions/contenus Universal et dégradés radiaux alors manquants ont été ajoutés en 0.1.295 ; les différences propres à HA figurent dans le [guide actuel](./interaktiv).

À partir de la version **Studio 0.1.293**, les [compléments « Basic » issus de la comparaison avec VIS-2](/fr/projects/grafik-visual-studio/basic) sont disponibles, incluant des propriétés sélectionnables séparément pour les langues DE, EN et FR. Les paramètres des widgets existants sont conservés.

À partir de la version **Studio 0.1.291**, les raccourcis **Ctrl+C** (copier), **Ctrl+X** (couper) et **Ctrl+V** (coller) sont fonctionnels pour un ou plusieurs widgets sélectionnés. Sur macOS, la touche **Cmd** est utilisée en lieu et place de Ctrl. Ces opérations utilisent le même presse-papiers interne que la barre d'outils et le menu contextuel ; les widgets collés se voient attribuer de nouveaux identifiants (ID), tandis que leurs valeurs sont préservées. Les actions « couper » et « coller » peuvent être annulées. Dans les champs de texte, les raccourcis clavier textuels habituels restent actifs ; les boîtes de dialogue ouvertes ainsi que l'exécution en mode « runtime » ne déclenchent aucune action liée aux widgets.

À partir de la version **Studio 0.1.290**, l'utilisation de la touche **Suppr** (ou **Entf**) sur des widgets sélectionnés ouvre la même boîte de dialogue de suppression que celle utilisée pour la corbeille. Cela s'applique également en cas de sélection multiple. L'annulation ou l'utilisation de la touche **Échap** permet de conserver les widgets ; si la suppression est confirmée, il est possible de la rétablir via la fonction « Annuler ». L'option permettant de désactiver temporairement les demandes de confirmation (pour une durée de cinq minutes) s'applique aussi à la touche **Suppr**. Dans les champs de texte, les boîtes de dialogue ouvertes et lors de l'exécution (Runtime), cette touche ne supprime aucun widget ; maintenir la touche enfoncée ne déclenche pas de demandes supplémentaires.

## Masquer des widgets uniquement lors de l'exécution (Runtime) {#widgets-nur-in-der-runtime-ausblenden}

À partir de la version **Studio 0.1.287**, une case à cocher intitulée **Masquer lors de l'exécution** (ou « In Runtime verstecken ») est disponible pour **tous les widgets**, tout en haut de l'onglet **WIDGET**. Cochez cette case et enregistrez le projet : le widget reste visible dans l'éditeur, mais est masqué lors de l'exécution (Runtime). Les calculs et les transferts de valeurs restent actifs (par exemple, depuis un widget de type « Nombre » masqué vers un bloc de calcul). Cette option fonctionne indépendamment de l'indice Z (Z-index). Si la case est décochée, la visibilité normale est rétablie ; les widgets spécifiques liés au flux de données restent, quant à eux, toujours masqués. Les éléments de contrôle masqués ne peuvent pas être cliqués lors de l'exécution.

À partir de la version **Studio 0.1.286**, l'attribution d'un **indice Z (Z-index) de -100 ou moins** permet de masquer n'importe quel type de widget lors de l'exécution (Runtime). Dans l'éditeur, le widget reste visible et modifiable. Les calculs et le flux de données demeurent actifs ; il est ainsi possible d'utiliser des widgets de type « Nombre », des blocs de calcul (« MathBox ») et leurs connexions comme une chaîne de traitement invisible. Cette règle de masquage spécifique ne s'applique pas si l'indice Z est supérieur ou égal à -99. Un élément de contrôle masqué ne peut pas être cliqué lors de l'exécution.

## Onglets de pages {#seiten-tabs}

**Nouveau dans Studio 0.1.300.** À côté des onglets, **Exporter la page** télécharge la page active au format JSON ou la copie dans le presse-papiers. **Importer une page** permet d’ouvrir ou de déposer un fichier, de coller du JSON et de choisir une page dans un fichier de projet Studio. Studio propose un nom disponible et demande une confirmation avant de remplacer une page du même nom. À l’importation et à la duplication, les références internes pointent vers les widgets copiés. Installez les packs de widgets nécessaires dans le Studio de destination.

À partir de la version **0.1.256**, les pages du projet s'affichent sous forme d'onglets compacts, situés directement au-dessus de l'espace de travail, entre la palette de widgets et le panneau des propriétés. Un simple clic permet de changer de page ; la page active est mise en évidence par une couleur. De nombreuses pages défilent horizontalement ; les noms longs sont tronqués, mais leur intitulé complet apparaît dans une info-bulle. Les pages masquées lors de l'exécution (runtime) restent accessibles dans l'éditeur ; leur onglet est alors entouré d'un bord en pointillés.

![Pages du projet sous forme d'onglets au-dessus de l'espace de travail](/images/grafik-visual-studio/page-tabs.png)

Lorsqu'un onglet est sélectionné, les touches **flèche gauche/droite** permettent de passer à la page adjacente, tandis que les touches **Début/Fin** (Pos1/Ende) permettent d'accéder à la première ou à la dernière page. Les modifications apportées aux widgets et non enregistrées sont conservées lors du changement de page ; en revanche, la sélection des widgets et les actions en cours sur les widgets sont réinitialisées. Les noms et l'ordre des pages correspondent à ceux définis dans le menu **Pages**. Les fonctions de création, renommage, duplication, gestion de la visibilité et suppression restent accessibles via ce menu. Ces onglets constituent une aide à la conception dans l'éditeur ; le mode exécution (runtime) continue d'utiliser son système de navigation habituel.

## Prise en main {#einstieg}

À partir de la version **0.1.184**, des couleurs d'arrière-plan permettent de distinguer les ensembles de widgets dans la palette : **Interactif** est vert olive, **Spécial** est bleu et **Flux de données** est violet. **Base** conserve son apparence actuelle. Les ensembles supplémentaires installés se voient attribuer une couleur spécifique. Ces couleurs s'appliquent aux boutons de sélection de la palette ; la mise en forme des widgets insérés reste, quant à elle, indépendante.

À partir de la version **0.1.185**, les zones de sélection de tous les ensembles présentent un design plus plat : la hauteur minimale passe de 42 px à 34 px, avec des aperçus de 32 × 26 px. Les libellés restent parfaitement lisibles. L'élément **Dashboard in widget** adopte l'icône standard `mdi:view-dashboard`.

![Zones de sélection plus plates dans la palette de widgets](/images/grafik-visual-studio/palette-compact.png)

À partir de la version **0.1.115** de Studio, un clic droit sur un widget, un onglet de groupe ou une zone vide de l'éditeur ouvre un menu contextuel proposant les options suivantes : **Sélectionner**, **Grouper**, **Dissocier**, **Modifier le groupe**, **Copier**, **Couper**, **Coller** et **Supprimer**. La rubrique **Plus** inclut les fonctions : Dupliquer, Premier plan/Arrière-plan, Verrouiller/Déverrouiller, Annuler/Rétablir, ainsi que l'importation/exportation de widgets. Les actions non disponibles apparaissent en grisé ; la touche Échap permet de fermer le menu, tandis que les flèches haut/bas permettent d'y naviguer. L'option « Sélectionner » propose l'ensemble des widgets ainsi que ceux situés sous le curseur de la souris.

Les groupes conservent les positions relatives de leurs éléments constitutifs ; ainsi, lorsqu'un élément du groupe ou l'onglet du groupe est déplacé, l'ensemble du groupe se déplace en bloc. Ces groupes sont enregistrés dans le projet ; Lorsqu'ils sont collés ou importés, les copies et exportations de plusieurs widgets sélectionnés forment des groupes indépendants. La fonction **Modifier le groupe** permet de modifier les éléments individuellement ; **Terminer la modification du groupe** — ou un clic sur l'onglet du groupe — permet de revenir à la sélection globale. La dissociation (dégroupage) préserve les positions et les dimensions. Les fonctions « Annuler » et « Rétablir » s'appliquent également aux opérations de regroupement et de déplacement. Les groupes sont à structure « plate » ; les lignes de connexion SVG ne peuvent pas être regroupées, et les groupes contenant des éléments verrouillés ne peuvent pas être déplacés par glisser-déposer. En mode exécution (Runtime), ni les cadres de groupe ni le menu d'édition ne sont affichés. Le regroupement ne génère pas de contenu d'onglet et n'importe pas de widgets VIS2.

Créez un projet dans le menu **Projets** et sélectionnez une page via **Pages**. Définissez la taille de la page, utilisez la **palette de widgets** située à gauche et insérez un élément depuis cette palette. La fonction **Rechercher des widgets**, située en haut de la palette, vous permet de filtrer les widgets disponibles par nom ou par type ; les groupes correspondants s'ouvrent lors de la recherche, sans modifier leur état de déploiement initial. Un clic sur un widget permet de le sélectionner ; ses propriétés s'affichent alors sur la droite. Utilisez **▶ près des onglets** pour vérifier l'affichage. La fonction **Enregistrer** permet une sauvegarde manuelle ; les paramètres de sauvegarde automatique (Auto-Save) et son délai peuvent être ajustés sous **Paramètres → Général**. Dans la section **Packs de widgets**, vous pouvez installer un pack local (`.wg.zip`) à partir de la version 0.1.80. La première interface (0.1) prend en charge des widgets texte validés dotés de propriétés ; les packs installés apparaissent sous forme d'un ensemble distinct dans la palette. Depuis la version 0.1.83, les images des widgets et des packs peuvent être des fichiers SVG ou PNG validés ; en l'absence d'image personnalisée, le symbole texte SVG intégré s'affiche. La suppression est bloquée si un widget issu d'un pack est utilisé dans un projet. À partir de la version 0.1.82, l'onglet **Outils** permet l'installation de packs locaux (`.tp.zip`). Le premier outil déclaratif affiche un aperçu et, après confirmation, modifie la couleur d'arrière-plan de la page active ; cette modification peut être annulée via la fonction **Annuler**. Les images des outils peuvent également être au format SVG ou PNG ; les boutons du Studio utilisent des symboles SVG.

**Paquets actuellement pris en charge :** fichiers locaux `.wg`/`.wg.zip` et `.tp`/`.tp.zip`, installation GitHub, catalogue communautaire et mises à jour compatibles proposées. Les mises à jour sont installées explicitement ; les dépôts GitHub arbitraires ne sont pas surveillés automatiquement. [Gestion des paquets](./widget-packages).

Dans le sélecteur de widgets situé sur la barre supérieure, vous pouvez sélectionner plusieurs widgets ou annuler la sélection. La barre d'actions propose les fonctions Couper, Copier, Coller, Dupliquer, Supprimer, ainsi que jusqu'à 50 niveaux d'annulation/rétablissement (Undo/Redo). Les dix actions d'alignement s'appliquent à plusieurs widgets standard sélectionnés ; le premier widget sélectionné sert de référence. Pour les paramètres **Largeur** et **Hauteur**, un appui long (environ 0,6 seconde) permet de saisir la valeur souhaitée en pixels.

L'environnement d'exécution (runtime) centre une page lorsqu'elle tient entièrement dans la fenêtre du navigateur. Pour les pages plus grandes, l'affichage commence en haut à gauche ; des barres de défilement horizontales et verticales permettent d'accéder à l'ensemble de la page, sans modifier les coordonnées des widgets.

## Sélection, copie et suppression de widgets {#widget-auswahl-kopieren-und-loschen}

À partir de la version **Studio 0.1.257**, les icônes de la barre d'outils correspondant à **Supprimer**, **Copier** et **Couper** s'activent dès qu'un widget est sélectionné. Si aucun widget n'est sélectionné, ces actions apparaissent grisées ; cela s'applique également lors d'un changement de page. La confirmation de suppression ainsi que la fonction « Annuler » restent disponibles.

![Liste de sélection de widgets avec dix entrées visibles](/images/grafik-visual-studio/widget-selector-ten.png)

Dans Studio **0.1.196**, la liste peut contenir dix entrées compactes. Si elle en contient davantage, il est possible de faire défiler le contenu ; les actions situées en haut et en bas restent visibles. Si le nombre d'entrées est inférieur, le menu est plus court. Sur les petits écrans, le nombre de lignes visibles s'adapte à la hauteur disponible.

Les lignes cochées sélectionnent les widgets correspondants sur l'espace de travail. La liste reste visible pendant cette opération ; les actions **Copier** et **Supprimer** s'appliquent à tous les widgets cochés.

![Déplacement groupé de plusieurs widgets collés](/images/grafik-visual-studio/multi-move.png)

Faites glisser l'un des widgets sélectionnés pour déplacer l'ensemble de la sélection, y compris après une opération de copier-coller. Les connexions et les points intermédiaires sélectionnés se déplacent également ; la présence de widgets verrouillés empêche le déplacement groupé. La fonction « Annuler » permet de revenir en arrière sur cette action.

![Confirmation de suppression avec option de masquage pendant cinq minutes](/images/grafik-visual-studio/delete-dialog.png)

Cliquez sur **Annuler** ou appuyez sur la touche Échap pour interrompre la suppression. La case à cocher permet de masquer les futures demandes de confirmation pendant cinq minutes au cours de la session d'édition actuelle. Les widgets supprimés peuvent toujours être récupérés via la fonction « Annuler ».

## Fichiers et sélection d'images {#dateien-und-bildauswahl}

![Recherche de fichiers sous le dossier racine de Studio](/images/grafik-visual-studio/files-search.png)

Le dossier racine est **/config/www/studio**. Studio tente de le créer automatiquement ; toute absence de droits d'écriture sera signalée. La sélection d'images pour les widgets utilise également ce dossier ; les chemins publics commencent par **/local/studio/**. La recherche prend en compte tous les sous-dossiers, ainsi que les noms de fichiers et les chemins d'accès, sans distinction entre majuscules et minuscules. Si le champ de recherche est vide, le dossier actuellement ouvert s'affiche à nouveau. Il est possible de sélectionner des images, y compris des fichiers GIF. La navigation vers le dossier parent reste limitée au périmètre de ce dossier racine.

## Langue de l'interface {#sprache-der-oberflache}

Accédez à **Paramètres → Général → Langue → Langue de l'application**, sélectionnez une option et cliquez sur **Enregistrer** :

| Sélection | Affichage |
| --- | --- |
| **Automatique (Home Assistant)** | Allemand si Home Assistant est configuré en allemand ; anglais pour toute autre langue. Si la langue de Home Assistant n'est pas détectable, la langue du navigateur est utilisée, avec la même logique de repli (allemand/anglais). |
| **Allemand** | L'interface reste en allemand. |
| **Anglais** | L'interface reste en anglais. |

Ce choix ne s'applique qu'au navigateur actuel et est conservé après un rechargement de la page. Les autres utilisateurs et navigateurs conservent leurs propres paramètres. La langue affecte les éléments de l'interface tels que les menus, les boîtes de dialogue, la palette de widgets. La langue projet/widget distincte contrôle les propriétés prises en charge ; les noms de projets et de widgets définis par l'utilisateur, ainsi que le contenu des widgets, ne sont pas traduits.

## Clavier et souris {#tastatur-und-maus}

| Action | Manipulation |
| --- | --- |
| Annuler | `Strg+Z` (macOS : `⌘+Z`) |
| Rétablir | `Strg+Y` ou `Strg+Umschalt+Z` (macOS : `⌘+Y` ou `⌘+Umschalt+Z`) |
| Ajouter ou retirer un widget d'une sélection multiple | Maintenir `Strg+Umschalt` enfoncé et cliquer sur le widget |
| Déplacer un point d'extrémité libre d'une connexion | Faire glisser le point avec la souris ; déplacer le point sélectionné par incréments de 1 pixel à l'aide des touches fléchées |
| Déplacer un point de ligne plus rapidement | Maintenir `Umschalt` tout en appuyant sur une touche fléchée : déplacement par incréments de 10 pixels |
| Détacher un point de ligne ancré | Maintenir `Strg` et faire glisser le point ; également possible en utilisant `Strg` combiné à une touche fléchée |
| Déplacer une ligne de connexion entière | Faire glisser une ligne libre ; pour une ligne ancrée, maintenir `Alt` et faire glisser. Les ancrages existants sont alors supprimés. Le déplacement des poignées de points individuels ne déplace pas une sélection multiple ; le glissement s'active après un déplacement de 6 px. |
| Insérer un point intermédiaire ou un point de regroupement | Cliquer sur la ligne, sélectionner « Point intermédiaire » ou « Point de regroupement » et valider par **OK** |

Les raccourcis pour « Annuler » et « Rétablir » s'appliquent lorsque le focus n'est pas placé dans un champ de saisie, une zone de texte ou un champ de sélection. Couper, Copier et Coller utilisent les boutons et, depuis 0.1.291, `Ctrl+X/C/V` (clavier allemand : `Strg+X/C/V`) ; les règles de focus décrites plus haut restent applicables.

## Lignes de connexion et points d'ancrage {#verbindungslinien-und-andockpunkte}

Activez les **points d'ancrage** dans les propriétés d'un widget cible. Pour les nouveaux widgets, tous les points sont désactivés. L'option **Tous les points** permet d'activer simultanément les douze positions ; des points individuels peuvent ensuite être ajustés. La case à cocher du groupe active ou désactive l'ensemble de la zone. Les extrémités d'une connexion SVG peuvent être déplacées vers des points actifs. Un point intermédiaire divise le tracé en segments supplémentaires ; seul un **point de connexion** (sammelpunkt) explicitement activé peut servir de point de raccordement pour d'autres lignes. Un simple croisement ne relie pas les lignes entre elles. Pour la représentation visuelle, plusieurs options sont disponibles, notamment : lignes, tracés en zigzag ou à points multiples, couleurs, épaisseur, pointes de flèches, animations et gestion de l'ordre d'empilement (z-index).

## Visibilité et filtres {#sichtbarkeit-und-filter}


Les sections **Général** et **Visibilité** sont présentes sur chaque widget et sont désactivées par défaut. La section « Général » comprend, entre autres, le nom, un commentaire, une classe CSS, un mot-clé de filtrage et une option de verrouillage. Le filtre de l'éditeur permet de masquer des widgets en fonction de ce mot-clé ou, au contraire, de n'afficher que les éléments correspondants. La visibilité dans la runtime dépend des états HA associés. La visibilité par groupe utilise l’identité Ingress connue ; les utilisateurs inconnus n’ont aucun groupe. Ce masquage ne remplace pas les autorisations HA.
