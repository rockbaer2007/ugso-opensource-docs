---
description: Learn all about styling entity images.
---

> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `master` / **10.1.0**, revision [519932d](https://github.com/Lint-Free-Technology/uix/commit/519932d1c0d7f90a870f90e78cd2e4c42b28b921), reviewed 2026-12-29. Stable baseline on this site: **10.1.0**. Requires Home Assistant 2026.12.0 or later. Earlier beta availability notices describe introduction dates; these features are now stable. Markup adapted; the [original documentation](https://uix.lf.technology/) remains authoritative.

# Styling entity images

UIX can substitute the background entity image displayed by the following elements:

- `ha-entity-marker` (map card entity markers)
- `ha-tile-icon` (tile card icons)
- `state-badge` (state badges)
- `ha-user-badge` (user badges)
- `ha-person-badge` (person badges)
- `hui-entity-badge` (entity badge)
- `hui-map-overview` (map dashboard overview people and devices)

Styling can be via [specifying for an entity override](#specifying-for-an-entity-override) or a [generic override](#specifying-generic-override).

::: info
When styling entity image for an entity badge (`hui-entity-badge`), you must set **Show entity picture** (`show_entity_picture: true` in YAML).

:::

## Specifying for an entity override

Define a CSS variable of the form `--uix-image-for-<entity_id>`, where every `.` in the entity ID is replaced with `_`. When an element is rendered for the matching entity, the background image is replaced with the supplied URL.

Templates are supported.

To use a named [theme media source](themes.md#media-sources), reference its plain URL variable. UIX refreshes supported entity images when the media source changes or is cleared.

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
- The variable can be set at any ancestor level in the DOM. UIX will detect it on the element via computed styles. If the variable is not set, or the element's entity does not match, the original image is left unchanged.
- To style an override across Home Assistant Frontend add `--uix-image-for-<entity_id>` to theme variables `uix-root(-yaml)`, `uix-config(-yaml)` and `uix-more-info(-yaml)`.
- Map dashboard overview images support entity-specific overrides only; `--uix-image` does not apply there.

:::

## Specifying generic override

Define a generic CSS variable `--uix-image` in the context of the image you wish to override, for example on an element containing `ha-entity-marker` (e.g. map), `ha-tile-icon` (e.g. tile card), or `state-badge` (e.g. entities row).

When a supported element is rendered within that context, the background image is replaced with the supplied URL regardless of entity ID.

Templates are supported.

::: tip
If both `--uix-image` and `--uix-image-for-<entity_id>` are defined, `--uix-image` takes precedence.
:::
