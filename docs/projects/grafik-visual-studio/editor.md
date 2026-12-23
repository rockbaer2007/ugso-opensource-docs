---
title: Editor und Tastenkombinationen
---

# Editor und Tastenkombinationen

**Neuer Tageskosten-Prüfstand:** [Getrennte Kosten nach Stromausfall für den laufenden Tag bis 17 Uhr bestätigt](./energy#daily-cost-outage-323). Keine durchgehende Recorder-Verfügbarkeit und kein fertiger 24-Stunden-Abschluss behauptet; private Messwerte bleiben lokal.

**Ergänzender Energie-Prüfbericht:** [Zwei Stunden mit echten Zählern und zwei automatischen Stundenwechseln](./energy#multi-hour-check-323). Speichern und Neuladen geprüft; Tageskosten bei fehlender Abdeckung weiterhin unbekannt. Private Messwerte bleiben lokal.

## Material-Attribute richtig anzeigen – 0.1.323 {#material-attributes-323}

**0.1.323** behebt die gemeinsame Live-Abfrage für Material-Anzeigen mit ausdrücklich ausgewähltem HA-Attribut. Zuvor kam nur der Zustand an; ein vorhandenes Attribut konnte als „—“ erscheinen. Wähle die HA-Entität und trage im Attributfeld beispielsweise `elevation` oder `azimuth` für `sun.sun` ein. Ein leeres Attributfeld liest weiterhin den Zustand. Ein Attributwechsel aktualisiert die Editor-Vorschau sofort. Echte unbekannte oder fehlende Werte bleiben unbekannt und werden nicht durch null ersetzt.

Nur das gewählte Attribut wird angefordert, keine pauschale Attributübertragung. Das Studio-Update genügt; das Material-Paket 1.1.0, vorhandene Projekte, IDs, Einstellungen und Industrial-Gehäuse bleiben erhalten. [Release und ZIP 0.1.323](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.323).

**Prüfstand:** 555 Node- und 226 Python-Tests erfolgreich, 58/1 umgebungsbedingt übersprungen. Auf Pi .179 / HA 2026.12.3 nach Vollsicherung sieben eigene Widgets auf zwei Seiten geprüft: Zustand, Attribute, unbekannter Wert, Zeitstempel und Recorder-Leerfall. Sonnenhöhe −40,75° und Azimut 282,37° stimmten in Editor und Runtime mit einer unabhängigen HA-Abfrage überein. Wechsel `elevation` → `azimuth` → `elevation` sowie Speichern/Neuladen erfolgreich. Das leere Diagramm meldete korrekt keine Daten. Keine Geräte geschaltet; Originalprojekt, Optionen und acht Paketversionen erhalten, Testkopie wiederherstellbar bereinigt. Natürliche Wertänderungen wurden anschließend in den unten beschriebenen Dauerläufen bestätigt.

## Tablet-Rückkehr und Wiederverbindung geprüft {#tablet-return-323}

**Nachtrag 21.12.2026:** Auch am tatsächlichen Android-Tablet meldet der Nutzer Bildschirm aus/an, WLAN-Rückkehr und Energiesparen erfolgreich: Seite und aktuelle Werte erhalten, keine Fehlermeldung und kein manuelles Neuladen. [Vollständiger Prüfbericht mit Messgrenzen](./devices-tablet#android-tablet-323). Der folgende Abschnitt beschreibt die vorherige Browser-/Serverprüfung vom 20.12.2026.

Am **20.12.2026** auf Pi .179 / HA 2026.12.3 / Studio 0.1.323 nach Vollsicherung mit zehn eigenen lesenden Widgets auf zwei Seiten geprüft. Bei **1280 × 800, 800 × 1280, 1024 × 768 und 768 × 1024** passten nach abgeschlossener Layoutberechnung alle fünf sichtbaren Widgets ins Fenster; Seitenwechsel funktionierten.

Bei der Rückkehr zur offenen Runtime aktualisierten sich Uhr und Sonnenattribute, während die Detailseite erhalten blieb. Nur die Studio-App wurde kurz gestoppt: HA-Werte wurden unbekannt; nach dem App-Start kamen sie in derselben offenen Runtime ohne manuelles Neuladen zurück. Alle fünf projektweiten Dienste waren aktiv, keine isolierten Widgetfehler. 34 gezielte lokale Tests decken unter anderem gleichzeitige Rückkehrereignisse, Wiederholung nach Fehlern und simulierte Timerpausen ab.

Originalprojekt, Einstellungen und Paketversionen blieben erhalten; Testkopie und temporäre Browsergrößen wurden bereinigt. Keine Geräteaktion, HA-Zustands-/Statistikänderung oder Core-/Netzwerkneustart. **Grenze:** Browsergrößen und simulierte Rückkehr ersetzen keinen physischen Android-/iPadOS-Schlaf-, WLAN-Roaming-, Energiespar- oder Anmeldungstest. Der App-Stopp prüft Serverausfall, keinen WLAN-Ausfall. [Tablet-Bedienung](./devices-tablet#tablet-return-323).

## Stabilitätsberichte auf Pi .179 {#stability-pi179-323}

Zwei getrennte Dauerläufe am **21.12.2026**, jeweils mit frischer Vollsicherung, HA 2026.12.3 und Studio 0.1.323. Zehn eigene lesende Widgets auf zwei Seiten zeigten Sonnenzustand/-attribute, Backupstatus und Uhr. Die Runtime blieb während jedes Laufs ohne manuelles Neuladen offen.

| Prüfung | Zweistündiger Lauf | Zusätzlicher Nachtest |
| --- | --- | --- |
| Zeitraum, Europe/Berlin | 12:18:41–14:18:51 | 15:29:19–16:29:59 |
| Dauer | 2 Stunden 9 Sekunden | 1 Stunde 39 Sekunden |
| Vollständige App-Ressourcenproben | 128 | 111 |
| Durch Widget-IDs bestätigte Seitenwechsel | mindestens 122 | 112 |
| CPU der Studio-App | 0–1,9 % | 0–1,9 % |
| RAM der Studio-App | 28,41–29,62 MB | 28,62–29,39 MB |
| Erste/letzte vollständige RAM-Probe | 29,61 / 28,89 MB | 29,06 / 28,99 MB |

Live-Werte änderten sich automatisch: im ersten Lauf Sonnenhöhe 16,38° → 12,66° und Azimut 177,53° → 205,20°; im Nachtest 6,40° → −0,37° beziehungsweise 220,80° → 232,77°. Beide Uhren liefen weiter. Alle fünf Dienste waren bei den jeweiligen Diagnosekontrollen aktiv; keine isolierten Widgetfehler oder Studio-Konsolenwarnungen/-fehler beobachtet. Keine anhaltende Speicherzunahme oder reproduzierbarer App-Fehler im geprüften Umfang. Browser-Erweiterungsfehler und eine erfolgreich wiederholte Browser-Steueraktion wurden getrennt betrachtet.

Im Nachtest wurden zusätzlich **40 Pi-Systemproben ab Minute 41,46** gelesen: CPU **0–2 %**, RAM-Anzeige **1,7 GB / 8 GB**. Diese Werte betreffen den Pi; die Tabelle zeigt ausschließlich die Studio-App. Es sind **Stichproben**, keine lückenlose Spitzenmessung; größte Messlücke im Nachtest 377,749 Sekunden. Die erste noch leere RAM-Probe des Nachtests ist aus den 111 vollständigen Paaren ausgeschlossen.

Nach den Läufen blieben beide gespeicherten Testseiten und Bindungen beim Editor-Neuladen erhalten. Originalprojekt und Einstellungen erhalten, eigene Testkopien wiederherstellbar bereinigt. Keine Geräte geschaltet, HA-Zustände oder Statistiken geschrieben und keine App-/Core-/Netzwerkneustarts während der Dauerläufe. Kein App-Code-Fix oder neues ZIP für diese Prüfberichte nötig.

**Noch offen:** weitere Tablet-Geräte/Browser, iPadOS und längere Standby-/Roamingfälle sowie der Vergleich eines vollständig abgeschlossenen Abrechnungstags. Echte MQTT-Recorder-Kurven, erste native Zählerstatistik und getrennte Tarifzuordnungen sind inzwischen [gesondert geprüft](./energy#real-meter-check-323). Der [einzelne Android-Praxistest](./devices-tablet#android-tablet-323) ist separat dokumentiert. Die zehn Testwidgets belegen nicht alle Widgetoptionen oder viele parallele Clients. [Zweistündiger Quellbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/stability-pi179-20261221.md) · [Früherer Browser-Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/tablet-return-pi179.md).

## Sieben Paketupdates auf dem Pi geprüft {#package-catalog-sync}

Der [Widget-Katalog](https://visualstudio.ugso-software.de/?kind=widget&lang=de) wurde mit den vorhandenen neueren Originalpaketen abgeglichen:

| Paket | Vorher | Geprüfter Stand |
| --- | --- | --- |
| Calendar + | 0.1.1 | 0.1.2 |
| Printer | 0.1.1 | 0.1.2 |
| Energy | 0.1.0 | 0.1.1 |
| Solar | 0.1.3 | 0.1.4 |
| Industrie | 0.11.6 | 0.11.7 |
| Technic | 1.6.0 | 1.6.2 |
| Material Design | 1.0.1 | 1.1.0 |

Die ersten fünf Pakete übernehmen die Namen ohne UGSo-Präfix. Technic ergänzt Präfixe und Suffixe für Textzeilen; Material Design ergänzt unter anderem Eingabe-, Navigations- und Sprachoptionen. Bestehende Typen, Renderer, Standardwerte und Eigenschaftsfelder bleiben kompatibel. Wetter und Heizung bleibt bei 1.7.1. Die Katalogstände setzen konservativ Studio 0.1.322 voraus; die App selbst bleibt unverändert.

**Praxistest:** Auf Pi .179 / HA 2026.12.3 nach frischer Vollsicherung (233,69 MB) alle sieben Updates installiert. Ein eigenes älteres Testprojekt mit 94 Widgets aus acht Paketen und 15 Seiten wurde geöffnet, in allen Eigenschaftsbereichen geprüft, gespeichert, neu geladen und in der Runtime angezeigt. Keine isolierten Widgetfehler oder ungültigen SVG-Zahlen; HA-Dienste aktiv. Ungebundene Anzeigen zeigen bewusst keine echten Messdaten. Keine Geräte geschaltet; keine vollständige Prüfung aller Optionen und realen Gerätebindungen. Das Testprojekt wurde wiederherstellbar bereinigt, Originalprojekt und Einstellungen erhalten.

## Tatsächliche App-Version im Paketkatalog {#package-version-322}

Seit **0.1.322** vergleichen Widget- und Tool-Katalog die benötigte Studio-Version mit der tatsächlich laufenden App. Der alte feste Wert 0.1.260 entfällt. Kalender, Drucker und Solar werden bei ausreichend neuer Version korrekt behandelt; bereits installierte Pakete behalten ihren Status. Pakete für eine neuere Studio-Version bleiben gesperrt.

Die Version wird bei jedem Öffnen und über **Katalog aktualisieren** frisch aus dem vorhandenen `health`-Endpunkt gelesen. Bei fehlender, ungültiger oder nicht erreichbarer Versionsantwort zeigt der Katalog einen Hinweis in DE/EN/FR und bietet keine ungeprüfte Installation an. Nach Beheben der Verbindung erneut aktualisieren. Keine neue HA-Verbindung, keine automatische Installation oder Projektmigration. Projekte, Einstellungen, Paketdefinitionen und Industrial-Gehäuse bleiben erhalten.

[Update und ZIP 0.1.322](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.322).

**Geprüft:** 551 Node-/226 Python-Tests plus gesonderter Chrome-Test DE/EN/FR für beide Kataloge, zukünftige Versionen, Fehler und Wiederholung. Update auf Pi .179 / HA 2026.12.3 nach Vollsicherung (233,69 MB); Kataloge und Aktualisieren erfolgreich, Originalprojekt, Optionen und acht installierte Pakete erhalten. Keine Geräte geschaltet.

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


## Material-Darstellungsvorlagen {#material-presets-316}

Neu in **0.1.316**: Im Eigenschaftenreiter WIDGET eines kompatiblen Material-Widgets öffnet **Material-Darstellungsvorlagen** drei eigene UGSo-Vorlagen: Kompakt, Ausgewogen und Groß. Das vorhandene Material-Paket 1.1.0 bleibt unverändert. Keine automatische Projektmigration.

1. Ein oder mehrere Widgets der aktuellen Seite auswählen (Mehrfachauswahl mit Strg + Umschalt + Klick).
2. Vorlage wählen. Die schematische Vorschau zeigt das erste kompatible Widget mit lokalen Beispieldaten, aktuellen Material-/Classic-Farben und Seitenthema. Sie ist keine pixelgenaue Runtime-Vorschau; Stilvorlagen, CSS und dynamische Bindungen können das Ergebnis überlagern.
3. Die Tabelle zeigt für jedes betroffene Widget Eigenschaft, bisherigen und vorgeschlagenen Wert. Nur vorhandene numerische Optionen des installierten Pakets und bereits aktive Eigenschafts-/CSS-Gruppen werden berücksichtigt. Bei ausgeschalteter CSS-Schriftgruppe wird etwa fontSize nicht verändert.
4. Zum Ersetzen vorhandener Darstellungswerte die angezeigte Bestätigung aktivieren. Eine andere Vorlagenauswahl setzt die Bestätigung zurück. Ohne Bestätigung bleibt Übernehmen gesperrt.
5. Übernehmen ändert nur den Projektentwurf; anschließend normal speichern. Der gesamte Vorgang lässt sich mit einem Rückgängig-Schritt zurücknehmen. Abbrechen oder Escape ändert nichts. Zwischenzeitlich veränderte Widgets/Paketschemata werden zurückgewiesen.

**Erhalten:** Entitäts-IDs und Attribute, Aktionen, Inhalte, URLs, Farben, Design-/Theme-Auswahl, Einheiten, Wertebereiche, Positionen, Abmessungen, Stilzuweisungen und CSS-Gruppen bleiben unverändert. Je Familie werden nur Schrift-/Symbolgrößen, Eckenradien, Zeilenhöhen/-abstände oder Linienbreiten angeboten. Nicht unterstützte Typen, Dialoge, Versionsanzeige, Farbpaletten und Industrial-Gehäuse bleiben unberührt. Die Vorschau führt keine Aktionen, Bilder-/HTML-/Iframe-Ladevorgänge, HA-Abfragen oder Hintergrunddienste aus.

**Originalvergleich:** Erneut mit typhosj/Scrounger, Commit b40dd70bc47b17c65d5bc3b9b4139e4513a01ec7, abgeglichen. Der dortige Abschnitt zu Presets ist weiterhin WORK IN PROGRESS; dies ist eine eigene begrenzte HA-Umsetzung, kein behauptetes neues Originalrelease oder vollständiger Port.

**Prüfstand:** 523 Node-/216 Python-Tests erfolgreich, 52/1 im allgemeinen Lauf übersprungen; ein separater Chrome-Test prüft den vollständigen Editor in DE/EN/FR, mobile Breite, Abbrechen, Bestätigung, Rückgängig, Speichern/Neuladen und die 49 Paketdefinitionen mit drei Vorlagen. Keine Geräteschaltungen. Live auf .193 / HA 2026.12.2 mit 58 eigenen Testwidgets geprüft, darunter alle 49 Material-Pakettypen. Abbrechen, zurückgesetzte Bestätigung, Einzel-/Mehrfachänderung, ein exakter Undo-Schritt, Speichern/Neuladen, Idempotenz, DE/EN/FR und ausgeschaltete CSS-Schriftgruppe bestätigt. Vollsicherung 733,52 MB plus separate App-/Projektsicherung. Originalprojekt bytegenau, Optionen und Paketbestand erhalten; eigener Projekt-/Paket-/Versionsverlauf exportiert und eigene Testobjekte bereinigt. Keine Geräteschaltungen, keine HA-Helfer-/Statistikänderung, kein Core-Neustart. .197 unverändert.


## Gauges und Energy: Größen, Quellen und Einspeisung {#gauge-energy-variants-315}

Neu in **0.1.315**: gezielte Variantenprüfung aller zehn Gauges und acht Energy-Typen in vier Größen (96 × 72, 160 × 100, 240 × 240 und 480 × 320), insgesamt 72 lokale Browserfälle. Zusätzlich werden Quellen mit Attributen, automatische Einheitenumrechnung und originale HA-Verlaufs-IDs im vollständigen Editor geprüft. Keine Geräteschaltungen.

**Einspeisung:** Ohne separate Einspeisequelle bleibt die Netzquelle vorzeichenbehaftet: positiver Bezug, negative Einspeisung. Bei gewählter separater positiver Einspeisequelle wird nur der positive Bezugsanteil der Netzquelle verwendet und die Einspeisung einmal abgezogen. Beispiel: Netz −200 W plus separate Einspeisung 200 W ergeben −200 W, nicht −400 W. Ist die gewählte Einspeisequelle unbekannt, bleibt die Netzbilanz unbekannt; echte Null bleibt Null. Verteilung und Autarkie nutzen dieselbe Berechnung.

**Quellen und Einheiten:** Energy wertet Attribute und Umrechnungen selbst aus. Anzeige und Recorder-Anfragen behalten originale Entitäts-IDs statt browserinterner Hilfs-IDs. 2000 W werden bei aktivierter Umrechnung nach kW einmal zu 2 kW. Auch Zweitwerte an Verteilungsknoten berücksichtigen die Quellenoptionen. Unvereinbare Einheiten bleiben unbekannt. Keine Entitäten oder Statistiken werden umbenannt oder migriert; das vorhandene Energy-Paket bleibt verwendbar.

**Kleine Karten:** Energy-Wertzeilen umbrechen innerhalb ihrer Karte; Bedienelemente bleiben auf die Kartenbreite begrenzt. Bei sehr kleinen Karten kann vertikales Scrollen nötig sein. Gauges behalten ihre SVG-Proportionen und gespeicherten Werte, Beschriftungen, Farben und Präzision. Kleine Anzeigen sind kein Ersatz für ausreichend große, gut lesbare Ansichten. Industrial-Gehäuse bleiben unverändert.

**Prüfstand:** 517 Node- und 216 Python-Tests sowie zwei zusätzliche Chrome-Tests erfolgreich. Die allgemeinen Läufe überspringen 51/1 Tests; die neuen Browsertests werden separat ausgeführt. Vollsicherung auf .193: 733,23 MB plus separate App-/Projektsicherung. Die Energy-Fehler wurden zunächst in 0.1.314 mit 39 eigenen Widgets reproduziert; zehn kleine Gauges zeigten dabei keine ungültige Geometrie. Abschlusstest siehe unten.


**Live-Test .193 / HA 2026.12.2:** 0.1.315 installiert und gestartet. Alle 39 eigenen Widgets auf drei Seiten geprüft: zehn kleine und zehn normale Gauges sowie 19 Energy-Varianten. Separate Einspeisung −200 W statt −400 W, unbekannte Quelle ohne falsche Null/Anteile und 2000-W-Attribut als 2 kW bestätigt. Batterie: 60 %, 2 kW, 6 kWh, zwei Stunden; Preisdiagramm mit 24 eigenen Testpreisen einschließlich negativem Preis. Automatische Änderung auf 110 kWh ergab 33 statt 30 EUR; kein manueller Neuabruf. Gauges mit Null, 500, unbekannt und wieder 37,5 ohne ungültige Geometrie; schmale Karten ohne horizontalen Überlauf. Eigene Recorder-Attributabfrage mit originaler Entitäts-ID bestätigt; fehlende historische Ausgangswerte bleiben unbekannt. Originalprojekte bytegenau, Optionen und Paketbestand erhalten. Eigenes Projekt samt Paket/Verlauf exportiert und wiederherstellbar gelöscht, eigenes Energy-Testpaket sowie zehn künstliche Sensorzustände entfernt. Eine gemeinsame HA-Verbindung bleibt bereit. Keine Geräteschaltungen, keine Statistikmigration und kein Core-Neustart.

## Interaktiv: Effekte, Themes und Uhren {#interactive-design-314}

Neu in **0.1.314**: Die Interaktiv-Palette enthält nun 14 Widgets, darunter **Effects**, **Digital Clock** und **Flip Clock**. Digital- und Flip-Uhr sind auch als Inhalt des Universal Elements verfügbar. Sekunden, 12-Stunden-Format, Zeitzone (leer: Browser), Text- und Ziffernfeldfarbe sind einstellbar. Eine ungültige Zeitzone zeigt einen Gedankenstrich. Die Uhren nutzen den vorhandenen gemeinsamen Sekundentakt und benötigen keine HA-Entität.

**Effekte:** Schnee, Regen, Konfetti, Blasen, Sterne, Matrix, Polarlicht und Farbverlauf. Ein eigenes Effektwidget oder die ausdrücklich aktivierte Gruppe **Effekte** eines Interaktiv-Widgets verwenden. Anzahl (höchstens 48), Farbe und Dauer sind begrenzt. Eine optionale Effekt-Entität schaltet die Darstellung bei `on`, `true` oder `1` ein; aus, unbekannt und nicht verfügbar bleiben inaktiv. Die Entität wird ausschließlich gelesen.

**Animierter Rahmen:** Die zusätzliche Gruppe ist zunächst aus. Nach Aktivierung zwischen Pulsieren, Farbzyklus und laufenden Strichen wählen; Farbe, Breite und Dauer einstellen. Effekte und Rahmen fangen keine Klicks ab. Animationen pausieren im Editor und in ausgeblendeten Tabs; reduzierte Bewegung wird berücksichtigt. Die Flip-Uhr animiert nur geänderte Ziffern.

**Themes:** Unter den projektweiten Stilvorlagen **Theme-Vorlage hinzufügen** wählen: Graphit, Hell, Ozean, Wald oder Hoher Kontrast. Jede Auswahl erstellt eine eigene, bearbeitbare Kopie. Erst Übernehmen ändert den Projektentwurf; anschließend speichern und bei Bedarf als Projektstandard zuweisen. Lokale Ausnahmen, vorhandene Werte und Industrial-Gehäuse bleiben erhalten. Projektpakete und Versionsverlauf enthalten die Stilvorlagen.

Dies ist eine eigene HA-Anpassung mit acht begrenzten CSS-Effekten und fünf Stilvorlagen, keine vollständige Portierung der Inventwo-Effekt-/Themeverwaltung oder ein Import ihrer ioBroker-Datenpunkte. Inspiration: [Inventwo 3.4.2](https://github.com/inventwo/ioBroker.vis-2-widgets-inventwo/tree/7b3ae20f9deb210c69d15854d3d4a57ceb5b42da). Neue optionale Gruppen bleiben bei bestehenden Widgets deaktiviert.

**Prüfstand:** 513 Node- und 216 Python-Tests erfolgreich, zusätzlich zwei isolierte Chrome-Tests einschließlich vollständigem Editor/Runtime, gemeinsamer Uhraktualisierung, Effektgrenzen, Mitternacht und Theme-Entwürfen. In den allgemeinen Läufen 49/1 Tests übersprungen; die zwei neuen Browsertests separat ausgeführt. Vollsicherung auf .193: 733,11 MB; separate App-/Projektsicherung vorhanden. Live-Test siehe unten. Keine Geräteschaltungen.


**Live-Test .193 / HA 2026.12.2:** 0.1.314 installiert und gestartet. 16 eigene Testwidgets: acht Effekte, drei Rahmenarten, Digital-/Flip-Uhren und Universal-Inhalt. Gemeinsamer Uhrtakt, ungültige Zeitzone, automatische Effektsteuerung über eine künstliche Entität (an → aus → an), pausierte Editoranimationen und klickdurchlässige Rahmen bestätigt. Zwei getrennte Ozean-Kopien gespeichert, allen eigenen Widgets zugewiesen und nach Neuladen geprüft; Eigenschaften in DE/EN/FR geprüft und die Widget-Sprachzuordnung korrigiert. Originalprojekte bytegenau sowie App-Optionen/Paketbestand erhalten. Eigenes Projekt mit Versionsverlauf exportiert und wiederherstellbar gelöscht, künstliche Entität entfernt. Eine gemeinsame HA-Verbindung bleibt bereit. Keine Geräteschaltungen und kein Core-Neustart. ZIP und Dokumentation sind für die Veröffentlichung freigegeben.

## Technic-Textzeilen, Material-Texteingaben und Gauge-Details {#widget-details-313}

Neu in **0.1.313**: Technic **1.6.2** ergänzt den Werttyp `text` in Raum und Statusliste. Text-Präfix und Text-Suffix werden unverändert angefügt; Zahlenfolgen wie `00123`, Leerzeichen und Sonderzeichen bleiben Text. `unknown`/`unavailable` bleiben unbekannt. Bool-Zeilen erkennen ON/OFF auch in Großschreibung. Bisherige Felder, Standardwerte und Reihenfolgen sind beim Paketupdate erhalten; neue Felder werden angehängt. Bereits installierte Technic-Pakete bei Bedarf zusätzlich über die Paketverwaltung aktualisieren.

Bei Material bestimmt die Zielentität den Datentyp. `input_text`/`text` behalten Zeichenfolgen auch bei gewählter Zahlentastatur; es wird kein `00123` zu `123` oder `1e3` zu `1000`. Zahlenziele akzeptieren weiterhin Dezimalzahlen und echte Null, leere Eingaben werden nicht zu Null. Browservalidierung und serverseitige Textlängenprüfung bleiben wirksam. Schreibschutz und Berechtigungen bleiben erhalten. Das externe Material-Paket benötigt dafür keine neue Version.

Gauges erhalten die zunächst deaktivierte Gruppe **Beschriftungsdetails**. Nach Aktivierung sind Bezeichnungsfarbe, mehrzeilige Bezeichnung, bei Instrumenten mit Haupteinheit eine eigene Einheitsfarbe und bei numerischen Skalen separate Skalen-Nachkommastellen verfügbar. Unpassende Optionen erscheinen nicht. Wert-Nachkommastellen bleiben getrennt. Ring-Bezeichnungen unterstützen bis zu fünf SVG-Textzeilen. Ohne Aktivierung bleibt die bisherige Darstellung unverändert; Industrial-Gehäuse bleiben unverändert.

**Prüfstand:** 508 Node-Tests und 216 Python-Tests erfolgreich, zusätzlich ein isolierter Test im echten Chrome-Browser. 47/1 Tests in den allgemeinen Läufen übersprungen; der neue Browsertest wurde separat ausgeführt. Live-Test siehe unten. Keine Geräteschaltung in lokalen Tests.


**Live-Test:** 0.1.313 nach Vollsicherung (732,94 MB) auf .193 / HA 2026.12.2 aktualisiert und gestartet. Eigenes Projekt mit Raum, Statusliste, Material-Eingabe und zwei Vergleichs-Gauges geprüft: `00123` und `1e3` über die echte HA-Texthelfer-Aktion unverändert geschrieben und automatisch in beiden Technic-Anzeigen aktualisiert; ON erkannt. Eigene Einheitsfarbe, mehrzeiliger Text und separate Skalenpräzision bestätigt, deaktivierte Gruppe unverändert. Editor-Optionen und Speicherung geprüft, keine JS-Konsolenfehler. Originalprojekt bytegleich, Optionen/Startschalter erhalten, zwei Testpakete entfernt und Projekt exportiert/wiederherstellbar entfernt. Eine gemeinsame HA-Verbindung; keine Geräteschaltung, kein Core-Neustart. Leere/ungültige Zahlen, Textlängen und weitere Eingabevarianten lokal geprüft; keine vollständige Prüfung aller Widgetoptionen.

## Widget-Fehlerisolierung und projektweite Dienste {#runtime-health}

### Widget-Fehlerisolierung

Ein Fehler bei Initialisierung, Eigenschaftsbindungen oder Darstellung eines Widgets unterbricht die übrigen Widgets nicht. Stattdessen erscheint eine kompakte Fehlerkachel mit Name und **Erneut versuchen**. Die gespeicherten Widget-Daten werden nicht gelöscht oder durch die Kachel ersetzt. Auch ein nicht installiertes Widget-Paket blockiert weder Auswahl noch Projektexport. Unbekannte Widget-Felder bleiben beim Speichern erhalten.

Ein unverändert fehlerhaftes Widget wird bis zum manuellen Wiederholen oder einer Änderung seiner Konfiguration nicht immer wieder gerendert. Die Fehlerliste hält höchstens 100 Einträge im Arbeitsspeicher. Rohfehler, Stapelspuren und HA-Werte erscheinen dort nicht. Andere Widgets lassen sich weiterhin bedienen. Fehler in einzelnen hostgesteuerten Uhren werden ebenfalls getrennt behandelt.

### Projektweite Hintergrunddienste

**Runtime-Diagnose** zeigt isolierte Fehler und den Status der gemeinsamen HA-Live-Verbindung, des Wiederherstellungs-Takts, der Uhren und in der Runtime des Tablet-Lebenszyklus. Der Knopf steht in der Runtime unten links, im Editor bei der Statuszeile. Ein angehaltener Dienst lässt sich einzeln erneut starten.

Die vertrauenswürdigen Host-Dienste starten je geöffnetem Projekt und Browser genau einmal. Ein Seitenwechsel oder Widget-Neuzeichnen startet sie nicht neu. Beim Projektwechsel oder Schließen werden ihre Listener, Anfragen und Timer beendet; verspätete Rückmeldungen alter Dienstinstanzen werden verworfen. Ein fehlerhafter Dienst wird angehalten, andere laufen weiter. Der HA-Server behält seine bereits vorhandene gemeinsame Verbindung; es entsteht keine neue HA-Verbindung pro Widget.

Das sind **browsergebundene Dienste**, keine ständig laufenden serverseitigen Automationen: geschlossene Browser führen nichts aus, schlafende Tablets können Timer und Netzwerk pausieren. Widgets bleiben deklarativ; Pakete dürfen keine eigenen Skripte oder Dienste nachladen. Es werden keine neuen Geräteaktionen, Schreibrechte oder automatischen Wiederholungen von Schaltbefehlen aktiviert. Projekte, Optionen, IDs, Statistikdaten und Industrial-Gehäuse bleiben erhalten. Die optionale HA-Integration aus 0.1.311 benötigt für dieses Update keine Änderung.

### Prüfstand

**Prüfstand:** 500 Node- und 216 Python-Tests erfolgreich, 46/1 übersprungen. Produktionscontainer 0.1.312 auf .193 / HA 2026.12.2 nach Sicherung aller Inhalte (729,22 MB) und separater App-/Optionssicherung aktualisiert und gestartet. 192 Typen in 14 Sets mit sicheren Standardwerten geladen, ohne Geräteschaltung. Zwei absichtliche Fehler bleiben getrennt von gesundem Text und Live-Sensor; manuelle Wiederholung, Seitenwechsel, automatisch aktualisierter Wert 21,5 → 42,7, Editor-Auswahl/Speichern und DE/EN/FR-Diagnosen geprüft. Nach Korrektur des eigenen Projekts und Neuladen keine isolierten Fehler, alle Dienste aktiv und keine JS-Konsolenfehler. Gemeinsame HA-Verbindung blieb bei einer Verbindung. Originalprojekt bytegleich, Optionen/Startschalter und ursprünglicher leerer Paketbestand erhalten. Eigenes Projekt mit acht Paketabhängigkeiten exportiert und wiederherstellbar entfernt, Historie geprüft, acht temporäre Pakete und künstliche Testentität entfernt. Rechte und Fernsteuerungsfreigaben nicht aktiviert, Core nicht neu gestartet und .197 nicht berührt. Asynchrone Dienstfehler/Einzelneustart/Ressourcenfreigabe in lokalen Regressionen simuliert; keine physische Tablet-Schlafprüfung, keine vollständige Prüfung aller Optionen/Geräte oder Pixelgleichheit.

### Aktueller Widget-Abgleich

Der [Prüfbericht vom 19.12.2026](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/vis2-widget-review-2026-12-19.md) hält die Originalstände von VIS-2, Material Design (typhosj), Technic, Energy und Wetter/Heizung fest. Offen sind unter anderem Technic-Textzeilen, Material-Tastatur/Vorlagen, Player-Optionen und Raumauswahl. Entwicklungseinträge werden von Releases getrennt. 192 Typen in 14 Studio-Sets wurden lokal mit sicheren Standardwerten geladen, ohne Geräteschaltung. Keine Behauptung vollständiger Originalgleichheit oder Prüfung aller Optionen.

## Runtime-/Tablet-Fernsteuerung aus HA {#runtime-remote}

Studio **0.1.311** ergänzt vier HA-Fernbefehle für die Runtime. App-Freigabe und browserlokale Zustimmung sind zunächst aus. Bestehende Projekte, Optionen, IDs, Statistiken und Industrial-Gehäuse bleiben erhalten. Die Befehle ändern keine Projektdateien.

### Einrichten

1. Vor dem Update eine vollständige HA-Sicherung einschließlich Studio erstellen. App aktualisieren. Die optionale Integration aus `grafik-runtime-ha-integration-0.1.311.zip` nach `/config/custom_components/` entpacken; der Ordner muss anschließend `/config/custom_components/ha_grafik_visual_studio/` heißen. Vorhandene Integrationsdateien zuvor sichern und mit der neuen Version ersetzen. HA-Konfiguration prüfen und Core neu starten. Die Integration gehört zur UGSo-App, sie ist kein Bestandteil von HA Core.
2. Unter **Einstellungen → Geräte & Dienste → Integration hinzufügen → HA Grafik Visual Studio Panels** einmal einrichten. Ein vorhandener YAML-Eintrag `ha_grafik_visual_studio:` funktioniert weiter; in diesem Fall keine zusätzliche Einrichtung nötig. Die Integration ergänzt die bisherigen Admin-Seiten und die HA-Aktion `ha_grafik_visual_studio.runtime_command`.
3. Im Studio-Editor über vertrauenswürdigen HA-Ingress als aktiver HA-Administrator **Runtime-Fernsteuerung** öffnen und die App-Freigabe speichern. Der Dialog folgt der Widget-Sprache DE/EN/FR. Diese Freigabe ist unabhängig von der optionalen Rechteverwaltung aus 0.1.310; auch bei ausgeschalteten Projektrechten benötigt Fernsteuerung eine echte Ingress-Identität.
4. Die eigenständige Runtime im gewünschten Browser öffnen oder nach Aktivierung neu laden. Unten rechts **Runtime-Fernsteuerung** wählen, einen Namen vergeben und **Diesen Browser fernsteuern lassen** speichern. Zustimmung gilt browserlokal; jeder Tab hat eine eigene Ziel-ID. Ein Editor, Inline-Runtime oder eingebetteter Tab meldet sich nicht als Empfänger an.
5. Den YAML-Vorschlag aus dem Browserdialog oder der aktiven Browserliste in eine HA-Automation übernehmen. Studio-ID, Projekt-ID, Browser-ID und Seiten-ID exakt aus dem Dialog kopieren. Eine Studio-ID gehört zur konkreten App-Installation und wird nicht mit Projektpaketen exportiert. `browser_id: all` adressiert alle aktuell freigegebenen Browser des angegebenen Projekts.

```yaml
actions:
  - action: ha_grafik_visual_studio.runtime_command
    data:
      studio_id: "STUDIO_ID_AUS_DIALOG"
      project_id: "main"
      browser_id: "BROWSER_ID_AUS_DIALOG"
      command: show_page
      page_id: "SEITEN_ID_AUS_DIALOG"
```

Die Großbuchstaben sind Platzhalter und müssen vor Ausführung ersetzt werden.

| `command` | Zusätzliche Angaben | Wirkung |
| --- | --- | --- |
| `show_page` | `page_id` | Gespeicherte sichtbare Seite innerhalb desselben Projekts anzeigen; aktuelle Seitenrechte gelten zusätzlich |
| `refresh` | Keine | HA-Werte über die gemeinsame Verbindung neu lesen |
| `reload` | Keine | Runtime nach Quittierung neu laden; die aktuell angezeigte Seite beibehalten, keine Projektdatei speichern |
| `message` | `message`, optional `duration: 5` | Reinen Text einblenden, 1–500 Zeichen, 3–30 Sekunden; kein HTML |

Die HA-Aktion ist HA-Administratoren und systemseitigen Automationen vorbehalten. Sie versendet ein natives HA-Ereignis über die vorhandene gemeinsame HA-Verbindung. Ein erfolgreicher HA-Aktionsaufruf bestätigt **den Versand, nicht die Ausführung auf dem Tablet**. Im Studio-Dialog die Ergebnisliste aktualisieren: `applied` bedeutet ausgeführt beziehungsweise bei `reload` zum Neuladen angenommen; `busy`, `hidden`, `denied`, `expired` und `failed` zeigen verworfene/fehlgeschlagene Befehle. Für mehrere Befehle genügend Abstand lassen und Quittungen prüfen; ein offener Befehl wird nicht ersetzt oder automatisch wiederholt.

### Grenzen und Rücknahme

Nur sichtbare, verbundene und freigegebene Runtime-Fenster reagieren. Ein HA-Ereignis verfällt spätestens zehn Sekunden nach Erzeugung. Keine dauerhafte Warteschlange: offline, nach Wiederverbindung, bei Server-Neustart oder entzogenen Rechten werden alte Befehle nicht nachgeholt. Offene Dialoge, laufende Schreibvorgänge und erfasste Drag-/Bedienvorgänge blockieren die Ausführung. Änderungen an Rechten gelten bei der nächsten Anfrage. Bis zu 32 aktive Browser, kurzlebige Sitzungstoken nur im Arbeitsspeicher; die Admin-Liste zeigt keine Token und keine Meldungstexte im Ergebnisverlauf.

Dies schaltet keinen Bildschirm ein, entsperrt kein Tablet und setzt keine Helligkeit. Ein schlafender Browser muss durch Betriebssystem/Companion/Kiosk-Software aufgeweckt werden; deren Einbindung ist nicht Bestandteil dieser Version. Standalone ohne authentifizierten HA-Ingress erhält keine neue Anmeldung. Zum Abschalten die Zustimmung im Browser entfernen und die App-Freigabe ausschalten. Die Freigabe liegt getrennt von Projekten in `/data/runtime-control.json`, frühere Konfigurationen in `/data/runtime-control-history/`; Projektimporte aktivieren sie nicht.

**Prüfstand:** 490 Node- und 216 Python-Tests erfolgreich (46/1 übersprungen). Live 0.1.311 auf .193 / HA 2026.12.2 nach Vollbackup (728,26 MB) und separater App-/Optionssicherung installiert und gestartet. Optionale Integration per UI eingerichtet, native HA-Aktion sowie Seitenwechsel, Datenaktualisierung, Neuladen auf aktueller Seite und Klartextmeldung mit vier `applied`-Quittungen geprüft. Offener Dialog ergab `busy`; Editor blieb auf seiner Seite. App- und Browser-Freigabe danach ausgeschaltet, keine aktiven Browser; DE/EN/FR geprüft. Native HA-Editor-Seite nach Korrektur des App-Detailabrufs, versioniertem Modul/Element und Schutz vor Doppelregistrierung fehlerfrei. Sechs direkte/gefälschte API-Anfragen mit 403 verweigert. Originalprojekt bytegleich, Optionen/Startschalter und Paketbestand unverändert; Testprojekt wiederherstellbar entfernt, Export und Historie geprüft, HA-Verbindung nach Core-Neustarts bereit. Keine Geräte geschaltet oder Statistiken geändert. Nicht-Admin-, Ablauf-, Offline- und Rechteentzugfälle lokal simuliert; keine physische Tablet-Schlaf-/Weckprüfung. Finaler Runtime-/Panel-Test ohne JS-Konsolenfehler. Produktionscontainer auf .193 erfolgreich gebaut; Docker Desktop lokal ausgeschaltet.

## Serverseitige Zugriffsrechte {#access-rights}

**Studio 0.1.310** ergänzt eine zunächst ausgeschaltete Rechteverwaltung in DE/EN/FR. Bestehende Projekte, Einstellungen und Industrial-Gehäuse bleiben erhalten. Die Rechte liegen in der App-Datei `access-rights.json` unter `/data`, getrennt von Projektdateien und ZIP-Importen. **Ohne Aktivierung bleibt der bisherige Zugriff bestehen.**

### Rechte einrichten

1. Studio über Home-Assistant-Ingress als aktiver HA-Administrator öffnen. **Zugriffsrechte** in der oberen Menüleiste wählen. Der Dialog folgt der **Widget-Sprache** DE/EN/FR. Nur HA-Administratoren können Regeln sehen oder speichern; sie behalten immer ihren Verwaltungszugriff.
2. **Regel hinzufügen**: Projekt, **Alle Seiten / Projektregel**, HA-Benutzer oder Gruppe und Berechtigung wählen. Ohne passende Projektregel gibt es bei eingeschaltetem Schutz keinen Zugriff.
3. Optional für dieselbe Person oder Gruppe eine bestimmte Seite auswählen. Eine Seitenregel kann die Projektrechte nur weiter einschränken. Ohne Seitenregel werden die Projektrechte geerbt. Eigene Tab-Seiten gehören zur übergeordneten Projektseite.
4. Bei Bedienrechten die **freigegebenen Bedienziele** als vollständige Entitäts-IDs, eine je Zeile, eintragen. Das Ziel muss zusätzlich auf der gespeicherten Seite vorkommen. Bei einer ausdrücklichen Seitenregel muss es sowohl in der Projektregel als auch in der Seitenregel freigegeben sein. Eine leere Zielliste erlaubt keine HA-Schaltaktion.
5. Regeln zuerst prüfen, dann **Serverseitige Rechte aktivieren** und **Rechte speichern**. Rechte gelten unmittelbar für neue API-Anfragen; bereits laufende Anfragen werden nicht zurückgerufen. Bereits geöffnete Browser anschließend neu laden, damit auch die Oberfläche die neue Rolle zeigt.

| Berechtigung | Wirkung |
| --- | --- |
| Kein Zugriff | Projekt oder Seite sperren |
| Anzeigen | Freigegebene Seiten und ihre zugeordneten HA-Quellen lesen |
| Anzeigen und Bedienen | Zusätzlich native Aktionen für ausdrücklich freigegebene Ziele |
| Anzeigen, Bedienen und Bearbeiten | Zusätzlich erlaubte Seiten speichern; Bedienziele bleiben erforderlich |

Persönliche Regeln ersetzen Gruppenregeln innerhalb desselben Geltungsbereichs. Bei mehreren passenden Gruppenregeln gewinnt eine ausdrückliche Sperre; sonst gilt die höchste Rolle mit den vereinigten Bedienzielen. Die Rechte und Ziellisten einer ausdrücklichen Seitenregel werden mit denen der Projektregel geschnitten. Bis zu 500 eindeutige Regeln und 200 Zielentitäten je Regel; keine Platzhalter. Die bisherige Projekteinstellung `public`, Sichtbarkeitsregeln und ausgeblendete Schaltflächen ersetzen diese Serverprüfung nicht.

### Was der Server prüft

- Benutzer-ID nur vom vertrauenswürdigen Supervisor-Ingress übernehmen und gegen aktive HA-Benutzer prüfen. Ein frei gesetzter `X-Remote-User-Id`-Header aus einem direkten Container-/Netzwerkaufruf reicht nicht aus.
- Projektliste und Projektinhalt filtern. Verweigerte Seiten werden gar nicht an den Browser übertragen. Live-Zustände, Quellenattribute, Kalender, Wetter und historische Abfragen auf Quellen der erlaubten Seiten begrenzen; Entitäts-/Aktionsauswahl ebenfalls filtern.
- Bei teilweise freigegebenen Projekten nur Änderungen an bearbeitbaren Seiten übernehmen. Andere Seiten und globale Metadaten unter Projektsperre erhalten. Neue Seiten, Umordnung und globale Projekteinstellungen verlangen Editorrechte auf allen Seiten. Speicherkonflikte über die bestehende Projektrevision erkennen.
- Projektpakete und Versionen verlangen Editorrechte auf allen betroffenen Seiten. Historische Seitenrechte werden zusätzlich geprüft. Globale Entitätsverwendungssuche, Dateien, Pakete, Projektanlage/-umbenennung/-löschung, Import und Benachrichtigungsversand bleiben im geschützten Betrieb HA-Administratoren vorbehalten.
- Alle nativen Bedien-APIs vor dem HA-Aufruf prüfen. Szenen-/Skript-/Tasteraktionen müssen unverändert in einer aktiven, nicht schreibgeschützten Widget-Aktion der erlaubten Seite gespeichert sein. Entfernte Bestätigungen oder geänderte Skriptvariablen werden abgelehnt. Die bisherigen Werte-, Fähigkeits- und Bestätigungsprüfungen bleiben wirksam; keine automatische Wiederholung.

### Sicherung, Wiederherstellung und Grenzen

Regeln werden revisionsgesichert und atomar gespeichert; vorherige Fassungen liegen in `/data/access-history`. Bei einer beschädigten Rechte-Datei oder nicht verfügbarer HA-Benutzerprüfung wird der geschützte Zugriff verweigert, statt auf offene Rechte zurückzufallen. Eine beschädigte Datei aus einer geprüften App-/Vollsicherung oder der letzten gültigen Fassung wiederherstellen. Nicht unbedacht entfernen: Eine fehlende Datei bedeutet den ursprünglichen, ausgeschalteten Modus. Projekte importieren keine Benutzerrechte; diese nach einem Umzug ausdrücklich neu einrichten.

Der Schutz betrifft Studio-Projektinhalte und serverseitige Studio-APIs. Er schützt weder öffentliche HA-`/local`-Medien noch externe Webseiten, eingebettete URLs oder vom Browser direkt aufgerufene HTTP-Ziele. Er ersetzt keine HA-eigenen Benutzerrechte, Netzwerksicherung oder Gerätesicherheit. Freigegebene Studio-Daten werden über die gemeinsame Supervisor-Verbindung gelesen; die Studio-Regeln sind deshalb bewusst und unabhängig von rein optischen HA-Einschränkungen zu vergeben. Standalone/Docker hat hierdurch keine neue Benutzeranmeldung: Ohne vertrauenswürdigen HA-Ingress ist bei eingeschaltetem Schutz kein Benutzerzugriff möglich. HA-Tokens bleiben serverseitig.


Ältere Einzeloberflächen-Projekte mit `schemaVersion: 1` zuerst als HA-Administrator öffnen und im aktuellen Seitenformat speichern, bevor sie für andere Benutzer unter aktivem Schutz freigegeben werden. Im ausgeschalteten Modus bleiben sie unverändert nutzbar.

Prüfstand: **482 Node- und 197 Python-Tests erfolgreich** (46/1 übersprungen). Live 0.1.310 auf .193 / HA 2026.12.2 nach Voll- und App-/Optionssicherung installiert und gestartet. Reale HA-Ingress-Admin-Erkennung, zunächst ausgeschaltete Rechte, zwei Regeln für ein eigenes zweitseitiges Testprojekt, Ziel-ID, Speicherung/Neuladen und DE/EN/FR geprüft. Bei aktiviertem Schutz wurden sechs direkte Anfragen für Projekt, gefälschte Benutzer-ID, Rechteverwaltung, Speicherung, Schaltaktion und Export mit 403 verweigert; der echte HA-Administrator blieb zugriffsberechtigt. Anschließend ausgeschaltete Rechteverwaltung ohne Regeln wiederhergestellt und nach Neuladen geprüft. Originalprojekt bytegleich, Optionen/Startschalter und Paketbestand unverändert; Testprojekt wiederherstellbar entfernt, Export und Versionsverlauf geprüft, gemeinsame HA-Verbindung bereit, keine JS-Konsolenfehler. Positive Nicht-Admin-Rollen, Teilseiten-Speicherung, Vererbung und manipulierter Aktionsinhalt sind lokal mit simulierten Identitäten/HA-Antworten geprüft, nicht mit einem echten Nicht-Admin-Login auf .193. Keine realen Geräte geschaltet und keine Statistiken geändert. Der Supervisor hat den Produktionscontainer erfolgreich gebaut und gestartet; Docker Desktop auf dem PC war ausgeschaltet.

## Projektweite Stilvorlagen und lokale Ausnahmen {#project-styles}

**Studio 0.1.309** ergänzt benannte Stilvorlagen in DE/EN/FR. Bestehende Widgets behalten ihr Aussehen, bis ihnen ausdrücklich eine Vorlage zugewiesen wird. Industrial-Gehäuse und unsichtbare Verbindungen/Konverter sind ausgeschlossen.

1. Im Eigenschaftenbereich **CSS → Projektweite Stilvorlagen** öffnen; ein ausgewähltes Widget ist dafür nicht erforderlich.
2. Vorlage neu anlegen, duplizieren oder benennen. Nur angekreuzte Felder werden vererbt. **Einzelwerte übernehmen** liest die gespeicherten gemeinsamen Darstellungswerte des ausgewählten geeigneten Widgets.
3. Optional einen **Projektstandard** wählen. **Nur Vorlagen bearbeiten** verändert keine Zuweisungen. Alternativ ausdrücklich den Projektstandard den ausgewählten oder allen geeigneten Widgets auf allen Projektseiten zuweisen, einschließlich eigener Tab-Seiten. Vorhandene lokale Ausnahmen bleiben dabei erhalten.
4. Unter **WIDGET → Stilvorlage und lokale Ausnahmen** entweder dem Projektstandard folgen oder eine eigene Vorlage wählen. Pro Feld stehen **Vorlage**, **Ursprünglicher Einzelwert** und **Lokaler Wert** zur Verfügung. Auch `0` bei Radius, Innenabstand und Rahmenbreite ist ein gültiger lokaler Wert.
5. **Übernehmen** ändert zunächst den Projektentwurf; anschließend **Speichern**. Abbrechen verwirft den Dialogentwurf. Rückgängig/Wiederholen und Projektversionen erfassen die Änderungen.

Die Reihenfolge lautet: gespeicherte Einzelwerte → zugewiesene Vorlage → lokale Ausnahmen → aktive dynamische Eigenschaftsbindungen in der Runtime. **Ursprünglicher Einzelwert** unterdrückt die Vorlage für dieses Feld und verwendet den weiterhin gespeicherten Widgetwert. Eine Änderung am Projektstandard betrifft nur Widgets, die ihm folgen; direkt gewählte Vorlagen bleiben unabhängig. Deaktivierte oder fehlende Vorlagen zeigen die ursprüngliche Darstellung. Das Entfernen einer Vorlage löscht keine Widgets; verwaiste Zuweisungen können im Widgetdialog korrigiert werden.

| Unterstützte gemeinsame Felder | Grenzen |
| --- | --- |
| Text-, Hintergrund- und Rahmenfarbe | Typisierte Farben, keine URLs oder freien CSS-Anweisungen |
| Schriftgröße, -stärke, -familie, -stil und Textausrichtung | 6–160 px; vorgegebene Auswahlwerte, beschränkte Schriftnamen |
| Rahmenbreite/-stil, Eckenradius und Innenabstand | 0–32 px Rahmen; 0–200 px Radius/Abstand |
| Schatten | Aus, klein, weich oder innen |

Maximal 32 Vorlagen pro Projekt; Namen müssen eindeutig sein. Stilvorlagen wirken auf die gemeinsame Inhaltsfläche beziehungsweise den äußeren Kartenrahmen. Interne Diagramm-, Zustands-, Symbol- oder Segmentfarben und spezielle Typografie bleiben widgetspezifisch. Größe, Position, Quellen, Entitäts-IDs, Aktionen und Industrial-Gehäuse werden nicht übernommen. Bestehende CSS-Gruppen und Einzelwerte bleiben gespeichert; ausdrücklich gesetztes eigenes CSS mit `!important` unterliegt weiterhin der CSS-Kaskade.

Vorlagen und lokale Ausnahmen sind im vollständigen Projektpaket und Versionsverlauf enthalten. Ein einzelner Widgetexport enthält nur die Vorlagenreferenz; fehlt die Vorlage im Zielprojekt, bleibt dessen ursprüngliche Darstellung. Für die vollständige Übertragung das Projektpaket verwenden.

Prüfstand: **479 Node- und 173 Python-Tests erfolgreich** (46/1 übersprungen). Live 0.1.309 auf .193 / HA 2026.12.2 mit acht eigenen Widgets geprüft: Vererbung und Änderungen am Projektstandard, eigene Vorlage, lokale Farbe und Nullwerte, ursprünglicher Einzelwert, Deaktivierung und fehlende Vorlage, Zuweisung an ausgewählte/alle geeigneten Widgets, Undo/Redo, Speichern/Neuladen sowie Editor und Runtime. Dialoge DE/EN/FR geprüft; ursprünglicher Einzelwert auch nach Sprachwechsel gespeichert. Industrial-Gehäuse bleibt `#123456`, besitzt keinen Vorlagendialog und wird auch bei ausdrücklicher Sammelzuweisung ausgeschlossen. Energy-/Calendar-Rahmen übernehmen die Vorlage. Dynamische Bindungen mit gültiger Farbquelle haben lokal Vorrang; die Live-Testentitäten besitzen keine Messwerte und wurden nicht angelegt. Export und Versionsverlauf geprüft, keine JS-Konsolenfehler. Ursprüngliche Projekte bytegleich, Optionen/Startschalter und Paketbestand unverändert; Testprojekt wiederherstellbar gelöscht, nur temporäre Testpakete entfernt. Keine Geräte geschaltet und keine HA-Statistiken geändert.

## Native Langzeitstatistik und getrennte Energietarife {#energy-statistics}

**Studio 0.1.308** ergänzt die vorhandenen Energy-Widgets **Energieverbrauch** und **Energiekosten** um native HA-Langzeitstatistiken. Das installierte Energy-Paket 0.1.1 kann weiterverwendet werden. Beide neuen Eigenschaftsgruppen sind zunächst ausgeschaltet; bestehende Recorder-Quellen, Preise, Projekte und CSS-Einstellungen bleiben erhalten.

### Native Statistik auswählen

1. Widget auswählen, **WIDGET → Statistik-IDs laden** anklicken. Die Vorschläge in den Statistikfeldern enthalten Energie-Summen mit `Wh`, `kWh` oder `MWh`. Externe IDs wie `provider:energy` funktionieren auch ohne Live-Entität.
2. **Native HA-Langzeitstatistik** aktivieren und für jede Verbrauchsreihe eine **Statistik-ID** auswählen. Beim Kostenwidget **consumption** für Bezug und optional **export** für Einspeisung zuordnen.
3. Zeitraum Tag/Woche/Monat/Jahr, Startdatum oder ein vorhandenes Intervallwidget verwenden. Speichern und die Runtime prüfen.

Studio liest ausschließlich `recorder/list_statistic_ids`, `recorder/get_statistics_metadata` und `recorder/statistics_during_period` über die gemeinsame HA-Verbindung. HA liefert stündliche `change`-Werte einschließlich seiner Zählerreset-Behandlung direkt in **kWh**. Gespeicherte Recorder-Faktoren und Quellattribute werden in diesem Modus nicht zusätzlich angewendet. Keine direkte Datenbankabfrage, kein Statistikimport, keine Statistikänderung oder Löschung.

Es werden nur vollständige Stunden verwendet; **Daten bis** zeigt die Abfragegrenze, nicht den Zeitpunkt des letzten empfangenen Messwerts. HA kann neue Statistikstunden verzögert bereitstellen. Fehlende/null-Stunden bleiben unbekannt und verhindern irreführende Teil-Gesamtsummen; sie werden nicht zu null Verbrauch. Noch keine vollständige Stunde bedeutet eine nicht verfügbare Auswertung. Maximal 366 Tage und acht Statistik-IDs pro Anfrage. Die Kalenderanzeige folgt der Browser-Zeitzone, einschließlich Sommerzeit. Nicht auf ganze UTC-Stunden ausgerichtete Teilintervalle werden nicht anteilig geschätzt.

### Tarife getrennt abrechnen

Im Kostenwidget **Getrennte Energietarife** aktivieren. Diese Gruppe verwendet eigene native Statistiken und hat Vorrang vor den bisherigen Einzelkosten-/Recorder-Einstellungen. **Ein bis vier Tarife** sind möglich, beispielsweise Haus/Zähler 500 und Garten/Zähler 512:

| Je Tarif | Bedeutung |
| --- | --- |
| Name | Eigene Beschriftung |
| Bezug · Statistik-ID | Eigene Energie-Bezugssumme, erforderlich |
| Einspeisung · Statistik-ID | Optionale Energie-Einspeisesumme |
| Bezugspreis / Vergütung je kWh | Eigene feste Preise; `0` ist gültig |
| Grundgebühr je Tag | Nicht negative Gebühr pro abgelaufenem Kalendertag, laufender Tag anteilig |
| Währung | ISO-Code, beispielsweise `EUR` oder `CHF` |

Berechnung je Tarif: **Bezug × Bezugspreis − Einspeisung × Vergütung + Grundgebühr × abgelaufene Tage**. Bei gleicher Währung wird eine Summe gebildet; verschiedene Währungen bleiben getrennt. Dieselbe Statistik-ID darf nicht mehreren Tarifrollen zugeordnet werden, damit keine Doppelzählung entsteht. Ohne Einspeisequelle beträgt die Gutschrift null; bei ausgewählter, aber fehlender Quelle bleibt die Berechnung unbekannt. Für Geldbeträge bei Bedarf die vorhandene Dezimalstellen-Einstellung auf 2 setzen.

**Feste Preise gelten für den gesamten ausgewählten Zeitraum.** Dies ist keine Rekonstruktion historischer Preisänderungen und keine Anbieterabrechnung. Das vorhandene Widget für dynamische Stundenpreise bleibt unabhängig davon erhalten. HA-Statistiken und Energiedashboard-Zuordnungen werden nicht verändert. Neue Projekteinstellungen bleiben in Export/Import und Projektversionen enthalten; keine automatische Migration bestehender Widgets.

Prüfstand: **469 Node- und 172 Python-Tests erfolgreich** (46/1 umgebungsbedingt übersprungen). Lokaler Browser: native Stunden, getrennte Preise/Währungen, Summen, Bearbeiten/Speichern/Neuladen und DE/EN/FR geprüft. Live 0.1.308 auf .193 / HA 2026.12.2: zwei archivierte kWh-Statistiken ohne aktuelle Entität erkannt; Metadatenfeld `statistics_unit_of_measurement` berücksichtigt und als Regression geprüft. Die Werte **0,019143 kWh** und **6 kWh** stimmen exakt mit einer unabhängigen nativen HA-Abfrage überein. Fünf eigene Testwidgets: Diagramm, Einzelkosten, getrennte Tarife, Doppelzuordnung und fehlende Quelle. DE/EN/FR in Editor und separater Runtime, gespeicherte Preise 0,31/0,29, Export und Versionsverlauf sowie vier abgewiesene Anfragen geprüft. Die Archive enthalten jeweils nur eine Stunde am 16.12.2026: Tageskosten bleiben wegen fehlender Stunden korrekt unbekannt; positive vollständige Tarif-/Währungssummen sind lokal simuliert geprüft. Keine Statistikänderung oder Geräteschaltung. Ursprüngliche Projekte bytegleich, Optionen/Startschalter erhalten; eigenes Testprojekt wiederherstellbar gelöscht und nur zum Test installiertes Energy-Paket wieder entfernt.

## Gemeinsamer Aktionseditor {#action-editor}

**0.1.307:** Bei **Icon Toggle Button** und **Universal Element** unter **WIDGET → HA-Aktionen bearbeiten** stehen dieselben nativen HA-Aktionen bereit. Den gemeinsamen Editor ausdrücklich aktivieren, dann für **Einzelklick / Enter**, **Doppelklick** und **langes Drücken (800 ms)** jeweils eine Belegung oder **Keine Aktion** wählen.

| Aktion | HA-Aufruf | Optionale Daten |
| --- | --- | --- |
| Szene aktivieren | `scene.turn_on` | Übergang 0–300 Sekunden |
| Skript starten | `script.turn_on` | JSON-Objekt mit maximal 32 Variablen / 8 KB |
| Skript stoppen | `script.turn_off` | Keine |
| HA-Taster drücken | `button.press` | Keine |
| Helfer-Taster drücken | `input_button.press` | Keine |

Die Zielauswahl zeigt vorhandene Entitäten der passenden Domäne und angebotene HA-Aktionen. Bestehende IDs bleiben bei einem Verbindungsfehler erhalten. Die Vorschau zeigt nur den nativen Aufruf; im Editor wird nichts ausgeführt. **Übernehmen** ändert den Entwurf, anschließend **Speichern** oder Auto-Save verwenden. Skriptvariablen behalten ihre JSON-Typen; keine JavaScript-Ausführung oder freien Dienstnamen. Für Abläufe, Bedingungen und Verzögerungen ein HA-Skript auswählen.

Ohne Aktivierung bleibt die bisherige Bedienung erhalten. Bei Aktivierung ersetzen die Belegungen die bisherigen Klick-/Haltefunktionen dieses Widgets; **Keine Aktion** löst auch keinen alten Schaltbefehl aus. Universal-Elemente benötigen eine bedienbare Interaktion; **Nur lesen**, Durchklicken und gesperrte Sichtbarkeits-/Mehrfachbedingungen bleiben wirksam. Mit Doppelklick-Belegung wartet ein Einzelklick 300 ms; ein Doppelklick unterdrückt Einzelaktionen. Nach langem Drücken wird kein zusätzlicher Klick gesendet. Enter/Leertaste führen die Einzelaktion aus; Wiederholung bei gehaltener Taste ist gesperrt.

Optional jede Aktion vor Ausführung bestätigen. Ziele und angebotene Dienste werden serverseitig unmittelbar vor dem einmaligen Aufruf geprüft. Nicht verfügbare Ziele bleiben gesperrt; `unknown` ist für zustandslose Szenen/Taster zulässig, Skripte benötigen `on` oder `off`. Laufende Anfragen werden nicht doppelt gesendet. Bei Fehlern gibt es keine automatische Wiederholung; Zustand vor einem neuen Versuch prüfen. Die Bestätigung ist eine Bedienhilfe und **keine serverseitige Benutzerberechtigung**; deren Ausbau bleibt offen. Aktionen können Geräte über die gewählte Szene oder das Skript verändern.

Neue Einstellungen sind im Projekt gespeichert und werden mit Import/Export und Versionsverlauf übernommen. Projekte, Entitäts-IDs, bisherige Widget-Einstellungen und CSS-Gruppen werden nicht automatisch verändert. Aktionsdialog und Rückmeldungen folgen der Widget-Sprache DE/EN/FR; technische IDs bleiben unverändert.

Prüfstand: 460 Node- und 164 Python-Tests erfolgreich, 46/1 umgebungsbedingt übersprungen. Lokale Simulation: native Szenen-, Skript- und Tasteraufrufe, Gestentrennung, Bestätigung und Fehlerfälle geprüft. Live-Test 0.1.307 auf .193 / HA 2026.12.2 erfolgreich: eigenes Projekt mit sieben Widgets und vier künstlichen HA-Zuständen, Zielauswahl, native Vorschau, DE/EN/FR, typisierte Variablen und Bestätigung nach Speichern/Neuladen, Lesesperren, Ausfall/Wiederkehr, abgebrochene Bestätigung, Export und Versionsverlauf. Drei ungültige Anfragen wurden vor der Befehlsweitergabe blockiert. Keine Geräteschaltung und keine positiven HA-Dienstaufrufe im Live-Test. Ursprüngliche Projekte bytegleich, Optionen/Startschalter unverändert; Testprojekt und Testzustände bereinigt. Positive Befehlsweitergabe ist lokal simuliert geprüft, keine vollständige reale Geräteabdeckung.

## Weitere HA-Gerätedomänen {#device-domains}

**0.1.306:** Unter **Geräte** stehen sechs weitere Typen jeweils als Kachel
und Grundrisssymbol bereit. Die fünf bisherigen Typen bleiben unverändert
verfügbar: insgesamt elf Typen / 22 Einträge. Neue Bilder und Bedienelemente
folgen dem Theme; die vollständigen CSS-Gruppen bleiben verfügbar.

| Typ / HA-Domäne | Unterstützte Bedienung |
| --- | --- |
| Rollladen / `cover` | Öffnen, Stoppen, Schließen und Position 0–100 %, nur mit gemeldeter Fähigkeit |
| Ventilator / `fan` | Ein, Aus und Drehzahl 0–100 %, nach unterstützten Funktionen |
| Mediaplayer / `media_player` | Wiedergabe, Pause, Stopp, vorheriger/nächster Titel und Lautstärke 0–100 % |
| Schloss / `lock` | Verriegeln und bestätigtes Entriegeln; keine Fallenöffnung und keine PIN-Verarbeitung |
| Saugroboter / `vacuum` | Start, Pause, Stopp und Rückkehr zur Basis, nach unterstützten Funktionen |
| Binärkontakt / `binary_sensor` | Nur Anzeige: Offen/Geschlossen bei Öffnungskontakten, Bewegung/Keine Bewegung bei Bewegung/Belegung/Anwesenheit, sonst Aktiv/Inaktiv |

Im Editor sind Bedienungen gesperrt. In der Runtime benötigt das Widget eine
passende Entität und eine ausgeschaltete Option **Nur lesen**. Unbekannte oder
nicht verfügbare Zustände bleiben gesperrt; nicht unterstützte Aktionen werden
ausgeblendet. Der Server prüft Zustand und Fähigkeiten unmittelbar vor jedem
Aufruf erneut. Laufende Anfragen werden nicht doppelt gesendet. Ein Fehler
erzeugt keine automatische Wiederholung; Zustand vor einem neuen Versuch prüfen.

Bei Schlössern muss jedes Entriegeln bestätigt werden. Bewegte/blockierte
Schlösser und Schlösser mit PIN-Anforderung benötigen die native HA-Bedienung.
Es werden keine Codes gespeichert. **Nur lesen** ist eine Widget-Einstellung,
keine serverseitige Benutzerberechtigung. Der spätere Rechteausbau bleibt offen.

**Seiten → Aus HA erzeugen** ordnet die sechs Domänen automatisch ihren neuen
Typen zu; erzeugte Kacheln bleiben zunächst **Nur lesen**. Bestehende Seiten
und gespeicherte Widgets werden nicht automatisch umgewandelt. Grundrisssymbole
öffnen dieselben Bedienungen im Popup. Zustandsänderungen aktualisieren Werte,
Regler und Fähigkeiten; größere Kacheln können bei vielen Aktionen sinnvoll sein.

Grenzen: keine Cover-Neigung/Geschwindigkeit, Fan-Presets/Oszillation,
Medienquellen/Streaming-URLs, Schloss-PINs/Fallenöffnung oder herstellerspezifischen
Saugroboter-Karten/Raumkommandos. Andere Domänen bleiben reine Wertanzeigen.
Die allgemeine Studio-Oberfläche bleibt DE/EN; Geräte-Eigenschaften und Runtime
unterstützen DE/EN/FR. Namen und Entitäts-IDs werden nicht übersetzt.

Prüfstand: 451 Node- und 159 Python-Tests erfolgreich, 46/1 umgebungsbedingt
übersprungen. Lokale Simulation ohne echte HA-Verbindung: Kacheln, Popups,
DE/EN/FR, feste Aktionen, Regler, Abbrechen/Bestätigen beim Entriegeln und
Live-Zustände geprüft. Frische Vollsicherung auf .193 / HA 2026.12.2: 385,34 MB.
Live-Test 0.1.306 auf .193 / HA 2026.12.2 erfolgreich: zwölf Kachel-/Grundriss-Widgets mit sechs eigenen Testzuständen, DE/EN/FR, Popups, Nur-lesen-Sperren, Ausfall/Wiederkehr, Speichern/Neuladen, Export und Versionsverlauf. Fehlende Cover-Fähigkeit und fehlende Entriegelungsbestätigung wurden vor der Befehlsweitergabe blockiert. Keine Geräteschaltung. Ursprüngliche Projekte bytegleich, App-Optionen/Startschalter unverändert; Testprojekt und Testzustände anschließend bereinigt. Dies prüft die Software mit künstlichen Zuständen, keine vollständige reale Geräteabdeckung.

## Seiten aus HA-Bereichen, Etagen, Labels oder Geräten {#page-generator}

**0.1.305:** **Seiten → Aus HA erzeugen** öffnet einen Assistenten in DE/EN/FR.
Quellart wählen und gewünschte Quellen markieren. Die Zahlen hinter den Namen
berücksichtigen Domäne sowie Diagnose-/Konfigurations- und Versteckt-Filter.
Deaktivierte Entitäten/Geräte und fehlende Zustände bleiben ausgeschlossen;
unknown/unavailable werden angezeigt.

Die Entitätenliste prüfen und einzelne Einträge oder Suchtreffer abwählen.
Die Suche filtert nur die Liste, nicht die Auswahl; zum Ausschließen Checkboxen
oder **Suchtreffer abwählen** verwenden. Der Domänenfilter begrenzt den erzeugten
Inhalt. Optional Namenspräfix und ein bis sechs Editor-Spalten festlegen.
Die Vorschau zeigt tatsächliche Seitennamen und Entitätszahlen.
**Seiten hinzufügen** ergänzt den Entwurf; danach speichern oder Auto-Save nutzen.
Abbrechen verändert nichts. Undo/Redo, Seiten-/Projektexport und Versionsverlauf
bleiben nutzbar. Bestehende Seiten und IDs werden nicht überschrieben.

Entitätsbereich hat Vorrang vor Gerätebereich, die Etage folgt diesem wirksamen
Bereich. Labels von Entität, Gerät und wirksamem Bereich zählen gemeinsam.
Je Seite erscheint eine Entität höchstens einmal; mehrere gewählte Quellen
dürfen dieselbe Entität auf unterschiedlichen Seiten zeigen.

Vorhandene Geräte-Kacheln übernehmen Schalter/input_boolean, einfache, dimmbare
oder farbige Lichter anhand der gemeldeten Farbmodi und Thermostate. Andere
Domänen erscheinen als reine Messwert-/Zustandsanzeige. Alle Kacheln starten mit
**Nur lesen**; Schaltfreigaben später bewusst pro Widget bearbeiten. Der Assistent
führt keine HA-Aktion aus und verändert weder HA-Zuordnungen noch Entitäten.

Höchstens 20 Quellen und 20 neue Seiten pro Vorgang, je Seite bis 20 Kacheln.
Größere Quellen werden verteilt und Namen mit freien Nummern ergänzt. Die
Runtime nutzt responsive Sektionen; Editor-Spalten bestimmen nur Grundpositionen.
**Quellen neu lesen** aktualisiert Metadaten; spätere HA-Änderungen werden nicht
automatisch in erzeugte Seiten übernommen. Listen zeigen höchstens 200 Quellen
und 1.000 Entitätstreffer zugleich; mit Suche eingrenzen. Weitere Gerätetypen
sind ab 0.1.306 im [erweiterten Geräte-Set](#device-domains) enthalten.

Lokal geprüft: 444 Node- und 155 Python-Tests erfolgreich, 46/1 umgebungsbedingt
übersprungen. Browser: DE/EN/FR, vier Quellarten, Bereichsüberschreibung, Labels,
Filter/Ausschluss, 20/4-Aufteilung, Namenskonflikte, Erzeugen/Undo/Redo/Speichern/
Neuladen, Read-only-Runtime und Dialog bei 390 × 844. Frische Vollsicherung auf
.193: 385,23 MB, HA 2026.12.2, plus separate App-/Options-/Projektsicherung.
Live-Test 0.1.305 auf .193 erfolgreich: Label-/Geräteseiten, Filter, 41 Entitäten
aufgeteilt in 20/20/1, Undo/Redo, Speichern/Neuladen, Read-only-Runtime sowie
Export/Versionsverlauf. Die drei Bereiche haben keine geeigneten Entitäten,
Etagen sind nicht eingerichtet; diese leeren Auswahlen wurden korrekt behandelt.
Alle vier Quellarten sind lokal mit Testdaten geprüft. Ursprüngliche Projekte
bytegleich und App-Optionen unverändert; eigenes Testprojekt danach bereinigt.

## Eigenschaftsbindungen und Mehrfachbedingungen {#property-bindings}

**0.1.304:** Widget auswählen → **WIDGET → Eigenschaften verbinden**.
Der Dialog unterstützt DE/EN/FR. Bindungen und Mehrfachbedingungen jeweils
ausdrücklich aktivieren. Vorhandene Projekte brauchen keine Migration.

Eine Bindung übernimmt den Zustand einer HA-Entität oder ein primitives Attribut:
direkt, als **Zahl × Faktor + Offset** oder als bedingtes Ergebnis mit getrennten
Werten bei wahr/falsch. Ziele sind X/Y, Breite/Höhe, Deckkraft, Schriftgröße,
Rahmenbreite, Eckenradius, Text-/Hintergrund-/Rahmenfarbe und Tooltip. Reiner
Textinhalt ist nur beim Text-Widget möglich. Industrial-Gehäuse bleiben geschützt:
dort nur X/Y, Deckkraft und Tooltip; Leitungen nur Deckkraft/Tooltip, Lineboxen
zusätzlich X/Y.

Mehrfachbedingungen kombinieren **Alle (UND)**, **Mindestens eine (ODER)** und
**Keine** in verschachtelten Gruppen. Zustand oder Attribut mit ==, !=, >, >=, <,
<=, Enthält, Verfügbar oder Nicht verfügbar vergleichen. Einträge verschieben,
entfernen und Untergruppen hinzufügen. Bei nicht erfüllter Bedingung ausblenden
oder deaktivieren. Bestehende Sichtbarkeits-, Gruppen- und Filterregeln gelten
zusätzlich. Sichtbarkeit ersetzt keine Zugriffsrechte.

**Live-Vorschau → Werte neu lesen** prüft ohne Speichern. **Übernehmen** ändert den
Entwurf; danach **Speichern** oder Auto-Save nutzen. Rückgängig, Projekt-/Seitenexport
und Versionsverlauf erhalten die Regeln. Nur die Runtime, einschließlich eigener
Tab-Flächen, verwendet die aufgelösten Werte; der Editor behält die Grundgeometrie.
Angedockte Leitungen folgen den Bindungen auch in responsiven Layouts.
Farben/Schrift/Rahmen wirken auf den Inhaltscontainer; eigene globale CSS-Regeln
oder feste innere Diagramm-/SVG-Stile benötigen gegebenenfalls eine Sichtprüfung.

`0` und `false` bleiben gültig. `on/off` werden nicht automatisch zu
`true/false`. Fehlende, unbekannte, nicht verfügbare oder ungültige Quellen
behalten bei Bindungen den Grundwert. Unbestimmte Mehrfachbedingungen gelten als
nicht erfüllt; ein sicher falscher UND-Zweig oder sicher wahrer ODER-Zweig kann
das Ergebnis bereits bestimmen. Verfügbar/Nicht verfügbar sind ausdrückliche
Prüfungen.

Grenzen: 16 Bindungen mit eindeutigen Zielen, 16 Einträge pro Gruppe, vier
Gruppenebenen einschließlich der Hauptgruppe und 64 Knoten pro Bedingungsbaum.
Numerische Zielgrenzen und inerte CSS-Farben werden geprüft. Keine ausführbaren
Ausdrücke, HA-Aktionen, URLs, HTML oder Änderungen an Schaltzielen. Grundwerte,
Einstellungen und IDs bleiben erhalten.

Lokal geprüft: 435 Node- und 151 Python-Tests erfolgreich, 46/1 umgebungsbedingt
übersprungen. Browser: DE/EN/FR, Attributwert 0, verschachtelte Gruppen mit
Speichern/Neuladen, Push-Aktualisierung, lokale Schalterstellung und angedockte
Geometrie. Frische Vollsicherung auf .193: 384,92 MB, HA 2026.12.2, plus separate
App-/Options-/Projektsicherung. Auf .193 mit HA 2026.12.2 geprüft: Entitätsauswahl, Attribut 0, direkte/numerische/bedingte Bindungen, UND/ODER/KEINE, Ausblenden/Deaktivieren, Quellenausfall, DE/EN/FR, Undo/Redo, Speichern/Neuladen, Versionsverlauf und Projektpaket. Push-Test 50 → 75: X 110 → 160 px, Deckkraft 0,5 → 0,75 und Linienanfang 310 → 360 px; lokale Schalterstellung erhalten. Originalprojekte bytegleich, Optionen und App-Schalter unverändert. Testprojekt wiederherstellbar gelöscht, eigene temporäre Zustände entfernt; keine Geräteaktionen.
[ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.304).

## Responsive Sektionen und Seiteneinstellungen {#responsive-layout}

**0.1.303:** **Seitenlayout** neben den Seitenreitern oder unter
**ANSICHT** öffnet den Dialog in DE/EN/FR. Bestehende Seiten behalten ihre freie
Positionierung. Zuerst Widgets im Editor auswählen (Strg+Shift+Klick für Mehrfachauswahl),
dann eine Sektion erstellen und **Ausgewählte Widgets zuordnen** wählen. Unter
Seiteneinstellungen **Sektionen mit Umbruch** aktivieren und speichern.

Nur die Runtime ordnet neu an. Verbundene Widgets, Leitungen, Sammler und
Editorgruppen bleiben zusammen; die erste Sektion hat bei Überschneidungen Vorrang.
Breite Sektionen werden gleichmäßig verkleinert, niemals vergrößert. Nicht
zugeordnete Widgets bleiben in einer zusätzlichen Sektion sichtbar. Namen dienen
der Organisation ohne sichtbare Überschriften. Reihenfolge/Zuordnung ändern keine
gespeicherten Widgetpositionen oder IDs. Eigene Tab-Flächen bleiben frei.

Optionale Profile nach verfügbarer Fensterbreite: Telefon bis 767 px (390 × 844,
eine Spalte), Tablet bis 1199 px (1280 × 800, zwei Spalten), sonst Desktop
(1920 × 1080, drei Spalten). Grenzen, Abmessungen und Spaltenzahl sind editierbar.
Freie Seiten verwenden Profilabmessungen; Sektionen verwenden die verfügbare Breite
und Profilspalten. Ohne Profile bestimmt die Spaltenbreite den Umbruch. Innenabstand
sowie Spalten- und Reihenlücken sind einstellbar. Freie Seiten können zusätzlich
auf Fensterbreite verkleinert oder vollständig eingepasst werden.

Originalgröße und Zentrierung bleiben Standard. Seitennavigation, optionale
Anwendungsleiste und eine Runtime-Startseite sind einstellbar; explizite Seitenlinks
haben Vorrang vor der Startseite. **Übernehmen** ändert den Entwurf, **Speichern**
oder Auto-Save sichert ihn. Undo, Seiten-/Projektexport und Versionsverlauf erhalten
die Einstellungen. Grenzen: 32 Sektionen, bis zwölf Profilspalten. Prozentpositionen,
feste globale CSS-Regeln und eigene Transformationen benötigen eine Sichtprüfung;
Widget-Inhalte werden nicht automatisch neu gestaltet. Keine HA-Geräteaktionen.

Lokal geprüft: 420 Node- und 151 Python-Tests erfolgreich, 46/1 Tests umgebungsbedingt
übersprungen. Browser: 390 × 844, 1024 × 768 und 1600 × 900, Umbruch und freie
Altseite sowie Dialog DE/EN/FR. Nach Vollsicherung (384,84 MB) auf .193 mit HA
2026.12.2 geprüft: Profilgrenzen 767/768 px, verbundene Leitungen, eigene Grenzen
600/1000 px und drei Tablet-Spalten bei 900 px, Innenabstand 24 px, Einpassen
960 × 540 mit Faktor 0,5, Startseite und expliziter Seitenlink, Navigation aus,
eingebettete Runtime sowie Speicherung, Versionsverlauf und Projektpaket.
Originalprojekte bytegleich, Optionen und App-Schalter unverändert. Eigenes
Testprojekt wiederherstellbar gelöscht; keine Geräteaktionen.
[ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.303).

## Gemeinsame HA-Verbindung und Verwendungssuche {#ha-session-usage}

**0.1.302:** Eine serverseitige HA-WebSocket-Verbindung versorgt die Editor- und
Runtime-Fenster dieser App. **HA bereit** erscheint erst nach Anmeldung, bestätigtem
Ereignisabonnement, HA-Status `running` und erstem Zustandsabgleich. Einzelne
Integrationen/Entitäten können trotzdem nicht verfügbar sein.

Zustandsereignisse aktualisieren den gemeinsamen Cache. Sichtbare Quellen werden
über begrenzte HTTP-Warteanfragen benachrichtigt (maximal 20 Sekunden; Änderungen
höchstens zweimal pro Sekunde zusammengeführt). Attribute bleiben gefiltert;
Benachrichtigungen enthalten keine Attributwerte oder Zugangsdaten. Ein
30-Sekunden-Kontrollabruf erhält Prognosen, Betrachterdaten und Wiederanlauf.
Bis zu 1.000 Quellen je Browser werden direkt beobachtet; weitere Quellen folgen
dem Kontrollabruf, mit Hinweis im Verbindungsstatus. Versteckte Browser pausieren.
Bei Abbruch werden alte Werte verworfen; Wiederanmeldung lädt einen vollständigen
neuen Bestand, mit Wartezeiten von 1 bis 30 Sekunden. Schaltaufträge werden offline
abgewiesen, nie gesammelt; unsichere Ergebnisse werden nicht automatisch wiederholt.
Bestehende optionale Runtime-Ausgänge bleiben erhalten, ohne neue eigene Aktionen.

**Projekte → Entitätsverwendung:** vollständige Entitäts-ID eingeben und **Suchen**.
Die Suche zeigt gespeicherte aktive Projekte, Seiten, Widgets und Feldpfade;
eigene verschachtelte Tab-Seiten sind enthalten. Bindungen und Textvorkommen sind
gekennzeichnet. Ein Treffer öffnet einen neuen Editor-Tab mit ausgewähltem Widget,
ohne den bisherigen Entwurf zu verlassen. Keine automatische Ersetzung.

Nicht durchsucht werden ungespeicherte Entwürfe, Versionsarchive, gelöschte Projekte
oder HA-Automationen außerhalb des Studios. Kein Treffer ist deshalb keine
Löschfreigabe. Grenzen: 1.000 Dateien, 1 MB je Datei, 100 Treffer je UI-Seite,
Navigation bis 10.000 Treffer. Übersprungene Dateien/Prüfgrenzen werden gemeldet.
Neue Anzeigen und Dialoge: DE/EN/FR; allgemeine Oberfläche weiterhin DE/EN.
Projekte, IDs und Einstellungen werden nicht migriert. Auf .193 mit HA 2026.12.2
geprüft: genau eine gemeinsame Verbindung, Werte 11 → 22 → 33 im Editor und separate
Runtime, drei Bindungen in zwei Projekten, Zielwidget in zweifach verschachtelten
Tabs und Suche DE/EN/FR. Nach App-Neustart erneut bereit. Originale Projektdateien
bytegleich und App-Schalter unverändert; Testobjekte bereinigt.

## Projektpakete und Projektversionen {#project-packages-history}

**Studio 0.1.301:** Im Dialog **Projekte** gibt es **Projektpaket exportieren**,
**Projektpaket importieren** und **Projektversionen**, jeweils mit eigener
Sprachauswahl DE/EN/FR. Die allgemeine Studio-Oberfläche bleibt DE/EN.

Das `.gvsp.zip` enthält das gesamte Projekt mit Seiten/Einstellungen,
referenzierte Medien unter `/local/studio/`, benötigte installierte Widget-Pakete
als erneut geprüfte `.wg`-Dateien, Versions-/Lizenzangaben und SHA-256-Prüfsummen.
Der aktive Entwurf kann ohne Speichern exportiert werden. **Lokale Medien
einschließen** ist abschaltbar. Externe URLs, andere HA-Dateien, Anmeldungen,
globale Studio-Einstellungen und globale Tool-Pakete werden nicht mitgenommen.
Eigene Widgettexte und URLs bleiben unverändert: Das ZIP ist nicht anonymisiert.

Beim Import die Datei wählen und **Datei prüfen** drücken. Die Vorschau zeigt
Ressourcen, Paketversionen und die Entitätszuordnung. Fehlende Entitäten werden
markiert, wenn HA erreichbar ist. Fehlende beigefügte Datenpakete benötigen
eine eigene Zustimmung; abweichende installierte Paketversionen blockieren den
Import bis zur separaten Prüfung. Fehlende Medien ausdrücklich akzeptieren oder
den Import abbrechen. **Als neues Projekt importieren** erstellt immer eine neue
ID und einen eigenen Ordner unter `/local/studio/imports/`. Vorhandene Projekte,
Dateien und Pakete werden nicht überschrieben; interne Widget-/Seitenverweise
bleiben erhalten. Import und Wiederherstellung starten keine Runtime und führen
keine HA-Aktionen aus. Eine später bewusst geöffnete Runtime kann wie bisher
schreibende Widgets ausführen.

Grenzen: 50 MB ZIP, 100 MB entpackt, 20 MB je Ressource, 1 MB Projektdefinition.
Nicht mitgelieferte Medien behalten ihre Verweise. Es bleiben höchstens zehn
temporäre Importvorschauen auf dem Server.

Der Versionsverlauf sichert geänderte Definitionen automatisch, auch vor
Umbenennen und Löschen. Bestehende Projekte erhalten beim ersten Ändern einen
Ausgangsstand; frühere Stände entstehen nicht rückwirkend. Unverändertes Speichern
erzeugt keine weitere Version. Maximal **30 Versionen je Projekt**; Medien und
Paketinstallationen sind nicht versioniert. Dafür das ZIP oder HA-Backup verwenden.

Version auswählen, Vergleich prüfen und die Übernahme bestätigen. Der aktuelle
Stand wird zuvor gesichert; andere Projekte bleiben erhalten. Gelöschte Projekte
stehen in einer eigenen aufklappbaren Liste. Ungespeicherte Änderungen am
betroffenen Projekt oder eine laufende Inline-Vorschau sperren die Übernahme.
Externe Runtime-Fenster nach Wiederherstellung bewusst neu laden.

Speichern und Wiederherstellen prüfen eine Inhaltsrevision. Bei Änderungen aus
einem zweiten Editorfenster bleibt der eigene Entwurf erhalten. Als Projektpaket
exportieren, danach das Projekt neu laden. Alte offene Editorfenster nach dem
Update neu laden, da Speichern jetzt eine Revision erfordert.

Prüfstand: **406 Node-Tests und 133 Python-Tests erfolgreich**;
46 Browserprüfungen ohne eigene Testumgebung und ein optionaler Python-Test
übersprungen. Zusätzliche Browserprüfung von Ressourcenimport, Versionsvergleich,
Wiederherstellung und DE/EN/FR. Auf **.193 mit HA 2026.12.2** nach Vollbackup:
Archiv-Rundlauf über die App-API mit zwei Seiten, isolierter Medienkopie und
erhaltenen Einstellungen, Speicherkonflikt, gelöschtes Testprojekt wiederhergestellt
und eigene aktive Tests bereinigt. Versionsvergleich und Wiederherstellung auch
im Editor geprüft; Originalprojekt per SHA-256 unverändert. Die automatisierte
Dateiauswahl im Live-Browser wurde durch die Browsersteuerung zurückgesetzt und
ist deshalb dort nicht vollständig bestätigt. [Prüfbericht und ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.301).

Ab **0.1.296** gibt es eine Projekt-/Widget-Sprache DE/EN/FR für die verbleibenden Pakete und Anzeigen sowie optionale [HA-Quellen, Einheiten und Climate-Bedienelemente](./ha-quellen-climate). Die allgemeine Studio-Oberfläche bleibt DE/EN; alte Einstellungen bleiben gültig.

Ab **Studio 0.1.299** steht **Zuletzt benutzt** einklappbar direkt unter der Suche: bis zu zwölf Widgettypen, dieselben Miniaturen wie in der Palette und browserlokal gespeicherter Klappzustand. **▶ / ■ neben den Seitenreitern** starten beziehungsweise stoppen die Runtime über der Arbeitsfläche; **Neuer Tab** bleibt für das separate Fenster. [Aktuelle Bedienung und geprüfter Stand](./palette-runtime).

Ab **Studio 0.1.295** sind zusätzliche [Universal-Funktionen, radiale Farbverläufe und größere Material-Icons](/projects/grafik-visual-studio/interaktiv) verfügbar. Einstellungen und bisheriges Tasterverhalten bleiben erhalten; neue Optionen sind bewusst wählbar.

Ab **Studio 0.1.294** füllen die Vorschaubilder aller elf **Interaktiv-Widgets** den vorhandenen Rahmen in Seitenleiste und Widget-Auswahl, passend zu Hell/Dunkel. Der [damalige Vergleich mit Inventwo VIS-2 1.10.0](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/inventwo-interactive-audit-2026-10-12.md) bleibt als historischer Prüfbericht erhalten. Die dort noch fehlenden Universal-Aktionen/Inhalte und radialen Farbverläufe wurden in 0.1.295 ergänzt; Unterschiede der HA-Implementierung stehen in der [aktuellen Anleitung](./interaktiv).

Ab **Studio 0.1.293** sind die [Basic-Ergänzungen aus dem VIS-2-Vergleich](/projects/grafik-visual-studio/basic) verfügbar, einschließlich separat wählbarer DE/EN/FR-Eigenschaften. Alte Widget-Einstellungen bleiben erhalten.

Ab **Studio 0.1.291** funktionieren **Strg+C** (Kopieren), **Strg+X** (Ausschneiden) und **Strg+V** (Einfügen) für einzelne und mehrere ausgewählte Widgets. Auf macOS gilt entsprechend Cmd. Sie verwenden dieselbe interne Widget-Zwischenablage wie Toolbar und Kontextmenü; eingefügte Widgets erhalten neue IDs, ihre Werte bleiben erhalten. Rückgängig kann Ausschneiden und Einfügen zurücknehmen. In Textfeldern bleiben die normalen Text-Tastenkürzel aktiv; offene Dialoge und Runtime lösen keine Widget-Aktionen aus.

Ab **Studio 0.1.290** öffnet **Entf** für ausgewählte Widgets denselben Löschdialog wie der Papierkorb. Das gilt auch bei Mehrfachauswahl. Abbrechen oder Escape behält die Widgets; nach bestätigtem Löschen kann Rückgängig sie wiederherstellen. Die freiwillige Unterdrückung weiterer Fragen für fünf Minuten gilt auch für Entf. In Textfeldern, offenen Dialogen und der Runtime löscht die Taste keine Widgets; gedrückt gehaltene Tasten lösen keine weiteren Abfragen aus.

## Widgets nur in der Runtime ausblenden

Ab **Studio 0.1.287** gibt es für **alle Widgets** direkt oben im Reiter **WIDGET** die Checkbox **In Runtime verstecken**. Haken setzen und das Projekt speichern: Das Widget bleibt im Editor sichtbar, wird aber in der Runtime ausgeblendet. Berechnungen und Werteübergaben bleiben aktiv, beispielsweise von einem versteckten Number-Widget zu Math. Die Checkbox funktioniert unabhängig vom Z-Index. Ohne Haken gilt wieder die normale Sichtbarkeit; spezielle Datenfluss-Widgets bleiben grundsätzlich verborgen. Versteckte Bedienelemente können in der Runtime nicht angeklickt werden.

Ab **Studio 0.1.286** blendet ein expliziter **Z-Index −100 oder kleiner** jeden Widgettyp in der Runtime aus. Im Editor bleibt das Widget sichtbar und bearbeitbar. Berechnungen und Datenfluss bleiben aktiv; so lassen sich Number-Widgets, MathBoxen und ihre Leitungen als unsichtbare Verarbeitungskette nutzen. Bei −99 oder höher greift diese spezielle Ausblendregel nicht. Ein verborgenes Bedienelement lässt sich in der Runtime nicht anklicken.

## Seiten-Tabs

**Neu in Studio 0.1.300.** Neben den Seitenreitern exportiert **Seite exportieren** die aktuelle Seite als JSON-Datei oder kopiert sie in die Zwischenablage. In **Seite importieren** kannst du eine Datei öffnen oder ablegen, JSON einfügen und aus einer Studio-Projektdatei eine einzelne Seite wählen. Studio schlägt einen freien Namen vor und fragt vor dem Ersetzen einer gleichnamigen Seite nach. Beim Import und Duplizieren zeigen interne Widget-Verweise auf die jeweiligen Kopien. Benötigte Widget-Pakete müssen im Ziel-Studio installiert sein.

Ab **Studio 0.1.256** erscheinen die Projektseiten als kompakte **Tabs direkt über der Arbeitsfläche**, zwischen Widget-Palette und Eigenschaften. Ein Klick wechselt die Seite; die aktive Seite ist farbig markiert. Viele Seiten scrollen horizontal, lange Namen werden gekürzt und stehen vollständig im Tooltip. In der Runtime ausgeblendete Seiten bleiben im Editor erreichbar und haben einen gestrichelten Tab-Rand.

![Projektseiten als Tabs über der Editorfläche](/images/grafik-visual-studio/page-tabs.png)

Mit Fokus auf einem Tab wechseln **Pfeil links/rechts** zur benachbarten Seite, **Pos1/Ende** zur ersten/letzten. Ungespeicherte Widgetänderungen bleiben beim Wechsel im Projekt; die Widgetauswahl und offene Widget-Aktionen werden zurückgesetzt. Seitennamen und Reihenfolge folgen dem bestehenden **Seiten**-Menü. Anlegen, Umbenennen, Duplizieren, Sichtbarkeit und Löschen bleiben dort. Die Tabs sind eine Editorhilfe; die Runtime verwendet weiterhin ihre bisherige Seitennavigation.

## Einstieg

Ab **0.1.184** unterscheiden Hintergrundfarben die Widget-Sets in der Palette: **Interaktiv** ist olivgrün, **Spezial** blau und **Datenfluss** violett. **Basis** behält seine bisherige Darstellung. Zusätzliche installierte Sets erhalten jeweils eine eigene Farbe. Die Farben gelten für die Auswahlknöpfe der Palette; die Gestaltung eingefügter Widgets bleibt unabhängig.

Ab **0.1.185** sind die Auswahlboxen aller Sets flacher: 34 statt 42 px Mindesthöhe, mit 32 × 26 px großen Vorschauen. Die Beschriftungen bleiben gut lesbar. **Dashboard in widget** erhält das Standard-Symbol `mdi:view-dashboard`.

![Flachere Auswahlboxen der Widget-Palette](/images/grafik-visual-studio/palette-compact.png)

Ab Studio **0.1.115** öffnet ein Rechtsklick auf ein Widget, eine Gruppenlasche oder die freie Editorfläche ein Kontextmenü: **Auswählen**, **Gruppieren**, **Gruppierung aufheben**, **Gruppe bearbeiten**, **Kopieren**, **Ausschneiden**, **Einfügen** und **Löschen**. **Mehr** enthält Duplizieren, Vorder-/Hintergrund, Sperren/Entsperren, Rückgängig/Wiederholen und Widget-Import/Export. Nicht verfügbare Aktionen sind ausgegraut; Escape schließt das Menü, Pfeil hoch/runter navigiert darin. Auswählen bietet alle Widgets und die Widgets unter dem Mauszeiger.

Gruppen behalten die freien Positionen ihrer Mitglieder und werden beim Ziehen eines Mitglieds oder der Gruppenlasche gemeinsam bewegt. Sie werden im Projekt gespeichert; Kopien und Exporte mehrerer ausgewählter Widgets erhalten beim Einfügen beziehungsweise Import unabhängige Gruppen. **Gruppe bearbeiten** erlaubt einzelne Mitglieder zu bearbeiten; **Gruppenbearbeitung beenden** oder ein Klick auf die Gruppenlasche wechselt zurück zur gemeinsamen Auswahl. Gruppierung aufheben erhält Positionen und Größen. Rückgängig/Wiederholen gilt auch für Gruppierung und Bewegung. Gruppen sind flach; SVG-Verbindungslinien können nicht gruppiert werden, und Gruppen mit gesperrten Mitgliedern lassen sich nicht ziehen. Die Runtime zeigt weder Gruppenrahmen noch das Editormenü. Die Gruppierung erzeugt keine Tab-Inhalte und importiert keine VIS2-Widgets.

Lege im Menü **Projekte** ein Projekt an und wähle über **Seiten** eine Seite. Stelle die Seitengröße ein, verwende die linke **Widget-Palette** und füge ein Element aus der Palette ein. Mit **Widgets suchen** oben in der Palette filterst du die verfügbaren Widgets nach Name oder Typ; passende Gruppen öffnen sich während der Suche, ohne ihre bisherigen Klappzustände zu ändern. Ein Klick auf ein Widget wählt es aus; rechts erscheinen seine Eigenschaften. Über **Runtime** prüfst du die Ansicht. **Speichern** sichert manuell; unter **Einstellungen → Allgemein** lassen sich Auto-Save und dessen Verzögerung ändern. Unter **Widget-Pakete** kannst du ab Version 0.1.80 ein lokales `.wg.zip` installieren. Die erste Schnittstelle 0.1 unterstützt geprüfte Text-Widgets mit Eigenschaften; installierte Pakete erscheinen als eigenes Set in der Palette. Seit 0.1.83 dürfen Widget- und Paketbilder geprüfte SVG- oder PNG-Dateien sein; ohne eigenes Widget-Bild erscheint das integrierte SVG-Textsymbol. Das Entfernen ist gesperrt, wenn ein Paket-Widget in einem Projekt verwendet wird. Ab 0.1.82 installiert der Tab **Tools** lokale `.tp.zip`-Pakete. Das erste deklarative Tool zeigt eine Vorschau und ändert nach Bestätigung die Hintergrundfarbe der aktuellen Seite; **Rückgängig** kann die Änderung zurücknehmen. Auch Tool-Bilder dürfen SVG oder PNG sein; Studio-Buttons verwenden SVG-Symbole.

**Aktueller Paketstand:** Lokale `.wg`/`.wg.zip`- und `.tp`/`.tp.zip`-Pakete, GitHub-Installation, Community-Katalog sowie angebotene kompatible Paketupdates sind vorhanden. Updates werden bewusst installiert; beliebige GitHub-Repositories werden nicht automatisch überwacht. [Paketverwaltung](./widget-pakete).

In der Widget-Auswahl der oberen Leiste kannst du mehrere Widgets markieren oder die Auswahl aufheben. Die Aktionsleiste bietet Ausschneiden, Kopieren, Einfügen, Duplizieren, Löschen und bis zu 50 Schritte Rückgängig/Wiederholen. Die zehn Ausrichtungsaktionen arbeiten mit mehreren ausgewählten normalen Widgets; das erste ausgewählte Widget ist die Referenz. Bei **Breite** und **Höhe** öffnet langes Drücken (etwa 0,6 Sekunden) eine Eingabe für den gewünschten Pixelwert.

Die Runtime zentriert eine Seite, wenn sie vollständig ins Browserfenster passt. Bei größeren Seiten beginnt sie links oben; horizontale und vertikale Scrollbalken machen die ganze Seite erreichbar, ohne Widget-Koordinaten zu verändern.

## Widget-Auswahl, Kopieren und Löschen

Ab **Studio 0.1.257** werden die Toolbar-Icons für **Löschen**, **Kopieren** und **Ausschneiden** direkt mit der Widgetauswahl aktiviert. Ohne ausgewählte Widgets sind diese Aktionen ausgegraut; das gilt auch beim Seitenwechsel. Die Löschbestätigung und Rückgängig bleiben verfügbar.

![Widget-Auswahlliste mit zehn sichtbaren Einträgen](/images/grafik-visual-studio/widget-selector-ten.png)

Ab Studio **0.1.196** bietet die Liste Platz für zehn kompakte Einträge. Weitere Einträge sind innerhalb der Liste scrollbar; die Aktionen oben und unten bleiben sichtbar. Bei weniger Einträgen bleibt das Menü kürzer. Auf kleinen Bildschirmen richtet sich die Anzahl sichtbarer Zeilen nach der verfügbaren Höhe.

Die angehakten Zeilen wählen dieselben Widgets auf der Arbeitsfläche aus. Die Liste bleibt davor sichtbar; **Kopieren** und **Löschen** betreffen alle angehakten Widgets.

![Mehrere eingefügte Widgets gemeinsam verschoben](/images/grafik-visual-studio/multi-move.png)

Ziehe eines der ausgewählten Widgets, um die gesamte Auswahl zu verschieben, auch nach Kopieren und Einfügen. Ausgewählte Verbindungen und Zwischenpunkte bewegen sich mit; gesperrte Widgets verhindern das gemeinsame Verschieben. Rückgängig nimmt den Zug als einen Schritt zurück.

![Löschbestätigung mit fünf Minuten Unterdrückung](/images/grafik-visual-studio/delete-dialog.png)

**Abbrechen** oder Escape beendet das Löschen. Das Häkchen unterdrückt weitere Fragen für fünf Minuten in dieser Editorsitzung. Gelöschte Widgets lassen sich weiterhin mit Rückgängig wiederherstellen.

## Dateien und Bildauswahl

![Dateisuche unterhalb des Studio-Stammordners](/images/grafik-visual-studio/files-search.png)

Der Stammordner ist **/config/www/studio**. Studio legt ihn nach Möglichkeit an; fehlende Schreibrechte werden gemeldet. Auch die Bildauswahl der Widgets verwendet diesen Ordner; öffentliche Pfade beginnen mit **/local/studio/**. Die Suche berücksichtigt alle Unterordner sowie Dateinamen und Pfade ohne Beachtung der Groß-/Kleinschreibung. Ein leeres Suchfeld zeigt wieder den geöffneten Ordner. Bilder einschließlich GIF lassen sich auswählen. Der Wechsel zum übergeordneten Ordner bleibt innerhalb dieses Stammordners.

## Sprache der Oberfläche

Öffne **Einstellungen → Allgemein → Sprache → App-Sprache**, wähle eine Option und klicke auf **Speichern**:

| Auswahl | Anzeige |
| --- | --- |
| **Automatisch (Home Assistant)** | Deutsch, wenn Home Assistant auf Deutsch eingestellt ist; bei jeder anderen Sprache Englisch. Ist die HA-Sprache nicht erreichbar, gilt die Browsersprache mit demselben Deutsch-/Englisch-Rückfall. |
| **Deutsch** | Die Oberfläche bleibt auf Deutsch. |
| **English** | Die Oberfläche bleibt auf Englisch. |

Die Auswahl gilt nur in diesem Browser und bleibt nach einem Neuladen erhalten. Andere Benutzer und Browser behalten ihre eigene Wahl. Die Sprache ändert Oberflächentexte wie Menüs, Dialoge, Widget-Palette; die separat wählbare Projekt-/Widget-Sprache steuert die unterstützten Eigenschaften. Selbst vergebene Projekt- und Widget-Namen sowie Widget-Inhalte werden nicht übersetzt.

## Tastatur und Maus

| Aktion | Bedienung |
| --- | --- |
| Rückgängig | `Strg+Z` (macOS: `⌘+Z`) |
| Wiederholen | `Strg+Y` oder `Strg+Umschalt+Z` (macOS: `⌘+Y` oder `⌘+Umschalt+Z`) |
| Widget zur Mehrfachauswahl hinzufügen oder daraus entfernen | `Strg+Umschalt` gedrückt halten und das Widget anklicken |
| Freien Anfangs- oder Endpunkt einer Verbindung verschieben | Punkt mit der Maus ziehen; fokussierten Punkt mit den Pfeiltasten in 1-Pixel-Schritten bewegen |
| Linienpunkt schneller bewegen | Beim Drücken einer Pfeiltaste zusätzlich `Umschalt` halten: 10 Pixel pro Schritt |
| Angedockten Linienpunkt lösen | `Strg` halten und den Punkt ziehen; mit `Strg` plus Pfeiltaste ebenfalls möglich |
| Ganze Verbindungslinie verschieben | Freie Linie ziehen; bei angedockter Linie `Alt` halten und ziehen. Bestehende Andockverbindungen werden dabei gelöst. Einzelne Punktgriffe bewegen keine Mehrfachauswahl; Ziehen startet ab 6 px Bewegung. |
| Zwischen- oder Sammelpunkt einfügen | Linie anklicken, „Zwischenpunkt“ oder „Sammelpunkt“ wählen und mit **OK** bestätigen |

Die Kürzel für Rückgängig/Wiederholen gelten, wenn der Fokus nicht in einem Eingabefeld, Textbereich oder Auswahlfeld liegt. Ausschneiden, Kopieren und Einfügen sind über Schaltflächen und seit 0.1.291 über `Strg+X/C/V` möglich; die oben genannten Fokusregeln bleiben wirksam.

## Verbindungslinien und Andockpunkte

Aktiviere **Andockpunkte** in den Eigenschaften eines Ziel-Widgets. Bei neuen Widgets sind alle Punkte aus. **Alle Punkte** schaltet die zwölf Positionen gemeinsam; einzelne Punkte können danach angepasst werden. Die Gruppen-Checkbox aktiviert oder deaktiviert den gesamten Bereich. Die Enden einer SVG-Verbindung lassen sich auf aktive Punkte ziehen. Ein Zwischenpunkt teilt den Pfad in weitere Segmente; nur ein ausdrücklich aktivierter **Sammelpunkt** kann von anderen Linien als Kopplung ausgewählt werden. Eine bloße Kreuzung verbindet Linien nicht. Für die Darstellung stehen unter anderem Linie, Zickzack-/Mehrpunktpfad, Farben, Dicke, Pfeilspitzen, Animation und z-index bereit.

## Sichtbarkeit und Filter


**Generell** und **Sichtbarkeit** sind bei jedem Widget vorhanden und standardmäßig deaktiviert. „Generell“ enthält unter anderem Name, Kommentar, CSS-Klasse, Filterwort und Sperre. Der Editor-Filter kann Widgets anhand des Filterworts ausblenden oder nur passende anzeigen. Die Sichtbarkeit kann in der Runtime einen Home-Assistant-Zustand mit Bedingung und Vergleichswert prüfen; gruppenbezogene Regeln verwenden die bekannte HA-Ingress-Identität. In der Runtime richten sich Sichtbarkeitsregeln nach den gebundenen HA-Zuständen. „Nur für Gruppen“ verwendet die bekannte HA-Ingress-Identität; unbekannte Betrachter erhalten keine Gruppen. Das blendet Elemente aus, ersetzt aber keine HA-Zugriffsrechte.
