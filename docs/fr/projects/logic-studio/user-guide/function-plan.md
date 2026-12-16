# Plan fonctionnel

## Utilisation des entités, AVG et PLAUS · 0.1.160 {#usage-math}

**Utilisation des entités**, à côté de la recherche de projets, trouve les identifiants
HA complets dans les projets Studio, modifications non enregistrées comprises.
Les résultats indiquent projet, ligne ou chemin et extrait. Un clic sélectionne la
ligne JS/TS ou le bloc Blockly/plan fonctionnel. Les autres champs structurés affichent
leur chemin. La recherche n’enregistre rien et ne commande aucun appareil. Les commentaires
peuvent correspondre ; automatisations HA externes, tableaux de bord, fichiers template
non ouverts comme projets et identifiants construits dynamiquement ne sont pas entièrement
couverts. 500 résultats maximum.

**Arithmétique** comprend **AVG** et **PLAUS**, chacun avec 2–16 entrées de mesure.
Choisir leur nombre dans Propriétés ; DELTA ne compte pas comme entrée de mesure.

| Bloc / sortie | Signification |
|---|---|
| AVG.OUT | Moyenne arithmétique de toutes les entrées, pas une moyenne temporelle |
| PLAUS.MIN / MAX / AVG | Résultats des valeurs à distance strictement inférieure à DELTA d’au moins une autre entrée |
| PLAUS.ERR | TRUE si aucune paire ne correspond ; toutes les entrées sont alors utilisées |
| PLAUS.DELTA = 0 | Utiliser toutes les entrées, ERR = FALSE |

Exemple : -1.4, 2.8, 2.2 avec DELTA 3 → MIN 2.2, MAX 2.8, AVG 2.5, ERR FALSE.
1 et 4 avec DELTA 3 → AVG 2.5, ERR TRUE. ERR ne bloque pas automatiquement les sorties ;
le relier via NOT à STATE_OUT.EN si nécessaire. Nombres finis uniquement et DELTA ≥ 0.
Simulation, runtime et exports JavaScript/HA-YAML pris en charge. La simulation ne
commande aucun appareil. Vérifier cibles et autorisations WRITE avant utilisation.

Test réussi sur .193 avec HA 2026.12.2 : AVG 1.2 ; PLAUS avec DELTA 3 : 2.5 / ERR FALSE, avec 0.1 : 1.2 / ERR TRUE, avec 0 : 1.2 / ERR FALSE. La sortie YAML native HA a aussi été exécutée. Recherche et navigation vérifiées pour les schémas fonctionnels, Blockly et JavaScript non enregistré. Tests propres supprimés ; les 86 projets, cinq dossiers, fichiers YAML initiaux et autorisations restent inchangés. L’écriture des templates reste désactivée.

[ZIP / rapport de test 0.1.160](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.160) · [Guide détaillé DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/usage-math.md).

## Connexion HA partagée et disponibilité · 0.1.152 {#shared-ha}

L’application maintient une connexion WebSocket HA partagée, même sans projet actif. JavaScript, TypeScript, Blocks JS, les plans fonctionnels et la passerelle d’état des capteurs partagent états et contrôle de disponibilité. Les projets se connectent après HA `RUNNING` et l’instantané initial complet. **Au démarrage du projet** contrôle aussi les entités nécessaires ; les états absents, `unknown` et `unavailable` attendent, tandis que `off` et `0` sont valides.

Les projets restent isolés. Arrêter un projet ne ferme pas la connexion partagée. La reconnexion recharge états et abonnements ; les commandes non confirmées ne sont pas renvoyées automatiquement. Une action de démarrage réussie n’est pas exécutée une seconde fois.

Projets, identifiants, dossiers, options, autorisations et choix de démarrage automatique sont conservés. Le statut latéral existe en DE/EN/FR. Les requêtes REST ponctuelles restent inchangées ; les automatisations natives de Blocks A restent dans HA.

<!-- shared-ha-live-result -->
Vérifié avec la version finale 0.1.153 sur .193 sous HA 2026.12.2 : disponibilité HA partagée sans projet actif et après reconstruction de l’app. Tests locaux multiprocessus, démarrage, droits et reconnexion réussis ; projets, options et choix de démarrage automatique conservés.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

## État du capteur et démarrage du projet · 0.1.151 {#sensorzustand-start}

**Également vérifié sur .193 avec HA Core 2026.12.0 :** mise à jour après une nouvelle sauvegarde complète ; le cœur indique RUNNING. STATE_OUT écrit 33.25 W avec attributs conservés, HA_READY est vrai et PROJECT_START initialise de -1 à 33.25 après redémarrage de l’application. Les 81 projets existants, dossiers et options sont inchangés ; exemple ensuite arrêté, démarrage automatique désactivé.

**Vérifié avec succès sur .193 (04/12/2026) :** valeurs réelles `0.5` et `33.25 W`, attributs conservés, `HA_READY = true` et impulsion de démarrage unique. Après redémarrage de l’application, initialisation automatique de `-1` à `33.25`. Les 81 projets existants, dossiers et options sont inchangés. DE/EN/FR vérifiés ; exemple arrêté, démarrage automatique désactivé. 262 tests Node et 18 tests serveur réussis.

**0.1.151** ajoute **État du capteur** (`SENSOR_STATE`) à `STATE_OUT`. Choisir un `sensor.*` existant dans le sélecteur HA et relier une sortie numérique à `IN` (REAL, accepte aussi INT). `0.5`, `33.25`, les nombres négatifs et zéro sont conservés ; NaN/Infinity sont refusés. Les attributs existants restent intacts.

Le paquet active déjà `homeassistant_api`. Autoriser l’ID dans **WRITE – cibles individuelles**, ou utiliser une autorisation globale WRITE existante. READ seul ne suffit pas. Les entrées nécessitent READ ; WRITE inclut déjà la lecture de sa cible. Aucune autorisation EVENT/MQTT supplémentaire ni intégration de suppression n’est nécessaire. La sélection n’accorde aucun accès. L’application doit fonctionner et le capteur doit exister. Le changement d’état n’est pas une commande matérielle ; une intégration ou un redémarrage HA peut remplacer la valeur.

`STATE_OUT.EN` est BOOL, avec TRUE par défaut pour préserver les anciens plans. FALSE empêche l’écriture. **HA_READY** indique si le cœur est `RUNNING`, sans garantir la disponibilité de chaque appareil ; la simulation utilise sa valeur de démonstration. Son export YAML natif est refusé ; un hôte JavaScript fournit `isHAReady()`.

**PROJECT_START** émet une impulsion après RUNNING et disponibilité des entrées STATE_IN. Relier `Q → STATE_OUT.EN` et un calcul ou `CONST REAL 33.25 → IN`. L’impulsion n’est consommée qu’après confirmation des écritures. Une reconnexion ou un changement d’entrée ne la répète pas ; un redémarrage explicite du projet réinitialise. Sans connexion EN, la sortie reste continue. Les écritures attendent la confirmation ; les évaluations simultanées sont sérialisées, les sorties inchangées ignorées et les erreurs signalées.

Blocks JS **Au démarrage du projet** attend maintenant RUNNING et les états requis avant sa première condition, pendant au maximum 60 secondes puis signale une erreur. Les capteurs initialisés par ce bloc n’ont pas besoin d’une valeur préalable valide. Une initialisation Blockly partiellement exécutée n’est jamais répétée aveuglément. Blocks A conserve son déclencheur HA natif.

L’export YAML utilise le pont événementiel Studio existant : application active et WRITE requis ; l’événement ne confirme pas l’écriture de façon synchrone. L’export JavaScript nécessite `setSensorState(entity, value)` résolu après confirmation. L’export natif de PROJECT_START nécessite une automatisation ; la runtime/l’hôte JavaScript fournit le drapeau boot. Aucun identifiant secret dans l’export ; la simulation n’écrit pas dans HA.


## Nouveaux plans avec nom et dossier {#neue-funktionsplaene}

À partir de **0.1.133**, **Nouveau projet → Plan fonctionnel** ouvre les champs **Nom**, **Dossier** et un **ID** dérivé automatiquement à chaque création. Saisis un nom, choisis un dossier existant puis clique sur **Créer**.

Chaque nouveau plan commence vide. Plusieurs plans peuvent être modifiés, enregistrés et rouverts indépendamment. La création ne renvoie plus au premier plan existant. En cas d’identifiants identiques, un suffixe unique est ajouté. **Annuler** ne crée aucun plan.

Les plans, affectations de dossiers et réglages existants sont conservés. Les plans arrêtés peuvent être supprimés comme les autres projets. Le test HA a enregistré deux nouveaux plans dans des dossiers distincts et les a retrouvés après rechargement ; le plan existant a conservé ses quatre blocs et deux connexions.

## Inverser un signal dans le plan fonctionnel

### 1. Ouvrir le plan et ajouter les blocs

Ouvre le plan fonctionnel dans l’arborescence. Cherche successivement `STATE_IN`, `NOT` et `STATE_OUT` dans la palette et clique sur chacun pour l’ajouter. Déplace les blocs par leur en-tête pour les placer de gauche à droite dans cet ordre.

### 2. Configurer l’entrée

Ouvre les propriétés de `STATE_IN` avec l’icône en forme de roue dentée. Saisis l’identifiant de ton capteur ou de ton entrée de test. La démo utilise `binary_sensor.bewegung`. Sélectionne le type `BOOL` et la valeur de démonstration `TRUE`.

### 3. Configurer la sortie

Dans les propriétés de `STATE_OUT`, saisis un identifiant de cible adapté. La démo utilise `light.flur`. Laisse le mode de sortie sur `BOOL`. Un signal booléen vaut `TRUE` ou `FALSE`.

### 4. Relier les broches

Glisse de la broche ronde **Q** de `STATE_IN` vers **IN** sur `NOT`. Relie ensuite **OUT** de `NOT` à **IN** sur `STATE_OUT`. Le canevas doit afficher trois blocs et deux connexions.

### 5. Lancer la simulation

Clique sur **Simuler**, l’icône en forme de fiole. L’entrée affiche `Demo: true`. Le bloc `NOT` inverse cette valeur et `STATE_OUT` affiche `Demo: false`. La simulation utilise des valeurs de démonstration et laisse la lampe réelle intacte.

### 6. Tester l’autre valeur

Règle la valeur de démonstration sur `FALSE`, puis simule à nouveau. La sortie doit afficher `true`. Le bouton de réinitialisation efface l’état de la simulation. Enregistre le projet pour conserver le plan.

[![Plan fonctionnel avec STATE_IN, NOT et STATE_OUT. L’entrée simulée est vraie et la sortie est fausse.](/images/logic-studio/user-guide/function-plan-walkthrough-fr.jpg)](/images/logic-studio/user-guide/function-plan-walkthrough-fr.jpg)

Si une liaison est refusée, vérifie les types des broches. S’il manque un identifiant d’entité, vérifie les propriétés de l’entrée et de la sortie. Utilise le bouton de simulation pour cet exercice. **Play** dans la barre du projet lance le moteur d’exécution.

## Fonctions

### Canevas

Déplace et relie les blocs. Utilise le zoom ou ajuste la vue à tout le plan.

### Paramètres

Sélectionne un bloc pour régler la durée d’une minuterie ou la cible d’un compteur.

### Liaisons HA

Choisis une entité pour le signal et une action HA autorisée pour la sortie.

### Simulation

Bascule les entrées simulées et observe les valeurs aux broches.

### Point d’arrêt et pas à pas

Mets la simulation en pause et avance d’un cycle pour examiner les valeurs.

### Disposition et épinglage

Organise le plan tout en conservant la position des blocs épinglés.

### Play et diagnostic en direct

Lance le plan enregistré et examine les valeurs et les erreurs.

### Compteurs et mémoires persistants

Active la sauvegarde pour conserver leurs valeurs après un redémarrage. Une modification du plan peut les réinitialiser.

## En cas de problème

Si une liaison est refusée, compare les types des broches.
