# Funktionsplan

## Entitätsverwendung, AVG und PLAUS · 0.1.160 {#usage-math}

**Entitätsverwendung** neben der Projektsuche sucht vollständige HA-IDs in Studio-Projekten,
einschließlich ungespeicherter Änderungen. Treffer zeigen Projekt, Codezeile oder Feldpfad
und Textauszug. Anklicken öffnet die JS/TS-Zeile oder markiert den Blockly-/Funktionsplan-
Baustein. Für andere strukturierte Felder erscheint der Pfad. Keine Speicherung oder
Geräteaktion durch die Suche. Kommentare können Treffer sein; externe HA-Automationen,
Dashboards, noch nicht als Projekt geöffnete Template-Dateien und dynamisch gebildete IDs
sind nicht vollständig erfasst. Maximal 500 Treffer.

Unter **Arithmetik** stehen **AVG** und **PLAUS**, jeweils mit 2–16 Messeingängen.
Die Anzahl wird in Eigenschaften eingestellt; DELTA zählt nicht als Messeingang.

| Baustein / Ausgang | Bedeutung |
|---|---|
| AVG.OUT | Arithmetischer Mittelwert aller Eingänge, kein zeitlicher Mittelwert |
| PLAUS.MIN / MAX / AVG | Ergebnisse der Werte, die zu mindestens einem anderen Eingang einen Abstand strikt kleiner als DELTA haben |
| PLAUS.ERR | TRUE, wenn kein passendes Paar existiert; dann werden alle Eingänge verwendet |
| PLAUS.DELTA = 0 | Alle Eingänge verwenden, ERR = FALSE |

Beispiel: -1.4, 2.8, 2.2 bei DELTA 3 → MIN 2.2, MAX 2.8, AVG 2.5, ERR FALSE.
1 und 4 bei DELTA 3 → AVG 2.5, ERR TRUE. ERR blockiert Ausgänge nicht automatisch;
bei Bedarf über NOT mit STATE_OUT.EN verbinden. Nur endliche Zahlen und DELTA ≥ 0.
Simulation, Live-Runtime und JavaScript-/HA-YAML-Export sind unterstützt. Simulation
schaltet keine Geräte. Vor Live-Start Ziele und WRITE-Freigaben prüfen.

Auf .193 unter HA 2026.12.2 erfolgreich geprüft: AVG 1.2; PLAUS bei DELTA 3: 2.5 / ERR FALSE, bei 0.1: 1.2 / ERR TRUE, bei 0: 1.2 / ERR FALSE. Native HA-YAML-Ausgabe ebenfalls ausgeführt. Suche und Navigation für Funktionsplan, Blockly und ungespeicherten JavaScript-Code geprüft. Eigene Tests bereinigt; alle 86 Projekte, fünf Ordner, ursprünglichen YAML-Dateien und Freigaben unverändert. Template-Schreibfreigabe bleibt aus.

[ZIP / Prüfbericht 0.1.160](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.160) · [Ausführliche Anleitung DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/usage-math.md).

## Gemeinsame HA-Verbindung und Bereitschaft · 0.1.152 {#shared-ha}

Die App hält auch ohne laufende Projekte eine gemeinsame HA-WebSocket-Verbindung. JavaScript, TypeScript, Blocks JS, Funktionsplan und Sensorzustand-Brücke teilen Zustände und Bereitschaftsprüfung. Projekte verbinden sich erst nach HA `RUNNING` und dem vollständigen ersten Zustandsabbild. **Beim Projektstart** prüft benötigte Entitäten weiterhin zusätzlich; `unknown`, `unavailable` und fehlende Werte warten, `off` und `0` sind gültig.

Jedes Projekt bleibt getrennt. Projektstopp beendet die gemeinsame Verbindung nicht. Nach Trennung werden Zustände und Abonnements erneuert; unbestätigte Schaltbefehle werden nicht automatisch wiederholt. Ein erfolgreicher Projektstart wird nicht nochmals ausgeführt.

Projekte, IDs, Ordner, Optionen, Freigaben und Autostart-Auswahl bleiben erhalten. Die linke Statusanzeige ist DE/EN/FR. Einzelne REST-Anfragen bleiben unverändert; native Blocks-A-Automationen laufen weiter in HA.

<!-- shared-ha-live-result -->
Im finalen Stand 0.1.153 auf .193 unter HA 2026.12.2 geprüft: zentrale HA-Bereitschaft ohne laufende Projekte und nach App-Neuaufbau. Lokale Mehrprozess-, Start-, Rechte- und Wiederverbindungstests erfolgreich; bisherige Projekte, Optionen und Autostart-Auswahl erhalten.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

## Sensorzustand und sicherer Projektstart · 0.1.151 {#sensorzustand-start}

**Zusätzlich unter HA Core 2026.12.0 auf .193 geprüft:** nach neuer Vollsicherung aktualisiert; Core meldet RUNNING. STATE_OUT schreibt 33.25 W mit erhaltenen Attributen, HA_READY ist wahr, PROJECT_START initialisiert auch nach App-Neustart von -1 auf 33.25. Alle 81 bisherigen Projekte, Ordner und Optionen unverändert; Beispiel anschließend gestoppt, Autostart aus.

**Auf .193 erfolgreich geprüft (04.12.2026):** echte Sensorwerte `0.5` und `33.25 W`, erhaltene Attribute, `HA_READY = true` und einmaliger Startimpuls. Nach App-Neustart automatisch von `-1` auf `33.25` initialisiert. Alle 81 bisherigen Projekte, Ordner und Optionen unverändert. DE/EN/FR geprüft; eigenes Beispiel gestoppt, Autostart aus. 262 Node- und 18 Server-Tests erfolgreich.

Ab **0.1.151** bietet `STATE_OUT` den Ausgangsmodus **Sensorzustand** (`SENSOR_STATE`). Einen vorhandenen `sensor.*` über die HA-Auswahl wählen und einen Zahlenausgang an `IN` verbinden. `0.5`, `33.25`, negative Zahlen und der Zahlenwert `0` bleiben unverändert; ungültige Zahlen wie NaN/Infinity werden abgelehnt. Der Eingang ist `REAL`; `INT` lässt sich ebenfalls verbinden. Attribute wie Name, Einheit und Geräteklasse bleiben erhalten.

Voraussetzungen in den App-Einstellungen: `homeassistant_api: true` ist bereits im Paket gesetzt. Unter **WRITE – einzelne Ziele** die Sensor-ID freigeben, oder die vorhandene Freigabe **WRITE – alle Ziele** verwenden. READ allein reicht nicht. Für Eingänge zusätzlich READ freigeben; WRITE schließt das Lesen dieses Ziels bereits ein. Kein zusätzlicher EVENT-/MQTT-Schalter und keine Löschintegration nötig. Entitätsauswahl erteilt keine Freigabe. Die App muss laufen, der Zielsensor bereits vorhanden sein. Die Zustandsänderung ist kein Gerätebefehl; Integrationen oder ein HA-Neustart können sie ersetzen.

`STATE_OUT` besitzt zusätzlich `EN` (BOOL). Ohne Verbindung gilt weiterhin `TRUE`; alte Pläne arbeiten unverändert. Mit `FALSE` wird nicht geschrieben.

- **HA_READY / HA bereit:** `Q` zeigt den abgefragten HA-Core-Status `RUNNING`. Dies garantiert nicht die Erreichbarkeit jedes einzelnen Geräts. In der Simulation gilt der Demowert. Native YAML-Ausgabe dieses Bausteins wird ausdrücklich abgelehnt; im JavaScript-Export muss der Host `isHAReady()` bereitstellen.
- **PROJECT_START / Beim Projektstart:** ein `Q`-Impuls beim Start der Plan-Runtime, erst nach `RUNNING` und verfügbaren `STATE_IN`-Entitäten. `Q` an `STATE_OUT.EN`, Zahl oder Rechnung an `IN` anschließen. Der Impuls bleibt bis zum bestätigten Schreiben erhalten. Nach Erfolg kein weiterer Impuls bei Zustandsänderungen oder Wiederverbindung. Ein expliziter Projektneustart initialisiert neu.

Für eine Initialisierung beispielsweise `CONST REAL 33.25 → STATE_OUT.IN` und `PROJECT_START.Q → STATE_OUT.EN`. Der Ausgang verwendet **Sensorzustand** und eine eigene Test-Sensor-ID. Für dauernde Berechnung `EN` frei lassen. Die Live-Runtime wartet auf die Schreibbestätigung, verarbeitet überlappende Auswertungen nacheinander und schreibt unveränderte Ausgaben nicht erneut. Fehler erscheinen in der Diagnose.

Blocks JS **Beim Projektstart** wartet jetzt ebenfalls vor seiner ersten Bedingung auf `RUNNING` und die verwendeten Zustände (maximal 60 Sekunden, danach sichtbarer Fehler). Sensoren, die der Startblock selbst initialisiert, werden nicht als bereits gültige Eingangswerte vorausgesetzt. Ein teilweise ausgeführter Blockly-Start wird nicht blind wiederholt. Native Blocks A behalten ihren HA-Startauslöser.

YAML-Export für Sensorzustände verwendet die bestehende Studio-Ereignisbrücke: Die App muss laufen und WRITE erlauben; ein abgesendetes Ereignis ist keine synchrone Schreibbestätigung. JavaScript-Export benötigt einen `setSensorState(entity, value)`-Host, der sein Promise erst nach HA-Bestätigung erfüllt. PROJECT_START erfordert beim nativen Export eine Automation; im JavaScript-Host wird das boot-Flag bereitgestellt. Keine Zugangsdaten im Export. Die Simulation schreibt nicht nach HA.


## Neue Funktionspläne mit Name und Ordner {#neue-funktionsplaene}

Ab **0.1.133** öffnet **Neues Projekt → Funktionsplan** bei jeder Neuanlage die Auswahl **Name**, **Ordner** und eine automatisch daraus abgeleitete **ID**. Wähle einen eigenen Namen und einen vorhandenen Ordner und klicke **Erstellen**.

Jeder neue Plan startet leer. Du kannst mehrere Pläne getrennt bearbeiten, speichern und wieder öffnen. Die Neuanlage springt nicht mehr zum ersten vorhandenen Funktionsplan. Namensgleiche IDs erhalten einen eindeutigen Zusatz. **Abbrechen** legt keinen Plan an.

Vorhandene Pläne, Ordnerzuordnungen und Einstellungen bleiben erhalten. Angehaltene Pläne lassen sich wie andere Projekte löschen. Beim HA-Test wurden zwei neue Pläne in unterschiedlichen Ordnern gespeichert und nach Neuladen wiedergefunden; der bisherige Plan behielt seine vier Bausteine und zwei Verbindungen.

## Ein Signal im Funktionsplan umkehren

### 1. Plan öffnen und Bausteine hinzufügen

Öffne **Funktionsplan** im Projektbaum. Suche links nacheinander `STATE_IN`, `NOT` und `STATE_OUT`. Klicke jeweils auf den Baustein, um ihn einzufügen. Ziehe die Bausteine an ihrer Kopfzeile in dieser Reihenfolge von links nach rechts.

### 2. Eingang konfigurieren

Öffne über das Zahnrad die Eigenschaften von `STATE_IN`. Trage die Entitäts-ID deines Sensors oder Testhelfers ein. Im Bild ist das `binary_sensor.bewegung`. Stelle **Signaltyp** auf `BOOL` und **Demo-Eingang (nur Simulation)** auf `TRUE`.

### 3. Ausgang konfigurieren

Öffne die Eigenschaften von `STATE_OUT`. Trage eine passende Ziel-ID ein. Im Bild ist es `light.flur`. Lass den **Ausgangsmodus** auf `BOOL`. Ein BOOL-Signal hat genau zwei Werte, `TRUE` und `FALSE`.

### 4. Anschlüsse verbinden

Ziehe vom runden Ausgangspunkt **Q** von `STATE_IN` zum Eingangspunkt **IN** von `NOT`. Ziehe dann von **OUT** an `NOT` zu **IN** an `STATE_OUT`. Oberhalb der Zeichenfläche sollten drei Bausteine und zwei Verbindungen stehen.

### 5. Simulation ausführen

Klicke oben auf **Simulation** (Kolbensymbol). Am Eingang siehst du `Demo: true`. `NOT` kehrt den Wert um. Bei `STATE_OUT` steht deshalb `Demo: false`. Die Simulation verwendet Demowerte und schaltet die Leuchte nicht.

### 6. Gegenprobe machen

Setze den Demo-Eingang auf `FALSE` und klicke erneut auf **Simulation**. Jetzt ist der Ausgang `true`. Mit **Simulation zurücksetzen** startest du den Simulationszustand neu. Wenn du den Plan behalten möchtest, speichere das Projekt.

[![Funktionsplan mit STATE_IN, NOT und STATE_OUT. Die Simulation zeigt true am Eingang und false am Ausgang.](/images/logic-studio/user-guide/function-plan-walkthrough-de.jpg)](/images/logic-studio/user-guide/function-plan-walkthrough-de.jpg)

Wenn eine Verbindung abgelehnt wird, prüfe die Signaltypen. Falls die Simulation eine fehlende Entitäts-ID meldet, überprüfe die Eigenschaften von Eingang und Ausgang. Nutze für dieses Beispiel das Simulationssymbol. **Play** in der Projektleiste startet die Runtime.

## Funktionen

### Zeichenfläche

Bausteine ziehen, verschieben und verbinden. Mit Zoom und Einpassen behältst du den Überblick.

### Parameter

Wähle den Baustein und stelle etwa die Zeit eines Timers oder den Sollwert eines Zählers ein.

### HA-Ein- und Ausgänge

Ordne eine Entität für das Eingangssignal und bei Bedarf eine freigegebene HA-Aktion für den Ausgang zu.

### Simulation

Schalte Eingangswerte um und verfolge die Signale an den Anschlüssen.

### Haltepunkt und Einzelschritt

Halte die Simulation an und gehe einen Zyklus weiter, um die Werte zu prüfen.

### Anordnen und Anheften

Ordne den Plan automatisch an. Angeheftete Bausteine behalten dabei ihre Position.

### Play und Live-Diagnose

Starte den gespeicherten Plan. Die Diagnose zeigt Werte und Fehler des laufenden Plans.

### Zähler und Merker speichern

Aktiviere die Option, wenn diese Werte einen App-Neustart überstehen sollen. Eine Änderung am Plan kann den Speicher zurücksetzen.

## Wenn etwas nicht klappt

Wenn die Verbindung nicht angenommen wird, vergleiche die Typen beider Anschlüsse. Ein Zahlenausgang passt nicht an jeden Eingang.
