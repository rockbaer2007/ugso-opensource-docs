---
title: Entity-Picture-Override deaktivieren
description: Overrides für Entitätsbilder deaktivieren.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/extras/disable-entity-picture-image-override.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Entity-Picture-Image-Overrides deaktivieren

Diese Option verhindert, dass UIX Entitätsbilder ersetzt. Das ist nützlich, wenn eine Karte, Integration oder Kamera eigene Bildlogik nutzt und UIX diese Bilder nicht überschreiben soll.

## Einstellung über die Integrations-UI

1. In Home Assistant zu **Settings -> Devices & Services -> UI eXtension -> Configure** gehen.
2. **Performance settings** (Leistungseinstellungen) öffnen.
3. **Disable entity picture image overrides** aktivieren.
4. Speichern.

## Verhalten bei aktivierter Option

- UIX wendet `--uix-image` und `--uix-image-for-<entity_id>` nicht mehr als Bild-Override an.
- Bestehende Kartenbilder und Entitätsbilder bleiben unverändert.
- Andere UIX-Styling- und Theme-Funktionen bleiben verfügbar.

## Betroffene Elemente und CSS-Variablen

Die standardmäßig nicht gesetzte Option wirkt nach dem Speichern sofort auf alle verbundenen Browser, ohne Neuladen. Sie deaktiviert das Patching für `ha-entity-marker`, `ha-tile-icon`, `state-badge`, `ha-user-badge` und `ha-person-badge`. Die Bildüberschreibungen über `--uix-image` und `--uix-image-for-*` werden dann nicht mehr auf diese Badges und Marker angewendet.
