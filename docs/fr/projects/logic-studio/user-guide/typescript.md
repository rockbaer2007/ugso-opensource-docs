# TypeScript

## Nouvelles fonctions d’état et de temporisation · 0.1.140

Depuis **0.1.140**, JavaScript et TypeScript exposent aussi `ha.actionAndWait`, `ha.binaryStatus`, `ha.onStateFor`, `ha.onThreshold`, `ha.debounce`, `ha.throttle`, `ha.cancelGate`. Durées des API en millisecondes. Les actions d’état nécessitent les autorisations de lecture/écriture existantes. Le résultat contient ok et reason (success, timeout, action_error, disconnected).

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

[Guide des durées, limites et blocs](./blocks-js#zustandswerkzeuge)

Depuis **0.1.136**, les API d’écriture HA renvoient des promesses. Pour garantir l’ordre, utiliser `await ha.setSensorState("sensor.example", 1.5);` puis lire avec `ha.readState("sensor.example")`. L’API du capteur attend la confirmation HA et fournit la valeur confirmée dans l’état lisible. `await ha.callAction(...)` attend l’acceptation de la demande, pas un mouvement physique de l’appareil. Temporisateurs et callbacks explicites restent des continuations indépendantes. 99 tests locaux réussis ; Test réel supplémentaire le 28 novembre 2026 après sauvegarde complète sur HA 2026.11.3 (.193, port 80) : branches d’état/d’attribut de Blocks JS, écriture avant débogage, saisie décimale sans Entrée, avertissement d’ancien code et effacement du journal. Valeurs de test restaurées, projets et autorisations conservés ; exemples arrêtés. [Résultats du test réel](../#zustandstrigger-reihenfolge).

## Premier exemple

La capture montre une erreur volontaire. Une variable de type `number` reçoit le texte `'42'`.

1. Choisis **Nouveau projet → TypeScript** et saisis le code affiché. La deuxième ligne, `ha.log(String(zahl));`, écrit la valeur sous forme de texte.
2. Lance un **test**. Le journal indique qu’un texte ne peut pas être affecté à un nombre. Utilise le lien vers la ligne 1 pour retrouver l’erreur.
3. Retire les guillemets autour de `42` et relance le test. Le journal affiche `42`.

[![Erreur de type dans une affectation TypeScript et lien vers la ligne 1](/images/logic-studio/user-guide/typescript-fr.png)](/images/logic-studio/user-guide/typescript-fr.png)

## Fonctions

### Types

Un type indique les valeurs autorisées. `number` attend un nombre et `string` du texte.

### Vérification des types

Elle contrôle les déclarations, les affectations et les appels. Corrige la ligne marquée et relance la vérification.

### Complétion et signatures

Suis les suggestions de l’API et vérifie les arguments attendus.

### Test et erreurs

Teste avec des valeurs simulées. Les erreurs d’exécution renvoient à la ligne TypeScript d’origine.

### Fonctions globales et démarrage automatique

Choisis les fonctions exportées par les scripts globaux et configure le démarrage automatique par projet.

### Play et journal

Enregistre avant Play. Consulte les résultats et les erreurs dans le journal.

## En cas de problème

Convertis en nombre le texte lu dans un état avant de calculer.
