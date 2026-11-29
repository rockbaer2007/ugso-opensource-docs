---
title: ATLAS Icon Bibliothek
description: Home-Assistant-Iconsets suchen, durchsuchen und Icon-Namen kopieren.
---
# ATLAS Icon Bibliothek

Die ATLAS Icon Bibliothek ist ein eigenständiges Plugin zum Suchen und Durchsuchen von Iconsets. Die Icons erscheinen in einem Raster mit bis zu 20 Spalten; bei großen Sets lädt die Oberfläche nur den sichtbaren Ausschnitt. Ein Klick kopiert den vollständigen Namen wie `mdi:home` oder `atlas:home`.

Der MDI-Katalog ist im Plugin enthalten und wird in der Quellenanzeige als integrierte Quelle ausgewiesen. Er erscheint nicht als Home-Assistant-Dateipfad. SVG-Icons verwenden standardmäßig die Akzentfarbe; das Erscheinungsbild folgt dem Hell-/Dunkel-Farbschema des Browsers.

## Iconsets laden

Seit 0.1.9 werden Größenänderungen des Rasters zusammengefasst, um eine beobachtete ResizeObserver-Rückkopplung in WebKit zu vermeiden. Die teilweise fehlende Darstellung in einer Safari-16.6-Ventura-VM ist noch nicht als behoben bestätigt. Gespeicherte Iconsets bleiben erhalten.

Das Plugin-Paket enthält den MDI-Katalog. Icon-Studio-Sammlungen und unterstützte statische Home-Assistant-Iconsets können als JavaScript-Datei vom PC importiert oder über File Studio aus `/config/www/` geladen werden. Der Scanner durchsucht auch Unterordner, darunter `/config/www/community/` (in Home Assistant als `/local/community/` erreichbar). Er berücksichtigt unterstützte JavaScript-Iconsets, wenn „icon“ im Datei- oder Ordnernamen vorkommt, und fasst Dateien mit gleichem Präfix zusammen. Beispielsweise werden Hue, Selfh.st, BHA, Yandex, Custom Icons, KNX, Thermal Comfort und Custom Brand Icons unterstützt. Die JavaScript-Dateien werden als Daten gelesen, nicht ausgeführt. Importierte Sammlungen werden lokal im Browser gespeichert.

Einige ältere Home-Assistant-Iconsets stellen über `window.customIcons` eine Icon-Namensliste bereit und können damit angezeigt werden. Die neuere `window.customIconsets`-Schnittstelle bietet keinen allgemeinen Mechanismus, um alle Icon-Namen eines beliebigen Sets aufzulisten. Solche Sets lassen sich nur anzeigen, wenn sie zusätzlich eine lesbare Namensliste bereitstellen.

Für den Zugriff auf `/config/www/` muss dieser Pfad in File Studio freigegeben sein. Das Plugin benötigt dafür keinen Home-Assistant-Token.

## Installation und Quellcode

Im ATLAS Plugin-Manager das externe Repository hinzufügen:

```text
https://raw.githubusercontent.com/rockbaer2007/atlas-icon-library-plugin/main/repository.json
```

Voraussetzung ist ATLAS 0.1.248 oder neuer, da diese Version die externe Paketinstallation korrigiert.

Der Quellcode und die Entwicklungshinweise stehen im [GitHub-Repository](https://github.com/rockbaer2007/atlas-icon-library-plugin).

## Gemeinsamer Plugin-Aufbau

Terminal 0.1.11, File Studio 0.1.53, Icon-Bibliothek 0.1.10 und Icon Studio 0.1.18 verwenden denselben kompakten Seitenrahmen: volle Arbeitsbreite, Designwahl Auto/Hell/Dunkel, Plugin Hub und DE/EN/FR rechts. Vorhandene Einstellungen bleiben erhalten. File Studio erlaubt das getrennte Ausblenden von Dateibaum und Dateiliste; eine ausdrücklich gespeicherte Breitenbegrenzung bleibt gültig.

Die Icon-Bibliothek startet mit „Alle verfügbaren HA-Iconsets“ und sucht über MDI, gespeicherte Sammlungen, unterstützte statische Dateien im freigegebenen `/config/www/` sowie erreichbare HA-Adapter mit Namensliste. Iconset, Suche und Quelle stehen auf großen Bildschirmen nebeneinander. Nicht auflistbare oder aus diesem Fenster nicht erreichbare Sets können weiterhin nicht automatisch durchsucht werden. Ein Klick kopiert den vollständigen Icon-Code. Für lokale HTTP-Seiten gibt es einen Kopier-Fallback; blockiert der Browser auch diesen, erscheint der markierte Code zum manuellen Kopieren.

## Kopiermeldung ab 0.1.11

Nach einem erfolgreichen Klick wird nur der kopierte Icon-Code, beispielsweise `mdi:pool`, fett und goldgelb hervorgehoben. Im hellen Design verwendet die Meldung einen dunkleren Bernsteinton für besseren Kontrast. Der übrige Text und der Kopier-Fallback bleiben erhalten.
