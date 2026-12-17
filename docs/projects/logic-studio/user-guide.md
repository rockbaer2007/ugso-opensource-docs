# Bedienungsanleitung

Diese Anleitung richtet sich an Einsteiger. Öffne HA Logic Studio Pro in Home Assistant, wähle **Neues Projekt**, dann einen Editor und einen Namen. Für die Beispiele kannst du unter **Einstellungen → Geräte & Dienste → Helfer** einen eigenen Umschalter anlegen. Im Beispiel heißt er `input_boolean.studio_test`. Verwende die tatsächliche Entitäts-ID deines Helfers.

## Rezeptbibliothek und Projektversionen {#recipes-versions}

Ab **0.1.162** stehen beide Einträge neben dem Projektbaum. In der **Rezeptbibliothek** ein Rezept wählen, Projektname und passende Entitäten zuordnen. Optional zuerst das Gerät wählen; gespeichert werden Entitäts-IDs. Code-Vorschau prüfen, **Als neues Projekt öffnen** und im Editor speichern. Es erfolgt weder eine automatische Ausführung noch eine Übertragung nach HA oder Erweiterung von Freigaben.

| Rezept | Verhalten |
| --- | --- |
| Bewegungslicht | HA-Automation: Licht bei Bewegung an; zehn Sekunden nach Bewegungsende aus, Modus restart. |
| Leistung überwachen | HA-Automation: über 100 W einen Umschalter einschalten; numerischen Leistungssensor zuordnen. |
| Zwei Zustände schalten | HA-Automation: Schalter bei HA-Start und on/off-Änderung spiegeln; kein Selbstbezug. |
| Startwerte protokollieren | Studio-JavaScript: HA-Bereitschaft abwarten, Sensorwert einmal lesen und protokollieren. |

Für Updates dasselbe Rezept und ein **Vorhandenes Rezeptprojekt** wählen. Alte Rezeptvorlage, lokaler Stand und neue Vorlage werden nebeneinander angezeigt. Eigenen Code nur nach Vergleich ausdrücklich ersetzen; alternativ ein neues Projekt öffnen. Aktualisierung ersetzt den gesamten Quelltext, führt keine automatische Zusammenführung durch und deaktiviert den Projekt-Autostart. YAML nach Prüfung über den vorhandenen Export-/Verknüpfungsweg selbst übernehmen. Es werden nur mitgelieferte Rezepte verwendet.

In **Projektversionen** Projekt und gespeicherten Stand auswählen, vergleichen und **Diesen Stand wiederherstellen** bestätigen. Das gewählte Projekt zuvor speichern und stoppen. Ein anderer Browserstand blockiert die Übernahme. Nur dieses Studio-Projekt wird wiederhergestellt, sein bisheriger gespeicherter Stand bleibt im Verlauf; andere Projekte und Ordner bleiben unverändert. Gelöschte Projekte bleiben auswählbar. Falls der frühere Ordner fehlt, landet das Projekt im Hauptordner. Es startet nicht automatisch; Entitätszuordnung, globale Skripte und Freigaben vor einem neuen Start prüfen.

Maximal **30 Stände je Benutzer und Projekt** im App-Datenspeicher; ältere Stände verfallen automatisch. Der Verlauf beginnt mit 0.1.162 und sichert bei der ersten Änderung zusätzlich den Ausgangsstand bestehender Projekte. Unveränderte Projekte oder reine Ordneränderungen erzeugen keine neue Version. Der Verlauf gehört zu den App-Daten im HA-Backup und ersetzt keine Vollsicherung. Er stellt keine HA-Dateien, Geräte, Helfer, Statistiken, Runtime-Daten oder ungespeicherten Änderungen wieder her. [Details DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/recipes-versions.md).

**Praxistest 0.1.162:** Auf .193 unter HA 2026.12.2 wurden Gerätezuordnung, lesendes Startrezept, Vorlagenvergleich, Überschreibschutz und Einzelprojekt-Wiederherstellung einschließlich gelöschter Projekte bestätigt. Laufende oder ungespeicherte Projekte werden nicht ersetzt. Neue Projekt-IDs bleiben nach Löschen/Neuladen getrennt. YAML nur geprüft, nicht aktiviert. Alle 86 vorhandenen Projekte, fünf Ordner, Originaldateien und Freigaben unverändert; eigene Testprojekte entfernt, wiederherstellbare Historie erhalten. 316 Node- und 78 Python-Tests sowie Containerprüfung erfolgreich.

## Welchen Editor brauche ich?

**Bausteinübersicht ab 0.1.142:** Der eigene Eintrag neben den Projekten zeigt alle 215 Blocks-JS- und 179 Blocks-A-Bausteine nach Kategorie, mit vergrößerbarem Bild, Funktionsbeschreibung und Suche. Der offene Editor und ungespeicherte Entwürfe bleiben erhalten. [Bedienung DE/EN/FR](./user-guide/blocks-js#bausteinuebersicht).

- **Funktionsplan** für Signale, Timer und Zähler auf einer Zeichenfläche.
- **Rules** für Regeln nach dem Muster FALLS → DANN oder SONST.
- **Blocks A** für Home-Assistant-Automationen, die du aus Blöcken zusammensetzt.
- **Blocks JS** für Skripte aus Blöcken und den ioBroker-Import.
- **JavaScript** oder **TypeScript** zum Schreiben eigener Skripte.
- **HA-YAML** zum Bearbeiten, Prüfen und Visualisieren von Automationen und Skripten.

## Bedienung in den Editoren

- **Speichern** übernimmt deine Änderungen. Orange zeigt an, dass etwas geändert wurde. Grau bedeutet, dass nichts zu speichern ist.
- **Abbrechen** verwirft seit dem letzten Speichern vorgenommene Änderungen und lädt den gespeicherten Stand.
- **Testlauf** nutzt bei den Skripteditoren eine Simulation. Im Funktionsplan kannst du Eingänge in der Simulation umschalten.
- **Play** startet in Funktionsplan, Blocks JS, JavaScript und TypeScript den gespeicherten Stand in der Runtime. Dort können freigegebene HA-Aktionen echte Entitäten verändern. **Stopp** beendet den Lauf.
- **Prüfen** zeigt Fehler vor dem Export oder Ausführen. **Exportieren** erzeugt eine Datei, die du bei Bedarf in Home Assistant übernimmst.
- **Expertenmodus** im Projektmenü zeigt zusätzliche Werkzeuge des jeweiligen Editors. **Protokoll** zeigt Ausgaben und Fehler des geöffneten Projekts.

## Editoren

- [Funktionsplan](./user-guide/function-plan)
- [Rules](./user-guide/rules)
- [Blocks A](./user-guide/blocks-a)
- [Blocks JS](./user-guide/blocks-js)
- [JavaScript](./user-guide/javascript)
- [TypeScript](./user-guide/typescript)
- [HA-YAML](./user-guide/ha-yaml)
- [Fehler melden und mitarbeiten](./user-guide/feedback)
