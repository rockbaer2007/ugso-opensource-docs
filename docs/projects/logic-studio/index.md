---
title: HA Logic Studio Pro und archivierter Vorgänger
description: HA Logic Studio Pro 0.1.162 · Rezeptbibliothek und Projektversionen.
---
# <img class="package-icon" src="/images/logic-studio/icon.svg" width="40" height="40" alt=""> HA Logic Studio Pro {#logic-studio}

**HA Logic Studio Pro bleibt aktuell.** [Zur aktuellen Pro-Dokumentation](#ha-logic-studio-pro). Archiviert ist das ursprüngliche **UGSo Logic Studio**: Statuspaket **0.1.13**, Editor **0.1.12**, `stage: deprecated`. Es wird nicht weiterentwickelt. Bestehende Projekte, Einstellungen und Exporte bleiben nutzbar; keine automatische Migration oder Abschaltung.

## UGSo Logic Studio – Archiv {#ugso-logic-studio-archive}

Die folgenden Angaben und Testberichte beschreiben den historischen Entwicklungsstand des ursprünglichen Editors.

**0.1.12 – öffentliches Testupdate, 8. November 2026.** Oberfläche und Dokumentation sind jetzt **DE/EN/FR**. Logic Studio ist eine eigene HA-App für grafische Funktionspläne, unabhängig von Grafik Visual Studio und Blocks for HA. Die React-Flow-Zeichenfläche mit eigenen Bausteinen, typgeprüften Verbindungen, Zoom und MiniMap bleibt erhalten; Bibliotheken und Lizenzen sind lokal enthalten.

::: warning Testversion
Zuerst auf einem Testsystem installieren und vorher ein vollständiges Backup erstellen. Native Detailoptionen werden zunächst als JSON bearbeitet. Die App schreibt keine Automationen oder Skripte in HA zurück und schaltet keine Geräte. Erzeugte Ausgaben immer prüfen und selbst in HA installieren.
:::

[GitHub-Testrelease und ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/logic-studio-v0.1.12) · [Quellcode im Sammel-Repository](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/logic_studio)

## HA Logic Studio Pro – aktuell {#ha-logic-studio-pro}

### Rezeptbibliothek und Projektversionen · 0.1.162

**Rezeptbibliothek** und **Projektversionen** haben eigene Einträge neben dem Projektbaum. Vier mitgelieferte Rezepte bieten Geräte-/Entitätszuordnung und Code-Vorschau. Rezeptupdates zeigen Ausgangsvorlage, lokalen Stand und neue Vorlage; lokale Änderungen werden nur nach ausdrücklicher Auswahl ersetzt. Neue Rezepte bleiben ungestartete Entwürfe. Der Projektverlauf hält bis zu 30 Stände pro Benutzer/Projekt vor und kann ein einzelnes Projekt wiederherstellen, auch nach dessen Löschung. Laufende Projekte, ungespeicherte Änderungen und konkurrierende Browserstände blockieren die Übernahme. Autostart des gewählten Projekts wird ausgeschaltet; HA-Dateien, andere Projekte, Optionen und Runtime-Daten bleiben erhalten.

[Anleitung: Rezepte und Versionen](./user-guide#recipes-versions) · [ZIP 0.1.162](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.162). Der Verlauf beginnt mit dieser Version und ersetzt kein HA-Backup.

**Auf .193 / HA 2026.12.2 geprüft:** Gerätefilter, echtes Lesen nach HA-Bereitschaft, Vorlagenvergleich, ausdrücklich freigegebenes Ersetzen, Versionswahl und Wiederherstellung einschließlich gelöschter Projekte erfolgreich. Laufende und ungespeicherte Projekte geschützt; ein zweites Projekt blieb unverändert. Nach Löschen und Neuladen wurde eine neue ID vergeben. YAML-Syntax und Grundstruktur geprüft, keine Automation aktiviert. 316 Node- und 78 Python-Tests sowie Container-CI erfolgreich. Alle 86 vorhandenen Projekte, fünf Ordner, ursprünglichen YAML-Dateien und App-Optionen erhalten; Schreibfreigabe bleibt aus. Eigene Projekte aus der aktiven Liste entfernt; deren wiederherstellbare Historie bleibt erhalten.

### Skriptstopp, variable Timer und JSON-Import · 0.1.161

Unter **Timeouts** ergänzen **Pause in ms** und **Dauer** die festen Zeitfelder. **Dauer** rechnet Zahlen aus ms/s/min um. Bekannte Blockly-Variablennamen direkt in ursprünglichen ioBroker-Zeitfeldern werden ebenfalls übernommen. Unbekannte Namen und freie Codeausdrücke bleiben nicht ausführbare Platzhalter zur manuellen Prüfung; Textfeld-Code wird nicht ausgeführt. Die dynamische Pause wartet auch innerhalb eigener Funktionen korrekt.

Projektstopp und Neustart warten auf das Ende des isolierten Workers; alte Antworten und Wiederverbindungen können keinen neuen Lauf fortsetzen. Bereits an HA gesendete Aktionen lassen sich nicht zurücknehmen. Variable Blockly-Timeouts und Intervalle werden korrekt importiert. Pause und Timer erwarten ganze Millisekunden (0–2147483647, Intervall größer null); numerische Zustandstexte vorher in Zahlen umwandeln. Live-Verarbeitung mindestens im 50-ms-Takt, Simulation mit virtueller Zeit.

JSON-Datenpunkte erscheinen als `JSON → input_text`, nicht als eigener HA-Helfertyp. Ein gültiger Startwert wird kompakt mit maximal 255 Zeichen und 20 Verschachtelungsebenen gespeichert. Fehlerhafte, fehlende oder größere Werte sperren die automatische Helferanlage. Für größere Daten MQTT/Attribute oder eine externe Speicherung nutzen. Objekte ausdrücklich vor dem Schreiben in JSON-Text umwandeln, gelesenen Text bei Bedarf parsen. Keine automatische Konvertierung aller Folgebefehle oder Erweiterung von Freigaben; bestehende Projekte und IDs bleiben erhalten.

Auf .193 unter HA 2026.12.2 erfolgreich geprüft: Stopp/Neustart verhinderte den alten Timer-Schreibzugriff; der neue Lauf schrieb nach berechneter Pause einmal 75 und blieb auch nach der alten Frist bei 75. Blockly lieferte PAUSE_OK, TIMEOUT_OK und INTERVAL_OK. JSON-Helfer mit kompaktem Startwert angelegt, beide Fundstellen zugeordnet und derselbe Text live gelesen; ungültige und zu große Werte sperrten die Anlage. Eigene Tests bereinigt, HA-Prüfung erfolgreich. Alle 86 Projekte, fünf Ordner, ursprünglichen YAML-Dateien und Optionen unverändert; Template-Schreibfreigabe bleibt aus. 309 Node- und 74 Python-Tests sowie Container-CI erfolgreich.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/lifecycle-import.md) · [ZIP 0.1.161](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.161).

### Entitätsverwendung, AVG und PLAUS · 0.1.160

Studio-Projekte einschließlich ungespeicherter Änderungen nach HA-Entitäten durchsuchen.
Fundstellen öffnen die Codezeile oder den Blockly-/Funktionsplan-Baustein. AVG und PLAUS
mit 2–16 Messeingängen, DELTA und MIN/MAX/AVG/ERR sind in Simulation, Runtime und Export
verfügbar. Bestehende Projekte und Berechnungen bleiben erhalten.

Auf .193 unter HA 2026.12.2 erfolgreich geprüft: AVG 1.2; PLAUS bei DELTA 3: 2.5 / ERR FALSE, bei 0.1: 1.2 / ERR TRUE, bei 0: 1.2 / ERR FALSE. Native HA-YAML-Ausgabe ebenfalls ausgeführt. Suche und Navigation für Funktionsplan, Blockly und ungespeicherten JavaScript-Code geprüft. Eigene Tests bereinigt; alle 86 Projekte, fünf Ordner, ursprünglichen YAML-Dateien und Freigaben unverändert. Template-Schreibfreigabe bleibt aus.

[Anleitung und Grenzen der Suche](./user-guide/function-plan#usage-math) · [ZIP / Prüfbericht 0.1.160](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.160).

### Zusätzliche Template-Optionen · 0.1.159

Attribute, Binärsensor-Verzögerungen und `last_reset` sowie gemeinsame Trigger,
Bedingungen, Aktionen und Variablen in einem strukturierten Dialog bearbeiten.
Betroffene Entitäten werden angezeigt; gemeinsame Änderungen benötigen eine
Bestätigung. Änderungsvorschau, Sicherung und HA-Prüfung bleiben vorgeschaltet.
Auf .193 unter HA 2026.12.2 erfolgreich getestet; Schreibfreigabe danach aus.
86 Projekte, fünf Ordner und die ursprünglichen YAML-Dateien unverändert.

[Anleitung](./user-guide/templates) · [ZIP / Prüfbericht 0.1.159](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.159).

### Sensorplattformen und Helfer · 0.1.158

`integration`, `derivative`, `statistics`, `filter`, `min_max` und `history_stats`
mit eigenen Symbolen und Formularen bearbeiten. Neue Sensoren an Packages oder
eingebundene Sensorlisten anhängen. Filterketten, Zeitangaben und HA-Quellenauswahl;
bestehende IDs und statistikprägende Optionen bleiben geschützt. Alle zwölf
bereits unterstützten Helfer-/MQTT-Bereiche und der Entwurfs-Papierkorb bleiben erhalten.

[Anleitung](./user-guide/templates) · [ZIP / Changelog 0.1.158](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.158).

### HA-Template-Editor · 0.1.153

Vorlagen im Stil des Funktionsplans bearbeiten: kompakter Dateibaum für Templates
und Packages, grafische Berechnung mit 29 Bausteinen, YAML/Jinja und Live-Vorschau.
Neue Templates lassen sich auch an bestehende Package-Dateien ohne bisherigen
Template-Abschnitt anhängen. Dynamische Fensterhöhe, einklappbare Seitenflächen,
separate Schreibfreigabe, Sicherung, Änderungsvorschau und HA-Konfigurationsprüfung.

[Anleitung](./user-guide/templates) · [ZIP / Changelog 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

<!-- template-live-result -->
**Auf .193 unter HA 2026.12.2 erfolgreich geprüft (16.12.2026):** Include-Liste ohne `template:`-Wrapper; bestehendes Package ohne Abschnitt ergänzt; vorhandenen Abschnitt ohne Duplikat erweitert; neue Package-Datei mit genau einem Abschnitt. HA bestätigte 33.25, 41.25, 51.5 und 63.75 sowie automatische Aktualisierung von 6.25 auf 8.5. Konfliktschutz, erneutes Einlesen und DE/EN/FR geprüft. Alle 82 bisherigen Projekte, fünf Ordner und Optionen erhalten; vier eigene Beispiele ergänzt. Schreibfreigabe nach dem Test wieder aus.

### Gemeinsame HA-Verbindung und Bereitschaft · 0.1.152 {#shared-ha}

Die App hält auch ohne laufende Projekte eine gemeinsame HA-WebSocket-Verbindung. JavaScript, TypeScript, Blocks JS, Funktionsplan und Sensorzustand-Brücke teilen Zustände und Bereitschaftsprüfung. Projekte verbinden sich erst nach HA `RUNNING` und dem vollständigen ersten Zustandsabbild. **Beim Projektstart** prüft benötigte Entitäten weiterhin zusätzlich; `unknown`, `unavailable` und fehlende Werte warten, `off` und `0` sind gültig.

Jedes Projekt bleibt getrennt. Projektstopp beendet die gemeinsame Verbindung nicht. Nach Trennung werden Zustände und Abonnements erneuert; unbestätigte Schaltbefehle werden nicht automatisch wiederholt. Ein erfolgreicher Projektstart wird nicht nochmals ausgeführt.

Projekte, IDs, Ordner, Optionen, Freigaben und Autostart-Auswahl bleiben erhalten. Die linke Statusanzeige ist DE/EN/FR. Einzelne REST-Anfragen bleiben unverändert; native Blocks-A-Automationen laufen weiter in HA.

<!-- shared-ha-live-result -->
Im finalen Stand 0.1.153 auf .193 unter HA 2026.12.2 geprüft: zentrale HA-Bereitschaft ohne laufende Projekte und nach App-Neuaufbau. Lokale Mehrprozess-, Start-, Rechte- und Wiederverbindungstests erfolgreich; bisherige Projekte, Optionen und Autostart-Auswahl erhalten.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

### Sensorzustand und sicherer Projektstart · 0.1.151

**Zusätzlich unter HA Core 2026.12.0 auf .193 geprüft:** nach neuer Vollsicherung aktualisiert; Core meldet RUNNING. STATE_OUT schreibt 33.25 W mit erhaltenen Attributen, HA_READY ist wahr, PROJECT_START initialisiert auch nach App-Neustart von -1 auf 33.25. Alle 81 bisherigen Projekte, Ordner und Optionen unverändert; Beispiel anschließend gestoppt, Autostart aus.

**Auf .193 erfolgreich geprüft (04.12.2026):** echte Sensorwerte `0.5` und `33.25 W`, erhaltene Attribute, `HA_READY = true` und einmaliger Startimpuls. Nach App-Neustart automatisch von `-1` auf `33.25` initialisiert. Alle 81 bisherigen Projekte, Ordner und Optionen unverändert. DE/EN/FR geprüft; eigenes Beispiel gestoppt, Autostart aus. 262 Node- und 18 Server-Tests erfolgreich.

**STATE_OUT → Sensorzustand** schreibt Dezimalzahlen wie `0.5` und `33.25` direkt in vorhandene Sensoren und erhält ihre Attribute. Neue Funktionsplan-Bausteine **HA_READY** und **PROJECT_START**, optionaler **EN-Eingang**, bestätigte und geordnete Schreibaufträge. Blocks JS wartet vor der Initialisierung auf HA `RUNNING` und benötigte Zustände. Vorhandene Pläne und Freigaben bleiben erhalten.

[STATE_OUT / HA_READY / PROJECT_START](./user-guide/function-plan#sensorzustand-start) · [ZIP / Changelog 0.1.151](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.151).

### ioBroker-Import und Datenpunktbaum · 0.1.150

Seit **0.1.150** unterstützt Blocks JS Workspace-XML, einzelne exportierte Blöcke, JavaScript-Dateien mit eingebetteten Blockly-Daten und ioBroker-Skriptobjekte als JSON. Auch Listen und Objektabbildungen mit `script.js.*` sind möglich. Bei mehreren Blockly-Skripten eines ausdrücklich auswählen. Höchstens 1 MB und 100 Skripte pro Datei. Reiner JavaScript-Code wird nicht ausgeführt oder automatisch in Blöcke umgewandelt; ZIP-Archive werden nicht importiert.

**Auf .193 erfolgreich geprüft (02.12.2026):** Helfer mit 33.25 angelegt, alle Referenzen gemeinsam zugeordnet, HA-Auswahl und einmaliges Rückgängig geprüft. Echte Runtime führt nur den aktiven Debug-Block aus. Nach Neuladen bleiben Zuordnung und deaktivierte Blöcke erhalten. Alle 80 bisherigen Projekte, Ordner und Optionen unverändert; eigenes Beispiel gestoppt, ohne Autostart. 255 Node- und 18 Server-Tests erfolgreich.

[Anleitung](./user-guide/blocks-js#import-datenpunktbaum) · [ZIP / Changelog 0.1.150](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.150).

### Projektvariablen und Funktionen · 0.1.149

**Auf .193 erfolgreich geprüft (02.12.2026):** 33.25 nach echtem App-Neustart wiederhergestellt, flüchtige Variable wieder 0. Benannter Funktionsaufruf und native HA/Jinja-Ausdrücke korrekt. Alle 79 bisherigen Projekte, Ordner und Optionen unverändert; eigenes Beispiel gestoppt, ohne Autostart. 239 Node- und 18 Server-Tests erfolgreich. Keine Geräteaktionen oder HA-Zustandsschreibaufträge.

**Variablen → Projektvariable laden / anlegen, speichern, lesen.** Eigene Namen im Format `zaehler`, maximal 48 ASCII-Zeichen, beginnend mit einem Kleinbuchstaben. Normale Blockly-Variablen werden nicht automatisch gespeichert.

[DE/EN/FR](./user-guide/blocks-js#projektvariablen-funktionen) · [234 Blocks JS / 193 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.149](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.149).

### Entitätenlisten und Farbtemperatur · 0.1.148

**Auf .193 erfolgreich geprüft (02.12.2026):** 222 Node- und 18 Server-Tests, echte JS-/Blocks-JS-Läufe, HA-Auswahldialoge für Bereiche/Geräte/Labels und native Blocks-A-/Jinja-Ausgaben. Vollsicherung vorher; Optionen unverändert und vorhandene Projekte erhalten. Eigene Beispiele gestoppt, Autostart aus. Keine Geräteaktionen oder Sensor-Schreibaufträge.

Seit **0.1.148**: **Listen → Entitätenliste aus Bereich / Gerät / Label**. Ziel im HA-Dialog auswählen. Domäne leer lassen für alle oder etwa `light`, `sensor`, `switch` eintragen. Das Ergebnis ist sortiert und ohne Duplikate; keine Treffer ergeben `[]`. Die Zuordnung wird beim Erreichen des Bausteins neu abgefragt. Für spätere Änderungen bleibt ein Trigger erforderlich. Labels gelten nur direkt an Entitäten (`label_entities`), nicht von Geräten/Bereichen geerbt.

[DE/EN/FR](./user-guide/blocks-js#listen-farbtemperatur) · [231 Blocks JS / 185 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.148](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.148).

HA Logic Studio Pro ist eine eigenständige Home-Assistant-App im UGSo-Sammelrepository. Sie baut auf Logic Studio auf und greift Erfahrungen aus der Arbeit mit ioBroker auf.

**Verfügbare Funktionen**

- **Funktionsplan:** Bausteine verbinden, Signale an den Eingängen anzeigen und den Plan simulieren. Die Ausführung auf dem HA-Server kann auf Änderungen reagieren oder in einem festen Zyklus laufen.
- **Regeln und Blocks A:** Automationen visuell erstellen und als HA-YAML ausgeben.
- **Blocks JS, JavaScript und TypeScript:** Logik bearbeiten, mit simulierten Werten testen und auf dem HA-Server ausführen.
- **HA-YAML:** Automationen und Skripte bearbeiten, prüfen und exportieren.
- **Projektverwaltung:** Projekte und Ordner pro HA-Benutzer auf dem Server speichern.
- **Sprachwahl:** Die Editoren stehen auf Deutsch, Englisch und Französisch zur Verfügung.

### HA Logic Studio Pro 0.1.121–0.1.147

#### Textvorlagen mit benannten Werten · 0.1.147 {#textvorlagen}

**Text → Textvorlage** ergänzt benannte Platzhalter in **Blocks A und Blocks JS**. Beispiel: `Die Leistung beträgt {leistung} W` mit dem Wert 33.25. Eingänge im Zahnrad hinzufügen und umsortieren; Name und Wert bleiben verbunden. Wiederholte Platzhalter, 0, false, leere Werte und literale Klammern werden unterstützt. Fehlende Namen bleiben sichtbar; kein Ausführen von Vorlagentext als Code. JS/TS: `ha.templateText(text, values)`. Blocks A exportiert native HA/Jinja-Ausdrücke ohne zusätzliche Integration. Bestehende Projekte und Freigaben bleiben erhalten.

**209 Node / 18 Server: OK.**

[DE/EN/FR](./user-guide/blocks-js#textvorlagen) · [226 Blocks JS / 180 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.147](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.147).

**Auf .193 geprüft, 2. Dezember 2026:** Nach Voll- und App-/Optionssicherung aktualisiert. Tatsächliche JS- und Blocks-JS-Läufe bestätigen 33.25, on, false, null, wiederholte/fehlende Platzhalter und literale Klammern. Natives Zahnrad mit drei Eingängen geöffnet; Namen und Werte nach Speichern/Neuladen erhalten. Native Blocks-A-Ausgabe über HA/Jinja erfolgreich gerendert. Alle 73 bisherigen Projekte und Optionen erhalten; eigene Beispiele gestoppt, ohne Autostart. Keine Geräte geschaltet oder HA-Zustände geschrieben. 209 Node- und 18 Server-Tests sowie GitHub-Prüfung inklusive Docker-Build erfolgreich.

#### Messwerte berechnen · 0.1.146 {#messwerte}

**Mathematik** bietet **Gleitender Mittelwert**, **Zählerstandsdifferenz**, **Energie aus Leistung · kWh** und **Berechnungsreihe zurücksetzen**. Benannte Reihen bleiben unabhängig. Der Mittelwert nutzt die letzten 1–1000 gültigen Messungen; ein Zählerrückgang liefert je Modus 0, den neuen Stand oder eine negative Differenz. Energie integriert W über die tatsächliche Zeit mit linker Methode oder Trapezregel und einstellbarer maximaler Lücke.

Für Blocks JS und JS/TS: `ha.movingAverage`, `ha.counterDelta`, `ha.energyFromPower`, `ha.resetCalculation`. Ungültige Messungen ergeben `null`; Energie überbrückt weder ungültige Messungen noch große Lücken oder HA-Verbindungsabbrüche. Aufruf über Trigger oder Timer; keine Persistenz, automatische Sensoranlage oder HA-Statistiken. Maximal 32 Reihen pro Projektlauf, Optionen erst nach Zurücksetzen ändern. Blocks A bleibt nativ.

**Geprüft:** 198 Node- und 18 Server-Tests, tatsächlicher Generator, QuickJS JS/TS, gültige/ungültige Messwerte, Zeitlücken, Rückgangsmodi, Konfigurationsgrenzen und Energie-Zeitbasis nach HA-Wiederverbindung erfolgreich. GitHub-Prüfung inklusive Docker-Build erfolgreich. **Auf .193, 2. Dezember 2026:** Nach Voll- und App-/Optionssicherung Mittelwerte 10/15/20/30, Zählerrückgänge 0/2/−103, links 1 kWh und Trapez 1.5 kWh, ungültige Messung, Reset und reale Runtime-Uhr bestätigt. Vorhandene HA-Testwerte 1.25/2.25 ergeben 1.75, ohne Schreibzugriff. Echter Blocks-JS-Lauf bestätigt alle vier Bausteine und Energie über eine Sekunde. Namen, Methoden, Vorzeichen und Lücke 12.125 s nach Neuladen erhalten. Alle 71 bisherigen Projekte und Optionen unverändert; zwei neue Beispiele gestoppt, ohne Autostart. Keine Geräteaktion ausgeführt.

[DE/EN/FR](./user-guide/blocks-js#messwerte) · [225 Blocks JS / 179 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.146](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.146).

#### Entitätenlisten nacheinander · 0.1.145 {#entitaetenliste}

Blocks JS: **Schleifen → Entitäten nacheinander bearbeiten**. Über die HA-Suche 1–100 Ziele auswählen. Doppelte IDs werden einmal verarbeitet, in der ausgewählten Reihenfolge. Die Liste ist eine Momentaufnahme; während des Laufs hinzugefügte Ziele gehören nicht dazu.

In **je Entität** die Aktionen anschließen. **Aktuelle Listenentität** liefert die aktuelle ID, beispielsweise als Ziel für **Aktionen → HA-Aktion mit Entitätswert**. Dessen optionale Daten sind ein Objekt, z. B. `{brightness: 80}` für `light.turn_on`. Domäne und Dienst müssen zum Ziel passen. WRITE bleibt erforderlich; READ benötigen die tatsächlich verwendeten Lesebausteine. Die Schleife selbst liest keine Zustände.

**Pause dazwischen**: 0–3600 Sekunden, auch Dezimalzahlen. Nur zwischen Einträgen, nie vor dem ersten oder nach dem letzten. Jeder Aktions- und Fehlerzweig wird vollständig abgewartet; Folgebausteine nach der Schleife laufen erst anschließend. **Bei Fehler** wird zuerst ausgeführt; dort liefert **Listenfehler · Text** die Fehlermeldung. **abbrechen** ist Standard; **fortsetzen** arbeitet nach Fehlerzweig und Pause den nächsten Eintrag ab. Ein Fehler im Fehlerzweig beendet immer den Ablauf. Kein Retry und kein automatisches Wiederholen nach Wiederverbindung. Ein bereits an HA übergebener Auftrag lässt sich durch den Abbruch nicht zurücknehmen.

Die neue **HA-Aktion mit Entitätswert** meldet Ablehnungen an den Fehlerzweig zurück. Bestehende Bausteine behalten ihre bisherige Fehlerpolitik; schwerwiegende Runtime-Fehler können das gesamte Projekt stoppen. Die Kontextwerte gelten nur innerhalb der nächsten umgebenden Listenschleife, der Fehlertext nur in deren Fehlerzweig. Maximal vier aktive, auch verschachtelte Abläufe. Keine Persistenz über Projekt-/App-Neustarts. Blocks A verwendet weiterhin die nativen HA-Wiederholungen.

JS/TS: `await ha.forEachEntity(ids, async (id, index) => { await ha.callEntityAction('light.turn_on', id); }, {pauseMs: 250, errorMode: 'continue', onError: async (error, id, index) => log(id + ': ' + error)})`.

Index ab 1; Ergebnis `{processed, failed}` zählt erfolgreiche und fehlgeschlagene Einträge.

**Geprüft:** 180 Node- und 18 Server-Tests, tatsächlicher Generator, QuickJS JS/TS, Reihenfolge, Pause, Fehlerzweige, Freigaben, Verbindungsabbruch und Speichern/Laden DE/EN/FR erfolgreich. GitHub-Prüfung inklusive Docker-Build erfolgreich. **Auf .193, 2. Dezember 2026:** Nach Vollsicherung sowie separater App-/Optionssicherung eigene Sensoren auf 1.25/2.25 gesetzt, Pause mindestens 250 ms, Duplikat nur einmal, Fortsetzung und Standardabbruch bestätigt. Echter Blocks-JS-Lauf mit HA-Mehrfachauswahl bestätigt beide Fehlerzweige und Abschluss; Abbruchmodus erreicht das zweite Ziel nicht. Auswahl, Pause und Modus nach Neuladen erhalten. Alle 69 bisherigen Projekte und Optionen unverändert; zwei neue Beispiele gestoppt, ohne Autostart. Keine Geräteaktion ausgeführt.

[221 Blocks JS / 179 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.145](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.145).

#### Mehrere Entitäten prüfen · 0.1.144 {#entitaetengruppe}

**Blocks JS → Logik → Entitäten prüfen**: In der HA-Suche mehrere Entitäten markieren und übernehmen. **alle**, **mindestens eine** oder **keine** wählen und den exakten Zustandstext eintragen, etwa `on`, `off` oder `halb`. Das Ergebnis ist wahr/falsch und passt in einen Falls-Baustein. Für zwei Ziele: beide `on` → alle ist wahr; nur eines `on` → mindestens eine ist wahr; beide `off` → keine ist wahr.

1–100 Entitäten, doppelte IDs werden zusammengefasst. Leere/ungültige Auswahl wird abgewiesen. Fehlt eine gewählte Entität oder ist sie `unknown`/`unavailable`, liefern **alle drei Modi falsch**, auch „keine“. READ für alle Ziele nötig. Nur lesend, keine Geräteaktion oder neue Freigabe. Prüft beim Erreichen im Ablauf; für spätere Änderungen einen Trigger verwenden. Zustandstext `on`/`off` wird hier nicht in wahr/falsch umgewandelt; Groß-/Kleinschreibung beachten.

JS/TS: `ha.entitiesMatch(['switch.a', 'switch.b'], 'on', 'all')`. Modi: `all` (Standard), `any`, `none`. Blocks A behält seine nativen Zustandsbedingungen mit UND/ODER/NICHT; der neue Baustein gehört zu Blocks JS. **166 Node- und 18 Server-Tests** erfolgreich, einschließlich tatsächlichem Generator, QuickJS JS/TS, READ-Prüfung aller Ziele und Speichern/Laden DE/EN/FR. [Bausteinübersicht](./block-catalog) mit 217 Blocks JS und 179 Blocks A · [ZIP / Changelog 0.1.144](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.144).

**Auf .193 geprüft, 2. Dezember 2026:** Nach Vollsicherung und separater App-/Optionssicherung aktualisiert. Tatsächlicher Blocks-JS-Lauf mit zwei eigenen virtuellen Sensoren: all/any/none für on/off ergibt `false / true / false`. JavaScript bestätigt beide on, beide halb und unknown. HA-Mehrfachauswahl sowie Modus nach Speichern/Neuladen erhalten. Alle 67 vorherigen Projekte und Optionen unverändert; zwei neue Beispiele gestoppt, ohne Autostart. Keine Geräteaktionen.

#### 0.1.143 · JSON-Pfad lesen und bebilderte Bausteinübersicht {#json-pfad}

**Blocks JS → Objekt → JSON-Pfad lesen** liest verschachtelte Schlüssel und Listenindizes, etwa `daten.solar.leistung` oder `geraete[0].wert`. Fehlende Pfade liefern den angeschlossenen Ersatzwert. Vorhandene `0`, `false`, leerer Text und `null` bleiben erhalten. In JS/TS: `ha.jsonPath(daten, 'geraete[0].wert', 0)`. Keine Codeauswertung; Blocks A behält seine nativen Objekt-/Jinja-Bausteine.

Der eigene Doku-Menüpunkt **[Bausteinübersicht](./block-catalog)** enthält jetzt **216 Blocks-JS- und 179 Blocks-A-Einträge**, nach Kategorie als Tabelle mit Bild und Funktionsbeschreibung in DE/EN/FR. Bilder lassen sich in Originalgröße öffnen. Erklärungen zu Aktionsdaten, Zeitgrenzen, Jinja und nativen HA-Aktionen wurden präzisiert. **158 Node- und 18 Server-Tests** erfolgreich. Projekte und Freigaben bleiben erhalten; Vorschläge 9–16 bleiben separat offen.

[JSON-Pfad verwenden](./user-guide/blocks-js#json-pfad) · [ZIP / Changelog 0.1.143](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.143)

**Auf .193 geprüft, 2. Dezember 2026:** Nach HA- und separater App-/Optionssicherung aktualisiert. Simulation und tatsächliche JavaScript-Runtime liefern `[33.25,0.5,99,0,false,"",null]`. Neuer Baustein mit Bild und Erklärung im HA-Katalog vorhanden. Alle 66 bisherigen Projekte und Optionen unverändert; eigenes Beispiel gespeichert, gestoppt und ohne Autostart. Keine HA-Entitäten gelesen oder geändert. Blockly-Generator und JS/TS lokal geprüft; GitHub-Docker-Build erfolgreich.

#### 0.1.142 · Bausteinübersicht {#bausteinuebersicht}

Der eigene Eintrag **Bausteinübersicht** neben der Projektliste öffnet das Nachschlagewerk für **215 Blocks-JS- und 179 Blocks-A-Bausteine**. Kategorie wählen oder nach Name, Funktion und Baustein-ID suchen. Jeder Eintrag zeigt ein aktuelles, vergrößerbares Blockly-Bild, die Funktionsbeschreibung sowie Wert-/Anweisungstyp und gegebenenfalls den Zahnrad-Hinweis. Import-/Kompatibilitätsblöcke sind gesondert gruppiert. DE/EN/FR sind direkt wählbar.

Die Übersicht arbeitet mit sicheren Beispieldaten, ohne HA-Entitäten zu lesen oder Aktionen auszuführen. Der Editor bleibt geöffnet; auch ungespeicherte Entwürfe bleiben erhalten. Lokal: **150 Node- und 18 Server-Tests**, alle **394 Bilder** im Browser erfolgreich geladen.

[Bedienung der Übersicht](./user-guide/blocks-js#bausteinuebersicht) · [ZIP / Changelog 0.1.142](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.142)

**Auf .193 geprüft, 1. Dezember 2026:** Nach HA- und separater App-/Optionssicherung aus dem veröffentlichten ZIP aktualisiert. Alle 394 Bilder im HA-Ingress geladen; Suche, Kategorien, Sprachwechsel und Vergrößerung erfolgreich. Ungespeicherter Testentwurf erhalten und anschließend verworfen. Alle 66 gespeicherten Projekte und App-Optionen unverändert, App läuft. GitHub-Prüfung einschließlich Docker-Build erfolgreich.

#### 0.1.141 · Projektdaten, Antworten und Kalender {#projekt-daten-antworten-kalender}

Acht neue Bausteine für Blocks JS und passende JS-/TS-APIs: virtuelle Datenpunkte mit Name, Typ, Einheit, Startwert und dauerhafter Speicherung; Companion-Benachrichtigungen mit ein bis drei Antwortzweigen über Zahnrad; lesende Kalenderabfragen mit Zeitraum und Titelfilter. Bestehende Projekte und Freigaben bleiben erhalten. Blocks A nutzt seine nativen HA-Funktionen.

141 Node- und 18 Server-Tests erfolgreich, einschließlich echter QuickJS-Ausführung, Wiederherstellung gespeicherter Dezimalwerte, Antwortzuordnung, Zahnrad-Umordnung mit verbundenen Aktionen und Kalenderfilter.

**Auf .193 geprüft:** Am 1. Dezember 2026 nach Sicherung mit 0.1.141: Datenpunkte 33.25, true und „halb“, Wiederherstellung von 33.25 nach App-Neustart statt Startwert 0.5, zwei Kalendertermine und ein Titelfilter-Treffer. Benachrichtigungsfehler abgefangen, Ablauf läuft weiter. Kein Companion-Dienst vorhanden; Smartphone-Zustellung/Klicks nicht live geprüft. Optionen und alle gespeicherten Projekte erhalten. Eigenes Beispiel gestoppt, ohne Autostart.

Die eigene Bausteinübersicht ist seit 0.1.142 verfügbar.

[Vollständige Anleitung und Grenzen](./user-guide/blocks-js#projekt-daten-antworten-kalender) · [ZIP / Changelog 0.1.141](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.141)

#### 0.1.140 · Zustandswerkzeuge {#zustandswerkzeuge}

Blocks JS und JS/TS bieten **Aktion ausführen und Zustand abwarten**, eine Ein/Aus-Prüfung mit eigenem Unbekannt-Zweig, Haltezeit-/Schwellwerttrigger mit Hysterese sowie benanntes Entprellen, Drosseln und Stoppen eines Zeitfilters. Aktionsziel und Rückmelde-Entität sind getrennt auswählbar. Keine automatische Wiederholung und keine neuen Freigaben. Bestehende Projekte und Autostart bleiben erhalten; Blocks A behält die nativen HA-Funktionen.

**Lokal geprüft:** 121 Node- und 17 Server-Tests erfolgreich, einschließlich echter QuickJS-Ausführung mit isolierter HA-Kommunikation, Rechteprüfung, Timeout, Reconnect, verschachtelter Funktionen und DE/EN/FR-Speicherung.

**Auf .193 geprüft:** Am 1. Dezember 2026 mit 0.1.140 nach Sicherung erfolgreich getestet: Aktionsbestätigung, Timeout, Fehler ohne Projektstopp, Ein/Aus/Unbekannt, Haltezeit, Hysterese und Entprellen/Drosseln/Stoppen. Nur virtuelle Testentitäten verwendet; anschließend Zustände und Attribute wiederhergestellt. App-Optionen unverändert, alle 64 bestehenden Projekte erhalten. Eigene Beispiele bleiben gestoppt, ohne Autostart.

[Anleitung mit Zeitregeln, Grenzen und allen Bausteinen](./user-guide/blocks-js#zustandswerkzeuge) · [ZIP / Changelog 0.1.140](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.140)

#### 0.1.139 · Beim Projektstart {#beim-projektstart}

**Praxistest und Entitätswerte · 1. Dezember 2026**

Der Nutzer hat **Beim Projektstart** im Projekt „teich fake“ erfolgreich geprüft: Der aktuelle Schalterwert wird beim Start ausgewertet und die zugehörigen Sensoren erhalten die vorgesehenen Werte. Im gezeigten Aufbau setzt die Pumpenprüfung bei wahr `150`, bei falsch `0`; die Lampenprüfung setzt entsprechend `16` oder `0`. Der Nutzer bestätigte: „funktioniert sauber“. Dies ist ein Nutzer-Praxistest, kein zusätzlicher automatisierter Test.

Home Assistant liefert für Schalter die Zustände `on` und `off`. Die Blocks-JS-Bausteine unterscheiden sich:

| Baustein | Ergebnis bei eingeschaltetem Schalter | Ergebnis bei ausgeschaltetem Schalter | Passender Vergleich |
| --- | --- | --- | --- |
| **Wert von Entität** | `true` (wahr) | `false` (falsch) | wahr / falsch |
| **Zustand von Entität** | `"on"` | `"off"` | Text on / off |

Die Umwandlung erfolgt in Logic Studio, nicht in der Entität. „Nach Logikwert“ ist bei diesem Schalterwert nicht nötig, darf aber bleiben. Einen booleschen Wert nicht mit dem Text `on` oder `off` vergleichen. Diese Zuordnung gilt für die genannten Schalterzustände, nicht pauschal für alle Sensorwerte.

Für die Initialisierung die Prüfungen und Aktionen in **Beim Projektstart** einhängen. Nach Änderungen **Speichern → Stoppen → Play**. Die Option **Beim Start der App ausführen** aktiviert den gespeicherten App-Autostart. Spätere Schalteränderungen benötigen einen separaten Änderungsauslöser. Debug im Zweig läuft nur, wenn dessen Bedingung erfüllt ist; Debug unter dem gesamten Falls-/Sonst-Block liest nach der bestätigten Sensor-Ausgabe.

[GitHub · ZIP · Changelog 0.1.139](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.139)

**Kontrollierter Test auf .193:** Am 1. Dezember 2026 nach Sicherung mit 0.1.139 geprüft: einmalige Initialisierung, Sensorwert `33.25` vor Debug, späterer Wertwechsel ohne erneute Initialisierung, Editor-Neuladen, Stop/Play und App-Neustart mit gespeichertem Autostart. Danach Testsensor samt Attributen wiederhergestellt, Beispiel gestoppt und dessen Autostart ausgeschaltet. Bestehende Projekte und App-Optionen erhalten. 94 Node- und 17 Server-Tests erfolgreich. Blocks A: YAML-Ausgabe geprüft; kein tatsächlicher HA-Start für diesen Test.

#### 0.1.138 · Blocks JS nach App-Neustart starten {#blocks-js-autostart}

**Blocks-JS-Autostart ab 0.1.138:** Im gewünschten Projekt **Beim Start der App ausführen** aktivieren und **Speichern**. Nach App-Neustart oder Update übersetzt die App den gespeicherten Blockly-Arbeitsbereich ohne offenen Browser neu und startet ihn mit den bisherigen Runtime-Freigaben. Play allein setzt die Option nicht. Bestehende Projekte ohne gespeicherte Option bleiben aus; Funktionsplan-, JS- und TS-Autostart bleiben erhalten. 105 lokale Tests erfolgreich, einschließlich gespeichertem Autostart und neuer Serverinstanz mit abgefangenem Runtime-Start. Kein HA-Livetest von 0.1.138.

[GitHub · ZIP · Changelog 0.1.138](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.138)

#### 0.1.137 · Punkteraster und Mausrad {#punkteraster-mausrad}

Blocks A und Blocks JS zeigen ein Punkteraster ohne erzwungenes Einrasten. Mausrad verschiebt, Shift + Mausrad verschiebt horizontal, Strg + Mausrad zoomt. Zoomtasten und Pinch sind ebenfalls verfügbar. Gespeicherte Blockpositionen, Projekte und Freigaben bleiben erhalten. 101 automatisierte Tests erfolgreich; beide Raster, Mausradverschiebung und Zoom lokal in Chrome geprüft. Kein HA-Livetest von 0.1.137; der folgende Testnachweis auf .193 gilt für 0.1.136.

[GitHub · ZIP · Changelog 0.1.137](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.137)

#### 0.1.136 · Zustandstrigger und bestätigte Reihenfolge {#zustandstrigger-reihenfolge}

**Neuer Blocks-JS-Trigger „Wenn Entität ihren Wert ändert“:** Eine Entität wählen und **Zustand** oder ein **Attribut** auswerten. Standardzweige on/off sind frei änderbar. Über das Zahnrad weitere Zustandszweige und optional **sonst** ergänzen. Pro Zweig **Text** (`halb`, `open`, `closed`) oder **Zahl** (`50` für `current_position`) wählen. Doppelte Werte verhindern den Start. Ein Zweig läuft beim Wechsel zum passenden Wert; der Anfangszustand beim Projektstart löst ihn nicht aus.

**Reihenfolge in Blocks JS korrigiert:** Sensor schreiben → HA-Schreibbestätigung → folgende Lese-/Debug-Ausgabe mit bestätigtem Sensorwert. Beide JS-Sensorbausteine und Ausgaben in Blockly-Prozeduren warten auf den Abschluss. Normale HA-Ausgaben warten auf die Annahme ihres Auftrags; das bestätigt keine physische Gerätebewegung. Timer und ausdrücklich asynchrone Callback-Blöcke bleiben separate Fortsetzungen. Blocks-A-YAML behält die native Ereignisbrücke.

**Editor und Protokoll:** Feldwechsel per Klick oder Tab übernimmt Eingaben ohne Enter. Der Hinweis auf vorherigen Runtime-Code zeigt nötiges **Speichern → Runtime neu starten**. Die Vergleichsauswahl enthält on/off-Texte neben echten wahr/falsch-Werten. **Protokoll leeren** entfernt Meldungen des aktuellen Projekts einschließlich gespeicherter Runtime-Zeilen, ohne den Prozess zu stoppen. Alte Poll-Antworten erscheinen nicht wieder; neue Meldungen bleiben erhalten.

**Erfolgreich lokal geprüft:** 85 Node- und 14 Server-Tests (99 insgesamt), 289 registrierte Bausteine und 52 direkte Entitätsfelder. Der vollständige Nutzerexport läuft im echten QuickJS-Runner mit lokal nachgebildeten, verzögerten HA-Antworten: `on → 1.5`, `off → 0`, danach jeweils korrekte Debug-Werte. Schreibfehler, Feldwechsel, Zahnrad-Zweige, eigene Werte, Attribute, Serialisierung DE/EN/FR und Protokoll-Leeren geprüft. Bestehende Projekte, Optionen und Freigaben bleiben erhalten.

**Live bestätigt am 28.11.2026:** Nach Vollsicherung auf Home Assistant 2026.11.3 (.193, Port 80) lief das veröffentlichte 0.1.136-Paket erfolgreich: `on → 1.5`, `off → 0`, unmittelbar danach jeweils der neue Sensorwert im Debug. Eingabe `33.25` ohne Enter, Speichern/Neuladen, Warnung vor altem Runtime-Code und Protokoll-Leeren bei laufendem Skript bestätigt. Attributzweige für Zahl `50`, Text `halb` und Sonst (`25`) funktionierten. Testwerte und Attribute wurden wiederhergestellt; bestehende Projekte, Optionen und Freigaben blieben erhalten. Die zwei neuen Beispiele bleiben gespeichert und gestoppt. Der Live-Test betrifft Blocks JS und die gemeinsame Studio-Oberfläche, keinen neuen Blocks-A- oder physischen Gerätetest.

[GitHub · ZIP · Changelog 0.1.136](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.136) · [Blocks JS](./user-guide/blocks-js#zustandstrigger-reihenfolge)

#### 0.1.135 · Entitätenauswahl und kompaktere Trigger {#entitaetsauswahl-kompakte-trigger}

**„Falls Entitäten … wurde geändert“** bietet jetzt die HA-typische Mehrfachauswahl. Nach Name oder ID suchen, Entitäten markieren oder abwählen und **Übernehmen** wählen. Bestehende kommagetrennte bzw. durch Leerraum getrennte Listen bleiben kompatibel.

Die drei Blocks-JS-Auslöser für eine Entität, mehrere Entitäten und Attribute sind kompakt wie im ioBroker-Vorbild untereinander angeordnet: Überschrift, Entitätsauswahl und Änderungsbedingung. Lange Entitätsanzeigen werden nur optisch gekürzt; vollständige IDs, Bedingungen, Verbindungen und gespeicherte Projekte bleiben erhalten. Die ioBroker-Option „Auslösung durch“ wird nicht als funktionslose Option ergänzt, da HA-Zustandsereignisse kein ioBroker-ack-Modell bieten.

**Lokal geprüft:** 285 registrierte Bausteine und alle 51 direkten Entitätsfelder in Blocks A/JS. 68 Node- und 12 Server-Tests erfolgreich, einschließlich Suche, Mehrfachauswahl, Abwahl, Übernehmen, Abbrechen, Speichern/Laden, Codeausgabe und Trigger-Anordnung in DE/EN/FR. Kein HA-Livetest für 0.1.135. Runtime-Freigaben bleiben unverändert.

[GitHub · ZIP · Changelog 0.1.135](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.135) · [Blocks JS](./user-guide/blocks-js#entitaetsauswahl-kompakte-trigger)

#### 0.1.134 · Sensorzustand setzen · Dezimalzahl {#sensor-dezimalzahl}

Unter **System** gibt es in Blocks A und Blocks JS zusätzlich **Sensorzustand setzen · Dezimalzahl**. Wähle einen vorhandenen Sensor und gib im direkten Zahlenfeld beispielsweise `0.5` oder `33.25` ein. Verwende einen Punkt als Dezimaltrennzeichen. Vorgabe ist `0.5`; Nachkommastellen bleiben ohne Rundung erhalten. Der bisherige Baustein mit Werteingang bleibt verfügbar.

Beide Varianten verwenden dieselbe WRITE-Freigabe und erhalten Sensorattribute. Blocks JS erzeugt beispielsweise `ha.setSensorState("sensor.example", 33.25)`. Blocks A erzeugt das native Ereignis `logic_studio_set_sensor_state` mit numerischem `state: 33.25`; die Studio-App muss laufen. Die Aktion setzt einen Zustand, legt aber keinen dauerhaften Sensor an. Die zuständige Integration kann den Wert überschreiben.

**Erfolgreich geprüft:** 60 Node- und 12 Server-Tests. Nach Sicherung auf Home Assistant 2026.11.3 schrieb Blocks JS exakt **0.5 W** und **33.25 W**. Das Blocks-A-YAML enthielt beide Werte als Zahlen; dessen Ereignisdaten wurden über die Brücke ausgeführt und die HA-Zustände bestätigt. Beide Zahlenfelder behielten `33.25` nach Speichern und Neuladen. Attribute, Projekte und Nutzerfreigaben blieben erhalten. Der ursprüngliche Sensorwert wurde wiederhergestellt; zwei gespeicherte Beispiele bleiben gestoppt. Keine Start-Automation aktiviert.

[GitHub · ZIP · Changelog 0.1.134](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.134) · [Blocks A](./user-guide/blocks-a#sensor-dezimalzahl) · [Blocks JS](./user-guide/blocks-js#sensor-dezimalzahl)


#### 0.1.133 · Sensorzustand und neue Funktionspläne {#sensorzustand-funktionsplan}

**System → Sensorzustand setzen** ist in Blocks A und Blocks JS verfügbar. Wähle einen vorhandenen `sensor.*` und verbinde einen Zahlen-, Text- oder Berechnungsbaustein. Die HA-typische Auswahl zeigt Sensoren mit Name, ID und Zustand. Einheit, Geräteklasse und weitere Attribute bleiben erhalten. Der Sensor muss unter WRITE freigegeben sein; READ allein reicht nicht.

Blocks JS verwendet `ha.setSensorState("sensor.example", 42)`. Blocks A exportiert ein natives HA-Ereignis `logic_studio_set_sensor_state` mit `entity_id` und `state`. Die **laufende Studio-App** empfängt es und prüft dieselbe WRITE-Freigabe; eine allgemeine EVENT-Freigabe ist für diesen internen Eingang nicht nötig. Ohne laufende App wird der Schreibauftrag nicht verarbeitet. Brückenfehler stehen im App-Protokoll; das Auslösen des Ereignisses allein ist keine Schreibbestätigung.

Das entspricht **Entwicklerwerkzeuge → Zustände**: Es wird kein Gerät geschaltet und kein dauerhafter Sensor angelegt. Eine Integration oder ein HA-Neustart kann den Wert ersetzen. Der JS-Testlauf simuliert den Zugriff; die YAML-Vorschau schreibt nichts.

**Neues Projekt → Funktionsplan** fragt nun bei jeder Neuanlage Name und Ordner ab. Mehrere Pläne sind unabhängig möglich und starten leer. Vorhandene Pläne, ihre Ordner und Einstellungen bleiben erhalten. Abbrechen legt kein Projekt an.

**Geprüft:** 50 Node- und 12 Server-Tests. Nach Sicherung auf Home Assistant 2026.11.3 schrieb Blocks JS die Berechnung 40 + 2 als **42 W**; die aus Blocks A erzeugten Ereignisdaten setzten **43 W** über die Brücke. Attribute blieben erhalten. Nach Entziehen von WRITE wurde ein Schreibversuch abgewiesen. Zwei neue Pläne blieben nach Neuladen getrennt vorhanden; der bisherige Plan blieb erhalten. Die ursprünglichen Freigaben wurden wiederhergestellt. Blockbeschriftungen in DE/EN/FR geprüft.

[GitHub-Release 0.1.133 mit ZIP und Changelog](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.133) · [Blocks A](./user-guide/blocks-a#sensorzustand-setzen) · [Blocks JS](./user-guide/blocks-js#sensorzustand-setzen) · [Neue Funktionspläne](./user-guide/function-plan#neue-funktionsplaene)

#### 0.1.132 · Vier getrennte Runtime-Freigaben {#runtime-alle-freigaben}

In **Einstellungen → Apps → HA Logic Studio Pro → Konfiguration** gibt es je eine separate „Alle“-Checkbox für **READ**, **WRITE**, **EVENT** und **TOPICS**. Die Beschriftungen stehen in DE/EN/FR bereit.

| Checkbox | Zugehörige Liste | Wirkung bei Ein |
| --- | --- | --- |
| `runtime_read_all` · READ | `runtime_read_entities` | Alle gültigen HA-Entitäts-IDs lesen, einschließlich neuer Entitäten. |
| `runtime_write_all` · WRITE | `runtime_write_entities` | Alle Ziel-IDs für die unterstützten Runtime-Aktionen erlauben. |
| `runtime_events_all` · EVENT | `runtime_events` | Alle unterstützten Ereignistypen erlauben; das Skript abonniert weiterhin konkrete Namen. |
| `runtime_mqtt_all` · TOPICS | `runtime_mqtt_topics` | Publizieren auf allen konkreten MQTT-Topics erlauben. |

Alle Checkboxen sind standardmäßig **aus**. Bei **Ein** wird nur die zugehörige Liste ignoriert; ihre Einträge bleiben gespeichert und gelten nach **Aus** wieder. Die HA-Standardmaske lässt diese Listen weiterhin bearbeiten und schaltet sie nicht automatisch grau. READ, WRITE, EVENT und TOPICS werden unabhängig voneinander eingestellt.

Für einen Sensor mit „HA-Eingang nicht freigegeben“ genügt **READ**. Nach dem Speichern das betroffene Projekt neu starten, bei Bedarf die App neu starten. WRITE allein aktiviert keine allgemeine Lesefreigabe. ID-/Aktionsprüfung, MQTT ohne Platzhalter `+`/`#` und die bisherige Begrenzung gesendeter Ereignisse auf `logic_studio_*` bleiben erhalten.

**Seit 0.1.131:** Alle sieben Editoren und Importzuordnungen verwenden dieselbe HA-typische Entitätenauswahl: Sofortsuche, Symbol, Name, Bereich/Gerät, ID, Zustand, Tastaturbedienung und weitere Treffer. Attributauswahl, Ausgangsmodus, Mehrfachlisten und aufklappbare manuelle Eingabe bleiben verfügbar.

**Lokal geprüft:** 41 Node- und zehn Serverprüfungen, darunter unabhängige Freigaben, gespeicherte Listen, neue Entitäten und Wiederverbindung. Die Entitätenauswahl wurde mit künstlichen Daten in allen sieben Editoren im isolierten Browser geprüft. Keine echten Geräteaktionen; ein Live-Test auf HA steht noch aus.

[HA Logic Studio Pro 0.1.132 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.132)

**0.1.130 · ioBroker-Adapterneustart beim Import erhalten**

Im Test mit einem echten Blockly-Export auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) zeigte der importierte `control_instance`-Block **admin.0 · Neustart**. Der Hinweis direkt am Block nennt `hassio.app_restart` für eine HA-App und `homeassistant.reload_config_entry` für eine Integration. Play blockierte den Platzhalter. Der Test löste keinen Neustart aus.

[HA Logic Studio Pro 0.1.130 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.130)

**0.1.129 · Existenzprüfung mit berechneter ioBroker-ID**

Beim Play-Test auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) lieferte der importierte Block `state_exists_var` für eine vorhandene HA-Entität `true` und für eine zugeordnete, fehlende Entität `false`. Bei fehlender Zuordnung meldete das Protokoll die berechnete ioBroker-ID. Der Hinweis zur Zuordnung war direkt am Block sichtbar.

[HA Logic Studio Pro 0.1.129 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.129)

**0.1.128 · Hinweis für ioBroker-Ablaufzeiten in Blocks JS**

Bei `control_ex` mit `expire` bleibt der Block mit seinen Eingaben als Platzhalter erhalten. ioBroker entfernt den gespeicherten Zustand nach Ablauf. Ein HA-Schalterhelfer behält seinen Ein/Aus-Zustand. Im Play-Test mit einem echten Blockly-Export auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) erschien der **Hinweis direkt am Block**. Play wurde blockiert und der Helfer blieb aus.

[HA Logic Studio Pro 0.1.128 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.128)

**0.1.127 · Verzögertes Steuern mit berechneter ioBroker-ID**

Blocks JS übernimmt `control_ex` im Modus „steuere“ mit berechneter ID, booleschem Wert und berechneter Verzögerung. Im Play-Test mit einem echten ioBroker-Blockly-Export auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) blieb der zugeordnete HA-Schalterhelfer nach rund vier Sekunden noch aus und war nach Ablauf der berechneten Verzögerung von **15 Sekunden** eingeschaltet.

[HA Logic Studio Pro 0.1.127 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.127)

**0.1.126 · Verzögertes Aktualisieren mit berechneter ioBroker-ID**

Blocks JS übernimmt `control_ex` im Modus „aktualisiere“ mit berechneter ID und Verzögerung. Die ID wird ausdrücklich einem HA-Helfer zugeordnet. Beim Play-Test mit einem echten ioBroker-Blockly-Export auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) wechselte der Zahlenhelfer nach der berechneten Verzögerung von **15 Sekunden** von **0** auf **42**.

[HA Logic Studio Pro 0.1.126 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.126)

**0.1.125 · ioBroker-Nachricht mit Antwort in Blocks JS**

Blocks JS übernimmt `sendto_custom` mit benannten Parametern und Antwortzweig. Beim Import lässt sich eine HA-Skriptaktion mit Rückgabedaten zuordnen. Im Play-Test mit einem echten ioBroker-Blockly-Export auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) ergaben die Parameter `left: 17` und `right: 25` den Wert **42**. Der Antwortzweig las `result.total` und protokollierte **42**.

[HA Logic Studio Pro 0.1.125 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.125)

**0.1.124 · Direkte ioBroker-Verknüpfung in Blocks JS**

Blocks JS übernimmt den ioBroker-Block `direct` mit getrennter Zuordnung für Quelle und Ziel sowie der Option „nur bei Änderung“. Beim Play-Test mit einem echten Blockly-Export auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) schrieb der Quellwechsel von **0** auf **53** den Wert **53** in den Zielhelfer. Anschließend wurde das Ziel zur Kontrolle auf **7** gesetzt. Als sich nur ein Attribut der Quelle änderte und ihr Wert **53** blieb, behielt das Ziel den Wert **7**.

[HA Logic Studio Pro 0.1.124 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.124)

**0.1.123 · Asynchroner Wertimport in Blocks JS**

Blocks JS übernimmt `get_value_async` mit HA-Entitätszuordnung und Antwortzweig. Der Block „Gelesener Wert“ gibt dort den ausgewählten Wert zurück. Im Play-Test mit einem echten ioBroker-Blockly-Export auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) las und protokollierte das Skript **52** und schrieb **52** in einen separat zugeordneten HA-Zahlenhelfer.

[HA Logic Studio Pro 0.1.123 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.123)

**0.1.122 · ioBroker-Datenpunkte als HA-Helfer**

Blocks JS importiert `createState` mit der Blockfolge zum Lesen und Aktualisieren. Im Importdialog kann man einen vorhandenen HA-Helfer zuordnen, einen neuen anlegen oder die Zuordnung später vornehmen.

Im Live-Test auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) legte Blocks JS einen Zahlenhelfer mit Startwert **17** an. Das Skript las **17**, schrieb **42** und las nach dem Skriptneustart erneut **42**. Der echte ioBroker-Blockly-Export ergab denselben Arbeitsbereich. Die Zuordnung zu einem vorhandenen Helfer wurde damit in Chrome geprüft.

[HA Logic Studio Pro 0.1.122 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.122)

**0.1.121 · Kompakte Tab-Leiste und Alles speichern**

Jeder Tab bündelt Projektname, rotes Quadrat für ungespeicherte Änderungen und Schließen-Kreuz. Die blaue Linie zeigt den aktiven Tab.

Im Chrome-Test blieb **Alles speichern** bei einem geänderten Tab verborgen. Bei zwei geänderten Tabs erschien die Schaltfläche zwischen **Speichern** und **Abbrechen**. Nach einem Klick und erneutem Laden waren beide Änderungen erhalten. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.121 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.121)

### HA Logic Studio Pro 0.1.101–0.1.120

**0.1.120 · Asynchrones Objektlesen und Alles speichern**

Blocks JS übernimmt `get_object_async` mit ausdrücklicher Zuordnung einer HA-Entität. Im Play-Test auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) gab der Antwortzweig über `common.name` den Anzeigenamen **Logic Studio Runtime Test** aus.

Bei mehreren offenen Tabs erscheint **Alles speichern**. Die Schaltfläche speichert die Änderungen aller offenen Projekte gemeinsam. Ein rotes Quadrat markiert jeden Tab mit ungespeicherten Änderungen.

[HA Logic Studio Pro 0.1.120 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.120)

**0.1.119 · Import des ioBroker-Selektors**

Blocks JS übernimmt den ioBroker-Selektor `$()` als Listenblock. Der ursprüngliche Ausdruck bleibt am Block sichtbar. Die beim Import ausdrücklich zugeordneten HA-Entitäten werden als feste Liste gespeichert. Beim Play-Test auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) gab die importierte Schleife `input_boolean.logic_studio_runtime_test` und `input_number.ugso_rules_080_level` jeweils einmal aus.

[HA Logic Studio Pro 0.1.119 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.119)

**0.1.118 · Import der ioBroker-Kategorie-Mitglieder**

Blocks JS übernimmt `get_enum_members` mit aktivierter Option „nur Zustände“. Beim Import wird die Kategorie einem HA-Bereich oder Label zugeordnet. Im Play-Test auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) gab die importierte Schleife beide IDs des HA-Labels jeweils einmal aus. Im Protokoll standen `input_boolean.logic_studio_runtime_test` und `input_number.ugso_rules_080_level`.

[HA Logic Studio Pro 0.1.118 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.118)

**0.1.117 · Import des ioBroker-Kategorieauslösers**

Blocks JS ordnet die Kategorie aus `onEnumMembers` beim Import einem HA-Bereich oder Label zu und speichert die dabei ermittelten Entitäten. Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) wurde ein Blockly-Export einem HA-Label mit zwei Testhelfern zugeordnet. Das laufende Skript protokollierte `input_boolean.logic_studio_runtime_test` mit `true` und `input_number.ugso_rules_080_level` mit `42.0`. Die Zustandsänderung von `counter.ugso_rules_080_count` außerhalb des Labels erzeugte keine Ausgabe.

[HA Logic Studio Pro 0.1.117 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.117)

**0.1.116 · Import des ioBroker-Logauslösers**

Blocks JS übernimmt `onLog` und die Datenblöcke für Meldungstext und Logstufe. Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) wurde ein echter ioBroker-Blockly-Export importiert. Beim manuell ausgelösten HA-Ereignis `system_log_event` mit `WARNING` protokollierte das laufende Skript die Meldung und `warn`. Das Kontrollereignis mit `ERROR` erzeugte keine Ausgabe. Für automatisch erzeugte Logereignisse `system_log.fire_event` in Home Assistant aktivieren und `system_log_event` in der App unter `runtime_events` freigeben.

[HA Logic Studio Pro 0.1.116 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.116)

**0.1.115 · Hinweis am ioBroker-Dateiauslöser**

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) blieben beim Import eines echten ioBroker-Blockly-Exports mit `onFile` das Dateimuster `ugso-115-*.txt` und der Dateinamenblock `onFile_data` im Antwortzweig erhalten. Der Hinweis erschien in der Importübersicht und direkt am Block. Er erklärt, wie eine HA-Automation mit Folder Watcher den Dateinamen aus `trigger.to_state.attributes.file` liest.

[HA Logic Studio Pro 0.1.115 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.115)

**0.1.114 · Hinweis zum alten ioBroker-GET-Block**

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) blieben beim Import eines echten ioBroker-Blockly-Exports mit `request` die GET-URL und der Antwortzweig mit `result` erhalten. Der Hinweis erschien in der Importübersicht und direkt am Block. Er beschreibt den Wechsel zu „HTTP GET · HA REST“ und die Zuordnung von `result`, `response.statusCode` und `error` zu den Antwortblöcken. Der Test prüfte den Import und den Hinweis.

[HA Logic Studio Pro 0.1.114 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.114)

**0.1.113 · Hinweis am ioBroker-Block „Datei lesen“**

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) lieferte die native Home-Assistant-Aktion `file.read_file` für die JSON-Testdatei `data.probe = 42`. Beim Import des echten ioBroker-Blockly-Exports in Blocks JS blieben der Dateiname und der verschachtelte `file_data`-Block im Antwortzweig erhalten. Der Hinweis erschien in der Importübersicht und direkt am Block. Er erklärt, wie ein HA-Skript den Inhalt über `response_variable` und `.data` weiterverarbeitet.

[HA Logic Studio Pro 0.1.113 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.113)

**0.1.112 · Hinweis am ioBroker-Block „Datei schreiben“**

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) wurde ein echter ioBroker-Blockly-Export mit `file_write` in Blocks JS importiert. Der Platzhalter behielt die Anschlüsse für Speicherobjekt, Dateiname und Inhalt. Der Hinweis erschien in der Importübersicht und direkt am Block. Er beschreibt, wie `notify.send_message` Text an eine fest konfigurierte Datei anhängt und wann für das ursprüngliche Schreibverhalten ein eigener Dienst nötig ist.

[HA Logic Studio Pro 0.1.112 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.112)

**0.1.111 · Hinweis am ioBroker-Dateiblock**

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) blieb beim Import eines echten ioBroker-Blockly-Exports der Dateiname `ugso-111-probe.txt` erhalten. Der Hinweis erschien in der Importübersicht und direkt am Block. Er erklärt, dass `downloader.download_file` einen eigenen GET-Aufruf startet. Wer die bereits empfangene Antwort speichern und einen Dateipfad weiterverwenden möchte, benötigt dafür einen eingerichteten Dienst. Nach dem lokalen Neuaufbau zeigte die Studio-Kopfzeile in Chrome `0.1.111`.

[HA Logic Studio Pro 0.1.111 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.111)

**0.1.110 · Hinweis zum HTTP-Antworttyp arraybuffer**

Der ioBroker-Blockly-Export mit `arraybuffer` bleibt beim Import als gekennzeichneter Platzhalter erhalten. Im Play-Kontrolltest mit dem HTTP-Block im Textmodus lieferte Home Assistant die vier Bytes `00 41 C3 A9` als **drei Textzeichen**. `byteLength` war `null`. Bei `00 41 FF 80` meldete Home Assistant einen Dekodierfehler. Blocks JS erhielt dabei keine Bytes. Der Hinweis am Block erklärt den möglichen Weg über einen Endpunkt, der die Binärdaten als **Base64 in JSON** liefert. Die Antwortverarbeitung muss entsprechend angepasst werden. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

Im anschließenden Play-Test auf dem Testsystem PC (64) dekodierte eine JavaScript-Funktion in Blocks JS das Base64-Feld der JSON-Antwort zu den Bytes `00 41 FF 80`. Das Runtime-Protokoll zeigte die Bytefolge und die Länge `4`.

[HA Logic Studio Pro 0.1.110 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.110)

**0.1.109 · Fehlerbehandlung für ungültige JSON-Antworten**

Im Live-Test per Play erreichten zwei ungültige JSON-Antworten den Fehlerzweig. Home Assistant meldete beim Dekodieren „Ungültige JSON-Antwort. Home Assistant konnte die Antwort nicht als JSON lesen.“ Der Status war `null`. Als Blocks JS den ungültigen Antworttext selbst dekodierte, meldete es „Ungültige JSON-Antwort.“ und behielt **HTTP 200**. Im selben Lauf lieferte die gültige Folgeanfrage **`42`**. Das Skript lief weiter. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.109 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.109)

**0.1.108 · HTTP-Antworttyp JSON beim ioBroker-Import**

Blocks JS übernimmt den Antworttyp `json` und stellt die Antwortdaten für den direkten Feldzugriff bereit. Im Live-Test per Play lieferten der unveränderte ioBroker-Blockly-Export mit „JSON nach Objekt“ und die angepasste XML-Testvariante mit `TYPE=json` und direktem Feldzugriff für **`result.value`** jeweils **`42`**. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.108 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.108)

**0.1.107 · Berechnete HTTP-URLs beim ioBroker-Import**

Blocks JS erhält den URL-Ausdruck aus ioBroker. Der Host und der feste URL-Anfang werden im freigegebenen HA-REST-Befehl festgelegt. Den variablen Teil übergibt Blocks JS als `url_suffix`. Im GET-Live-Test per Play empfing der Testendpunkt **`garten & 42`** als einzelnen Query-Wert und antwortete mit **HTTP 200**. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

Im anschließenden **POST-Live-Test per Play** mit einem ioBroker-Blockly-Export empfing der Endpunkt in derselben Anfrage den berechneten Query-Wert `garten & 42` und den JSON-Payload `{"probe":42}`. Er antwortete mit **HTTP 200**. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.107 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.107)

**0.1.106 · Request-Header beim ioBroker-POST-Import**

Blocks JS übernimmt auch frei eingegebene Content-Type-Werte aus ioBroker-POST-Blöcken. Der importierte Wert steht im Block als Vorgabe für den HA-REST-Befehl. Im Live-Test per Play bestätigte der Testendpunkt **`Content-Type: application/vnd.ugso+json`** und **`Accept: application/json`**. Der POST lieferte HTTP 200 und übertrug den JSON-Wert `42`. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.106 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.106)

**0.1.105 · HTTP-Fehlerbehandlung in Blocks JS**

Blocks JS übernimmt den ioBroker-Fehlerblock für HTTP-Aufrufe. In zwei Live-Läufen per Play protokollierte das importierte Skript zuerst **HTTP 404**. Beim zweiten Aufruf erreichte ein **Verbindungsfehler** den Fehlerzweig ohne HTTP-Status. Die Runtime blieb in beiden Fällen aktiv. In einem weiteren Live-Test per Play löste ein langsamer Testendpunkt einen **HTTP-Timeout** aus. Der Fehlerzweig lief ohne HTTP-Status (`null`), und das Skript lief weiter. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.105 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.105)

**0.1.104 · HTTP-Antwortheader in Blocks JS**

Blocks JS übernimmt ioBroker-Antwortheader. Die Namen werden kleingeschrieben, damit etwa `content-type` ausgelesen werden kann. Im Live-Test per Play lieferte der echte GET-Aufruf **`Content-Type: application/json`**. Das importierte Skript las den Header und protokollierte `application/json`. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.104 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.104)

**0.1.103 · HTTP-POST-Import in Blocks JS**

Blocks JS übernimmt ioBroker-HTTP-POST mit JSON-Payload, Statusprüfung und Antwortauswertung. Im Live-Test per Play empfing der temporäre Endpunkt den Payload `{"probe":42}` und antwortete mit **Status 200**. Das importierte Skript las das JSON-Feld `value` und protokollierte **42**. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.103 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.103)

**0.1.102 · HTTP-GET-Import in Blocks JS**

Blocks JS übernimmt ioBroker-HTTP-GET mit Statusprüfung und JSON-Auswertung. Für die Ausführung wird dem Block ein freigegebener HA-REST-Befehl zugeordnet. Im Live-Test lieferte der echte HTTP-Aufruf **Status 200**. Das importierte Skript las das JSON-Feld `value` und protokollierte **42**. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.102 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.102)

**0.1.101 · Hinweis am importierten exec-Block**

Der vorhandene ioBroker-Testexport enthält am `exec`-Block den Vergleich „aktuelle Zeit vor 12:00“. Im Test erschien der Hinweis sowohl in der Importübersicht als auch direkt am Blockly-Platzhalter. Der Vergleich blieb erhalten. Der Hinweis erklärt, wie er an „falls“ angeschlossen und die gewünschte HA-Aktion unter „mache“ eingefügt wird. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.101 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.101)

### HA Logic Studio Pro 0.1.81–0.1.100

**0.1.100 · Template-Bedingung in Rules**

Im Expertenmodus lässt sich eine Jinja-Bedingung hinzufügen. Rules exportiert sie als native Home-Assistant-Template-Bedingung. Im Live-Test schaltete DANN den Testhelfer ein und SONST schaltete ihn wieder aus. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.100 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.100)

**0.1.99 · Strukturprüfung für verschachtelte HA-YAML-Zweige**

HA-YAML markiert Strukturfehler in verschachtelten `choose`-Zweigen an der betroffenen Zeile. Auf dem Testsystem landete die Markierung in **Zeile 10**. Der Blueprint-Export enthielt bytegleich alle 159 Bytes einschließlich Eingaben und Zusatzfeld. JavaScript und TypeScript verwiesen im Testlauf jeweils auf **Zeile 2**. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.99 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.99)

**0.1.98 · Aufbewahrung der Runtime-Protokolle**

Pro Projekt bleiben Runtime-Protokolle bis zu **30 Tage** erhalten. Das Limit liegt bei **64 KiB** und **100 Einträgen**. Die Bereinigung erfasst auch gestoppte Projekte. Im Live-Test wurde ein 31 Tage alter Eintrag entfernt und eine übergroße Protokolldatei von **84.240 auf 65.430 Byte** gekürzt. Der neu erzeugte Runtime-Eintrag war nach dem Neustart der App im gestoppten Testprojekt weiterhin abrufbar. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.98 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.98)

**0.1.97 · Blocks-JS-Austausch und Funktionsplan-Speicher**

In Blocks JS zeigt die Entitäts-ID-Ansicht am ausgewählten importierten Block auch die ursprüngliche ioBroker-ID. Mit den echten Exporten `test33.xml` und `test33.js` wurden die Importhinweise geprüft. Der ausgewählte Aktualisierungsblock samt angeschlossenem Wert ließ sich als JSON-Text und als Datei in einen eigenen Entwurf übernehmen.

Im Funktionsplan blieben Zähler `1` und Merker `true` beim erneuten Start des gespeicherten Plans nach einem App-Neustart erhalten. Automatisierte Tests mit dem Runtime-Runner prüfen den Neustart mit bereits aktivem Eingang und das Verwerfen alter Werte nach geänderter Verdrahtung. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.97 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.97)

**0.1.96 · Rules-Gruppen und Blocks-A-Zielkataloge**

**Rules.** Verschachtelte UND-, ODER- und NICHT-Gruppen lassen sich mit Trigger-IDs kombinieren. Im HA-Live-Test führte `first` den DANN-Zweig aus. Die innere Bedingung blockierte `second`, sodass SONST lief. Der Trace bestätigte das Warten auf einen Zustand, den Skriptparameter `42`, die Benachrichtigung und das Abschlussereignis. Bereich und Label übernahmen dieselbe Testentität. Bei geänderter Zuordnung lässt sich die Entitätsliste durch erneutes Auswählen aktualisieren.

**Blocks A.** Der Testbereich, das Testlabel, das Loopback-Testgerät und die Testetage ließen sich jeweils in der Zielauswahl übernehmen. Der erzeugte HA-YAML-Entwurf enthielt die passenden IDs unter `area_id`, `label_id`, `device_id` und `floor_id`. Die Testobjekte wurden anschließend entfernt. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.96 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.96)

**0.1.95 · Rules-Bedingung „Ausgelöst durch“**

Auslöser können eine optionale **Trigger-ID** erhalten. Die Bedingung **Ausgelöst durch** verweist auf eine dieser IDs und wird als `condition: trigger` in HA-YAML ausgegeben. Im Live-Test führte das HA-Ereignis mit der Trigger-ID `first` den **DANN**-Zweig aus. Das Ereignis mit `second` führte den **SONST**-Zweig aus. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.95 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.95)

**0.1.94 · HA-YAML mit Automation oder Skript verknüpfen**

Über **HA-Eintrag verknüpfen** lässt sich einem YAML-Projekt eine bestehende Automation oder ein Skript zuordnen. Nach dem Speichern zeigt der Editor den Status und, sofern verfügbar, den letzten Auslösezeitpunkt. Auf dem Testsystem PC (64) ließ sich die Testautomation deaktivieren, aktivieren und mit Bedingungsprüfung auslösen. Das Testskript ließ sich starten und stoppen. Die Verknüpfungen blieben nach dem Neuladen erhalten. **Abbrechen** stellte die gespeicherte Zuordnung wieder her. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.94 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.94)

**0.1.93 · YAML-Rückexport mit Blueprint-Instanzen**

Beim YAML-Rückexport bleiben die ursprünglichen Inhalte erhalten, einschließlich zusätzlicher Felder, Kommentare, YAML-Tags sowie Blueprint-Pfad und Eingaben. Auf dem Testsystem PC (64) wurden die Flur-Testdatei mit zusätzlichen verschachtelten Feldern und eine Blueprint-Instanz importiert und erneut exportiert. Der SHA-256-Vergleich bestätigte für beide Dateien einen bytegleichen Rückexport. Chrome beließ beide Dateien beim Test als `.crdownload`. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.93 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.93)

**0.1.92 · Entitäten und Aktionen am YAML-Cursor einfügen**

Mit **Entität einfügen** und **HA-Aktion einfügen** lässt sich die gewählte ID am Cursor einsetzen. Ist Text markiert, ersetzt die ID die Auswahl. Im Test mit der Flur-Automation wurden `sun.sun` und `homeassistant.turn_off` exakt an den vorgesehenen Cursorpositionen eingefügt. Alle drei `choose`-Zweige blieben sichtbar. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.92 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.92)

**0.1.91 · HA-Katalogprüfung im YAML-Editor**

Der YAML-Editor markiert unbekannte Entitäten, ungültige Zielfelder und von Home Assistant nicht gelistete Aktionsfelder direkt im Code. Dynamische Templates werden bei der Katalogprüfung ausgelassen. Im Test der Flur-Automation erschien die Markierung für eine unbekannte Entität in **Zeile 28** und für ein ungültiges Feld von `light.turn_on` in **Zeile 45**. Nach der Korrektur verschwanden beide Testmarkierungen. Alle drei `choose`-Zweige blieben sichtbar. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.91 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.91)

**0.1.90 · Syntaxfarben und Fehlerzeilen in HA-YAML**

Der HA-YAML-Editor zeigt Syntaxfarben und Zeilennummern. Fehler werden an der betroffenen Stelle im Code und am Zeilenrand markiert. Im Test der Flur-Automation auf dem Testsystem PC (64) markierte der Editor einen absichtlich doppelten `mode`-Schlüssel in **Zeile 79**. Nach der Korrektur verschwand die Markierung und alle drei `choose`-Zweige blieben sichtbar. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.90 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.90)

**0.1.89 · JSON-Import in HA-YAML**

Über **JSON importieren** eine JSON-Datei auswählen oder den Inhalt einfügen. Die geprüfte Konfiguration öffnet sich als YAML-Entwurf und wird erst mit **Speichern** übernommen.

Auf dem Testsystem PC (64) wurden `Flur.automation.json` aus Logic Studio Pro und `flur test.flode.json` aus FLODE über den Dateidialog importiert. Beide ergaben inhaltlich dasselbe YAML und behielten alle drei `choose`-Zweige für Umschalten, Einschalten und Ausschalten. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.89 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.89)

**0.1.88 · Grafische HA-YAML-Vorschau**

Die Karte „Auswählen“ sitzt mittig zwischen den Zweigen und zeigt die beschrifteten Anschlüsse dauerhaft an. Auf dem Testsystem PC (64) waren in der Flur-Automation **Option 1**, **Option 2**, **Option 3** und **Standard** sichtbar. Alle sieben Verbindungen wurden angezeigt, die Karten überlappten sich nicht und der YAML-Text blieb beim Ansichtswechsel unverändert.

[HA Logic Studio Pro 0.1.88 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.88)

**0.1.87 · React Flow**

Die grafische HA-YAML-Vorschau nutzt React Flow mit feinem Punktraster, kompakten Karten, Minimap, Zoom, Verschieben und „Alles einpassen“. `choose` erscheint als eine Karte mit beschrifteten Ausgängen pro Option und einem Standardausgang. Die Ansicht dient der Visualisierung. Änderungen werden im YAML-Editor vorgenommen.

Auf dem Testsystem PC (64) wurden alle drei Ausgänge der Flur-Automation geprüft. Die Karten überlappten auch bei langen Entitäts-IDs nicht. Der YAML-Text war nach dem Wechsel zurück in den Editor identisch.

[HA Logic Studio Pro 0.1.87 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.87)

**0.1.86 · Grafische HA-YAML-Vorschau**

Die grafische Vorschau stellt Auslöser, Bedingungen und Aktionen als Karten dar. Bei einer `choose`-Aktion zeigt sie die einzelnen Zweige mit ihren Bedingungen und Aktionen.

Auf dem Testsystem PC (64) zeigte die Flur-Automation alle vier Auslöser und alle drei `choose`-Zweige. Beide heruntergeladenen YAML-Dateien waren bytegleich. Der Vergleich mit der Eingabe bestätigte alle Felder, darunter Trigger-IDs, Geräte-ID und Ereignisoptionen, Zielentitäten, Sonnenversätze und `mode: restart`. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.86 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.86)

**0.1.85 · Zeitfenster und Wochentage in Rules**

In **Zeitfenster und Wochentage** lassen sich Startzeit, Endzeit und einzelne Wochentage kombinieren. Auch eine Auswahl nur nach Wochentagen ist möglich. Der Export nutzt die native HA-Bedingung `condition: time`.

Im Live-Test lief die Automation nur bei passender Uhrzeit und passendem Wochentag. Außerhalb des Zeitfensters und bei einem abweichenden Wochentag blieben die jeweiligen Testhelfer aus. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.85 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.85)

**0.1.84 · HA-Startauslöser in Rules**

Der Auslöser **Home Assistant gestartet** steht in der Rules-Palette und im Assistenten zur Verfügung. Der YAML-Export erzeugt `trigger: homeassistant` mit `event: start`.

Im Live-Test schaltete die Automation den Testhelfer nach einem Neustart von Home Assistant Core ein. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.84 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.84)

**0.1.83 · MQTT-Auslöser in Rules**

Der Rules-Assistent bietet **MQTT-Nachricht** mit einem Pflichtfeld für das Topic und einem optionalen Payload-Filter. Ohne Filter löst jede Nachricht auf dem Topic aus.

Im Live-Test löste die Automation genau einmal aus, als Topic und Payload übereinstimmten. Ein falsches Topic und ein abweichender Payload lösten keinen Lauf aus. Der Home-Assistant-Trace bestätigte die Zähleraktion. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.83 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.83)

**0.1.82**

Der Rules-Assistent bietet **Uhrzeit aus Helfer** an. Wähle einen Home-Assistant-Helfer vom Typ `input_datetime` mit Uhrzeit. Der YAML-Export verwendet `trigger: time` und trägt die Entitäts-ID unter `at` ein. Wenn du die Uhrzeit am Helfer änderst, übernimmt Home Assistant den neuen Termin.

Im Live-Test auf dem Testsystem PC (64) wurde der Helfer von 17:27:27 auf 17:27:56 umgestellt. Zum ursprünglichen Termin blieb die Auslösung aus. Der Home-Assistant-Trace bestätigt die Ausführung um **17:27:56**. [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc)

[HA Logic Studio Pro 0.1.82 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.82)

**0.1.81**

Der Rules-Assistent bietet Sonnenaufgang und Sonnenuntergang als Auslöser an. Der optionale Zeitversatz wird in Minuten eingegeben. Negative Werte lösen vor dem Sonnenereignis aus, positive danach.

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) wurde der YAML-Export in der installierten Version geprüft und validiert. 30 Minuten vor Sonnenaufgang ergaben `event: sunrise` und `offset: -1800`. 15 Minuten nach Sonnenuntergang ergaben `event: sunset` und `offset: 900`. Die YAML-Werte sind in Sekunden angegeben.

[HA Logic Studio Pro 0.1.81 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.81)

### HA Logic Studio Pro 0.1.61–0.1.80

::: details Versionsverlauf

**0.1.80**

Der Rules-Assistent bietet den Auslöser **Zahlenschwelle** mit „Über“, „Unter“ oder beiden Grenzen für einen Bereich. Attribut und Mindestdauer sind optional. Der YAML-Export verwendet den nativen Home-Assistant-Auslöser `numeric_state`.

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) erzeugte der installierte Rules-Editor für „Über 50“ den Eintrag `above: 50`. Im Live-Test des erzeugten YAMLs löste die Automation bei 51 einmal aus. Bei 65 und 49 blieb der Zähler bei 1. Erst beim erneuten Überschreiten mit 52 stieg der Zähler auf 2.

[HA Logic Studio Pro 0.1.80 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.80)

**0.1.79**

Die Importvorschau in Blocks JS zeigt pro Block, welche Home-Assistant-Entität zugeordnet werden muss oder welche Codeanpassung noch nötig ist. Feste ioBroker-IDs lassen sich direkt in der Vorschau einer HA-Entität zuordnen.

Mit dem Originalexport `test33.xml` wurden auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) der Zustandstrigger einem Sensor und der Schreibblock einem Zahlenhelfer zugeordnet. Im Testlauf simulierte Blocks JS Schreibvorgänge mit den Werten `21` und `20`.

[HA Logic Studio Pro 0.1.79 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.79)

**0.1.78**

Unter **Globale Skripte** können JavaScript- und TypeScript-Projekte gespeicherte Skripte aus dem gleichnamigen Ordner auswählen. Der Dialog zeigt den Aufrufpfad für benannte Funktionen, die mit `export function` freigegeben wurden, etwa `shared.script_43.twice(21)`.

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) rief je ein allgemeines JavaScript- und TypeScript-Projekt dieselbe globale TypeScript-Funktion auf. Testlauf und Runtime lieferten in beiden Projekten `42`. TypeScript markierte ein Argument mit falschem Typ in Zeile 2. Die Auswahl blieb nach dem Neuladen erhalten.

[HA Logic Studio Pro 0.1.78 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.78)

**0.1.77**

**Typen prüfen** prüft den TypeScript-Code und die Typen der Skript-API. Der Editor markiert fehlerhafte Zeilen. Ein Klick auf die Zeilennummer im Protokoll springt zur ursprünglichen Stelle. Testlauf und Runtime prüfen die Typen vor der Ausführung.

Auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) wurden zwei absichtlich erzeugte Typfehler in Zeile 2 und 3 markiert. Nach der Korrektur lief der Testlauf erfolgreich. Beim Start des fehlerhaften Skripts meldete die Runtime Zeile 2.

[HA Logic Studio Pro 0.1.77 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.77)

**0.1.76**

In den JavaScript- und TypeScript-Editoren schlägt `ha.` Methoden der Skript-API vor. Die Liste zeigt Parameter und Rückgabetypen. Beim Schreiben eines Aufrufs hebt der Editor den aktuellen Parameter hervor.

Im Chrome-Test auf dem [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) wurden die Tastaturauswahl in beiden Editoren und die Signaturen für `ha.readState`, `ha.callAction` und `ha.pause` geprüft.

[HA Logic Studio Pro 0.1.76 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.76)

**0.1.75**

Das Protokoll zeigt im Testlauf und in der Runtime bei zuordenbaren Fehlern die ursprüngliche JavaScript- oder TypeScript-Zeile an. Ein Klick auf die Zeilennummer springt im Editor zur betroffenen Stelle.

Auf dem **Testsystem PC (64)** meldeten beide Ausführungsarten den absichtlich ausgelösten Fehler in **JavaScript-Zeile 3** und **TypeScript-Zeile 5**. Die TypeScript-Zeilennummer blieb korrekt, obwohl beim Übersetzen eine Typdeklaration wegfiel.

[HA Logic Studio Pro 0.1.75 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.75)

**0.1.74**

Logic Studio Pro speichert die letzten 100 Runtime-Protokolleinträge pro Benutzer und Projekt. Auf dem Testsystem PC (64) blieb ein Eintrag nach einem Neustart der App mit demselben Zeitstempel abrufbar. Das Skript war dabei gestoppt. In einem anderen Projekt erschien der Eintrag nicht.

[HA Logic Studio Pro 0.1.74 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.74)

**0.1.73**

Beim Runtime-Test auf dem Testsystem PC (64) mit 0.1.72 startete der zweite Auslöser, bevor der erste abgeschlossen war. Beide liefen bis zum Ende. Ein gezielter Fehler stoppte das betroffene Skript. Das andere Skript verarbeitete anschließend einen dritten Auslöser erfolgreich.

Nach dem lokalen Update auf 0.1.73 wurde auf dem Testsystem PC (64) geprüft, dass die Home-Assistant-App-Seite „Experimentell“ und der Studio-Header „Interner Test“ nicht mehr anzeigen. Die drei Testprojekte wurden gelöscht.

[HA Logic Studio Pro 0.1.73 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.73)

**0.1.72**

Blocks JS übernimmt ioBroker-Skriptnachrichten mit Antwort und berechneten Zieladressen. Die Importvorschau zeigt am jeweiligen Block, welche Empfangsadresse und Antwortverarbeitung zu prüfen sind.

Auf dem Testsystem PC (64) setzte ein laufendes Blocks-JS-Skript die Zieladresse aus zwei Textteilen zusammen. Das zweite Skript protokollierte den Empfang, und der Antwortblock im Sender wurde ausgeführt. Danach wurden beide Testprojekte gelöscht und die temporäre Freigabe für `logic_studio_script_message` wieder entfernt.

[HA Logic Studio Pro 0.1.72 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.72)

**0.1.71**

Der Schalter „Expertenmodus“ im Projektmenü speichert die Auswahl pro Home-Assistant-Benutzer. Er blendet erweiterte Werkzeuge ein, darunter Quelltext und Skript-API in JavaScript, Import und Codeausgabe in Blocks JS sowie Diagnose und Ausführung im Funktionsplan. Speichern, Abbrechen, Testlauf und Play sind in den dafür vorgesehenen Editoren direkt erreichbar.

Nach einem Vollbackup auf dem Testsystem PC (64) wurden diese drei Editoren geprüft. Die Auswahl blieb nach dem Neuladen erhalten. Anschließend wurde die ursprüngliche Einstellung wiederhergestellt und nach erneutem Neuladen bestätigt.

[HA Logic Studio Pro 0.1.71 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.71)

**0.1.70**

Benutzerdefinierte Ordner lassen sich über das Stiftsymbol im Projektbaum umbenennen. Auf dem Testsystem PC (64) habe ich nach einem Vollbackup die Projektbaum-Exporte vor dem Umbenennen und nach dem Neuladen verglichen. Ordner-ID, Projektzuordnungen und Reihenfolge der beiden Projekte blieben erhalten. Danach habe ich den ursprünglichen Namen wiederhergestellt und nach erneutem Neuladen bestätigt.

[HA Logic Studio Pro 0.1.70 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.70)

**0.1.69**

Der Rules-Assistent übernimmt einen Sprachwechsel im geöffneten Editor. Nach einem Vollbackup auf dem Testsystem PC (64) wurden im Chrome-Tabletformat (820 × 1180 px) beim Wechsel **DE → EN → FR → DE** Titel, Schritte und Auslöser in der jeweils gewählten Sprache angezeigt. Die Studio-Oberfläche und die App-Verwaltung in Home Assistant zeigten beide **0.1.69**. Der Server liest die angezeigte Version jetzt aus den Paketdaten.

[HA Logic Studio Pro 0.1.69 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.69)

**0.1.68**

Der YAML-Export lädt die Datei direkt aus dem Editor herunter. Beim Doppeltest auf dem Testsystem PC (64) wurden zwei vollständige, bytegleiche YAML-Dateien erzeugt. Chrome meldete beim zweiten Export **Unsicherer Download blockiert**. Nach der manuellen Bestätigung mit **Behalten** lag auch die zweite Datei vollständig im Downloadordner.

[HA Logic Studio Pro 0.1.68 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.68)

**0.1.67**

Aktuelles öffentliches Testupdate. Vor dem Update ein Vollbackup erstellen und zuerst auf einem Testsystem prüfen.

„Datenpunkt vorhanden?“ und „Objekt-ID“ behalten beim Import die ioBroker-ID. Ordne sie im jeweiligen Block ausdrücklich einer HA-Entität zu. Beim Import einer JavaScript-Datei erkennt Blocks JS eingebettete Blockly-Daten auch dann, wenn weitere Kommentare folgen.

Unter **Nötige Codeanpassungen** erklärt die Importvorschau, wie sich nicht unterstützte Blöcke wie `exec` ersetzen lassen. Auf dem Testsystem PC (64) wurden nach einem Vollbackup XML- und JavaScript-Testdateien importiert und die neuen Zuordnungsfelder im Editor geprüft.

**Wiederverbindung nach Core-Neustart**

Auf dem Testsystem PC (64) wurde vor dem Test ein Vollbackup erstellt. Nach dem Neustart von Home Assistant Core stellte die Runtime die Verbindung 31 Sekunden nach der Trennung wieder her. Derselbe JavaScript-Skriptlauf empfing anschließend den Wechsel des Testhelfers von `off` auf `on` und das benutzerdefinierte HA-Ereignis `logic_studio_runtime_test` samt Testdaten.

**Ordnerwechsel und Reihenfolge nach Neuladen**

Auf dem Testsystem PC (64) wurden nach einem Vollbackup zwei Testskripte per Drag-and-drop in einen anderen Ordner verschoben. Nach dem Speichern der Sortierung und dem Neuladen von Logic Studio Pro waren beide Skripte weiterhin im Zielordner und standen in der gespeicherten Reihenfolge.

[HA Logic Studio Pro 0.1.67 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.67)

**0.1.66**

Aktiviere im Funktionsplan **Zähler und Merker speichern** und speichere das Projekt. CTU, CTD, CTUD, RS und SR können ihre Werte nach einem App-Neustart wiederherstellen.

Der Blocks-JS-Importbericht weist berechnete ioBroker-IDs separat aus. Ordne im importierten Block unter **ID-Zuordnung (JSON)** jede mögliche ioBroker-ID einer HA-Entität zu.

Auf dem Testsystem PC (64) behielten der CTU-Zähler und der RS-Merker nach einem App-Neustart die Werte `1` und `true`.

Im Live-Test auf dem Testsystem PC (64) berechnete das importierte Blocks-JS-Skript die ioBroker-ID `zigbee.0.sensor`. Über **ID-Zuordnung (JSON)** las es den HA-Testhelfer `input_boolean.logic_studio_runtime_test`. Zwei Starts über **Play** ergaben im Runtime-Protokoll `false` bei ausgeschaltetem und `true` bei eingeschaltetem Helfer.

[HA Logic Studio Pro 0.1.66 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.66)

**0.1.65**

**Autostart, Simulation und ioBroker-Import**

JavaScript, TypeScript und Funktionspläne können beim Start der App ausgeführt werden. Speichere dafür die Option **Beim Start der App ausführen** im Projekt. Die Simulation bietet Haltepunkte und Einzelschritt. Beim automatischen Anordnen bleiben angeheftete Bausteine stehen. Blocks JS zeigt beim ioBroker-Import nicht unterstützte Blöcke und feste IDs zur Zuordnung.

Auf dem Testsystem PC (64) startete das gespeicherte JavaScript-Testprojekt nach einem Neustart der App automatisch. Geprüft wurden außerdem ein Haltepunkt mit Einzelschritt sowie die ioBroker-Importvorschau mit einer festen ID.

[HA Logic Studio Pro 0.1.65 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.65)

**Erweiterte Rules und Live-Test auf dem Testsystem PC (64)**

Zustandsauslöser unterstützen Von/Nach, ein Attribut und eine Mindestdauer. Bedingungen prüfen Zustände und Attribute sowie numerische Grenzen. DANN und SONST unterstützen einen HA-Aktionswähler mit JSON-Parametern und separate Verzögerungsschritte.

Der Editor und der Aktionswähler wurden lokal im Browser geprüft. Nach einem Vollbackup lief die erzeugte YAML direkt in Home Assistant auf dem Testsystem PC (64). Ein kurzer Impuls löste nichts aus. Nach drei Sekunden Zustandsdauer lief DANN. Ein Wechsel des Anzeigenamens löste SONST aus. Beide Traces bestätigten zwei Sekunden Verzögerung und den erwarteten Textwert. Die Testautomation und beide Helfer wurden entfernt.

Die neuen Bausteine werden als HA-YAML ausgegeben. Rules → JS meldet, wenn ein Baustein die Konvertierung verhindert.

[HA Logic Studio Pro 0.1.62 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.62)

**YAML-Export und Live-Test auf dem Testsystem PC (64)**

Der Rules-Export schützt Zustände wie `on` und `off` vor der Umwandlung in YAML-Wahrheitswerte. Die korrigierte Automation wurde direkt in Home Assistant auf dem Testsystem PC (64) mit Testhelfern ausgeführt.

| Auslöser | Bedingung | Ergebnis laut HA-Trace |
| --- | --- | --- |
| Zustandswechsel | ODER erfüllt | Beide DANN-Aktionen |
| Zustandswechsel | UND nicht erfüllt | Beide SONST-Aktionen |
| HA-Ereignis | NICHT erfüllt | Beide DANN-Aktionen |
| Uhrzeit 20:26 | NICHT nicht erfüllt | Beide SONST-Aktionen |

Vor dem Test wurde ein Vollbackup erstellt. Die Testautomation und alle drei Testhelfer wurden danach entfernt.

[HA Logic Studio Pro 0.1.61 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.61)

:::

### HA Logic Studio Pro 0.1.41–0.1.60

::: details Versionsverlauf

**Rules: kompakte Leiste und mehrere Auslöser**

Links zeigt der Editor eine kompakte Liste mit Icons. Eine Regel kann Zustandswechsel, tägliche Uhrzeit und HA-Ereignisse kombinieren. Bedingungen unterstützen UND, ODER und NICHT. In DANN und SONST laufen mehrere Aktionen in der eingetragenen Reihenfolge.

Auf dem Testsystem PC (64) wurde eine bestehende Regel mit drei Auslösern, zwei Bedingungen und zwei Aktionen pro Zweig geprüft. Die YAML-Vorschau zeigte die erwartete Struktur. Im Studio-Testlauf führten alle drei simulierten Auslöser bei erfüllter ODER-Bedingung beide DANN-Aktionen aus. Bei nicht erfüllter UND-Bedingung liefen beide SONST-Aktionen in der festgelegten Reihenfolge. Es wurden keine echten Geräte geschaltet.

[HA Logic Studio Pro 0.1.60 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.60)

![Rules-Editor auf dem Testsystem PC (64) mit kompakter Leiste und beiden Aktionszweigen](/images/logic-studio/0.1.60-rules-test-193.png)

**Regeln mit dem Assistenten erstellen**

Wähle **Regeln → Assistent**. Der Dialog führt durch **Auslöser → Bedingungen → Aktionen → Übersicht**. Eine Regel kann auf einen Zustandswechsel, eine tägliche Uhrzeit in der HA-Zeitzone oder ein HA-Ereignis reagieren. Bedingungen und der SONST-Zweig sind optional. In der Übersicht siehst du die YAML-Vorschau. **Übernehmen** überträgt den Entwurf in den Editor; erst **Speichern** sichert ihn dauerhaft. Bestehende Regeln lassen sich weiterhin bearbeiten und als JavaScript oder HA-YAML öffnen.

[HA Logic Studio Pro 0.1.59 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.59)

Am 12. November 2026 wurden alle drei Auslöser direkt in Home Assistant auf dem Testsystem PC (64) geprüft. Ein Zustandswechsel von Aus auf Ein, die tägliche Uhrzeit um 19:38 Uhr (HA-Ortszeit) und das Ereignis `rules_live_0159_event` schalteten den Testausgang jeweils auf Ein. Vor dem Test wurde ein Vollbackup erstellt. Anschließend wurden die drei Testautomationen und beide Testhelfer entfernt.

![Home Assistant zeigt die letzte Ausführung aller drei Rules-Testautomationen und den eingeschalteten Testausgang](/images/logic-studio/0.1.59-rules-live-test-193.png)

**Was seit 0.1.12 neu ist**

- **Projektbaum und Editoren:** Projekte und Ordner werden pro HA-Benutzer serverseitig gespeichert. Vorhandene Browserprojekte können beim ersten Start aus dem bisherigen Browser übernommen werden. JavaScript und TypeScript haben Syntaxfarben, Zeilennummern und eigene Werkzeugleisten. Icons und Farben stimmen zwischen Projektauswahl, Baum und Filtern überein. Blocks A und Blocks JS haben getrennte Filter. Die automatisch bemessene Projektspalte bleibt per Anfasser verstellbar.
- **Blocks A und Blocks JS:** Blocks A nutzt den integrierten Katalog von Blocks for HA. Blocks JS hat eine eigene JavaScript-Palette. Blocks A exportiert HA-Automationen als YAML. Blocks JS erzeugt JavaScript für Testlauf und Runtime. Beim ioBroker-Import bleiben unbekannte Blöcke als Platzhalter sichtbar und verhindern die Codeausgabe, bis sie ersetzt sind. ioBroker-Objekt-IDs durch passende HA-Entitäts-IDs ersetzen.
- **Funktionsplan:** Simulation, Zeitschritt von einer Sekunde und Zurücksetzen liegen als Icons in der oberen Leiste. Ausgabeformat und Vorschau sind rechts angeordnet. Verbindungen lassen sich am Zieleingang umhängen, Signalwerte erscheinen direkt am Eingang.
- **Server-Runtime:** Play startet JavaScript, transpiliertes TypeScript oder Blocks JS auf dem HA-Server. Stopp und Neustart sind im Editor verfügbar. Status und Runtime-Protokoll bleiben beim Browserwechsel abrufbar. Der separate **Testlauf** verwendet simulierte Zustände und Ereignisse. HA-YAML-Skripte und -Automationen werden exportiert und anschließend in Home Assistant ausgeführt.

**Live-Runtime einrichten**

In **Einstellungen → Apps → HA Logic Studio Pro → Konfiguration** die benötigten Einträge setzen, speichern und die App neu starten. Die Listen sind anfangs leer. Beispiel für einen eigens angelegten Testhelfer:

```yaml
runtime_read_all: false
runtime_read_entities: []
runtime_write_all: false
runtime_write_entities:
  - input_boolean.logic_studio_runtime_test
runtime_events_all: false
runtime_events:
  - logic_studio_runtime_test
runtime_mqtt_all: false
runtime_mqtt_topics: []
```

Eine Schreibfreigabe erlaubt auch das Lesen. `ha.readState` und `ha.readAttribute` liefern die zuletzt von HA bestätigten Werte. `ha.onState`, `ha.onAttribute` und `ha.onEvent` reagieren auf freigegebene Änderungen und Ereignisse. `ha.callAction` unterstützt Schaltaktionen, Werte für Zahlen-, Text- und Auswahlhelfer sowie Taster mit genau einem freigegebenen Ziel. `ha.schedule` verarbeitet Zeitmuster und feste Uhrzeiten mit optionalen Wochentagen in der HA-Zeitzone.

Nach einem App-Neustart müssen Skripte erneut gestartet werden. Bei einer Verbindungsunterbrechung oder abgelehnten Aktion hält die Runtime das Skript an und protokolliert den Fehler. Astro-Auslöser und automatische Wiederverbindung sind offen.

**Geprüft auf dem Testsystem PC (64) mit HA 2026.11.1:** Live-Zustand und Attribut gelesen, Testhelfer per Zeitplan eingeschaltet und per echtem HA-Ereignis ausgeschaltet. Beide Zustandswechsel wurden gemeldet. Ein importierter Blocks-JS-Zeitplan lief alle zwei Sekunden. Zuvor wurden Start, Stopp, Neustart und der Weiterlauf nach Verlassen der Studio-Seite mit JavaScript und TypeScript geprüft.

**Skripte und Automationen steuern**

Unter **Blocks JS → System** wählst du mit **Skript oder Automation auswählen** eine Home-Assistant-Entität aus und verbindest den Block mit **Steuern**. Skripte lassen sich starten oder stoppen. Automationen lassen sich aktivieren, deaktivieren oder einmal auslösen. Beim Auslösen ist **Bedingungen prüfen** standardmäßig aktiv. Wenn du die Option abwählst, überspringt Home Assistant die Bedingungen. Für die Live-Ausführung muss die Zielentität unter `runtime_write_entities` freigegeben sein.

[HA Logic Studio Pro 0.1.58 · GitHub und ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.58)

**Funktionen und ioBroker-Import**

Unter **Blocks JS → Funktionen** gibt es zwei JavaScript-Funktionsblöcke mit und ohne Rückgabewert. Über das Zahnrad legst du Parameter fest. Über **…** bearbeitest du den Code. Nach dem Anlegen einer Definition erscheint der passende Aufrufblock in der Palette.

Der ioBroker-Import übernimmt Definitionen, Aufrufe, Parameter und JavaScript-Code. Passe ioBroker-spezifische API-Aufrufe an die HA-Runtime an und ordne importierte Objekt-IDs explizit HA-Entitäten zu.

**Verlauf abfragen**

Unter **Blocks JS → Sendto → Verlauf abfragen** liest du aufgezeichnete Zustände aus dem HA-Recorder. Ohne Zeitraum gilt der aktuelle Tag in der HA-Zeitzone. Der Ergebnisblock liefert Einträge mit Zeitstempel und Wert. Beim ioBroker-Import bleiben Zeitraum, Aggregation, Schrittweite und Anzahl erhalten.

[HA Logic Studio Pro 0.1.57 · GitHub und ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.57)

:::

### HA Logic Studio Pro 0.1.21–0.1.40

::: details Versionsverlauf

**0.1.29 · Manuelles Speichern und Blocks-Editoren**

Alle Editoren übernehmen Änderungen erst mit **Speichern**. **Abbrechen** lädt den letzten gespeicherten Stand oder verwirft ein neues Projekt. Bei ungespeicherten Änderungen sind **Play** und **Neustart** gesperrt. Ein laufendes Skript lässt sich weiterhin stoppen. Blocks A öffnet die Entitätsauswahl direkt am Blockfeld. Blocks JS bietet eine an ioBroker orientierte Palette mit HA-Entitäten, HA-Aktionen und Auslösern ohne Jinja.

[Testupdate und ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.29)

**0.1.28 · Übersetzungen in den Editoren**

Version **0.1.28** ergänzt die Übersetzungen für Regeln, Blocks A, Blocks JS, JavaScript, TypeScript und HA-YAML. Die Sprachwahl gilt auch für den Funktionsplan. [Testupdate und ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.28)

Auf dem Testsystem PC (64) wurden die Werkzeugleisten von Funktionsplan, Regeln, Blocks A, Blocks JS, JavaScript, TypeScript, HA-Automation und HA-Skript im Browser in allen drei Sprachen geprüft. Zusätzlich wurde der französische Dialog für Codebeispiele geprüft.

Für die Installation im App-Store des UGSo-Sammelrepositories **HA Logic Studio Pro** auswählen. Bei einer bestehenden GitHub-Installation nach Updates suchen und **HA Logic Studio Pro → Aktualisieren** wählen. Mit **DE**, **EN** und **FR** oben in der Projektleiste wechselt die Sprache der Editoren.

**0.1.26 · FBD Runtime**

Funktionsplan direkt über **Play** auf dem HA-Server starten. **Automatisch** reagiert auf Änderungen der freigegebenen Zustände und Attribute; **Fester Zyklus** wertet den Plan alle 100 bis 60.000 ms aus. Simulation und YAML-Ausgabe bleiben separat. **Speichern** übernimmt den Entwurf, **Abbrechen** lädt den letzten gespeicherten Stand. Die Werkzeugleiste ist in DE/EN/FR verfügbar.

Auf dem Testsystem PC (64) schaltete der Automatikstart den Testhelfer ein; der 200-ms-Zyklus schaltete ihn wieder aus. Stopp und das Verwerfen einer ungespeicherten Änderung wurden ebenfalls geprüft. Die Reaktion auf Eingangsänderungen wurde zusätzlich lokal für beide Betriebsarten getestet.

[GitHub-Testupdate und ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.26) · [App im Sammelrepository](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/ha_logic_studio_pro)

:::

### HA Logic Studio Pro 0.1.1–0.1.20

::: details Versionsverlauf

Die ersten öffentlichen Testversionen führten die eigenständige App mit Funktionsplan, HA-Import und React Flow ein.

[HA Logic Studio Pro · GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases?q=ha-logic-studio-pro+0.1.&expanded=true)

:::

## Testinstallation aus GitHub

[![Repository in Home Assistant hinzufügen](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Frockbaer2007%2Fugso-ha-mqtt-addons)

1. In **Einstellungen → Apps → App-Store → Repositorys** die folgende Adresse eintragen. Ist „UGSo HA Apps“ schon eingerichtet, nur nach Updates suchen.
2. **UGSo Logic Studio** auswählen und installieren. Falls experimentelle Apps ausgeblendet sind, im HA-Profil den erweiterten Modus aktivieren.
3. Starten und die Benutzeroberfläche öffnen. Unterstützt werden **HA OS/Supervised**, **amd64 und aarch64**. Der erste Container-Build kann einige Minuten dauern. Dies ist kein HACS-/Marketplace-Frontend-Paket.

```text
https://github.com/rockbaer2007/ugso-ha-mqtt-addons
```

**Vorhandene lokale Testinstallation erhalten:** GitHub- und lokale App haben verschiedene Repository-IDs und getrennte Daten. Den alten Plan über **Projekt** als JSON exportieren und in der GitHub-App über **Öffnen** importieren. Es gibt keine automatische Migration oder Deinstallation. Projekt und Paletteinstellungen der jeweiligen App bleiben unter `/data` gespeichert.

**Bestehende GitHub-App aktualisieren:** Vorher sichern, in der App-Verwaltung nach Updates suchen und **UGSo Logic Studio → Aktualisieren** wählen. Die App bleibt installiert; `/data`, Entity-IDs und bestehende Pläne werden nicht ersetzt. Nicht deinstallieren oder die App-ID wechseln. Auf dem Testsystem PC (64) blieben Originalplan, Favoriten, zuletzt benutzte Bausteine und eingeklappte Bereiche nach dem Update erhalten.

## Sprache, Werkzeugleiste und Dokumentation

Oben **Sprache → Deutsch / English / Français** wählen. Menüs, Bausteinbeschreibungen, Entitätsauswahl sowie Import-/Exportdialoge wechseln ohne Neuladen. Die Auswahl wird mit den Browser-/App-Einstellungen gespeichert. **Eigene Namen, Entitäts-IDs, Werte, Anschlussbezeichnungen und erzeugter YAML-/JavaScript-Code werden nicht übersetzt.**

**Dokumentation** rechts zeigt die tatsächlich unterstützten Tastenkürzel und bei ausgewähltem Baustein dessen Beschreibung sowie Ein-/Ausgänge. **Strg+Z / Strg+Y**: Rückgängig/Wiederholen; **Entf**: Auswahl löschen; **Esc**: Verbindung abbrechen/Menü schließen. Anschlüsse lassen sich mit Tab und Enter/Leertaste auswählen und verbinden. Debugger-Befehle des ioBroker-Referenzeditors werden nicht als verfügbare Funktionen dargestellt.

Die Werkzeugleiste gruppiert **Rückgängig/Wiederholen → Projekt → Simulation → Ausgabe**. Die drei Simulationsbuttons sind gleich groß und einzeln erkennbar. Das Projektmenü enthält zusätzlich **Neues Projekt** und **Beispiel laden**. Die Entitätsauswahl öffnet über das Icon **neben HA-Entity-ID** in den Eigenschaften von STATE_IN/STATE_OUT; der bisherige obere Auswahlbutton entfällt.

![Deutsche Dokumentationsansicht auf dem Testsystem PC (64) mit unverändertem Plan](/images/logic-studio/0.1.12-193-de-documentation.png)

![Englische Dokumentationsansicht desselben Plans auf dem Testsystem PC (64)](/images/logic-studio/0.1.12-193-en-documentation.png)

![Französische Dokumentationsansicht desselben Plans auf dem Testsystem PC (64)](/images/logic-studio/0.1.12-193-fr-documentation.png)

## Zwei Arten von Plänen

| Plan | Zweck und Ausgabe |
| --- | --- |
| Wertplan | Typisierte Ein-/Ausgänge, Logik, Mathematik, Auswahl sowie Speicher, Flanken, Timer und Zähler. 33 implementierte Typen; weitere Referenztypen sind als Vorlagen gekennzeichnet. Ausgabe als HA-Automation, HA-Skript oder JavaScript-Funktion mit Host-Schnittstelle. |
| Nativer HA-Ablauf | Automationen, Skripte und Blueprints importieren und als verschachtelte Bausteine bearbeiten. 53 zusätzliche HA-Typen für Auslöser, Bedingungen, Zweige, Schleifen, Warteaktionen, Variablen und Blueprint-Eingaben. Ausgabe ausschließlich als native HA-YAML. |

Wertpläne können mit Demo-/Momentaufnahmewerten simuliert werden. Persistente Wertbausteine benötigen die dokumentierten HA-Texthelfer bzw. einen JavaScript-Speicher-Host. Native HA-Abläufe werden im Editor weder ausgeführt noch automatisch in JavaScript umgerechnet. Die JavaScript-Ausgabe ist kein ioBroker-Skript.

## Verbindungen ziehen und Miniübersicht

Am farbigen Anschluss die Maustaste gedrückt halten, zum passenden Gegenanschluss ziehen und loslassen. Der Cursor wird zum Kreuz; eine Leitungsvorschau folgt der Maus. Passende Ziele werden grün, unpassende oder belegte Eingänge rot markiert. Auch vom Eingang zurück zum Ausgang ziehen ist möglich. **Esc** oder Loslassen auf freier Fläche bricht ab; **Rückgängig** nimmt eine erstellte Leitung zurück.

**BOOL verbindet nur mit BOOL.** Gleiche Signaltypen passen zueinander; `INT → REAL` ist zusätzlich erlaubt. Explizite `ANY`-Anschlüsse sind universell. Zahlen und Texte werden nicht stillschweigend zu BOOL umgedeutet. Pro Eingang ist genau eine Leitung erlaubt; falsche Typen, gleiche Anschlussseiten, Selbstverbindungen und Rückkopplungen werden abgewiesen. Eine Fehlermeldung erklärt den Grund. Für die Tastatur Ausgang per Tab/Enter auswählen, anschließend Eingang und Enter.

![Auf dem Testsystem PC (64) erfolgreich mit der Maus verbundene BOOL-Anschlüsse](/images/logic-studio/0.1.7-bool-verbunden.png)

![STRING nach BOOL wird mit verständlichem Typfehler abgewiesen](/images/logic-studio/0.1.7-typ-abgewiesen.png)

Rechts unten zeigt die **MiniMap** farbige Bausteinpositionen und den sichtbaren Ausschnitt. In der MiniMap ziehen zum Navigieren und das Mausrad zum Zoomen verwenden. Auf der freien Zeichenfläche ziehen verschiebt den Ausschnitt; **+/−** ändern den Zoom, **Alles anzeigen** passt alle Bausteine ein. Bausteine am Kopf verschieben. Der Herkunftslink **React Flow** bleibt unten rechts sichtbar. Seit 0.1.8 läuft die Bibliothek tatsächlich im Editor; Fachlogik, Typprüfung und Exporte bleiben eigenständige Logic-Studio-Funktionen.

![React-Flow-Zeichenfläche mit erhaltenem Originalplan und MiniMap auf dem Testsystem PC (64)](/images/logic-studio/0.1.8-react-flow-193.jpg)

![Lokaler React-Flow-Test mit typisierten Bausteinen](/images/logic-studio/0.1.8-react-flow-local.jpg)

Die folgenden Bilder dokumentieren zusätzlich die vorherigen Tests mit 0.1.7.

![Miniübersicht mit Bausteinpositionen und sichtbarem Ausschnitt auf dem Testsystem PC (64)](/images/logic-studio/0.1.7-miniuebersicht.png)

## Import und Bearbeitung

**HA importieren** öffnen, Automationen/Skripte/Blueprints auswählen und **Aus HA einlesen**, eine YAML-/JSON-Datei oder eingefügten Text verwenden. Eintrag und Vorschau prüfen, dann **Import übernehmen**. Vorher den eigenen Plan als JSON sichern; zusätzlich entstehen Projekt- und Quelldateisicherungen.

Der HA-Konfigurationsordner ist **schreibgeschützt** eingebunden. Gelesen werden `automations.yaml`, `scripts.yaml` und Blueprint-Dateien. Vor dem Parsen kopiert die App Quellen unter `/data/ha-source-backups/<Zeitstempel>/` mit ursprünglichem Namen. `secrets.yaml` wird nicht geöffnet; `!secret` und `!include` bleiben unaufgelöst. Bei ausgelagerten Include-Dateien die tatsächliche Datei selbst importieren.

Orange **FLOW**-Leitungen bilden Reihenfolge und Zweige ab: Zweigausgang → **DO**, anschließend **NEXT → DO**. Gelbe **VALUE/REF**-Leitungen zeigen Blueprint-Parameter und deren `!input`-Verwendung. Eigenschaften enthalten HA-Konfiguration und Zweigpfade als JSON. Parameter-/Feldschlüssel müssen eindeutig sein. Unbekannte Abschnitte bleiben als **YAML_ORIGINAL** erhalten; fehlende Verbindungen können den Export sperren.

![Importvorschau vorhandener HA-Blueprints](/images/logic-studio/blueprint-import.png)

Das **⋮-Menü** jedes Bausteins bietet **Eigenschaften, Duplizieren und Löschen**. Duplizieren übernimmt Eigenschaften ohne Leitungen. Löschen entfernt zugehörige Leitungen; **Rückgängig** stellt sie wieder her. Suche, Favoriten und zuletzt benutzte Bausteine erleichtern die Auswahl.

![Drei-Punkte-Menü im Funktionsplan](/images/logic-studio/block-menu.png)

## Prüfstand und Grenzen

**0.1.12 auf dem Testsystem PC (64) / HA Core 2026.10.4:** Nach Vollbackup die lokale App von 0.1.8 aktualisiert. DE/EN/FR, Dokumentationsansicht und reale Entitätsauswahl erfolgreich geprüft. Französisch blieb nach Browser-Neuladen, App-Neustart und erneutem Laden des gespeicherten App-Projekts erhalten; abschließend wieder Deutsch eingestellt. Der Vergleich der Projektdateien zeigt **nur die neue Versionsnummer**, alle fünf Bausteine, drei Verbindungen, Namen, Werte und Positionen sind identisch. Der erzeugte YAML-Code ist in EN und FR identisch. Keine Geräte geschaltet. **31 Node- und neun Python-Tests** bestanden. Die folgenden älteren Berichte bleiben als Historie erhalten.

![Deutsch nach erfolgreichem App-Neustart auf dem Testsystem PC (64)](/images/logic-studio/0.1.12-193-neustart-de.png)

**0.1.8 auf dem Testsystem PC (64) / HA Core 2026.10.4:** Bestehende lokale App nach Vollbackup aktualisiert. BOOL-Verbindungen per Maus, STRING→BOOL-Abweisung, belegte Eingänge, Verschieben/Rückgängig, Duplizieren, Zoom und MiniMap bestanden. Die Entitätsauswahl liest HA-Entitäten; ein verschachteltes Skript mit If/Then/Else, Delay und Stop wurde importiert und strukturerhaltend ausgegeben. Danach Originalplan wiederhergestellt und nach Neuladen verglichen: **alle IDs, Positionen, Parameter und drei Leitungen unverändert**, ebenso Favoriten, zuletzt benutzt und eingeklappte Kategorien. Keine Geräte geschaltet. Docker-Build und Container-HTTP-Test erfolgreich; **29 Node- und acht Python-Tests** bestanden. Bilder zeigen die deutsche Oberfläche. Hell-/Dunkel-Wechsel wurde in diesem Schritt nicht erneut manuell geprüft.

Der Funktionsstand **0.1.5** wurde auf **Testsystem PC (64) / HA Core 2026.10.4** geprüft: echter Blueprint-Import, Automation-/Skript-/Blueprint-Beispiele, inhaltlich gleiche YAML-Ausgabe und Menüaktionen. **0.1.6** ist dessen erste öffentliche Paketierung. 22 Node- und acht Python-Tests prüfen unter anderem Export, Persistenz, verschachtelte Abläufe und sicheren Quelldateiimport; die GitHub-Prüfung baut zusätzlich den Container.

**0.1.7 auf dem Testsystem PC (64) / HA Core 2026.10.4:** Echter Maus-Ziehtest für BOOL → BOOL und die Gegenrichtung bestanden. STRING → BOOL und ein bereits belegter Eingang wurden abgewiesen. Miniübersicht, Klicknavigation und Pos1 geprüft. Nach dem Test wurde der Originalplan wiederhergestellt und mit der Sicherung verglichen: **fünf Bausteine, drei Leitungen und alle Paletteinstellungen erhalten**, einschließlich nach dem lokalen Update auf 0.1.7. Vorher vollständiges HA-Backup und separate Plan-/Einstellungssicherung; keine Geräte geschaltet. Aktuell bestehen **26 Node- und acht Python-Tests**. Bilder zeigen die deutsche Oberfläche.

Keine vollständige HA-Semantikprüfung im Editor: Ziele, Templates und Selektoren in HA kontrollieren. Kommentare, YAML-Anker und Formatierung werden nicht originalgetreu rekonstruiert. Importgrenzen: **1 MB, 200 Bausteine, 500 Leitungen**, begrenzte Verschachtelung und bis zu 250 Blueprint-Dateien in üblichen Ordnern. Regler, Kalender und eigene Unterpläne sind teilweise noch Vorlagen.

Für lokale Tests das Release-ZIP vollständig entpacken, Python 3.10+ und die Pakete aus `requirements.txt` installieren; unter Windows danach **Start-Demo.cmd** starten. `http://127.0.0.1:4180/` zeigt Demo-Entitäten ohne HA-Verbindung. Das ZIP enthält außerdem `addon/logic_studio/` für lokale App-Installationen.

Fehler bitte mit Versionen, Architektur und einem kleinen anonymisierten Beispiel [auf GitHub melden](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/issues). Keine Zugangsdaten, persönlichen Automationen oder Vollbackups veröffentlichen. Weitere Anleitungen und Prüfbericht liegen im Paket. Lizenz: MIT; Herkunft der übernommenen Block-Metadaten siehe `THIRD-PARTY.txt`.
