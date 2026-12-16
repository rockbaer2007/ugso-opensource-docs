---
title: HA-Template-Editor
description: Vorlagen grafisch wie im Funktionsplan bearbeiten und sicher in Template- oder Package-Dateien speichern.
---
# HA-Template-Editor

Ab **Logic Studio Pro 0.1.153** gibt es unter **Neue Logik erstellen** den Typ
**HA-Template**. Er nutzt dieselbe Zeichenfläche und dieselben Bausteinfarben wie
der Funktionsplan. Sensoren und Binärsensoren werden direkt von HA berechnet;
dafür muss kein Studio-Projekt laufen.

## Dateien und Ordnerbaum

**HA-Templates → template.yaml** zeigt die enthaltenen Vorlagen.
**HA-Templates → Packages → Dateiname.yaml** zeigt Templates je Package.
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
