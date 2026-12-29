---
title: Bilder
description: Alles über das Styling von Entitätsbildern.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/images.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Entitätsbilder stylen

UIX kann das Hintergrundbild von Entitäten ersetzen, das von folgenden Elementen angezeigt wird:

- `ha-entity-marker` für Entity-Marker in Map-Karten
- `ha-tile-icon` für Icons in Tile-Karten
- `state-badge` für State-Badges
- `ha-user-badge` für Benutzer-Badges
- `ha-person-badge` für Personen-Badges
- `hui-entity-badge` für Entity-Badges
- `hui-map-overview` für Personen und Geräte in der Map-Dashboard-Übersicht

::: note Entity-Badges
Aktiviere beim Entity-Badge **Entitätsbild anzeigen** beziehungsweise `show_entity_picture: true` in YAML, damit das Bild-Styling greift.
:::

Das Styling kann über einen [Override für eine Entität](#override-fur-eine-entitat) oder über einen [generischen Override](#generischer-override) erfolgen.

## Override für eine Entität

Definiere eine CSS-Variable in der Form `--uix-image-for-<entity_id>`. Dabei wird jeder Punkt `.` in der Entity-ID durch `_` ersetzt. Wenn ein Element für die passende Entität gerendert wird, ersetzt UIX das Hintergrundbild durch die angegebene URL.

Templates werden unterstützt.

Eine benannte [Theme-Medienquelle](themes.md#media-sources) wird über ihre einfache URL-Variable eingebunden (ab **10.1.0-beta.1**). UIX aktualisiert unterstützte Entitätsbilder, wenn sich die Quelle ändert oder entfernt wird.

```yaml
uix-root: |
  :host {
    --uix-image-for-person_james_bond: var(--uix-media-source-james_bond);
  }
```

```yaml
type: tile
entity: person.jim
uix:
  style: |
    :host {
      --uix-image-for-person_jim: /local/photos/jim.jpg;
    }
```

::: tip
- Die Variable kann auf jeder übergeordneten Ebene im DOM gesetzt werden. UIX erkennt sie über berechnete Styles am Element. Wenn die Variable nicht gesetzt ist oder die Entität nicht passt, bleibt das ursprüngliche Bild unverändert.
- Für einen Override im gesamten Home-Assistant-Frontend setze `--uix-image-for-<entity_id>` in den Theme-Variablen `uix-root(-yaml)`, `uix-config(-yaml)` und `uix-more-info(-yaml)`.
:::

Die Bilder in der Map-Dashboard-Übersicht unterstützen ausschließlich Entity-spezifische Overrides. `--uix-image` gilt dort nicht.

## Generischer Override

Definiere die generische CSS-Variable `--uix-image` im Kontext des Bildes, das überschrieben werden soll. Das kann zum Beispiel ein Element sein, das `ha-entity-marker` in einer Map-Karte, `ha-tile-icon` in einer Tile-Karte oder `state-badge` in einer Entities-Zeile enthält.

Wenn ein unterstütztes Element in diesem Kontext gerendert wird, ersetzt UIX das Hintergrundbild durch die angegebene URL, unabhängig von der Entity-ID.

Templates werden unterstützt.

::: tip
Wenn sowohl `--uix-image` als auch `--uix-image-for-<entity_id>` definiert sind, hat `--uix-image` Vorrang.
:::
