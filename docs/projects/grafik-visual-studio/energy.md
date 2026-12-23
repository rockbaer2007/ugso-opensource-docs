---
title: Energy – Widgets
description: Energiefluss, Verbrauch, Batteriespeicher und Preise als externes Widgetset für Home Assistant.
---

# Energy – Widgets

**Ab Studio 0.1.308:** Das vorhandene Energy-Paket 0.1.1 erhält optional [native HA-Langzeitstatistik und ein bis vier getrennte feste Energietarife](./editor#energy-statistics), einschließlich archivierter Quellen ohne Live-Entität. Beide Gruppen starten deaktiviert; der bisherige Recorder-Modus bleibt Standard. Vollständige Stunden, Datenlücken, Preisgrenzen und den lokalen/realen Prüfstand beachten.

**Energy 0.1.1** ist ein eigenes externes Set für **Grafik Visual Studio 0.1.255 oder neuer**. Es gehört nicht zum Industrial-Paket. Entitätenauswahl und Livewerte funktionieren im Editor und in der Runtime; die Zeitraumwahl bedient die Runtime lokal, ohne Zustände in Home Assistant zu schreiben.

## Originalprojekt und Herkunft

Vorbild ist [ioBroker.vis-2-widgets-energy](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy) von **bluefox / GermanBluefox und Mitwirkenden**, veröffentlicht unter der **MIT-Lizenz**. Die [Originaldokumentation](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy/tree/main/docs/de) erklärt die ioBroker-Version. Geprüfter Quellstand: [d0a53871](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy/commit/d0a53871ea7e57c5100de2a1f2ef7b2ee82059c7), 7. Oktober 2026.

Energy ist eine **eigenständige Home-Assistant-Anpassung von rockbaer2007**, keine unveränderte Portierung oder offizielle ioBroker-Veröffentlichung. Renderer, Symbole und HA-Anbindung sind neu implementiert; React-/vis-2-Quellcode und Originalbilder werden nicht eingebunden. Quelle und Lizenz stehen auch in der Paket-Anleitung.

## Bilder

Die Bilder zeigen die Runtime mit **Testdaten**, keine Live-Messungen.

![Energiefluss zwischen Netz, Haus, PV, Batteriespeicher und Wallbox](/images/grafik-visual-studio/energy-distribution.png)

| Batteriespeicher | Dynamischer Strompreis |
| --- | --- |
| ![Batterie mit Ladezustand, Leistung und Restzeit](/images/grafik-visual-studio/energy-battery.png) | ![Stündliche Strompreise mit günstigsten und teuersten Stunden](/images/grafik-visual-studio/energy-price.png) |

## Installation

1. Studio auf **0.1.255 oder neuer** aktualisieren und mit **Strg+F5** neu laden.
2. [ugso.energy.wg herunterladen](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/raw/master/ha_grafik_visual_studio/packages/energy/ugso.energy.wg).
3. Unter **Einstellungen → Widget-Pakete → Lokal** installieren. Das Set erscheint als **Energy** in der Widgetpalette.
4. Widget einfügen und die Messquellen mit **…** aus der Home-Assistant-Entitätenauswahl übernehmen.

Die Datei enthält acht deklarative Widgets, eigene SVG-Palettensymbole und Lizenz/Anleitung. Ausführbarer Paketcode ist nicht enthalten. [Quellcode und Paket-Anleitung](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/ha_grafik_visual_studio/packages/energy).

## Die acht Widgets

| Widget | Funktion und Messquellen |
| --- | --- |
| Energiefluss | Haus und Netz plus **1–10 Zusatzknoten**. Je Knoten Name, Farbe, Leistungsentität, Multiplikator, umkehrbare Flussrichtung und optional zweiter Wert mit Einheit. Flussanimation abschaltbar. |
| Energieverbrauch | Bis **sechs Recorder-Reihen** als Balken oder Linien, Zählerdifferenzen oder Summe einzelner Verbrauchsmengen; Stunden/Tag/Monat nach Zeitraum. |
| Verbrauchsvergleich | Aktuelle Werte von bis **sechs Geräten**, Balken/Linie/Kreis, Sortierung, Farbe und Einheit je Reihe. Unterschiedliche Einheiten werden nicht auf derselben Achse verrechnet. |
| Zeitauswahl | Tag, Woche, Monat oder Jahr, Datum sowie Zurück/Heute/Weiter. Ein Wähler kann mehrere Verlauf-Widgets derselben Seite steuern. |
| Autarkie und Eigenverbrauch | Zwei Ringe aus Erzeugung, Netzbezug/Einspeisung und optional Hausverbrauch. Ohne Hausquelle wird die Bilanz berechnet. |
| Batteriespeicher | Ladezustand, Leistung, Kapazität, gespeicherte Energie und rechnerische Zeit bis voll/leer. Vorzeichen für Laden wählbar, Leistung in W oder kW. |
| Energiekosten | Verbrauch × Bezugspreis + Grundgebühr pro Kalendertag − Einspeisevergütung; aktuelle Energiezähler oder Recorder-Zeitraum. Währung einstellbar. |
| Dynamischer Strompreis | JSON aus Zustand oder Attribut, Stundenbalken, aktuelle/günstige/teure Stunden und Durchschnitt. Negative Preise bleiben erhalten. |

## Einheiten und unbekannte Werte

**Multiplikatoren sind ausdrücklich einzustellen**: z. B. `0.001` für Wh → kWh oder W → kW. Ein W-Sensor wird nicht automatisch zu einem Energiezähler. Autarkie benötigt Werte derselben Art und Einheit: entweder Leistungen oder Energie desselben Zeitraums.

Netz positiv = Bezug, negativ = Einspeisung. Eine konfigurierte separate Einspeisequelle ersetzt die negative Netzkomponente. Energiefluss: positive Knotenwerte fließen standardmäßig zum Haus, negative davon weg; für Verbraucher oder anders herum zählende Batterien **Flussrichtung umkehren** aktivieren.

Ohne konfigurierte oder gültige Quelle erscheint **—**. Unbekannte Werte werden nicht durch erfundene Vorschauwerte ersetzt. Bei Nenner 0 bleiben Quoten unbekannt. Restzeit ist eine Schätzung aus aktueller Leistung und Kapazität, keine Vorhersage der Anlage.

## Recorder und Zeitauswahl

Für Verlauf und historische Kosten muss Home Assistant die numerischen Entitäten im **Recorder** speichern. In **ID der Zeitauswahl** die Widget-ID des Wählers derselben Seite eintragen, z. B. `widget-3`. Ohne Verknüpfung gelten eigener Zeitraum und Datum. Leer = aktuelles Datum.

**counter** berechnet Zählerdifferenzen mit gehaltenen Recorder-Zuständen. Unbekannte Zustände oder ein Zähler-Reset erzeugen eine Lücke; Rücksetzungen werden nicht als Verbrauch gerechnet. **sum** summiert einzelne Verbrauchsmengen und ist ungeeignet für kumulative Zähler. Laufende Zeiträume enthalten nur bereits erfasste Daten; zukünftige Abschnitte bleiben unbekannt. Eine Kosten-Gesamtsumme erscheint nur bei vollständigen gültigen Daten im bereits erfassten Teil.

Grenzen: **366 Tage**, **sechs Entitäten**, **20.000 Zustände je Reihe**. Zu große Antworten werden mit Hinweis abgebrochen. Zeitraumgrenzen folgen der lokalen Browserzeitzone. Alte Zeiträume können wegen der Recorder-Aufbewahrung fehlen. Diese Grenzen gelten für den Recorder-Modus. Ab Studio 0.1.308 ist [native HA-Langzeitstatistik](./editor#energy-statistics) zusätzlich verfügbar (acht Statistik-IDs, stündliche Änderungen in kWh); keine ioBroker-History und keine automatische Leistungsintegration. Grundgebühren gelten für den ausgewählten Kalenderzeitraum; im Live-Kostenmodus müssen die Zählerwerte dazu passen.

## Praxisprüfung mit echten Zählern {#real-meter-check-323}

Am 22. Dezember 2026 mit Studio 0.1.323 / HA 2026.12.3 auf Raspberry Pi nach vollständiger Sicherung geprüft: zwei echte MQTT-Zähler mit je Leistung, Bezug und Einspeisung sowie zwei lokalen Preis-Helfern. Nur lesender Zugang, keine Geräteschaltung. Live-Anzeigen und eigene Testansicht bleiben nach Speichern/Neuladen erhalten. Beide Recorder-Verbrauchsreihen steigen automatisch; die native abgeschlossene Statistikstunde stimmt mit den unabhängig aus HA exportierten Zählerdifferenzen überein. Alle sechs Sensoren haben den Statistikstatus „Kein Problem“, Runtime ohne isolierte Fehler.

Zwei getrennte Tarife mit eigenen Statistik-IDs und festen Bezugspreisen sind gespeichert und geprüft. **Die positive Tageskosten-Gesamtsumme bleibt offen:** Die Sensoren wurden mittags angelegt; deshalb fehlen die Morgenstunden. Fehlende Abdeckung bleibt unbekannt und wird nicht zu null. Nach Mitternacht mindestens eine abgeschlossene Statistikstunde des neuen Tages abwarten und dann beide Kosten und ihre Summe prüfen. Feste Widget-Preise werden separat eingestellt; Preis-Helfer sind keine automatisch übernommene historische Preisreihe. Kein reproduzierbarer Programmfehler, kein neues App-ZIP erforderlich. [Prüfbericht DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/meter-recorder-tariffs-20261222.md).

## Mehrstundenbericht auf Raspberry Pi {#multi-hour-check-323}

**Prüfstand 22. Dezember 2026: Studio 0.1.323 / HA 2026.12.3.** Nach frischer Vollsicherung zwei reale MQTT-Zähler in einer getrennten Prüfkopie beobachtet: **2 Stunden 8 Sekunden, 112 zeitgestempelte Stichproben**, ohne manuelles Neuladen während des Beobachtungszeitraums. Projekte und Einstellungen erhalten; keine Geräte geschaltet und keine Statistikwerte verändert.

- Beide Recorder-Verbrauchsreihen wurden automatisch fortgeschrieben. Zwei Stundenwechsel erschienen auch in der nativen HA-Langzeitstatistik ohne manuelle Statusabfrage.
- Zwei abgeschlossene Stundenintervalle stimmten je Zähler exakt mit unabhängig exportierten HA-Verlaufdaten überein. Abgeschlossene Stundenwerte blieben stabil.
- Anschließendes Speichern, Neuladen der separaten Runtime und des gesamten App-Rahmens sowie erneutes Öffnen des Prüfprojekts bestanden. Quellen, drei Prüfwidgets und getrennte feste Tarifzuordnungen blieben erhalten; laufende Werte aktualisierten sich weiter.
- Die abschließende Runtime-Diagnose meldete keine isolierten Fehler, alle fünf projektweiten Dienste waren aktiv. Eine DOM-Stichprobe erfasste einen Neuzeichenzustand ohne Diagrammtitel; die nächste Kontrolle rund fünf Sekunden später war vollständig. Keine dauerhafte Leerdatenanzeige beobachtet. Stichproben sind keine lückenlose Bildschirmaufzeichnung; größter Abstand rund zwei Minuten.

**Tageskosten bleiben ein eigener offener Prüfpunkt.** Am Anlagetag fehlten weiterhin die Morgenstunden; Einzelkosten und Gesamtsumme blieben deshalb korrekt unbekannt. Die Nachprüfung am selben Tag bestätigte diese Datenlücke. Stundenvergleiche belegen keine vollständige Tagesabrechnung. Erst nach Tageswechsel mit vollständiger Abdeckung ab Mitternacht und mindestens einer abgeschlossenen Statistikstunde erneut auf Nutzerzuruf prüfen; keine automatische Fortsetzung eingerichtet. Feste Widgetpreise sind keine dynamische Bindung an Preis-Helfer.

Dieser öffentliche Bericht enthält keine privaten Zählerstände, Verbrauchs- oder Preiswerte, Kosten, Zugangsdaten oder Rohdatenexporte. Die detaillierten Messbelege bleiben lokal. Kein reproduzierbarer Programmfehler aus diesem Lauf, keine neue App-Version und kein neues ZIP erforderlich.

## Tageskosten nach Stromausfall geprüft {#daily-cost-outage-323}

**Nachprüfung am 23. Dezember 2026 mit Studio 0.1.323 / HA 2026.12.3 auf Raspberry Pi, nach frischer Vollsicherung.** Positive getrennte Kosten beider Tarife und ihre Gesamtsumme sind jetzt für den abgeschlossenen Teil des laufenden Tages **von Mitternacht bis 17 Uhr** unabhängig geprüft. Damit ist die zuvor offene positive Tageskostenanzeige für diesen Zeitraum bestätigt; eine fertige 24-Stunden-Abrechnung ist damit nicht belegt.

- Alle **17 abgeschlossenen Stundenintervalle je Bezugszähler (34 Werte)** stimmen exakt mit unabhängig exportierten HA-Verlaufdaten überein. Beide Einspeise-Tagesdifferenzen sind ebenfalls bestätigt; keine Zählerrücksetzung beobachtet. Feste Tarifzuordnungen und Kosten getrennt sowie als Summe nachgerechnet.
- Der Stromausfall ist durch `unavailable` und `unknown` mit anschließender numerischer Rückkehr erkennbar. Daraus lässt sich die tatsächliche Ausfalldauer nicht exakt bestimmen. **Keine ununterbrochene Recorder-Verfügbarkeit behauptet:** Das Recorder-Verbrauchsdiagramm lässt die betroffene Stunde aus, die native HA-Statistik enthält sie dagegen. Ihre Energiemenge und die Tagesdifferenzen stimmen mit den kumulativen Zählerständen an den Zeitgrenzen überein. Dies bestätigt die Mengen und festen Kosten für den geprüften Zeitraum, keine sekundengenaue Lastverteilung während der Unterbrechung. Keine Lücke künstlich aufgefüllt oder Statistikwerte verändert.
- Editor und separate Runtime zeigen identische Ergebnisse; nach Runtime-Neuladen bleiben die abgeschlossenen Werte erhalten. Laufende Recorder-Werte aktualisieren sich automatisch, gehören aber erst nach Stundenabschluss zur nativen Kostensumme. Runtime-Diagnose ohne isolierte Fehler, alle fünf projektweiten Dienste aktiv.
- Projekte, Einstellungen und Tarifquellen erhalten. Keine Projektdefinition geändert oder gespeichert, keine Geräte geschaltet und kein Neustart ausgelöst. Temporäre Verlaufsfilter zurückgestellt. Keine neue App-Version oder ZIP erforderlich.

**Weiter offen:** Eine vollständig abgeschlossene Tagesabrechnung nach dem nächsten Tageswechsel unabhängig vergleichen; dieser Test beweist weder einen fertigen 24-Stunden-Tag noch ganztägig ununterbrochene Verfügbarkeit. Keine automatische Fortsetzung eingerichtet. Die früheren offenen Tageskostenhinweise oben beschreiben den Stand vom 22. Dezember; für den jetzt geprüften laufenden Tageszeitraum sind sie erledigt.

Private Zählerstände, Verbrauchs-, Preis- und Kostenwerte, genaue Ausfallzeitpunkte, Zugangsdaten und Rohdatenexporte bleiben lokal. Dieser Bericht veröffentlicht ausschließlich Prüfumfang, Ergebnis und Grenzen.

## Preisdaten

Unterstützt werden Arrays im Zustand oder einem ausgewählten Attribut, auch in `prices`, `today`, `data`, `values` oder `result` verschachtelt. Zeitfelder werden aus `startsAt`, `start_timestamp`, `start`, `date`, `x` erkannt; Preisfelder aus `total`, `marketprice`, `price`, `value`, `y`. Andere Namen lassen sich eintragen. Zeitstempel können ISO, Sekunden oder Millisekunden sein. Ein Zahlenarray entspricht den Stunden des heutigen lokalen Tages.

Preisfaktor zur Quelle einstellen: **100** für EUR/kWh → ct/kWh, **0.1** für EUR/MWh → ct/kWh. Nur ab jetzt, Stundenanzahl sowie günstige/teure Stunden und deren Farben sind einstellbar.

## Unterschiede zum Original

Die acht Widgetarten orientieren sich am Original; Einstellungen und Anbindung sind an Studio und Home Assistant angepasst. Diese erste Version bietet lokale Zeitraumwahl und Recorder-Zustände, keine ioBroker-OIDs oder History-Instanzen, keine vollständige Übernahme aller vis-2-Layout-/Diagrammoptionen und keine direkten Geräteschreibfunktionen.
