---
title: Disable icon styling patching
description: Learn how to disable icon styling patching and when to use this performance option
---

> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `dev` / **10.1.0-beta.0**, revision [a36e175](https://github.com/Lint-Free-Technology/uix/commit/a36e175ee1326afbc848e13cf061e0b82026da35), reviewed 2026-12-15. Stable baseline on this site: **10.0.0**. Requires Home Assistant 2026.12.0 or later. Markup adapted; Alert and relative-time context are preview features in 10.1.0-beta.0; the [original documentation](https://uix.lf.technology/) remains authoritative.

# Disable icon styling patching

By default, UIX patches standard Home Assistant icon elements (`ha-icon`, `ha-state-icon`, `ha-svg-icon`) to allow custom styling and overrides (such as `--uix-icon`, `--uix-icon-color`, `--uix-icon-dim`, or `--uix-icon-for-<entity_id>`). UIX provides an option to disable this icon patching behavior to improve rendering performance and reduce CPU overhead on low-power devices.

## Setting via the integration UI

The option is **unset by default**. To set the option:

1. In Home Assistant, go to **Settings → Devices & Services → UI eXtension → Configure**.
2. Select **Performance settings** from the menu.
3. Toggle **Disable icon styling patching** on.
4. Save.

The setting takes effect immediately across all connected browser sessions — no page reload required.

## Behavior when set

When this option is set:

- Standard Home Assistant icon elements are **not patched** or monitored for custom icon properties.
- Existing custom icon or icon color overrides via CSS variables (e.g. `--uix-icon`, `--uix-icon-color`, `--uix-icon-dim`, `--uix-icon-for-*`) will **not** be applied to standard icon elements.
