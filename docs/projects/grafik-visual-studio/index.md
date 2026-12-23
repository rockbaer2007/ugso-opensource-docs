---
title: HA Grafik Visual Studio
description: "Das etwas andere Dashboard für Home Assistant: aktueller Entwicklungsstand und Bedienung."
---

# HA Grafik Visual Studio

**Tageskosten-Nachprüfung am 23.12.2026 erfolgreich:** Beide Tarife und Gesamtsumme von Mitternacht bis 17 Uhr unabhängig abgeglichen, einschließlich kurzer Verfügbarkeitsunterbrechung. Laufender Tageszeitraum geprüft; vollständiger 24-Stunden-Abschluss bleibt offen. [Bericht ohne private Messwerte](./energy#daily-cost-outage-323).

**Mehrstundenprüfung am 22.12.2026 abgeschlossen:** Zwei reale Zähler über zwei Stunden beobachtet, zwei automatische Stundenwechsel mit unabhängigem HA-Verlauf abgeglichen, Speichern/Neuladen bestanden. Vollständige Tageskosten bleiben wegen fehlender Morgenstunden offen. [Öffentlicher Bericht ohne private Messwerte](./energy#multi-hour-check-323).

**Echter Android-Tablet-Test am 21.12.2026 erfolgreich:** Schlafen/Aufwecken, WLAN-Rückkehr und Energiesparen laut Nutzer ohne Fehler oder manuelles Neuladen. [Prüfbericht und Grenzen](./devices-tablet#android-tablet-323).

**0.1.323 — Material-Attribute und aktuelle Praxisberichte.** [Fix und Update-ZIP](./editor#material-attributes-323) · [Tablet-Rückkehr](./editor#tablet-return-323) · [Zwei Stunden Stabilität plus einstündiger Nachtest auf Pi .179](./editor#stability-pi179-323).

**Sieben geprüfte Widgetpaket-Updates auf Pi .179.** [DE/EN/FR](./editor#package-catalog-sync)

**0.1.322 — Paketkatalog mit tatsächlicher App-Version.** [DE/EN/FR](./editor#package-version-322)

**0.1.321 — Französische Oberfläche.** [DE/EN/FR](./editor#french-ui-321)


**0.1.320 — Tabellen-Zellbedingungen.** [DE/EN/FR](./editor#table-cells-320)


**0.1.319 — HA Input / Segment Clock.** [DE/EN/FR](./editor#input-segment-319)


**0.1.318 — Wetter-/Heizungs-Raumauswahl anhand von HA-Bereichen.** [DE/EN/FR](./editor#ha-areas-318)


**0.1.317 — Mediaplayer mit Shuffle/Repeat, Albuminformationen und optionalen Größen.** [DE/EN/FR](./editor#media-player-317)

**0.1.316 — Material-Darstellungsvorlagen mit Bestätigung und schematischer Vorschau.** [DE/EN/FR](./editor#material-presets-316)

**0.1.315 — Gauges-/Energy-Varianten und korrigierte Einspeise-/Quellenberechnung.** [DE/EN/FR](./editor#gauge-energy-variants-315)

**0.1.314 — Interaktiv: Effekte, Themes, Digital-/Flip-Uhren und Rahmen.** [DE/EN/FR](./editor#interactive-design-314)

**0.1.313 — Neu: Technic-Textzeilen, sichere Material-Texteingaben und Gauge-Details.** [DE/EN/FR](./editor#widget-details-313)

**Studio 0.1.312:** [Widget-Fehlerisolierung und projektweite Browserdienste](./editor#runtime-health) in DE/EN/FR. 500 Node-/216 Python-Tests sowie Live-Test auf .193 / HA 2026.12.2 erfolgreich, einschließlich 192 Typen in 14 Sets, Fehlertrennung und automatischer Live-Werte. Projekte/Einstellungen erhalten; eigene Testobjekte bereinigt, keine Geräteschaltungen. [ZIP und Prüfberichte](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.312).

**Studio 0.1.311:** [Runtime-/Tablet-Fernsteuerung aus HA](./editor#runtime-remote) in DE/EN/FR, vier kurz gültige Befehle und getrennte App-/Browser-Freigaben. 490 Node-/216 Python-Tests sowie Live-Test .193 / HA 2026.12.2 erfolgreich. Projekte/Einstellungen erhalten; Freigaben nach Test wieder aus. [ZIP, HA-Integration und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.311).

**Studio 0.1.310:** [Serverseitige Projekt-, Seiten-, Editor- und Aktionsrechte](./editor#access-rights) in DE/EN/FR, zunächst ausgeschaltet. 482 Node-/197 Python-Tests und Live-Test auf .193 / HA 2026.12.2 erfolgreich. Projekte/Einstellungen erhalten; nach Test Rechte ausgeschaltet und Testregeln entfernt. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.310).

**Studio 0.1.309:** [Projektweite Stilvorlagen und lokale Ausnahmen](./editor#project-styles) in DE/EN/FR. Explizite Zuweisung, gespeicherte Einzelwerte und Industrial-Gehäuse erhalten. 479 Node-/173 Python-Tests und Live-Test auf .193 / HA 2026.12.2 erfolgreich. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.309).

**Studio 0.1.308:** [Native HA-Langzeitstatistik und getrennte Energietarife](./editor#energy-statistics): Stunden in kWh, eigene Preise für bis zu vier Tarife und getrennte Währungssummen. 469 Node-/172 Python-Tests und Prüfung auf .193 / HA 2026.12.2 erfolgreich. Zwei Archivstunden nativ abgeglichen; Tageskosten bei Lücken unbekannt. Projekte/Einstellungen erhalten. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.308).

**Studio 0.1.307:** [Gemeinsamer Aktionseditor](./editor#action-editor) für Szenen, Skripte und Taster in DE/EN/FR. Drei Gesten, optionale Bestätigung, Szenenübergang und typisierte Skriptvariablen. 460 Node-/164 Python-Tests und Prüfung auf .193 / HA 2026.12.2 mit künstlichen Zuständen erfolgreich, ohne Geräteschaltungen. Projekte und Einstellungen erhalten. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.307).

**Studio 0.1.306:** Sechs weitere [Gerätedomänen](./editor#device-domains): Rollladen, Ventilator, Mediaplayer, Schloss, Saugroboter und Binärkontakt, jeweils als Kachel und Grundrisssymbol. DE/EN/FR, Fähigkeitsprüfung und bestätigtes Entriegeln. Bestehende Projekte bleiben erhalten. 451 Node- und 159 Python-Tests erfolgreich; auf .193 mit HA 2026.12.2 ohne Geräteschaltungen geprüft. Projekte und Einstellungen erhalten. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.306).

**Studio 0.1.305:** Seiten aus HA-Bereichen, Etagen,
Labels oder Geräten erzeugen, mit Auswahl und Vorschau in DE/EN/FR.
Bestehende Seiten bleiben erhalten; neue Kacheln starten mit Nur lesen.
[Bedienung und Grenzen](./editor#page-generator).
444 Node- und 155 Python-Tests erfolgreich; auf .193 mit HA 2026.12.2 getestet.
Projekte und Einstellungen erhalten. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.305).

**Studio 0.1.304:** Grafische Eigenschaftsbindungen und
verschachtelte Mehrfachbedingungen mit Live-Vorschau in DE/EN/FR.
Neue Regeln starten deaktiviert; bestehende Projekte bleiben erhalten.
[Bedienung und Grenzen](./editor#property-bindings).
435 Node- und 151 Python-Tests erfolgreich. Auf .193 mit HA 2026.12.2 getestet;
Projekte und Einstellungen erhalten. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.304).

**Studio 0.1.303:** Responsive Sektionen, Auflösungsprofile und
Seiteneinstellungen mit DE/EN/FR-Dialog. Bestehende freie Layouts bleiben erhalten.
[Bedienung, Grenzen und Prüfstand](./editor#responsive-layout). Auf .193 mit
HA 2026.12.2 getestet: Umbrüche, verbundene Widgets, Profile, Einpassen, Navigation
und Speicherung. Projekte und Einstellungen erhalten.
[ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.303).

**Studio 0.1.302:** gemeinsame HA-Push-Verbindung mit Bereitschaftsanzeige
und projektübergreifende Entitätsverwendungssuche mit direkten Widget-Verweisen.
Projekte und Einstellungen bleiben erhalten. [Bedienung und Grenzen](./editor#ha-session-usage).
Auf .193 mit HA 2026.12.2 geprüft: Live-Werte, gemeinsame Verbindung, Suchtreffer in
zwei Projekten und verschachtelten Tabs, DE/EN/FR sowie Wiederanmeldung nach App-Neustart.
Ursprüngliche Projekte und Einstellungen erhalten; Experimentell-Kennzeichnung entfernt.
[ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.302).

**Studio 0.1.301:** Vollständige Projektpakete (`.gvsp.zip`) mit lokalen Medien,
Widget-Paketen, Prüfsummen und Entitätszuordnung sowie automatische Projektversionen
mit Vergleich, Wiederherstellung und Speicherkonfliktschutz. Bestehende Projekte
und Einstellungen bleiben erhalten. [Bedienung und Grenzen](./editor#project-packages-history).
Geprüft auf .193 mit HA 2026.12.2: Projektpaket-Rundlauf mit zwei Seiten und Medien,
Versionsvergleich und Wiederherstellung. 406 Node- und 133 Python-Tests erfolgreich.
Die neuen Dialoge unterstützen DE/EN/FR. [ZIP und Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.301).

**Studio 0.1.300 (12. November 2026).** Seiten direkt an den Seitenreitern importieren und exportieren. Interne Widget-Verweise beim Import und Duplizieren auf dem [Testsystem ARM (Pi 5)](/sammlung/testsysteme#testsystem-arm) und [Testsystem PC (64)](/sammlung/testsysteme#testsystem-pc) nach Vollbackup geprüft. [Bedienung im Editor](./editor) · [GitHub-Update](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.300).

**Studio 0.1.299:** [Zuletzt benutzt, Miniaturpalette und Runtime-Start/Stopp](./palette-runtime). Bis zu zwölf unterschiedliche zuletzt eingefügte Widgettypen bleiben browserlokal erhalten. Die Runtime startet direkt neben den Seitenreitern über der Arbeitsfläche; das separate Fenster bleibt verfügbar. Einstellungen und Projekte bleiben erhalten.

## Aktueller Prüfstand und nächste Schritte

**Stand 21. Dezember 2026, Studio 0.1.323.** Alle Punkte 1–15 des bisherigen VIS2-Vergleichs und die vorgesehenen Widgetpack-Ergänzungen sind umgesetzt. Die vollständige Studio-Oberfläche unterstützt seit 0.1.321 DE/EN/FR. Material-Attributfix, Browser-Rückkehr, Wiederverbindung nach Studio-Ausfall sowie zwei getrennte Stabilitätsläufe auf Pi .179 / HA 2026.12.3 sind geprüft. [Ergebnisse und Grenzen](./editor#stability-pi179-323). Projekte und Einstellungen blieben erhalten; keine Geräte geschaltet.

Offen bleiben:

1. **Weitere Tablet-Abdeckung:** Der einzelne Android-Browser-Praxistest ist erfolgreich dokumentiert. Genaue Gerätedaten können nachgereicht werden; iPadOS, andere Geräte und längere Standby-/Roaming-/Anmeldungsfälle bleiben ungeprüft.
2. **Abgeschlossener Abrechnungstag:** Positive Kosten beider Tarife und ihre Summe sind am 23. Dezember für den laufenden Tag bis 17 Uhr unabhängig bestätigt, trotz kurzer Recorder-Unterbrechung. Noch offen ist der Vergleich eines vollständig abgeschlossenen Tages nach Tageswechsel. [Prüfstand und Ausfallgrenzen](./energy#daily-cost-outage-323).
3. **Weitere Geräteabdeckung:** Climate-Sonderfunktionen und Companion auf realer Hardware ergänzend prüfen. Die bisherigen Ergebnisse belegen keine vollständige Abdeckung aller Widgetoptionen oder Geräte.

**Nächster Praxisschritt:** Mit den vorhandenen Zählerquellen nach Tageswechsel einen vollständig abgeschlossenen Abrechnungstag vergleichen; keine fehlenden Stunden künstlich ergänzen. Zusätzliche Tablet-/Gerätefälle nach Bedarf. Widget-Fehlerisolierung und projektweite Browserdienste sind seit 0.1.312 umgesetzt und keine offenen Basisaufgaben. Größere Produktideen stehen getrennt unter „Geplante Erweiterungen“.

**Studio 0.1.297:** Neues integriertes [Geräte-Set und Tablet-Funktionen](./devices-tablet): fünf Gerätetypen jeweils als Kachel und Grundriss-Marker, Live-Werte in Überschriften, Tablet-Rückkehr, optionale Inaktivitäts-Startseite und bedarfsgerechte Renderer. Paketänderungen und optionale Fähigkeiten werden ohne Neustart angezeigt. Auf dem Testsystem ARM (Pi 5) und Testsystem PC (64) geprüft; Einstellungen und Projekte bleiben erhalten. [GitHub-Update 0.1.297](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.297).

**Studio 0.1.296:** Die übrigen **62 Widgettypen** erhalten DE/EN/FR-Eigenschaften und Laufzeitmeldungen, optionale Climate-Steuerung sowie Quellen-/Attribut-/Einheitenprüfung. Bestehende Projekte und Paketversionen bleiben gültig; neue Gruppen starten deaktiviert. [Anleitung und Grenzen](./ha-quellen-climate). Echte Geräte/Companion sind durch simulierte Tests noch nicht bestätigt. [Prüfbericht](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/remaining-widget-audit-2026-10-12.md).

Seit **0.1.289** wechselt **Speichern** während des Speicherns kurz die Farbe: **Orange** bei laufender Anfrage, **Grün** nach Erfolg und **Rot** bei einem Fehler. Nach 1,4 Sekunden kehrt die normale Farbe zurück. Das gilt auch für Autospeichern und funktioniert bei heller und dunkler Darstellung.

Ab **Studio 0.1.287** haben **alle Widgets** oben im Reiter **WIDGET** die Checkbox **In Runtime verstecken**. Sie blendet das Widget unabhängig vom Z-Index in der Runtime aus; im Editor bleibt es bearbeitbar. Berechnungen und Datenfluss bleiben aktiv, auch bei ausgeblendeten Number-Widgets und MathBoxen. Das Projekt nach der Änderung speichern.

Weitere Änderungen bis **Studio 0.1.285**: [SVG-Line](./svg-line) und Wert-Verbindung erhalten vertikale Startpositionen und senkrechte rechtwinklige Pfadführung sowie weniger empfindliches Punktziehen. [Poti-Ausgänge](./industrial) steuern die Linienanimation direkt. Das [Number→Math-Beispiel](./svg-linebox-math) erklärt `O - P` für den Batterie-Nettofluss; [Galerie](./bildergalerie) mit Editorbild vor der animierten Demo.

Neu ab Studio **0.1.280**: [Solar 0.1.3](./solar) bietet sieben Linienpunkte an der Unterkante des Solo-Wechselrichters. Enthält außerdem vier Solarpanel-Eingänge am Stapel-Kopfteil, Batterieanschlüsse an der Gehäusenaht, getrennte Batterie-Wertfarben und ein spiegelbares Solarpanel mit Standfuß.

Neu ab Studio **0.1.215**: Das externe [Material-Design-Set 1.0.0](materialdesign.md) enthält **49 Widget-Einträge**, Autocomplete, Eingaben, Buttons, Anzeigen, Listen, Diagramme, Kalender und Seitenlayouts. Ein Vergleichsprojekt bereitet die Prüfung Widget für Widget vor.

Neu ab Studio **0.1.214**: Material-Design-Paket **0.3.0** ergänzt [Dialog iFrame](materialdesign.md) als drittes Widget mit Quelle, Sandbox, Scrolloptionen und kompaktem/erweitertem Dialoglayout.

Neu ab Studio **0.1.210**: Das externe [Material-Design-Set](materialdesign.md) startet mit **Preview Color Schemes**, 26 Farbreihen und Klassisch/Material 3/Projektstandard. Paket 0.1.0 ist für den Registrierungstest im Community-Katalog vorbereitet.

## Paketkatalog und Downloads

Das Paket **Wetter und Heizung 1.7.1** zeigt für sieben Widgets die jeweiligen Original-Vorschaubilder aus [ioBroker weather-and-heating](https://github.com/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating). „Meinen Vermieter informieren“ erhält ein Briefsymbol, da die im Original referenzierte Bilddatei fehlt. Die MIT-Lizenz der Originalbilder liegt dem Paket bei. Das Update ändert ausschließlich Widget-Bilder; bestehende Einstellungen bleiben erhalten. Für das Bild-Update wird Studio **0.1.216** oder neuer benötigt.

Ab Katalog-Webseite **0.1.11** wird ein bei der Registrierung hochgeladenes Originalpaket privat für die Adminprüfung gespeichert. Analyse und Freigabe verwenden diese Datei ohne erneuten Upload; eine neue Datei kann optional als Ersatz hochgeladen werden. Die Administration kann das Original herunterladen. SHA-256 erkennt Änderungen. Die private Kopie wird nach Freigabe, Ablehnung, Löschung oder Ablauf der 90-Tage-Aufbewahrung entfernt. Bei älteren Einreichungen ist einmalig ein erneuter Upload nötig, weil frühere Versionen die Datei nur analysiert haben.

Ab Katalog-Webseite **0.1.10** akzeptiert die Widget-Registrierung ausschließlich `.wg`, die Tool-Registrierung ausschließlich `.tp`. Die Dateiauswahl zeigt nur die passende Endung. Der Server prüft die Endung von Upload-Dateinamen und Download-Link-Pfaden sowie weiterhin Paketinhalt und Manifest-Typ. Die Upload-Prüfung gilt auch in der Administration.

Mit Katalog-Webseite **0.1.9** fragt die Registrierung nach neuen Studio-Funktionen (Ja/Nein/Unsicher); bei Ja oder Unsicher ist eine Beschreibung erforderlich und die Mindestversion kann als „Noch unbekannt“ angegeben werden. Bei Nein ist eine konkrete Mindestversion Pflicht. Die Administration legt die Mindestversion bei der Prüfung und nach einer erforderlichen Studio-Anpassung fest; vor der Freigabe muss eine konkrete Version eingetragen sein. Ein optionaler Paket-Upload erkennt die verwendeten Renderer/Aktionen; ohne Datei erfolgt die Analyse in der Administration. Unbekannte Funktionen erhalten „Studio-Anpassung erforderlich“ und bleiben bis zur Umsetzung und erneuten Prüfung außerhalb des öffentlichen Katalogs. Das Webseiten-Update muss vom Betreiber hochgeladen werden.

Ab Studio **0.1.212** kennzeichnet ein rotes `mdi:alert`-Symbol die GitHub-Auswahl und den Installationshinweis bei Widget- und Tool-Paketen. Vor der Installation muss das Installationsrisiko bestätigt werden.

Ab Studio **0.1.213** erhalten verfügbare Paketupdates einen grünen Kartenrahmen. Bei neuen, kompatiblen Paketen wird nur der **Installieren**-Button blau hervorgehoben. Nach erfolgreicher Installation oder Aktualisierung entfällt die Markierung.

Studio erkennt neue freigegebene Paketversionen beim Öffnen der Paketeinstellungen oder über **Katalog aktualisieren** und bietet **Aktualisieren** an. Dafür müssen die Paket-IDs übereinstimmen; das gilt auch für vorher lokal oder über GitHub installierte Pakete. Updates werden bewusst installiert. Beliebige GitHub-Repositories werden nicht automatisch überwacht.

Widget-Pakete, Tool-Pakete und Zusatztools findest du zentral im [UGSo-Paketkatalog auf visualstudio.ugso-software.de](https://visualstudio.ugso-software.de/?lang=de). Dazu gehören Technic, Wetter/Heizung, der Colorpicker sowie **Widget Test** und **Tools Test** für die Prüfung der Paketinstallation. Der **Packer für Windows und Linux** steht dort unter **Zusatztools** bereit. Beschreibung und Anleitung bleiben auf dieser Open-Source-Seite; Paketdateien werden über die Katalog-Subdomain angeboten.

**Das etwas andere Dashboard für Home Assistant.** Grafik Visual Studio ist eine Home-Assistant-App mit freier Editorfläche, Widgets und getrennter Runtime. Offene Erweiterungen werden in der Projekt-Roadmap geführt.

[Editor und Tastenkombinationen](./editor) · [Alle 74 Widgets](./widgets) · [SVG-Line](./svg-line) · [SVG LineBox mit Videos](./svg-linebox) · [SVG LineBox Math](./svg-linebox-math) · [Widget-Paket-Schnittstelle](./widget-pakete) · [Tool-Paket-Schnittstelle](./tool-pakete) · [Packer für Pakete](./packer) · [Quellcode und Home-Assistant-App](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/ha_grafik_visual_studio)

![Editor von HA Grafik Visual Studio mit Widget-Palette und SVG-Verbindungslinien](/images/grafik-visual-studio/editor-zeichnung.png)

*Editoransicht mit gezeichneten Verbindungslinien. [Bild in voller Auflösung öffnen](/images/grafik-visual-studio/editor-zeichnung.png).*

## Was derzeit möglich ist

Ab Studio **0.1.222** ist die Arbeitsfläche im hellen Theme grau mit anthrazitfarbenen Rasterlinien. Im dunklen Theme bleibt der bisherige Hintergrund erhalten; etwas hellere Rasterlinien erleichtern die Orientierung. Diese Darstellung betrifft den Editor. Die Runtime verwendet weiterhin den gespeicherten Seitenhintergrund.

Ab Studio **0.1.221** folgt die Oberfläche automatisch der Hell-/Dunkel-Einstellung, die der Browser meldet. Werkzeugleiste, Seitenleisten, Dialoge und Eingabefelder wechseln auch während der Nutzung ohne Neuladen. Gespeicherte Seitenhintergründe und Widgetfarben bleiben erhalten; der Theme-Wechsel verändert keine gespeicherten Projekteinstellungen.

Ab Studio **0.1.220** öffnen neue Seiten direkt den Reiter **ANSICHT**. Dort stehen CSS allgemein, Hintergrund, Schrift und Text, Optionen, Navigation, Anwendungsleiste und responsive Einstellungen zur Verfügung. Die Bereiche lassen sich auf- und zuklappen, haben aber keine Aktivierungscheckboxen: Seitenwerte bleiben beim Speichern erhalten. Die Checkboxen für einzelne Optionen wie „Standard“ bleiben bestehen.

Ab Studio **0.1.218** erscheinen fehlgeschlagene HA-Schaltbefehle als rote Meldung in der Runtime mit Entity-ID und Fehlerursache. Ab **0.1.219** zeigt auch ein Klick auf einen gesperrten Switch den Grund an, beispielsweise einen fehlenden oder nicht verfügbaren HA-Zustand. Schaltbare Widgets bedienen Home Assistant in der Runtime; im Editor dient die Bedienung der Vorschau.

Ab Studio **0.1.217** sucht der Entitäten-Dialog nach Anzeigenamen, benutzerdefinierten und ursprünglichen Entitätsnamen, Entity-IDs sowie Gerätenamen. Mehrere Suchwörter dürfen über Entität und Gerät verteilt sein: **Licht Tv1** findet beispielsweise eine Entität namens „Licht“ am Gerät „TV1“. Die Suche ignoriert Groß-/Kleinschreibung; passende Gerätegruppen werden während der Suche automatisch aufgeklappt.

- Im Dateien-Fenster sucht das Suchfeld in allen Unterordnern von `/config/www/studio`, unabhängig vom geöffneten Ordner. Die Suche ignoriert Groß-/Kleinschreibung und berücksichtigt Dateinamen sowie Pfade. Treffer zeigen eine Bildvorschau und den relativen Pfad; Dateitypfilter und Bildübernahme bleiben nutzbar. Ein leeres Suchfeld zeigt wieder den geöffneten Ordner.
- Mehrfach ausgewählte Widgets lassen sich durch Ziehen eines ausgewählten Widgets gemeinsam verschieben, auch nach Kopieren und Einfügen. Ausgewählte SVG-Linien und Zwischenpunkte wandern mit; bestehende Andockverbindungen bleiben erhalten. Gesperrte Widgets verhindern das gemeinsame Verschieben. Ein Zug lässt sich als Ganzes rückgängig machen.
- Die Widget-Auswahlliste bleibt vor allen Widgets sichtbar. Ab **0.1.209** werden die angehakten Widgets über **Kopieren** und **Löschen** in der Werkzeugleiste bearbeitet; die doppelten Buttons unten in der Liste entfallen. Beim Löschen gilt der Bestätigungsdialog.
- Beim Löschen von Widgets erscheint ein Bestätigungsdialog mit den ausgewählten Widget-IDs. „Abbrechen“ oder Escape bricht ab; „Frage für die nächsten 5 Minuten unterdrücken“ überspringt weitere Löschfragen für fünf Minuten im geöffneten Editor. Löschen lässt sich weiterhin rückgängig machen.
- Die Widget-Auswahl übernimmt einzelne Häkchen und die Auswahl aller Widgets sofort in die Editorfläche. Signalbilder, Extrasteuerung und Andockpunkte sind bei neuen Widgets standardmäßig deaktiviert und lassen sich bei Bedarf aktivieren.
- Die Bildauswahl der Widgets verwendet ebenfalls `/config/www/studio`; übernommene und kopierte Bildpfade beginnen mit `/local/studio/`.
- Mehrere Projekte und benannte Seiten mit eigenen Abmessungen, Hintergrund und Widgets verwalten. Die Runtime zeigt sichtbare Seiten separat an.
- Widgets auf einer scrollbar erreichbaren Fläche platzieren, verschieben, skalieren, benennen und per z-index anordnen. Mehrfachauswahl, Ausrichtung, Größenabgleich, Kopieren, Einfügen sowie Rückgängig/Wiederholen sind im Editor vorhanden.
- 74 Widgets aus „HA Grafik – Basis“, „HA Grafik – Interaktiv“, „HA Grafik – Spezial“, „HA Grafik – Datenfluss“ und „HA Grafik – Gauges“ verwenden. Dazu gehören HTML, Bilder, Zahlen, Bedienelemente, Tabellen, Kalender, Dashboard-Einbettung, SVG-Linien, Berechnungen, Konverter und zehn Messinstrumente. Die Palette zeigt je nach Typ eine Vorschau oder ein Symbol.
- Eigenschaften für Layout, CSS, „Generell“, Sichtbarkeit und Andockpunkte bearbeiten. Der Editor-Widget-Filter verwendet das Feld „Filterwort“ aus „Generell“.
- Mit dem Spezial-Widget Verbindungslinien mit Zwischen- und explizit aktivierten Sammelpunkten, Farben, Pfeilspitzen und Animationen zeichnen. Kreuzende Linien koppeln sich nicht von selbst.
- Dateien aus Home Assistants `/config/www/studio`-Ordner auswählen und unterstützte Dateien hochladen. Der Dateienbrowser legt diesen Stammordner beim Öffnen automatisch an. Falls Schreibrechte fehlen, erscheint ein Hinweis zum manuellen Erstellen. Der Entitätenbrowser kann Entitäten und aktuelle Zustände suchen und Entity-IDs in Widget-Felder übernehmen.
- Änderungen automatisch nach einer einstellbaren Wartezeit speichern (standardmäßig fünf Sekunden) oder manuell speichern. Widgets lassen sich als JSON exportieren und importieren.
- Die Oberfläche übernimmt die Home-Assistant-Sprache: Deutsch bei deutscher HA-Sprache, sonst Englisch. Unter **Einstellungen → Sprache** kann jeder Browser **Automatisch**, **Deutsch** oder **English** wählen. Projekt- und Widget-Inhalte bleiben dabei unverändert.

## Ergänzungen bis 0.1.158

Die [Widget-Übersicht](./widgets) erklärt jetzt die VIS2-inspirierten Wertelisten, Bool HTML/Checkbox/Select, Table, HTML State, Bar, HTML/Navigation, Filter, String und Input val mit Bildern. CSS Allgemein bleibt bei jedem Widget aktiv. Umsteigerhinweise lassen sich unter Einstellungen → Allgemein abschalten.

**Dashboard in widget** unter Spezial bettet ein HA-Dashboard bis 800 × 640 Pixel ein. **View in widget** bleibt für Studio-Seiten zuständig. Unter [Datenfluss](./datenfluss) stehen Wert-Verbindung, Wert-Konverter und Wert-Berechnung bereit; [LineBox Math](./svg-linebox-math) bietet vier Rechnungen und eine einstellbare Darstellung.

## Geplante Erweiterungen

Grafik Visual Studio soll künftig nicht nur zum Erstellen, sondern auch zum Verteilen und unabhängigen Anzeigen von Visualisierungen dienen. Die folgenden Punkte sind Entwicklungsziele. Sie beschreiben noch keine vollständig verfügbaren Funktionen; Umfang und Reihenfolge können sich durch Testergebnisse und Rückmeldungen ändern. Der aktuelle Funktionsumfang steht unter **Was derzeit möglich ist**.

Vollständige Projektpakete und Projektversionsverlauf sind seit **0.1.301 bereits verfügbar** und gehören nicht mehr zu dieser Planung. [Projektimport/-export und Versionen](./editor#project-packages-history).
- **Separate Runtime auf einem eigenen Gerät:** Fertige Visualisierungen unabhängig vom Editor betreiben, beispielsweise auf einem Raspberry Pi als Wanddisplay oder Bedienpanel. Die Verbindung zu Home Assistant soll konfigurierbar sein. Die vorhandene Runtime-Ansicht bildet die Grundlage; ein eigenständiges Runtime-Paket für separate Geräte ist ein weiteres Ziel.
- **Koppel-App:** Eine ergänzende Anwendung soll die Einrichtung und Verbindung zwischen Studio, Runtime und Home Assistant erleichtern. Der genaue Funktionsumfang wird noch festgelegt.
- **Erweiterter Packer mit GitHub-Funktionen:** Widget- und Tool-Pakete lokal erstellen und optional ein GitHub-Repository anlegen sowie Paketversionen dort veröffentlichen. Lokales Packen soll weiterhin ohne GitHub möglich sein. Weitere Informationen zum vorhandenen Werkzeug stehen unter [Packer für Pakete](./packer).
- **Direkte Paketregistrierung aus dem Packer:** Pakete beim [Community-Katalog](https://visualstudio.ugso-software.de/?lang=de) einreichen, mit derselben Registrierung und denselben Angaben zu Lizenz, Autor, Datenschutz und Studio-Kompatibilität wie auf der Webseite. Die Aufnahme in den öffentlichen Katalog erfolgt weiterhin nach Prüfung.

### Was dazu dokumentiert werden soll

- **Übertragbarkeit:** Welche Ressourcen ein Export enthält, welche Erweiterungspakete am Ziel benötigt werden und welche Verbindungen dort neu eingerichtet werden müssen.
- **Zugangsdaten:** Wie Home-Assistant-Tokens und GitHub-Zugangsdaten behandelt werden. Ein normaler Projektexport soll keine unverschlüsselten Geheimnisse enthalten.
- **Runtime-Voraussetzungen:** Unterstützte Geräte, Einrichtung, Netzwerkverbindung und Verhalten bei einem Verbindungsabbruch.
- **Paketpflege und Kompatibilität:** Versionierung, Updates und das Zusammenspiel zwischen Studio, Runtime und Erweiterungspaketen.
- **Mitmachen:** Gesuchte Tester und Entwickler sowie Wege für Fehlerberichte und Vorschläge. Probleme können über die [GitHub-Issues](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/issues) gemeldet werden. Wer über einen Forenbeitrag zum Projekt kommt, kann den Autor auch über die Chatfunktion dieses Forums kontaktieren; Erfahrung mit ioBroker VIS/VIS2 ist willkommen.

## Vorgemerkt: Kalender-JSON-Integration

Geplant ist eine eigene Home-Assistant-Integration, die HA-Kalender für Kalender-Widgets und andere Verbraucher als JSON-Terminlisten bereitstellt. Die Terminanzahl soll der Sensorzustand sein; die vollständige Liste liegt im Attribut `events`. Zeitraum und Aktualisierung sollen einstellbar sein. Die direkte `calendar.*`-Anbindung des Terminkalenders ist bereits vorhanden; die wiederverwendbare Integration ist noch nicht implementiert.

## Grenzen des aktuellen Stands

Unterstützte Entitätsbindungen lesen in Editor und Runtime echte HA-Zustände; passende Bedienelemente schreiben über fest zugeordnete HA-Aktionen. Angebotene Funktionen hängen von Domäne, Gerätefähigkeiten und Berechtigungen ab. Anzeigen bleiben lesend; fehlende oder nicht verfügbare Werte sind keine bestätigten Live-Werte. Quellen, Attribute und Einheiten müssen zur jeweiligen Integration passen. Recorder-Verläufe ersetzen keine HA-Langzeitstatistiken. Gruppen-Sichtbarkeit ist eine Darstellungsregel auf Basis der bekannten Ingress-Identität, keine zusätzliche API-Zugriffskontrolle. Externe Einbettungen hängen von Anmeldung und Browserregeln ab. Der Editor-Filter wirkt nur auf die Editoransicht.

Die App hat einen normalen Home-Assistant-Ingress-Eintrag. Getrennte Seitenleisteneinträge für Editor und Runtime erfordern zusätzlich die Integration aus `custom_components/ha_grafik_visual_studio`; sie setzt Home Assistant OS oder Supervised mit Supervisor voraus. Die [Repository-README](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/README.md) enthält die Installationsschritte.

Die Bedienung ist von VIS2 inspiriert. Grafik Visual Studio ist eine eigenständige Implementierung; VIS2-Code und VIS2-Widgets werden nicht mitgeliefert.
