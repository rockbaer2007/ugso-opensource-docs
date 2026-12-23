---
title: Editor and keyboard shortcuts
---

# Editor and keyboard shortcuts

**New daily-cost evidence:** [Separate costs checked after a power outage for the current day up to 17:00](./energy#daily-cost-outage-323). No claim of uninterrupted Recorder availability or a completed 24-hour day; private measurements remain local.

**Additional energy report:** [Two hours with real meters and two automatic hour transitions](./energy#multi-hour-check-323). Saving and reloading verified; daily costs remain unknown when coverage is incomplete. Private measurements remain local.

## Correct Material attribute displays – 0.1.323 {#material-attributes-323}

**0.1.323** fixes the shared live query for Material displays with an explicitly selected HA attribute. Previously only the state arrived, so an existing attribute could appear as “—”. Select the HA entity and enter, for example, `elevation` or `azimuth` for `sun.sun` in the attribute field. An empty attribute field still reads the state. Changing the attribute refreshes the editor preview immediately. Genuinely unknown or missing values remain unknown rather than becoming zero.

Only the selected attribute is requested, without unrestricted attribute transfer. Updating Studio is sufficient; Material package 1.1.0, existing projects, IDs, settings and Industrial housings are retained. [Release and ZIP 0.1.323](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.323).

**Verification:** 555 Node and 226 Python tests passed, with 58/1 environment-dependent skips. On Pi .179 / HA 2026.12.3, after a full backup, seven own widgets on two pages covered states, attributes, unknown values, timestamps and an empty Recorder chart. Sun elevation −40.75° and azimuth 282.37° matched an independent HA query in editor/runtime. Rebinding `elevation` → `azimuth` → `elevation` and save/reload succeeded. The empty chart correctly reported no data. No device switching; original project, options and eight package versions retained; own fixture removed recoverably. Natural live-value changes were subsequently confirmed in the duration tests below.

## Tablet return and reconnection verified {#tablet-return-323}

**21 December 2026 follow-up:** The user also reports successful screen off/on, Wi-Fi recovery and power saving on a physical Android tablet: page/current values retained, no error or manual reload. [Full report and measurement limits](./devices-tablet#android-tablet-323). The section below describes the earlier browser/server checks on 20 December 2026.

Verified on **20 December 2026**, Pi .179 / HA 2026.12.3 / Studio 0.1.323, after a full backup, with ten own read-only widgets on two pages. At **1280 × 800, 800 × 1280, 1024 × 768 and 768 × 1024**, all five visible widgets fit after layout settled; page changes worked.

Returning to the open runtime updated the clock and sun attributes while retaining the details page. Only Studio was temporarily stopped: HA values became unknown; restarting the app restored them in the same open runtime without a manual reload. All five project services were active, with no isolated widget failures. 34 focused local tests cover concurrent return events, retry after failure and simulated timer suspension, among other cases.

Original project, settings and package versions were retained; own fixture and temporary viewport sizes cleaned up. No device commands, HA state/statistic writes or Core/network restart. **Limit:** browser sizes and simulated return do not establish physical Android/iPadOS sleep, Wi-Fi roaming, OS power management or login coverage. Stopping the app tests server unavailability, not Wi-Fi failure. [Tablet usage](./devices-tablet#tablet-return-323).

## Stability reports on Pi .179 {#stability-pi179-323}

Two separate duration tests on **21 December 2026**, each after a fresh full backup, with HA 2026.12.3 and Studio 0.1.323. Ten own read-only widgets on two pages displayed sun state/attributes, backup status and a clock. Runtime remained open without manual reload during each run.

| Check | Two-hour run | Additional follow-up |
| --- | --- | --- |
| Time, Europe/Berlin | 12:18:41–14:18:51 | 15:29:19–16:29:59 |
| Duration | 2 hours 9 seconds | 1 hour 39 seconds |
| Complete app-resource samples | 128 | 111 |
| Page changes confirmed by widget IDs | at least 122 | 112 |
| Studio app CPU | 0–1.9% | 0–1.9% |
| Studio app RAM | 28.41–29.62 MB | 28.62–29.39 MB |
| First/last complete RAM sample | 29.61 / 28.89 MB | 29.06 / 28.99 MB |

Live values changed automatically: sun elevation 16.38° → 12.66° and azimuth 177.53° → 205.20° in the first run; 6.40° → −0.37° and 220.80° → 232.77° in the follow-up. Both clocks advanced. All five services were active at the respective diagnostic checks; no isolated widget failures or Studio console warnings/errors observed. No sustained memory growth or reproducible app defect within this scope. Browser-extension errors and one successfully retried browser-control action were assessed separately.

The follow-up additionally recorded **40 Pi-system samples from minute 41.46**: CPU **0–2%**, displayed RAM **1.7 GB / 8 GB**. These refer to the Pi; the table covers only Studio. They are **samples**, not continuous peak measurements; the largest follow-up sampling gap was 377.749 seconds. Its initial still-empty RAM sample is excluded from the 111 complete pairs.

Both saved test pages and bindings survived an editor reload after the runs. Original project/settings retained, own fixtures removed recoverably. No device commands, HA state/statistic writes or app/Core/network restart during the duration tests. These reports required no app-code fix or new ZIP.

**Still open:** further tablet devices/browsers, iPadOS, longer standby/roaming cases, a comparison of a fully completed billing day. Real MQTT Recorder curves, the first native meter statistics and separate tariff assignments have since been [checked separately](./energy#real-meter-check-323). The [single-device Android test](./devices-tablet#android-tablet-323) is documented separately. Ten widgets do not cover every widget option or many simultaneous clients. [Two-hour source report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/stability-pi179-20261221.md) · [Earlier browser report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/tablet-return-pi179.md).

## Seven package updates tested on the Pi {#package-catalog-sync}

The [widget catalog](https://visualstudio.ugso-software.de/?kind=widget&lang=en) was compared with the existing newer original packages:

| Package | Previous | Tested version |
| --- | --- | --- |
| Calendar + | 0.1.1 | 0.1.2 |
| Printer | 0.1.1 | 0.1.2 |
| Energy | 0.1.0 | 0.1.1 |
| Solar | 0.1.3 | 0.1.4 |
| Industrie | 0.11.6 | 0.11.7 |
| Technic | 1.6.0 | 1.6.2 |
| Material Design | 1.0.1 | 1.1.0 |

The first five packages adopt names without the UGSo prefix. Technic adds prefixes and suffixes for text rows; Material Design adds input, navigation and language options, among others. Existing types, renderers, defaults and property fields remain compatible. Weather and heating stays at 1.7.1. The catalog entries conservatively require Studio 0.1.322; the app itself is unchanged.

**Practical test:** All seven updates installed on Pi .179 / HA 2026.12.3 after a fresh full backup (233.69 MB). An older dedicated test project with 94 widgets from eight packages and 15 pages was opened, checked in every property panel, saved, reloaded and displayed in the runtime. No isolated widget failures or invalid SVG numbers; HA services active. Unbound displays intentionally show no real measurements. No devices switched; this does not cover every option and real device binding. The test project was removed recoverably; the original project and settings were preserved.

## Running app version in the package catalog {#package-version-322}

Since **0.1.322**, the widget and tool catalogs compare the required Studio version with the running app version. The obsolete fixed value 0.1.260 is removed. Calendar, Printer and Solar are handled correctly on sufficiently recent versions; installed packages retain their status. Packages requiring a newer Studio remain disabled.

The version is read afresh from the existing `health` endpoint whenever the catalog opens or **Refresh catalog** is used. Missing, invalid or unavailable version responses show an error in DE/EN/FR without offering unchecked installations. Refresh again after resolving the connection issue. No new HA connection, automatic installation or project migration. Projects, settings, package definitions and Industrial housings remain intact.

[Update and ZIP 0.1.322](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.322).

**Verified:** 551 Node/226 Python tests plus a separate Chrome test in DE/EN/FR for both catalogs, future versions, errors and retry. Updated on Pi .179 / HA 2026.12.3 after a full backup (233.69 MB); catalogs and refresh succeeded, original project, settings and eight installed packages preserved. No device commands.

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


## Material appearance presets {#material-presets-316}

New in **0.1.316**: In a compatible Material widget's WIDGET properties tab, **Material appearance presets** opens three original UGSo presets: Compact, Balanced and Large. The existing Material package 1.1.0 is unchanged. No automatic project migration.

1. Select one or more widgets on the current page (Ctrl + Shift + click for multiple selection).
2. Choose a preset. The schematic preview shows the first compatible widget with local sample data, current Material/Classic colours and page theme. It is not a pixel-exact runtime preview; style templates, CSS and dynamic bindings may override the result.
3. The table shows each affected widget, property, previous and proposed value. Only existing numeric options from the installed package and already active property/CSS groups are considered. For example, fontSize is not changed when the CSS font group is disabled.
4. Explicitly confirm replacement of existing presentation values. Choosing another preset resets confirmation. Apply remains disabled without the required confirmation.
5. Apply changes the project draft only; save normally afterwards. One Undo step reverses the whole operation. Cancel or Escape changes nothing. Concurrent widget/package-schema changes are rejected.

**Retained:** entity IDs and attributes, actions, content, URLs, colours, design/theme selection, units, value ranges, positions, dimensions, style assignments and CSS groups. Depending on the family, only font/icon sizes, corner radii, row heights/gaps or line widths are offered. Unsupported types, dialogs, version display, colour palettes and Industrial housings remain untouched. Preview runs no actions, image/HTML/iframe loads, HA requests or background services.

**Original comparison:** rechecked against typhosj/Scrounger commit b40dd70bc47b17c65d5bc3b9b4139e4513a01ec7. Its presets section is still WORK IN PROGRESS; this is an original bounded HA implementation, not a claimed new upstream release or complete port.

**Verification:** 523 Node/216 Python tests passed, with 52/1 skipped in general suites; one separate Chrome test covers the full editor in DE/EN/FR, mobile width, cancellation, confirmation, Undo, save/reload and the 49 package definitions with three presets. No device switching. Tested live on .193 / HA 2026.12.2 with 58 own test widgets, including all 49 Material package types. Cancellation, reset confirmation, single/multiple changes, one exact Undo step, save/reload, idempotency, DE/EN/FR and the disabled CSS font group were verified. Full backup: 733.52 MB plus separate app/project backup. Original project byte-for-byte, options and package inventory retained; own project/package/version history exported and own test objects cleaned up. No device switching, HA helper/statistics changes or Core restart. .197 unchanged.


## Gauges and Energy: sizes, sources and export {#gauge-energy-variants-315}

New in **0.1.315**: focused checks of all ten Gauges and eight Energy kinds at four sizes (96 × 72, 160 × 100, 240 × 240 and 480 × 320), totalling 72 local browser cases. Additional full-editor checks cover attributes, automatic unit conversion and original HA history IDs. No device switching.

**Export:** without a separate export source the grid source remains signed: positive import, negative export. With a separate positive export source selected, only the positive import part of the grid source is used and export is subtracted once. Example: grid −200 W plus separate export 200 W produces −200 W, not −400 W. An unknown selected export source leaves the grid balance unknown; real zero stays zero. Distribution and self-sufficiency share the calculation.

**Sources and units:** Energy resolves attributes and conversions itself. Display and Recorder requests retain original entity IDs instead of browser-internal helper IDs. With conversion enabled, 2000 W becomes 2 kW once. Secondary distribution-node values also respect source options. Incompatible units remain unknown. No entities or statistics are renamed or migrated; the existing Energy package remains compatible.

**Small cards:** Energy value rows wrap inside the card and controls remain bounded by its width. Very small cards may require vertical scrolling. Gauges preserve SVG proportions and saved values, labels, colours and precision. Tiny displays do not replace adequately sized, readable views. Industrial housings remain unchanged.

**Verification:** 517 Node and 216 Python tests plus two additional Chrome tests passed. General suites skip 51/1 tests; the new browser tests run separately. Full .193 backup: 733.23 MB plus separate app/project backup. The 0.1.314 baseline used 39 own widgets to reproduce Energy issues and check valid geometry of ten small Gauges. See final live verification below.


**Live .193 / HA 2026.12.2:** installed and started 0.1.315. All 39 own widgets on three pages checked: ten small and ten normal Gauges plus 19 Energy variants. Separate export produced −200 W instead of −400 W; missing sources showed no false zero/shares; a 2000-W attribute became 2 kW. Battery: 60 %, 2 kW, 6 kWh, two hours; price chart with 24 own test prices including a negative price. Automatic update to 110 kWh produced 33 instead of 30 EUR without a manual refresh. Gauges handled zero, 500, unknown and 37.5 again with valid geometry; narrow cards had no horizontal overflow. Own Recorder attribute request retained the original entity ID; absent historical baselines remain unknown. Original project bytes, options and package inventory retained. Own project exported with package/history and soft-deleted; own Energy test package and ten artificial sensor states removed. One shared HA connection remains ready. No device switching, statistics migration or Core restart.

## Interactive: effects, themes and clocks {#interactive-design-314}

New in **0.1.314**: the Interactive palette now has 14 widgets, including **Effects**, **Digital Clock** and **Flip Clock**. Digital and flip clocks are also Universal Element content options. Configure seconds, 12-hour format, time zone (blank: browser), text and digit-panel colour. An invalid time zone displays a dash. Clocks use the existing shared one-second service and need no HA entity.

**Effects:** snow, rain, confetti, bubbles, stars, matrix, aurora and gradient. Use the dedicated effect widget or explicitly enable an Interactive widget's **Effects** group. Particle count (maximum 48), colour and duration are bounded. An optional effect entity activates the display for `on`, `true` or `1`; off, unknown and unavailable remain inactive. The entity is read only.

**Animated border:** this additional group starts disabled. Enable pulse, colour cycle or moving dashes and configure colour, width and duration. Effects and borders never capture clicks. Animations pause in the editor and hidden tabs and respect reduced motion. Flip clocks animate only changed digits.

**Themes:** in project style templates choose **Add theme template**: Graphite, Light, Ocean, Forest or High contrast. Each selection adds a separate editable copy. Apply changes the project draft; save afterwards and optionally assign the project default. Local overrides, existing values and Industrial housings are retained. Project packages and version history include the templates.

This is an original HA adaptation with eight bounded CSS effects and five style presets, not a complete port of Inventwo's effect/theme management or an import of its ioBroker data points. Inspiration: [Inventwo 3.4.2](https://github.com/inventwo/ioBroker.vis-2-widgets-inventwo/tree/7b3ae20f9deb210c69d15854d3d4a57ceb5b42da). New optional groups remain disabled for existing widgets.

**Verification:** 513 Node and 216 Python tests passed, plus two isolated Chrome tests including the full editor/runtime, shared clock updates, effect limits, midnight and theme drafts. General suites skipped 49/1 tests; the two new browser tests ran separately. Full .193 backup: 733.11 MB; separate app/project backup complete. See live verification below. No device switching.


**Live .193 / HA 2026.12.2:** installed and started 0.1.314. Sixteen own test widgets covered eight effects, three border modes, digital/flip clocks and Universal content. Shared clock ticks, invalid time zone, automatic effect gating through an artificial entity (on → off → on), paused editor animations and click-through borders verified. Two separate Ocean copies were saved, assigned to all own widgets and checked after reload; DE/EN/FR properties were checked and widget-language selection corrected. Original project bytes and app options/package inventory retained. Own project exported with history and soft-deleted; artificial entity removed. One shared HA connection remains ready. No device switching or Core restart. ZIP and documentation cleared for publication.

## Technic text rows, Material text input and gauge details {#widget-details-313}

New in **0.1.313**: Technic **1.6.2** adds `text` rows to room/status lists, with literal prefixes/suffixes. Leading zeros, whitespace and accents remain text; unknown/unavailable stay unknown. Boolean rows accept uppercase ON/OFF. Existing defaults, fields and their ordering are preserved; new fields are appended. Update an already installed Technic package separately through package management when needed.

Material uses the target entity domain to determine the write type. `input_text`/`text` retain strings even with a numeric keyboard: `00123` and `1e3` are not coerced. Numeric targets still accept decimals and zero; blank input never becomes zero. Browser validation, server-side text-length limits, read-only settings and permissions remain enforced. The external Material package needs no version change.

The optional **Label details** gauge group defaults to disabled. Enable it for label colour/multiline labels, a separate main-unit colour where applicable and independent numeric scale precision. Irrelevant options are hidden; value precision stays separate. Ring captions support up to five SVG text lines. Existing rendering and Industrial housings remain unchanged when disabled.

**Verification:** 508 Node and 216 Python tests passed, plus one isolated real-Chrome test. General suites skipped 47/1 tests; the new browser test ran separately. See live verification below. No device actions in local tests.


**Live verification:** Production 0.1.313 updated/started on .193 / HA 2026.12.2 after a full 732.94 MB backup. Own room/status-list, Material input and two gauge controls verified. Literal values 00123 and 1e3 were sent through the real HA text-helper service and appeared automatically in both Technic displays; uppercase ON, separate unit colour, multiline caption, independent scale precision and disabled-group legacy rendering passed. Editor options/save passed without JS console errors. Original project bytes/options/start flags preserved; two test packages removed, own project exported/recoverably deleted. One shared HA connection; no device switching or Core restart. Blank/invalid numeric writes, text limits and further input variants were tested locally; no exhaustive option claim.

Literal technical examples: `00123`, `00123`, `unknown`, `unavailable`, `123`, `1e3`, `1000`, `Strg+Z`, `Strg+Y`, `Strg+Umschalt+Z`, `⌘+Umschalt+Z`, `Strg+Umschalt`, `Umschalt`, `Strg`, `Strg`, `Strg+X/C/V`.


## Widget error isolation and project-wide services {#runtime-health}

### Widget error isolation

Initialization, presentation-binding and rendering errors are contained per widget. A compact error tile displays its name and **Try again**, while healthy peers continue. Stored widget data is retained. Missing widget packages no longer block selection or project export; unknown fields survive saving.

An unchanged failing configuration stays quarantined until retry or editing. Diagnostics retain at most 100 in-memory entries without raw exception messages, stacks or HA values. Individual host-managed clocks are guarded too.

### Project-wide background services

**Runtime diagnostics** lists widget errors and the shared HA live feed, recovery watchdog, clocks and runtime tablet lifecycle. Open it at the runtime's bottom left or the editor status row; failed services can be restarted individually.

Trusted host services run once per open project/browser, survive page changes and redraws, and dispose requests, listeners and timers on project change or closure. Late asynchronous failures cannot affect replacements. One failed service stops without stopping its peers. The existing shared server HA connection remains shared, without per-widget HA connections.

These are **browser services**, not always-on server automations. Closed browsers do not execute them; sleeping tablets may suspend timers and networking. Packages remain declarative and cannot supply executable services. No additional device actions, write permissions or automatic action retries are enabled. Projects, settings, IDs, statistics and Industrial housings are retained. The optional HA integration remains at 0.1.311 and needs no update for this feature.

### Verification

**Verification:** 500 Node and 216 Python tests passed, with 46/1 skips. Production container 0.1.312 updated/started on .193 / HA 2026.12.2 after a full-content 729.22 MB backup and separate app/options backup. All 192 types in 14 sets loaded with safe defaults, without device actions. Two intentional faults remained separate from healthy text and a live sensor; manual retry, page changes, automatic 21.5 → 42.7 update, editor selection/saving and DE/EN/FR diagnostics verified. Repairing the own project and reloading cleared isolated errors; all services stayed active, without JS console errors. The shared HA connection remained one. Original project bytes, options/start flags and original empty package inventory preserved. Own project exported with eight package dependencies and recoverably deleted; history checked, eight temporary packages and artificial test entity removed. Permissions/remote control were not enabled, Core was not restarted and .197 was untouched. Asynchronous service failure/restart/disposal was locally simulated; no physical tablet sleep test, exhaustive device/option test or pixel-parity claim.

### Current widget comparison

The [19 December 2026 review](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/vis2-widget-review-2026-12-19.md) pins VIS-2, Material Design (typhosj), Technic, Energy and weather/heating sources. Findings include Technic text rows, Material keyboard/presets, player options and room selection. Development changes are distinguished from releases. All 192 types in 14 Studio sets loaded locally with safe defaults, without device actions. This does not claim complete upstream parity or exhaustive option testing.

## Runtime and tablet remote control from HA {#runtime-remote}

Studio **0.1.311** adds four HA commands for runtime browsers. App permission and browser-local consent default to off. Existing projects, options, IDs, statistics and Industrial housing are preserved; commands never save project files.

```yaml
actions:
  - action: ha_grafik_visual_studio.runtime_command
    data:
      studio_id: "STUDIO_ID_AUS_DIALOG"
      project_id: "main"
      browser_id: "BROWSER_ID_AUS_DIALOG"
      command: show_page
      page_id: "SEITEN_ID_AUS_DIALOG"
```

### Setup

1. Make a full HA backup including Studio, then update the app. Extract `grafik-runtime-ha-integration-0.1.311.zip` into `/config/custom_components/`, producing `/config/custom_components/ha_grafik_visual_studio/`. Back up existing integration files before replacing them. Check HA configuration and restart Core. This optional integration belongs to UGSo, not HA Core.
2. Add **HA Grafik Visual Studio Panels** under **Settings → Devices & services → Add integration**. Existing YAML configuration `ha_grafik_visual_studio:` remains supported and needs no additional entry. The integration provides the previous administrator panels and `ha_grafik_visual_studio.runtime_command`.
3. As an active HA administrator through trusted HA Ingress, open **Runtime remote control** in the editor and allow the app. The dialog follows the DE/EN/FR widget language. This permission is independent of 0.1.310 project permissions: remote control always requires an authentic Ingress user.
4. Open or reload the standalone runtime in the target browser. Use its bottom-right **Runtime remote control** button, enter a name and save **Allow remote control of this browser**. Consent is local; each tab has its own target ID. Editors, inline runtimes and embedded tabs never register as recipients.
5. Copy the generated HA YAML action from the browser dialog or active browser list. Use the exact studio, project, browser and page IDs. The installation-specific studio ID is excluded from project exports. `browser_id: all` targets all currently opted-in browsers of the selected project. The example above uses placeholders, which must be replaced.

| `command` | Additional data | Effect |
| --- | --- | --- |
| `show_page` | `page_id` | Display a saved visible page in the same project, subject to current page permissions |
| `refresh` | None | Refresh HA values through the shared connection |
| `reload` | None | Acknowledge and reload the runtime, keeping its current page without saving a project |
| `message` | `message`, optional `duration: 5` | Plain text, 1–500 characters, 3–30 seconds; no HTML |

The native HA action is administrator-only and supports system-owned automations. It emits an event through the existing shared HA connection. A successful HA action confirms **dispatch, not tablet delivery**. Refresh the Studio results list: `applied` means executed, or accepted for `reload`; `busy`, `hidden`, `denied`, `expired` and `failed` indicate rejected/failed commands. Leave time between commands and inspect results. Pending commands are neither replaced nor retried automatically.

### Limits and disabling

Only visible, connected, opted-in runtime windows respond. Events expire ten seconds after creation. No persistent offline queue or replay after reconnect, server restart or permission revocation. Open dialogs and tracked write/drag interactions block execution. Permission changes apply to the next request. Up to 32 browsers; session secrets stay in memory and are excluded from administrator lists. Result history omits message text.

Screen wake, tablet unlock and brightness are not provided. Sleeping browsers need OS/Companion/kiosk support outside this version. Standalone deployments gain no new login. Disable browser consent and app permission to stop control. Configuration is separate from project imports: `/data/runtime-control.json` with previous versions in `/data/runtime-control-history/`.

**Verification:** 490 Node and 216 Python tests passed (46/1 skipped). Live 0.1.311 installed/started on .193 / HA 2026.12.2 after a full 728.26 MB backup and separate app/options backup. Optional integration configured through HA UI; native HA action, page navigation, data refresh, reload keeping the current page and plain-text message verified with four `applied` acknowledgements. An open dialog returned `busy`; the editor retained its page. App/browser permission subsequently disabled, no active browsers; DE/EN/FR checked. Native HA editor panel verified after fixing app-detail lookup, versioned module/element and duplicate registration. Six direct/spoofed requests rejected with 403. Original project bytes, options/start flags and package inventory preserved; own fixture recoverably removed, export/history checked and shared HA session ready after Core restarts. No devices switched or statistics changed. Non-admin, expiry, offline and permission-revocation cases locally simulated; no physical tablet sleep/wake test. Final runtime/panel checks had no JS console errors. Production container built on .193; local Docker Desktop was off.

## Server-side access rights {#access-rights}

**Studio 0.1.310** adds initially disabled permission management in DE/EN/FR. Existing projects, settings and Industrial housing are retained. Permissions reside in the app’s `access-rights.json` under `/data`, separate from project files and ZIP imports. **Until explicitly enabled, existing access remains unchanged.**

### Configure permissions

1. Open Studio through Home Assistant Ingress as an active HA administrator. Choose **Access rights** in the top menu. The dialog follows the DE/EN/FR **Widget language**. Only HA administrators can inspect or save rules; they always retain administrative recovery access.
2. **Add rule**: choose a project, **All pages / project rule**, an HA user or group and a permission. With protection enabled, no matching project rule means no access.
3. Optionally select a specific page for the same user or group. A page rule can only restrict project permissions further. Without a page rule, project permissions are inherited. Owned tab surfaces belong to their parent project page.
4. For operation rights, enter **permitted action targets** as complete entity IDs, one per line. Each target must also occur on the saved page. An explicit page rule requires permission in both the project and page target lists. An empty list permits no HA control action.
5. Review the rules, then select **Enable server-side permissions** and **Save permissions**. Permissions immediately apply to new API requests; in-flight requests are not recalled. Reload already open browsers to update their role-dependent interface too.

| Permission | Effect |
| --- | --- |
| No access | Deny a project or page |
| View | Read permitted pages and their assigned HA sources |
| View and operate | Also execute native actions for explicitly permitted targets |
| View, operate and edit | Also save permitted pages; action targets remain mandatory |

Personal rules override group rules within the same scope. An explicit deny wins among matching groups; otherwise the highest role and combined action targets apply. An explicit page rule intersects both role and target list with the project rule. Up to 500 unique rules and 200 target entities per rule; no wildcards. The legacy project `public` setting, visibility rules and hidden buttons do not replace server authorization.

### Server enforcement

- Accept user IDs only from trusted Supervisor Ingress, verified against active HA users. A forged `X-Remote-User-Id` header on a direct container/network request is insufficient.
- Filter project lists and documents. Denied pages are never transferred to the browser. Restrict live states, source attributes, calendars, weather and history queries to sources assigned to accessible pages; filter entity/action selection too.
- In partially accessible projects, merge only editable-page changes under the project lock, retaining other pages and global metadata. Adding/reordering pages or changing global project settings requires editor access to every page. Existing revision guards detect save conflicts.
- Project packages and versions require editor access to every affected page. Historical page permissions are checked too. Global entity-usage search, files, packages, project creation/rename/deletion, import and notifications remain HA administrator-only while protected.
- Authorize every native action API before calling HA. Scene/script/button requests must exactly match an enabled, writable saved widget action on the permitted page. Removed confirmations and changed script variables are rejected. Existing value, capability and confirmation checks remain effective; no automatic retries.

### Backup, recovery and boundaries

Rules use revision checks and atomic writes; previous versions reside in `/data/access-history`. Corrupt policies and unavailable HA identity verification deny protected access instead of reverting to open permissions. Restore a corrupt file from a verified app/full backup or the last valid policy. Do not remove it casually: a missing file means the original disabled mode. Project imports never import user permissions; explicitly configure them again after moving installations.

Protection covers Studio project content and server-side Studio APIs. It does not protect public HA `/local` media, external sites, embedded URLs or HTTP destinations called directly by the browser. It replaces neither HA-native permissions nor network/device security. Permitted Studio data is read through the shared Supervisor connection; assign Studio grants deliberately, independently of purely visual HA restrictions. Standalone/Docker gains no new login system: enabled protection requires trusted HA Ingress for user access. HA tokens remain on the server.


First open older single-surface projects using `schemaVersion: 1` as an HA administrator and save them in the current page format before sharing them with protected users. Disabled mode retains existing legacy support.

Verification: **482 Node and 197 Python tests passed** (46/1 skipped). Live 0.1.310 installed and started on .193 / HA 2026.12.2 after full and separate app/options backups. Verified real HA Ingress administrator identity, initially disabled protection, two rules for an own two-page project, target ID, save/reload and DE/EN/FR. With protection enabled, six direct requests covering project access, forged user ID, policy management, saving, switching and export were denied with 403; the real HA administrator retained access. Restored disabled protection with no rules and verified after reload. Original project byte-identical, options/start flags and package inventory unchanged; own project recoverably removed, export/history verified, shared HA connection ready and no JS console errors. Positive non-admin roles, partial-page saving, inheritance and tampered action content were tested locally with simulated identities/HA responses, not through a real non-admin login on .193. No real devices switched or statistics modified. Supervisor successfully built and started the production container; Docker Desktop on the PC was off.

## Project style templates and local overrides {#project-styles}

**Studio 0.1.309** adds named style templates in DE/EN/FR. Existing widgets keep their appearance until explicitly assigned a template. Industrial housing and invisible connections/converters are excluded.

1. Open **CSS → Project style templates** in properties; no selected widget is required.
2. Create, duplicate or name a template. Only checked fields are inherited. **Capture stored widget values** reads the selected eligible widget’s stored common presentation values.
3. Optionally select a **Project default**. **Edit templates only** leaves assignments unchanged. Alternatively, explicitly assign the default to selected widgets or all eligible widgets on every project page, including owned tab pages. Existing local overrides are retained.
4. Under **WIDGET → Style template and local overrides**, follow the project default or choose a specific template. Each field offers **Template**, **Original widget value** and **Local value**. `0` is a valid local radius, padding or border width.
5. **Apply** first changes the project draft; then **Save**. Cancel discards dialog changes. Undo/redo and project versions include these changes.

Precedence: stored widget values → assigned template → local overrides → active dynamic property bindings in runtime. **Original widget value** suppresses the template field and uses the widget’s retained stored value. Changing the project default affects only widgets following it; explicitly selected templates remain independent. Disabled or missing templates use the original presentation. Removing a template never deletes widgets; broken assignments can be repaired in the widget dialog.

| Supported common fields | Bounds |
| --- | --- |
| Text, background and border color | Typed colors; no URLs or arbitrary CSS declarations |
| Font size, weight, family, style and text alignment | 6–160 px; enumerated choices and restricted font names |
| Border width/style, radius and padding | 0–32 px border; 0–200 px radius/padding |
| Shadow | None, small, soft or inset |

Up to 32 templates per project; names must be unique. Templates affect the common content surface or outer card frame. Internal chart, state, icon or segment colors and special typography remain widget-specific. Geometry, sources, entity IDs, actions and Industrial housing are excluded. Existing CSS groups and stored widget values are retained; explicit custom CSS using `!important` still follows the CSS cascade.

Full project packages and version history retain templates and overrides. A single-widget export contains only its template reference; a missing target template falls back to original presentation. Use the full project package to transfer the complete library.

Verification: **479 Node and 173 Python tests passed** (46/1 skipped). Live 0.1.309 on .193 / HA 2026.12.2 used eight own widgets: inheritance/default changes, a selected template, local color and zeros, original widget value, disabled/missing templates, selected/all eligible assignments, undo/redo, save/reload, editor and runtime. DE/EN/FR dialogs verified; the original-value override remains saved across locale changes. Industrial housing stays `#123456`, has no template dialog and is excluded even from explicit bulk assignment. Energy/Calendar outer frames inherit the template. Dynamic bindings with a valid color source take precedence in local simulation; live test entities have no measurements and were not created. Export/history verified, no JS console errors. Original projects byte-identical, options/start flags and package inventory unchanged; own project recoverably deleted and only temporary test packages removed. No devices switched or HA statistics modified.

## Native long-term statistics and separate energy tariffs {#energy-statistics}

**Studio 0.1.308** adds native HA long-term statistics to the existing Energy **Consumption** and **Energy costs** widgets. The installed Energy package 0.1.1 remains supported. Both new property groups start disabled; existing Recorder sources, prices, projects and CSS settings are preserved.

### Select native statistics

1. Select the widget and click **WIDGET → Load statistic IDs**. Suggestions in statistic fields include energy sums in `Wh`, `kWh` or `MWh`. External IDs such as `provider:energy` work without a live state entity.
2. Enable **Native HA long-term statistics** and choose a **Statistic ID** for each consumption series. For costs, assign **consumption** to import and optionally **export** to export.
3. Use day/week/month/year, a start date or an existing interval widget. Save and check runtime.

Studio only reads `recorder/list_statistic_ids`, `recorder/get_statistics_metadata` and `recorder/statistics_during_period` through the shared HA connection. HA provides hourly `change` values with its own counter-reset handling directly in **kWh**. Saved Recorder factors and source attributes are not applied again in this mode. No direct database access, statistic import, modification or deletion.

Only complete hours are used; **Data through** shows the query boundary, not the timestamp of the last received measurement. HA can publish new statistic hours with a delay. Missing/null hours stay unknown and prevent misleading partial totals; they never become zero consumption. No complete hour means the evaluation is unavailable. Requests are bounded to 366 days and eight statistic IDs. Calendar display follows the browser timezone, including DST. Partial intervals not aligned with full UTC hours are not estimated proportionally.

### Bill tariffs separately

Enable **Separate energy tariffs** in a costs widget. This group uses its own native statistics and takes precedence over previous single-cost/Recorder settings. **One to four tariffs** are available, for example House/meter 500 and Garden/meter 512:

| Per tariff | Meaning |
| --- | --- |
| Name | Own display label |
| Import · statistic ID | Own energy import sum, required |
| Export · statistic ID | Optional energy export sum |
| Import price / export credit per kWh | Own fixed prices; `0` is valid |
| Base fee per day | Nonnegative fee per elapsed calendar day, current day proportional |
| Currency | ISO code, for example `EUR` or `CHF` |

Each tariff: **import × import price − export × export credit + base fee × elapsed days**. Matching currencies receive a total; different currencies remain separate. A statistic ID cannot be assigned to multiple tariff roles, preventing double counting. Without an export source the credit is zero; a selected but missing source leaves the calculation unknown. Set the existing decimal-places option to 2 for monetary amounts if needed.

**Fixed prices apply to the entire selected period.** This does not reconstruct historical price changes or replace supplier billing. The existing dynamic hourly-price widget remains independent. HA statistics and Energy dashboard assignments are never changed. New project settings travel with import/export and project versions; existing widgets are not migrated automatically.

Verification: **469 Node and 172 Python tests passed** (46/1 environment-dependent skips). Local browser verified native hours, independent prices/currencies, totals, editing/save/reload and DE/EN/FR. Live 0.1.308 on .193 / HA 2026.12.2 recognized two archived kWh statistics without current state entities; the native `statistics_unit_of_measurement` metadata field is supported and regression-tested. **0.019143 kWh** and **6 kWh** match an independent native HA query exactly. Five own test widgets covered chart, single costs, separate tariffs, duplicate assignment and a missing source. Editor/separate runtime DE/EN/FR, saved prices 0.31/0.29, export/history and four rejected requests were verified. Each archive contains only one hour on 16 December 2026: daily costs correctly stay unknown because hours are missing; positive complete tariff/currency totals were verified in local simulation. No statistics changed or devices switched. Original projects byte-identical, options/start flags preserved; own project recoverably deleted and the temporarily installed Energy package removed.

## Shared action editor {#action-editor}

**0.1.307:** **Icon Toggle Button** and **Universal Element** share native HA actions under **WIDGET → Edit HA actions**. Explicitly enable the shared editor, then configure one action or **No action** for **single click / Enter**, **double click** and **long press (800 ms)**.

| Action | HA call | Optional data |
| --- | --- | --- |
| Activate scene | `scene.turn_on` | Transition 0–300 seconds |
| Start script | `script.turn_on` | JSON object, maximum 32 variables / 8 KB |
| Stop script | `script.turn_off` | None |
| Press HA button | `button.press` | None |
| Press helper button | `input_button.press` | None |

Target selection lists existing entities in the matching domain with available HA actions. Existing IDs survive connection failures. The preview only shows the native call; nothing runs in the editor. **Apply** changes the draft; **Save** or use auto-save afterwards. Script variables retain their JSON types; no JavaScript execution or arbitrary services. Select an HA script for sequences, conditions and delays.

Without activation existing behavior is retained. When enabled these bindings replace the widget’s previous click/hold behavior; **No action** never falls back to an old switch command. Universal Elements need an interactive mode; **Read only**, click-through and blocked visibility/multiple conditions remain effective. With a double-click binding, a single click waits 300 ms; a double click suppresses single actions. Long press does not send an extra release click. Enter/Space run the single action; held-key repeats are blocked.

Each action can require confirmation. The server rechecks targets and available services immediately before the single native call. Unavailable targets are blocked; `unknown` is allowed for stateless scenes/buttons, while scripts require `on` or `off`. Concurrent duplicates are suppressed. Errors never trigger an automatic retry; check state before trying again. Confirmation is a UI aid, **not server-side user authorization**; that permission roadmap remains open. Selected scenes/scripts may change physical devices.

New settings belong to the project and travel with import/export and version history. Projects, entity IDs, existing widget settings and CSS groups are not automatically changed. The action dialog and feedback follow widget language DE/EN/FR; technical IDs remain unchanged.

Verification: 460 Node and 164 Python tests passed, with 46/1 environment-dependent skips. Local simulation verified native scene/script/button calls, gesture arbitration, confirmation and failures. Live 0.1.307 verification on .193 / HA 2026.12.2 passed: own project with seven widgets and four artificial HA states, target selection, native preview, DE/EN/FR, typed variables and confirmation after save/reload, read-only guards, unavailable/recovery, cancelled confirmation, export and version history. Three invalid requests were blocked before dispatch. No device switching or positive HA service calls in the live test. Original projects byte-identical, options/start flags unchanged; own project/states cleaned up. Positive dispatch was verified in local simulation, not full hardware coverage.

## Additional HA device domains {#device-domains}

**0.1.306:** **Devices** offers six more types as tiles and floor-plan markers.
The original five remain available: eleven types / 22 entries in total.
Artwork and controls follow the theme; full standard CSS groups remain available.

| Type / HA domain | Supported controls |
| --- | --- |
| Cover / `cover` | Open, stop, close and position 0–100 %, with reported capabilities |
| Fan / `fan` | On, off and speed 0–100 %, according to supported features |
| Media player / `media_player` | Play, pause, stop, previous/next track and volume 0–100 % |
| Lock / `lock` | Lock and confirmed unlock; no latch opening or PIN processing |
| Vacuum / `vacuum` | Start, pause, stop and return to base, according to features |
| Binary contact / `binary_sensor` | Display only: open/closed for opening contacts, motion/no motion for motion/occupancy/presence, otherwise active/inactive |

Controls are disabled in the editor. Runtime requires a matching entity and
**Read only** disabled on the widget. Unknown/unavailable states stay disabled;
unsupported actions are hidden. The server rechecks state and capabilities before
every action. Concurrent duplicates are suppressed. Errors never trigger an
automatic retry; check state before trying again deliberately.

Every unlock needs confirmation. Moving/jammed locks and locks requiring a PIN
need native HA controls. No codes are stored. **Read only** is a widget setting,
not a server-side user permission; the separate permission roadmap remains open.

**Pages → Generate from HA** maps these six domains to their new types;
generated tiles still start **read-only**. Existing pages/widgets are not converted.
Floor-plan markers open the same controls in a popup. Live changes update states,
sliders and capabilities. Larger tiles can help when many actions are available.

Limits: no cover tilt/speed, fan presets/oscillation, media sources/streaming URLs,
lock PINs/latch opening or vendor-specific vacuum maps/room commands. Other
domains remain value displays. The overall shell remains DE/EN; device properties
and runtime support DE/EN/FR. User names and entity IDs are never translated.

Verification: 451 Node and 159 Python tests passed, with 46/1 environment-related
skips. Isolated local simulation: tiles, popups, DE/EN/FR, native actions, sliders,
unlock cancel/confirm and live states passed. Fresh .193 / HA 2026.12.2 full backup:
385.34 MB. Live 0.1.306 passed on .193 / HA 2026.12.2: twelve tile/floor-plan widgets with six own test states, DE/EN/FR, popups, read-only guards, unavailable/recovery, save/reload, export and history. Missing cover capability and missing unlock confirmation blocked commands before dispatch. No device switching. Original projects byte-identical, app options/start switches unchanged; own project/test states cleaned up. Software tested with artificial states, not full physical device coverage.

## Pages from HA areas, floors, labels or devices {#page-generator}

**0.1.305:** **Pages → Generate from HA** opens a DE/EN/FR assistant.
Choose a source kind and select sources. Counts reflect domain, diagnostic/
configuration and hidden filters. Disabled entities/devices and missing states
are excluded; unknown/unavailable remain visible.

Review entities and deselect rows or search results. Search filters only the
list; use checkboxes or **Deselect search results** to exclude entries. The domain
filter affects generated content. Optionally set a prefix and one to six editor
columns. Preview shows actual page names and counts. **Add pages** appends to the
draft; save or use auto-save afterwards. Cancel changes nothing. Undo/redo,
page/project export and history remain available. Existing pages/IDs are preserved.

Entity area overrides device area; the floor follows the effective area. Labels
combine entity, device and effective area. Each entity appears once per page,
but separate selected sources may repeat it on different pages.

Existing device tiles represent switches/input_boolean, on/off/dimmable/color
lights according to reported modes, thermostats, and read-only state/value displays
for other domains. All tiles start **read-only**; deliberately enable controls
per widget later. No HA action is executed; HA assignments and entities are unchanged.

At most 20 sources and 20 new pages per operation, with 20 tiles per page.
Larger sources split into pages and names receive free numeric suffixes.
Runtime uses responsive sections; editor columns set base positions only.
**Read sources again** refreshes metadata; later HA changes do not modify generated
pages automatically. Lists show at most 200 sources/1,000 entity matches; refine
search. Additional device types are included in the [extended device set](#device-domains) since 0.1.306.

Local verification: 444 Node and 155 Python tests passed, 46/1 environment-related
skips. Browser: DE/EN/FR, four source kinds, area override, labels, filters/exclusion,
20/4 split, name collisions, generation/undo/redo/save/reload, read-only runtime and
390 × 844 dialog. Fresh .193 full backup: 385.23 MB, HA 2026.12.2, plus app/options/
project snapshots. Live 0.1.305 passed on .193: label/device pages, filtering,
41 entities split 20/20/1, undo/redo, save/reload, read-only runtime and export/history.
The three areas have no eligible entities and no floors are configured; empty
selections behaved correctly. All four source kinds are covered by local fixtures.
Original projects byte-identical and app options unchanged; own test project cleaned up.

## Property bindings and multiple conditions {#property-bindings}

**0.1.304:** Select a widget → **WIDGET → Bind properties**. The dialog supports
DE/EN/FR. Enable bindings and multiple conditions explicitly and separately.
Existing projects need no migration.

A binding reads an HA entity state or primitive attribute: direct value,
**number × factor + offset**, or a conditional result with separate true/false
outputs. Targets are X/Y, width/height, opacity, font size, border width, corner
radius, text/background/border color and tooltip. Plain text content is available
only for Text. Industrial housing is preserved: only X/Y, opacity and tooltip;
connections allow opacity/tooltip, lineboxes also X/Y.

Multiple conditions combine nested **All (AND)**, **At least one (OR)** and
**None** groups. Compare state/attribute using ==, !=, >, >=, <, <=, Contains,
Available or Unavailable. Move/remove entries or add subgroups. Hide or disable
the widget when the condition is not met. Existing visibility, group and filter
rules still apply. Visibility does not replace access control.

**Live preview → Read current values** checks without saving. **Apply** changes
the draft; then **Save** or use auto-save. Undo, project/page export and version
history preserve the rules. Only runtime, including owned tab surfaces, uses
resolved values; the editor keeps base geometry. Docked connections follow
bindings in responsive layouts too. Colors/fonts/borders affect the content
container; existing global CSS or fixed internal chart/SVG styles may require
visual checking.

`0` and `false` remain valid. `on/off` are not converted automatically to
`true/false`. Missing, unknown, unavailable or invalid sources retain the base
value for bindings. Indeterminate conditions count as not met; a definite false
AND branch or true OR branch may already determine the result.
Available/Unavailable are explicit checks.

Limits: 16 bindings with unique targets, 16 entries per group, four group levels
including the root group and 64 nodes per condition tree. Numeric target ranges
and inert CSS colors are validated. No executable expressions, HA actions, URLs,
HTML or changes to control targets. Base values, settings and IDs are preserved.

Local verification: 435 Node and 151 Python tests passed, 46/1 environment-related
skips. Browser: DE/EN/FR, attribute 0, nested groups with save/reload, push updates,
local switch state and docked geometry. Fresh .193 full backup: 384.92 MB, HA
2026.12.2, plus app/options/project snapshots. Verified on .193 with HA 2026.12.2: entity selection, attribute 0, direct/numeric/conditional bindings, AND/OR/NONE, hide/disable, source failure, DE/EN/FR, undo/redo, save/reload, history and project package. Push test 50 → 75: X 110 → 160 px, opacity 0.5 → 0.75 and line start 310 → 360 px; local switch state retained. Original projects byte-identical, options and app switches unchanged. Test project recoverably deleted, own temporary states removed; no device actions.
[ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.304).

## Responsive sections and page settings {#responsive-layout}

**0.1.303:** **Page layout**, beside the page tabs or under **VIEW**, opens
a DE/EN/FR dialog. Existing pages retain free positioning. Select widgets in the
editor first (Ctrl+Shift+click for multiple selection), create a section and assign the
selected widgets. Enable **Wrapping sections** in page settings and save.

Only runtime reflows. Connected widgets, lines, collectors and editor groups stay
together; the first section wins overlapping assignments. Wide sections shrink
uniformly and never enlarge. Unassigned widgets remain visible in an additional
section. Names organize settings without visible headings. Ordering/assigning
sections does not change stored widget positions or IDs. Owned tab surfaces stay free.

Optional profiles follow available window width: phone up to 767 px (390 × 844,
one column), tablet up to 1199 px (1280 × 800, two columns), otherwise desktop
(1920 × 1080, three columns). Breakpoints, dimensions and column counts are editable.
Free layouts use profile dimensions; sections use available width and profile
columns. Without profiles, column width controls wrapping. Padding, column gaps
and row gaps are adjustable. Free pages can additionally shrink to window width
or fit inside the window.

Original size and centered alignment remain defaults. Page navigation, an optional
app bar and one runtime home page are configurable; explicit page links override
the home page. **Apply** changes the draft; **Save** or auto-save persists it. Undo,
page/project export and history preserve settings. Limits: 32 sections, up to twelve
profile columns. Percentage positions, fixed global CSS and custom transforms
require visual checks; widget contents are not redesigned automatically. No HA
device actions.

Local verification: 420 Node and 151 Python tests passed, 46/1 environment-dependent
tests skipped. Browser: 390 × 844, 1024 × 768 and 1600 × 900, wrapping, unchanged
free page and DE/EN/FR dialog. After a full backup (384.84 MB), verified on .193
with HA 2026.12.2: 767/768 px boundaries, connected lines, custom 600/1000 px limits
and three tablet columns at 900 px, 24 px padding, 960 × 540 fit at scale 0.5,
home page and explicit page links, navigation off, inline runtime, persistence,
history and project package. Original project bytes, options and app switches
unchanged. Own test project soft-deleted; no device actions.
[ZIP and verification report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.303).

## Shared HA session and usage search {#ha-session-usage}

**0.1.302:** One server-owned HA WebSocket supplies the app's editor/runtime
windows. **HA ready** requires authentication, acknowledged event subscription,
HA `running` and the initial state snapshot. Individual integrations/entities may
still be unavailable.

State events update the shared cache. Visible sources receive bounded HTTP
notifications (up to 20 seconds; changes coalesced at most twice per second).
Attribute filtering remains; notifications contain no attribute values or
credentials. A 30-second watchdog preserves forecasts/viewer metadata and recovery.
Up to 1,000 sources per browser are watched directly; further sources use the
watchdog, indicated in the connection status. Hidden browsers pause. Disconnect
clears stale values; reconnect takes a complete snapshot, with backoff from 1 to
30 seconds. Offline actions are rejected, never queued; uncertain actions are
never automatically retried. Existing optional runtime outputs remain, without
new actions generated by the connection itself.

**Projects → Entity usage:** enter an exact full entity ID and **Search**. Results
identify saved active projects/pages/widgets/field paths, including owned nested
tab pages. Bindings and free-text occurrences are marked. A link opens a new editor
tab with the widget selected, preserving the original draft. No automatic replacement.

Unsaved drafts, version archives, deleted projects and external HA automations are
excluded. No match is not permission to delete an entity. Limits: 1,000 files,
1 MB per file, 100 results per UI page, navigation up to 10,000 results. Skipped
files/scan limits are reported. New UI supports DE/EN/FR; general shell remains
DE/EN. Existing projects, IDs and settings are not migrated. Verified on .193 with
HA 2026.12.2: one shared connection, values 11 → 22 → 33 in the editor and separate
runtime, three bindings across two projects, selected target in two nested tabs
and DE/EN/FR search. Ready after an app restart. Original project files byte-identical
and app switches unchanged; test objects cleaned up.

## Project packages and versions {#project-packages-history}

**Studio 0.1.301:** **Projects** adds **Export project package**, **Import project
package** and **Project versions**, each with a DE/EN/FR language selector.
The general Studio shell remains DE/EN.

The `.gvsp.zip` includes the complete project with pages/settings, referenced
media under `/local/studio/`, required installed widget packages reconstructed
as validated `.wg` files, versions/licenses and SHA-256 checksums. Export the
active draft without saving it. **Include local media** can be disabled. External
URLs, other HA files, authentication, global Studio settings and global tool
packages are excluded. User widget text and URLs remain unchanged: ZIPs are not
anonymized.

Select the archive and **Check file**. Preview resources, package versions and
entity mapping. Missing entities are marked when HA is available. Installing
missing included data packages requires explicit consent; different installed
versions block import until reviewed separately. Accept missing media explicitly
or cancel. **Import as new project** always creates a new ID and a separate
directory under `/local/studio/imports/`. Existing projects, files and packages
are not overwritten; internal widget/page references are retained. Import and
restore do not start a runtime or execute HA actions. A deliberately opened
runtime can subsequently execute writable widgets as usual.

Limits: 50 MB ZIP, 100 MB expanded, 20 MB per resource, 1 MB project definition.
Omitted media keep their references. The server retains at most ten temporary
import previews.

Changed definitions are versioned automatically, including before rename/delete.
Existing projects receive a baseline on their first edit, not retroactive
history. Unchanged saves add no version. Retention: **30 versions per project**;
media/package installations are not versioned. Use ZIP or HA backups for those.

Choose a version, inspect its comparison and confirm. The current project is
saved first; other projects remain unchanged. Deleted projects have a separate
collapsible list. Unsaved changes in that project or an active inline preview
block restore. Reload external runtime windows deliberately after restoring.

Saves/restores check a content revision. A second editor's newer save preserves
the local draft and raises a conflict. Export that draft, then reload the project.
Reload old editor tabs after updating because saving now requires a revision.

Verification: **406 Node tests and 133 Python tests passed**; 46 browser
tests without their dedicated environment and one optional Python test skipped.
Additional browser checks covered resource import, version comparison/restore
and DE/EN/FR dialogs. On **.193 with HA 2026.12.2**, after a full backup:
app-API archive round trip with two pages, isolated media copy, preserved settings,
save conflict and deleted-test-project recovery; own active tests cleaned up.
Version comparison and restore also verified in the editor; SHA-256 confirms the
original project is unchanged. The live browser automation reset the file chooser,
so that interaction is not fully confirmed there. [Test report and ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.301).

From **0.1.296**, the remaining packages/displays offer project/per-widget DE/EN/FR languages and optional [HA sources, units and Climate controls](./ha-quellen-climate). The overall Studio shell remains DE/EN; existing settings remain valid.

From **Studio 0.1.299**, collapsible **Recently used** sits directly below search: up to twelve widget types, the same palette thumbnails and a browser-local collapse preference. **▶ / ■ beside the page tabs** start/stop runtime over the canvas; **New tab** still opens the separate window. [Current usage and verified results](./palette-runtime).

From **Studio 0.1.295**, additional [Universal functions, radial gradients and larger Material icons](/en/projects/grafik-visual-studio/interaktiv) are available. Existing settings and cycle-button behavior are retained; new options are explicitly selectable.

From **Studio 0.1.294**, previews for all eleven **Interactive widgets** fill their sidebar and selector frames in light and dark themes. The [comparison against Inventwo VIS-2 1.10.0](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/inventwo-interactive-audit-2026-10-12.md) remains a historical report. The additional Universal actions/content and radial gradients listed there as missing were added in 0.1.295; see the [current guide](./interaktiv) for HA implementation differences.

From **Studio 0.1.293**, the [Basic additions following the VIS-2 review](/en/projects/grafik-visual-studio/basic) are available, including independently selected DE/EN/FR properties. Existing widget settings are retained.

From **Studio 0.1.291**, **Ctrl+C** (Copy), **Ctrl+X** (Cut) and **Ctrl+V** (Paste) work with single and multiple selected widgets. Use Cmd on macOS. They share the internal widget clipboard with the toolbar and context menu; pasted widgets receive new IDs and retain their values. Undo restores cuts and reverses pastes. Text fields keep native text shortcuts; open dialogs and runtime do not trigger widget actions.

From **Studio 0.1.290**, **Delete** opens the same confirmation dialog as the trash button for selected widgets, including multiple selection. Cancel or Escape keeps the widgets; Undo restores confirmed deletions. The optional five-minute suppression also applies to Delete. Text fields, open dialogs and runtime do not trigger widget deletion; holding down the key does not open further prompts.

## Hide widgets only in runtime

From **Studio 0.1.287**, **every widget** has an **In Runtime verstecken** (Hide in runtime) checkbox at the top of its **WIDGET** tab. Check it and save the project: the widget remains visible in the editor but is hidden in runtime. Calculations and value forwarding stay active, for example from a hidden Number widget into Math. The checkbox works independently of z-index. Unchecking restores normal visibility; dedicated data flow widgets remain inherently hidden. Hidden controls cannot be clicked in runtime.

From **Studio 0.1.286**, explicit **z-index −100 or lower** hides every widget type in runtime. The widget stays visible and editable in the editor. Calculations and data flow remain active, allowing Number widgets, Math boxes and connecting lines to form an invisible processing chain. This special hiding rule does not apply at −99 or higher. Hidden controls cannot be clicked in runtime.

## Page tabs

**New in Studio 0.1.300.** Beside the page tabs, **Export page** downloads the current page as JSON or copies it to the clipboard. **Import page** accepts a file, a dropped file or pasted JSON and lets you select one page from a Studio project file. Studio suggests an unused name and asks before replacing a page with the same name. When importing or duplicating, internal widget references point to the corresponding copies. Install any required widget packages in the destination Studio.

Starting with **Studio 0.1.256**, project pages appear as compact **tabs above the canvas**, between the widget palette and properties. Click a tab to switch pages; the active page is highlighted. Long tab lists scroll horizontally, and truncated names remain available in tooltips. Pages hidden from runtime are still accessible in the editor with a dashed tab border.

![Project page tabs above the editor canvas](/images/grafik-visual-studio/page-tabs.png)

When a tab has focus, **Left/Right arrows** switch to the adjacent page and **Home/End** switch to the first/last page. Unsaved widget edits remain in the project; selection and open widget actions reset on page changes. Names and order follow the existing **Pages** menu. Creating, renaming, duplicating, visibility and deletion remain in that menu. These tabs are an editor aid; runtime keeps its existing page navigation.

## Getting started

From **0.1.184**, background colors distinguish palette sets: **Interactive** is olive green, **Special** blue and **Data Flow** violet. **Basic** keeps its existing appearance. Additional installed sets each receive their own color. These colors apply to palette selection buttons; inserted widgets retain their independently configured appearance.

From **0.1.185**, selection boxes in every set are flatter: 34 instead of 42 px minimum height, with 32 × 26 px previews. Labels remain readable. **Dashboard in widget** uses the standard `mdi:view-dashboard` icon.

![Flatter widget palette selection boxes](/images/grafik-visual-studio/palette-compact.png)

Starting with Studio **0.1.115**, right-click a widget, group label or empty editor surface to open a context menu: **Select**, **Group widgets**, **Ungroup**, **Edit group**, **Copy**, **Cut**, **Paste** and **Delete**. **More** provides duplication, front/back ordering, lock/unlock, undo/redo and widget import/export. Unavailable actions are disabled; Escape closes the menu and up/down arrows navigate it. Select offers all widgets and widgets under the pointer.

Groups retain freely positioned members and move together when dragging a member or the group label. They persist in project data; copies and multi-widget exports receive independent groups when pasted or imported. **Edit group** enables individual member editing; **Finish editing group** or clicking the group label restores group selection. Ungroup preserves positions and dimensions. Undo/redo includes grouping and movement. Groups are flat; SVG connection lines cannot be grouped, and groups containing locked members cannot be dragged. Runtime shows neither group outlines nor editor menus. Grouping does not create tab contents or import VIS2 widgets.

Create a project under **Projekte** and choose a page under **Seiten**. Set the page size, use the left **widget palette**, and add an item from the palette. **Search widgets** at the top of the palette filters available widgets by name or type; matching groups open during the search without changing their previous expanded state. Clicking a widget selects it and shows its properties on the right. Use **▶ beside the page tabs** to check the view. **Speichern** saves manually; auto-save and its delay are under **Settings → General**. Starting with version 0.1.80, **Widget packages** can install a local `.wg.zip`. The initial API 0.1 supports validated text widgets with editable properties; installed packages appear as separate palette sets. Since 0.1.83, widget and package images may be validated SVG or PNG files; widgets without an image use the built-in SVG text symbol. Removal is blocked while a package widget is used by any project. Since 0.1.82, the **Tools** tab installs local `.tp.zip` packages. The first declarative tool previews and changes the current page background after confirmation; **Undo** can revert it. Tool images may also be SVG or PNG; Studio action buttons continue to use SVG icons.

**Current package support:** Local `.wg`/`.wg.zip` and `.tp`/`.tp.zip` packages, GitHub installation, the community catalog and offered compatible package updates are available. Updates are installed explicitly; arbitrary GitHub repositories are not automatically monitored. [Package management](./widget-packages).

The widget selector in the top bar lets you select several widgets or clear the selection. The action bar provides cut, copy, paste, duplicate, delete and up to 50 undo/redo steps. The ten alignment actions work on multiple selected normal widgets; the first selected widget is the reference. Pressing **Breite** or **Höhe** for about 0.6 seconds opens an exact pixel-size input.

Runtime centers a page when it fits entirely inside the browser window. Larger pages start at the top-left corner; horizontal and vertical scrollbars keep the whole page reachable without changing widget coordinates.

## Widget selection, copying and deletion

Starting with **Studio 0.1.257**, the toolbar **Delete**, **Copy** and **Cut** icons update immediately when widget selection changes. These actions are disabled without a selection, including after switching pages. Delete confirmation and Undo remain available.

![Widget selector with ten visible entries](/images/grafik-visual-studio/widget-selector-ten.png)

Starting with Studio **0.1.196**, the list has room for ten compact entries. Additional entries scroll inside the list while the top and bottom actions remain visible. Fewer entries keep the menu shorter. On small screens, the available height determines the number of visible rows.

The checked rows select the same widgets on the canvas. The list stays in front of them; **Copy** and **Delete** act on all checked widgets.

![Multiple pasted widgets moved together](/images/grafik-visual-studio/multi-move.png)

Drag any selected widget to move the entire selection, including after copying and pasting. Selected connections and intermediate points move with it; locked widgets prevent the joint move. Undo reverts the drag as one step.

![Delete confirmation with five-minute suppression option](/images/grafik-visual-studio/delete-dialog.png)

**Cancel** or Escape stops deletion. The checkbox suppresses further prompts for five minutes in this editor session. Deleted widgets can still be restored with Undo.

## Files and image selection

![File search below the Studio root folder](/images/grafik-visual-studio/files-search.png)

The root is **/config/www/studio**. Studio creates it when possible; missing write permissions produce a message. Widget image selection uses this folder too, and public paths start with **/local/studio/**. Search includes all subfolders and matches file names and paths regardless of case; an empty query returns to the open folder. Images, including GIF, can be selected. The up-folder action stays within this root.

## Interface language

Open **Settings → General → Language → App language**, choose an option, then click **Save**:

| Option | Display language |
| --- | --- |
| **Automatic (Home Assistant)** | German when Home Assistant is set to German; English for any other HA language. If the HA language is unavailable, the browser language is used with the same German/English fallback. |
| **German** | Keep the interface in German. |
| **English** | Keep the interface in English. |

The choice is stored only in this browser and survives a reload. Other users and browsers keep their own choice. It translates interface text such as menus, dialogs, the widget palette. The separate project/widget language controls supported properties; user-defined project and widget names and widget content are not translated.

## Keyboard and mouse

| Action | Control |
| --- | --- |
| Undo | `Ctrl+Z` (macOS: `⌘+Z`) |
| Redo | `Ctrl+Y` or `Ctrl+Shift+Z` (macOS: `⌘+Y` or `⌘+Shift+Z`) |
| Add or remove a widget from a multi-selection | Hold `Ctrl+Shift` and click the widget |
| Move a free connection endpoint | Drag the endpoint; use arrow keys on a focused endpoint for 1-pixel steps |
| Move a connection endpoint faster | Hold `Shift` with an arrow key for 10-pixel steps |
| Detach a connected endpoint | Hold `Ctrl` and drag it; `Ctrl` plus an arrow key also works |
| Move an entire connection line | Drag a free line; hold `Alt` to drag a docked line. This detaches its endpoints. Individual point handles do not move a multi-selection; dragging starts after 6 px of movement. |
| Add an intermediate or collector point | Click the line, choose “Intermediate point” or “Collector point”, then confirm with **OK** |

Undo/redo shortcuts apply when focus is outside input, text area and select controls. Cut, copy and paste use buttons and, since 0.1.291, `Ctrl+X/C/V`; the focus guards described above still apply.

## Connection lines and docking points

Enable **Andockpunkte** in a target widget's properties. All points start off on new widgets. **All points** switches the twelve positions together; each point can then be adjusted individually. The group checkbox enables or disables the entire section. Drag SVG connection endpoints onto active points. An intermediate point splits the path into additional segments; only an explicitly enabled **Sammelpunkt** can be selected as a connection by another line. A simple crossing does not connect lines. Available settings include line and zigzag/multi-point paths, colors, width, arrowheads, animation and z-index.

## Visibility and filters


**Generell** and **Sichtbarkeit** exist on every widget and are disabled by default. “Generell” includes name, comment, CSS class, filter word and lock controls. The editor filter can hide matching widgets or show only matching ones. Runtime visibility follows bound HA states. Group visibility uses the known HA Ingress identity; unknown viewers have no groups. This hides elements but does not replace HA access permissions.
