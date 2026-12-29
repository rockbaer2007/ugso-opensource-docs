---
title: Theme Spark
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/forge/sparks/theme.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Theme Spark

Der Theme Spark wendet ein Home-Assistant-Frontend-Theme auf das Forge-Element oder auf ein bestimmtes Unterelement an. Das ist nützlich, wenn nur ein Teil einer Karte anders aussehen soll.

## Konfiguration

| Schlüssel | Typ | Pflicht | Standard | Beschreibung |
| --- | --- | --- | --- | --- |
| `type` | string | ja | - | Muss `theme` sein. |
| `for` | string | nein | `element`, bei Blank Card `uix-forge-blank-card $ div.content` | UIX-Selektor für das Element, auf das das Theme angewendet wird. |
| `theme` | string | nein | - | Name des anzuwendenden Themes. Unterstützt Templates. |

::: tip
Der Theme Spark setzt ein Home-Assistant-Theme auf ein konkretes Element. Für globale UIX-Theme-Styles nutze die normale [Theme-Konfiguration](../../using/themes).

:::

Ein Template kann mit der leeren Zeichenfolge `""` zum Haupttheme zurückkehren. Die Theme-Werte werden als Inline-Styles gesetzt. Das Ersatztheme sollte deshalb dieselben Eigenschaften wie das Haupttheme oder nur eine Teilmenge davon enthalten. Bei verschachtelten Forge-Elementen sollte jede weitere Überschreibung eine Teilmenge der vorherigen sein, damit keine unerwarteten Werte übrig bleiben.

Der DOM-Helfer [`uix_forge_path()`](../../concepts/dom.md#uix_forge_path0-forge-helper) hilft beim Bestimmen des Zielpfads.
## Beispiel - einfach

Theme:

```yaml
Wohnzimmer Rot:
  primary-color: "#d32f2f"
  card-background-color: "#2b1717"
```

Forge:

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: theme
      theme: Wohnzimmer Rot
element:
  type: tile
  entity: light.living_room
```

## Beispiel - Template

Theme-Auswahl nach Zustand:

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: theme
      theme: "{{ 'Alarm Theme' if is_state('binary_sensor.window', 'on') else 'Normal Theme' }}"
element:
  type: tile
  entity: binary_sensor.window
```

Nur ein Unterelement themen:

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: theme
      for: hui-tile-card $ ha-tile-icon
      theme: Icon Theme
element:
  type: tile
  entity: light.living_room
```

::: tip
Wenn sich das Theme nicht sichtbar ändert, prüfe, ob das Ziel wirklich im DOM vorhanden ist und ob die verwendeten Theme-Variablen von diesem Home-Assistant-Element gelesen werden.
:::
