# Plugin-Dokumentation

Die Plugin-Dokumentation wurde in eine eigene Rubrik verschoben:

[ATLAS-Plugin-Dokumentation öffnen](/projects/atlas-plugins/)

Diese alte Seite bleibt vorerst als Brücke bestehen, damit vorhandene Links weiterhin einen sinnvollen Einstiegspunkt haben.

## Direkter Plugin-Start mit Ingress ab 0.1.336

Mit **ATLAS App 0.1.336** und **ATLAS Runtime Integration 0.1.307** können Plugins direkt aus der HA-Seitenleiste geöffnet werden. Ein vorheriger Aufruf der ATLAS-Hauptseite ist nicht mehr nötig. Der Starthelfer verwendet deine bestehende HA-Anmeldung, erfragt die aktuelle Ingress-Adresse und stellt die Sitzung vor dem Laden des Plugins her. Er erneuert abgelaufene Sitzungen, ohne den offenen Plugin-Editor neu zu laden. HA-Zugangstokens werden weder in die URL geschrieben noch an Plugins weitergegeben.

1. ATLAS App aktualisieren und die Integration **ATLAS Runtime 0.1.307** über Marketplace installieren oder aktualisieren. Bei einer regulären Integrationsinstallation anschließend HA neu starten. Vorhandene Integrationsoptionen bleiben erhalten.
2. Im **Plugin Hub → Seitenleisten-Dialog** die App-Kennung kontrollieren. Sie wird beim Öffnen innerhalb von HA erkannt, auch beim Rückweg aus einem Plugin. Sonst die Kennung aus der HA-App-Informationsseite eintragen, beispielsweise `local_atlas`.
3. **URL kopieren** und bei einem bestehenden Webseiten-Dashboard ausschließlich die URL ersetzen. Titel, Dashboard-Pfad, Seitenleistensichtbarkeit und Berechtigungen beibehalten. Neue Einträge können alternativ über den angebotenen `panel_iframe`-Block eingerichtet werden.

Beispiel, mit eigener HA-Adresse und App-Kennung zu ersetzen:

```text
https://homeassistant.example/atlas_frontend/frontend/atlas-sidebar.html?addon=local_atlas&plugin=atlas.plugin.icon-library&language=de&theme=auto
```

Der Starthelfer muss innerhalb von Home Assistant eingebettet sein und respektiert die bestehenden Zugriffsrechte. Er meldet keine Benutzer ohne HA-Anmeldung an und startet gestoppte Apps nicht selbst. Bei einem Fehler bietet er einen erneuten Versuch und den normalen ATLAS-Zugang an. Alte feste `/api/hassio_ingress/`-Links sollten ersetzt werden; sie können ohne Sitzung weiterhin 401 melden. Bei Standalone-/Docker-Zugängen bleiben die vorhandene Adresse, der eigene Port und Reverse-Proxy-Pfade erhalten.

Am **29.11.2026** wurden auf **.193, HA 2026.11.3 über Port 80**, alle sechs Plugin-Starts geprüft: `homeassistant-card-editor`, `file-studio`, `automation-exporter-editor`, `terminal`, `icon-library` und `icon-studio`. Die Bibliothek startete direkt ohne vorherigen ATLAS-Aufruf und lud 7.447 Icons. Hub und Administration erzeugen die neuen Links für alle sechs Plugins. Im Terminal wurde kein Befehl ausgeführt. Die Prüfung erfolgte mit dem neuen Oberflächen-Teststand auf dem vorhandenen App-Backend 0.1.335; die Versionsnummer des laufenden Backends wurde dabei nicht umgeschrieben. Die Sitzungserneuerung bei Ablauf ist zusätzlich automatisiert geprüft.

Vorher wurden PC-Quellen und geänderte Dateien gesichert sowie ein vollständiges HA-Backup mit 314,39 MB erstellt. Bestehende Plugin-Einstellungen, gemeinsame Projekte und Dashboards werden nicht migriert oder ersetzt; für die Prüfung wurde ein eigenes Dashboard **ATLAS Pluginstart Test** angelegt.
