---
title: UGSo MariaDB Hygiene Manager
description: Erweiterung von RS DB Hygiene Manager für MariaDB, lesende Analyse und eine angepasste Oberfläche in DE/EN/FR.
---

# UGSo MariaDB Hygiene Manager

**Version 0.1.15** · HA-App im UGSo-Sammelrepo · Oberfläche DE/EN/FR

::: info Originalentwicklung: Raketenschnecke
**Die grundlegende Konzeption und Entwicklung stammen von Andreas Felsch (Raketenschnecke), dem Autor von [RS DB Hygiene Manager](https://github.com/Raketenschnecke/rs-db-hygiene-manager). UGSo hat diese Arbeit erweitert und angepasst.**

Dies ist ein Fork, keine eigenständig entwickelte Neuentwicklung. Cockpit, übersichtliche Kennzahlen, Diagramme, Tabellen, Regelwerk und Prognosen beruhen auf seiner hervorragenden Vorarbeit. Ursprüngliche MIT-Lizenz, Copyright und Verweise auf das Original bleiben erhalten. Vielen Dank an Raketenschnecke für diese Grundlage!
:::

## Was UGSo ergänzt hat

- MariaDB-Leseadapter für den HA-Recorder: passende SQL-Abfragen und Datentypen, Schema-Prüfung, gestreamte Ergebnisse und geschätzte Tabellen-/Indexgrößen.
- Lastmaßnahmen für MariaDB: begrenzte Abfragen, Pausen und manuell fortsetzbare Attributseiten mit gespeicherten Prüfpunkten. Keine feste CPU-Grenze.
- Kompakte UGSo-Oberfläche mit Sprachbuttons DE/EN/FR und Auto/Hell/Dunkel. Die übersichtlichen Anzeigen des Originals bleiben erhalten.
- Reine Zählvorschau und gesonderte Löschanbindung über den HA-Recorder mit Freigaben, begrenzten Transaktionen und Zielprüfung.
- Korrekturen bei Verbindungsdiagnose und PyMySQL-Abschluss. Seit 0.1.12 backendabhängige Hinweise; 0.1.13 verhindert die erneute Übersetzung bereits übersetzter Fragmente und korrigiert „Attributess“.

## Neu in 0.1.15: Hauptanalyse setzt automatisch fort

Die MariaDB-Hauptanalyse liest Zustände, Stundenstatistik, 5-Minuten-Statistik und Ereignisse in Paketen mit höchstens 5.000 Zeilen statt mit einer großen Gruppierungsabfrage. Cursor und Summen werden gemeinsam in Prüfpunkten gespeichert. Nach drei Minuten folgt eine **30 Sekunden lange, abbrechbare Entlastungspause**; danach läuft **derselbe Job automatisch weiter**. Kein weiterer Klick auf „Analyse starten“ ist nötig. Ein zweiter paralleler Start bleibt gesperrt.

Das Fünf-Sekunden-SQL-Limit und adaptive Abfragepausen bleiben aktiv. **Benutzerabbruch und SQL-Fehler sind echte Stopps**; fehlgeschlagene SQL-Abfragen werden nicht automatisch wiederholt. Ein gültiger Prüfpunkt bleibt zur bewussten Fortsetzung erhalten. Erst der vollständige Abschluss ersetzt den bisherigen Ergebnis-Cache atomar. Neue Daten oberhalb der Startgrenzen gehören zum nächsten Lauf; dies ist keine Transaktionsmomentaufnahme des laufenden Recorders.

Die **schwere Attributanalyse bleibt getrennt**: Sie braucht ihre eigene Freigabe und erhält nach der Hauptanalyse ein frisches Drei-Minuten-Budget. Sie setzt weiterhin nur manuell fort. Bei ihrer Unterbrechung heißt es korrekt **„Hauptanalyse abgeschlossen; Attributanalyse angehalten“**. Eine abgeschlossene Hauptanalyse wird nicht mehr fälschlich als angehalten gemeldet. Der SQLite-Ablauf bleibt unverändert.

### Erfolgreicher Test auf .197 · 1. Dezember 2026

Nach Sicherung und Update der bestehenden Repo-App auf **0.1.15** wurde die Hauptanalyse genau einmal gestartet und nach **46:54 Minuten** vollständig abgeschlossen. Automatische Pausen und Fortsetzungen im selben Job wurden beobachtet; kein zusätzlicher Startklick und kein SQL-Timeout. Das Protokoll meldete „Analyse fertig“, die Oberfläche zeigte den abgeschlossenen Lauf korrekt.

Die gerundeten Ergebnisanzeigen enthielten rund **10,9 Millionen Zustände**, **2,1 Millionen 5-Minuten-Statistikzeilen**, **3,5 Millionen Stundenstatistikzeilen**, **527.000 Ereignisse** und **4.498 Entitäten**. Dies sind Anzeigen des analysierten Stands, keine unabhängige Vollzählung des weiterlaufenden Recorders.

Die schwere Attributanalyse war für diesen Hauptanalyse-Test mit Zustimmung vorübergehend ausgeschaltet. Danach wurde die Freigabe wiederhergestellt und die App neu gestartet: Der vollständige Optionen-Vergleich entsprach dem gesicherten Ausgangsstand; Ergebnisse und Diagramm blieben erhalten. **Keine Recorderdaten oder Backups gelöscht, keine Löschintegration installiert oder aktiviert.** Dieser Test qualifiziert weder den separaten Attributlauf noch eine Löschung.

[Prüfbericht 0.1.15 mit Testumfang und Sicherung](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager/blob/main/docs/RELEASE_0.1.15.md)

## Installation im Sammelrepo

[UGSo HA Apps auf GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons) · [Repository zu Home Assistant hinzufügen](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Frockbaer2007%2Fugso-ha-mqtt-addons) · [Quellcode und MIT-Lizenz](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager) · [Release-ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ugso-mariadb-hygiene-v0.1.15)

Repository im HA-App-Store hinzufügen, danach **UGSo MariaDB Hygiene Manager** installieren. Die separate Integration ist für die lesende Analyse nicht nötig und wird nicht automatisch installiert oder aktiviert.

### MariaDB einrichten

`db_typ: mariadb` ist die Vorgabe. Bei der offiziellen MariaDB-App ist der Host normalerweise `core-mariadb`, Port `3306`. Datenbankname und Anmeldung müssen zur bestehenden Recorder-Datenbank passen. Für Analysen einen eigenen Benutzer mit ausschließlich SELECT-Rechten verwenden. Die optionale TLS-CA aktiviert Zertifikats- und Hostnamenprüfung. Die bestehende Recorder-URL bleibt unverändert; die App migriert keine Historie automatisch.

### SQLite einrichten

`db_typ: sqlite` wählen. Der übliche Pfad ist `/homeassistant/home-assistant_v2.db`; die Datei wird nur lesend geöffnet. Der geerbte SQLite-Analysepfad bleibt erhalten. MariaDB-Zeitlimits und fortsetzbare MariaDB-Attributseiten sind keine SQLite-Lastgarantie.

## Lokale Installation durch Repo-App ersetzen

**Ein Update derselben installierten App erhält Einstellungen und App-Daten. Der Wechsel von `local_…` zur Sammelrepo-App ist dagegen eine getrennte Installation und übernimmt nichts automatisch.**

1. Alte App und ihren Datenbestand sichern; Recorder-Historie zusätzlich nach dem bisherigen Sicherungsverfahren schützen.
2. Repo-App zunächst ohne automatische Analyse oder Löschfreigaben einrichten. Dieselbe Datenbankquelle und Anmeldung verwenden.
3. Regeln in der alten App exportieren und in der neuen App über die vorhandenen Regeln-Importfunktionen übertragen.
4. Analyse-Caches, Prüfpunkte und App-Protokolle werden nicht automatisch kopiert. Für deren vollständige Übernahme ist eine gesondert geprüfte App-Datenmigration erforderlich; 0.1.13 enthält keinen Assistenten dafür. Alternativ neue Analyse bewusst starten.
5. Verbindung, Regeln und Anzeige vergleichen. Alte Installation und Sicherung behalten, bis alles geprüft ist; automatische Jobs nicht parallel betreiben.

Die eigentliche Recorder-Historie bleibt in der vorhandenen MariaDB-/SQLite-Datenbank. Keinen leeren Recorder als Ersatz konfigurieren und die alte App nicht vor der Prüfung deinstallieren.

## Last und tatsächlicher Prüfstand

Start-/Nachtanalyse und schwere Attribute sind standardmäßig aus. MariaDB-Abfragen haben fünf Sekunden Zeitlimit und adaptive Pausen von 0,5–30 Sekunden. Die Hauptanalyse setzt nach jedem Drei-Minuten-Abschnitt und einer 30-Sekunden-Pause automatisch fort. Die getrennte schwere Attributlesung behält Seiten mit maximal 500 Zuständen und 100 Entitäten und ein eigenes Drei-Minuten-Budget; Prüfpunkte erlauben manuelles Fortsetzen. Auch lokale Aggregation/Ausgabe läuft in pausierten Seiten. Einzelabfragen können trotzdem Lastspitzen verursachen.

| Prüfung | Tatsächlich erreicht |
| --- | --- |
| Lokale 0.1.15 | 124 Python-Tests mit echter isolierter MariaDB 11.4.5 einschließlich Dump/Wiederherstellung und alle 19 UI-Tests bestanden; automatische Fortsetzung, Abbruch, SQL-Stopp, Attributstatus und künstliche SQLite-HTTP-Vorschau geprüft |
| Hauptanalyse 0.1.15 auf .197 | Vollständig in 46:54 Minuten mit automatischen Pausen/Fortsetzungen; Ergebnisse nach App-Neustart erhalten, ursprüngliche Optionen wiederhergestellt |
| MariaDB auf HA 2026.11.3 / Schema 53 | Zwei Installationen geprüft; Pi-Hauptanalyse lesend in 29,8 Sekunden |
| SQLite auf HA 2026.11.3 / Schema 53 | Hauptanalyse mit 0.1.11 in 0,4 Sekunden: 97.208 Zustände, 507 Entitäten, 7.378 Ereignisse; Tabellen und Diagramme geprüft |
| SQLite-Hinweise 0.1.12 | DE/EN/FR live geprüft, Dialoge abgebrochen, keine neue Analyse |
| Früherer großer MariaDB-Attributlauf | 1.309.719 Gruppen, 16.700 identische Ausgabezeilen; beaufsichtigte CPU-Stichproben maximal 8,92 % App und 5,71 % MariaDB |
| Begrenzter HA-Löschtest | Genau eine alte 5-Minuten-Testzeile entfernt, geschützte Vergleichsdaten unverändert; keine allgemeine Qualifizierung aller Löschläufe |

CPU-Werte sind App-Stichproben, keine Gesamtlast oder Zusicherung für andere Hardware. Die Übersetzungskorrektur 0.1.13 ist lokal geprüft; der letzte HA-Texttest lief mit 0.1.12. SQLite-Attributanalyse und SQLite-Löschintegration auf echtem HA sind nicht qualifiziert. Leere Kurz-/Langzeitstatistiken auf der SQLite-Testinstanz ersetzen keine Prüfung befüllter Statistiktabellen.

## Bereinigung bewusst freigeben

Recorder-Schema 53 ist die aktuelle Löschfreigabe. Analysen lesen nur. Tatsächliche Bereinigung benötigt die separate UGSo-Integration, passende Datenbank-/Serverprüfung, aktuellen Analysebestand, geprüfte Vorschau und ausdrücklich aktivierte Löschfreigabe. Eine Zählvorschau löscht nichts. Nicht pauschal wegen gelber Meldungen HA-Purge abschalten oder die Aufbewahrung auf Jahrzehnte erhöhen: Ohne funktionierenden Ersatz würde keine automatische Bereinigung mehr stattfinden.

EN/FR sind maschinell unterstützt und technisch geprüft; eine vollständige menschliche Sprachprüfung sämtlicher geerbter Hilfetexte steht aus. [Ausführliche Prüfberichte](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager/tree/main/docs).
