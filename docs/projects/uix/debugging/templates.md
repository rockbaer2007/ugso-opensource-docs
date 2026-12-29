---
title: Templates debuggen
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/debugging/templates.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Templates debuggen

Templates können mit UIX-Debug-Ausgaben untersucht werden. Typische Probleme sind falsche Entitätsnamen, unerwartete `none`-Werte oder ungültige YAML-Strings.

## Vorgehen

1. Ersetze die Template-Ausgabe testweise durch einen festen Wert.
2. Prüfe, ob die CSS-Regel dann wirkt.
3. Füge die Template-Bedingung wieder ein.
4. Kontrolliere Anführungszeichen und Datentypen.

## Beispiel

```yaml
uix:
  style: |
    ha-card {
      opacity: {{ 1 if is_state('light.bed_light', 'on') else 0.4 }};
    }
```

Wenn ein Template nichts ausgibt, entsteht oft ungültiges CSS. Dann sollte ein Fallback-Wert ergänzt werden.

## UIX-Debug-Marker und Cache

Setze den Jinja2-Kommentar <code v-pre>{# uix.debug #}</code> an einer beliebigen Stelle im Template. UIX protokolliert dann das Binden, Wertänderungen, die Wiederverwendung, das Lösen der Bindung und das endgültige Abbestellen der Aktualisierungen.

Ein nicht mehr verwendetes Template bleibt für eine Abkühlphase von **20 Sekunden** im Cache abonniert. Das erleichtert die erneute Anwendung und kann Wechsel zwischen Ansichten oder die Wiederverwendung desselben Templates auf mehreren Ansichten beschleunigen.
