---
title: About
---

> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `dev` / **10.1.0-beta.0**, revision [a36e175](https://github.com/Lint-Free-Technology/uix/commit/a36e175ee1326afbc848e13cf061e0b82026da35), reviewed 2026-12-15. Stable baseline on this site: **10.0.0**. Requires Home Assistant 2026.12.0 or later. Markup adapted; Alert and relative-time context are preview features in 10.1.0-beta.0; the [original documentation](https://uix.lf.technology/) remains authoritative.

# UI eXtension for Home Assistant

![light-logo-icon](/projects/uix/assets/images/mixed.png)

## What is UI eXtension?

::: info Card-mod users
If you are migrating from Card-mod check out the [FAQ](/en/projects/uix/faq) where most of your questions will be answered. If you need to ask anything further, use the [GitHub discussions](https://github.com/Lint-Free-Technology/uix/discussions).

:::

With an ever growing number of features that go beyond cards and dashboards, UI eXtension (UIX) was created to keep pushing the boundaries of custom CSS across your Home Assistant UI. UIX comes from the heritage of [card-mod](https://github.com/thomasloven/lovelace-card-mod) by [@thomasloven](https://github.com/thomasloven)

UI eXtension consists of [UIX Styling](./using/index.md), [UIX Forge](./forge/index.md) and [UIX Broker](./broker/index.md). [UIX Styling](./using/index.md) allows for applying CSS styles to (nearly) any Home Assistant Frontend element. [UIX Forge](./forge/index.md) provides a way to forge Home Assistant elements (cards, badges, rows etc.) allowing for templates for all of the element's configuration, as well as additional advanced augmentation of the element through [UIX Forge Sparks](./forge/sparks/index.md). UIX Broker turns browser events, keyboard shortcuts, and Home Assistant event-bus events into declarative interactions. An interaction selects a browser element, checks optional rules, then runs directives in their configured order.

## 🚀 Quick Start

Go to [Quick Start](./quick-start.md) for installation instructions and a short guide on making your first UIX Styling and UIX Forge.

## ➡️ Next up

- [Using UIX Styling](./using/index.md)
- [Using UIX Forge](./forge/index.md)
- [FAQ](/en/projects/uix/faq)

## Upgrade to 10.0.0 {#upgrade-10-0-0}

The [10.0.0 security release](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0) addresses the problems described in the [security advisory](https://github.com/Lint-Free-Technology/uix/security/advisories/GHSA-x6wc-cq9w-jrmq). Before upgrading:

1. Back up the complete Home Assistant configuration.
2. Use an HA administrator account for Foundry and Broker management. Ordinary dashboard users still receive the configuration needed to display their dashboards.
3. Review Foundry/Broker YAML, includes and quoted tag expressions for `!secret` and `!env_var`. These values are blocked; check HA repairs after upgrading. Home Assistant dashboard YAML is unaffected.
4. Check paths relative to the file containing each include. They must stay within the registered directory and its subdirectories; hidden paths and `secrets.yaml` are blocked.
5. Move private codes to [`secure_locks`](./forge/sparks/lock#define-secure-locks), where `!secret` is supported. Frontend `locks` and [`!uix_param`](./forge/foundries#parameters-in-a-separate-file) do not keep values secret. Review potentially exposed credentials and change them where appropriate.
6. **Restart Home Assistant**, reload changed UIX configuration and check dashboards/locks with the intended administrator and non-administrator accounts. UIX locks do not replace HA permissions.

Browser messages sent to the HA log are also [limited and sanitized](./debugging/index). **Alert and relative-time context remain preview features from 10.1.0-beta.0**, not stable 10.0.0 features.
