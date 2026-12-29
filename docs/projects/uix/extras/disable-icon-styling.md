---
title: Icon-Styling deaktivieren
description: Icon-Styling-Patching deaktivieren.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/extras/disable-icon-styling.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Icon-Styling-Patching deaktivieren

Diese Option verhindert, dass UIX Icon-Styling-Patches anwendet. Sie ist hilfreich, wenn eine Integration oder Custom Card eigene Icon-Logik nutzt und UIX diese nicht beeinflussen soll.

## Einstellung über die Integrations-UI

1. In Home Assistant zu **Settings -> Devices & Services -> UI eXtension -> Configure** gehen.
2. **Performance settings** oder den passenden Optionsbereich öffnen.
3. **Disable icon styling patching** aktivieren.
4. Speichern.

## Verhalten bei aktivierter Option

- UIX überschreibt keine Icons über `--uix-icon` oder `--uix-icon-for-<entity_id>`.
- UIX überschreibt keine Icon-Farben über `--uix-icon-color` oder `--uix-icon-color-for-<entity_id>`.
- Andere UIX-Styling-Funktionen bleiben verfügbar.

## Welche Anpassungen entfallen?

Die Option ist standardmäßig nicht gesetzt. Nach dem Speichern gilt sie sofort für alle verbundenen Browser, ohne Neuladen. Die Standardelemente `ha-icon`, `ha-state-icon` und `ha-svg-icon` werden dann nicht mehr für Icon-Styling gepatcht oder überwacht. Überschreibungen mit `--uix-icon`, `--uix-icon-color`, `--uix-icon-dim` und `--uix-icon-for-*` greifen dort nicht mehr.
