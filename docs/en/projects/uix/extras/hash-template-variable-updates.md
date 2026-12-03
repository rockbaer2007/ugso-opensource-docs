---
title: Disable hash template variable and updates
description: Learn how to disable hash template variable updates and when to use this performance option
---

> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `master` / **9.2.0**, revision [2f85e9c](https://github.com/Lint-Free-Technology/uix/commit/2f85e9c9f5ac42670e165243270cc1e0aa0fd19c), reviewed 2026-12-03. Stable baseline on this site: **9.2.0**. Requires Home Assistant 2026.12.0 or later. Markup and obsolete beta availability notices adapted for this stable release; the [original documentation](https://uix.lf.technology/) remains authoritative.

# Disable hash template variable and updates

By default, UIX exposes `hash` as a template variable and updates templates when the URL hash (`#...`) changes. UIX provides an option to disable this behavior to avoid hash-driven rebinds and Forge updates.

## Setting via the integration UI

The option is **unset by default**. To set the option:

1. In Home Assistant, go to **Settings → Devices & Services → UI eXtension → Configure**.
2. Select **Performance settings** from the menu.
3. Toggle **Disable hash template variable and updates** on.
4. Save.

The setting takes effect immediately across all connected browser sessions — no page reload required.

## Behavior when set

When this option is set:

- The `hash` template variable is **not available**.
- Hash-only URL changes do **not** trigger UIX template rebinds.
- Hash-only URL changes do **not** trigger UIX Forge updates.

::: warning
Any template that references `hash` without default will error while this option is set because `hash` variable is unavailable. If you wish to have this option both set and unset you will need to set a default if you use `hash` variable in templates. e.g. <code v-pre>{{ hash | default(&quot;&quot;) }}</code> or is using in more complex templates set a local variable and then use that variable. `{% set hashWithDefault = hash | default("") %}`
:::
