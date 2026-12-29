---
title: UIX Styling
description: UI eXtension Styling in Home Assistant verwenden.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/index.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# UIX Styling verwenden

UIX Styling erlaubt CSS-Anpassungen an fast allen sichtbaren Elementen der Home-Assistant-Oberfläche. Du kannst Karten, Zeilen, Badges, Icons, Bilder, Abschnitte, Ansichten und Theme-Variablen gezielt anpassen.

## Themen

- :bar_chart: [Karten stylen](./cards)
- :bulb: [Entitäten, Badges, Elemente und Marker stylen](./entities)
- :red_circle: [Icons stylen](./icons)
- :adult: [Entitätsbilder stylen](./images)
- :white_square_button: [Abschnittshintergründe](./section-backgrounds)
- :film_frames: [Ansichtshintergründe mit Kamera, Video oder Bild](./view-backgrounds)
- :abacus: [Custom Panels stylen](./custom-panels)
- :material-application-cog: [App- und Ingress-Panels stylen](./apps)
- :clipboard: [Templates](./templates)
- :art: [Themes](./themes)
- :hammer_and_pick: [Weitere Optionen](./other)

## Grundprinzip

UIX-Konfiguration wird meist direkt in YAML unter `uix:` geschrieben:

```yaml
uix:
  style: |
    ha-card {
      border-radius: 12px;
    }
```

Je nach Element kann UIX andere DOM-Ziele ansprechen, verschachtelte Shadow-Roots erreichen und Templates auswerten.
