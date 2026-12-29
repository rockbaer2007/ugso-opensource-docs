---
title: Themes entwickeln
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/developers/themes.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Themes entwickeln

Themes können UIX-Variablen bereitstellen und dadurch wiederverwendbare Styling-Regeln ermöglichen.

Verteile **keine Teile der UIX-Integration separat mit einem Theme**. Verweise Nutzer zur Installation auf den [Schnellstart](../quick-start). Verwendet eine andere Custom Integration UIX, muss sie UIX als Abhängigkeit in ihrer `manifest.json` deklarieren; so wird UIX vor Nutzung vorausgesetzt. Fragen gehören in die [UIX-Diskussionen](https://github.com/Lint-Free-Technology/uix/discussions).

## Empfehlungen

- Theme-Variablen klar benennen.
- Globale Regeln sparsam halten.
- Lokale Kartenregeln nicht unnötig durch Themes erschweren.
- Dark-Mode-Werte immer mitprüfen.

## Beispiel

```yaml
my_theme:
  uix-card-yaml: |
    ha-card {
      box-shadow: none;
    }
```
