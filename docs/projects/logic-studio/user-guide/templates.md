---
title: HA-Template-Editor
description: Vorlagen grafisch wie im Funktionsplan bearbeiten und sicher in Template- oder Package-Dateien speichern.
---
# HA-Template-Editor

Aktuelle Version: **0.1.159**. Projekte und Optionen bleiben erhalten.

## Zusätzliche Template-Optionen ab 0.1.159

**Template-Optionen** in der Werkzeugleiste öffnet einen Dialog mit einklappbaren
Abschnitten neben dem bestehenden Funktionsplan. Attribute werden als benannte,
typisierte Werte bearbeitet: Text/Jinja, Zahl, Logikwert, Objekt, Liste oder Leerwert.
Verschachtelte Felder hinzufügen, umbenennen oder entfernen; Listen lassen sich
ordnen. Jinja bleibt Text und wird beim Bearbeiten nicht ausgeführt.

Bei Binärsensoren lassen sich **Verzögerung Ein/Aus** (`delay_on`/`delay_off`)
einzeln zuschalten: Sekunden als Zahl, HH:MM:SS/Jinja als Text oder eine Dauer als
Objekt, beispielsweise mit dem Feld `seconds`. Bei Sensoren gibt es **last_reset**
und die Zustandsklasse. `last_reset` benötigt `state_class: total`, einen numerischen
Zustand und passende Einheiten/Klassen. Der Editor setzt keinen aktuellen Zählerstand
zurück und löscht keine vorhandenen Statistiken.

Die rechte Dialoghälfte bearbeitet **gemeinsame Trigger, Bedingungen, Aktionen,
Variablen und Trigger-Variablen**. Sie nennt alle betroffenen Entitäten dieses
Template-Blocks. Eintragstyp wählen, hinzufügen und die Felder bzw. verschachtelten
Listen bearbeiten. Gemeinsame Änderungen gelten auch für nicht geöffnete Entitäten
und benötigen vor der Änderungsvorschau eine ausdrückliche Bestätigung.

Vorhandene Singular-Schlüssel `trigger`/`condition`/`action` bleiben erhalten;
neue Abschnitte verwenden Pluralformen. Andere gemeinsame Felder, Block-Unique-ID-
Präfixe, Entitäts-IDs und andere Template-Definitionen bleiben erhalten. Bereiche
mit `!secret` oder Includes werden nicht umgeschrieben. Ein neues Template erzeugt
einen neuen Block und wird nicht automatisch einem bestehenden gemeinsamen Block zugeordnet.

Trigger-Variablen erlauben nur eingeschränkte Templates ohne etwa `states()` und
werden beim Laden ausgewertet. Gemeinsame Variablen werden bei zustandsbasierten
Templates beim Laden, bei triggerbasierten vor den Aktionen ausgewertet. Aktionen
können Variablen für die anschließende Entitätsberechnung liefern.

**Bearbeiten führt keine Aktionen aus.** Nach geprüftem Speichern und `template.reload`
übernimmt HA die Trigger/Aktionen; diese können dann entsprechend ihrer Auslöser
laufen. Die Live-Vorschau wertet nur die Zustandsvorlage aus und stellt keinen
Trigger-/Aktionskontext nach. **Bausteine → Code** ersetzt weiterhin nur `state`
und gegebenenfalls `availability`; andere Optionen bleiben erhalten.

Entwurf und vollständige YAML-Vorschau bleiben verfügbar. Zum Schreiben gelten
die aktuelle Freigabe, Sicherung, genaue Änderungsvorschau, Dateiversionsprüfung
und HA-Konfigurationsprüfung mit Wiederherstellung bei Fehlern. Andere geöffnete
Projekte desselben Blocks nach gemeinsamen Änderungen neu einlesen.

[ZIP und Prüfbericht 0.1.159](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.159) · [HA-Referenz](https://www.home-assistant.io/integrations/template/).

**Praxistest 0.1.159 auf .193 / HA 2026.12.2 (16.12.2026):** Alle fünf gemeinsamen
Abschnitte grafisch geändert, geprüft gespeichert und neu geladen. Beide Testsensoren
lieferten 6.0; die Bedingung verhinderte eine Aktualisierung bei 0. Attribute und
`last_reset` korrekt, Ein-/Ausschaltverzögerung mit 3/4 Sekunden bestätigt. Kommentare
und benachbarte Berechnung erhalten. 361 lokale Tests und Containerprüfung erfolgreich.
Eigene Testobjekte bereinigt, Schreibfreigabe aus; 86 Projekte, fünf Ordner und fünf
ursprüngliche YAML-Dateien unverändert. Kein Core-Neustart nötig.

## Native Sensorplattformen ab 0.1.158

**Neue Logik → HA-Template** bietet zusätzlich sechs native `sensor:`-Plattformen,
jeweils mit eigenem Symbol im Baum, Tab und Editor:

| Plattform | Bearbeitbare Eigenschaften |
|---|---|
| `integration` | Energie aus Leistung: Quelle, Rundung, Integrationsmethode, maximales Intervall; Einheit bei neuen Sensoren |
| `derivative` | Änderungsrate: Quelle, Rundung, Zeitfenster und Aktualisierungsintervall |
| `statistics` | Quelle, Kennwert, Anzahl/Alter der Messwerte, Genauigkeit und Perzentil |
| `filter` | Quelle und geordnete Filterkette; Parameter bearbeiten, Filter ergänzen, entfernen und verschieben |
| `min_max` | Mehrere Quellen, Minimum/Maximum/letzter Wert/Mittelwert/Median/Spannweite/Summe und Rundung |
| `history_stats` | Quellentität, Zustand als Text oder Liste, Zeit/Anteil/Anzahl und genau zwei von Beginn/Ende/Dauer |

Die HA-Entitätsauswahl ergänzt die manuelle Quell-ID. Zeitangaben sind als Sekunden,
HH:MM:SS oder YAML-Mapping möglich; History-Stats-Zeitvorlagen bleiben Jinja-Text.
Zusätzliche Optionen bleiben im vollständigen YAML zugänglich. Filterreihenfolge
und Parameter bleiben beim Verschieben zusammen.

Bestehende Definitionen werden in Packages, direkt eingebundenen Sensorlisten und
Inline-`sensor:`-Abschnitten der configuration.yaml erkannt. Neue Einträge an diese
Listen anhängen oder ein neues Package mit genau einem `sensor:`-Abschnitt erstellen.
Reine Template-Listen sind keine Sensorplattform-Ziele. Unbekannte Plattformen und
andere Dateiinhalte bleiben erhalten; unsicher bearbeitbare Flow-/Alias-Strukturen
werden abgelehnt.

Bestehende Namen, Plattformen, IDs und statistikprägende Einheiten, Geräte-/Zustandsklassen
und Kennwerte sind gesperrt. Für eine andere Messgröße einen neuen Sensor erstellen.
Quell-/Berechnungsänderungen bewusst prüfen: Sie beeinflussen zukünftige Werte.
Es gibt keine Statistik-Löschung oder Zurücksetzung von Zählerständen.

Speichern benötigt **Templates bearbeiten**, genaue Dateivorschau, Sicherung,
Versionskontrolle und erfolgreiche HA-Konfigurationsprüfung. Fehler stellen die
Originaldatei wieder her. Reload verwendet die tatsächliche Plattform, beispielsweise
`integration.reload`, niemals `sensor.reload`. Fehlt die Aktion, zeigt der Editor
die nötige manuelle Aktion; ein erstmals geladener Bereich kann einen geplanten
Core-Neustart benötigen. Die App startet HA nicht automatisch neu und ändert keine
Runtime-Freigaben. Historienauswertungen sind durch die Recorder-Aufbewahrung begrenzt.

**Auf .193 unter HA 2026.12.2 geprüft (16.12.2026):** Alle sechs Plattformen
geöffnet, geändert und mit erfolgreicher HA-Konfigurationsprüfung gespeichert.
Fünf Plattformen ließen sich neu laden; `integration.reload` ist dort nicht vorhanden,
der Editor verlangt korrekt eine manuelle Aktion. Nach freigegebenem Core-Neustart
blieb der Integral-Zählerstand erhalten. Virtuelle Quellen 100/200 W und 50 W
bestätigten Summe 150/250 W, Mittelwert 150 W, Filter 133.333 W, positive Ableitung
und einen gezählten Zustandszeitraum. Neue Package-Datei und weiterer Sensor im
gleichen `sensor:`-Abschnitt geprüft; HA-Quellenauswahl und DE/EN/FR funktionieren.
Umbenennen bestehender Sensoren wurde abgelehnt. Alle 86 ursprünglichen Projekte,
fünf Ordner und fünf YAML-Dateien unverändert; Schreibfreigabe wieder aus und
Speichern gesperrt. Lokal 288 Node- und 58 Python-Tests sowie Docker-Prüfung in CI erfolgreich.

[ZIP und Prüfbericht 0.1.158](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.158).

## Weitere Helfer und Entwurfs-Papierkorb ab 0.1.157

Zusätzlich zu den bisherigen sieben Bereichen gibt es `input_select`, `input_button`,
`counter`, `schedule` und klassische `group:`-Definitionen mit eigenen Symbolen.
Auswahloptionen/Gruppenmitglieder werden zeilenweise eingegeben; `on`, `off` und `0`
bleiben Zeichenketten. Zähler verwenden Ganzzahlen und erhalten `restore`.
Wochenpläne bieten Zeitfenster je Tag. Bis `24:00` ist erlaubt; überlappende und
rückwärts laufende Fenster werden abgelehnt. Nachtschichten auf zwei Tage verteilen.
Zusatzdaten eines Zeitfensters bleiben im vollständigen YAML erhalten.
Leere vorhandene Tasterdefinitionen (`null` oder `{}`) sind ebenfalls bearbeitbar.
Bearbeiten betätigt keinen Taster und schaltet keine Gruppenmitglieder.

`group:` meint hier klassische YAML-Gruppen. Moderne `light:`-/`sensor:`-Gruppen
mit `platform: group` werden dadurch nicht umgewandelt und bleiben unverändert.

Unter **Entwürfe** entfernt der Papierkorb nach Bestätigung nur das Studio-Projekt.
Bereits gespeicherte HA-YAML bleibt erhalten. Eingelesene Dateieinträge erhalten
keine Datei-Löschfunktion. Lokal sind 285 Node- und 49 Python-Tests erfolgreich.

**Auf .193 mit HA 2026.12.2 geprüft, 16.12.2026:** Alle fünf neuen Helfertypen
geöffnet, bearbeitet und mit erfolgreicher HA-Konfigurationsprüfung gespeichert.
Neue Package-Datei und Anhängen weiterer Helfer ohne doppelte Bereichsschlüssel
bestätigt. HA zeigte Auswahl `off`, unbetätigten Taster `unknown` und Wochenplan
`on` samt Zusatzdaten. Nach zusätzlicher Vollsicherung und freigegebenem Core-Neustart
auch Zähler `7 → 10 → 13 → 10`, Reset auf `7` und die klassische Gruppe geprüft:
Bei nur einem Mitglied an bleibt sie aus; erst beide an ergibt an. `group.reload`
erhält Mitglieder und Zustand. Alle eigenen Testhelfer wurden anschließend entfernt.
Konfliktschutz, abgewiesene Zeitüberschneidung, DE/EN/FR sowie Abbrechen/Löschen
eines eigenen Testentwurfs nach Neuladen bestätigt. Alle 86 ursprünglichen Projekte,
fünf Ordner und fünf YAML-Dateien unverändert. Schreibfreigabe wieder aus;
Speichern ist auch nach erneutem Öffnen gesperrt.

## Templates und Helfer ab 0.1.155

Der Package-Baum zeigt jetzt auch `input_datetime`, `input_number`, `input_boolean`,
`input_text`, `timer`, `utility_meter` und MQTT-Entitäten. Jeder Bereich hat ein
eigenes Symbol im Baum, Tab und Editor. Vorhandene Definitionen anklicken oder
unter **Neue Logik → HA-Template** einen neuen Helfer wählen. Neue Helfer können
in vorhandene Packages oder neue Dateien im eingebundenen Package-Ordner eingefügt
werden. Eine Template-Liste ist kein gültiges Helfer-Ziel.

Helfer verwenden Eigenschaften und vollständiges Entitäts-YAML nebeneinander.
Unbekannte Optionen, MQTT-Verfügbarkeit und Wertvorlagen bleiben erhalten.
`initial` ist ein optionaler Startwert; neue Helfer erhalten ihn nicht automatisch.
Bestehende Entitätsschlüssel, Unique-IDs und MQTT-Typen werden nicht umbenannt.
Echte Template-Sensoren behalten den grafischen Funktionsplan.

**Entwurf speichern** speichert nur das Studio-Projekt. **YAML-Code anzeigen**
zeigt die gesamte geplante Zieldatei schreibgeschützt. **Änderungen prüfen → In HA
speichern** verlangt die bestehende Option **Templates bearbeiten**, Sicherung,
Dateiversionsprüfung und gültige HA-Konfiguration. Andere Abschnitte bleiben
erhalten. Helper laden ihren eigenen Bereich neu. `utility_meter` verlangt einen
geplanten HA-Neustart; die App startet HA niemals automatisch neu. Runtime-Rechte
bleiben unverändert. UI-/Discovery-Entitäten ohne YAML-Definition werden nicht erfasst.

Ist ein Helferbereich in HA noch nie geladen worden, kann dessen Neuladeaktion
fehlen. Dann bestätigt der Editor nur Speichern und Konfigurationsprüfung und
fordert zum gezielten Neuladen oder einem geplanten HA-Neustart auf. Ein App-Neustart
ersetzt diesen ersten HA-Start des Bereichs nicht.

**Zähler unter HA 2026.12.2:** Es gibt grundsätzlich keine `counter.reload`-Aktion,
auch wenn der Bereich bereits geladen ist. Änderungen an YAML-Zählern benötigen
einen geplanten Core-Neustart. Die manuelle Aufforderung des Editors gilt hier
also auch bei späteren Änderungen. Klassische Gruppen unterstützen `group.reload`.

[Laufzeit-Nachtest für Zähler und Gruppen](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/RUNTIME-TESTREPORT-0.1.157.md)

**Prüfstand 16.12.2026:** 283 Node- und 47 Python-Tests sowie lokale Browserprüfung
erfolgreich. .197 wurde ausschließlich lesend geprüft; keine Installation oder
HA-Dateiänderung für diesen Stand. Der unten dokumentierte .193-Test betrifft 0.1.153.

Offen bleiben moderne Plattformgruppen, weitere echte Template-Typen und grafische Felder für Attribute, Trigger/Aktionen und Verzögerungen.
Vorhandene Sensor-/Binärsensor-Optionen bleiben im vollständigen YAML zugänglich.

[Veröffentlichtes Update mit ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.157)

## Grafische Templates seit 0.1.153

Ab **Logic Studio Pro 0.1.153** gibt es unter **Neue Logik erstellen** den Typ
**HA-Template**. Er nutzt dieselbe Zeichenfläche und dieselben Bausteinfarben wie
der Funktionsplan. Sensoren und Binärsensoren werden direkt von HA berechnet;
dafür muss kein Studio-Projekt laufen.

## Dateien und Ordnerbaum

**Templates und Helfer → template.yaml** zeigt die enthaltenen Vorlagen.
**Templates und Helfer → Packages → Dateiname.yaml** zeigt Templates je Package.
Die Einträge verwenden Ordnersymbole, kompakte Projektzeilen und Öffnen-Symbole.

Neue Templates fragen nach dem Ziel. Erlaubt sind eine eingebundene Template-Datei,
eine bestehende Package-Datei oder eine neue YAML-Datei im eingebundenen
Package-Verzeichnis. Ein fehlender `template:`-Abschnitt wird im bestehenden
Package ergänzt; andere Inhalte werden erhalten. Normale Projektordner sind
keine Template-Ziele. **Neu einlesen** aktualisiert den Dateibaum.

Eine übliche Konfiguration ist:

```yaml
template: !include template.yaml
homeassistant:
  packages: !include_dir_named packages
```

Vorhandene Abschnitte ergänzen, nicht doppelt anlegen. Diese Einbindung wird
nicht automatisch geändert. Mit `!include_dir_named` sind neue Package-Dateien
automatisch aktiv. Andere Dateinamen, `!include_dir_merge_list` und Templates
direkt in `configuration.yaml` werden ebenfalls erkannt.

## Bausteine

| Kategorie | Bausteine | Verwendung |
| --- | --- | --- |
| HA | STATE_IN, CONST | Entitätszustand/Attribut und fester Wert |
| Logik | AND, OR, XOR, NOT | Logische Verknüpfungen |
| Vergleich | GT, GE, LT, LE, EQ, NE | Größer, kleiner, gleich und Varianten |
| Auswahl | SEL, LIMIT | Bedingte Auswahl und Begrenzung |
| Arithmetik | ADD, SUB, MUL, DIV, MIN, MAX, ROUND | Rechnen und Runden |
| Umwandlung | TO_BOOL, TO_INT, TO_REAL, TO_STRING, CONCAT | Typen und Text |
| Struktur | COMMENT | Kommentar |
| Template | JINJA, TEMPLATE_OUT | Freier Ausdruck; Zustand und Verfügbarkeit |

27 Wertbausteine werden wiederverwendet; zwei Template-Bausteine kommen hinzu.
Ein Mittelwert besteht beispielsweise aus ADD und DIV. STATE_OUT, HA_READY,
PROJECT_START, Timer, Zähler und Geräte-/MQTT-Aktionen werden nicht angeboten.
Historische Berechnungen benötigen passende HA-Helfer oder Integrationen.

Beispiel einer geschätzten Pumpenleistung: **STATE_IN (BOOL) → SEL.G**,
**SEL.IN0 = 0**, **SEL.IN1 = 150**, **SEL.OUT → TEMPLATE_OUT.IN**.
Als Sensor Einheit **W**, Geräteklasse **power**, Zustandsklasse **measurement**
angeben. Für eine UV-Lampe entsprechend **16** verwenden.

## Bestehende Vorlagen bearbeiten

Beim Öffnen bleibt das bestehende YAML/Jinja unverändert. Unterstützte einfache
Ausdrücke werden zusätzlich als Rechenplan dargestellt. Komplexe Vorlagen mit
Variablen, Schleifen oder eigenen Funktionen bleiben im Code-Editor erhalten.
**Bausteine → Code** ersetzt `state` ausdrücklich. Vorhandene
Verfügbarkeitsprüfungen bleiben standardmäßig erhalten; die automatische
Ableitung ist wählbar. Attribute und weitere Optionen sind im YAML-Feld editierbar.
Gemeinsame Auslöser/Aktionen eines Template-Blocks bleiben erhalten.

## Sicher speichern

1. **Entwurf speichern** sichert nur den Studio-Entwurf.
2. **Änderungen prüfen** zeigt die ganze betroffene Datei vorher und nachher.
3. **In HA speichern und neu laden** benötigt **Templates bearbeiten** in den
   App-Einstellungen. Standardmäßig aus; getrennt von Runtime-Freigaben.
4. Die App prüft die Dateiversion, speichert atomar, prüft die HA-Konfiguration
   und lädt Templates neu. Bei ungültiger Konfiguration wird die Originaldatei
   wiederhergestellt. Ein reiner Neuladefehler lässt die geprüfte Datei bestehen
   und zeigt eine Warnung.

Vor dem Lesen werden Dateien unter `/data/ha-template-backups` mit erhaltenem
relativen Namen gesichert. Änderungen anderer Editoren werden nicht überschrieben.
Vorhandene Unique-IDs bleiben bestehen. Ohne Unique-ID wird auch der Name
geschützt. Unbekannte Optionen, andere Package-Abschnitte und Projekte bleiben
erhalten. Nicht sicher bearbeitbare YAML-Strukturen werden abgewiesen.

## Bildschirmgröße

Die Zeichenfläche füllt die verfügbare Fensterhöhe nach Kopfzeile, Tabs und
Protokoll. Palette und Eigenschaften lassen sich einklappen und werden bei
schmalen Ansichten automatisch ausgeblendet. Zoom, Anordnen und Alles anzeigen
bleiben verfügbar.

<!-- template-live-result -->
**Auf .193 unter HA 2026.12.2 erfolgreich geprüft (16.12.2026):** Include-Liste ohne `template:`-Wrapper; bestehendes Package ohne Abschnitt ergänzt; vorhandenen Abschnitt ohne Duplikat erweitert; neue Package-Datei mit genau einem Abschnitt. HA bestätigte 33.25, 41.25, 51.5 und 63.75 sowie automatische Aktualisierung von 6.25 auf 8.5. Konfliktschutz, erneutes Einlesen und DE/EN/FR geprüft. Alle 82 bisherigen Projekte, fünf Ordner und Optionen erhalten; vier eigene Beispiele ergänzt. Schreibfreigabe nach dem Test wieder aus.


**YAML-Code anzeigen** öffnet den geplanten vollständigen Inhalt der Zieldatei in einem schreibgeschützten Popup, einschließlich vorhandener Einträge. Dabei wird nichts in HA gespeichert. Eine Include-Liste erhält keinen `template:`-Wrapper; bestehende und neue Packages enthalten den Abschnitt genau einmal. **Code → Bausteine** liest die Zustandsvorlage des Editors als Bausteine ein; **Bausteine → Code** übernimmt den Rechenplan in den Editor. Beide Aktionen ändern die HA-Datei erst nach gesondertem Prüfen und Speichern.
