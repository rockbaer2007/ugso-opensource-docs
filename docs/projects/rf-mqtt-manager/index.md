---
title: RF MQTT Manager
description: Sonoff RF Bridge 433 / Tasmota · MQTT · Home Assistant · 0.1.3
---

# UGSo RF MQTT Manager

[DE](/projects/rf-mqtt-manager/) · [EN](/en/projects/rf-mqtt-manager/) · [FR](/fr/projects/rf-mqtt-manager/)

Lokale Home-Assistant-Integration zum Anlernen von Funkcodes aus mehreren MQTT-Quellen.
Stand 0.1.3, für HA 2026.12 oder neuer; keine Sendefunktion.

**Getestet mit Sonoff RF Bridge 433 mit Tasmota-Firmware.**

[Release und ZIP](https://github.com/rockbaer2007/ha-rf-mqtt-manager/releases/latest) ·
[Dokumentation](https://opensource.ugso-software.de/projects/rf-mqtt-manager/) ·
[Zweite Domain](https://ugso-opensource.net/projects/rf-mqtt-manager/) ·
[Prüfbericht](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md)

- Je Quelle frei einstellbares MQTT-Topic, Code-Datenpfad und optionaler Zeitpfad.
- Beispiel: `tele/TasmotaBridge_433_2/RESULT`, `RfReceived.Data`, `Time`.
- Weitere Quellen über **Quelle hinzufügen**, nicht durch Kopieren einer Integration.
  Technisch erhält jede Quelle einen eigenen nativen HA-Konfigurationseintrag.
- Eigenes Administrator-Panel **RF MQTT Manager** in der Seitenleiste.
- Anlernen für 60 Sekunden; höchstens 100 temporäre Empfangseinträge im Speicher.
- Gerätezuteilung nach Quelle, konkretem Topic und Code. Mehrere Codes können
  denselben Taster auslösen. Keine automatische Übernahme unbekannter Codes.
- Pro Gerät drei native Entitäten: Impuls-Binärsensor, Tastendruck-Ereignis und Bild.
- Standardimpuls 0,5 Sekunden, nach jedem passenden Paket neu gestartet.
- Optionale Bewegungserkennung pro Gerät: eigener Binärsensor mit Geräteklasse
  `motion`. Standardmäßig 10 Sekunden bis frei nach der letzten Funkmeldung,
  einstellbar von 0,5 bis 3600 Sekunden. Jede passende Meldung verlängert die Zeit,
  auch wenn die Ereignis-Entprellung sie zusammenfasst. Der kurze Impuls und das
  Tastendruck-Ereignis bleiben unabhängig. Unter **Gerät → Bearbeiten** aktivieren.
- Standardentprellung 0,15 Sekunden Funkruhe für separate Ereignisse; 0 für jedes Paket.
- Gleicher Code mit gleichem Sekunden-Zeitstempel bleibt ein gültiger Empfang.
  Die Empfangszeit und Entprellung entscheiden, nicht ein Vergleich des Senderdatums.
- Retained-Meldungen lösen keine Entitäten aus. Startzustand des Impulses ist aus.
- Zentrale Vorschaugalerie: PNG/JPEG/WebP bis 2 MB, Inhalts-Hash gegen Dubletten,
  wiederverwendbare Zuordnung und Löschsperre für verwendete Bilder.
- Bilder sind über native HA-Bildentitäten verfügbar; kein öffentliches Upload-Verzeichnis.
- UUID-basierte IDs bleiben bei Bearbeitung erhalten. Keine Änderung vorhandener
  MQTT-Entitäten oder Automationen. Bestehende Automationen separat umstellen,
  falls später ausdrücklich gewünscht.

## Installation

Vorher HA sichern. `custom_components/ugso_rf_manager` nach
`/config/custom_components/ugso_rf_manager` kopieren. Core einmal neu starten.
Das Release-ZIP enthält diesen Ordnerpfad; in `/config` entpacken, nicht einen
zweiten Ordner `custom_components` innerhalb des vorhandenen anlegen.
Unter **Einstellungen → Geräte & Dienste → Integration hinzufügen** nach
**UGSo RF MQTT Manager** suchen und erste MQTT-Quelle anlegen. Die bestehende
MQTT-Integration und ihre Anmeldung werden genutzt; kein weiterer Broker nötig.
Weitere Quellen und Geräte im Seitenleisten-Panel anlegen.

Alternativ das Repository als benutzerdefiniertes Repository der Kategorie
**Integration** in HACS hinzufügen und darüber herunterladen. Die Veröffentlichung
als eigenes Repository bedeutet keine Aufnahme in den HACS-Standardkatalog.

Bei Updates nur den Programmordner ersetzen. Integration, Geräte und HA-Registry
nicht löschen oder neu anlegen. Einstellungen, UUIDs und Entitäts-IDs bleiben so
erhalten. Sicherungen außerhalb von `custom_components` ablegen.

Zur gemeinsamen Prüfung zunächst einen neuen, isolierten Test-Topic verwenden.
Danach Anlernen auf einer vorhandenen Bridge starten und einen Sender betätigen.
Es wird nichts an die Bridge oder angeschlossene Geräte gesendet.

## Anlernen und Automationen

Quelle auswählen, Anlernen starten und den Funksender betätigen. Aus dem Empfang
ein Gerät erstellen; mehrere Codes können demselben Gerät zugeordnet werden.
Ein vorhandenes Galeriebild auswählen oder ein neues Bild hochladen. Für Melder
unter Gerät → Bearbeiten die Bewegungserkennung aktivieren und Rücksetzzeit wählen.

In Automationen den Impuls für kurze Ein/Aus-Signale, das Tastendruck-Ereignis für
Tastenaktionen oder die Bewegungsentität für Bewegung verwenden. Dafür die von HA
tatsächlich vergebene Entitäts-ID auswählen. Vorhandene Automationen werden nicht
automatisch auf neue Entitäten umgestellt.

Bei fehlendem Empfang das genaue Topic und den JSON-Datenpfad mit dem MQTT-Listener
in HA prüfen. Retained-Nachrichten werden absichtlich ignoriert. Für das Panel ist
ein Administratorkonto erforderlich. Fehler stehen im HA-Systemprotokoll.

## Grenzen

Diese Version behandelt Codes als Taster und optional als Bewegung. Zustandsbehaftete Fensterkontakte,
Sabotagezustände, RF-Protokolldekodierung und RF-Senden sind nicht enthalten.
Bei Paketverlust kann kein Tastendruck erfunden werden. Identische Bilder werden
bytegenau erkannt; anders komprimierte oder zugeschnittene Bilder können verschieden sein.
Maximal 20 Quellen, 256 Geräte, 30 Bilder / ca. 12 MB Bilddaten.
Galerie und Geräte werden über HA Store gesichert und sind Teil einer Konfigurationssicherung.
Keine eigenen Anmeldedaten, externen Bildabrufe oder Drittanbieter-Skripte.

## Entwicklung

`python -m unittest discover -s tests -v`

Deterministische Tests für Parser, Quellentrennung, Entprellung, Timer und Bilder.
HA-Schnittstellen sind in Unit-Tests ersetzt; echte API-/Frontend-Prüfung erfolgt
zusätzlich auf dem ausdrücklich freigegebenen HA-Testziel.

35 lokale Tests erfolgreich. Der Nutzer hat den Praxistest mit Sonoff RF Bridge
433 und Tasmota bestätigt. Native Tests auf HA Core 2026.12.3 prüften außerdem
Quellentrennung, Retained-Nachrichten, Bilder und beständige IDs. Synthetische
MQTT-Tests ergaben etwa 0,501 Sekunden je Impuls; zwei Meldungen im Abstand von
2,361 Sekunden hielten Bewegung 12,362 Sekunden aktiv, bis 10,001 Sekunden nach
der letzten Meldung. Temporäre Testobjekte wurden bereinigt, keine Geräte geschaltet.
Private Codes, Topics, Fotos und Konfigurationssicherungen werden nicht veröffentlicht.

```sh
python -m pip install Pillow voluptuous
python -m unittest discover -s tests -v
node --check custom_components/ugso_rf_manager/panel.js
python scripts/package.py
```

