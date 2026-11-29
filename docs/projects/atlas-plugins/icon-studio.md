---
title: ATLAS Icon Studio
description: Iconsets mit ATLAS Icon Studio verwalten, importieren, löschen und in Home Assistant speichern.
---
# ATLAS Icon Studio

ATLAS Icon Studio ist ein separat installiertes Plugin zum Erstellen und Verwalten von Home-Assistant-Iconsets mit dem Präfix `atlas:`. Version 0.1.15 unterstützt große Sammlungen ohne feste Icon-Anzahlgrenze; die Liste rendert jeweils nur 24 Einträge.

## Icons verwalten

Aktueller Plugin-Stand: **0.1.20**.

Die Sammlung liegt im browserlokalen IndexedDB-Speicher. Ältere lokale Daten
werden übernommen; vor einem Browser-/Adresswechsel die Sammlung als JSON sichern.

## Zeichnen und Bildvorschau

Ein separater Zeichenbereich unterstützt farbige SVGs mit Formen, Freihand und
Text, Ebenenreihenfolge sowie bis zu zehn Rückgängig-/Wiederholen-Schritte.
„Speichern unter“ exportiert SVG, PNG oder WebP, optional mit transparentem
Hintergrund. Rasterbilder lassen sich anzeigen und optional vektorisieren;
sie werden nicht direkt zu `atlas:`-Icons. Das HA-Iconset benötigt SVG-Pfade.
File Studio kann unterstützte Bilder auf demselben ATLAS-Server direkt an Icon
Studio übergeben. Downloads werden nicht automatisch nach HA kopiert.

## Sammlung bearbeiten

Wähle ein Icon in der Sammlung aus und nutze **Icon löschen**, um es zu entfernen. Danach wird automatisch das nächste löschbare Icon ausgewählt. So lassen sich mehrere Icons hintereinander löschen, ohne nach jedem Schritt erneut ein Icon auswählen zu müssen. Das Referenz-Icon `atlas:home` ist geschützt und kann nicht gelöscht werden. Mindestens ein Icon bleibt in der Sammlung.

Suche, Tastaturnavigation und Export beziehen sich auf die gesamte Sammlung, auch wenn gerade nur ein kleiner Ausschnitt sichtbar ist. Sammlungen können als JSON gesichert und wieder eingelesen werden; Namenskonflikte lassen sich ersetzen, überspringen oder automatisch umbenennen.

## Home Assistant

Iconsets können lokal als `atlas-iconset.js` exportiert oder direkt über File Studio aus `/config/www/atlas-iconset.js` eingelesen werden. Beim Speichern kann die vorhandene Datei ersetzt werden; File Studio legt dabei eine Sicherung an. Alternativ erstellt Icon Studio eine neue nummerierte Datei und zeigt den `/local/...`-Ressourcenpfad an, der in Home Assistant registriert werden muss. Für direkten Zugriff muss `/config/www` in File Studio freigegeben sein.

Weitere Details zu Installation, Formaten und Dateipfaden stehen in der [Plugin-README](https://github.com/rockbaer2007/atlas-icon-studio-plugin#readme).

## Sichere Plugin-Wiederherstellung

Vorher die Sammlung als JSON sichern, das Iconset exportieren und Zeichnungen
separat als SVG speichern. In **Administration → Plugin-Manager → Icon Studio →
Wiederherstellen** eine Sicherung auswählen, Version und Kompatibilität prüfen
und **Sichern und übernehmen** ausführen. Die aktuelle Plugin-Version wird dabei
ebenfalls gesichert. **Abbrechen** lässt die Installation unverändert.

::: info Isoliert geprüft am 16.10.2026
Mit ATLAS 0.1.312 wurden der Wechsel **0.1.16 → 0.1.17** und die Wiederherstellung
**0.1.17 → 0.1.16 → gesicherte 0.1.17** einschließlich App-Neustart geprüft.
Alle zwölf Paketdateien waren versionsgenau. Die Sammlung mit 131 Icons und
eine Zeichnung mit zwei Textobjekten blieben bei gleicher Browseradresse und
gleichem Profil erhalten. JSON-, Iconset-JavaScript- und SVG-Exporte waren
danach bytegleich. Neue Texteingabe, Duplizieren und Rückgängig funktionierten.
Testdateien, bestehendes Iconset, Projekt, anderes Plugin, Papierkorb und Historie
blieben erhalten. Vorher wurden Repositories, Serverdaten und Browser-Exporte
gesichert. **Pi 5 und Proxmox wurden weder abgefragt noch verändert.**
Datenformat-Migrationen sind damit nicht geprüft.
:::

::: info Auf Pi 5 und Proxmox geprüft am 16.10.2026
Nach neuen lokalen HA-Sicherungen, PC-Dateikopien und Browser-Exporten wurde
**0.1.16 → 0.1.17 → ursprüngliche 0.1.16 → 0.1.17** über die Administration
geprüft. Alle zwölf Paketdateien stimmen; Einstellungen, vorhandene Dateien,
sechs aktive Plugins, Projekt, Papierkorb und Historie bleiben erhalten.
ATLAS 0.1.312 und HA 2026.10.1 benötigten keinen Neustart. Beide Systeme enden
mit Icon Studio 0.1.17. Bei einer abgewiesenen veralteten Update-Vorschau nach
Wiederherstellung die Administration neu laden und das Update erneut wählen.
Direkter Zugang und HA-Ingress wurden je Host geprüft: jeweils drei Referenzicons
und ein leerer Zeichnungsentwurf. Sammlungs-JSON bleibt bytegleich, der Entwurf
nach Neuladen unverändert. Text anlegen und rückgängig machen funktioniert.
Größere Sammlungen und gefüllte Zeichnungen wurden im isolierten Test geprüft.
:::

Die Paket-Wiederherstellung stellt keine gelöschten Browserdaten wieder her.
IndexedDB und lokaler Zeichnungsentwurf gehören zum Browserprofil und zum
Ursprung aus Protokoll, Host und Port. Eine HA-/Serversicherung enthält diese
Browserdaten nicht. Ab 0.1.20 enthält Sammlungs-JSON auch Grafiken und Entwürfe;
Iconset-JavaScript enthält nur monochrome Pfadicons. Undo-Verläufe sind nicht enthalten.
Formen und Dateiname des aktuellen Entwurfs bleiben lokal erhalten;
Werkzeugauswahl, Suche und Rückgängig-/Wiederholen-Verlauf sind sitzungsbezogen.

## Gemeinsamer Plugin-Aufbau

Terminal 0.1.11, File Studio 0.1.53, Icon-Bibliothek 0.1.10 und Icon Studio 0.1.18 verwenden denselben kompakten Seitenrahmen: volle Arbeitsbreite, Designwahl Auto/Hell/Dunkel, Plugin Hub und DE/EN/FR rechts. Vorhandene Einstellungen bleiben erhalten. File Studio erlaubt das getrennte Ausblenden von Dateibaum und Dateiliste; eine ausdrücklich gespeicherte Breitenbegrenzung bleibt gültig.

Die Icon-Bibliothek startet mit „Alle verfügbaren HA-Iconsets“ und sucht über MDI, gespeicherte Sammlungen, unterstützte statische Dateien im freigegebenen `/config/www/` sowie erreichbare HA-Adapter mit Namensliste. Iconset, Suche und Quelle stehen auf großen Bildschirmen nebeneinander. Nicht auflistbare oder aus diesem Fenster nicht erreichbare Sets können weiterhin nicht automatisch durchsucht werden. Ein Klick kopiert den vollständigen Icon-Code. Für lokale HTTP-Seiten gibt es einen Kopier-Fallback; blockiert der Browser auch diesen, erscheint der markierte Code zum manuellen Kopieren.

## Punktraster und Einrasten ab 0.1.19

Das Punktraster und „Am Raster einrasten“ sind getrennt schaltbar. Der Rasterabstand kann auf 4, 8, 16, 32 oder 64 SVG-Einheiten gesetzt werden. Zeichnen und Verschieben berücksichtigen die Snap-Einstellung; Rechtecke und Ellipsen besitzen vier Größenanfasser, Linien zwei Endpunktanfasser.

Die Auswahl „Zeichenfläche“ bietet 1× und 2×. Bei 100 % Zoom entspricht das 512×512 beziehungsweise 1024×1024 Anzeigepixeln. Der zusätzliche Zoom bleibt verfügbar. Die SVG-Koordinaten und der Export bleiben bei 512×512; Raster und Anfasser werden nicht exportiert. Bei zu wenig Platz kann innerhalb der Zeichenfläche gescrollt werden.

Rasteranzeige, Einrasten, Abstand, Anzeigegröße und Zoom werden separat von Zeichnung und Icon-Sammlung im Browser gespeichert. Vorhandene Daten bleiben erhalten. Auf `.193` wurden Zeichnen, Verschieben, Größenänderung, 2×-Anzeige und Wiederherstellung der Optionen nach Neuladen geprüft; die eigene Testzeichnung wurde rückgängig gemacht.

## Austausch zwischen Sammlung und Zeicheneditor ab 0.1.20

Mit **Im Zeicheneditor öffnen** wird der ausgewählte Sammlungseintrag unten geladen. Ein vorhandener Entwurf wird vorher in **Gesicherte Entwürfe** erhalten. **Zur Sammlung hinzufügen** fragt nach einem freien Namen; **Änderungen übernehmen** aktualisiert den geladenen Eintrag. **Neues Icon** im Zeichenbereich beginnt einen neuen Entwurf und sichert den vorherigen. Auswahlmarkierung, Miniatur und Vorschau werden sofort aktualisiert.

Die Sammlung unterscheidet monochrome `atlas:`-Pfadicons und farbige **SVG-Grafiken**. Grafiken behalten Farben und Konturen und werden als SVG verwendet; der angezeigte `/local/atlas-icons/svg/NAME.svg`-Pfad setzt voraus, dass die exportierte Datei dort abgelegt wurde. Eine Änderung eines bisherigen Pfadicons zu einer Grafik benötigt eine ausdrückliche Bestätigung; das Referenzicon `home` bleibt geschützt. Der HA-Iconset-Export und das Speichern der JavaScript-Datei berücksichtigen nur monochrome Icons und fragen bei einer gemischten Sammlung vor dem Ausschließen der Grafiken nach.

SVG-Import unterstützt Pfade und Kurven, einfache Gruppen, Rechtecke, Kreise, Ellipsen, Linien, Polylinien, Polygone und numerische Transformationen. Externe Formen werden als verschiebbare Pfade übernommen; keine allgemeine Knotenbearbeitung. Farben und Konturen bleiben erhalten. Komplexe CSS-Stile, Verläufe, Filter, gerundete Rechtecke und beliebig transformierter Fremdtext werden mit Fehlerursache abgewiesen; Fremdtext gegebenenfalls vorher in Pfade umwandeln. Es wird kein fremder SVG-Code ausgeführt.

Eigene SVG-Exporte enthalten validierte bearbeitbare Formdaten. Beim Wiederimport bleiben eigene Rechtecke, Ellipsen, Linien, Freihand und Text mit ihren Eigenschaften erhalten. **Sammlung sichern** erzeugt JSON im Schema 2 mit Icons, Grafiken, aktuellem Entwurf und gesicherten Entwürfen. Alte Schema-1-Sicherungen bleiben lesbar. Beim Import werden Entwürfe zur Liste ergänzt, nicht ungefragt auf die Zeichenfläche geladen. Rückgängig-/Wiederholen-Verläufe bleiben sitzungsbezogen. Browserdaten gehören weiterhin zum jeweiligen Profil, Protokoll, Host und Port; eine HA-Sicherung allein sichert sie nicht.

Auf `.193` wurden Auswahl/Vorschau, Laden, Hinzufügen, Farbänderung, Übernehmen, Neuladen, echter SVG-Dateiimport und der vollständige JSON-Rückimport geprüft. Die vier ursprünglichen Icons blieben unverändert; der ursprüngliche Zeichenentwurf wurde exakt wiederhergestellt. Die Beispiele `ugso-exchange-test` und `ugso-svg-import-test` bleiben zur Ansicht erhalten. Vorher wurden eine Vollsicherung und lokale Quell-/Sammlungssicherungen erstellt.

## Nutzerrückmeldung zum Produktivbetrieb vom 29.11.2026

Der Nutzer meldet nach Installation des Updates einen bisher erfolgreichen Praxistest auf seinem Produktivsystem: Soweit erkennbar ist alles in Ordnung. Diese Rückmeldung ergänzt die dokumentierten Funktionsprüfungen auf `.193`.
