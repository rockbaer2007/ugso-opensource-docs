---
title: Weitere Styling-Optionen
description: custom:mod-card als selten benötigten Ausweg für spezielle Karten verwenden.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/other.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Weitere Styling-Optionen

Karten ohne `<ha-element>` lassen sich mit der mitgelieferten Karte `custom:mod-card` umschließen. Das ist nur in sehr wenigen Fällen notwendig und kann mehr Probleme verursachen, als es löst. Oft enthält die Karte eine andere Karte; dann sollte das Styling auf diese innere Karte angewendet werden.

::: warning custom:mod-card mit Vorsicht verwenden
Der Wrapper erzeugt ein `<ha-card>` und setzt die eigentliche Karte hinein. Die eingeschlossene Karte wird transparent und ohne Rahmen oder Hintergrund gestaltet.
:::

```yaml
type: custom:mod-card
card:
  type: custom:beloved-custom-card
  ...
uix:
  style: |
    ha-card {
      ...
    }
```

Die Auslassungspunkte im Originalbeispiel sind Platzhalter für deine Kartenkonfiguration und CSS-Regeln; sie bilden keine direkt ausführbare Beispielkonfiguration.
