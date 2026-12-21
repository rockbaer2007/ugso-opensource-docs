---
title: Geräte und Tablet
description: Geräte-Kacheln, Grundriss-Marker, Tablet-Rückkehr und Paketfähigkeiten ab Studio 0.1.297.
---

# Geräte und Tablet

## Echter Android-Tablet-Test erfolgreich {#android-tablet-323}

Am **21.12.2026** mit Studio **0.1.323** und HA **2026.12.3** auf Pi .179 nach frischer vollständiger HA-Sicherung (233,96 MB) geprüft. Der Nutzer bediente sein tatsächliches Android-Tablet im Browser. Zehn eigene, ausschließlich lesende Widgets auf zwei Seiten zeigten Sonnenzustand/-höhe/Azimut, Backupstatus und Uhr. Die folgenden Ergebnisse sind Rückmeldungen vom Tablet; Serverkontrollen sind separat ausgewiesen.

| Physische Phase | Vom Nutzer bestätigtes Ergebnis |
| --- | --- |
| Bildschirm ausschalten und aufwecken | „Tablet Details“ erhalten, Uhr aktuell, Sonnenwerte sichtbar |
| Tablet-WLAN aus-/einschalten | Seite erhalten, Werte automatisch wieder angezeigt |
| Energiesparen mit ausgeschaltetem Bildschirm | Seite erhalten, Uhr und Werte aktuell; Energiesparmodus danach wieder wie zuvor |

Bei **allen drei Phasen** meldete der Nutzer **keine Fehlermeldung und kein nötiges manuelles Neuladen**. Kein direkter Tablet-DOM-/Konsolenzugriff; Modell, Android-Version, genauer Browser und mögliche Akku-Ausnahmen wurden nicht dokumentiert. Angegebene Testintervalle waren 5 Minuten, 30 Sekunden und 10 Minuten, ohne unabhängige Zeitmessung. Zwischen protokolliertem Energiespar-Ausgang und Rückmeldung lagen ungefähr acht Minuten; ein exakt zehnminütiger Lauf wird nicht behauptet. Genaue Wiederverbindungszeiten und numerische Tablet-Messwerte fehlen. Das Ergebnis gilt für dieses eine Android-Browsergerät; iPadOS, andere Geräte, längeres Doze, WLAN-Roaming und abgelaufene Anmeldungen bleiben ungetestet.

**Server separat:** HA bereit, aktuelle Live-Werte, App-Stichproben **0–0,2 % CPU / 29,07–29,34 MB RAM**, Abschluss **0 % / 29,19 MB**. Das sind weder Tablet-RAM noch Gesamt-Pi-RAM. PC-Editor-Diagnose ohne isolierte Fehler. Eigene Testkopie wiederherstellbar bereinigt, Originalprojekt und Einstellungen erhalten. Keine Geräteschaltung, HA-Zustands-/Statistikänderung oder Neustarts. Kein reproduzierbarer Programmfehler und kein neues App-Update erforderlich. [Öffentlicher Prüfbericht DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/android-tablet-pi179-20261221.md).

## Aktueller Rückkehr-Prüfstand – 0.1.323 {#tablet-return-323}

Auf Pi .179 / HA 2026.12.3 mit zehn eigenen lesenden Widgets auf zwei Seiten nach Vollsicherung geprüft: **1280 × 800, 800 × 1280, 1024 × 768 und 768 × 1024**, Seitenwechsel sowie automatische Aktualisierung von Uhr und Sonnenattributen bei Rückkehr. Bei einem vorübergehenden Studio-App-Stopp werden HA-Werte unbekannt; nach dem Start kamen sie ohne manuelles Runtime-Neuladen auf derselben Detailseite zurück. Projekte, Einstellungen und Pakete erhalten, Testkopie wiederherstellbar bereinigt, nichts geschaltet.

Die anschließenden getrennten **Zwei-Stunden- und Ein-Stunden-Stabilitätsläufe** zeigten automatische Live-Werte und keine anhaltende Speicherzunahme im geprüften Umfang. Diese früheren Browser-/Serverprüfungen enthielten keinen physischen Tablet-Test; der spätere [Android-Praxistest](#android-tablet-323) ist oben mit seinen Grenzen dokumentiert. [Browser-Prüfung](./editor#tablet-return-323) · [Messwerte beider Stabilitätsläufe](./editor#stability-pi179-323).

## Französische Oberfläche und bereinigte Texte {#french-ui-321}

Neu in **0.1.321**: Die eigene Studio-Oberfläche unterstützt vollständig **Deutsch, English und Français**: Menüs, Dialoge, Werkzeugleisten, Palette, Eigenschaften und Hilfetexte. Unter **Einstellungen → Sprache → App-Sprache** wählen. **Automatisch (Home Assistant)** erkennt auch regionale Angaben wie `fr-FR`, `fr-CH` und `de-DE`; andere Sprachen verwenden Englisch. Die App-Auswahl gilt nur für diesen Browser und bleibt beim Neuladen erhalten.

**Widget-Sprache** ist eine getrennte Projekteinstellung. **Automatisch (App-Sprache)** folgt der gewählten App-Sprache; eine ausdrücklich gewählte Widget-Sprache bleibt erhalten. Bereits vorhandene Sprachoptionen einzelner Widgets oder Dialoge gelten weiterhin. Datumsanzeigen verwenden die aufgelöste Widget-Sprache. Ein Sprachwechsel übersetzt die Oberfläche, ohne Projekte zu migrieren oder neue HA-Verbindungen anzulegen.

**Eigene Texte bleiben wörtlich erhalten:** Projekt-, Seiten- und Widgetnamen, Eingabewerte, Tabellenüberschriften/-daten, Entitäts-IDs, Dateipfade und gespeicherte Auswahlwerte. Auch eigene Namen wie „Speichern“ oder „Einstellungen“ werden nicht übersetzt. Technische Kennungen, CSS-Werte, Marken und externe Anbieterdiagnosen bleiben im Original. Fremde Widget-Pakete benötigen weiterhin eigene Übersetzungen; es erfolgt keine automatische Übersetzung fremder Inhalte.

Alte Hinweise wurden präzisiert: **Editor bereit** ersetzt den Grundgerüst-Text, **Home-Assistant-Entität** ersetzt die alte Object-ID-Beschriftung und **Seitenüberlauf** benennt die bisherige Body-overflow-Auswahl. Schlüssel und Funktionen bleiben kompatibel. Französische Werkzeugleisten zeigen **Modifier** und **Aligner**. Implizite HTML-Auswahlwerte werden vor Übersetzung gesichert, damit übersetzte Beschriftungen keine gespeicherten Werte verändern.

**Prüfstand:** 551 Node-/225 Python-Tests erfolgreich (57/1 übersprungen). Separater Chrome-Test mit automatischem Französisch, DE/EN/FR-Wechsel, Speichern/Neuladen, übersetzten Eigenschaften/Palette, wörtlichen eigenen Inhalten und 390 × 844. Native .193 / HA **2026.12.2** mit vier eigenen Widgets, Editor-/Entitäts-/Datei-/Projektdialogen, Datum und Runtime geprüft; bisherige automatische Browser-Sprache wiederhergestellt. Frische Vollsicherung **734,66 MB** plus App-/Projektsicherung. Originalprojekte bytegenau, Optionen, Paketbestand und Core erhalten; eigene Tests exportiert und bereinigt. Keine Geräte geschaltet und keine Schreib-/Fernsteuerungsrechte erweitert; .197 unverändert.


## Tabellen-Zellbedingungen {#table-cells-320}

Neu in **0.1.320**: In der **Tabelle** des Interaktiv-Sets die Gruppe **Zellbedingungen** aktivieren und **Anzahl Zellbedingungen** einstellen (0–20). Neue und vorhandene Tabellen bleiben zunächst ohne Zellbedingungen. Pro Regel Prüfspalte, Vergleichsoperator, Vergleichswert, optionale Zielspalte, Textfarbe und Hintergrundfarbe/Verlauf festlegen. Leere Zielspalte bedeutet die Prüfspalte selbst. Leere Farben überschreiben nichts. Keine Änderung an der bisherigen Basis-Tabelle.

Spalten über ihren Schlüssel oder einen Index ab 0 ansprechen. Der Index folgt der konfigurierten Spaltenreihenfolge einschließlich ausgeblendeter Spalten; bei automatischen Spalten ihrer ermittelten Reihenfolge. Ein vorhandener Spaltenschlüssel hat Vorrang vor einem gleichlautenden Index. Ausgeblendete Spalten und nicht angezeigte JSON-Felder können Prüfwerte liefern; ein explizites Ziel muss eine konfigurierte Spalte sein. Formeln werden vor der Anzeigeformatierung ausgewertet. Fehlende Prüf-/Zielspalten werden übersprungen.

**Gleich/Ungleich** vergleichen numerische Werte numerisch, sonst skalaren Text bzw. Boolean als Text (`true`/`false`). **Größer/Kleiner/Größer gleich/Kleiner gleich** benötigen auf beiden Seiten endliche Zahlen; leere Werte, fehlende Werte und `unknown`/`unavailable` erfüllen keine numerische Schwelle. Diese Texte lassen sich ausdrücklich auf Gleichheit prüfen. Keine Skriptausführung und kein HTML aus Tabellenwerten. Farben dürfen keine externen Ressourcen laden.

**Alle passenden Zellregeln gelten.** Eine spätere Regel überschreibt nur ihre ausgefüllte Farbeigenschaft. Zelltext und Zellhintergrund haben Vorrang vor Zeilenfarben; die bisherige erste passende Zeilenregel bleibt unverändert. Die Farbe folgt dem Datensatz bei Sortierung, Filtern und Seitenwechsel. Beispiel: `power >= 80` färbt nur die Leistungszelle; `status = error` kann die Leistungszelle zusätzlich hinterlegen. Bei neuen HA-Attributdaten werden die Regeln automatisch neu ausgewertet, über die vorhandene gemeinsame HA-Verbindung.

**Originalvergleich:** [Inventwo v3.4.2 / Quellstand 7b3ae20f](https://github.com/inventwo/ioBroker.vis-2-widgets-inventwo/tree/7b3ae20f9deb210c69d15854d3d4a57ceb5b42da), `docs/en/widgets/table-widget.md` und `src-widgets/src/InventwoWidgetTable.tsx`. Aktueller Entwicklungsstand, eigenständige HA-Anpassung; keine Zusage vollständiger vis-1-Migration. Zusätzliche HA-Regel: nicht verfügbare Zustände lösen keine numerische Schwelle aus. Keine neuen Timer, Schreibrechte oder Geräteschaltungen. Standard-CSS-Gruppen, Stilvorlagen, Industrial und Projekte bleiben erhalten.

**Prüfstand:** 546 Node-/225 Python-Tests erfolgreich (56/1 übersprungen). Separater Chrome-Test DE/EN/FR: Editor, Aktivieren/Deaktivieren, Speichern/Neuladen, versteckte Prüfspalte, Regelvorrang, automatische HA-Attributänderung, Sortierung, Filter, Seitenwechsel und 390 × 844. Native .193 / HA 2026.12.2 mit fünf eigenen Tabellen: HA-Testattribut 150 → 20 automatisch übernommen, Schwellenfarbe entfernt und Status-Hintergrund erhalten; Formelspalte, automatische Spalten, deaktivierte Zellregeln und ungültiges JSON geprüft. Vollsicherung 734,50 MB plus App-/Projektsicherung. Originalprojekt bytegenau, Optionen, Paketbestand und Core erhalten; eigene Projekte exportiert/bereinigt, temporärer HA-Testzustand entfernt und 404 bestätigt. Keine Geräte geschaltet; .197 unverändert.


## HA Input und Segment-Uhr {#input-segment-319}

Neu in **0.1.319** im Set **Interaktiv**: **HA Input** für Text, Zahl, Uhrzeit, Datum sowie Datum und Uhrzeit. Entität auswählen und Schreibschutz bewusst aufheben: Text verwendet `input_text`, Zahlen `input_number`, Kalenderwerte `input_datetime` mit passenden `has_date`/`has_time`-Fähigkeiten. Neue Widgets sind zunächst schreibgeschützt. Ohne Entität bleiben Eingaben lokale Runtime-Testwerte.

**Übernehmen** oder Enter sendet einmal; Escape/**Verwerfen** stellt den letzten Wert wieder her. Optionales Übernehmen beim Verlassen ist standardmäßig aus. Ausstehende Eingaben bleiben beim Hintergrundaktualisieren erhalten; während des Sendens werden doppelte Aufträge blockiert. Fehler erhalten den Entwurf zur ausdrücklichen Wiederholung. Zahlen akzeptieren Dezimalkomma oder Punkt, Grenzen und Helfer-Schrittweite; Plus/Minus kann getrennt, links oder rechts angeordnet werden. Beschriftung, Platzhalter, Präfix/Suffix und maximale Textlänge sind einstellbar. Texte werden wörtlich angezeigt. Fehlende oder nicht verfügbare Helfer sind gesperrt. Der Server prüft Domäne, Fähigkeiten, Werte, Grenzen und Schritt erneut; bestehende Projekt-/Seiten-/Aktionsrechte gelten auch für die neue Eingabe-API. Kalenderwerte sind lokale ISO-Werte, keine Unix-Zeitstempel und keine automatische UTC-Umrechnung.

**Segment Clock** ist eine zusätzliche Uhr mit 12/24 Stunden, Zeitzone, führender Null, optionalen kleineren Sekunden, blinkenden Doppelpunkten, Datum sowie spitzen/rechteckigen Segmenten. Segmentdicke, Abstand, Rundung, Neigung, Größe und aktive/inaktive Farbe sind einstellbar. Ungültige Zeitzonen ergeben Striche. Die Uhr nutzt den vorhandenen gemeinsamen Takt; vorhandene Digital-/Flip-Uhren und Industrial-Gehäuse bleiben erhalten. Die fünf CSS-Gruppen bleiben verfügbar; zusätzliche Effekte sind zunächst aus.

**Originalvergleich:** Inventwo v3.4.2, Quellstand `7b3ae20f9deb210c69d15854d3d4a57ceb5b42da`; Input und Segment-Anzeige werden upstream als WORK IN PROGRESS geführt. Eigenständige HA-Anpassung statt Zusage vollständiger Originalgleichheit: native Helfer und Browser-Kalender statt beliebiger ioBroker-Zeitstempelformate oder eigener Drehregler.

**Geprüft:** 540 Node- und 225 Python-Tests erfolgreich (55/1 übersprungen). Separater Chrome-Test in DE/EN/FR mit Fehler/Wiederholung, Dezimalkomma, Schrittweite, Escape, Kalenderwerten, Schreibschutz, Uhrdarstellung, hellem/dunklem Theme und 390 × 844. Native Prüfung auf .193 / HA 2026.12.2 mit zwölf eigenen Widgets: ungebundene lokale Eingaben, vorhandener Helfer nur lesend, drei ungültige API-Aufträge abgelehnt. Erfolgreiche HA-Schreibaufrufe wurden lokal mit Mocks geprüft, nicht an realen Geräten. Vollsicherung 734,36 MB plus App-/Projektsicherung; Originalprojekt, Optionen und Helferwert erhalten. Eigene Tests exportiert/bereinigt; keine Geräteschaltung. .197 unverändert.


## Wetter und Heizung nach HA-Bereich auswählen {#ha-areas-318}

Neu in **0.1.318**: An den Entitätsfeldern von Wetterdiagrammen, Heizraumübersicht, Heizparametern, Technic-Temperatur, Industrial-Wetter/-Heizung und Geräte-Thermostaten gibt es zusätzlich **HA-Bereich auswählen** (Haussymbol). Der bisherige Entitätswähler und direkte Eingaben bleiben verfügbar. Sichtbarkeits- und Überschriftsfelder behalten ihre bisherige Auswahl.

Im Dialog einen Bereich wählen, Entitäten suchen, einen Treffer markieren und **Übernehmen** drücken. **Alle Bereiche** und **Ohne Bereich** sind explizite Möglichkeiten, etwa für eine Wetterentität ohne Raum. Entitätsbereich hat Vorrang vor Gerätebereich. Deaktivierte Geräte/Entitäten, versteckte Entitäten sowie Diagnose-/Konfigurationseinträge und fehlende Zustände werden ausgelassen. `unknown`/`unavailable` bleiben sichtbar; eine vorhandene Zuordnung darf vorbereitet werden, ohne Geräte zu schalten. Thermostatfelder zeigen nur `climate`, das Technic-Sollwertfeld zusätzlich `input_number`. Die übrigen Felder behalten ihre bisherige domänenübergreifende Auswahl; HA-Fähigkeiten werden weiterhin beim Bedienen geprüft.

Nur das gewählte Feld wird nach ausdrücklicher Übernahme geändert. Die gespeicherte `haAreaId` merkt den Auswahlfilter für den nächsten Dialog. **Kein automatischer Raumwechsel im Runtime:** Die konkrete Entitäts-ID bleibt gebunden, auch wenn HA-Bereiche später umbenannt oder Zuordnungen geändert werden. Fehlende Bereiche zeigen keine automatische Ersatzentität. Abbrechen/Escape und Ladefehler ändern keine Bindung; **Neu lesen** verwirft veraltete Treffer. Maximal 200 Treffer, bei Bedarf Suche verfeinern.

Verwendet die vorhandene, nur lesende Bereichskatalog-API. Keine neue HA-Verbindung, kein Timer, keine Änderungen an HA-Bereichen, Helfern, IDs oder Statistiken. Rechte bleiben wirksam. Widgets, CSS-Gruppen, Stilvorlagen und Industrial-Gehäuse bleiben erhalten. Keine Projektmigration und kein neues Pflichtpaket.

**Prüfstand:** 535 Node-/220 Python-Tests erfolgreich (54/1 im allgemeinen Lauf übersprungen). Separater Chrome-Test in DE/EN/FR: Gerätebereich/Entitätsvorrang, Domänen, Suche, Abbrechen, Speichern/Neuladen, unbekannte Bereiche, Fehler/erneutes Laden, wörtliche Texte und 390 × 844. Native Prüfung auf .193 / HA 2026.12.2 mit vier eigenen Widgets und vorhandenen, nur gelesenen HA-Bereichen; keine Geräteschaltungen. Vollsicherung 734,11 MB plus separate App-/Projektsicherung. Originalprojekt und Optionen erhalten, eigene Tests exportiert/bereinigt. .197 unverändert.


Ab **Studio 0.1.297** enthält die Palette das integrierte Set **Geräte**. Keine zusätzliche Paketinstallation erforderlich. [GitHub-Update](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.297).

## Mediaplayer: Shuffle, Repeat und Album {#media-player-317}

Neu in **0.1.317** für die integrierten Typen `device-media-tile` und `device-media-floorplan`. Vorhandene Widgets behalten ihre bisherige Darstellung; es wird kein Projekt automatisch umgestellt und kein neues Widget-Paket benötigt. Industrial-Gehäuse bleiben unverändert.

Im WIDGET-Reiter sind zwei zusätzliche Gruppen zunächst ausgeschaltet:

- **Mediaplayer-Erweiterungen** (`mediaExtrasEnabled`): Stopp bei Bedarf ausblenden, Zufallswiedergabe und Wiederholung hinzufügen sowie Medientitel, Interpret und Album einzeln anzeigen. Stopp bleibt ohne diese Gruppe wie bisher sichtbar, sofern das Gerät ihn unterstützt.
- **Mediaplayer-Größen** (`mediaSizesEnabled`): Titel-, Interpret- und Albumschrift von 8 bis 64 px, Bedienhöhe von 24 bis 80 px und Bedienschrift von 10 bis 32 px. Leere Werte übernehmen die bisherige Schrift/Bedienung. Importierte Werte werden für die Darstellung begrenzt; Position und Widget-Abmessungen werden nicht verändert.

**HA-Bedienung:** Shuffle verwendet `media_player.shuffle_set` mit einem echten Boolean; Repeat verwendet `media_player.repeat_set` mit `off`, `one` oder `all`. Die Auswahl wird übersetzt, die technischen Werte bleiben gleich. Frontend und Server prüfen Entitätsdomäne, Verfügbarkeit und HA-Fähigkeiten erneut (`SHUFFLE_SET` 32768, `REPEAT_SET` 262144). Ohne Unterstützung fehlen die neuen Bedienelemente. Bei unbekanntem Shuffle-Zustand bleibt die Umschaltung gesperrt; Repeat zeigt zunächst einen unbekannten Zustand und sendet nur nach einer ausdrücklichen gültigen Auswahl.

Editor und „Nur lesen“ senden keine Befehle. Während eines Auftrags bleiben Eingaben gesperrt; keine automatischen Wiederholungen und keine optimistische Änderung der HA-Werte. Bei einem Fehler erscheint eine Rückmeldung; ein späterer bewusster Versuch ist möglich. Bestehende serverseitige Zugriffsrechte bleiben wirksam.

**Informationen:** `media_title`, `media_artist` beziehungsweise ersatzweise `media_album_artist` sowie `media_album_name` werden als Text dargestellt. Auch reine Attributänderungen bei unverändertem Wiedergabestatus aktualisieren die Anzeige. Leere oder nicht verfügbare Angaben werden ausgeblendet. In Grundriss-Markern stehen diese Informationen im Popup. Lange Texte umbrechen, kleine Kacheln können vertikal scrollen. Neue Bedienelemente folgen dem App-Theme; gespeicherte Entitäten, Farben, Aktionen und Größen bleiben erhalten.

**Originalvergleich:** [VIS-2 README](https://github.com/ioBroker/ioBroker.vis-2/blob/06b5e8d1e83aa182386fe8eae8011b7a1efe90c0/README.md#L438) und `packages/iobroker.vis-2/src-vis/src/Vis/Widgets/Standard/devices/mediaDevice.tsx`, geprüft am 20.12.2026. Aktuelles master 06b5e8d1e83aa182386fe8eae8011b7a1efe90c0, letztes Release v2.20.19. Die Player-Änderungen aus #757 stehen weiterhin unter WORK IN PROGRESS. Dies ist eine eigene HA-Umsetzung ohne übernommenen VIS-2-Code, keine Behauptung vollständiger Original-/Pixelgleichheit.

**Prüfstand:** 531 Node-/220 Python-Tests erfolgreich, 53/1 im allgemeinen Lauf übersprungen; separater Chrome-Test in DE/EN/FR mit Editor/Runtime, alten Widgets, Aktualisierung reiner Attribute, typisierten Befehlen gegen lokale Testantworten, Gerätefähigkeitsverlust, unbekannten Werten, Fehler/Wiederholung, Grundriss-Popup, 96 × 72 und 390 × 844 sowie Hell-/Dunkel-Theme. Keine Geräteschaltungen. Frische Vollsicherung auf .193: 733,96 MB plus separate Projekt-/Optionssicherung. Live auf .193 / HA 2026.12.2 mit zehn eigenen Widgets und vier temporären Mediaplayer-Zuständen geprüft: Speichern/Neuladen, optionale Größen, unveränderte Altansicht, Grundriss-Popup sowie automatische Attributaktualisierung und Ausfall/Wiederverbindung erfolgreich. Alle Testwidgets nur lesend; ungültige Befehle serverseitig abgewiesen. Originalprojekt bytegenau, Optionen und Paketbestand erhalten; eigener Projekt-/Versionsverlauf exportiert und Testobjekte bereinigt. Keine Geräteschaltungen, kein Core-Neustart; .197 unverändert.


## Geräte hinzufügen

Das Set aufklappen, ein Widget auf die Editorfläche ziehen und in den Eigenschaften die HA-Entität auswählen. **Schalter, Dimmer, farbiges Licht, Thermostat und Messwert** stehen jeweils als **Kachel** und **Grundriss-Marker mit Popup** bereit: insgesamt zehn Einträge. Position und Größe sind frei einstellbar; dies ist kein automatisches responsives Raster. Die fünf Standard-CSS-Gruppen stehen zur Verfügung, neue optionale Gruppen bleiben deaktiviert. Widget-Sprache: DE/EN/FR, allgemeine Studio-Oberfläche: DE/EN.

![Geräte-Kacheln und Grundriss-Marker, lokale Demo](/images/grafik-visual-studio/devices-desktop-297.jpg)

| Widget | Quelle und Bedienung |
| --- | --- |
| Schalter | `switch`, `light` oder `input_boolean`; ein/aus |
| Dimmer | `light`; Helligkeit nur bei passender HA-Fähigkeit |
| Farbiges Licht | `light`; ein/aus, Helligkeit und RGB je nach unterstütztem Farbmodus |
| Thermostat | `climate`; einzelner Temperatursollwert innerhalb nativer Grenzen/Schrittweite |
| Messwert | Zustand und Einheit; ausschließlich lesend |

Die Runtime bietet nur von der Entität unterstützte Bedienelemente an. **Nur lesen** sperrt Schreibaktionen. Im Editor werden keine Geräte geschaltet; nicht verfügbare Entitäten sind deaktiviert. Die Serverprüfung bleibt aktiv. Eine angenommene Anfrage ist noch keine physische Gerätebestätigung. Für erweiterte Climate-Funktionen wie Temperaturbereiche weiterhin [Technic/Climate](./ha-quellen-climate) verwenden.

## Tablet-Rückkehr und Startseite

Unter **Einstellungen → Allgemein** aktualisiert **Zustände bei Tablet-Rückkehr aktualisieren** die HA-Werte beim Wiederanzeigen, bei Seitenwiederherstellung und nach erneuter Netzwerkverbindung. Die gesamte Seite wird dafür nicht neu geladen. Browser/Tablet dürfen ihre Timer im Hintergrund aussetzen; beim Zurückkehren wird dies berücksichtigt.

**Startseite nach Inaktivität** und **Inaktivitäts-Startseite** bestimmen Zeit und sichtbare Zielseite im aktuellen Projekt. **0 Sekunden = aus** und bleibt die Voreinstellung. Offene Dialoge, laufende Schreibaktionen und aktive Bearbeitung verschieben die automatische Navigation. Keine Kiosk- oder Zugriffsrechte werden verändert.

![Geräteansicht bei 1280 × 800, lokale Demo](/images/grafik-visual-studio/devices-tablet-297.jpg)

![Licht-Popup auf dem Tablet, lokale Demo](/images/grafik-visual-studio/devices-tablet-popup-297.jpg)

## Live-Werte in Überschriften

Rahmen- und Geräteüberschriften können optional einen HA-Zustand oder ein Attribut mit Nachkommastellen und Einheit anzeigen. Entität und gegebenenfalls Attribut in der entsprechenden Eigenschaftsgruppe wählen. Bestehende Überschriften bleiben erhalten; HA-Werte werden als Text eingefügt.

## Renderer und Paketfähigkeiten

Geräte, Wetter, Heizräume, Fensterübersicht, Vermieterbenachrichtigung, Technic-Statusliste und Material-Farbschemata laden ihre Renderer bei Bedarf. Gemeinsame Editor-Module bleiben normal geladen. Gleichzeitige Anforderungen verwenden denselben Ladevorgang.

Installierte Paketmanifeste werden alle **30 Sekunden** und bei Rückkehr geprüft. Änderungen aktualisieren die Palette ohne Neustart. Dies installiert keine angebotenen Katalog-Updates automatisch. Fehlerhafte Ersetzungen behalten den bisherigen Katalog; entfernte Definitionen bleiben für bereits offene Projekte im Speicher, aber stehen nicht mehr für neue Widgets in der Palette. Projekte werden nicht automatisch migriert. Siehe [Paketinstallation](./widget-pakete).

`optionalCapabilities` im Manifest ist ein freiwilliger Hinweis: `entity-state`, `history`, `light-color`, `climate`. Die Paketliste zeigt unterstützt/nicht unterstützt. Unbekannte Fähigkeiten erteilen keine Berechtigungen. Alte Manifeste bleiben gültig; tatsächliche Steuerung hängt weiterhin von HA und den jeweiligen Entitätsfähigkeiten ab.

![Paketimport mit zwei Widgets und Fähigkeitsanzeige auf dem Testsystem ARM (Pi 5)](/images/grafik-visual-studio/package-import-297.jpg)

## Prüfung und Grenzen

Am **8. November 2026** auf **[Testsystem ARM (Pi 5)](/sammlung/testsysteme#testsystem-arm) / HA 2026.11.0 / Raspberry Pi 5 ARM64** und **[Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) / HA 2026.10.4 / Proxmox amd64** geprüft: Projekt speichern/erneut laden, tatsächliches Schalten eines temporären HA-Helfers mit Rückmeldung sowie Inaktivitäts-Rückkehr. Auf dem Testsystem ARM (Pi 5) zusätzlich Marker-Dialog und manueller lokaler Paketimport 1.1.0 mit zwei Widgets und Fähigkeitsanzeige. Testpaket und Testhelfer danach entfernt; Inaktivität wieder auf 0 Sekunden. Studio bleibt auf beiden Systemen installiert, bestehende Projekte/Einstellungen erhalten.

Helligkeit, RGB und Thermostat wurden mit lokalen simulierten Entitäten geprüft. Die neuen Ansichten wurden im Desktop-Browser bei 1440 × 1000 und mit Tablet-Ansicht 1280 × 800 kontrolliert. Das bestätigt keinen Test auf echter Tablet-Hardware oder mit jedem Lampen-/Heizungstyp. 394 JavaScript- und 109 Python-Prüfungen bestanden; ergänzend 7 gezielte JavaScript- und 17 Paket-Python-Prüfungen. [Technischer Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/devices-tablet-0.1.297.md).

Eigenständige HA-Umsetzung ohne übernommenen VIS-2-Code oder -Grafiken. Web Components und ein responsiver Rastercontainer bleiben getrennte Folgevorhaben.
