---
title: "MQTT-Verteiler: Einstellungen und ioBroker-Beispiel"
description: "MQTT-Verteiler 0.1.7 · Export/Import · getrennte Ziele · Keller 1.1.2"
---

# MQTT-Verteiler 0.1.7 und ioBroker-Beispiel 1.1.2

[DE](/projects/mqtt-distributor/) · [EN](/en/projects/mqtt-distributor/) · [FR](/fr/projects/mqtt-distributor/)

`zigbee2mqtt-keller-json.js` ist ein eigenständiges JavaScript für den ioBroker-JavaScript-Adapter. Der MQTT-Verteiler transportiert die Nachrichten; das Skript läuft in ioBroker, nicht auf dem Verteiler. Erforderlich sind der Adapter **MQTT Broker/Client** (`mqtt.0` im Beispiel) und Geräteinformationen unter `zigbee2mqtt-keller/bridge/devices`. Der separate Adapter `mqtt-client.0` wird nicht verwendet.

Beispiel für den UGSo MQTT-Verteiler mit JSON-Aufteilung, Rollen, Einheiten und gemeinsamem MQTT-Rückweg. Das eigenständige Keller-Skript bleibt unverändert bei 1.1.2; Broker/Installer ist 0.1.7.

[GitHub](https://github.com/rockbaer2007/ugso-mqtt-distributor/tree/main/examples/zigbee2mqtt-keller) · [JavaScript 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.js) · [ZIP 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.zip) · [Domain 1](https://opensource.ugso-software.de/projects/mqtt-distributor/) · [Domain 2](https://ugso-opensource.net/projects/mqtt-distributor/)

## Verteiler 0.1.7: getrennte Verbindungen und Einstellungen

[Installer und ZIP 0.1.7](https://github.com/rockbaer2007/ugso-mqtt-distributor/releases/tag/v0.1.7) · [Prüfbericht](https://github.com/rockbaer2007/ugso-mqtt-distributor/blob/main/docs/TESTBERICHT.md)

Benutzeränderungen laden die Passwortdatei ohne zentralen Neustart nach. Bei Deaktivierung, Entfernen oder Passwortwechsel werden nur die anhand aktueller Anmeldeprotokolle und TCP-Verbindungen zugeordneten Clients getrennt. Bei unvollständiger Zuordnung oder fehlender Kernel-Unterstützung wird die Änderung zurückgenommen. Jeder MQTT-Ausgang hat einen eigenen Zieldienst; Änderungen betreffen nur diesen Ausgang. Nur eine Änderung des zentralen MQTT-Ports startet den Broker neu. Beim Installieren dieses Architekturupdates werden die Dienste einmal neu gestartet.

Die Option **Zigbee-Rückweg auf Steuerbefehle begrenzen** schützt aktuelle Zustände vor alten Rückmeldungen eines Zielbrokers. Für vollständige Basisfilter wie `zigbee2mqtt/#`, `zigbee_garten/#` oder `z2m/#` laufen Zustände zum Ziel, zurück nur `/set`, `/get` und `/bridge/request/...`. Auch Gerätenamen mit Schrägstrichen werden unterstützt. Andere Datenbereiche bleiben bidirektional. HA-Discovery-Konfiguration läuft nur zum Ziel; zurück ist nur eine neue, nicht gespeicherte Discovery-Statusmeldung erlaubt. Gespeicherte Zigbee-Befehle werden beim Wiederverbinden verworfen; neue Befehle ohne Retain senden.

Unter **Sicherung, Export und Import** lädt **Einstellungen exportieren** eine JSON-Datei mit Servereinstellungen, Benutzern, Zielzugängen und Discovery-Zuordnungen einschließlich ihrer IDs herunter. **Die Datei enthält unverschlüsselte Zielpasswörter und Passworthashes. Geschützt aufbewahren und nicht veröffentlichen.** MQTT-Messwerte, Broker-Persistenz und interne Statuszugänge werden nicht exportiert.

Für den Import Datei auswählen, **Import prüfen**, Vorschau lesen und **Import übernehmen**. Vorher wird automatisch gesichert. Gleiche Benutzernamen und Ziel-/Discovery-IDs werden aktualisiert; zusätzliche vorhandene Einträge bleiben erhalten. Lokale IP und Netzwerkfreigabe bleiben unverändert. Eine abweichende Discovery-Installations-ID wird bei vorhandenen Werten abgewiesen. Vorhandene lokale Messwerte bleiben erhalten; ein unveränderter Import startet keine Verbindungen neu. Bei geänderter Konfiguration ist eine neue Vorschau erforderlich. Der Export ersetzt kein vollständiges Pi-Backup.

0.1.7 behebt zusätzlich einen Verlust gespeicherter Meldungen bei voller Paho-Versandwarteschlange. Eine getrennte FIFO-Zwischenablage versucht den Versand erneut; Netzwerk-Callbacks bleiben frei. Je Richtung gelten 4096 Nachrichten und 16 MiB als Grenze. Bei Überlast wird nur der betroffene Zieldienst neu aufgebaut. Der neue Lasttest überträgt alle 120 gespeicherten Werte, obwohl die Paho-Warteschlange nur zwei Plätze hat und nur ein Paket gleichzeitig unbestätigt sein darf. Der Fehler wurde zuvor mit 0.1.6 reproduziert. Linux-Tests laufen mit den Distributionspaketen und zusätzlich mit Paho 2.1.0 wie Debian Trixie.

Prüfstand: lokale und isolierte Linux-Tests erfolgreich, einschließlich MQTT 5/3.1.1, Rückwegfilter, unabhängiger Zielneustarts, gezielter Benutzertrennung und Import ohne Neustart. 0.1.7 ist auf dem Pi installiert; alle 95 Python-Prüfungen sowie Export, Vorschau und unveränderter Import waren erfolgreich. Ein eigener Testbenutzer wurde gezielt deaktiviert und anschließend entfernt. Sechs bestehende TCP-Verbindungen und beide Ziele blieben verbunden; Einstellungen und Ziel-IDs blieben unverändert. Nach dem Update waren 532 geprüfte HA-Entitäten ohne weitere manuelle HA-Online-Meldung wieder erreichbar. Automatische Änderungen in HA und neue Zeitstempel in allen vier ioBroker-Datenbereichen wurden passiv beobachtet. Bereits unbekannte optionale Werte wurden nicht künstlich gesetzt. Dies ist ein kurzer Nachtest, kein Langzeitnachweis für jeden Sensor. Keine Geräte wurden geschaltet; private Messwerte werden nicht veröffentlicht.

## Einrichtung und Erhalt bestehender Daten

1. Vorhandenes Skript und Objektdefinitionen/Zustände sichern. Vorhandene CONFIG-Werte und IDs beim Übernehmen erhalten; keine Datenpunkte oder Ordner löschen.
2. `MQTT_INSTANCE`, `BASE_TOPIC` und `ROOT` an die eigene Umgebung anpassen. Im Original stehen `mqtt.0`, `zigbee2mqtt-keller` und `0_userdata.0.zigbee2mqtt_keller`. Bei bestehenden IDs den Zielordner und die Namenscodierung nicht ändern.
3. Vor dem ersten Start `MODE: 'preview'` und `ENABLE_COMMANDS: false` setzen. **Die unveränderte Datei enthält die Betriebswerte `apply` / `true`.** Die Vorschau protokolliert nur; sie legt keine Objekte an und sendet nichts. Nur eine Skriptversion gleichzeitig betreiben.
4. Nach Prüfung `MODE: 'apply'` für das Anlegen/Aktualisieren eigener Datenpunkte wählen. `ENABLE_COMMANDS: false` lässt die Steuerung aus. Ein explizites späteres Aktivieren erlaubt nur neue gezielte Schreibzugriffe mit `ack=false`; alte Befehle werden nicht wiederholt.

Das MQTT-Quellobjekt muss in `native.topic` das originale Topic enthalten. Weiterleitung von Daten-Topics einschließlich `bridge/devices` genügt; HA-Discovery wird für dieses Beispiel nicht benötigt. Der Installer verändert ioBroker nicht. Das Skript setzt keine Broker-Zugangsdaten.

## Ein Datenpunkt für Zustand und Steuerung

Pro Eigenschaft entsteht `ROOT.devices.<codierter Gerätename>.values.<Eigenschaft>`. Ein schreibbarer Schalter hat `type=boolean`, `role=switch`, `true` für Ein und `false` für Aus. Es wird kein zusätzlicher `.set.*`-Datenpunkt erzeugt. Unterstriche, Leerzeichen und Punkte werden eindeutig codiert; das MQTT-Geräte-Topic bleibt unverändert.

Ein neuer zulässiger Schreibzugriff wird über `mqtt.0` an das originale Geräte-Topic mit `/set` und **ohne retain** gesendet. Erst eine neuere MQTT-Rückmeldung bestätigt den Datenpunkt mit `ack=true`. Nach 30 Sekunden ohne Rückmeldung folgt ein Qualitätsfehler, kein automatisches Wiederholen. Start, eingehende Meldungen und Vorschau senden keine Befehle.

## Rollen und Einheiten

| Messwert | Rolle | Beispiel-Einheit |
| --- | --- | --- |
| Leistung | `value.power` | W |
| Energie, Tages-/Monatsenergie | `value.energy` | kWh |
| Spannung / Strom | `value.voltage` / `value.current` | V / A |
| Temperatur / Feuchte | `value.temperature` / `value.humidity` | °C / % |
| Batterie | `value.battery` | % |
| Verbindungsqualität | `value` | lqi |
| Frequenz / Druck / Beleuchtungsstärke | `value.frequency` / `value.pressure` / `value.brightness` | Hz / hPa / lx |

Die Einheit muss zu den numerischen `exposes` passen. Unterstützte andere Einheiten bleiben erhalten; keine Umrechnung. Ohne passende Metadaten wird keine Messrolle geraten. Später eintreffende Geräteinformationen ergänzen eigene generische Messpunkte anhand des letzten empfangenen MQTT-Zustands. Numerische Stellwerte/Grenzwerte bleiben `level`.

Vor notwendigen Änderungen eigener Objektdefinitionen sichert das Skript die alte Definition samt Zustand unter `ROOT_helper.backup` und liest die Sicherung zurück. Individuelle Namen, aussagekräftige Rollen, bereits gesetzte Einheiten, Zusatzkonfiguration und ACL bleiben erhalten. Fremde Objekte werden abgewiesen. Die gezielte Reparatur des exakt bekannten alten `mixed`-Fehlformats ist abgesichert; unbekannte Typwechsel werden nicht erzwungen. `setObject` muss für solche Reparaturen im JavaScript-Adapter freigegeben sein; diese Freigabe ändert das Skript nicht.

## Prüfstand 27.12.2026

Mit ioBroker-JavaScript-Adapter 10.8.0 und MQTT Broker/Client geprüft: 14 lokale Tests bestanden, vier Trockner-/Waschmaschinen-Schalter korrekt als `boolean` / `switch`. Im passiven Praxistest neue Meldungen von drei Quellen und vier veränderte Zielwerte beobachtet; alle 91 zuletzt geprüften Objektdefinitionen einschließlich Rollen, Einheiten und IDs unverändert. Ein weiterer Sensor wurde durch echten Empfang automatisch mit fünf Messpunkten angelegt. Keine Gerätebefehle im Test; kein Langzeitnachweis für jeden Sensor. Private Messwerte sind nicht enthalten.

Lokale Prüfung ohne Verbindung zu ioBroker:

```bash
node --check zigbee2mqtt-keller-json.js
node --test test.cjs
```
