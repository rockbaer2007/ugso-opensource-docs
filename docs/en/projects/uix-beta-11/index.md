---
title: UIX 11.0.0-beta.3 – changes and migration
description: Separate beta supplement alongside the preserved current stable UIX 10.1.0 guide.
---

# UIX 11.0.0-beta.3 – beta supplement

::: warning Prerelease, not a stable upgrade recommendation
**Current stable version: UIX 10.1.0.** The [stable guide](../uix/) remains available. This separate supplement describes **UIX 11.0.0-beta.3**, including earlier changes from `b4b1d04` and `f59864e` and the lock additions from `5ba507e` and `29cfe67`. The new UIX Tools and native hidden-entity fields require **Home Assistant 2027.1.0 or later**. Their availability must not be attributed to the stable 10.1.0 guide supporting HA from 2026.12.0.
:::

This is a versioned changes and migration reference, rather than a copy of every unchanged concept. Links to stable chapters remain references for 10.1.0; replacements described here apply to the beta. Publishing this guide changes no Home Assistant installation and tests no devices.

## Sources and languages

Reviewed **2 January 2027**, against [release 11.0.0-beta.3](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.3), frozen at `0380f84`. Canonical documentation pages are unchanged from beta.2; the new addition is the popover fix in `7032a97`. Lock additions from `5ba507e` and `29cfe67` and the existing migrations and examples are retained. Earlier development commits still had 10.1.0 in the integration manifest; that does not make these changes stable 10.1 features. This page is explicitly limited to beta.3 and does not automatically follow the current `dev` branch.

[DE](/projects/uix-beta-11/) · [EN](/en/projects/uix-beta-11/) · [FR](/fr/projects/uix-beta-11/) · [Source and example record](/projects/uix-beta-11/source-review.json)

Adapted and editorially summarized from the canonical English documentation by [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Included YAML examples are unchanged from the frozen source. Technical verification is not independent linguistic certification or a runtime test.

## Overview

The release requires **Home Assistant 2027.1.0 dev/beta or later** (`hacs.json`: `2027.1.0.dev0`). The canonical documentation specifies **2027.1.0 or later** for UIX Tools and hidden-entity fields; the examples here use that documented boundary. UIX 11 is therefore not an upgrade for an unchanged HA 2026.12 installation.

| Area | Beta change |
| --- | --- |
| UIX Tools | New state editor for administrators, requiring HA 2027.1.0. |
| Frontend states throttling | Removed, including its previous browser APIs. |
| Home Summary Spark | Removed; use native hidden-entity lists and an Entities Spark. |
| Configuration / Entities / Foundries | Shared filters and an updated Maintenance example. |
| Cards and badges | Preserve UIX configuration through visual saves and account for skeleton wrappers. |
| Name context | Tile name parts are formatted separately from HA 2027.1. |
| Forge | Loading placeholders, badge preview, Spark target retries and footer layout. |
| Templates | Refresh panel context on global theme and localized title changes. |
| Secure locks | Receive backend changes to `active` and retry missing subscriptions. |
| Broker / Sidebar | Limited recovery of replaced startup targets for `uix-broker-ready`; new diagnostic messages. |
| Popovers | Custom cards continue receiving current entity states on HA 2027.1. |

Fixes already listed in beta.0 cover `hass` updates in app frames, local themes on HA 2027.1, duplicate card styling through skeleton overlays, immediately failing Forge/Broker/Locks reload buttons, and Broker tile icons subscribing to entity states. The [historical beta.0 release notes](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.0) remain the reference for these earlier fixes.

## Addition in beta.3: current custom cards in popovers

[Beta.3](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.3) fixes stale custom-card state displays inside a UIX `popover` on HA 2027.1 through [7032a97](https://github.com/Lint-Free-Technology/uix/commit/7032a97548a781f529c988bc0f2e290dbfad905a). The root `hass` object no longer changes with every entity state update there. UIX therefore also supplies affected cards with current values through a state subscription.

The additional subscription applies only to cards with `type: custom:…`; native cards use their own frontend context. It ends when the popover closes. If a card is removed directly, it ends on the next state update. A failing custom card does not block updates for other cards. Older HA versions with an ordinary `hass.states` property continue using the existing delivery mechanism.

No new YAML options or changed minimum HA requirements are needed. The migrations and four canonical YAML examples remain unchanged. The added upstream regression tests and the change of its test version to HA 2027.1.0b0 are not HA runtime tests performed for this publication.

## Additions in beta.1 and beta.2

[Beta.1](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.1) fixes a console error and empty states when entity name context applies to an Entities card. [Beta.2](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.2) allows the Map overview to register image callbacks again after a disconnect and fixes secure locks and sidebar targets. The listed migration of Node regressions to Home Assistant tests concerns tests in the original project; it is not an HA test performed for this publication.

### `active`: frontend Boolean or secure backend template

For inline frontend `locks`, `active` must be a Boolean. **Only the Boolean value `false` deactivates an entry.** A template string is not evaluated there and is treated as active. For a template-dependent lock, define a secure policy under `uix_locks` and reference it with `secure_locks`; do not combine `locks` and `secure_locks` on the same lock.

This complete canonical example defines `conditional` among other policies. Reference it from a Forge or Broker lock directive using `secure_locks: conditional`:

<<< @/public/projects/uix-beta-11/secure-locks.yaml

The HA template runs on the backend without access to Forge `config`, element or DOM variables. On HA state changes, the backend re-evaluates the template and informs connected overlays when the access decision changes. A temporarily unlocked overlay applies the changed decision after its unlock interval ends. The Forge Lock Spark also receives these policy changes.

If the overlay cannot subscribe to updates, it stays blocked while UIX retries. After restoring the subscription, UIX checks the current policy and updates the overlay. This interface guard still does not replace HA permissions; Home Assistant controls authorization for the underlying actions.

### Broker: replaced startup targets and diagnostics

For a lock applied by `uix-broker-ready` with an explicit directive `anchor`, Broker briefly retries the anchor when its target is replaced, for example as the sidebar finishes loading. This applies only to locks **without directive rules and without `for`**. Other directives in the same interaction are not executed again.

With `debug: true` on the interaction, `startup lock detached; retrying anchor` and `startup lock recovered` indicate the start and success of recovery. `startup lock recovery skipped` and `startup lock recovery incomplete` mean that recovery did not attach an overlay.

For an `ha-list-item-button` target, UIX makes overflow visible while the lock is attached, allowing an offset icon to extend beyond the row. When the last lock is removed, UIX restores the previous inline overflow settings unless another customization has changed them in the meantime.

Sources in the frozen beta.2 tag: [Broker directives](https://github.com/Lint-Free-Technology/uix/blob/v11.0.0-beta.2/docs/source/broker/directives.md), [Forge](https://github.com/Lint-Free-Technology/uix/blob/v11.0.0-beta.2/docs/source/forge/forge.md), [Lock Spark](https://github.com/Lint-Free-Technology/uix/blob/v11.0.0-beta.2/docs/source/forge/sparks/lock.md).

## UIX Tools

UIX Tools is a new administrator surface in the Home Assistant sidebar, **not a separate integration or a replacement for removed states throttling**. It requires HA 2027.1.0 or later.

The **States** tab preserves the layout and workflow of Home Assistant Frontend 20261125.7. It lists current entity states and attributes, with optional device and area columns. Filter by entity, state, device, area or attribute. `*` matches any number of characters; `key: value` matches both parts of an attribute.

Selecting an entity ID populates the editor. It can set the state and YAML attributes, refresh the selected entity and open its history. Row icons copy the ID or open more information.

::: info Setting a state is not a device command
Setting a state changes Home Assistant's representation of that state. It does not communicate with a physical device and does not test whether a device executes a control command.
:::

Large tables use `uix-tools-virtualizer`. DOM selectors targeting `lit-virtualizer` must use the new element name for this table.

## Migration: states throttling removed

UIX frontend states throttling and its integration options are removed in the beta. Home Assistant processes state updates through per-entity subscriptions; the old UIX view throttle is no longer effective with current frontend changes.

Saved throttle settings are ignored and need no cleanup. Other performance settings remain available. Remove calls to `window.uixCoordinator.setThrottleOverride()` and reads of `hassThrottleEnable` or `hassThrottleMs` from your browser actions, dashboard buttons and scripts. These APIs are removed; calling the method can cause JavaScript errors.

The [10.1.0 throttling guide](../uix/extras/frontend-states-throttling) remains a stable version reference. Removal in the beta does not retroactively remove the feature from 10.1.0. The beta feature overview no longer lists it as available.

## Migration: Home Summary Spark replaced

The old `type: home-summary` **Spark** is removed in the beta. The native Home Assistant card `type: home-summary` remains. It must not be confused with the removed Spark.

From **HA 2027.1.0**, the native `home` strategy accepts `maintenance_hidden_entities`, `climate_hidden_entities` and `light_hidden_entities`. Each list is passed to the corresponding Home Summary card as `hidden_entities`. A manually configured native Home Summary card can set `hidden_entities` directly. Earlier frontends ignore unknown strategy keys; the following example requires these new options.

Use an **Entities Spark** for each list you generate. A Spark with an `id` can provide query results to a Configuration Spark or Forge template; adding `path` also writes the results into the strategy. A Configuration Spark can use `$in_entities: <id>` with a named Entities Spark in the same Forge. Templates access its IDs through `uixForge.entities["<id>"]`.

A Foundry stores the shared filter. Local Spark additions merge by matching `type` and `id`. Each Forge runs the filter independently; a Foundry does not create one shared live subscription for all Forges. The [stable Home Summary Spark chapter](../uix/forge/sparks/home-summary) remains available for 10.1.0.

### Filter Maintenance on Home and on the page it opens

1. Create the HA label `excluded_from_maintenance` and assign it to entities to hide. Keep the Maintenance summary enabled in Home.
2. Create the `maintenance-exclusions` Foundry using this unchanged canonical example:

<<< @/public/projects/uix-beta-11/maintenance-exclusions.yaml

3. Use the dashboard YAML below. Replace `/filtered-home` in `navigation_path` with your actual dashboard path; retain `/maintenance` as the subview. For a new Home dashboard, open its raw configuration and replace its dashboard configuration with this example; first back up the existing YAML. Nothing is installed automatically here.

<<< @/public/projects/uix-beta-11/filtered-home.yaml

The Entities Spark fills `maintenance_hidden_entities`. The Home strategy passes that list to its native Maintenance summary. The Configuration Spark wraps summary cards in the main layout and sidebar to redirect their tap action to the filtered Maintenance subview. That subview's Maintenance strategy removes generated cards whose `entity` matches the Foundry filter. `subview: true` hides the subview from the tab bar.

**The standalone built-in Maintenance panel remains unfiltered.** For Lights or Climate, an Entities Spark can instead fill `light_hidden_entities` or `climate_hidden_entities`. These lists configure Home Summary cards, not the standalone panels.

### Inspect a query

For a strategy, pass the Forge strategy to `uix_entities_inspect` as a JavaScript object, starting at `type: custom:uix-forge` inside `strategy:`. The updated example uses `element: { type: "home" }` and the `maintenance-exclusions` Foundry. A Spark `id` or `spark_id` as the second argument chooses the desired Entities Spark; an index starting at `0` is also supported. Results are available in `window.uix_inspect.entities.ids`.

## Cards, name context and Forge

### Visual editing and DOM

UIX keeps `uix` and `card_mod` configuration out of native card and badge editor validation, preserving it when visual changes are saved. Newer HA versions may insert `ha-skeleton-overlay` between `hui-card` and the actual card. `:host` and the UIX class still refer to the target, such as `tile` or `button-card`, rather than automatically to this extra wrapper.

The schematic path is `hui-card → ha-skeleton-overlay → tile → shadowRoot → ha-card`. For `button-card`, a `div` also stands between its Shadow Root and `ha-card`. For `streamline-card`, its Shadow Root is followed by the loaded card and that card's Shadow Root. Additional application at `ha-card` remains relevant to custom cards with nonstandard structures; selectors must match the actual DOM.

### Tile names from Home Assistant 2027.1

Name context is delivered through a scoped `hass` property or the HA formatter context, depending on the host. It is no longer a blanket requirement that every selected host accept a `hass` property. Theme bindings still use `uix-<thing>-context-yaml`; direct `uix.context` takes precedence on the same host.

From HA 2027.1, tile cards use entity content for primary and secondary lines. A default name matches `request: default`; a literal custom name remains unchanged. Explicit device and entity parts are formatted separately: `request: [device, entity]` does not match both visible parts together. This also applies when HA converts an existing multipart `name` configuration into content parts on load.

This canonical example matches only the device-part request:

<<< @/public/projects/uix-beta-11/entity-name.yaml

The entity part is still formatted separately. HA may suppress identical device and entity results. Extra parts or text in replacements can repeat words. UIX applies the first matching rule exactly once per request and does not run additional rules against the replacement.

### Loading display and footer

On HA versions with skeleton loading, Forge uses the HA placeholder while templates load in card or badge placements when `forge.hidden` is omitted or `false`. This includes `badge_as_card`, `row_as_card`, `card_as_badge` and `row_as_badge`. The wrapped element then handles its own loading display.

For cards, the placeholder uses available `forge.grid_options`; unresolved options use a temporary default. If a wrapped card or badge finishes loading later, Forge retries Spark targets when HA rebuilds its wrapper. Badge Forges follow HA's preview state even with a skeleton. With `mold: footer`, the containing loading overlay leaves no additional layout box once loaded.

### Panel context in templates

`panel.theme` remains the theme set directly on the dashboard view, or `None`. `panel.globalTheme` is the globally applied HA theme. UIX now also refreshes panel context when the global theme changes or the panel title's localization changes. The effective UIX theme is still not an additional entry in the `panel` dictionary.

## Version changes and publication scope

Before a beta upgrade, back up HA configuration and dashboard YAML. Identify custom throttle actions and Home Summary Sparks and adapt them using this migration. Do not assume the new HA fields work on an older frontend. Choosing a beta upgrade is a separate action; this documentation does not perform it.

Beta navigation replaces the removed Home Summary Spark link with this migration and adds UIX Tools. Stable navigation retains the chapters valid for that version. All 16 affected source pages and the navigation change are mapped in the [source record](/projects/uix-beta-11/source-review.json). It also identifies the three lock chapters changed since beta.0, the beta.1/beta.2/beta.3 release fixes and the source-code records for the popover fix. Unchanged concepts remain in the [stable reference](../uix/); beta removals and new requirements are described on this page.
