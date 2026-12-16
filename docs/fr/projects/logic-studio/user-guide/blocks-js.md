# Blocks JS

## Arrêt de projet, minuteurs variables et import JSON · 0.1.161 {#lifecycle-import}

Dans **Délais**, **Pause en ms** et **Durée** complètent les champs fixes. **Durée** convertit les nombres depuis ms/s/min. L’import reconnaît aussi les noms de variables Blockly déclarées dans les champs temporels ioBroker. Noms inconnus et code arbitraire restent non exécutables pour vérification manuelle ; aucun code de champ texte n’est évalué. Les fonctions personnalisées attendent aussi correctement la pause dynamique.

Arrêt et redémarrage attendent la sortie du processus isolé ; résultats et reconnexions tardifs ne peuvent pas poursuivre une nouvelle exécution. L’arrêt n’annule pas les commandes déjà envoyées à HA. Délais et intervalles Blockly variables sont importés correctement. Pause et minuteurs : millisecondes entières (0–2147483647, intervalle positif) ; convertir explicitement les états textuels numériques. Cadence réelle minimale de 50 ms ; simulation en temps virtuel.

Les points JSON apparaissent comme `JSON → input_text`, sans inventer un type d’assistant HA. JSON initial valide compacté à 255 caractères et 20 niveaux maximum. Valeur invalide, absente ou trop grande : création automatique bloquée. Pour davantage de données, utiliser MQTT/attributs ou stockage externe. Sérialiser explicitement les objets avant écriture et analyser le texte lu si nécessaire. Aucune conversion automatique de toutes les commandes suivantes ni extension d’autorisations ; projets et ID conservés.

Test réussi sur .193 avec HA 2026.12.2 : arrêt/redémarrage a empêché l’ancienne écriture ; la nouvelle exécution a écrit 75 une fois après une pause calculée et est restée à 75 après l’ancienne échéance. Blockly a journalisé PAUSE_OK, TIMEOUT_OK et INTERVAL_OK. Assistant texte JSON compact créé, deux références associées et même texte lu en direct ; valeurs invalides ou trop grandes bloquées. Objets de test supprimés, contrôle HA final réussi. Les 86 projets, cinq dossiers, fichiers YAML initiaux et options restent inchangés ; écriture des templates désactivée. 309 tests Node, 74 tests Python et CI conteneur réussis.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/lifecycle-import.md) · [ZIP 0.1.161](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.161).

## Connexion HA partagée et disponibilité · 0.1.152 {#shared-ha}

L’application maintient une connexion WebSocket HA partagée, même sans projet actif. JavaScript, TypeScript, Blocks JS, les plans fonctionnels et la passerelle d’état des capteurs partagent états et contrôle de disponibilité. Les projets se connectent après HA `RUNNING` et l’instantané initial complet. **Au démarrage du projet** contrôle aussi les entités nécessaires ; les états absents, `unknown` et `unavailable` attendent, tandis que `off` et `0` sont valides.

Les projets restent isolés. Arrêter un projet ne ferme pas la connexion partagée. La reconnexion recharge états et abonnements ; les commandes non confirmées ne sont pas renvoyées automatiquement. Une action de démarrage réussie n’est pas exécutée une seconde fois.

Projets, identifiants, dossiers, options, autorisations et choix de démarrage automatique sont conservés. Le statut latéral existe en DE/EN/FR. Les requêtes REST ponctuelles restent inchangées ; les automatisations natives de Blocks A restent dans HA.

<!-- shared-ha-live-result -->
Vérifié avec la version finale 0.1.153 sur .193 sous HA 2026.12.2 : disponibilité HA partagée sans projet actif et après reconstruction de l’app. Tests locaux multiprocessus, démarrage, droits et reconnexion réussis ; projets, options et choix de démarrage automatique conservés.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

## État du capteur et démarrage du projet · 0.1.151 {#startup-ready}

**Également vérifié sur .193 avec HA Core 2026.12.0 :** mise à jour après une nouvelle sauvegarde complète ; le cœur indique RUNNING. STATE_OUT écrit 33.25 W avec attributs conservés, HA_READY est vrai et PROJECT_START initialise de -1 à 33.25 après redémarrage de l’application. Les 81 projets existants, dossiers et options sont inchangés ; exemple ensuite arrêté, démarrage automatique désactivé.

**Vérifié avec succès sur .193 (04/12/2026) :** valeurs réelles `0.5` et `33.25 W`, attributs conservés, `HA_READY = true` et impulsion de démarrage unique. Après redémarrage de l’application, initialisation automatique de `-1` à `33.25`. Les 81 projets existants, dossiers et options sont inchangés. DE/EN/FR vérifiés ; exemple arrêté, démarrage automatique désactivé. 262 tests Node et 18 tests serveur réussis.

**Au démarrage du projet** attend HA `RUNNING` et les états requis avant sa première condition, pendant au maximum 60 secondes. Les capteurs initialisés par ce bloc n’ont pas besoin d’une valeur préalable valide. Le bloc s’exécute ensuite une fois de haut en bas, en attendant les confirmations. Les délais dépassés et écritures refusées sont des erreurs. Un démarrage partiellement exécuté n’est jamais répété aveuglément.

[STATE_OUT / HA_READY / PROJECT_START](./function-plan#sensorzustand-start).


## Import ioBroker et arborescence des points · 0.1.150 {#import-datenpunktbaum}

**Vérifié avec succès sur .193 (02/12/2026) :** assistant créé avec 33.25, références associées ensemble, sélection HA et annulation unique vérifiées. L’exécution réelle ne lance que le bloc debug actif. Associations et blocs désactivés conservés après rechargement. Les 80 projets existants, dossiers et options restent identiques ; exemple arrêté sans démarrage automatique. 255 tests Node et 18 tests serveur réussis.

Depuis **0.1.150**, Blocks JS accepte le XML d’un espace Blockly, un bloc exporté seul, les fichiers JavaScript contenant les données Blockly et les objets de scripts ioBroker JSON, y compris les listes et les objets indexés par `script.js.*`. Choisir explicitement un script si plusieurs scripts Blockly sont présents. Limites : 1 Mo et 100 scripts par fichier. Le JavaScript seul n’est jamais exécuté ni converti en blocs ; les archives ZIP ne sont pas importées.

Activer le **mode expert** dans le menu du projet. Ouvrir les outils experts pour coller un export ioBroker ou importer des blocs, puis vérifier l’import. Les blocs désactivés des anciennes et nouvelles versions Blockly restent désactivés ; repliage, commentaires et données des blocs sont conservés. Vérifier les blocs non pris en charge et les associations manquantes. L’import crée un nouveau brouillon sans écraser les projets existants.

Ouvrir **Points de données virtuels · Arborescence** dans la vérification d’import ou **Points de données virtuels** près de **ID d’entité** dans Blocks JS. L’arbre couvre les ID importés `0_userdata.0.*` et `javascript.<instance>.*` : nom, type reconnu, valeur HA actuelle et entité associée. La valeur initiale est distincte de la valeur actuelle. Les variables de projet et les nouveaux points définis dans Studio ne font pas partie de cet arbre d’import.

- Rechercher par nom, ID d’origine ou entité HA ; développer/replier les branches individuellement ou toutes ensemble. Le filtre des associations manquantes inclut les cibles contradictoires ou incompatibles.
- **Associer** ouvre la sélection d’entités HA avec les types compatibles. Toutes les références au même ID sont modifiées ensemble, en une étape d’annulation. **Enregistrer** le projet pour conserver l’association.
- **Créer un assistant** nécessite un administrateur HA et une définition `create` prise en charge. Vérifier le nom et confirmer explicitement. Booléen → `input_boolean`, nombre → `input_number`, texte → `input_text` ; valeur initiale fixe appliquée une fois. Associer manuellement les définitions calculées/ambiguës.
- Les assistants HA créés restent après fermeture/annulation du dialogue. Sans connexion HA, valeurs actuelles et création sont indisponibles. **Actualiser** recharge l’affichage. Les autorisations READ/WRITE restent inchangées ; les vérifier avant le démarrage.

[ZIP / Changelog 0.1.150](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.150).

## Variables du projet et fonctions · 0.1.149 {#projektvariablen-funktionen}

Depuis **0.1.149**, les propositions 15 et 16 sont terminées.

**Vérifié avec succès sur .193 (02.12.2026) :** 33.25 restauré après un véritable redémarrage de l’app, variable volatile remise à 0. Appel de fonction nommé et expressions natives HA/Jinja corrects. Les 79 projets existants, dossiers et options sont inchangés ; exemple arrêté sans démarrage automatique. 239 tests Node et 18 tests serveur réussis. Aucune commande physique ni écriture d’état HA.

**Variables → Charger / définir une variable du projet, enregistrer, lire.** Nom tel que `compteur` : 48 caractères ASCII maximum, première lettre minuscule. Les variables Blockly ordinaires ne sont pas sauvegardées automatiquement.

**Blocks JS :** charger/définir avant lecture ou écriture. Nombres finis, décimales incluses, textes, booléens et null. Option persistante : conservation après redémarrage du projet/de l’app ; valeur initiale seulement pour un nouveau nom. Sans cette option : nouveau départ à chaque exécution. Sans assistant HA, entité ou autorisation supplémentaire. 64 noms par projet, textes de 4096 caractères et document de 64 KiB maximum. Écritures confirmées dans l’ordre ; la lecture suivante voit la valeur confirmée. Nouveau nom de clé ou copie du projet : stockage indépendant ; renommer le projet conserve le stockage si son identifiant reste identique. Export/import : blocs et valeurs initiales uniquement, sans valeurs d’exécution enregistrées. Ne pas enregistrer de secrets. Exemple JS/TS ci-dessus.

**Blocks A :** choisir un assistant `input_text` existant via le sélecteur HA. Un assistant par valeur/projet indépendant, longueur maximale 255, sans YAML `initial` pour restauration HA. Charger lit le JSON et définit la variable locale ; assistant vide/invalide : valeur initiale fournie. Enregistrer écrit le JSON ; recharger ensuite pour actualiser la variable locale. Les guillemets JSON comptent dans la limite. Aucun assistant créé automatiquement ; accès requis pour l’automatisation HA exportée.

**Fonctions :** blocs Blockly natifs de définition/appel : modifier le nom, ajouter les entrées nommées via engrenage, lire les paramètres avec les blocs de variable et connecter le retour. Appels proposés dans la même catégorie avec arguments nommés. Blocks JS : actions et appels asynchrones attendus, y compris sauvegarde de variables dans les fonctions. Blocks A : développement en Jinja natif, sans actions ni récursion pour les fonctions de valeur, huit paramètres ASCII distincts maximum. Fonctions d’action sans retour conservées. Définitions propres au projet ; bibliothèques de scripts partagées également disponibles en JS/TS.

```javascript
await ha.defineVariable('counter', 0, true);
await ha.setVariable('counter', Number(ha.getVariable('counter')) + 0.5);
log(ha.getVariable('counter'));
```

[234 Blocks JS / 193 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.149](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.149).

## Listes d’entités et température de couleur · 0.1.148 {#listen-farbtemperatur}

**Vérifié avec succès sur .193 (02.12.2026) :** 222 tests Node et 18 tests serveur, exécutions JS/Blocks JS réelles, sélecteurs HA de zones/appareils/étiquettes et sorties natives Blocks A/Jinja. Sauvegarde complète préalable ; options inchangées et projets existants conservés. Exemples arrêtés, démarrage automatique désactivé. Aucune commande physique ni écriture de capteur.

```javascript
const lamps = await ha.entitiesBy('area', 'wohnzimmer', 'light');
log(lamps.join(', '));
log(ha.temperatureConvert(4000)); // 250 Mired
log(ha.temperatureClamp(7000, 2000, 6500)); // 6500 Kelvin
```

Depuis **0.1.148** : **Listes → Liste d’entités de zone / appareil / étiquette**. Choisir l’ID dans le sélecteur HA. Domaine vide = tous ; exemples : `light`, `sensor`, `switch`. Résultat trié sans doublons ; aucun résultat = `[]`. L’affectation est interrogée à l’exécution ; utiliser un déclencheur pour les changements suivants. Étiquettes directement sur les entités uniquement (`label_entities`), sans héritage depuis les appareils/zones.

Blocks JS filtre selon READ, y compris les cibles WRITE existantes. Plus de 100 résultats autorisés : erreur ; restreindre le domaine ou les autorisations. Aucun droit d’écriture ajouté. Requête asynchrone ; les étapes suivantes attendent. Blocks A génère du Jinja selon les droits de l’automatisation HA, sans les listes d’autorisation Studio. Résultat compatible avec les blocs de liste/boucle. Le bloc séquentiel existant conserve sa sélection fixe.

**Couleur → Température de couleur :** Kelvin ↔ Mired = `1000000 / valeur`, sans arrondi. Limiter renvoie des Kelvin entiers arrondis entre min/max entiers inclusifs ; .5 arrondi vers le haut. Valeurs 1–1000000 ; rejet des textes, booléens, zéro et nombres non finis. Sans couleur RGB ni commande physique. HA utilise `color_temp_kelvin` ; lire les limites par les attributs `min_color_temp_kelvin` et `max_color_temp_kelvin`. Exemples JS/TS ci-dessus.

Simulation avec ID `demo` : zone = `light.flur`, `binary_sensor.bewegung` ; appareil = `sensor.demo_temperature` ; étiquette = `light.flur`. Autres ID : listes simulées vides. Les affectations réelles nécessitent l’exécution HA. Projets, options et démarrage automatique existants conservés.

Sources: [HA area_entities](https://www.home-assistant.io/template-functions/area_entities/) · [HA label_entities](https://www.home-assistant.io/template-functions/label_entities/) · [HA light action](https://www.home-assistant.io/actions/light.turn_on/).

[231 Blocks JS / 185 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.148](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.148).

## Modèles de texte avec valeurs nommées · 0.1.147 {#textvorlagen}

Depuis **0.1.147** : **Texte → Modèle de texte** dans Blocks A et Blocks JS. Exemple : `Puissance {puissance} W` avec `puissance = 33.25` donne `Puissance 33.25 W`.

1. Saisir le modèle et donner à chaque entrée un nom unique sans accolades.
2. Connecter un nombre, un texte ou une valeur d’entité. **État de l’entité** conserve `on`/`off` ; **Valeur de l’entité** les convertit en vrai/faux.
3. Ajouter, supprimer ou réordonner les valeurs via l’**engrenage**. Le nom reste associé à sa valeur connectée. Noms sensibles à la casse : A–Z/a–z, chiffres et souligné, sans chiffre initial ; au plus 64 caractères. Doublons refusés lors de la génération.
4. Les noms absents restent visibles sous la forme `{name}`. `null`/`undefined` donnent du texte vide ; zéro reste `0`, les booléens deviennent `false`/`true`. Un paramètre peut se répéter. Le texte inséré n’est jamais réinterprété comme modèle.
5. <code v-pre>{{</code> et <code v-pre>}}</code> donnent des accolades littérales : <code v-pre>{{puissance}}</code> donne `{puissance}`. Aucune exécution Jinja/JavaScript depuis le texte. Formater ou arrondir les valeurs avec les blocs existants au préalable.

**Blocks JS et JS/TS :** `ha.templateText('Puissance {w} W, état {s}', {w: 33.25, s: 'on'})`. Au plus 32 valeurs, 8192 caractères de modèle et 32768 caractères de résultat. Texte, nombres finis, booléens et null/undefined acceptés ; objets/listes, accesseurs et noms d’objet réservés refusés. Seules les propriétés propres nommées sont lues. Cette opération textuelle ne nécessite ni connexion HA ni autorisation ; les lecteurs d’entités connectés conservent leurs contrôles READ.

**Blocks A :** exporte des expressions HA/Jinja natives pour texte, nombres, booléens et null. Sans intégration supplémentaire ni moteur Studio actif. Conversion selon les règles HA/Jinja ; les limites de résultat ci-dessus concernent JS/TS. Évaluation lorsque le bloc est atteint ; utiliser un déclencheur pour les changements ultérieurs. Projets et options existants conservés.

[DE/EN/FR](../#textvorlagen) · [226 Blocks JS / 180 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.147](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.147).

**Vérifié sur .193, 2 décembre 2026 :** Mise à jour après sauvegardes complètes HA et app/options. Exécutions JS et Blocks JS réelles : 33.25, on, false, null, paramètres répétés/absents et accolades littérales confirmés. Engrenage natif ouvert avec trois entrées ; noms et valeurs conservés après sauvegarde/rechargement. Sortie native Blocks A rendue avec succès via HA/Jinja. Les 73 projets précédents et les options sont conservés ; exemples arrêtés, sans démarrage automatique. Aucune commande d’appareil ni écriture d’état HA. 209 tests Node et 18 tests serveur, contrôles GitHub avec image Docker réussis.

## Calculer les mesures · 0.1.146 {#messwerte}

**Blocks JS → Mathématiques** propose trois blocs de valeur et **Réinitialiser la série de calcul**. Chaque série possède un nom ; noms et types de calcul restent indépendants. Au plus 32 séries par projet, noms de 1 à 128 caractères. Réinitialiser avant de modifier les options d’une série existante. Tout recommence au redémarrage du projet ou de l’app. Sans création automatique de capteur, persistance ni statistiques HA ; projets et autorisations existants conservés. Blocks A garde ses fonctions HA natives.

- **Moyenne glissante :** 1 à 1000 dernières valeurs numériques valides ; au début, toutes les mesures disponibles. Chaque appel ajoute une mesure ; les appels répétés avec la même valeur comptent plusieurs fois. Non pondérée dans le temps. Fenêtre de 3 : 10, 20, 30, 40 donne 10, 15, 20, 30.
- **Différence de compteur :** relevé actuel moins précédent relevé valide non négatif, dans la même unité. Première mesure 0. En cas de baisse, choisir **renvoyer 0**, **compter le nouveau relevé** ou **différence négative**. Le nouveau relevé devient ensuite la référence. Exemple 100 → 105 → 2 : 0, 5 puis, selon le mode, 0 / 2 / −103. Les mesures invalides conservent la référence ; la différence suivante peut inclure la période intermédiaire. Aucune détection automatique du débordement d’un compteur.
- **Énergie depuis la puissance · kWh :** intègre les W sur le temps écoulé entre appels. `kWh = W × millisecondes / 3 600 000 000`. **Gauche** utilise la puissance précédente ; **trapèzes** fait la moyenne des deux mesures. Première mesure 0 ; le total représente l’énergie depuis le début de la série. Par défaut : intervalle maximal de 300 secondes, puissance positive uniquement. Intervalle réglable de 0,001 à 86 400 secondes. Le mode positif limite les mesures négatives à 0 ; le mode signé permet une énergie nette négative. La méthode est une approximation à partir des mesures.
- **Réinitialiser :** efface uniquement les séries internes de moyenne, compteur et énergie de ce nom. Aucune entité HA ni historique supprimé.

Nombres et états numériques avec point décimal acceptés ; `unknown`, `unavailable`, texte vide, booléens et nombres invalides donnent `null`. Moyenne/compteur conservent leurs mesures précédentes. L’énergie conserve le total mais abandonne la référence temporelle ; la prochaine mesure valide commence un nouvel intervalle. Un grand intervalle ou une horloge reculant n’ajoute aucune énergie et établit une nouvelle référence. Un horodatage identique est ignoré. Une déconnexion HA abandonne aussi la référence énergétique ; aucune énergie n’est ajoutée pour la durée de l’interruption.

Les blocs calculent lorsqu’ils sont atteints. Utiliser un déclencheur de changement ou une minuterie régulière, avec un intervalle inférieur à la limite. Connecter directement **État de l’entité** pour reconnaître les états HA invalides ; une conversion préalable en 0 peut perdre cette information. Les calculs purs n’exigent aucune nouvelle autorisation ; lecture et sortie nécessitent toujours READ/WRITE. Les blocs de capteur/point de données existants peuvent publier les résultats. Un compteur persistant et le tableau de bord énergétique HA demandent aussi des métadonnées et une restauration adaptées ; ce calcul ne les fournit pas automatiquement.

### JS / TS

```js
log(ha.movingAverage('temperature', 20, 3)); // 20
log(ha.movingAverage('temperature', 22, 3)); // 21
log(ha.counterDelta('meter', 100));         // 0
log(ha.counterDelta('meter', 101.5));       // 1.5

// Deterministic time example: 1000 W for one hour = 1 kWh.
// Without explicit timestamps, the current runtime clock is used.
const options = {method: 'left', maxGapMs: 3600000, positiveOnly: true};
log(ha.energyFromPower('energy', 1000, options, 0));       // 0
log(ha.energyFromPower('energy', 1000, options, 3600000)); // 1
ha.resetCalculation('energy');
```

**Vérifié :** 198 tests Node et 18 tests serveur, générateur réel, QuickJS JS/TS, mesures valides/invalides, intervalles, modes de baisse, limites des options et référence énergétique après reconnexion HA réussis. Contrôles GitHub avec construction Docker réussis. **Sur .193, le 2 décembre 2026 :** Après sauvegarde HA complète et sauvegarde des sources/options, moyennes 10/15/20/30, baisses de compteur 0/2/−103, gauche 1 kWh et trapèzes 1.5 kWh, mesure invalide, réinitialisation et horloge réelle confirmées. Les mesures HA de test existantes 1.25/2.25 donnent 1.75, sans écriture. L’exécution Blocks JS réelle confirme les quatre blocs et l’énergie sur une seconde. Noms, méthodes, signe et intervalle de 12.125 s conservés après rechargement. Les 71 projets précédents et les options sont inchangés ; deux nouveaux exemples arrêtés, sans démarrage automatique. Aucune action sur un appareil exécutée.

[225 Blocks JS / 179 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.146](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.146).

## Listes d’entités séquentielles · 0.1.145 {#entitaetenliste}

Blocks JS : **Boucles → Traiter les entités une par une**. Sélectionner 1 à 100 cibles avec la recherche HA. Les doublons sont traités une seule fois dans l’ordre choisi. La liste est un instantané ; les ajouts ultérieurs sont exclus.

Connecter les actions dans **pour chaque entité**. **Entité actuelle de la liste** fournit l’ID, par exemple comme cible de **Actions → Action HA avec une valeur d’entité**. Les données facultatives sont un objet, par exemple `{brightness: 80}` pour `light.turn_on`. Domaine et service doivent correspondre à la cible. WRITE reste requis ; les blocs de lecture nécessitent READ. La boucle elle-même ne lit aucun état.

**Pause entre les entrées** : 0 à 3600 secondes, décimales comprises. Uniquement entre entrées, jamais avant la première ni après la dernière. Chaque action et branche d’erreur est attendue ; les blocs suivants attendent la fin de la boucle. **En cas d’erreur** s’exécute d’abord ; **Erreur de liste · texte** y fournit le message. **arrêter** est le mode par défaut ; **continuer** passe à l’entrée suivante après la branche d’erreur et la pause. Une erreur dans cette branche arrête toujours la boucle. Aucune nouvelle tentative ni reprise automatique après reconnexion. L’arrêt ne peut pas annuler une action déjà transmise à HA.

Le nouveau bloc **Action HA avec une valeur d’entité** transmet les refus à la branche d’erreur. Les blocs existants conservent leur politique d’erreur ; une erreur fatale peut arrêter tout le projet. Les valeurs de contexte appartiennent à la boucle englobante la plus proche ; le texte d’erreur est limité à sa branche d’erreur. Au plus quatre boucles actives, imbriquées comprises. Aucune persistance après redémarrage du projet ou de l’app. Blocks A conserve ses répétitions HA natives.

JS/TS: `await ha.forEachEntity(ids, async (id, index) => { await ha.callEntityAction('light.turn_on', id); }, {pauseMs: 250, errorMode: 'continue', onError: async (error, id, index) => log(id + ': ' + error)})`.

L’index commence à 1 ; le résultat `{processed, failed}` compte les entrées réussies et échouées.

**Vérifié :** 180 tests Node et 18 tests serveur, générateur réel, QuickJS JS/TS, ordre, pause, branches d’erreur, autorisations, déconnexion et sauvegarde/rechargement DE/EN/FR réussis. Contrôles GitHub avec construction Docker réussis. **Sur .193, le 2 décembre 2026 :** Après sauvegarde HA complète et sauvegarde séparée des sources/options, capteurs propres réglés sur 1.25/2.25 ; pause d’au moins 250 ms, doublon traité une fois, poursuite et arrêt par défaut confirmés. Exécution Blocks JS réelle avec sélection multiple HA : deux branches d’erreur puis fin ; le mode arrêt n’atteint pas la deuxième cible. Sélection, pause et mode conservés après rechargement. Les 69 projets existants et les options sont inchangés ; deux nouveaux exemples arrêtés, sans démarrage automatique. Aucune action sur un appareil exécutée.

[221 Blocks JS / 179 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.145](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.145).

## Vérifier plusieurs entités · 0.1.144 {#entitaetengruppe}

**Blocks JS → Logique → Vérifier des entités** : sélectionner plusieurs entités avec la recherche HA puis appliquer la sélection. Choisir **toutes**, **au moins une** ou **aucune**, puis saisir le texte d’état exact, par exemple `on`, `off` ou `halb`. Le résultat est vrai/faux et se connecte à un bloc si. Pour deux cibles : toutes deux `on` → toutes est vrai ; une seule `on` → au moins une est vrai ; toutes deux `off` → aucune est vrai.

1 à 100 entités ; les identifiants en double sont regroupés. Les sélections vides/invalides sont refusées. Si une entité sélectionnée est absente ou `unknown`/`unavailable`, **les trois modes renvoient faux**, y compris aucune. READ requis pour chaque cible. Lecture seule, aucune commande d’appareil ni nouvelle autorisation. Vérifie à cet instant ; utiliser un déclencheur pour les changements suivants. Le texte d’état `on`/`off` n’est pas converti en vrai/faux ici ; la comparaison respecte la casse.

JS/TS : `ha.entitiesMatch(['switch.a', 'switch.b'], 'on', 'all')`. Modes : `all` (par défaut), `any`, `none`. Blocks A conserve ses conditions natives avec ET/OU/NON ; le nouveau bloc appartient à Blocks JS. **166 tests Node et 18 tests serveur** réussis, avec le générateur réel, QuickJS JS/TS, les contrôles READ de chaque cible et la sauvegarde/relecture DE/EN/FR. [Catalogue des blocs](../block-catalog) avec 217 Blocks JS et 179 Blocks A · [ZIP / historique 0.1.144](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.144).

**Vérifié sur .193, le 2 décembre 2026 :** Mise à jour après sauvegarde HA complète et sauvegarde séparée de l’app et des options. Moteur Blocks JS réel avec deux capteurs virtuels propres : all/any/none pour on/off donne `false / true / false`. JavaScript vérifie les deux on, les deux halb et unknown. Sélection multiple HA et mode conservés après sauvegarde/rechargement. Les 67 projets précédents et les options sont inchangés ; deux nouveaux exemples arrêtés, sans démarrage automatique. Aucune commande d’appareil.

## Lire un chemin JSON · 0.1.143 {#json-pfad}

Dans **Objet → Lire un chemin JSON**, connecter l’objet, saisir le chemin et connecter le remplacement. `daten.solar.leistung` lit une clé imbriquée, `appareils[0].valeur` une valeur du premier élément. Les indices commencent à 0. Un chemin ou objet intermédiaire absent renvoie le remplacement, ou `null` si omis. Les valeurs existantes `null`, `false`, `0` et texte vide restent inchangées. Convertir d’abord le texte JSON en objet.

JS/TS : `ha.jsonPath({appareils:[{valeur:33.25}]}, 'appareils[0].valeur', 0)` renvoie `33.25`. Clés propres et indices non négatifs uniquement ; aucun joker, appel de fonction, clé héritée ni appel d’accesseur. Clés `__proto__`, `prototype`, `constructor` exclues. Maximum 512 caractères et 64 segments. L’accès ne modifie pas les données et ne nécessite aucune connexion HA ni autorisation supplémentaire. Blocks A conserve ses blocs natifs objet/Jinja.

Les **216 blocs Blocks JS et 179 blocs Blocks A** figurent aussi dans les tableaux image/fonction de l’entrée dédiée **[Catalogue des blocs](../block-catalog)**. Descriptions précisées ; 158 tests Node et 18 tests serveur réussis, avec générateur réel, QuickJS JS/TS et conservation DE/EN/FR. [Version 0.1.143](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.143).

**Test réel .193, 2 décembre 2026 :** mise à jour depuis le ZIP publié après sauvegarde. Simulation et moteur JavaScript réel renvoient `[33.25,0.5,99,0,false,"",null]`. Image et fonction du bloc vérifiées dans le catalogue HA. Les 66 projets antérieurs et options conservés ; exemple arrêté, sans démarrage automatique. Aucune entité HA lue ou modifiée. Générateur Blockly/JS/TS testés localement ; construction Docker GitHub réussie.

## Catalogue des blocs · 0.1.142 {#bausteinuebersicht}

Ouvrir **Catalogue des blocs** à côté des projets. **Blocks JS** contient 215 blocs, **Blocks A** 179. Catégorie et recherche filtrent noms, fonctions et identifiants techniques. Jusqu’à 24 résultats par page ; utiliser Précédent/Suivant. Réinitialiser efface catégorie et recherche.

Chaque entrée contient l’image produite à partir des définitions Blockly actuelles, la fonction et le type valeur/instruction/déclencheur. L’explication de l’engrenage décrit les entrées ou branches configurables. Cliquer pour agrandir une image. Fermer ou Échap quitte l’agrandissement ; le bouton Fermer supérieur quitte la référence. DE/EN/FR ne change que la langue du catalogue.

L’éditeur et les brouillons non enregistrés sont conservés. Aucune lecture HA, action exécutée ni modification de projet enregistrée. Les exemples utilisent des identifiants de démonstration. Les blocs d’import/compatibilité sont regroupés séparément et nécessitent des correspondances HA vérifiées ; CallMeBot nécessite sa configuration. **Valeur de l’entité** convertit on/off en vrai/faux ; **État de l’entité** renvoie le texte on/off inchangé.

Localement : **150 tests Node et 18 tests serveur** réussis ; toutes les **394 images de blocs** chargées dans le navigateur. [Version avec ZIP et journal des modifications](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.142).

**Vérifié sur .193 le 1er décembre 2026 :** mise à jour depuis le ZIP publié après sauvegarde ; toutes les 394 images, recherche, catégories, DE/EN/FR et agrandissement réussis. Brouillon non enregistré conservé, puis abandonné. Les 66 projets enregistrés et les options restent inchangés. Aucun projet démarré ni action HA exécutée ; contrôles GitHub avec construction Docker réussis.

## Données de projet, réponses et calendriers · 0.1.141 {#projekt-daten-antworten-kalender}

Les huit nouveaux blocs concernent **Blocks JS**, avec les mêmes API en **JS/TS**.
Blocks A conserve ses fonctions HA natives. Projets, options et autorisations
existants ne sont ni migrés ni élargis automatiquement.

### Système : points de données virtuels

**Définir un point virtuel** accepte une clé technique, un nom, un type
**Nombre / Texte / Booléen**, une unité et une valeur initiale. Unité uniquement
pour les nombres. Relier un bloc de valeur du type correspondant. **Conserver
la valeur** est activé par défaut. Utiliser ensuite **Définir la valeur**,
**Valeur du point** et **Entité HA du point**. Définition et écriture attendent
la confirmation ; les blocs suivants lisent la valeur confirmée. Décimales conservées.

Chaque utilisateur et projet dispose de son espace :
`sensor.logic_studio_<identifiant-projet>_<clé>`. WRITE requis pour cette entité ;
un refus indique son identifiant. Aucun capteur appartenant à un tiers n’est
écrasé. Maximum 32 points par projet, quatre requêtes simultanées ; texte limité
à 255 caractères. Clés : lettres minuscules, chiffres et soulignements, une
lettre au début, 48 caractères maximum.

Les valeurs persistantes sont enregistrées atomiquement dans les **données de
l’app**, séparées par utilisateur et projet. Après redémarrage du projet/de
l’app, une nouvelle définition restaure la valeur enregistrée, pas la valeur
initiale. Définir sous **Au démarrage du projet** et activer le démarrage
automatique existant si nécessaire. Sans persistance, une nouvelle exécution
reprend la valeur initiale. Changer le type ou le mode de stockage d’un point
existant nécessite une autre clé ; aucune ancienne valeur n’est supprimée.

Il s’agit d’un **état HA** géré par l’app, pas d’un capteur enregistré par une
intégration ni d’une commande physique. Après redémarrage de HA, la prochaine
définition le publie à nouveau. Une modification manuelle dans les outils HA
ne change pas la valeur stockée. Le JSON du projet contient les définitions,
pas les valeurs privées. Copier en nouveau projet crée un nouvel espace.
Inclure les données de l’app dans les sauvegardes.

### Sendto : notification avec réponses

**Notification avec réponses** nécessite un service Companion existant
`notify.mobile_app_…`, un message et éventuellement un titre. L’**engrenage**
permet d’ajouter, supprimer ou réordonner un à trois boutons ; leurs libellés
et actions connectées restent associés. Chaque branche possède une clé de
réponse technique unique et un libellé visible.

WRITE requis pour le service et EVENT pour `mobile_app_notification_action`.
Aucune autorisation activée automatiquement. La surveillance démarre avant
l’envoi. Chaque demande possède ses identifiants : une réponse à une autre
demande ou un deuxième clic tardif ne relance pas sa branche. Attente de
l’acceptation d’envoi et de la réponse correspondante ; la séquence extérieure
continue après réponse, expiration ou erreur.

**Résultat de notification** est disponible uniquement dans les branches :
motif `response`, `timeout`, `error` ou `disconnected`, clé de réponse et message
d’erreur. Durées en secondes dans l’éditeur, millisecondes en JS/TS. Maximum
quatre demandes en attente ; délai de 50 ms à 24 heures. Arrêt/redémarrage du
projet : attente abandonnée ; déconnexion : `disconnected`. Cela n’efface pas
une notification déjà envoyée. Livraison et affichage des boutons dépendent
de l’app Companion et des réglages du téléphone.

### Date et heure : événements de calendrier

**Consulter le calendrier** utilise la sélection HA de `calendar.…`, début, fin
et filtre facultatif **Titre contient**. Recherche sans distinction de casse ;
filtre vide : tous les titres. Dates, millisecondes depuis l’époque ou texte ISO
avec fuseau explicite. Maximum 366 jours et 1000 événements ; une réponse trop
grande échoue sans être tronquée silencieusement. READ uniquement, aucune
modification d’événement.

Dans la branche de succès, **Résultat du calendrier → Événements** fournit une
liste avec `summary`, `start`, `end`, `allDay`, `description` et `location`.
Liste vide : succès. **Message d’erreur** dans l’autre branche. Dates entières
conservées ; date de fin exclusive. HA résout les limites et récurrences pour
la période demandée. Utiliser les blocs de listes/objets pour les résultats.
Les intégrations de calendrier doivent déjà être configurées.

**Test** simule explicitement les points, un événement d’exemple et la première
réponse de notification. Aucun stockage persistant, aucune lecture de vrai
calendrier, aucun envoi à un téléphone.

### JS / TS

```js
const entity = await ha.defineDataPoint('solar', {
  name: 'Solar', type: 'number', unit: 'W', initial: 0.5, persist: true,
});
await ha.setDataPoint('solar', 33.25);
ha.log(entity + ': ' + ha.getDataPoint('solar'));
const events = await ha.calendarEvents('calendar.example',
  '2026-12-01T00:00:00+01:00', '2026-12-08T00:00:00+01:00', 'holiday');
ha.log(JSON.stringify(events));
const result = await ha.notifyWithActions('notify.mobile_app_example', {
  title: 'Studio', message: 'Continue?',
  buttons: [{key: 'yes', title: 'Yes'}, {key: 'no', title: 'No'}],
  timeoutMs: 60000,
});
ha.log(result.reason + ': ' + (result.action ?? ''));
```

[HA REST API](https://developers.home-assistant.io/docs/api/rest/)
· [HA Calendar](https://www.home-assistant.io/integrations/calendar/)
· [Companion notifications](https://companion.home-assistant.io/docs/notifications/actionable-notifications/)

## Outils d’état · 0.1.140 {#zustandswerkzeuge}

Les nouveaux blocs concernent **Blocks JS** et le runtime JS/TS. Blocks A conserve
les actions, attentes et déclencheurs d’état/numériques natifs de HA. Les projets
existants ne sont pas convertis. Les autorisations de lecture et WRITE restent
nécessaires ; sélectionner une entité n’accorde aucun accès.

### Actions

**Exécuter une action et attendre l’état** : choisir la cible et l’action,
connecter éventuellement un bloc de données/objet. Choisir l’entité de retour
sous **Observer**, son état HA brut (par exemple `on`) et le délai maximal en
secondes. Le retour peut provenir d’une autre entité. **atteint** s’exécute après
l’acceptation et l’observation de l’état cible actuel. **délai / erreur** gère
l’expiration, le refus et la déconnexion. **Résultat de l’action d’état**, dans
ces branches, renvoie `success`, `timeout`, `action_error` ou `disconnected`.
La séquence extérieure continue ensuite. Aucun nouvel essai automatique.
Un délai expiré n’annule pas une action déjà lancée. Une entité HA optimiste ne
confirme pas indépendamment un mouvement physique.

### Conversion

**Vérifier l’état marche/arrêt** contient **on**, **off** et
**inconnu / indisponible**. Il vérifie quand il est atteint, sans déclencheur.
**État marche/arrêt de** renvoie `on`, `off` ou `unknown`. Les états autres,
absents ou indisponibles donnent `unknown`. Les blocs existants restent inchangés :
**Valeur de l’entité** convertit les états d’interrupteur en vrai/faux ;
**État de l’entité** fournit le texte brut.

### Déclencheurs

- **Si un état reste stable** : choisir l’entité, le texte cible et la durée.
  Un changement ultérieur vers cet état démarre la durée. Une seule exécution
  après maintien continu. Autres états : annulation ; changements d’attributs
  seuls : aucun redémarrage de la durée. `0` exécute au changement. Aucun
  déclenchement initial.
- **Si une valeur numérique franchit un seuil** : choisir **au-dessus** ou
  **en dessous**, seuil et hystérésis positive ou nulle. Au-dessus de `100`,
  hystérésis `5` : déclencher à `>100`, réarmer à `<=95`. En dessous de `100` :
  déclencher à `<100`, réarmer à `>=105`. Aucune impulsion initiale ; valeurs
  vides, inconnues ou non numériques ignorées. Après une valeur invalide,
  l’observation reprend avec une valeur initiale valide.

### Minuteurs

- **Anti-rebond** : dernier appel après une période calme. Un nouvel appel du
  même nom repousse l’exécution et remplace le contenu en attente.
- **Limiter la fréquence** : premier appel immédiat, suivants ignorés pendant
  l’intervalle. Aucun appel final ni chevauchement avec un callback encore actif.
- **Annuler le filtre temporel** : supprimer l’anti-rebond en attente ou le
  verrou de limitation. Les actions déjà lancées ne peuvent pas être annulées.

Noms propres au projet : choisir des noms distincts pour des séquences indépendantes.
Les blocs extérieurs suivants n’attendent pas le callback ; à l’intérieur,
l’ordre des actions reste de haut en bas. Durées UI en secondes, JS/TS en
millisecondes ; maximum 24 heures. Vérification des minuteurs réels environ
toutes les 50 ms, sans garantie temps réel. L’arrêt du projet supprime les minuteurs.
Une déconnexion supprime filtres et durées en attente et termine les actions
d’état avec `disconnected`. La reconnexion démarre une nouvelle observation,
sans impulsion de rattrapage. Aucune persistance des durées après redémarrage.

**Test** utilise du temps virtuel et des changements explicitement simulés,
aucun appareil réel. Un succès simulé ne valide pas le retour d’un appareil réel.
Les nouvelles API figurent aussi dans **Afficher l’API du script**.

```js
const result = await ha.actionAndWait('input_boolean.turn_on', 'input_boolean.example', {
  entity: 'input_boolean.example', state: 'on', timeoutMs: 5000,
});
ha.log(result.reason);
ha.log(ha.binaryStatus('input_boolean.example'));
ha.onStateFor('binary_sensor.example', 'on', 3000, async () => {
  ha.log('stable');
});
ha.onThreshold('sensor.example_power', 'above', 100, 5, async () => {
  ha.log('threshold');
});
ha.debounce('example-debounce', 1000, async () => { ha.log('latest'); });
ha.throttle('example-throttle', 1000, async () => { ha.log('first'); });
ha.cancelGate('example-debounce', 'debounce');
```

## Au démarrage du projet {#beim-projektstart}

### Test pratique et valeurs des entités · 1er décembre 2026

L’utilisateur a testé avec succès **Au démarrage du projet** dans le projet « teich fake » : la valeur actuelle de l’interrupteur est évaluée au démarrage et les capteurs associés reçoivent les valeurs prévues. Dans la configuration montrée, la vérification de la pompe définit `150` pour vrai et `0` pour faux ; celle de la lampe définit respectivement `16` ou `0`. L’utilisateur a confirmé le bon fonctionnement. Il s’agit d’un test pratique rapporté par l’utilisateur, pas d’un test automatisé supplémentaire.

Home Assistant fournit les états `on` et `off` des interrupteurs. Les blocs de Blocks JS les exposent différemment :

| Bloc | Interrupteur allumé | Interrupteur éteint | Comparaison adaptée |
| --- | --- | --- | --- |
| **Valeur de l’entité** | `true` (vrai) | `false` (faux) | vrai / faux |
| **État de l’entité** | `"on"` | `"off"` | texte on / off |

La conversion est effectuée par Logic Studio ; l’entité reste inchangée. La conversion en booléen est inutile pour cette valeur d’interrupteur, mais peut rester. Ne pas comparer un booléen au texte `on` ou `off`. Cette correspondance concerne ces états d’interrupteur, pas toutes les valeurs des capteurs.

Placer les vérifications et actions d’initialisation dans **Au démarrage du projet**. Après modification : **Enregistrer → Arrêter → Play**. **Exécuter au démarrage de l’application** active le démarrage automatique enregistré. Un déclencheur de changement séparé est nécessaire pour les changements ultérieurs. Le débogage dans une branche ne s’exécute que si sa condition est remplie ; après le bloc Si/Sinon complet, il lit la valeur après confirmation de l’écriture du capteur.

**Démarrage automatique de Blocks JS depuis 0.1.138 :** Dans le projet souhaité, activer **Exécuter au démarrage de l’application** puis **Enregistrer**. Après redémarrage ou mise à jour, l’application traduit à nouveau l’espace Blockly enregistré sans navigateur ouvert et le démarre avec les autorisations existantes. Play seul n’active pas cette option. Les projets sans option enregistrée restent arrêtés ; le démarrage automatique des plans fonctionnels, JS et TS est conservé. 105 tests locaux réussis, dont la persistance de l’option et une nouvelle instance serveur avec interception du démarrage du runtime. Aucun test réel sur HA de 0.1.138.

**Surface de travail depuis 0.1.137 :** Grille de points sans alignement imposé. La molette déplace la vue ; Maj + molette la déplace horizontalement. Ctrl + molette change le zoom. Boutons de zoom et pincement également disponibles. Positions enregistrées des blocs conservées.

## Déclencheur d’état à plusieurs branches {#zustandstrigger-reihenfolge}

1. Dans **Déclencheurs → Si la valeur de l’entité change**, sélectionner l’entité.
2. Choisir **État** ou **Attribut**. Pour un volet, utiliser par exemple `current_position` ; `mi-ouvert` n’est un état que si l’entité fournit réellement ce texte.
3. Modifier les branches on/off. Choisir **Texte** ou **Nombre** pour chaque branche, par exemple `50` pour une position intermédiaire.
4. Glisser **autre état** dans l’éditeur à engrenage et ajouter éventuellement **sinon**. Le réordonnement conserve les actions associées. Les doublons empêchent le démarrage.
5. Placer les actions dans les branches, enregistrer puis démarrer **Play**. Un changement exécute la branche correspondante ; le simple démarrage ne la déclenche pas.

Les blocs existants de nouvelle/ancienne valeur fonctionnent aussi dans les branches d’état et d’attribut. Dans **Logique**, les valeurs de comparaison proposent on/off en plus des booléens vrai/faux.

**Écrire avant de lire :** les deux blocs de capteur JS attendent la confirmation HA avant les blocs suivants. Le débogage lit donc `1.5` après `on` et `0` après `off`. Les sorties HA normales attendent l’acceptation de la demande ; temporisateurs et callbacks explicites restent indépendants.

Les champs sont validés à la perte de focus sans Entrée. L’ancien code actif est signalé : **Enregistrer → Redémarrer le runtime**. À gauche du journal, **Vider le journal** retire les messages locaux et persistés de ce projet sans arrêter le processus. Les nouveaux messages restent enregistrés.

**Vérification :** 99 tests locaux, dont l’export dans le véritable runtime QuickJS avec réponses HA simulées et retardées. Test réel supplémentaire le 28 novembre 2026 après sauvegarde complète sur HA 2026.11.3 (.193, port 80) : branches d’état/d’attribut de Blocks JS, écriture avant débogage, saisie décimale sans Entrée, avertissement d’ancien code et effacement du journal. Valeurs de test restaurées, projets et autorisations conservés ; exemples arrêtés. [Résultats du test réel](../#zustandstrigger-reihenfolge).

## Déclencheurs de changement et sélection d’entités {#entitaetsauswahl-kompakte-trigger}

Dans **Déclencheurs**, choisir un déclencheur pour une entité, plusieurs entités ou un attribut. Depuis **0.1.135**, ces blocs utilisent des lignes verticales compactes. Les longs libellés sont raccourcis ; les identifiants enregistrés restent complets.

1. Cliquer sur le champ d’entités du déclencheur multiple. Rechercher par nom ou identifiant ; sélectionner ou désélectionner plusieurs résultats.
2. **Appliquer** enregistre la sélection. **Fermer** abandonne les changements non confirmés. Les listes séparées par des virgules ou des espaces restent compatibles.
3. Utiliser la condition **a changé** et placer la logique et les sorties de débogage dans le déclencheur.
4. Enregistrer puis démarrer **Play**. Le contenu est exécuté à nouveau lorsque l’état change. Les blocs isolés ne s’exécutent qu’au démarrage.

La sélection n’accorde aucune autorisation runtime. Les entités surveillées nécessitent READ ; les cibles d’écriture nécessitent toujours WRITE. Pour un interrupteur, **État de l’entité** renvoie `on`/`off`. **Entité présente** vérifie uniquement l’existence.

**Vérifié :** 285 blocs, 51 champs d’entités directs et 80 tests locaux. Sélection et lignes compactes vérifiées en DE/EN/FR ; aucun test réel sur HA pour 0.1.135.

## Définir l’état du capteur {#sensorzustand-setzen}

### Saisir directement un nombre décimal {#sensor-dezimalzahl}

Depuis **0.1.134** : choisir **System → Définir l’état du capteur · Nombre décimal**, sélectionner un capteur et saisir directement la valeur. Valeur par défaut `0.5` ; saisir par exemple `33.25` avec un point décimal. Aucun arrondi à un entier ; les valeurs restent enregistrées après rechargement. Le bloc avec entrée de valeur reste disponible. Autorisation WRITE et attributs traités de la même façon. Blocks A nécessite l’application Studio active.

**Vérifié :** 72 tests locaux et, après sauvegarde sur HA 2026.11.3, `0.5` et `33.25` via Play dans Blocks JS et via les données d’événement générées et vérifiées de Blocks A. Les deux champs ont été confirmés après rechargement ; réglages et attributs conservés.

À partir de **0.1.133**, **System** propose **Définir l’état du capteur**. Sélectionne un `sensor.*` existant avec le sélecteur de style HA et connecte un nombre, un texte ou un calcul à l’entrée de valeur. Les nombres doivent être finis ; les textes sont limités à 255 caractères.

Le capteur nécessite l’autorisation WRITE, par exemple dans `runtime_write_entities`. Exemple de code généré :

```js
ha.setSensorState("sensor.example", 40 + 2);
```

**Test** simule l’écriture. **Enregistrer → Play** l’exécute dans le moteur Studio. L’unité, la classe d’appareil et les autres attributs sont conservés. Aucun appareil n’est commandé et aucun capteur permanent n’est créé. L’intégration responsable peut remplacer la valeur ultérieurement. Les autorisations WRITE manquantes et les erreurs d’écriture apparaissent dans le journal d’exécution.

Lors du test réel sur HA après sauvegarde, le calcul a produit **42 W**. Une écriture ultérieure a été refusée après retrait de l’autorisation temporaire ; les autorisations initiales ont été conservées.

## Premier exemple

Le test lit l’état simulé d’une entité et l’affiche dans le journal.

1. Choisis **Nouveau projet → Blocks JS**. Dans **Système**, glisse le bloc **Journal** sur le canevas.
2. Glisse **État de** dans l’entrée libre du bloc de journal. Choisis ton entité de test. La capture utilise `binary_sensor.bewegung`.
3. Lance un **test** et consulte le **journal**. La démonstration affiche l’état et le message `on`. Le script lit et affiche la valeur.

[![Blocks JS avec un bloc d’état relié au journal](/images/logic-studio/user-guide/blocks-js-fr.png)](/images/logic-studio/user-guide/blocks-js-fr.png)

## Fonctions

### Système, actions et Sendto

Lis des états, commande des cibles autorisées, envoie des messages ou consulte l’historique. Une entrée dynamique peut accepter un identifiant obtenu dans une boucle.

### Déclencheurs, temps et temporisations

Démarre sur changement d’état, événement solaire ou horaire. Utilise des règles CRON simples ou nommées, des délais, des intervalles et leurs blocs d’arrêt.

### Blocs de valeurs

Les catégories conversion, objet, logique, mathématiques, texte, listes et couleur produisent des valeurs. Les boucles répètent des opérations.

### Variables et fonctions

Les variables conservent des valeurs intermédiaires. Les fonctions regroupent des étapes et peuvent renvoyer une valeur.

### Import ioBroker

Colle l’export en mode expert et lis le rapport. Associe explicitement les entités et consulte les indications de chaque bloc.

### Vérifier si un ID ioBroker calculé existe

Si ton script ioBroker construit un ID à partir de plusieurs fragments de texte, utilise le bloc importé `state_exists_var` pour le vérifier.

1. Dans la vérification de l’import, saisis l’ID ioBroker calculé complet et l’ID d’entité HA correspondant dans **Correspondance des ID (JSON)**, par exemple `{"0_userdata.0.jardin.pompe":"switch.pompe_jardin"}`. Ce champ est aussi disponible dans le bloc importé.
2. Autorise l’entité associée dans `runtime_read_entities` dans les réglages de l’application si elle ne dispose pas encore d’une autorisation d’écriture.
3. Enregistre le projet et clique sur **Play**. Une entité HA existante renvoie `true`. Une entité associée mais absente renvoie `false`. Si aucune association n’existe pour l’ID calculé, l’exécution s’arrête et le journal indique cet ID. Ajoute l’association dans le bloc, puis relance le projet.

### Importer un point de données ioBroker comme assistant HA

Si ton export Blockly contient le bloc de création d’un point de données (`createState`), tu peux stocker sa valeur dans un assistant Home Assistant. L’assistant apparaît dans **Paramètres → Appareils et services → Assistants**.

1. Dans les outils experts, ouvre l’import ioBroker, colle l’export et vérifie l’importation.
2. Choisis l’une des trois options pour l’identifiant ioBroker :
   - **Associer un assistant** utilise un assistant existant et conserve sa valeur actuelle.
   - **Créer un assistant** propose un interrupteur, un assistant numérique ou un assistant texte selon le type de données. Vérifie et confirme le nom. La création nécessite un compte administrateur HA. Une valeur initiale fixe compatible est appliquée une seule fois. Pour une valeur initiale calculée, tu peux préparer un assistant dans HA puis l’associer.
   - **Associer plus tard** laisse l’association en attente. Ouvre le projet et sélectionne une entité HA compatible dans le bloc importé avant de lancer le script.
3. Vérifie que les blocs de création, de lecture et de mise à jour du même identifiant ioBroker utilisent la même entité HA. Ouvre l’import comme projet et enregistre-le.
4. Autorise l’assistant dans les options de l’application sous `runtime_read_entities` et, pour les mises à jour, sous `runtime_write_entities`. Lance le script enregistré avec **Play**. Le script lit la valeur actuelle de l’assistant, y compris après une modification dans Home Assistant.

L’exemple crée un assistant numérique avec **17**. Au premier lancement, le script journalise **17** et écrit **42**. Après le redémarrage du script, le journal affiche **42**. Tu peux ainsi vérifier que la valeur initiale a été appliquée uniquement à la création de l’assistant. [Exemple Blockly](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/ha-logic-studio-pro-v0.1.122/ha_logic_studio_pro/tests/fixtures/iobroker-create-state.xml)

### Blocs HTTP importés

Choisis une commande REST HA autorisée. Configure l’URL, le délai et les en-têtes dans HA. Le bloc POST indique le Content-Type importé.

### Test et Play

Commence par la simulation. Enregistre avant Play et vérifie les résultats réels dans le journal.

## Vérifier un import étape par étape

1. Active le **mode expert** dans le menu du projet. Dans l’éditeur, ouvre les outils experts et choisis l’import ioBroker.
2. Colle le XML Blockly ou un export JavaScript ioBroker contenant les données Blockly. Vérifie l’import et repère les blocs à associer.
3. Ouvre l’import comme projet et suis les indications affichées sur les blocs concernés. Pour un POST importé, choisis la commande REST HA qui définit les en-têtes et le délai.
4. Enregistre et lance d’abord un **test**. Utilise ensuite **Play** pour l’exécution réelle, vérifie le **journal** et termine avec **Stop**.

## En cas de problème

Adapte les blocs signalés avant l’exécution.
