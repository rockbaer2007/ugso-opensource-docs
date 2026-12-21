---
title: Material Design
description: Material Design 1.1.0 for Studio 0.1.292 with DE/EN/FR and compatible updates.
---

# Material Design

## HA attributes from Studio 0.1.323 {#material-attributes-323}

Material displays using `entityAttribute` now receive the explicitly selected HA attribute through the shared live query. For example, select `sun.sun` with `elevation` or `azimuth`; an empty attribute field reads the state. Changing the attribute refreshes the preview immediately. Genuinely unknown or missing values remain “—” rather than becoming zero.

Updating **Studio to 0.1.323** is sufficient; package 1.1.0, saved bindings, IDs and settings are retained. Verified on Pi .179 / HA 2026.12.3 with save/reload and subsequent automatic value changes, without device commands. [Fix, release and precise test limits](./editor#material-attributes-323) · [Duration tests with CPU/RAM samples](./editor#stability-pi179-323).

From **Studio 0.1.295**, package icons and their symbol area fill the sidebar/selector frame. Existing graphics and settings are retained; no package update is required. [Interactive additions](/en/projects/grafik-visual-studio/interaktiv).

**Package 1.1.0 · Studio 0.1.292 or newer · 49 widgets · MIT.** Independent renderers inspired by [ioBroker VIS2 Material Design by typhosj/Scrounger](https://github.com/typhosj/ioBroker.vis2-materialdesign). Original MDI assignments remain local SVGs. Technical package ID: <code>ugso.materialdesign</code>.

[Deutsch](/projects/grafik-visual-studio/materialdesign) · [Français](/fr/projects/grafik-visual-studio/materialdesign) · [Source](https://github.com/rockbaer2007/ha-grafik-visual-studio-materialdesign)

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


## Installation and preserved settings

1. Export the existing Studio project as JSON.
2. Update Studio to **0.1.292 or newer** and restart.
3. [Download Material Design 1.1.0](https://github.com/rockbaer2007/ha-grafik-visual-studio-materialdesign/blob/main/dist/ugso.materialdesign-1.1.0.wg). Install through **Settings → Widget packages → Local**, or use the direct GitHub file URL.
4. The package updates additively. Reload the page and check the existing project.

Installation **never rewrites project files**. Existing fields, defaults, order and technical IDs remain protected. New fields/groups and choices are appended. Colors, text, dimensions, entity assignments and disabled groups stay saved. Older published packages remain available.

Old **State Multi** widgets retain their value cycle. Multiple-target writing is an explicitly selected mode. Old Advanced Views retain mapped values; page name/ID and numeric index are additional modes. New widgets include the corresponding original modes. Design style changes never alter targets.

## Languages and appearance

**Material language** follows Studio or selects **German, English or French** for the widget and its Material properties. User text, page IDs and entity IDs are never translated. The overall Studio interface remains DE/EN; French is offered for Material here.

**Classic**, **Material 3** and **Project default** remain selectable. Color scheme follows the page or forces Light/Dark. Explicit colors, font sizes and spacing take precedence. The preview retains 26 palettes and the original white Classic background.

## Widgets and original-style features

| Family | Features and controls |
| --- | --- |
| Buttons / Icon Buttons | State labels/colors/icons, pressed color, momentary mode, bounded addition, new window, navigation and timed unlock |
| State Multi | Previous cycle or multiple entities with separate values and delays |
| Checkbox / Switch | Custom ON/OFF or boolean mode, label position and actual switch track/thumb |
| Input / Select / Autocomplete | Input shapes, affixes, hints/counters, icons, hover/selection colors, keyboard and mask: # = digit, A = letter, * = letter/digit |
| Slider / Slider Round | Effective handle/track sizes, limits/step, ticks, working entity, write during interaction or on release, arc/start angle |
| Progress | Linear/circular, determinate/indeterminate, size/rotation, threshold colors and value text |
| Value / Icon / Version | Number/boolean/text/date/duration, factor/offset, conditions, link and change effect; static or state icon; actual package version |
| HTML Card | Title/subtitle, image, card layouts, colors, image refresh and isolated HTML |
| List / Icon List / Table / Alerts | Subtexts, navigation/links/controls, JSON status bars, image columns, column formatting, fixed header, sorting and acknowledgement |
| Four charts | Bars, pie/doughnut, JSON and Recorder; up to four Y axes, stacks, filled/stepped lines, tooltips, labels, palettes and legend positions |
| Calendar | Month/week/day/year/list, week numbers, colors and time grid in DE/EN/FR |
| Top App Bar | Modal/permanent/automatic drawer, child entries and selected index; previous page links remain a separate mode |
| Grid/Masonry / Advanced Views | Responsive columns, per-view visibility, mappings/name/index, boolean indices 0/1, preload and retained child views |

**Show advanced options** reveals details without deleting hidden values. Set counts for targets, views, series or menu items.

## Home Assistant and data

Validated HA actions support <code>switch/input_boolean</code>, <code>number/input_number</code>, <code>text/input_text</code>, <code>select/input_select</code>, <code>button/input_button</code> with <code>PRESS</code>, light brightness, fan percentage and cover position. States, options and ranges are checked. Sensors, attributes and unavailable entities remain displays.

Multiple-target actions are sequential and stop on errors or page changes. Completed actions are not rolled back. Arbitrary HA services and executable ioBroker bindings are unsupported.

Top App Bar **State mode** writes its index to its entity. **Advanced View in Widget 8**, sharing that entity and using **Index mode**, displays the corresponding local Studio page. Without an entity, use existing Studio data flow; separate local preview values are not shared automatically.

Lists read editor rows or JSON; tables use configured column keys. Optional list HTML is sanitized: no scripts, event handlers or active embeds. HTML cards remain sandboxed. External sites may block iframes.

Charts accept <code>axisLabels/graphs</code>, <code>labels/datasets</code> or point lists. Recorder is limited to **ten entities and 1–168 hours**. The X axis respects actual time spacing. Aggregation: none, average, minimum, maximum, sum or last value, with a minute interval. Missing states are not invented.

No automatic ioBroker project import: HA entities, Recorder and Studio pages replace object IDs, history adapters and VIS views. SVG charts and renderers are independent implementations; universal pixel identity is not claimed.

## Checks and publishing

Browser checks cover all 49 entries in DE/EN/FR, Classic/Material 3 and Light/Dark plus interaction. Real package upgrades retain old project files byte-identically. Check actual HA device functions in your own installation.

[Comparison project](https://github.com/rockbaer2007/ha-grafik-visual-studio-materialdesign/blob/main/comparison/materialdesign-widgetvergleich.json) · [Initial audit](https://github.com/rockbaer2007/ha-grafik-visual-studio-materialdesign/blob/main/comparison/AUDIT-2026-10-12.md)

Register **1.1.0**, minimum Studio **0.1.292**, ID <code>ugso.materialdesign</code> and MIT in the [package catalog](https://visualstudio.ugso-software.de/?lang=en). Publishing to GitHub does not automatically approve a catalog entry. Checksum: <code>dist/SHA256SUMS</code>.
