---
title: HA template editor
description: Edit templates visually using the function-plan canvas and save safely to included template or package files.
---
# HA template editor

Current version: **0.1.159**. Projects and options are preserved.

## Additional template options from 0.1.159

**Template options** in the toolbar opens a dialog with collapsible sections beside
the existing function-plan canvas. Edit named, typed attributes: text/Jinja, number,
boolean, object, list or null. Add, rename or remove nested fields and reorder lists.
Jinja stays text and is never executed while editing.

Binary sensors offer separate **on/off delays** (`delay_on`/`delay_off`): seconds as
a number, HH:MM:SS/Jinja as text, or a duration object containing e.g. `seconds`.
Sensors offer **last_reset** and state class. `last_reset` requires `state_class: total`,
a numeric state and matching units/classes. The editor never resets current
accumulated values or deletes existing statistics.

The right column edits **shared triggers, conditions, actions, variables and trigger
variables**, listing every affected entity in the template block. Select an entry
type, add it and edit its fields/nested lists. Shared changes also affect entities
not open in the editor and require explicit confirmation before reviewing changes.

Legacy singular keys `trigger`/`condition`/`action` are retained; new sections use
plural forms. Other shared fields, block unique-ID prefixes, entity IDs and sibling
definitions remain intact. Secret/include fields are not rewritten. New templates
create a new block instead of silently joining an existing shared block.

Trigger variables use limited templates without functions such as `states()` and
are evaluated on loading. Shared variables resolve on loading for state-based
templates and before actions for trigger-based templates. Actions may supply
variables for subsequent entity calculations.

**Editing never executes actions.** After validated saving and `template.reload`,
HA activates configured triggers/actions, which may then run when triggered. Live
preview evaluates only the state expression without recreating trigger/action
context. **Blocks → code** still replaces only `state` and optionally `availability`.

Draft saving and full-file YAML preview remain available. Writing requires current
permission, backup, exact review, revision guard and HA configuration checking with
rollback on failure. Reload other open projects in the block after shared changes.

[ZIP and test report 0.1.159](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.159) · [HA reference](https://www.home-assistant.io/integrations/template/).

**Live test of 0.1.159 on .193 / HA 2026.12.2 (16 December 2026):** All five shared
sections edited graphically, reviewed, saved and reloaded. Both test sensors returned
6.0; the condition prevented an update at 0. Attributes and `last_reset` correct;
on/off delays confirmed at 3/4 seconds. Comments and the sibling calculation preserved.
All 361 local tests and container checks passed. Own test objects cleaned up, write
permission disabled; 86 projects, five folders and five original YAML files unchanged.
No Core restart required.

## Native sensor platforms from 0.1.158

**New logic → HA template** additionally offers six native `sensor:` platforms,
each with a distinct tree, tab and editor icon:

| Platform | Editable properties |
|---|---|
| `integration` | Energy from power: source, rounding, integration method, maximum interval; units for new sensors |
| `derivative` | Rate of change: source, rounding, time window and update interval |
| `statistics` | Source, characteristic, sample count/age, precision and percentile |
| `filter` | Source and ordered filter chain; edit parameters, add, remove and move filters |
| `min_max` | Multiple sources, minimum/maximum/last/mean/median/range/sum and rounding |
| `history_stats` | Source entity, text/list states, time/ratio/count and exactly two of start/end/duration |

HA entity selection supplements manual source IDs. Durations accept seconds,
HH:MM:SS or YAML mappings; History Stats time templates remain Jinja text.
Advanced options remain accessible in full YAML. Moving a filter retains its
parameters and chain order.

Existing definitions are discovered in packages, directly included sensor lists
and inline `sensor:` sections in configuration.yaml. Append to these lists or create
a new package with exactly one `sensor:` section. Plain template lists are not
sensor-platform destinations. Unknown platforms and unrelated contents remain
intact; unsafe flow/alias layouts are rejected.

Existing names, platforms, IDs, statistic-defining units, device/state classes and
characteristics are locked. Create a new sensor for a different measurement.
Review source/calculation changes carefully: they affect future values.
There is no statistics deletion or accumulated-value reset.

Saving requires **Edit templates**, exact full-file review, backup, revision guard
and successful HA configuration checking. Failed validation restores the original.
Reload targets the actual platform, for example `integration.reload`, never
`sensor.reload`. Missing actions request manual reload/restart; a first platform
load may require a planned Core restart. The app never restarts HA automatically
or changes runtime permissions. History Stats is limited by recorder retention.

**Verified on .193 with HA 2026.12.2 (16 December 2026):** All six platforms
opened, edited and saved with successful HA configuration checking. Five platforms
reloaded; `integration.reload` is absent, correctly requesting manual action.
An approved Core restart preserved the integral's accumulated value. Virtual
sources 100/200 W and 50 W confirmed sums 150/250 W, mean 150 W, filter 133.333 W,
positive derivative and one counted state interval. New package and another sensor
in the same `sensor:` section verified; HA source selection and DE/EN/FR work.
Existing-sensor renaming was rejected. All 86 original projects, five folders and
five YAML files unchanged; write permission off again and saving disabled.
288 Node and 58 Python tests passed locally, plus the Docker checks in CI.

[ZIP and test report 0.1.158](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.158).

## Additional helpers and draft trash icon from 0.1.157

Alongside the previous seven domains, `input_select`, `input_button`, `counter`,
`schedule` and classic `group:` definitions have distinct icons. Options/members
use one line per entry; `on`, `off` and `0` remain strings. Counters use integers
and retain `restore`. Weekly schedules have per-day time blocks. Ending at `24:00`
is allowed; overlaps and reversed blocks are rejected. Split overnight blocks
across days. Additional slot data remains in full YAML. Existing empty button
definitions (`null` or `{}`) can also be edited. Editing never presses a button
or controls group members.

`group:` means classic YAML groups. Modern `light:`/`sensor:` groups with
`platform: group` are not converted and remain unchanged.

Under **Drafts**, the trash icon removes only the Studio project after confirmation.
Saved HA YAML remains intact; file-source rows do not expose file deletion.
285 Node and 49 Python tests passed locally.

**Verified on .193 with HA 2026.12.2, 16 December 2026:** Opened, edited and saved
all five new helper types with successful HA configuration checks. Created a new
package and appended another helper without duplicate domain keys. HA showed
selection `off`, unpressed button `unknown` and schedule `on` with additional data.
After another full backup and an explicitly approved Core restart, the counter
passed `7 → 10 → 13 → 10` and reset to `7`. The classic group stayed off with only
one member on and turned on when both were on. `group.reload` preserved its members
and state. All own temporary helpers were removed afterwards.
Revision conflicts, overlapping time blocks, DE/EN/FR and cancelling/deleting an
own disposable draft across reload were verified. All 86 original projects, five
folders and five YAML files remained identical. Write permission is off again;
Save to HA stays disabled after reopening the editor.

## Templates and helpers from 0.1.155

The package tree also lists `input_datetime`, `input_number`, `input_boolean`,
`input_text`, `timer`, `utility_meter` and MQTT entities, each with a distinct icon
in the tree, tab and editor. Open an existing definition or choose a new helper
under **New logic → HA template**. New helpers target existing packages or new
files inside an included package directory. Template lists are not helper destinations.

Helpers use properties and full entity YAML side by side. Unknown options, MQTT
availability and value templates are preserved. `initial` is an optional startup
value; new helpers do not get one implicitly. Existing entity keys, unique IDs and
MQTT types cannot be renamed. Actual template sensors keep their graphical function plan.

**Save draft** saves only the Studio project. **Show YAML code** displays the entire
planned destination file read-only. **Review changes → Save to HA** requires the
existing **Edit templates** option, a backup, file revision check and valid HA
configuration. Unrelated sections remain intact. Helpers reload their own domain.
`utility_meter` requires a planned HA restart; the app never restarts HA automatically.
Runtime permissions remain unchanged. UI/discovery entities without YAML definitions
are outside this editor.

If HA has never loaded a helper domain, its reload action may be absent. The editor
then confirms only saving and configuration validation and requests a targeted reload
or a planned HA restart. Restarting the app does not load that domain into HA.

**Counters on HA 2026.12.2:** There is no `counter.reload` action, even after the
domain is loaded. YAML counter changes need a planned Core restart. The editor's
manual-action notice therefore also applies to later changes. Classic groups
support `group.reload`.

[Counter and group runtime follow-up](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/RUNTIME-TESTREPORT-0.1.157.md)

**Verification, 16 December 2026:** 283 Node tests, 47 Python tests and local browser
inspection passed. .197 was inspected read-only; no installation or HA file changes
for this version. The .193 test documented below applies to 0.1.153.

Still open: modern platform groups, further actual template types and graphical fields for attributes, triggers/actions and
delays. Existing sensor/binary-sensor options remain accessible in full YAML.

[Published update with ZIP and test report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.157)

## Graphical templates since 0.1.153

From **Logic Studio Pro 0.1.153**, **Create new logic → HA template** opens a
visual sensor and binary-sensor editor. It shares the function-plan canvas,
block colors and typed connections. HA evaluates the resulting templates;
no Studio project needs to keep running.

## Files and tree

**Templates and helpers → template.yaml** lists its templates.
**Templates and helpers → Packages → filename.yaml** lists templates per package.
Folder icons, compact project rows and small open icons match the project list.

New templates ask for a destination: an included template file, any existing
included package, or a new YAML file inside an included package directory. A
missing `template:` section is added to an existing package while retaining its
other sections. Ordinary project folders are excluded. **Rescan** refreshes the tree.

Typical configuration:

```yaml
template: !include template.yaml
homeassistant:
  packages: !include_dir_named packages
```

Extend existing sections instead of duplicating them. The app does not silently
change these includes. `!include_dir_named` automatically includes new package
files. Other included file names, `!include_dir_merge_list` and inline templates
in `configuration.yaml` are also detected.

## Blocks

| Category | Blocks | Purpose |
| --- | --- | --- |
| HA | STATE_IN, CONST | Entity state/attribute and constants |
| Logic | AND, OR, XOR, NOT | Boolean operations |
| Comparison | GT, GE, LT, LE, EQ, NE | Comparisons |
| Selection | SEL, LIMIT | Conditional selection and limits |
| Arithmetic | ADD, SUB, MUL, DIV, MIN, MAX, ROUND | Calculations and rounding |
| Conversion | TO_BOOL, TO_INT, TO_REAL, TO_STRING, CONCAT | Types and text |
| Structure | COMMENT | Comments |
| Template | JINJA, TEMPLATE_OUT | Custom expression; state and availability |

27 existing value blocks are reused, with two template-specific additions.
An average can use ADD and DIV. STATE_OUT, HA_READY, PROJECT_START, timers,
counters and device/MQTT actions are excluded. Historical calculations require
appropriate HA helpers or integrations.

Fake pump power: **STATE_IN (BOOL) → SEL.G**, **SEL.IN0 = 0**, **SEL.IN1 = 150**,
**SEL.OUT → TEMPLATE_OUT.IN**. Set output unit **W**, device class **power** and
state class **measurement**. Use **16** for a UV lamp.

## Edit existing templates

Opening preserves existing YAML/Jinja. Supported simple expressions additionally
become a calculation graph. Complex templates with variables, loops or custom
functions remain editable code. **Blocks → code** explicitly replaces
`state`. Existing availability checks are retained by default; automatic
availability is optional. Attributes and other entity options remain editable
in the YAML field. Shared template triggers/actions are preserved.

## Save safely

1. **Save draft** saves only the Studio project.
2. **Review changes** shows the entire affected file before and after.
3. **Save to HA and reload** requires **Edit templates** in app settings, off by
   default and separate from runtime permissions.
4. The app checks the revision, writes atomically, validates HA configuration
   and reloads templates. Failed configuration validation restores the original.
   A reload-only failure leaves the validated file saved and displays a warning.

Files are backed up before reading under `/data/ha-template-backups`, preserving
relative filenames. Concurrent edits are not overwritten. Existing unique IDs
are retained; entities without unique IDs also keep their names. Unknown options,
unrelated package sections and existing projects are preserved. Unsafe YAML
layouts are rejected.

## Screen size

The canvas fills the window space remaining after the header, tabs and log.
Palette and properties can be collapsed and automatically hide on narrow views.
Zoom, arrange and fit view remain available.

<!-- template-live-result -->
**Verified on .193 with HA 2026.12.2 (16 December 2026):** an include list without a `template:` wrapper; an existing package without the section; an existing section without duplication; and a new package with exactly one section. HA confirmed 33.25, 41.25, 51.5 and 63.75 plus automatic updates from 6.25 to 8.5. Conflict protection, source reload and DE/EN/FR verified. All 82 existing projects, five folders and options preserved; four examples added. Write permission disabled again after testing.


**Show YAML code** opens the planned complete destination file in a read-only popup, including existing entries. Nothing is saved to HA. An included list has no `template:` wrapper; existing and new packages contain that section exactly once. **Code → blocks** reads the editor state template into blocks; **Blocks → code** applies the graph to the editor. Neither action writes the HA file without a separate review and save.
