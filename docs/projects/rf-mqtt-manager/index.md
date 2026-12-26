---
title: RF MQTT Manager
description: Sonoff RF Bridge 433 / Tasmota · MQTT · Home Assistant · 0.1.7
---

# UGSo RF MQTT Manager

[DE](/projects/rf-mqtt-manager/) · [EN](/en/projects/rf-mqtt-manager/) · [FR](/fr/projects/rf-mqtt-manager/)

Lokale Home-Assistant-Integration zum Anlernen von Funkcodes aus mehreren MQTT-Quellen.
Stand 0.1.7, für HA 2026.12 oder neuer; keine Sendefunktion.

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
- Anlernzeit je Quelle einstellbar von 1 bis 600 Sekunden (Standard 60). „Manuell ein“
  läuft bis zum Stoppen, höchstens 10 Minuten. Restzeit sichtbar; nach Neustart aus.
  Höchstens 100 temporäre Empfangseinträge im Speicher.
- Gerätezuteilung nach Quelle, konkretem Topic und Code. Mehrere Codes können
  denselben Taster auslösen. Keine automatische Übernahme unbekannter Codes.
- Pro Taster drei native Entitäten: Impuls-Binärsensor, Tastendruck-Ereignis und Bild.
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

## Screenshots

Die folgenden Screenshots wurden zur Veröffentlichung bereitgestellt und zeigen die
deutsche Oberfläche von 0.1.7. Namen, Topics und Funkcodes gehören zur gezeigten
Beispielkonfiguration; für die eigene Installation eigene Werte verwenden.
Eine vorbereitete MQTT-Quelle bestätigt noch keinen Funkempfang.

### MQTT-Quellen

Vier angelegte Quellen mit getrennter Topic-Zuordnung, hier jeweils 120 Sekunden
Anlernzeit, manuellem Start mit maximal 10 Minuten und Stopp.

[![Vier MQTT-Quellen mit Anlernzeit und manuellem Start](/images/rf-mqtt-manager/mqtt-sources.png)](/images/rf-mqtt-manager/mqtt-sources.png)

### Geräteübersicht

Bewegungsmelder sowie Fenster- und Türkontakte mit Gerätebildern, Codes,
Offen/Geschlossen-Zuordnung und ausdrücklich gewählten zusätzlichen Empfängern.

[![Geräteübersicht mit Meldern, Kontakten und Mehrquellenempfang](/images/rf-mqtt-manager/devices.png)](/images/rf-mqtt-manager/devices.png)

### Anlernen und Bildergalerie

Bereich für Anlernauswahl und gemeinsame Übernahme (hier ohne Empfangseinträge)
sowie wiederverwendbare Gerätebilder. Die Ansicht zeigt ausgeschaltetes Anlernen; verwendete Bilder sind
gegen Löschen geschützt. Bilder anklicken, um sie in voller Größe zu öffnen.

[![Anlernauswahl und zentrale Bildergalerie](/images/rf-mqtt-manager/learning-and-gallery.png)](/images/rf-mqtt-manager/learning-and-gallery.png)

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

## Öffnungs-/Schließkontakte ab 0.1.4

1. Bei der passenden Quelle Anlernen starten (Dauer unter **Bearbeiten** einstellbar) und den Kontakt öffnen und schließen.
2. Die Checkboxen vor den beiden unterschiedlichen Codes markieren. Wiederholungen
   erscheinen je Quelle, Topic und Code nur einmal; die Auswahl bleibt beim Aktualisieren erhalten.
3. **Auswahl übernehmen** öffnet die Zuordnung: **Code für OFFEN**, **Code für GESCHLOSSEN**,
   Kontaktname, Kontaktart **Tür/Fenster** und optional ein vorhandenes Gerätebild.
4. Zuordnung anhand des Senders kontrollieren und speichern.

Ein Code lässt sich weiterhin einzeln als Taster übernehmen. Zwei Codes müssen
derselben Quelle und demselben konkreten Topic entstammen. Die Empfangsreihenfolge
bestimmt nicht verbindlich den Zustand: beide Zuordnungen sind ausdrücklich prüfbar.

Der neue Kontakt besitzt eine gemeinsame native Binärsensor-Entität mit `device_class`
Tür oder Fenster: `on` bedeutet offen, `off` geschlossen. Kein Rücksetztimer, keine
zusätzlichen Impuls-/Tastendruck-Entitäten für diesen Kontakt. Die Bildentität bleibt
als eigene Bildfunktion verfügbar. Bis zur ersten Meldung ist der Kontakt unbekannt.
HA stellt bei einem normalen Neustart den letzten bekannten Zustand wieder her,
sofern die Codezuordnung unverändert ist. Das ist keine neue physische Abfrage:
Funkmeldungen während eines Ausfalls oder verlorene Meldungen können nicht erkannt werden.
Geänderte Offen/Geschlossen-Zuordnungen setzen den Kontakt bis zur nächsten Meldung auf unbekannt.

Vorhandene Einzelgeräte dürfen dieselben Codes weiterverwenden und werden nicht
gelöscht oder umgewandelt; alle bisherigen IDs bleiben erhalten. Nur ein weiterer
Kontakt mit überlappenden Codes derselben Quelle und desselben Topics wird abgewiesen.
Automationen bei Bedarf selbst auf die neue Kontaktentität umstellen.

## Über mehrere Quellen empfangen ab 0.1.5

Im Geräteeditor **Über mehrere Quellen empfangen** aktivieren. Dann die zusätzlichen
Quellen ausdrücklich anhaken und je Quelle ein **konkretes Geräte-Topic** eintragen.
Die Codes müssen denselben physischen Sender bezeichnen. Die Option gilt für Taster,
Bewegungsmelder und Öffnungskontakte; Namen, Geräte-UUID und Entitäts-IDs bleiben erhalten.

Standardmäßig bleibt jedes Gerät an seine ursprüngliche Quelle gebunden. Neue Quellen
werden nie automatisch als zusätzliche Empfänger übernommen. Die Hauptquelle besitzt
weiterhin die HA-Entitäten und muss geladen bleiben, auch wenn gerade eine Zusatzquelle empfängt.
Ein anderes Topic oder eine nicht gewählte Quelle darf das Gerät nicht auslösen.

Das **Dublettenfenster** ist pro Gerät von **0 bis 10 Sekunden** einstellbar. Ohne
gespeicherten Wert gelten weiterhin 0,5 Sekunden; 0 deaktiviert den Filter.
Bei um 1–1,8 Sekunden verzögerten Bridges sind beispielsweise **2,5 Sekunden** sinnvoll.
Gleiche Codes von verschiedenen ausgewählten Empfängern werden innerhalb dieses Fensters
als doppelte Empfangsmeldung erkannt. Taster-Ereignisse lösen dadurch nur einmal aus,
auch bei Ereignis-Entprellung 0. Noch aktive Impuls-/Bewegungstimer werden durch Kopien
verlängert. Bereits beendete Timer werden nicht erneut gestartet; damit erzeugt eine
verspätete Kopie keinen zweiten Ein-Impuls. Bei Kontakten werden Kopien nicht erneut angewendet;
eine verzögerte Offen-Kopie setzt einen inzwischen geschlossenen Kontakt innerhalb
dieses Fensters nicht wieder auf offen.

Die Grenze verwendet die Empfangszeit, nicht den Sekunden-Zeitstempel des Senders.
Neue gleiche Betätigungen desselben Empfängers folgen der normalen Geräte-Entprellung.
Sehr schnelle gleiche Betätigungen über wechselnde Empfänger innerhalb des eingestellten Fensters können
zusammenfallen. Später eintreffende Kopien außerhalb des Fensters sind nicht sicher
von einer neuen Betätigung unterscheidbar. Das Abschalten der Option entfernt nur die
Zusatzzuordnung, keine Geräte oder Entitäten.

## Grenzen

Diese Version behandelt Codes als Taster, optionale Bewegung und Öffnungskontakte.
Sabotagezustände, RF-Protokolldekodierung und RF-Senden sind nicht enthalten.
Bei Paketverlust kann kein Tastendruck erfunden werden. Identische Bilder werden
bytegenau erkannt; anders komprimierte oder zugeschnittene Bilder können verschieden sein.
Maximal 20 Quellen, 256 Geräte, 30 Bilder / ca. 12 MB Bilddaten.
Galerie und Geräte werden über HA Store gesichert und sind Teil einer Konfigurationssicherung.
Keine eigenen Anmeldedaten, externen Bildabrufe oder Drittanbieter-Skripte.

## Entwicklung

0.1.7: **65 Python-Tests und Node-Paneltests** erfolgreich. Zusätzliche Regressionen
stellen sicher, dass eine verspätete Empfängerkopie einen bereits beendeten Impuls
oder Bewegungszustand nicht erneut einschaltet. Aktive Timer werden weiterhin verlängert.

0.1.6: **62 Python-Tests und Node-Paneltests** erfolgreich. Nativ: 1,867 Sekunden
versetzte Empfangskopie bei 2,5-Sekunden-Fenster gefiltert, Kontakt blieb nach einer
verspäteten Öffnungskopie geschlossen. Kurze Anlernzeit automatisch beendet;
manueller Start mit 600 Sekunden Restzeit und Stopp geprüft. Die 10-Minuten-Grenze
ist zusätzlich mit kontrollierter Testuhr geprüft. [Prüfbericht](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

0.1.5: **53 Python-Tests und Node-Paneltests** erfolgreich. Zwei isolierte MQTT-Quellen
am selben Gerät nativ geprüft: doppelte Empfangsmeldung erkannt, Kontakt über den
zweiten Empfänger geöffnet und über den ersten geschlossen. Auswahl und Kontaktzustand
beim Neuladen erhalten. Bestehende Geräte bleiben ohne ausdrückliche Auswahl getrennt.
Keine RF-Aussendungen; eigene Testobjekte anschließend bereinigt. [Prüfbericht](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

0.1.4: **44 Python-Tests und zusätzliche UI-Regressionstests** erfolgreich. Checkboxen,
Zuordnungsdialog, Offen/Geschlossen, Tür/Fenster, unbekannter Anfangszustand und
Wiederherstellung beim Neuladen der Testquelle auf HA Core 2026.12.3 geprüft.
Testquelle und Testkontakt anschließend bereinigt. Alle 17 bisherigen Entitäts-IDs
und die vorhandenen Geräte-/Bilddaten erhalten. Eine alte Verbindungswarnung wird
nach erfolgreicher API-Verbindung zurückgenommen. [Prüfbericht](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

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
Nicht zur Veröffentlichung freigegebene Codes, Topics, Fotos und Konfigurationssicherungen werden nicht veröffentlicht.

```sh
python -m pip install Pillow voluptuous
python -m unittest discover -s tests -v
node --check custom_components/ugso_rf_manager/panel.js
node tests/panel.test.cjs
python scripts/package.py
```

