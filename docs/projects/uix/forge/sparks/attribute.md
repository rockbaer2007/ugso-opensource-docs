---
title: Attribute Spark
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/forge/sparks/attribute.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Attribute Spark

Der Attribute Spark setzt, ersetzt oder entfernt ein HTML-Attribut an einem Element innerhalb eines Forge-Elements. Das ist praktisch für native Tooltips, ARIA-Attribute, Titel oder kleine Datenattribute.

## Konfiguration

| Schlüssel | Typ | Pflicht | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `type` | `string` | ja | - | Muss `attribute` sein. |
| `attribute` | `string` | ja | - | Name des HTML-Attributs, z. B. `title`. |
| `for` | `string` | nein | `element`, bei Blank Card `uix-forge-blank-card $ div.content` | CSS/UIX-Selektor für das Ziel. `$` wechselt in Shadow Roots. |
| `action` | `string` | nein | `replace` | `replace` setzt einen neuen Wert, `remove` entfernt das Attribut komplett. |
| `value` | `string` | nein | `""` | Neuer Attributwert. Wird nur bei `action: replace` genutzt und unterstuetzt Jinja2-Templates. |

::: tip
Wenn du nur einen Tooltip anzeigen willst, ist oft der [Tooltip Spark](./tooltip) besser. Der Attribute Spark ist sinnvoll, wenn wirklich das HTML-Attribut selbst geändert werden soll.

:::
## Nutzung

### Native Tooltip entfernen

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: attribute
      for: hui-tile-card $ ha-tile-icon
      attribute: title
      action: remove
element:
  type: tile
  entity: light.living_room
```

### `title` ersetzen

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: attribute
      for: hui-tile-card $ ha-tile-icon
      attribute: title
      value: Wohnzimmer-Licht
element:
  type: tile
  entity: light.living_room
```

### Template als Wert nutzen

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: attribute
      for: hui-tile-card
      attribute: data-state
      value: "{{ states(config.element.entity) }}"
element:
  type: tile
  entity: light.living_room
```

::: note
Der Spark wirkt auf das erste Element, das vom Selektor gefunden wird. Bei mehreren gleichen Elementen musst du den Pfad genauer machen.
:::

## Leerer Attributwert ist keine Entfernung

Bei `action: replace` setzt `value: ""` ein leeres Attribut, beispielsweise `title=""`. Zum vollständigen Entfernen ist ausdrücklich `action: remove` nötig. Der DOM-Helfer [`uix_forge_path()`](../../concepts/dom#uix_forge_path0-forge-helper) unterstützt die Wahl des `for`-Pfads.
