# JavaScript

## Projektdaten, Antworten und Kalender · 0.1.141

Acht neue Bausteine für Blocks JS und passende JS-/TS-APIs: virtuelle Datenpunkte mit Name, Typ, Einheit, Startwert und dauerhafter Speicherung; Companion-Benachrichtigungen mit ein bis drei Antwortzweigen über Zahnrad; lesende Kalenderabfragen mit Zeitraum und Titelfilter. Bestehende Projekte und Freigaben bleiben erhalten. Blocks A nutzt seine nativen HA-Funktionen.

Die Zeiten in JS/TS sind Millisekunden. Definitionen stellen gespeicherte Werte beim nächsten Projektstart wieder her; App-Daten mitsichern. Benachrichtigungen erfordern einen Companion-Dienst mit WRITE-/EVENT-Freigabe. Kalenderabfragen sind ausschließlich lesend mit READ.

`ha.defineDataPoint`, `ha.setDataPoint`, `ha.getDataPoint`, `ha.dataPointEntity`, `ha.notifyWithActions`, `ha.calendarEvents`.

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


[Vollständige Anleitung und Grenzen](./blocks-js#projekt-daten-antworten-kalender)

## Neue Zustands- und Zeitfunktionen · 0.1.140

Seit **0.1.140** stehen auch in JavaScript und TypeScript `ha.actionAndWait`, `ha.binaryStatus`, `ha.onStateFor`, `ha.onThreshold`, `ha.debounce`, `ha.throttle`, `ha.cancelGate` bereit. Zeiten in diesen APIs sind Millisekunden. Zustandsaktionen benötigen die vorhandenen Lese-/Schreibfreigaben. Das Ergebnis enthält ok sowie reason (success, timeout, action_error, disconnected).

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

[Anleitung mit Zeitregeln, Grenzen und allen Bausteinen](./blocks-js#zustandswerkzeuge)

Seit **0.1.136** liefern die schreibenden HA-APIs Promises. Für eine feste Reihenfolge beispielsweise `await ha.setSensorState("sensor.example", 1.5);` verwenden und danach mit `ha.readState("sensor.example")` lesen. Die Sensor-API wartet auf die bestätigte HA-Antwort und stellt den bestätigten Wert im lesbaren Snapshot bereit. `await ha.callAction(...)` wartet auf die Annahme des Auftrags, nicht auf eine physische Gerätebewegung. Timer und explizite Callback-Blöcke bleiben separate Fortsetzungen. 99 lokale Tests erfolgreich; Zusätzlich am 28.11.2026 nach Vollsicherung auf HA 2026.11.3 (.193, Port 80) live geprüft: Blocks-JS-Zustands-/Attributzweige, Schreiben vor Debug, Dezimalfeld ohne Enter, Hinweis auf alten Runtime-Code und Protokoll-Leeren. Testwerte wiederhergestellt, Projekte und Freigaben erhalten; Beispiele gestoppt. [Live-Testnachweis](../#zustandstrigger-reihenfolge).

## Erstes Beispiel

In diesem Beispiel schreibt eine einzelne Zeile eine Meldung ins Protokoll.

1. Wähle **Neues Projekt → JavaScript** und ersetze den Beispielcode durch `ha.log('Studio-Test');`.
2. Klicke rechts oben auf **Testlauf starten**. Du kannst den Code dabei vor dem Speichern ausprobieren.
3. Scrolle zum **Protokoll**. Unter `message` steht `Studio-Test`. Klicke auf **Speichern**, wenn du den Entwurf behalten möchtest.

[![JavaScript-Testlauf mit Studio-Test im Protokoll](/images/logic-studio/user-guide/javascript-de.png)](/images/logic-studio/user-guide/javascript-de.png)

## Funktionen

### Code vervollständigen

Beginne einen API-Namen zu tippen. Die Vorschläge zeigen Namen und beim Aufruf die erwarteten Parameter.

### Testwerte und Testlauf

Probiere dein Skript mit simulierten Zuständen. Protokollausgaben und Fehler helfen dir beim Prüfen.

### Fehlerzeile

Klicke auf die gemeldete Zeile oder gehe zu ihrer Nummer. Prüfe den angegebenen Ausdruck im ursprünglichen Code.

### Globale Funktionen

Exportiere eine Funktion aus einem globalen Skript. Wähle das Skript im Projekt aus, das die Funktion nutzen soll.

### Runtime und Autostart

Speichere und starte per Play. Aktiviere Autostart pro Projekt, falls es nach einem App-Neustart wieder laufen soll.

### Runtime-Protokoll

Lies Ausgaben und Fehler auch nach einem App-Neustart. Die App begrenzt die Aufbewahrung nach Alter und Größe.

## Wenn etwas nicht klappt

Wenn eine HA-Aktion abgelehnt wird, kontrolliere die freigegebenen Entitäten und Aktionen in den App-Optionen.
