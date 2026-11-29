---
title: ATLAS Terminal
description: ATLAS-Browser-Terminal mit ANSI-Farben, optionalem SSH, Oh-My-Posh-Themes und serverseitiger Nerd-Font.
---
# ATLAS Terminal

**HA 2026.11, 05.11.2026:** Die Oberfläche von Terminal 0.1.10 wurde auf dem [Testsystem ARM (Pi 5)](/sammlung/testsysteme#testsystem-arm) geladen. Anschließend bestätigt der Anwender: **ATLAS Terminal funktioniert.** Der zunächst offene Terminaltest ist damit durch eine Anwenderbestätigung ergänzt. Alle SSH-Ziele und Oh-My-Posh-Themes wurden nicht separat geprüft.

[Prüfumfang, Ergebnisse und offene Punkte](/sammlung/ha-2026-11-kompatibilitaet).

ATLAS Terminal ist ein eigenständiges Plugin-Repository für ein authentifiziertes Browser-Terminal. Es bietet ANSI-Farben, eine einstellbare Schriftgröße, auswählbare Oh-My-Posh-Themes und optional eine SSH-Verbindung zu einem serverseitig festgelegten Ziel.

Die Oberfläche ist auf Deutsch, Englisch und Französisch verfügbar. Die Sprachauswahl wird im Browser gespeichert und kann zusätzlich über den URL-Parameter `language` vorgegeben werden.

## Repository und Installation

- GitHub: [rockbaer2007/atlas-terminal-plugin](https://github.com/rockbaer2007/atlas-terminal-plugin)
- Installationsseite: [ATLAS Terminal hinzufügen](https://rockbaer2007.github.io/atlas-terminal-plugin/install.html)
- Repository-Manifest: [repository.json](https://raw.githubusercontent.com/rockbaer2007/atlas-terminal-plugin/main/repository.json)
- Plugin-Version: `0.1.10`

Füge in ATLAS Administration unter **Plugins → Repository hinzufügen** den Typ **Plugin** hinzu und verwende die Manifest-URL. Prüfe das Repository und installiere anschließend das Plugin-Paket. Der ATLAS-Host muss ein kompatibles Terminal-Backend enthalten.

## Funktionen

- Browser-Terminal mit ANSI-Farben
- lokal einstellbare Schriftgröße
- Oh-My-Posh-Themes für lokale Bash-Sitzungen
- Meslo LGM Nerd Font wird vom Home-Assistant-Server geladen; Clients benötigen keine lokale Font-Installation
- optionales SSH-Ziel mit serverseitig konfiguriertem Host, Benutzer, Schlüssel und `known_hosts`
- Hostschlüsselprüfung bleibt aktiv; das Browserfenster kann kein beliebiges SSH-Ziel angeben
- eigenständige Versionierung des Frontends im Plugin-Repository
- einklappbare Token-Einstellungen: beim Verbinden geschlossen, nach dem Trennen oder Sitzungsende wieder geöffnet
- lokale Shell-Sitzungen starten im Dateisystem-Root `/` des ATLAS-Containers statt in `/app`; SSH behält das Standardverzeichnis des Zielservers

## Nerd Font einrichten

Lege `MesloLGMNerdFontMono-Regular.ttf` und `MesloLGMNerdFontMono-Bold.ttf` in `/config/www/fonts/` oder direkt in `/config/www/` ab. Home Assistant stellt sie unter `/local/fonts/` beziehungsweise `/local/` bereit. Das Terminal lädt die Schriftdateien von dort.

## Voraussetzungen und Sicherheit

Das Repository enthält das Plugin-Frontend, ist aber **kein eigenständiger SSH-Server und kein Home-Assistant-Add-on**. Shell-, Supervisor- und WebSocket-Funktionen stellt der ATLAS-Host bereit. Ab Plugin `0.1.10` nennen Katalog, Paket und Manifest die App/Runtime `>=0.1.215 <0.2.0`, Host `administration-local` und Home Assistant `>=2026.8`. Die frühere Angabe `>=0.2.0-alpha.79` bezeichnete eine Framework-Version und war im Feld `compatibility.atlas` falsch. App- und Framework-Versionen sind getrennte Versionsreihen.

Bestehende gemeinsame Terminal-Einträge können die alte Angabe weiterhin enthalten. Sichere zuerst HA und den gemeinsamen Plugin-Stand; korrigiere nur den nachgewiesenen Versionsfehler mit Prüfung der aktuellen Revision. Aktivierungen, andere Anforderungen und übrige Einträge bleiben erhalten. Ein Repository-Refresh allein ändert den gespeicherten Stand nicht. Vorhandene Rücksicherungen behalten ihre Anforderungen; sie dürfen nicht ungeprüft umgeschrieben oder durch Umgehen der Kompatibilitätsprüfung eingespielt werden. Die korrigierten Angaben migrieren weder Tokens noch Plugin-Daten. Das Laden der Meslo-Schrift benötigt App/Add-on `0.1.214`; Root-Startverzeichnis und einklappbare Token-Einstellungen benötigen `0.1.215` oder neuer.

Das Terminal ist standardmäßig deaktiviert. Aktiviere es erst, nachdem auf dem ATLAS-Host ein starkes, zufälliges Zugriffstoken mit mindestens 32 URL-sicheren Zeichen eingerichtet wurde. Die lokale Shell läuft mit den Berechtigungen des ATLAS-Prozesses. Im Home-Assistant-App/Add-on-Betrieb können Supervisor-Berechtigungen auch administrative `ha`-Befehle ermöglichen. Behandle den Terminalzugriff daher wie administrativen Zugriff.

Das Zugriffstoken bleibt im lokalen Browserspeicher und wird beim Verbindungsaufbau über das WebSocket-Subprotokoll, nicht über eine URL, übertragen. Die Token-Einstellungen klappen beim Verbinden ein und nach dem Trennen oder Sitzungsende wieder aus. Ohne gespeichertes Token sind die Einstellungen beim ersten Aufruf geöffnet. Skripte derselben Website können auf diesen Speicher zugreifen. Verwende das Terminal nur in einem vertrauenswürdigen Browserprofil.

## Status und Lizenz

Das Plugin wird als **experimentell** geführt, da es ein passendes ATLAS-Backend voraussetzt. Die Lizenz ist [MIT](https://github.com/rockbaer2007/atlas-terminal-plugin/blob/main/LICENSE).

## Standard-Linux-Prompt ab ATLAS App 0.1.337

Ohne ausgewähltes Oh-My-Posh-Theme zeigt die lokale Sitzung den echten Benutzer, den kurzen Hostnamen des ATLAS-Containers und das aktuelle Verzeichnis, zum Beispiel `root@container:/opt#`. Root wird mit `#`, ein normaler Benutzer mit `$` gekennzeichnet; das Home-Verzeichnis erscheint wie üblich als `~`. Beim Verzeichniswechsel aktualisiert Bash den Pfad. Die bisherige feste Beschriftung „atlas“ entfällt.

Die Änderung liegt im ATLAS-Host: Die App muss auf **0.1.337** aktualisiert werden; ein Update nur des Terminal-Plugins genügt nicht. Die Plugin-Version bleibt **0.1.11**, die Runtime-Integration **0.1.307**. Gespeicherte Tokens, Schriftgröße und andere Einstellungen bleiben erhalten. Ausgewählte Oh-My-Posh-Themes und SSH-Zielsysteme behalten ihren eigenen Prompt. Der angezeigte Hostname gehört zum Container; Dateisystem-Freigaben und Berechtigungen werden nicht erweitert.

**Praxistest am 29.11.2026 auf .193, HA 2026.11.3 (Port 80):** Nach geprüfter Vollsicherung (314,63 MB) wurde das Paket regulär auf App **0.1.337** aktualisiert. Das Browserterminal zeigte `root@a5967f93-atlas:/#`; `id`, `hostname` und `pwd` bestätigten die Werte. Nach `cd /config` erschien `/config#`, danach wieder `/#`. Auch ein zusätzlicher App-Neustart und erneutes Verbinden bestanden. Bestehende App-Einstellungen, DE/Auto, lokales Ziel, Standard-Theme und 14-px-Schriftgröße blieben erhalten.

## Gemeinsamer Plugin-Aufbau

Terminal 0.1.11, File Studio 0.1.53, Icon-Bibliothek 0.1.10 und Icon Studio 0.1.18 verwenden denselben kompakten Seitenrahmen: volle Arbeitsbreite, Designwahl Auto/Hell/Dunkel, Plugin Hub und DE/EN/FR rechts. Vorhandene Einstellungen bleiben erhalten. File Studio erlaubt das getrennte Ausblenden von Dateibaum und Dateiliste; eine ausdrücklich gespeicherte Breitenbegrenzung bleibt gültig.

Die Icon-Bibliothek startet mit „Alle verfügbaren HA-Iconsets“ und sucht über MDI, gespeicherte Sammlungen, unterstützte statische Dateien im freigegebenen `/config/www/` sowie erreichbare HA-Adapter mit Namensliste. Iconset, Suche und Quelle stehen auf großen Bildschirmen nebeneinander. Nicht auflistbare oder aus diesem Fenster nicht erreichbare Sets können weiterhin nicht automatisch durchsucht werden. Ein Klick kopiert den vollständigen Icon-Code. Für lokale HTTP-Seiten gibt es einen Kopier-Fallback; blockiert der Browser auch diesen, erscheint der markierte Code zum manuellen Kopieren.
