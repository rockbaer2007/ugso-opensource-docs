# Blocks JS

## Skriptstopp, variable Timer und JSON-Import · 0.1.161 {#lifecycle-import}

Unter **Timeouts** ergänzen **Pause in ms** und **Dauer** die festen Zeitfelder. **Dauer** rechnet Zahlen aus ms/s/min um. Bekannte Blockly-Variablennamen direkt in ursprünglichen ioBroker-Zeitfeldern werden ebenfalls übernommen. Unbekannte Namen und freie Codeausdrücke bleiben nicht ausführbare Platzhalter zur manuellen Prüfung; Textfeld-Code wird nicht ausgeführt. Die dynamische Pause wartet auch innerhalb eigener Funktionen korrekt.

Projektstopp und Neustart warten auf das Ende des isolierten Workers; alte Antworten und Wiederverbindungen können keinen neuen Lauf fortsetzen. Bereits an HA gesendete Aktionen lassen sich nicht zurücknehmen. Variable Blockly-Timeouts und Intervalle werden korrekt importiert. Pause und Timer erwarten ganze Millisekunden (0–2147483647, Intervall größer null); numerische Zustandstexte vorher in Zahlen umwandeln. Live-Verarbeitung mindestens im 50-ms-Takt, Simulation mit virtueller Zeit.

JSON-Datenpunkte erscheinen als `JSON → input_text`, nicht als eigener HA-Helfertyp. Ein gültiger Startwert wird kompakt mit maximal 255 Zeichen und 20 Verschachtelungsebenen gespeichert. Fehlerhafte, fehlende oder größere Werte sperren die automatische Helferanlage. Für größere Daten MQTT/Attribute oder eine externe Speicherung nutzen. Objekte ausdrücklich vor dem Schreiben in JSON-Text umwandeln, gelesenen Text bei Bedarf parsen. Keine automatische Konvertierung aller Folgebefehle oder Erweiterung von Freigaben; bestehende Projekte und IDs bleiben erhalten.

Auf .193 unter HA 2026.12.2 erfolgreich geprüft: Stopp/Neustart verhinderte den alten Timer-Schreibzugriff; der neue Lauf schrieb nach berechneter Pause einmal 75 und blieb auch nach der alten Frist bei 75. Blockly lieferte PAUSE_OK, TIMEOUT_OK und INTERVAL_OK. JSON-Helfer mit kompaktem Startwert angelegt, beide Fundstellen zugeordnet und derselbe Text live gelesen; ungültige und zu große Werte sperrten die Anlage. Eigene Tests bereinigt, HA-Prüfung erfolgreich. Alle 86 Projekte, fünf Ordner, ursprünglichen YAML-Dateien und Optionen unverändert; Template-Schreibfreigabe bleibt aus. 309 Node- und 74 Python-Tests sowie Container-CI erfolgreich.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/lifecycle-import.md) · [ZIP 0.1.161](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.161).

## Gemeinsame HA-Verbindung und Bereitschaft · 0.1.152 {#shared-ha}

Die App hält auch ohne laufende Projekte eine gemeinsame HA-WebSocket-Verbindung. JavaScript, TypeScript, Blocks JS, Funktionsplan und Sensorzustand-Brücke teilen Zustände und Bereitschaftsprüfung. Projekte verbinden sich erst nach HA `RUNNING` und dem vollständigen ersten Zustandsabbild. **Beim Projektstart** prüft benötigte Entitäten weiterhin zusätzlich; `unknown`, `unavailable` und fehlende Werte warten, `off` und `0` sind gültig.

Jedes Projekt bleibt getrennt. Projektstopp beendet die gemeinsame Verbindung nicht. Nach Trennung werden Zustände und Abonnements erneuert; unbestätigte Schaltbefehle werden nicht automatisch wiederholt. Ein erfolgreicher Projektstart wird nicht nochmals ausgeführt.

Projekte, IDs, Ordner, Optionen, Freigaben und Autostart-Auswahl bleiben erhalten. Die linke Statusanzeige ist DE/EN/FR. Einzelne REST-Anfragen bleiben unverändert; native Blocks-A-Automationen laufen weiter in HA.

<!-- shared-ha-live-result -->
Im finalen Stand 0.1.153 auf .193 unter HA 2026.12.2 geprüft: zentrale HA-Bereitschaft ohne laufende Projekte und nach App-Neuaufbau. Lokale Mehrprozess-, Start-, Rechte- und Wiederverbindungstests erfolgreich; bisherige Projekte, Optionen und Autostart-Auswahl erhalten.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

## Sensorzustand und sicherer Projektstart · 0.1.151 {#startup-ready}

**Zusätzlich unter HA Core 2026.12.0 auf .193 geprüft:** nach neuer Vollsicherung aktualisiert; Core meldet RUNNING. STATE_OUT schreibt 33.25 W mit erhaltenen Attributen, HA_READY ist wahr, PROJECT_START initialisiert auch nach App-Neustart von -1 auf 33.25. Alle 81 bisherigen Projekte, Ordner und Optionen unverändert; Beispiel anschließend gestoppt, Autostart aus.

**Auf .193 erfolgreich geprüft (04.12.2026):** echte Sensorwerte `0.5` und `33.25 W`, erhaltene Attribute, `HA_READY = true` und einmaliger Startimpuls. Nach App-Neustart automatisch von `-1` auf `33.25` initialisiert. Alle 81 bisherigen Projekte, Ordner und Optionen unverändert. DE/EN/FR geprüft; eigenes Beispiel gestoppt, Autostart aus. 262 Node- und 18 Server-Tests erfolgreich.

Der Baustein **Beim Projektstart** wartet vor seiner ersten Bedingung auf HA-Core `RUNNING` und die verwendeten Zustände, maximal 60 Sekunden. Eigene zu initialisierende Sensoren müssen vorher keinen gültigen Wert haben. Danach einmal von oben nach unten ausführen und Schreibbestätigungen abwarten. Zeitüberschreitungen und abgelehnte Schreibzugriffe sind Fehler, keine erfolgreiche Initialisierung. Ein teilweise ausgeführter Start wird nicht blind erneut ausgeführt.

[STATE_OUT / HA_READY / PROJECT_START](./function-plan#sensorzustand-start).


## ioBroker-Import und Datenpunktbaum · 0.1.150 {#import-datenpunktbaum}

**Auf .193 erfolgreich geprüft (02.12.2026):** Helfer mit 33.25 angelegt, alle Referenzen gemeinsam zugeordnet, HA-Auswahl und einmaliges Rückgängig geprüft. Echte Runtime führt nur den aktiven Debug-Block aus. Nach Neuladen bleiben Zuordnung und deaktivierte Blöcke erhalten. Alle 80 bisherigen Projekte, Ordner und Optionen unverändert; eigenes Beispiel gestoppt, ohne Autostart. 255 Node- und 18 Server-Tests erfolgreich.

Seit **0.1.150** unterstützt Blocks JS Workspace-XML, einzelne exportierte Blöcke, JavaScript-Dateien mit eingebetteten Blockly-Daten und ioBroker-Skriptobjekte als JSON. Auch Listen und Objektabbildungen mit `script.js.*` sind möglich. Bei mehreren Blockly-Skripten eines ausdrücklich auswählen. Höchstens 1 MB und 100 Skripte pro Datei. Reiner JavaScript-Code wird nicht ausgeführt oder automatisch in Blöcke umgewandelt; ZIP-Archive werden nicht importiert.

Im Projektmenü **Expertenmodus** einschalten. **Expertenwerkzeuge → ioBroker-Export einfügen** oder **Blöcke importieren** öffnen, danach **Import prüfen**. Deaktivierte Blöcke aus alten und aktuellen Blockly-Versionen bleiben deaktiviert; eingeklappte Blöcke, Kommentare und Blockdaten bleiben erhalten. Nicht unterstützte Bausteine und fehlende Zuordnungen weiterhin prüfen. Ein Import öffnet einen neuen Entwurf und überschreibt kein vorhandenes Projekt.

**Virtuelle Datenpunkte · Baumansicht** öffnet die Übersicht in der Importprüfung. Im gespeicherten Blocks-JS-Projekt steht **Virtuelle Datenpunkte** neben **Entitäts-ID**. Der Baum zeigt importierte IDs unter `0_userdata.0.*` und `javascript.<Instanz>.*`, mit Name, erkanntem Typ, aktuellem HA-Wert und zugeordneter HA-Entität. Der Startwert steht gesondert und wird nicht als aktueller Wert ausgegeben. Projektvariablen und neu definierte Studio-Datenpunkte sind nicht Teil dieses Importbaums.

- Nach Name, Quell-ID oder HA-Entität suchen; Zweige einzeln oder alle auf-/zuklappen. **Nur offene Zuordnungen** zeigt auch widersprüchliche oder inkompatible Ziele.
- **Zuordnen** öffnet die HA-Entitätenauswahl. Erlaubte Zieltypen richten sich nach allen verwendenden Blöcken. Alle Referenzen derselben Quell-ID werden gemeinsam angepasst; im Editor als ein Rückgängig-Schritt. Erst **Speichern** übernimmt die Projektänderung dauerhaft.
- **Helfer anlegen** ist bei einer unterstützten `create`-Definition für HA-Administratoren verfügbar. Name prüfen und **Anlegen bestätigen** wählen. Boolean → `input_boolean`, Zahl → `input_number`, Text → `input_text`. Der feste Startwert wird einmal gesetzt. Berechnete/unklare Definitionen müssen manuell zugeordnet werden.
- Angelegte HA-Helfer bleiben nach Schließen/Abbrechen des Importdialogs erhalten. Ohne HA-Verbindung sind aktuelle Werte und Helferanlage nicht verfügbar. **Aktualisieren** liest die Anzeige neu. Runtime-READ/WRITE-Freigaben werden nicht erweitert; vor dem Start wie gewohnt prüfen.

[ZIP / Changelog 0.1.150](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.150).

## Projektvariablen und Funktionen · 0.1.149 {#projektvariablen-funktionen}

Seit **0.1.149** sind die Vorschläge 15 und 16 abgeschlossen.

**Auf .193 erfolgreich geprüft (02.12.2026):** 33.25 nach echtem App-Neustart wiederhergestellt, flüchtige Variable wieder 0. Benannter Funktionsaufruf und native HA/Jinja-Ausdrücke korrekt. Alle 79 bisherigen Projekte, Ordner und Optionen unverändert; eigenes Beispiel gestoppt, ohne Autostart. 239 Node- und 18 Server-Tests erfolgreich. Keine Geräteaktionen oder HA-Zustandsschreibaufträge.

**Variablen → Projektvariable laden / anlegen, speichern, lesen.** Eigene Namen im Format `zaehler`, maximal 48 ASCII-Zeichen, beginnend mit einem Kleinbuchstaben. Normale Blockly-Variablen werden nicht automatisch gespeichert.

**Blocks JS:** Erst laden/anlegen, anschließend lesen oder speichern. Zahlen einschließlich 0.5 und 33.25, Text, wahr/falsch und null. „Dauerhaft“ erhält den Wert über Projekt- und App-Neustarts. Der Startwert gilt nur bei einem neuen Namen. Ohne Haken beginnt jeder Projektlauf neu. Kein HA-Helfer, keine Entität und keine zusätzliche Freigabe erforderlich. 64 Namen pro Projekt, Text maximal 4096 Zeichen, gespeichertes Dokument maximal 64 KiB. Schreibvorgänge werden nacheinander bestätigt; ein anschließendes Lesen sieht den gespeicherten Wert. Ein geänderter Name oder eine Projektkopie erhält einen eigenen Speicher. Derselbe Projektname nach Umbenennen behält seinen Speicher, solange die Projekt-ID gleich bleibt. Export/Import überträgt Bausteine und Startwerte, keine gespeicherten Laufzeitwerte. Keine Geheimnisse darin speichern.

```javascript
await ha.defineVariable('zaehler', 0, true);
await ha.setVariable('zaehler', Number(ha.getVariable('zaehler')) + 0.5);
log(ha.getVariable('zaehler'));
```

**Blocks A:** Vorhandenen `input_text`-Helfer über die HA-Auswahl zuordnen. Ein eigener Helfer pro unabhängigem Wert/Projekt, maximale Länge 255, ohne YAML-`initial`, damit HA wiederherstellt. Laden liest JSON aus dem Helfer und setzt die lokale HA-Variable; bei leerem/ungültigem Helfer gilt der angeschlossene Startwert. Speichern schreibt den angeschlossenen Wert als JSON; danach erneut laden, wenn die lokale Variable aktualisiert werden soll. JSON-Anführungszeichen zählen zur Helferlänge. Der Helfer wird nicht automatisch angelegt; die erzeugte HA-Automation benötigt Zugriff darauf.

**Funktionen:** Die vorhandenen nativen Blockly-Funktionsblöcke verwenden: Namen am Block bearbeiten, benannte Eingänge über das Zahnrad hinzufügen, Parameter mit Variablenblöcken lesen und einen Rückgabewert anschließen. Der passende Aufruf erscheint in derselben Kategorie; die Argumente stehen mit Namen am Aufruf. Blocks JS unterstützt Aktionen und asynchrone Aufrufe; nachfolgende Blöcke warten auch innerhalb eigener Funktionen auf Speicherbestätigungen. Blocks A exportiert Wertfunktionen als native Jinja-Ausdrücke ohne Aktionen und ohne Rekursion (höchstens acht eindeutige ASCII-Parameter). Aktionsfunktionen ohne Rückgabewert bleiben verfügbar. Funktionsdefinitionen sind projektbezogen; für JS/TS stehen zusätzlich die vorhandenen gemeinsamen Skriptbibliotheken bereit.

[234 Blocks JS / 193 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.149](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.149).

## Entitätenlisten und Farbtemperatur · 0.1.148 {#listen-farbtemperatur}

**Auf .193 erfolgreich geprüft (02.12.2026):** 222 Node- und 18 Server-Tests, echte JS-/Blocks-JS-Läufe, HA-Auswahldialoge für Bereiche/Geräte/Labels und native Blocks-A-/Jinja-Ausgaben. Vollsicherung vorher; Optionen unverändert und vorhandene Projekte erhalten. Eigene Beispiele gestoppt, Autostart aus. Keine Geräteaktionen oder Sensor-Schreibaufträge.

Seit **0.1.148**: **Listen → Entitätenliste aus Bereich / Gerät / Label**. Ziel im HA-Dialog auswählen. Domäne leer lassen für alle oder etwa `light`, `sensor`, `switch` eintragen. Das Ergebnis ist sortiert und ohne Duplikate; keine Treffer ergeben `[]`. Die Zuordnung wird beim Erreichen des Bausteins neu abgefragt. Für spätere Änderungen bleibt ein Trigger erforderlich. Labels gelten nur direkt an Entitäten (`label_entities`), nicht von Geräten/Bereichen geerbt.

Blocks JS liefert nur READ-freigegebene Ziele, einschließlich vorhandener WRITE-Ziele. Mehr als 100 zulässige Ergebnisse: Fehler, Domäne oder Freigaben eingrenzen. Keine zusätzlichen Schreibrechte. Abfragen sind asynchron; nachfolgende Schritte warten. Blocks A erzeugt natives Jinja mit den Rechten der ausführenden HA-Automation, ohne Studio-Freigaben. Ergebnisse an Listen-/Schleifenbausteine anschließen. Der vorhandene Baustein „Entitäten nacheinander“ behält seine eigene feste Auswahl.

**Farbe → Farbtemperatur:** Kelvin ↔ Mired = `1000000 / Wert`, ohne Rundung. Der Begrenzungsbaustein liefert ganze Kelvin innerhalb Min/Max, .5 wird aufgerundet. Zahlen 1–1000000; Min/Max ganzzahlig und aufsteigend. Texte, Boolean, 0 und nicht endliche Zahlen sind ungültig. Keine RGB-Ausgabe oder Geräteansteuerung. HA-Lichtaktionen verwenden `color_temp_kelvin`; Lampengrenzen können mit den vorhandenen Attributbausteinen `min_color_temp_kelvin` und `max_color_temp_kelvin` gelesen werden.

```javascript
const lamps = await ha.entitiesBy('area', 'wohnzimmer', 'light');
log(lamps.join(', '));
log(ha.temperatureConvert(4000)); // 250 Mired
log(ha.temperatureClamp(7000, 2000, 6500)); // 6500 Kelvin
```

Lokale Simulation: ID `demo`, Bereich = `light.flur`, `binary_sensor.bewegung`; Gerät = `sensor.demo_temperature`; Label = `light.flur`. Andere IDs ergeben dort leere Listen. Echte Zuordnungen nur im HA-Lauf. Bestehende Projekte, Optionen und Autostart-Einstellungen bleiben erhalten.

[231 Blocks JS / 185 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.148](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.148).

## Textvorlagen mit benannten Werten · 0.1.147 {#textvorlagen}

Ab **0.1.147**: **Text → Textvorlage** in Blocks A und Blocks JS. Beispiel: `Die Leistung beträgt {leistung} W` mit dem Eingang `leistung = 33.25` ergibt `Die Leistung beträgt 33.25 W`.

1. Vorlage eintragen und am Eingang einen eindeutigen Namen vergeben, ohne Klammern.
2. Zahlen-, Text- oder Entitätswert anschließen. Für unverändertes `on`/`off` **Zustand von Entität** verwenden; **Wert von Entität** liefert bei diesen Zuständen wahr/falsch.
3. Über das **Zahnrad** weitere benannte Werte hinzufügen, entfernen oder umsortieren. Name und angeschlossener Wert bleiben beim Umsortieren zusammen. Namen sind groß-/kleinschreibungsabhängig: Buchstaben A–Z/a–z, Ziffern und Unterstrich, keine Ziffer am Anfang; maximal 64 Zeichen. Doppelte Namen werden beim Erzeugen abgewiesen.
4. Fehlende Namen bleiben als `{name}` sichtbar. `null`/`undefined` ergeben leeren Text, 0 bleibt `0`, falsch wird `false`, wahr wird `true`. Ein Platzhalter darf mehrfach vorkommen. Eingesetzte Texte werden nicht erneut als Vorlage ausgewertet.
5. <code v-pre>{{</code> und <code v-pre>}}</code> stehen für einzelne literale Klammern: <code v-pre>{{leistung}}</code> ergibt `{leistung}`. Keine Jinja-/JavaScript-Codeausführung aus der Vorlage. Formatierung/Rundung vorher mit den vorhandenen Text-/Zahlenbausteinen erledigen.

**Blocks JS und JS/TS:** `ha.templateText('Leistung {w} W, Zustand {s}', {w: 33.25, s: 'on'})`. Bis zu 32 Werte, 8192 Vorlagenzeichen und 32768 Ergebniszeichen. Unterstützt Text, endliche Zahlen, Boolean und null/undefined; Objekte/Listen, Getter und reservierte Objektnamen werden abgewiesen. Nur eigene benannte Eigenschaften werden gelesen. Keine HA-Verbindung oder Freigabe für diese reine Textoperation erforderlich; angeschlossene Entitätsleser behalten ihre READ-Prüfung.

**Blocks A:** exportiert native HA/Jinja-Ausdrücke für Text, Zahlen, Boolean und null. Keine zusätzliche Integration oder laufende Studio-Runtime für die Textvorlage erforderlich. Die Werte werden nach HA/Jinja-Regeln in Text umgewandelt; die oben genannten Ergebnisgrenzen gelten für JS/TS. Die Vorlage einmal beim Erreichen auswerten; für spätere Änderungen einen Trigger verwenden. Bestehende Projekte und Optionen werden nicht verändert.

[DE/EN/FR](../#textvorlagen) · [226 Blocks JS / 180 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.147](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.147).

**Auf .193 geprüft, 2. Dezember 2026:** Nach Voll- und App-/Optionssicherung aktualisiert. Tatsächliche JS- und Blocks-JS-Läufe bestätigen 33.25, on, false, null, wiederholte/fehlende Platzhalter und literale Klammern. Natives Zahnrad mit drei Eingängen geöffnet; Namen und Werte nach Speichern/Neuladen erhalten. Native Blocks-A-Ausgabe über HA/Jinja erfolgreich gerendert. Alle 73 bisherigen Projekte und Optionen erhalten; eigene Beispiele gestoppt, ohne Autostart. Keine Geräte geschaltet oder HA-Zustände geschrieben. 209 Node- und 18 Server-Tests sowie GitHub-Prüfung inklusive Docker-Build erfolgreich.

## Messwerte berechnen · 0.1.146 {#messwerte}

**Blocks JS → Mathematik** bietet drei Wertebausteine und **Berechnungsreihe zurücksetzen**. Jede Reihe hat einen Namen; verschiedene Namen und Berechnungsarten bleiben getrennt. Maximal 32 Reihen pro Projekt, Namen mit 1–128 Zeichen. Einstellungen einer bestehenden Reihe erst nach Zurücksetzen ändern. Bei Projekt-/App-Neustart beginnt alles neu. Keine automatische Sensoranlage, dauerhafte Speicherung oder HA-Statistiken; vorhandene Projekte und Freigaben bleiben erhalten. Blocks A behält seine nativen HA-Funktionen.

- **Gleitender Mittelwert:** letzte 1–1000 gültige Zahlen, zu Beginn alle vorhandenen Werte. Jeder Aufruf fügt eine Messung hinzu; mehrfaches Aufrufen mit demselben Messwert zählt mehrfach. Nicht zeitgewichtet. Beispiel mit Fenster 3: 10, 20, 30, 40 ergibt 10, 15, 20, 30.
- **Zählerstandsdifferenz:** aktueller minus letzter gültiger, nichtnegativer Stand in derselben Einheit. Erster Wert 0. Bei Rückgang **0 ausgeben**, **neuen Stand zählen** oder **negative Differenz** wählen. Danach gilt der neue Stand als Referenz. Beispiel 100 → 105 → 2: 0, 5 und je Modus 0 / 2 / −103. Ungültige Messungen ändern die Referenz nicht; die nächste gültige Differenz kann den Zeitraum dazwischen mit enthalten. Keine automatische Erkennung eines Zählerüberlaufs.
- **Energie aus Leistung · kWh:** integriert W mit dem Zeitabstand zwischen Aufrufen. `kWh = W × Millisekunden / 3 600 000 000`. **Links** verwendet die vorherige Leistung; **Trapezregel** den Mittelwert beider Messpunkte. Erster Messpunkt 0; die angezeigte Summe ist die Energie seit Beginn dieser Reihe. Standard: maximal 300 Sekunden Lücke, nur positive Leistung. Die Lücke ist auf 0,001–86 400 Sekunden einstellbar. Positive Leistung begrenzt negative Messpunkte auf 0; mit Vorzeichen ist auch negative Nettoenergie möglich. Das Verfahren ist eine Näherung anhand der Messpunkte.
- **Zurücksetzen:** löscht nur die internen Mittelwert-, Zähler- und Energiereihen dieses Namens. Keine HA-Entität oder Historie wird gelöscht.

Zahlen und numerische Zustandstexte mit Dezimalpunkt werden akzeptiert; `unknown`, `unavailable`, leere Texte, boolesche Werte und ungültige Zahlen ergeben `null`. Mittelwert/Zähler behalten ihre bisherigen Werte. Energie behält die Summe, verwirft aber die Zeitbasis; der nächste gültige Messpunkt beginnt ein neues Intervall. Große Zeitlücken und rückläufige Uhr integrieren nichts und setzen eine neue Basis. Ein gleicher Zeitstempel wird ignoriert. HA-Verbindungsabbruch verwirft ebenfalls die Energie-Zeitbasis; keine nachträgliche Berechnung der Ausfallzeit.

Die Bausteine rechnen beim Erreichen im Ablauf. Für laufende Messungen einen Änderungsauslöser oder regelmäßigen Timer verwenden, mit Abstand kleiner als der maximalen Lücke. Zum Erkennen ungültiger HA-Zustände **Zustand von Entität** direkt anschließen; eine vorgeschaltete Umwandlung zu 0 kann diese Information verlieren. Reine Berechnungen benötigen keine neuen Freigaben; Lesen und Ausgeben benötigen weiterhin READ/WRITE. Ergebnisse können über die vorhandenen Sensor-/Datenpunktbausteine ausgegeben werden. Für dauerhafte Energiezähler und das HA-Energiedashboard zusätzlich passende Sensor-Metadaten und Wiederherstellung vorsehen; diese Berechnung erledigt das nicht automatisch.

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

**Geprüft:** 198 Node- und 18 Server-Tests, tatsächlicher Generator, QuickJS JS/TS, gültige/ungültige Messwerte, Zeitlücken, Rückgangsmodi, Konfigurationsgrenzen und Energie-Zeitbasis nach HA-Wiederverbindung erfolgreich. GitHub-Prüfung inklusive Docker-Build erfolgreich. **Auf .193, 2. Dezember 2026:** Nach Voll- und App-/Optionssicherung Mittelwerte 10/15/20/30, Zählerrückgänge 0/2/−103, links 1 kWh und Trapez 1.5 kWh, ungültige Messung, Reset und reale Runtime-Uhr bestätigt. Vorhandene HA-Testwerte 1.25/2.25 ergeben 1.75, ohne Schreibzugriff. Echter Blocks-JS-Lauf bestätigt alle vier Bausteine und Energie über eine Sekunde. Namen, Methoden, Vorzeichen und Lücke 12.125 s nach Neuladen erhalten. Alle 71 bisherigen Projekte und Optionen unverändert; zwei neue Beispiele gestoppt, ohne Autostart. Keine Geräteaktion ausgeführt.

[225 Blocks JS / 179 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.146](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.146).

## Entitätenlisten nacheinander · 0.1.145 {#entitaetenliste}

Blocks JS: **Schleifen → Entitäten nacheinander bearbeiten**. Über die HA-Suche 1–100 Ziele auswählen. Doppelte IDs werden einmal verarbeitet, in der ausgewählten Reihenfolge. Die Liste ist eine Momentaufnahme; während des Laufs hinzugefügte Ziele gehören nicht dazu.

In **je Entität** die Aktionen anschließen. **Aktuelle Listenentität** liefert die aktuelle ID, beispielsweise als Ziel für **Aktionen → HA-Aktion mit Entitätswert**. Dessen optionale Daten sind ein Objekt, z. B. `{brightness: 80}` für `light.turn_on`. Domäne und Dienst müssen zum Ziel passen. WRITE bleibt erforderlich; READ benötigen die tatsächlich verwendeten Lesebausteine. Die Schleife selbst liest keine Zustände.

**Pause dazwischen**: 0–3600 Sekunden, auch Dezimalzahlen. Nur zwischen Einträgen, nie vor dem ersten oder nach dem letzten. Jeder Aktions- und Fehlerzweig wird vollständig abgewartet; Folgebausteine nach der Schleife laufen erst anschließend. **Bei Fehler** wird zuerst ausgeführt; dort liefert **Listenfehler · Text** die Fehlermeldung. **abbrechen** ist Standard; **fortsetzen** arbeitet nach Fehlerzweig und Pause den nächsten Eintrag ab. Ein Fehler im Fehlerzweig beendet immer den Ablauf. Kein Retry und kein automatisches Wiederholen nach Wiederverbindung. Ein bereits an HA übergebener Auftrag lässt sich durch den Abbruch nicht zurücknehmen.

Die neue **HA-Aktion mit Entitätswert** meldet Ablehnungen an den Fehlerzweig zurück. Bestehende Bausteine behalten ihre bisherige Fehlerpolitik; schwerwiegende Runtime-Fehler können das gesamte Projekt stoppen. Die Kontextwerte gelten nur innerhalb der nächsten umgebenden Listenschleife, der Fehlertext nur in deren Fehlerzweig. Maximal vier aktive, auch verschachtelte Abläufe. Keine Persistenz über Projekt-/App-Neustarts. Blocks A verwendet weiterhin die nativen HA-Wiederholungen.

JS/TS: `await ha.forEachEntity(ids, async (id, index) => { await ha.callEntityAction('light.turn_on', id); }, {pauseMs: 250, errorMode: 'continue', onError: async (error, id, index) => log(id + ': ' + error)})`.

Index ab 1; Ergebnis `{processed, failed}` zählt erfolgreiche und fehlgeschlagene Einträge.

**Geprüft:** 180 Node- und 18 Server-Tests, tatsächlicher Generator, QuickJS JS/TS, Reihenfolge, Pause, Fehlerzweige, Freigaben, Verbindungsabbruch und Speichern/Laden DE/EN/FR erfolgreich. GitHub-Prüfung inklusive Docker-Build erfolgreich. **Auf .193, 2. Dezember 2026:** Nach Vollsicherung sowie separater App-/Optionssicherung eigene Sensoren auf 1.25/2.25 gesetzt, Pause mindestens 250 ms, Duplikat nur einmal, Fortsetzung und Standardabbruch bestätigt. Echter Blocks-JS-Lauf mit HA-Mehrfachauswahl bestätigt beide Fehlerzweige und Abschluss; Abbruchmodus erreicht das zweite Ziel nicht. Auswahl, Pause und Modus nach Neuladen erhalten. Alle 69 bisherigen Projekte und Optionen unverändert; zwei neue Beispiele gestoppt, ohne Autostart. Keine Geräteaktion ausgeführt.

[221 Blocks JS / 179 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.145](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.145).

## Mehrere Entitäten prüfen · 0.1.144 {#entitaetengruppe}

**Blocks JS → Logik → Entitäten prüfen**: In der HA-Suche mehrere Entitäten markieren und übernehmen. **alle**, **mindestens eine** oder **keine** wählen und den exakten Zustandstext eintragen, etwa `on`, `off` oder `halb`. Das Ergebnis ist wahr/falsch und passt in einen Falls-Baustein. Für zwei Ziele: beide `on` → alle ist wahr; nur eines `on` → mindestens eine ist wahr; beide `off` → keine ist wahr.

1–100 Entitäten, doppelte IDs werden zusammengefasst. Leere/ungültige Auswahl wird abgewiesen. Fehlt eine gewählte Entität oder ist sie `unknown`/`unavailable`, liefern **alle drei Modi falsch**, auch „keine“. READ für alle Ziele nötig. Nur lesend, keine Geräteaktion oder neue Freigabe. Prüft beim Erreichen im Ablauf; für spätere Änderungen einen Trigger verwenden. Zustandstext `on`/`off` wird hier nicht in wahr/falsch umgewandelt; Groß-/Kleinschreibung beachten.

JS/TS: `ha.entitiesMatch(['switch.a', 'switch.b'], 'on', 'all')`. Modi: `all` (Standard), `any`, `none`. Blocks A behält seine nativen Zustandsbedingungen mit UND/ODER/NICHT; der neue Baustein gehört zu Blocks JS. **166 Node- und 18 Server-Tests** erfolgreich, einschließlich tatsächlichem Generator, QuickJS JS/TS, READ-Prüfung aller Ziele und Speichern/Laden DE/EN/FR. [Bausteinübersicht](../block-catalog) mit 217 Blocks JS und 179 Blocks A · [ZIP / Changelog 0.1.144](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.144).

**Auf .193 geprüft, 2. Dezember 2026:** Nach Vollsicherung und separater App-/Optionssicherung aktualisiert. Tatsächlicher Blocks-JS-Lauf mit zwei eigenen virtuellen Sensoren: all/any/none für on/off ergibt `false / true / false`. JavaScript bestätigt beide on, beide halb und unknown. HA-Mehrfachauswahl sowie Modus nach Speichern/Neuladen erhalten. Alle 67 vorherigen Projekte und Optionen unverändert; zwei neue Beispiele gestoppt, ohne Autostart. Keine Geräteaktionen.

## JSON-Pfad lesen · 0.1.143 {#json-pfad}

Unter **Objekt → JSON-Pfad lesen** das Objekt verbinden, Pfad eintragen und Ersatzwert anschließen. `daten.solar.leistung` liest einen verschachtelten Schlüssel, `geraete[0].wert` einen Wert aus dem ersten Listeneintrag. Listenindizes beginnen bei 0. Ein fehlender Pfad oder ein fehlendes Zwischenobjekt liefert den Ersatzwert; ohne Ersatzwert `null`. Vorhandene Werte `null`, `false`, `0` und leerer Text bleiben unverändert. JSON-Text zuerst in ein Objekt umwandeln.

In JS/TS: `ha.jsonPath({geraete:[{wert:33.25}]}, 'geraete[0].wert', 0)` ergibt `33.25`. Nur eigene Schlüssel und nichtnegative Indizes; keine Wildcards, Funktionsaufrufe, vererbten Schlüssel oder Getter-Aufrufe. Schlüssel `__proto__`, `prototype`, `constructor` sind ausgeschlossen. Höchstens 512 Zeichen und 64 Pfadsegmente. Der Zugriff verändert das Objekt nicht und benötigt keine HA-Verbindung oder zusätzlichen Freigaben. Blocks A nutzt seine nativen Objekt-/Jinja-Bausteine.

Alle **216 Blocks JS und 179 Blocks A** stehen zusätzlich unter dem eigenen Doku-Menüpunkt **[Bausteinübersicht](../block-catalog)** als kategorisierte Bild-/Funktionstabelle. Beschreibungen wurden präzisiert; 158 Node- und 18 Server-Tests erfolgreich, einschließlich tatsächlichem Generator, QuickJS JS/TS und DE/EN/FR-Speichern/Laden. [Release 0.1.143](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.143).

**Live-Test .193, 2. Dezember 2026:** Nach Sicherung aus veröffentlichtem ZIP aktualisiert. Simulation und echte JavaScript-Runtime liefern `[33.25,0.5,99,0,false,"",null]`. Bausteinbild und Erklärung im HA-Katalog geprüft. Alle 66 vorherigen Projekte und Optionen erhalten; eigenes Beispiel gestoppt, ohne Autostart. Keine HA-Entitäten gelesen oder verändert. Blockly-Generator/JS/TS lokal getestet; GitHub-Docker-Build erfolgreich.

## Bausteinübersicht · 0.1.142 {#bausteinuebersicht}

Neben der Projektliste **Bausteinübersicht** öffnen. **Blocks JS** zeigt 215 Bausteine, **Blocks A** 179. Kategorie und Suchfeld filtern nach Name, Funktion oder technischer ID. Bis zu 24 Treffer je Seite; mit Zurück/Weiter blättern. Zurücksetzen entfernt Kategorie und Suchtext.

Jeder Eintrag enthält ein aus den aktuellen Blockly-Definitionen erzeugtes Bild, Funktionsbeschreibung und Wert-/Anweisungs-/Auslösertyp. Der Zahnrad-Hinweis erklärt anpassbare Eingänge oder Zweige. Das Bild lässt sich anklicken und vergrößern. Schließen oder Escape beendet die Vergrößerung; die Übersicht über ihr oberes Schließen verlassen. DE/EN/FR ändern nur die Sprache des Nachschlagewerks.

Der Editor bleibt mitsamt ungespeicherten Entwürfen erhalten. Keine HA-Abfragen, ausgeführten Aktionen oder gespeicherten Projektänderungen. Die Beispiele enthalten sichere Demo-IDs. Import-/Kompatibilitätsblöcke sind gesondert gruppiert und benötigen geprüfte HA-Zuordnungen; CallMeBot benötigt die entsprechende Einrichtung. **Wert von Entität** wandelt on/off in wahr/falsch um; **Zustand von Entität** liefert den unveränderten Text on/off.

Lokal: **150 Node- und 18 Server-Tests** erfolgreich; alle **394 Bausteinbilder** im Browser geladen. [Release mit ZIP und Changelog](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.142).

**Auf .193 am 1. Dezember 2026 geprüft:** Nach Sicherung aus dem veröffentlichten ZIP aktualisiert; alle 394 Bilder, Suche, Kategorien, DE/EN/FR und Vergrößerung erfolgreich. Ein ungespeicherter Testentwurf blieb erhalten und wurde danach verworfen. Alle 66 gespeicherten Projekte und App-Optionen unverändert. Kein Projekt gestartet oder HA-Aktion ausgeführt; GitHub-Prüfung inklusive Docker-Build erfolgreich.

## Projektdaten, Antworten und Kalender · 0.1.141 {#projekt-daten-antworten-kalender}

Die acht neuen Bausteine gelten für **Blocks JS** und dieselben APIs für **JS/TS**.
Blocks A behält seine nativen HA-Funktionen. Projekte, Optionen und Freigaben
werden nicht migriert oder automatisch erweitert.

### System: virtuelle Datenpunkte

**Virtuellen Datenpunkt definieren** legt einen Datenpunkt mit technischem
Schlüssel, Anzeigename, Typ **Zahl / Text / Logikwert**, Einheit und Startwert an.
Die Einheit ist nur für Zahlen erlaubt. Den Startwert als passenden Wertbaustein
anschließen. **Dauerhaft speichern** ist standardmäßig eingeschaltet.
Danach **Datenpunkt setzen**, **Wert des Datenpunkts** und **HA-Entität des
Datenpunkts** verwenden. Definieren und Setzen warten auf Bestätigung; nachfolgende
Blöcke lesen den bestätigten Wert. Dezimalzahlen bleiben erhalten.

Jeder Benutzer und jedes Projekt erhält einen eigenen Namensraum:
`sensor.logic_studio_<Projektkennung>_<Schlüssel>`. WRITE für diese konkrete
Entität ist erforderlich; bei fehlender Freigabe nennt die Fehlermeldung die ID.
Bestehende fremde Sensoren werden nicht überschrieben. Maximal 32 Datenpunkte
pro Projekt, vier gleichzeitige Aufträge; Textwerte höchstens 255 Zeichen.
Technische Schlüssel: Kleinbuchstaben, Zahlen und Unterstriche, beginnend mit
einem Buchstaben, maximal 48 Zeichen.

Dauerhafte Werte liegen atomar in den **App-Daten**, getrennt nach Benutzer und
Projekt. Beim nächsten Definieren nach Projekt-/App-Neustart wird der gespeicherte
Wert wiederhergestellt, nicht erneut der Startwert. Dafür das Definieren unter
**Beim Projektstart** verwenden und bei Bedarf den bestehenden Projekt-Autostart
aktivieren. Ohne dauerhafte Speicherung gilt nach einem neuen Runtime-Start
wieder der Startwert. Typ oder Speicherart eines bestehenden Punktes ändern
erfordert einen neuen Schlüssel; vorhandene gespeicherte Werte werden nicht gelöscht.

Dies erzeugt einen von der App verwalteten **HA-Zustand**, keinen registrierten
Integrationssensor und keinen physischen Gerätebefehl. Nach HA-Neustart wird er
beim nächsten Definieren wieder veröffentlicht. Manuelle Änderungen in den
HA-Entwicklerwerkzeugen ändern den gespeicherten App-Wert nicht. Projekt-JSON
enthält die Definition, nicht die privaten gespeicherten Werte. Eine Kopie als
neues Projekt bekommt einen neuen Namensraum. App-Daten im Backup einschließen.

### Sendto: Benachrichtigung mit Antworten

**Benachrichtigung mit Antworten** benötigt einen vorhandenen Companion-Dienst
`notify.mobile_app_…`, Nachricht und optionalen Titel. Über das **Zahnrad** eine
bis drei Schaltflächen hinzufügen, entfernen oder umordnen; Texte und verbundene
Aktionen bleiben beim Umordnen zusammen. Jeder Zweig hat einen eindeutigen
technischen Antwortschlüssel und einen sichtbaren Schaltflächentext.

Erforderlich sind WRITE für den Benachrichtigungsdienst und EVENT für
`mobile_app_notification_action`. Es werden keine Freigaben automatisch gesetzt.
Die Ereignisüberwachung beginnt vor dem Senden. Jede Anfrage bekommt eigene
Antwort-IDs: Eine Antwort eines anderen Aufrufs oder ein späterer zweiter Klick
führt den Zweig nicht erneut aus. Es wird auf Sendeannahme und passende Antwort
gewartet. Der äußere Ablauf geht nach Antwort, Zeitlimit oder Fehler weiter.

**Benachrichtigungsergebnis** ist nur innerhalb der Zweige verfügbar: Grund
`response`, `timeout`, `error` oder `disconnected`, Antwortschlüssel und Fehlertext.
Zeiten im Editor sind Sekunden, in JS/TS Millisekunden. Maximal vier wartende
Anfragen, Zeitlimit 50 ms bis 24 Stunden. Projektstopp/Neustart verwirft wartende
Antworten; Verbindungsabbruch liefert `disconnected`. Die bereits versendete
Benachrichtigung wird dadurch nicht vom Telefon entfernt. Smartphone-Zustellung
und Anzeige der Schaltflächen hängen von Companion-App und Geräteeinstellungen ab.

### Datum und Zeit: Kalendertermine

**Kalendertermine abfragen** verwendet die HA-Entitätenauswahl für `calendar.…`,
Start, Ende und optional **Titel enthält**. Groß-/Kleinschreibung wird ignoriert,
ein leerer Filter nimmt alle Titel. Zeitpunkte als Datum, Zeitstempel in
Millisekunden oder ISO-Text mit ausdrücklicher Zeitzone angeben. Maximal 366 Tage
und 1000 Termine je Abfrage; größere Antworten erzeugen einen Fehler statt einer
unbemerkten Kürzung. Nur READ erforderlich, keinerlei Terminänderungen.

Im Erfolgszweig liefert **Kalenderergebnis → Termine** eine Liste mit `summary`,
`start`, `end`, `allDay`, `description` und `location`. Eine leere Liste ist Erfolg.
Im Fehlerzweig **Fehlertext** verwenden. Ganztägige Anfangs-/Enddaten bleiben
unverändert; ihr Enddatum ist exklusiv. Zeitgrenzen und Wiederholungen löst der
HA-Kalender für den angefragten Zeitraum auf. Zur Verarbeitung Listen-/Objektblöcke
verwenden. Vorhandene Kalender müssen eingerichtet sein.

**Testlauf** verwendet ausdrücklich simulierte Datenpunkte, einen Beispieltermin
und die erste Benachrichtigungsantwort. Er schreibt keine dauerhaften Werte,
liest keinen echten Kalender und sendet nichts an ein Telefon.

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

## Zustandswerkzeuge · 0.1.140 {#zustandswerkzeuge}

Die neuen Bausteine gelten für **Blocks JS** und die JS-/TS-Runtime. Blocks A
behält seine nativen HA-Aktionen, Wartefunktionen sowie Zustands-/Zahlenauslöser.
Bestehende Projekte werden nicht umgebaut. Vorhandene Lesefreigaben und
WRITE-Freigaben gelten weiterhin; die Auswahl einer Entität erteilt keine Rechte.

### Aktionen

**Aktion ausführen und Zustand abwarten:** Aktionsziel und Aktion wählen,
bei Bedarf einen Daten-/Objektbaustein anschließen. Unter **Beobachte** die
Rückmelde-Entität wählen, Zielzustand als HA-Text (z. B. `on`) und Zeitlimit
in Sekunden einstellen. Die Rückmeldung darf von einer anderen Entität stammen.
**erreicht** läuft erst nach Annahme der Aktion und beobachtetem aktuellem
Zielzustand. **Zeitlimit / Fehler** fängt Timeout, Ablehnung und Verbindungsabbruch
ab. **Ergebnis der Zustandsaktion** liefert innerhalb dieser Zweige `success`,
`timeout`, `action_error` oder `disconnected`. Danach geht der äußere Ablauf weiter.
Es gibt keinen automatischen Wiederholungsversuch. Ein Timeout nimmt keine
bereits gestartete Aktion zurück. Eine optimistische HA-Entität kann keine
unabhängige Bestätigung der physischen Gerätebewegung liefern.

### Konvertierung

**Ein/Aus-Zustand prüfen** besitzt die Zweige **on**, **off** und
**unbekannt / nicht verfügbar**. Er prüft beim Erreichen des Bausteins, ist kein
Trigger. **Ein/Aus-Zustand von** liefert den Text `on`, `off` oder `unknown`.
Alle anderen, fehlenden oder nicht verfügbaren Zustände ergeben `unknown`.
Die vorhandenen Bausteine bleiben unverändert: **Wert von Entität** wandelt
Schalterzustände in wahr/falsch um; **Zustand von Entität** liefert den Rohtext.

### Trigger

- **Wenn Zustand bestehen bleibt:** Entität, gewünschten Textzustand und
  Haltezeit wählen. Erst ein nachfolgender Wechsel in diesen Zustand startet die
  Zeit. Einmal nach ununterbrochener Haltezeit ausführen. Andere Zustände brechen
  die Zeit ab; reine Attributänderungen setzen sie nicht zurück. `0` bedeutet
  Ausführung direkt beim Wechsel. Kein impliziter Projektstart-Auslöser.
- **Wenn Zahlenwert eine Schwelle kreuzt:** **über** oder **unter**, Schwelle
  und nichtnegative Hysterese einstellen. Beispiel über `100`, Hysterese `5`:
  auslösen bei `>100`, erst bei `<=95` wieder scharfschalten. Unter `100`:
  auslösen bei `<100`, erst bei `>=105` wieder scharfschalten. Kein Startimpuls;
  leere, unbekannte oder nicht numerische Werte lösen nicht aus. Nach ungültigen
  Werten beginnt die Beobachtung mit einem gültigen Ausgangswert neu.

### Timeouts

- **Entprellen:** Letzten Aufruf nach einer Ruhezeit ausführen. Weitere Aufrufe
  desselben Namens verschieben die Zeit und ersetzen den wartenden Inhalt.
- **Drosseln:** Ersten Aufruf sofort ausführen, weitere im Zeitraum ignorieren.
  Kein Nachlauf; ein noch laufender Callback desselben Namens wird nicht überlappt.
- **Zeitfilter stoppen:** Wartendes Entprellen oder eine Drosselsperre aufheben.
  Bereits laufende Aktionen können nicht zurückgenommen werden.

Namen gelten pro Projekt; für unabhängige Abläufe unterschiedliche Namen wählen.
Die äußeren Blöcke nach einem Zeitfilter warten nicht auf dessen Callback.
Innerhalb des Callbacks bleiben Aktionen von oben nach unten geordnet.
UI-Zeiten sind Sekunden, JS-/TS-Zeiten Millisekunden; höchstens 24 Stunden.
Live-Timer werden ungefähr alle 50 ms geprüft, ohne Echtzeitgarantie. Projektstopp
verwirft Timer. Verbindungsverlust verwirft wartende Filter und Haltezeiten und
beendet Zustandsaktionen mit `disconnected`. Nach Wiederverbindung beginnt eine
neue Beobachtung; keine nachgeholten Start-/Schwellwertimpulse. Keine persistente
Zeitmessung über App-Neustarts.

**Testlauf** verwendet virtuelle Zeit und ausdrücklich simulierte Zustandswechsel,
keine echten Geräte. Der simulierte Erfolg ersetzt keinen Test der Rückmeldung
eines realen Geräts. Neue API-Namen stehen auch unter **Skript-API anzeigen**.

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

## Beim Projektstart {#beim-projektstart}

### Praxistest und Entitätswerte · 1. Dezember 2026

Der Nutzer hat **Beim Projektstart** im Projekt „teich fake“ erfolgreich geprüft: Der aktuelle Schalterwert wird beim Start ausgewertet und die zugehörigen Sensoren erhalten die vorgesehenen Werte. Im gezeigten Aufbau setzt die Pumpenprüfung bei wahr `150`, bei falsch `0`; die Lampenprüfung setzt entsprechend `16` oder `0`. Der Nutzer bestätigte: „funktioniert sauber“. Dies ist ein Nutzer-Praxistest, kein zusätzlicher automatisierter Test.

Home Assistant liefert für Schalter die Zustände `on` und `off`. Die Blocks-JS-Bausteine unterscheiden sich:

| Baustein | Ergebnis bei eingeschaltetem Schalter | Ergebnis bei ausgeschaltetem Schalter | Passender Vergleich |
| --- | --- | --- | --- |
| **Wert von Entität** | `true` (wahr) | `false` (falsch) | wahr / falsch |
| **Zustand von Entität** | `"on"` | `"off"` | Text on / off |

Die Umwandlung erfolgt in Logic Studio, nicht in der Entität. „Nach Logikwert“ ist bei diesem Schalterwert nicht nötig, darf aber bleiben. Einen booleschen Wert nicht mit dem Text `on` oder `off` vergleichen. Diese Zuordnung gilt für die genannten Schalterzustände, nicht pauschal für alle Sensorwerte.

Für die Initialisierung die Prüfungen und Aktionen in **Beim Projektstart** einhängen. Nach Änderungen **Speichern → Stoppen → Play**. Die Option **Beim Start der App ausführen** aktiviert den gespeicherten App-Autostart. Spätere Schalteränderungen benötigen einen separaten Änderungsauslöser. Debug im Zweig läuft nur, wenn dessen Bedingung erfüllt ist; Debug unter dem gesamten Falls-/Sonst-Block liest nach der bestätigten Sensor-Ausgabe.

**Blocks-JS-Autostart ab 0.1.138:** Im gewünschten Projekt **Beim Start der App ausführen** aktivieren und **Speichern**. Nach App-Neustart oder Update übersetzt die App den gespeicherten Blockly-Arbeitsbereich ohne offenen Browser neu und startet ihn mit den bisherigen Runtime-Freigaben. Play allein setzt die Option nicht. Bestehende Projekte ohne gespeicherte Option bleiben aus; Funktionsplan-, JS- und TS-Autostart bleiben erhalten. 105 lokale Tests erfolgreich, einschließlich gespeichertem Autostart und neuer Serverinstanz mit abgefangenem Runtime-Start. Kein HA-Livetest von 0.1.138.

**Arbeitsfläche ab 0.1.137:** Punkteraster ohne Einrasten. Mausrad verschiebt die Ansicht; Shift + Mausrad verschiebt horizontal. Strg + Mausrad zoomt. Zoomtasten und Pinch sind ebenfalls verfügbar. Gespeicherte Blockpositionen bleiben erhalten.

## Zustandstrigger mit mehreren Zweigen {#zustandstrigger-reihenfolge}

1. Unter **Trigger → Wenn Entität ihren Wert ändert** die Entität wählen.
2. **Zustand** oder **Attribut** auswählen. Bei einem Rollo etwa `current_position` verwenden; `halb` ist nur dann ein Zustand, wenn die Entität diesen Text tatsächlich liefert.
3. on/off-Zweige bearbeiten. Pro Zweig **Text** oder **Zahl** einstellen, etwa `50` für eine Zwischenposition.
4. Im Zahnrad **weiterer Zustand** hineinziehen, optional **sonst** ergänzen. Zweige lassen sich umordnen; angeschlossene Aktionen bleiben zugeordnet. Doppelte Werte verhindern den Start.
5. Aktionen in die Zweige setzen, speichern und **Play** starten. Ein Wertwechsel führt den passenden Zweig aus; der Anfangszustand beim Start löst noch keinen Zweig aus.

Die vorhandenen Neuer-/Alter-Wert-Blöcke funktionieren auch in den neuen Zustands- und Attributzweigen. Unter **Logik** stehen im Vergleich neben wahr/falsch die Texte on/off bereit.

**Schreiben vor Lesen:** Beide JS-Sensorbausteine warten auf die HA-Schreibbestätigung. Erst danach werden die folgenden Blöcke ausgeführt. Debug liest somit bei `on` den geschriebenen Wert `1.5`, bei `off` den Wert `0`. Normale HA-Ausgaben warten auf die Auftragsannahme; Timer und explizite Callback-Blöcke bleiben eigene Fortsetzungen.

Felder werden beim Verlassen ohne Enter übernommen. Laufender alter Code wird markiert: **Speichern → Runtime neu starten**. Links im Protokoll entfernt **Protokoll leeren** lokale und gespeicherte Meldungen dieses Projekts ohne Prozessstopp. Neue Meldungen werden weiterhin erfasst.

**Prüfung:** 99 lokale Tests einschließlich des exportierten Beispiels im echten QuickJS-Runner mit verzögerter, nachgebildeter HA-Antwort. Zusätzlich am 28.11.2026 nach Vollsicherung auf HA 2026.11.3 (.193, Port 80) live geprüft: Blocks-JS-Zustands-/Attributzweige, Schreiben vor Debug, Dezimalfeld ohne Enter, Hinweis auf alten Runtime-Code und Protokoll-Leeren. Testwerte wiederhergestellt, Projekte und Freigaben erhalten; Beispiele gestoppt. [Live-Testnachweis](../#zustandstrigger-reihenfolge).

## Änderungsauslöser und Entitätenauswahl {#entitaetsauswahl-kompakte-trigger}

Unter **Trigger** einen Auslöser für eine Entität, mehrere Entitäten oder ein Attribut wählen. Seit **0.1.135** sind diese Bausteine kompakt mehrzeilig aufgebaut. Lange Anzeigen sind gekürzt, gespeicherte IDs bleiben vollständig.

1. Beim Mehrfachauslöser auf das Entitätsfeld klicken. Nach Name oder ID suchen; mehrere Treffer markieren oder wieder abwählen.
2. **Übernehmen** speichert die Auswahl. **Schließen** verwirft die unbestätigte Auswahl. Bestehende Komma-/Leerraumlisten bleiben kompatibel.
3. Die Bedingung **wurde geändert** verwenden und Logik sowie Debug-Ausgaben in den Auslöser setzen.
4. Speichern und **Play** starten. Dann läuft der Inhalt bei einer Zustandsänderung erneut. Frei stehende Blöcke werden nur beim Start ausgeführt.

Die Auswahl erteilt keine Runtime-Rechte. Die überwachten Entitäten benötigen READ-Freigabe; schreibende Ziele weiterhin WRITE. Bei Schaltern liefert **Zustand von Entität** `on`/`off`. **Entität vorhanden** prüft nur die Existenz.

**Geprüft:** 285 Bausteine, 51 direkte Entitätsfelder und 80 lokale Tests. Auswahl und kompakte Zeilen in DE/EN/FR geprüft; kein HA-Livetest für 0.1.135.

## Sensorzustand setzen {#sensorzustand-setzen}

### Dezimalzahl direkt eingeben {#sensor-dezimalzahl}

Seit **0.1.134**: Wähle unter **System → Sensorzustand setzen · Dezimalzahl** einen Sensor und gib den Wert direkt ein. Vorgabe `0.5`, etwa `33.25` mit Punkt als Dezimaltrennzeichen. Es erfolgt keine Ganzzahlrundung; Speichern und Neuladen erhalten den Wert. Der bisherige Baustein mit Werteingang bleibt verfügbar. WRITE-Freigabe und Sensorattribute werden wie beim bisherigen Baustein behandelt. Blocks A benötigt die laufende Studio-App.

**Geprüft:** 72 lokale Tests sowie nach Sicherung auf HA 2026.11.3 die Werte `0.5` und `33.25`: Blocks JS per Play, Blocks A über die generierten und geprüften Ereignisdaten. Beide Zahlenfelder nach Neuladen bestätigt, Einstellungen und Attribute erhalten.

Ab **0.1.133** findest du unter **System** den Baustein **Sensorzustand setzen**. Wähle einen vorhandenen `sensor.*` mit der HA-typischen Auswahl und verbinde eine Zahl, einen Text oder eine Berechnung mit dem Werteingang. Zahlen müssen endlich sein, Texte dürfen höchstens 255 Zeichen enthalten.

Der Sensor braucht eine WRITE-Freigabe, etwa in `runtime_write_entities`. Der Baustein erzeugt beispielsweise:

```js
ha.setSensorState("sensor.example", 40 + 2);
```

**Testlauf** simuliert den Zugriff. **Speichern → Play** führt ihn in der Studio-Runtime aus. Einheit, Geräteklasse und andere Attribute bleiben erhalten. Es wird kein Gerät geschaltet und kein dauerhafter Sensor angelegt. Die zuständige Integration kann den Wert später ersetzen. Fehlende WRITE-Freigaben und Schreibfehler erscheinen im Runtime-Protokoll.

Im gesicherten HA-Livetest ergab die Berechnung **42 W**. Nach Entfernen der temporären Freigabe wurde ein weiterer Schreibversuch abgewiesen; die ursprünglichen Freigaben blieben erhalten.

## Erstes Beispiel

Der Testlauf liest einen simulierten Entitätszustand und schreibt ihn ins Protokoll.

1. Wähle **Neues Projekt → Blocks JS**. Öffne **System** und ziehe **debug output** in den Arbeitsbereich.
2. Ziehe **Zustand von Entität** aus derselben Kategorie in den freien Werteanschluss von **debug output**. Wähle deine Testentität. Im Bild ist es `binary_sensor.bewegung`.
3. Wähle **Testlauf starten**. Unter **Protokoll** stehen der gelesene Zustand und die Ausgabemeldung. In der Demo steht dort `on`. Der Testlauf sendet hier keinen Schaltbefehl.

[![Blocks JS mit verbundenem Entitätsblock und Zustand on im Protokoll](/images/logic-studio/user-guide/blocks-js-de.png)](/images/logic-studio/user-guide/blocks-js-de.png)

## Funktionen

### System, Aktionen und Sendto

Lies Entitäten, schalte freigegebene Ziele, sende Nachrichten oder nutze eine Verlaufsabfrage. Dynamische Anschlüsse nehmen zum Beispiel eine Entitäts-ID aus einer Schleife an.

### Trigger, Datum und Timeouts

Starte Aktionen bei Zustandsänderung, Astrozeit oder Zeitplan. Nutze einfache oder benannte CRON-Pläne, Verzögerungen und Intervalle. Benannte Läufe lassen sich stoppen.

### Werte bearbeiten

Konvertierung, Objekt, Logik, Mathematik, Text, Listen und Farbe liefern Werte, die du in andere Blöcke stecken kannst. Schleifen wiederholen Abläufe.

### Variablen und Funktionen

Speichere Zwischenwerte in Variablen. Funktionen bündeln Schritte, können Werte zurückgeben und lassen sich erneut aufrufen.

### ioBroker-Import

Öffne im Expertenmodus **ioBroker-Export einfügen**, füge den Export ein und prüfe die Übersicht. Wähle HA-Entitäten ausdrücklich zu und beachte Hinweise direkt am Block.

### Berechnete ioBroker-ID auf Existenz prüfen

Wenn dein ioBroker-Skript eine ID aus mehreren Textteilen zusammensetzt, kannst du sie mit dem importierten Block `state_exists_var` prüfen.

1. Öffne die Importprüfung und trage im Feld **ID-Zuordnung (JSON)** die fertig zusammengesetzte ioBroker-ID und die dazugehörige HA-Entitäts-ID ein, zum Beispiel `{"0_userdata.0.garten.pumpe":"switch.gartenpumpe"}`. Das Feld findest du auch am importierten Block.
2. Gib die zugeordnete Entität in den App-Einstellungen unter `runtime_read_entities` frei, sofern sie noch keine Schreibfreigabe hat.
3. Speichere das Projekt und starte **Play**. Eine vorhandene HA-Entität ergibt `true`, eine zugeordnete, aber fehlende Entität `false`. Fehlt für die berechnete ID ein Eintrag, stoppt der Lauf und nennt die ID im Protokoll. Ergänze den Eintrag am Block und starte erneut.

### Einen ioBroker-Datenpunkt als HA-Helfer übernehmen

Wenn dein Blockly-Export den Block **Datenpunkt erzeugen** (`createState`) enthält, kannst du den Wert in einem Home-Assistant-Helfer speichern. Der Helfer erscheint in Home Assistant unter **Einstellungen → Geräte & Dienste → Helfer**.

1. Öffne **Expertenwerkzeuge → ioBroker-Export einfügen** und klicke nach dem Einfügen auf **Import prüfen**.
2. Wähle für die ioBroker-ID eine der drei Möglichkeiten:
   - **Helfer zuordnen** verwendet einen vorhandenen Helfer. Sein aktueller Wert bleibt erhalten.
   - **Helfer anlegen** schlägt aus dem Datentyp einen Schalter, Zahlen- oder Texthelfer vor. Prüfe und bestätige den Namen. Das Anlegen erfordert ein HA-Administratorkonto. Ein unterstützter fester Startwert wird einmalig gesetzt. Bei einem berechneten Startwert kannst du einen Helfer in HA vorbereiten und zuordnen.
   - **Später zuordnen** lässt die Zuordnung offen. Öffne das Projekt und wähle vor dem Start im importierten Block eine passende HA-Entität aus.
3. Prüfe, ob die Blöcke zum Erzeugen, Lesen und Aktualisieren derselben ioBroker-ID auf dieselbe HA-Entität zeigen. Wähle **Als Projekt öffnen** und speichere das Projekt.
4. Gib den Helfer in den App-Optionen unter `runtime_read_entities` und für das Aktualisieren zusätzlich unter `runtime_write_entities` frei. Starte das gespeicherte Skript mit **Play**. Das Skript greift auf den aktuellen Wert des Helfers zu, auch wenn du ihn in Home Assistant änderst.

Im Beispiel wird ein Zahlenhelfer mit **17** angelegt. Im Protokoll steht beim ersten Start **17** und das Skript schreibt **42**. Nach einem Skriptneustart steht im Protokoll **42**. So kannst du prüfen, ob der Startwert nur bei der Anlage gesetzt wurde. [Blockly-Beispiel](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/ha-logic-studio-pro-v0.1.122/ha_logic_studio_pro/tests/fixtures/iobroker-create-state.xml)

### HTTP in importierten Blöcken

Ordne einen freigegebenen HA-REST-Befehl zu. URL, Timeout und zusätzliche Request-Header werden in HA konfiguriert. Der importierte Content-Type steht als Vorgabe im POST-Block.

### Testlauf und Play

Der Testlauf simuliert. Speichere vor Play und schau im Protokoll nach, ob die echte HA-Aktion ausgeführt wurde.

## Einen Import Schritt für Schritt prüfen

1. Öffne das Projektmenü und schalte den **Expertenmodus** ein. Öffne im Editor **Expertenwerkzeuge → ioBroker-Export einfügen**.
2. Füge das Blockly-XML oder einen ioBroker-JavaScript-Export mit eingebetteten Blockly-Daten ein. Klicke **Import prüfen**. Die Liste zeigt, welche Blöcke übernommen wurden und wo eine Zuordnung fehlt.
3. Klicke **Als Projekt öffnen** und ergänze die Hinweise direkt an den betroffenen Blöcken. Bei einem importierten POST trägst du beispielsweise den HA-REST-Befehl ein, der die Header und den Zeitrahmen definiert.
4. Speichere den Entwurf und starte zuerst den **Testlauf**. Für die echte Ausführung wähle danach **Play**. Öffne das **Protokoll**, kontrolliere die Ausgabe und beende den Lauf mit **Stopp**.

## Wenn etwas nicht klappt

Wenn der Import einen Platzhalter zeigt, lies den Blockhinweis und ersetze oder ergänze den Block vor dem Start.
