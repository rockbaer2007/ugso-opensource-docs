# Blocks A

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

## Définir l’état du capteur {#sensorzustand-setzen}

### Saisir directement un nombre décimal {#sensor-dezimalzahl}

Depuis **0.1.134** : choisir **System → Définir l’état du capteur · Nombre décimal**, sélectionner un capteur et saisir directement la valeur. Valeur par défaut `0.5` ; saisir par exemple `33.25` avec un point décimal. Aucun arrondi à un entier ; les valeurs restent enregistrées après rechargement. Le bloc avec entrée de valeur reste disponible. Autorisation WRITE et attributs traités de la même façon. Blocks A nécessite l’application Studio active.

**Vérifié :** 72 tests locaux et, après sauvegarde sur HA 2026.11.3, `0.5` et `33.25` via Play dans Blocks JS et via les données d’événement générées et vérifiées de Blocks A. Les deux champs ont été confirmés après rechargement ; réglages et attributs conservés.

À partir de **0.1.133**, **System** propose **Définir l’état du capteur** :

1. Sélectionne un `sensor.*` existant avec le sélecteur d’entités de style HA.
2. Connecte un nombre, un texte ou un calcul à l’entrée de valeur (état de 255 caractères maximum).
3. Autorise le capteur dans **WRITE – cibles individuelles** (`runtime_write_entities`) dans la configuration de l’application. Conserve les entrées existantes. READ seul ne suffit pas.
4. Choisis **Vérifier les blocs → Ouvrir en YAML HA**. Vérifie puis installe toi-même l’automatisation dans Home Assistant.

Exemple d’action générée :

```yaml
actions:
  - event: logic_studio_set_sensor_state
    event_data:
      entity_id: sensor.example
      state: 43
```

L’application Studio active reçoit l’événement et vérifie WRITE. Sans l’application, il n’est pas traité. Cette entrée interne ne nécessite pas d’autorisation EVENT générale. Les erreurs apparaissent dans le journal de l’application ; émettre l’événement ne confirme pas la réussite de l’écriture.

Le bloc conserve l’unité, la classe d’appareil et les autres attributs. Il correspond à **Outils de développement → États**, ne commande aucun appareil et ne crée aucun capteur permanent. L’intégration responsable peut remplacer la valeur ultérieurement. L’aperçu YAML n’écrit rien.

## Premier exemple

L’automatisation allume la lumière du couloir lorsque le capteur de mouvement passe à `on`.

1. Choisis **Nouveau projet → Blocks A** et donne un nom au projet. Le bloc **Automatisation** apparaît sur le canevas.
2. Ouvre **Déclencheurs** et glisse un déclencheur d’état dans **Quand**. La capture utilise `binary_sensor.flur_bewegung` et l’état `on`. Choisis ton propre capteur ou une entrée de test.
3. Ouvre **Actions** et place une action dans **Alors**. La capture utilise `light.flur` et **allumer**. Tu peux choisir une deuxième entrée de test comme cible. Laisse **Seulement si** vide pour cet exemple.
4. Clique sur le drapeau pour vérifier les blocs. Si la vérification réussit, choisis **Ouvrir en YAML HA** et contrôle `triggers` et `actions` avant d’exporter.

[![Blocks A avec un déclencheur dans Quand et une action dans Alors](/images/logic-studio/user-guide/blocks-a-fr.png)](/images/logic-studio/user-guide/blocks-a-fr.png)

## Fonctions

### Palette et connexions

Choisis un bloc selon son rôle. La forme des connexions indique où placer une valeur ou une action.

### Déclencheurs et conditions

Un déclencheur démarre l’automatisation. Une condition peut vérifier si l’autre entrée est désactivée.

### Actions

Empile les actions dans leur ordre d’exécution.

### Sélecteurs HA

Choisis une entité, une action, un appareil, une zone, une étiquette ou un étage. Vérifie l’identifiant correspondant dans le YAML.

### Brouillon HA-YAML

Ouvre l’automatisation générée en brouillon. Le nom de son projet source y est affiché.

### Export

Vérifie le YAML et utilise-le dans HA. Teste le déclencheur et consulte la trace de l’automatisation.

## En cas de problème

Si une liste est vide, vérifie que le système HA connecté contient les éléments recherchés.
