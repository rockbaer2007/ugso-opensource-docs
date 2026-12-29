---
description: Apply a frontend theme to a forged element or one of its descendants.
icon: material/palette
---

> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `master` / **10.1.0**, revision [519932d](https://github.com/Lint-Free-Technology/uix/commit/519932d1c0d7f90a870f90e78cd2e4c42b28b921), reviewed 2026-12-29. Stable baseline on this site: **10.1.0**. Requires Home Assistant 2026.12.0 or later. Earlier beta availability notices describe introduction dates; these features are now stable. Markup adapted; the [original documentation](https://uix.lf.technology/) remains authoritative.

# Theme Spark

The `theme` spark applies a frontend theme to a target element.

Use it when you want a forged element to pick up an existing theme without adding extra UIX styling config.

## Configuration

| Key | Type | Required | Default | Description |
|-----|------|----------|---------|-------------|
| `type` | string | ✅ | — | Must be `theme`. |
| `for` | string | | `element` | UIX selector path for the element to apply the theme to. When the UIX Forge element is using [Blank card config](../forge.md#blank-card-config), the default is `uix-forge-blank-card $ div.content`. Otherwise, the default of `element` refers to the root of the forged element. |
| `theme` | string | | — | Theme name to apply. Supports templates. |

::: tip
`theme` config supports templates. To revert the theme back to the main theme, have your template return an empty string `""`. This will apply the main theme to `for`. As themes are applied by setting inline style properties to the element, your override theme should include the same theme elements, or be a subset of elements of the main theme. If you are using theme sparks on a cascade of forged elements, it is best to have each theme override be a subset of the prior theme override, or unexpected results may occur.

:::

## Example - basic

Theme:

```yaml
my-theme:
  primary-text-color: red
  ha-card-border-radius: 20px
  ha-card-background: antiquewhite
```

UIX Forge:

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: theme
      for: element
      theme: my-theme
element:
  type: tile
  entity: light.bed_light
```

![Theme spark basic example](/projects/uix/assets/page-assets/forge/sparks/theme-basic.png)

## Example - template

Themes:

```yaml
my-blue-theme:
  primary-text-color: blue
  ha-card-border-radius: 20px
  ha-card-background: lightpink

my-red-theme:
  primary-text-color: red
  ha-card-border-radius: 20px
  ha-card-background: antiquewhite
```

UIX Forge:

```yaml
type: "custom:uix-forge"
forge:
  mold: card
  sparks:
    - type: theme
      for: element
      theme: "{{ 'uix-doc-spark-theme-template-red' if is_state(config.element.entity, 'on') else 'uix-doc-spark-theme-template-blue' }}"
element:
  type: tile
  entity: light.bed_light
```

![Theme spark template example](/projects/uix/assets/page-assets/forge/sparks/theme-template.gif)

::: tip
You can use the [`uix_forge_path()`](../../concepts/dom.md#uix_forge_path0-forge-helper) DOM helper to take the guesswork out of finding the right path for `for`.
:::
