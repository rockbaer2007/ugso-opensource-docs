---
title: Devices and tablets
description: Device tiles, floorplan markers, tablet return and package capabilities in Studio 0.1.297.
---

# Devices and tablets

## Physical Android tablet test passed {#android-tablet-323}

Verified on **21 December 2026**, Studio **0.1.323**, HA **2026.12.3**, Pi .179, after a fresh complete 233.96 MB HA backup. The user operated a physical Android tablet in a browser. Ten own read-only widgets on two pages displayed sun state/elevation/azimuth, backup status and a clock. The following results were reported from the tablet; server checks are separate evidence.

| Physical phase | Result confirmed by the user |
| --- | --- |
| Screen off and wake | “Tablet Details” retained, current clock, visible sun values |
| Tablet Wi-Fi off/on | Page retained, values returned automatically |
| Power saving with screen off | Page retained, current clock/values; previous power-saving setting restored |

For **all three phases**, the user reported **no error and no need for manual reload**. No direct tablet DOM/console access; model, Android version, exact browser and battery exceptions were not recorded. Requested intervals were 5 minutes, 30 seconds and 10 minutes, without independent timing. Approximately eight minutes elapsed between the recorded power-saving baseline and feedback; an exact ten-minute run is not established. Exact reconnection times and numeric tablet values are unavailable. This result applies to one Android browser device; iPadOS, other devices, prolonged Doze, Wi-Fi roaming and expired logins remain unverified.

**Separate server checks:** HA ready, current live values, app samples **0–0.2% CPU / 29.07–29.34 MB RAM**, final **0% / 29.19 MB**. These are neither tablet nor total Pi RAM measurements. PC editor diagnosis showed no isolated errors. Own fixture removed recoverably; original project/settings retained. No device commands, HA state/statistic writes or restarts. No reproducible app defect or new application update required. [Public DE/EN/FR report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/android-tablet-pi179-20261221.md).

## Current return verification – 0.1.323 {#tablet-return-323}

Verified on Pi .179 / HA 2026.12.3 after a full backup, with ten own read-only widgets on two pages: **1280 × 800, 800 × 1280, 1024 × 768 and 768 × 1024**, page navigation and automatic clock/sun-attribute refresh on return. Temporarily stopping Studio makes HA values unknown; restarting it restored them on the same details page without manual runtime reload. Projects, settings and packages retained, own fixture removed recoverably, no device switching.

The subsequent separate **two-hour and one-hour stability runs** confirmed automatic live values and no sustained memory growth within the tested scope. Those earlier browser/server checks did not include a physical tablet; the later [Android practical test](#android-tablet-323) and its limits are documented above. [Browser check](./editor#tablet-return-323) · [Measurements from both stability runs](./editor#stability-pi179-323).

## French interface and clearer legacy labels {#french-ui-321}

New in **0.1.321**: The first-party Studio interface fully supports **Deutsch, English and Français**: menus, dialogs, toolbars, palette, properties and help. Choose **Settings → Language → App language**. **Automatic (Home Assistant)** also recognises regional locales such as `fr-FR`, `fr-CH` and `de-DE`; other languages fall back to English. This app preference applies only to this browser and survives reloads.

**Widget language** is a separate project setting. **Automatic (app language)** follows the selected app language; an explicit widget language remains intact. Existing language options of individual widgets or dialogs still apply. Dates use the resolved widget language. Changing language translates the interface without migrating projects or creating additional HA connections.

**User content stays literal:** project, page and widget names, input values, table headings/data, entity IDs, file paths and stored select values. Even user names such as “Speichern” or “Einstellungen” are never translated. Technical identifiers, CSS values, brands and external provider diagnostics stay original. Third-party widget packages still need their own translations; external content is not automatically translated.

Legacy labels are clearer: **Editor ready** replaces the scaffold message, **Home Assistant entity** replaces the old Object ID label, and **Page overflow** names the previous Body overflow selector. Storage keys and behaviour remain compatible. French toolbars show **Modifier** and **Aligner**. Implicit HTML option values are frozen before translation so translated labels cannot alter stored values.

**Verification:** 551 Node/225 Python tests passed (57/1 skipped). Separate Chrome test with automatic French, DE/EN/FR switching, save/reload, translated properties/palette, literal user content and 390 × 844. Native .193 / HA **2026.12.2** with four own widgets, editor/entity/file/project dialogs, date and runtime checked; original automatic browser preference restored. Fresh full backup **734.66 MB** plus app/project backup. Original projects byte-for-byte, options, packages and Core preserved; own tests exported and cleaned up. No device commands or expanded write/remote-control permissions; .197 unchanged.


## Table cell conditions {#table-cells-320}

New in **0.1.320**: Enable **Cell conditions** in the Interactive **Table** and set **Number of cell conditions** (0–20). New and existing tables default to no cell conditions. Each rule has a checked column, comparison operator/value, optional target column, text colour and background colour/gradient. Empty target means the checked column. Empty colours do not override anything. The existing Basic table is unchanged.

Address columns by key or index from 0. Indices follow configured column order including hidden columns, or inferred order for automatic columns. An existing column key takes precedence over an identical index. Hidden columns and undisplayed JSON fields can supply checked values; an explicit target must resolve to a configured column. Formula values are evaluated before display formatting. Missing checked/target columns are skipped.

**Equal/Not equal** compare numeric values numerically, otherwise scalar text or Boolean as text (`true`/`false`). **Greater/Less/Greater equal/Less equal** require finite numbers on both sides; empty, missing and `unknown`/`unavailable` values never satisfy numeric thresholds. These texts can be checked explicitly for equality. No script execution or HTML from table values. Colours cannot load external resources.

**All matching cell rules apply.** Later rules replace only their nonempty colour property. Cell text/background override row colours; existing first-match row rules stay unchanged. Colours follow records through sorting, filtering and pagination. Example: `power >= 80` colours the power cell; `status = error` can additionally give that cell a background. New HA attribute data automatically reevaluates rules through the existing shared HA connection.

**Original comparison:** [Inventwo v3.4.2 / source 7b3ae20f](https://github.com/inventwo/ioBroker.vis-2-widgets-inventwo/tree/7b3ae20f9deb210c69d15854d3d4a57ceb5b42da), `docs/en/widgets/table-widget.md` and `src-widgets/src/InventwoWidgetTable.tsx`. Current development source, independent HA adaptation; no promise of complete vis-1 migration. Additional HA rule: unavailable states never satisfy numeric thresholds. No new timers, write permissions or device commands. Standard CSS groups, style templates, Industrial and projects preserved.

**Verification:** 546 Node/225 Python tests passed (56/1 skipped). Separate Chrome test DE/EN/FR: editor, enable/disable, save/reload, hidden checked column, precedence, automatic HA attribute update, sorting, filters, pagination and 390 × 844. Native .193 / HA 2026.12.2 with five own tables: HA test attribute 150 → 20 updated automatically, threshold colour removed while status background persisted; formula/automatic columns, disabled cell rules and invalid JSON checked. Full backup 734.50 MB plus app/project backup. Original project byte-for-byte, options, packages and Core preserved; own projects exported/cleaned up, temporary HA test state removed and 404 confirmed. No device switching; .197 unchanged.


## HA Input and segment clock {#input-segment-319}

New in **0.1.319**, **Interactive** set: **HA Input** supports text, number, time, date and date/time. Select an entity and deliberately disable read-only: text uses `input_text`, numbers `input_number`, calendar values `input_datetime` with matching `has_date`/`has_time` capabilities. New widgets default to read-only. Without an entity, values remain local runtime test values.

**Apply** or Enter sends once; Escape/**Discard** restores the latest value. Optional commit on blur defaults off. Background refresh preserves drafts; pending writes block duplicate submissions. Failures retain the draft for explicit retry. Numbers accept decimal comma or point, bounds and helper step; plus/minus buttons can be split, left or right. Label, placeholder, prefix/suffix and maximum text length are configurable. Text is rendered literally. Missing or unavailable helpers are locked. The server rechecks domain, capabilities, values, bounds and step; existing project/page/action permissions cover the new input API. Calendar values use local ISO, without Unix timestamps or automatic UTC conversion.

**Segment Clock** adds a clock with 12/24 hours, time zone, leading zero, optional smaller seconds, blinking colons, date and pointed/rectangular segments. Thickness, gap, rounding, slant, scale and active/inactive colours are configurable. Invalid zones show dashes. Uses the existing shared ticker; existing digital/flip clocks and Industrial housings remain unchanged. Five CSS groups remain available; additional effects default off.

**Original comparison:** Inventwo v3.4.2, source `7b3ae20f9deb210c69d15854d3d4a57ceb5b42da`; Input and segment display are upstream WORK IN PROGRESS. Independent HA adaptation, without claiming full original parity: native helpers/browser calendars instead of arbitrary ioBroker timestamp formats or custom dials.

**Verified:** 540 Node and 225 Python tests passed (55/1 skipped). Separate Chrome test in DE/EN/FR covers failure/retry, decimal comma, step, Escape, calendar values, read-only, clock rendering, light/dark theme and 390 × 844. Native .193 / HA 2026.12.2 test used twelve own widgets: unbound local inputs, an existing helper read-only and three rejected invalid API requests. Successful HA writes were tested locally with mocks, not real devices. Full backup 734.36 MB plus app/project backup; original project, options and helper value preserved. Own tests exported/cleaned up; no device switching. .197 unchanged.


## Select weather and heating entities by HA area {#ha-areas-318}

New in **0.1.318**: Entity fields of weather charts, heating-room overview, heating parameters, Technic temperature, Industrial weather/heating and device thermostats provide **Select HA area** (house symbol). Existing entity pickers and direct entry remain available. Visibility and heading fields retain their existing selection.

Choose an area, search entities, select a result and press **Apply**. **All areas** and **Without area** are explicit choices, including for weather entities without a room. Entity area overrides device area. Disabled devices/entities, hidden entities, diagnostic/configuration entries and missing states are omitted. `unknown`/`unavailable` remain visible; a binding can be prepared without operating a device. Thermostat fields show `climate` only; the Technic target field also supports `input_number`. Other fields retain their existing cross-domain selection; HA capabilities are still checked when operating devices.

Only the selected field changes after explicit Apply. Saved `haAreaId` remembers the filter for the next dialog. **No automatic runtime room switch:** The explicit entity ID remains bound even if HA areas are renamed or assignments change. Missing areas never select a replacement. Cancel/Escape and loading errors preserve bindings; **Read again** discards stale results. Up to 200 results; refine the search as needed.

Uses the existing read-only registry catalog API. No new HA connection, timer or changes to HA areas, helpers, IDs or statistics. Existing permissions remain effective. Widgets, CSS groups, style templates and Industrial housings are preserved. No project migration or new mandatory package.

**Verification:** 535 Node/220 Python tests passed (54/1 skipped in general suites). Separate Chrome test in DE/EN/FR: device area/entity override, domains, search, cancellation, save/reload, missing areas, failure/retry, literal text and 390 × 844. Native .193 / HA 2026.12.2 testing with four own widgets and existing read-only HA areas; no device switching. Full backup 734.11 MB plus separate app/project backup. Original project and options retained; own tests exported/cleaned up. .197 unchanged.


**Studio 0.1.297** adds the built-in **Devices** palette set. No additional package installation is required. [GitHub update](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.297).

## Media player: shuffle, repeat and album {#media-player-317}

New in **0.1.317** for the built-in `device-media-tile` and `device-media-floorplan` types. Existing widgets retain their previous appearance; no project is migrated automatically and no additional widget package is needed. Industrial housings remain unchanged.

Two additional groups in the WIDGET tab are initially disabled:

- **Media player extensions** (`mediaExtrasEnabled`): optionally hide Stop, add Shuffle and Repeat, and show media title, artist and album independently. Without this group, Stop remains visible as before when supported by the device.
- **Media player sizes** (`mediaSizesEnabled`): title/artist/album fonts from 8 to 64 px, control height from 24 to 80 px and control font from 10 to 32 px. Empty values inherit the previous text/control styling. Imported values are bounded for rendering; positions and widget dimensions are not changed.

**HA controls:** Shuffle uses `media_player.shuffle_set` with a real Boolean; Repeat uses `media_player.repeat_set` with `off`, `one` or `all`. Labels are translated; technical values remain stable. Frontend and server recheck entity domain, availability and HA features (`SHUFFLE_SET` 32768, `REPEAT_SET` 262144). Unsupported controls are hidden. Unknown shuffle state disables toggling; Repeat initially shows an unknown state and sends only after an explicit valid selection.

Editor and Read only send no commands. Inputs stay disabled during a request; no automatic retries or optimistic HA state changes. A failure is reported and a later deliberate retry is possible. Existing server-side access rights remain effective.

**Information:** `media_title`, `media_artist` with `media_album_artist` as fallback, and `media_album_name` are rendered as text. Attribute-only changes update the display even when playback state stays the same. Empty or unavailable information is hidden. Floor-plan markers show this information in the popup. Long text wraps and small tiles can scroll vertically. New controls follow the app theme; stored entities, colours, actions and sizes are retained.

**Original comparison:** [VIS-2 README](https://github.com/ioBroker/ioBroker.vis-2/blob/06b5e8d1e83aa182386fe8eae8011b7a1efe90c0/README.md#L438) and `packages/iobroker.vis-2/src-vis/src/Vis/Widgets/Standard/devices/mediaDevice.tsx`, checked on 20 December 2026. Current master 06b5e8d1e83aa182386fe8eae8011b7a1efe90c0, latest release v2.20.19. Player changes from #757 remain WORK IN PROGRESS. This is an original HA implementation with no copied VIS-2 code, not a claim of full upstream/pixel parity.

**Verification:** 531 Node/220 Python tests passed, with 53/1 skipped in general suites; a separate Chrome test covers DE/EN/FR editor/runtime, legacy widgets, attribute-only updates, typed commands against local test responses, capability loss, unknown values, failure/retry, floor-plan popup, 96 × 72 and 390 × 844, and light/dark themes. No device switching. Fresh full .193 backup: 733.96 MB plus separate project/options backup. Tested live on .193 / HA 2026.12.2 with ten own widgets and four temporary media-player states: save/reload, optional sizes, unchanged legacy appearance, floor-plan popup, automatic attribute updates and loss/recovery passed. All test widgets read-only; invalid commands rejected by the server. Original project bytes, options and package inventory retained; own project/version history exported and test objects cleaned up. No device switching or Core restart; .197 unchanged.


## Add devices

Expand the set, drag a widget onto the canvas and select its HA entity in the properties. **Switch, dimmer, color light, thermostat and measurement** each offer a **tile** and a **floorplan marker with popup**: ten entries in total. Position and size remain freely adjustable; this is not an automatic responsive grid. The five standard CSS groups are available, with new optional groups disabled. Widget language: DE/EN/FR; general Studio interface: DE/EN.

![Device tiles and floorplan markers, local demo](/images/grafik-visual-studio/devices-desktop-297.jpg)

| Widget | Source and controls |
| --- | --- |
| Switch | `switch`, `light` or `input_boolean`; on/off |
| Dimmer | `light`; brightness only with the corresponding HA capability |
| Color light | `light`; on/off, brightness and RGB according to supported color modes |
| Thermostat | `climate`; a single temperature setpoint within native limits/step size |
| Measurement | State and unit; read-only |

Runtime only offers controls supported by the entity. **Read only** prevents writes. The editor never operates devices; unavailable entities are disabled. Server validation remains active. An accepted request does not prove physical device feedback. Continue using [Technic/Climate](./ha-quellen-climate) for advanced features such as temperature ranges.

## Tablet return and home page

In **Settings → General**, **Refresh states on tablet return** refreshes HA values when the page becomes visible again, is restored or regains network connectivity. This does not reload the whole page. Browser/tablet timers may be suspended in the background; returning to the page accounts for this.

**Home page after inactivity** and **Inactivity home page** choose the delay and a visible target page in the current project. **0 seconds = off**, the default. Open dialogs, pending writes and active editing postpone automatic navigation. Kiosk settings and access rights are unchanged.

![Device view at 1280 × 800, local demo](/images/grafik-visual-studio/devices-tablet-297.jpg)

![Light popup in tablet view, local demo](/images/grafik-visual-studio/devices-tablet-popup-297.jpg)

## Live heading values

Border and device headings can optionally display an HA state or attribute, with decimals and a unit. Select the entity and optional attribute in the corresponding property group. Existing headings remain intact; HA values are inserted as text.

## Renderers and package capabilities

Devices, weather, heating rooms, window overview, landlord notification, Technic status lists and Material color schemes load renderers on demand. Shared editor modules remain normally loaded. Concurrent requests share one load.

Installed package manifests are checked every **30 seconds** and on return. Changes refresh the palette without restarting. This does not automatically install offered catalog updates. Invalid replacements retain the previous catalog; removed definitions stay in memory for already open projects but disappear from the palette for new widgets. Projects are not automatically migrated. See [package installation](./widget-packages).

Manifest `optionalCapabilities` is an optional declaration: `entity-state`, `history`, `light-color`, `climate`. The package list indicates support. Unknown capabilities grant no permissions. Old manifests remain valid; actual controls still depend on HA and entity capabilities.

![Package import with two widgets and capability reporting on the ARM test system (Pi 5)](/images/grafik-visual-studio/package-import-297.jpg)

## Verification and limits

On **8 November 2026**, **[ARM test system (Pi 5)](/en/collection/test-systems#testsystem-arm) / HA 2026.11.0 / Raspberry Pi 5 ARM64** and **[PC (64) test system](/en/collection/test-systems#testsystem-pc) / HA 2026.10.4 / Proxmox amd64** passed project save/reload, actual operation of a disposable HA helper with state feedback and inactivity return. On the ARM test system (Pi 5), the marker dialog and manual local package import 1.1.0 with two widgets and capability reporting were also checked. The test package and helpers were then removed; inactivity was reset to 0 seconds. Studio stays installed on both systems, preserving existing projects/settings.

Brightness, RGB and thermostat were tested with local simulated entities. The new views were inspected in a desktop browser at 1440 × 1000 and tablet viewport 1280 × 800. This does not verify physical tablet hardware or every lamp/heating type. 394 JavaScript and 109 Python checks passed, plus 7 focused JavaScript and 17 package Python checks. [Technical test report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/devices-tablet-0.1.297.md).

Independent HA implementation without copied VIS-2 code or artwork. Web Components and a responsive grid container remain separate future projects.
