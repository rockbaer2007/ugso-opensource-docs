> Adapted from the canonical English UIX documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: `dev` / **10.1.0-beta.0**, revision [a36e175](https://github.com/Lint-Free-Technology/uix/commit/a36e175ee1326afbc848e13cf061e0b82026da35), reviewed 2026-12-15. Stable baseline on this site: **10.0.0**. Requires Home Assistant 2026.12.0 or later. Markup adapted; Alert and relative-time context are preview features in 10.1.0-beta.0; the [original documentation](https://uix.lf.technology/) remains authoritative.

# Debugging

- [Debugging - cards](./cards.md)
- [Debugging - templates](./templates.md)
- [Debugging - clearing cache](./cache.md)

See also [DOM inspection helpers](../concepts/dom.md#dom-inspection-helpers) for information on `uix_tree()`, `uix_style_path()` / `uix_path()`, `uix_forge_path()`, `uix_broker_path()`, and `uix_broker_absolute_path()` console helpers.

Client-supplied UIX log messages in the Home Assistant log identify the authenticated user. Each message is limited to 1,000 characters, including a truncation marker where needed, and non-printable characters are replaced with spaces. UIX logs up to 20 messages per 60-second window per WebSocket connection; further messages are dropped with at most one suppression notice per window. Enabling `window.uix_log` can produce messages faster than this limit, so the Home Assistant log may omit debug messages; the browser console still receives them. A fixed window can allow bursts across its boundary, and reconnecting starts a new window. This limit does not prevent traffic flooding the Home Assistant WebSocket itself.
