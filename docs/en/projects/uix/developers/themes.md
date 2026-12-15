---
description: Information for developers of themes and integrations.
---

> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `dev` / **10.1.0-beta.0**, revision [a36e175](https://github.com/Lint-Free-Technology/uix/commit/a36e175ee1326afbc848e13cf061e0b82026da35), reviewed 2026-12-15. Stable baseline on this site: **10.0.0**. Requires Home Assistant 2026.12.0 or later. Markup adapted; Alert and relative-time context are preview features in 10.1.0-beta.0; the [original documentation](https://uix.lf.technology/) remains authoritative.

# Developers - Themes & Integrations

When using UI eXtension in a theme please **DO NOT** attempt to ship any part of the UI eXtension integration standalone. Always guide your theme users to the UI eXtension Quick Start Guide to install the integration.

When using UI eXtension alongside another custom integration, please set UI eXtension as a dependency in your `manifest.json`. That way users will be required to install UI eXtension before they can use your integration.

If you have any question please start a [GitHub discussion](https://github.com/Lint-Free-Technology/uix/discussions).
