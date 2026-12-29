---
title: Hash-Template-Variable deaktivieren
description: Hash-Template-Variable und Updates deaktivieren.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/extras/hash-template-variable-updates.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Hash-Template-Variable und Updates deaktivieren

UIX stellt Templates die Variable `hash` bereit. Sie enthält den Teil der URL nach `#`. UIX beobachtet außerdem `location-changed` und `popstate`, damit Templates neu gebunden werden, wenn sich der Hash ändert.

## Einstellung über die Integrations-UI

1. In Home Assistant zu **Settings -> Devices & Services -> UI eXtension -> Configure** gehen.
2. **Performance settings** öffnen.
3. **Disable hash template variable and updates** aktivieren.
4. Speichern.

## Verhalten bei aktivierter Option

- Die Template-Variable `hash` ist nicht verfügbar.
- UIX bindet Templates nicht wegen Hash-Änderungen neu.
- Bestehende Templates, die `hash` verwenden, sollten angepasst werden.

::: warning
Aktiviere diese Option nur, wenn du keine Hash-basierten UIX-Templates verwendest oder wenn Hash-Updates in deinem Dashboard unnötige Template-Aktualisierungen auslösen.
:::
