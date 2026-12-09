---
title: Festtags-Card-Editor
description: Christmas scheduling with five controls, observance pictures, GIF decoration and snowfall.
---

# Festtags-Card-Editor

**Version 0.1.14** · Editor DE/EN · Documentation DE/EN/FR.

## If timed actions disappear after saving

**Restart HA after updating the app** so that HA loads the copied integration
files. An older loaded integration can discard the new fields despite reporting
a successful save, leaving the card empty too. **0.1.14** detects missing support
and retains the draft with a restart hint. With a compatible integration, actions
are read back and compared after saving before the editor confirms success.
Missing values or a failed readback keep the draft and unsaved status.
Verified with 54 Python tests, 23 JavaScript tests and isolated browser cases for
old/new integrations. No live HA test for this fix. After restarting, re-enter
any already lost timed actions and save again.

## Daily timed actions: controls 6–9

Controls **1–5 remain unchanged**, including their schedules, entity IDs and pause
settings. Controls **6–9** each add **two independent daily actions**, with a
separate entity, time and **On/Off** choice. Empty entities remain unused. Each
action needs only one time and runs daily, independently of the season. The web
editor and HA integration options expose them; the card shows both actions and
the next execution.

**[HAIR](https://github.com/DAB-LABS/HAIR) example:** control 6, action 2,
`switch.kerzen_aus`, **22:00**, **On**, if `turn_on` sends its IR off code. Leave
action 1 empty if unused. **On** calls `turn_on`; **Off** calls `turn_off`. Map
discrete codes in HAIR rather than toggle codes. Each daily execution calls the
service even if the virtual entity already reports that state. No opposite
command is sent to reset the switch.

Persisted execution claims prevent duplicate attempts on reload and during the
repeated DST hour. Missing spring-clock times move to the first valid minute.
Missed times are not caught up; failures or uncertain interruptions are not
retried automatically. Errors appear on the card. Sending a command does not
confirm IR reception.

Back up HA, update the app and its integration, restart HA and register the card
resource again. Existing images and IDs remain. **Verified:** 54 local Python
tests, 19 JavaScript tests, desktop/mobile layout and save/reload preserving the
five schedules in an isolated browser test. GitHub also checks the Docker build.
No physical IR test was performed for this version.

[Deutsch](/projects/festtags-card-editor/) · [Français](/fr/projects/festtags-card-editor/)

![Christmas control with a custom background, snowfall and two lighting controls](/images/festtags-card-editor/weihnachtssteuerung-card.png)

Example from a configured dashboard. The background artwork is supplied by the user and is not included in the app package. The screenshot cannot show the falling snow in motion.

## Features

- Select region/country: 47 countries and custom dates, western/Julian traditions.
- Up to five targets (`light`, `switch`, `input_boolean`), each with individual on/off times.
- Daily within a range or on selected observances; annual Advent dates and year rollover are automatic.
- Default season: first Advent Sunday through January 10 inclusive. Pause states persist across restarts.
- Current/next observance and next-switch sensors, plus a dashboard card.
- Optional live status icon: `mdi:lightbulb` for on, `mdi:lightbulb-outline` for off.

Country presets suggest observances and customs, not a complete statutory holiday calendar. First/Second Christmas Day, Saint Stephen's Day, Sinterklaas, Pakjesavond, Three Kings and Epiphany are separate entries. Some share a date.

## Installation and updates

1. Create a full HA backup and add/refresh the [UGSo app repository](https://github.com/rockbaer2007/ugso-ha-mqtt-addons).
2. Install/update and start **Festtags-Card-Editor**. Architectures: aarch64 and amd64.
3. **Restart Home Assistant itself**, not just the editor app, to load the updated integration.
4. Open the editor. On first installation select **Set up integration**. Configure country, targets and times, then save.
5. Select **Register card resource** and fully reload the dashboard.

```yaml
type: custom:weihnachtssteuerung-card
title: Christmas control
```

Existing settings and user pictures are preserved. Scheduling runs inside HA Core even when the editor app is stopped. Administrators access the editor through Ingress. Search targets by name, ID, area or device.

## Own pictures and backgrounds

No artwork is bundled. Use your own files with appropriate usage rights.

| Purpose | HA directory | URL path |
| --- | --- | --- |
| Pictures per country/observance | `/config/www/weihnachtssteuerung/bilder` | `/local/weihnachtssteuerung/bilder` |
| Backgrounds and decorations | `/config/www/weihnachtssteuerung/background` | `/local/weihnachtssteuerung/background` |

Upload PNG, JPG, WebP or GIF (maximum 5 MiB/16 megapixels); animations remain unchanged. Existing SVG files can be assigned, but not uploaded. Duplicate filenames are suffixed rather than overwritten. **Unassign**/**No file** only removes the mapping.

Observance pictures appear 110 px high in the card, preserving aspect ratio; editor previews are 90 × 90 px. Several pictures can appear together. Background and decoration have independent transparency, size and X/Y position. Transparency 0% = visible, 100% = invisible; X/Y 0/0 = top left, 100/100 = bottom right. Darkening improves readability. Text and buttons remain usable above the effects.

## Snowfall

- Select **Snowfall** or **Image + snowfall**. A separate GIF decoration can also be enabled.
- 6–40 particles; actual circular diameter 1–20 CSS pixels, default 4 px.
- **Animate snowfall anyway** explicitly overrides reduced motion for this card only. Off by default.
- Animation still pauses offscreen or when the page is hidden.
- Save settings; after a card-file update register the resource and reload the dashboard.

## Confirmed Chrome test on November 25, 2026

On one HA installation with card **0.1.12**, a loaded GIF and **30 simultaneously animated snowflakes** were confirmed. Particle position changed between two observations; animation `snow-fall`, state `running`. No settings were changed during this combination test. This is not a performance guarantee for all tablets.

**Firefox animates but Chrome does not:** In the observed case Chrome still loaded the **0.1.8** resource. Reloading alone did not replace the old resource reference. Use **Register card resource** in the current editor, then fully reload the dashboard. With reduced motion enabled, also save the explicit override. The visible card resumes once the current file and the override are effective.

## Links

- [Release and ZIP downloads](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/festtags-card-editor-v0.1.14)
- [Source and detailed guide](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/festtags_card_editor)
- [UGSo HA Apps](/en/projects-mqtt/)
