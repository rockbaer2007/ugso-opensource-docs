---
description: Use the attribute spark to replace or remove an HTML attribute on a target element within a UIX Forge element.
icon: material/label-outline
---

> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `master` / **10.1.0**, revision [519932d](https://github.com/Lint-Free-Technology/uix/commit/519932d1c0d7f90a870f90e78cd2e4c42b28b921), reviewed 2026-12-29. Stable baseline on this site: **10.1.0**. Requires Home Assistant 2026.12.0 or later. Earlier beta availability notices describe introduction dates; these features are now stable. Markup adapted; the [original documentation](https://uix.lf.technology/) remains authoritative.

# Attribute spark

The `attribute` spark lets you **replace** or **remove** an HTML attribute on any element inside a forged element. A common use-case is removing or overriding the `title` attribute on an element so that the browser's native tooltip no longer appears, or so that a custom value is shown instead.

## Configuration

| Key | Type | Required | Default | Description |
| --- | ---- | -------- | ------- | ----------- |
| `type` | `string` | ✅ | — | Must be `attribute`. |
| `attribute` | `string` | ✅ | — | Name of the HTML attribute to target (e.g. `title`). |
| `for` | `string` | | `element` | CSS/UIX selector to the target element. Supports `$` for shadow-root crossings (see [DOM navigation](../../concepts/dom.md)). When the UIX Forge element is using [Blank card config](../forge.md#blank-card-config), the default is `uix-forge-blank-card $ div.content`. Otherwise, the default of `element` refers to the root of the forged element. |
| `action` | `string` | | `replace` | What to do with the attribute. Either `replace` (set a new value) or `remove` (delete the attribute entirely). |
| `value` | `string` | | `""` | The new attribute value. Only used when `action` is `replace`. Supports [Jinja2 templates](../../using/templates.md). |

::: tip
You can use the [`uix_forge_path()`](../../concepts/dom.md#uix_forge_path0-forge-helper) DOM helper to take the guesswork out of finding the right path for `for`.

:::

## Usage

### Remove a native tooltip (title attribute)

Weather forecast card has a `title` attribute on the name, which causes a native browser tooltip to appear on hover. To remove it:

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: attribute
      for: hui-weather-forecast-card $ div.name
      attribute: title
      action: remove
element:
  show_current: true
  show_forecast: false
  type: weather-forecast
  entity: weather.carlingford
  forecast_type: daily
```

### Replace the title attribute with a custom value

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: attribute
      for: hui-weather-forecast-card $ div.name
      attribute: title
      action: replace
      value: Weather forecast for Carlingford and surrounding districts.
element:
  show_current: true
  show_forecast: false
  type: weather-forecast
  entity: weather.carlingford
  forecast_type: daily
```

![Replace attribute example](/projects/uix/assets/page-assets/forge/sparks/attribute-replace-manually-generated.gif)

### Use a template for the value

The `value` field supports [templates](../../using/templates.md), giving you access to entity states and other template variables:

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: attribute
      for: hui-tile-card
      attribute: title
      action: replace
      value: |
        {{ relative_time(states[config.element.entity].last_changed) }} ago
element:
  type: tile
  entity: light.bed_light
```

![Replace attribute with template example](/projects/uix/assets/page-assets/forge/sparks/attribute-replace-template-manually-generated.gif)

::: info
- The spark targets the **first** matching element found by the `for` selector.
- When `action` is `replace` and `value` is an empty string, an empty attribute (e.g. `title=""`) is set — not removed. Use `action: remove` to delete the attribute entirely.
:::
