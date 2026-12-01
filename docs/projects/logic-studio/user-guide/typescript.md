# TypeScript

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

Im Bild ist absichtlich ein Typfehler eingebaut. Eine Variable vom Typ `number` erhält den Text `'42'`.

1. Wähle **Neues Projekt → TypeScript** und gib den Code aus dem Bild ein. Die zweite Zeile gibt den Wert mit `ha.log(String(zahl));` als Text aus.
2. Klicke auf **Testlauf starten**. Das Protokoll meldet, dass ein Text keiner Zahlvariablen zugewiesen werden kann. Über **Zeile 1** springst du zur betroffenen Stelle.
3. Entferne nur die Anführungszeichen um `42`. Starte erneut. Im Protokoll erscheint `42` als Meldung.

[![TypeScript mit markiertem Typfehler und Link zu Zeile 1](/images/logic-studio/user-guide/typescript-de.png)](/images/logic-studio/user-guide/typescript-de.png)

## Funktionen

### Typen

Ein Typ beschreibt, welche Werte zulässig sind. `number` erwartet eine Zahl und `string` einen Text.

### Typprüfung

Sie prüft Deklarationen, Zuweisungen und Aufrufe. Korrigiere die markierte Stelle und prüfe erneut.

### Autovervollständigung und Signaturen

Nutze die Vorschläge der Skript-API. Die Signatur zeigt, welche Argumente erwartet werden.

### Testlauf und Runtime-Fehler

Der Testlauf arbeitet mit simulierten Werten. Fehler beim Ausführen verweisen auf die ursprüngliche TypeScript-Zeile.

### Globale Funktionen und Autostart

Wähle exportierte Funktionen aus globalen Skripten. Autostart wird pro Projekt eingestellt.

### Play und Protokoll

Speichere zuerst. Play startet die Runtime. Das Protokoll zeigt Ausgaben und Fehlermeldungen.

## Wenn etwas nicht klappt

Wenn du eine Zahl aus einem HA-Zustand erwartest, prüfe und konvertiere den Zustand vor der Rechnung.
