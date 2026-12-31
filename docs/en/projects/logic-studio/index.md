---
title: HA Logic Studio Pro and archived predecessor
description: HA Logic Studio Pro 0.1.162 · Recipe library and project versions.
---
# <img class="package-icon" src="/images/logic-studio/icon.svg" width="40" height="40" alt=""> HA Logic Studio Pro {#logic-studio}

**HA Logic Studio Pro remains current.** [Open the current Pro documentation](#ha-logic-studio-pro). The original **UGSo Logic Studio** is archived: status package **0.1.13**, editor **0.1.12**, `stage: deprecated`. It is no longer developed. Existing projects, settings and exports remain usable; there is no automatic migration or shutdown.

## UGSo Logic Studio – archive {#ugso-logic-studio-archive}

The following details and test reports describe the original editor's historical development state.

**0.1.12 – public test update, 8 November 2026.** Both interface and documentation now support **DE/EN/FR**. Logic Studio is a standalone HA app for visual function-block plans, independent of Grafik Visual Studio and Blocks for HA. The React Flow canvas retains custom blocks, typed connections, zoom and MiniMap; libraries and licenses are bundled locally.

::: warning Test release
Install on a test system first and create a full backup beforehand. Native detail properties currently use JSON. The app does not write automations/scripts back to HA or control devices. Review and install generated output yourself.
:::

[GitHub test release and ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/logic-studio-v0.1.12) · [Source in the shared repository](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/logic_studio)

## HA Logic Studio Pro – current {#ha-logic-studio-pro}

### Recipe library and project versions · 0.1.162

**Recipe library** and **Project versions** have dedicated entries beside the project tree. Four shipped recipes offer device/entity mapping and a code preview. Recipe updates compare the original template, local project and new template; replacing local edits needs explicit approval. New recipes remain stopped drafts. History keeps up to 30 versions per user/project and restores individual projects, including deleted ones. Running projects, unsaved edits and conflicting browser revisions block replacement. Autostart for the selected project is disabled; HA files, other projects, options and runtime data remain intact.

[Guide: recipes and versions](./user-guide#recipes-versions) · [ZIP 0.1.162](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.162). History starts with this release and does not replace an HA backup.

**Verified on .193 / HA 2026.12.2:** Device filtering, actual reads after HA readiness, template comparison, explicitly approved replacement, version selection and restoration including deleted projects passed. Running and unsaved projects were protected; a second project remained unchanged. After deletion and reload, a new ID was assigned. YAML syntax/basic structure checked; no automation activated. 316 Node and 78 Python tests plus container CI passed. All 86 existing projects, five folders, original YAML files and app options retained; template write permission stays off. Own projects removed from the active tree; their recoverable history remains.

### Project stop, variable timers and JSON import · 0.1.161

Under **Timeouts**, **Pause in ms** and **Duration** complement fixed fields. **Duration** converts numbers from ms/s/min. Import also recognizes declared Blockly variable names typed into original ioBroker time fields. Unknown names and arbitrary code expressions remain non-executable placeholders for manual review; time-field code is never evaluated. Dynamic pauses are also awaited inside custom functions.

Project stop/restart waits for the isolated worker to exit; stale results and reconnections cannot continue a new run. Stop cannot undo commands already sent to HA. Variable Blockly timeouts and intervals import correctly. Pauses and timers require integer milliseconds (0–2147483647, interval greater than zero); explicitly convert numeric state strings first. Live processing has a minimum 50-ms cadence; simulation uses virtual time.

JSON points appear as `JSON → input_text`, not a separate HA helper type. Valid initial JSON is compacted to at most 255 characters and 20 nesting levels. Invalid, missing or larger values prevent automatic helper creation. Use MQTT/attributes or external storage for larger data. Explicitly serialize objects before writes and parse read text when needed. No automatic conversion of all later commands or permission expansion; existing projects and IDs remain intact.

Successfully tested on .193 with HA 2026.12.2: stop/restart prevented the old timer write; the new run wrote 75 once after a calculated pause and stayed at 75 beyond the old deadline. Blockly logged PAUSE_OK, TIMEOUT_OK and INTERVAL_OK. Created a compact JSON text helper, mapped both references and read the same text live; invalid and oversized values blocked creation. Own tests removed, final HA configuration check passed. All 86 projects, five folders, original YAML files and options unchanged; template write permission remains off. 309 Node and 74 Python tests plus container CI passed.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/lifecycle-import.md) · [ZIP 0.1.161](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.161).

### Entity usage, AVG and PLAUS · 0.1.160

Search Studio projects including unsaved edits for HA entities. Matches open the source
line or Blockly/function-plan block. AVG and PLAUS with 2–16 measurement inputs, DELTA
and MIN/MAX/AVG/ERR are available in simulation, runtime and export. Existing projects
and calculations are preserved.

Successfully tested on .193 with HA 2026.12.2: AVG 1.2; PLAUS with DELTA 3: 2.5 / ERR FALSE, with 0.1: 1.2 / ERR TRUE, with 0: 1.2 / ERR FALSE. Native HA YAML output also executed. Search and navigation checked for function plans, Blockly and unsaved JavaScript. Own tests cleaned up; all 86 projects, five folders, original YAML files and permissions unchanged. Template write permission remains off.

[Guide and search limitations](./user-guide/function-plan#usage-math) · [ZIP / test report 0.1.160](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.160).

### Additional template options · 0.1.159

Edit attributes, binary sensor delays and `last_reset`, plus shared triggers,
conditions, actions and variables in a structured dialog. Affected entities are
listed; shared changes require confirmation. Diff review, backup and HA validation
remain mandatory. Successfully tested on .193 with HA 2026.12.2; write permission
disabled afterwards. All 86 projects, five folders and original YAML files unchanged.

[Guide](./user-guide/templates) · [ZIP / test report 0.1.159](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.159).

### Sensor platforms and helpers · 0.1.158

Edit `integration`, `derivative`, `statistics`, `filter`, `min_max` and `history_stats`
using distinct icons and forms. Append new sensors to packages or included sensor
lists. Filter chains, durations and HA source selection; existing IDs and
statistic-defining options are protected. All twelve previously supported
helper/MQTT domains and the draft trash icon remain available.

[Guide](./user-guide/templates) · [ZIP / changelog 0.1.158](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.158).

### HA template editor · 0.1.153

Edit templates using the function-plan canvas: compact template/package tree,
29 calculation blocks, YAML/Jinja and live preview. Append new templates to
existing packages without a template section. Dynamic screen height, collapsible
panels, separate write permission, backups, exact change review and HA validation.

[Guide](./user-guide/templates) · [ZIP / changelog 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

<!-- template-live-result -->
**Verified on .193 with HA 2026.12.2 (16 December 2026):** an include list without a `template:` wrapper; an existing package without the section; an existing section without duplication; and a new package with exactly one section. HA confirmed 33.25, 41.25, 51.5 and 63.75 plus automatic updates from 6.25 to 8.5. Conflict protection, source reload and DE/EN/FR verified. All 82 existing projects, five folders and options preserved; four examples added. Write permission disabled again after testing.

### Shared HA connection and readiness · 0.1.152 {#shared-ha}

The app maintains one shared HA WebSocket even without running projects. JavaScript, TypeScript, Blocks JS, function plans and the sensor-state bridge share states and readiness checks. Projects connect after HA `RUNNING` and the complete initial snapshot. **When project starts** still additionally checks required entities; missing states, `unknown` and `unavailable` wait, while `off` and `0` are valid.

Projects remain isolated. Stopping a project does not close the shared connection. Reconnection refreshes states and subscriptions; unconfirmed commands are not automatically replayed. A successful project-start action is not run again.

Projects, IDs, folders, options, permissions and autostart selections are preserved. The sidebar status supports DE/EN/FR. Individual REST requests remain unchanged; native Blocks A automations still run in HA.

<!-- shared-ha-live-result -->
Verified in the final 0.1.153 build on .193 with HA 2026.12.2: shared HA readiness without running projects and after rebuilding the app. Local multi-process, startup, permission and reconnect tests passed; existing projects, options and autostart selections preserved.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

### Sensor state and reliable project startup · 0.1.151

**Also verified on .193 with HA Core 2026.12.0:** updated after a fresh full backup; core reports RUNNING. STATE_OUT writes 33.25 W with preserved attributes, HA_READY is true, and PROJECT_START initializes -1 to 33.25 after an app restart. All 81 existing projects, folders and options unchanged; example then stopped with autostart disabled.

**Successfully verified on .193 (2026-12-04):** actual sensor values `0.5` and `33.25 W`, preserved attributes, `HA_READY = true` and a single start pulse. An app restart automatically initialized the value from `-1` to `33.25`. All 81 existing projects, folders and options unchanged. DE/EN/FR checked; own example stopped with autostart disabled. 262 Node and 18 server tests passed.

**STATE_OUT → Sensor state** writes decimals such as `0.5` and `33.25` directly to existing sensors while preserving attributes. New **HA_READY** and **PROJECT_START** function blocks, optional **EN** input and ordered, confirmed writes. Blocks JS waits for HA `RUNNING` and required states before initialization. Existing plans and permissions are preserved.

[STATE_OUT / HA_READY / PROJECT_START](./user-guide/function-plan#sensorzustand-start) · [ZIP / Changelog 0.1.151](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.151).

### ioBroker import and data point tree · 0.1.150

Since **0.1.150**, Blocks JS accepts workspace XML, individual exported blocks, JavaScript files containing embedded Blockly data and ioBroker script-object JSON, including arrays and maps keyed by `script.js.*`. Explicitly select one script when several Blockly scripts are present. Limit: 1 MB and 100 scripts per file. Plain JavaScript is never executed or converted to blocks; ZIP archives are not imported.

**Successfully verified on .193 (2026-12-02):** helper created with 33.25, all references mapped together, HA selection and one-step undo verified. Actual runtime executes only the active debug block. Mappings and disabled blocks survive reload. All 80 existing projects, folders and options unchanged; own example stopped without autostart. 255 Node and 18 server tests passed.

[Guide](./user-guide/blocks-js#import-datenpunktbaum) · [ZIP / Changelog 0.1.150](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.150).

### Project variables and functions · 0.1.149

**Successfully verified on .193 (2026-12-02):** 33.25 restored after an actual app restart, volatile variable reset to 0. Correct named function call and native HA/Jinja expressions. All 79 existing projects, folders and options unchanged; own example stopped without autostart. 239 Node and 18 server tests passed. No device actions or HA state writes.

**Variables → Load / define project variable, save, read.** Names such as `counter`: at most 48 ASCII characters, starting with a lowercase letter. Ordinary Blockly variables are not persisted automatically.

[DE/EN/FR](./user-guide/blocks-js#projektvariablen-funktionen) · [234 Blocks JS / 193 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.149](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.149).

### Entity lists and colour temperature · 0.1.148

**Successfully verified on .193 (2026-12-02):** 222 Node and 18 server tests, actual JS/Blocks JS runs, HA area/device/label selection dialogs and native Blocks A/Jinja results. Full backup beforehand; unchanged options and existing projects preserved. Own examples stopped with autostart disabled. No device actions or sensor writes.

Since **0.1.148**: **Lists → Entity list from area / device / label**. Choose an ID through the HA picker. Domain empty = all; examples: `light`, `sensor`, `switch`. Sorted unique IDs; no matches = `[]`. Membership is queried when reached; use a trigger for subsequent changes. Labels mean directly labelled entities only (`label_entities`), without inherited device/area labels.

[DE/EN/FR](./user-guide/blocks-js#listen-farbtemperatur) · [231 Blocks JS / 185 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.148](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.148).

HA Logic Studio Pro is a standalone Home Assistant app in the shared UGSo repository. It builds on Logic Studio and draws on experience with ioBroker.

**Available features**

- **Function block diagram:** Connect blocks, display signals at the inputs, and simulate the diagram. Execution on the HA server can respond to changes or run on a fixed cycle.
- **Rules and Blocks A:** Build automations visually and export them as HA YAML.
- **Blocks JS, JavaScript, and TypeScript:** Edit logic, test it with simulated values, and run it on the HA server.
- **HA YAML:** Edit, validate, and export automations and scripts.
- **Project management:** Store projects and folders on the server for each HA user.
- **Language selection:** The editors are available in German, English, and French.

### HA Logic Studio Pro 0.1.121–0.1.147

#### Text templates with named values · 0.1.147 {#textvorlagen}

**Text → Text template** adds named placeholders to **Blocks A and Blocks JS**. Example: `Power is {power} W` with 33.25. Add and reorder inputs through the gear; each name stays with its value. Repeated placeholders, zero, false, empty values and literal braces are supported. Missing names stay visible; template text never executes as code. JS/TS: `ha.templateText(text, values)`. Blocks A exports native HA/Jinja expressions without an extra integration. Existing projects and permissions are preserved.

**209 Node / 18 Server: OK.**

[DE/EN/FR](./user-guide/blocks-js#textvorlagen) · [226 Blocks JS / 180 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.147](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.147).

**Verified on .193, 2 December 2026:** Updated after full HA and app/options backups. Actual JS and Blocks JS runs confirm 33.25, on, false, null, repeated/missing placeholders and literal braces. Native gear opened with three inputs; names and values retained after save/reload. Native Blocks A output rendered successfully through HA/Jinja. All 73 previous projects and options preserved; own examples stopped, without autostart. No device actions or HA state writes. 209 Node and 18 server tests and GitHub checks including Docker build passed.

#### Calculate measurements · 0.1.146 {#messwerte}

**Math** offers **Moving average**, **Counter difference**, **Energy from power · kWh** and **Reset calculation series**. Named series remain independent. Average uses the last 1–1000 valid samples; a falling counter returns 0, the new reading or a negative difference, depending on mode. Energy integrates W over actual elapsed time with the left or trapezoidal method and an adjustable maximum gap.

For Blocks JS and JS/TS: `ha.movingAverage`, `ha.counterDelta`, `ha.energyFromPower`, `ha.resetCalculation`. Invalid samples return `null`; energy never bridges invalid measurements, long gaps or HA disconnects. Invoke through a trigger or timer; no persistence, automatic sensor creation or HA statistics. At most 32 series per project run; reset before changing options. Blocks A remains native.

**Verified:** 198 Node and 18 server tests, actual generator, QuickJS JS/TS, valid/invalid samples, time gaps, decrease modes, configuration limits and energy baseline after HA reconnect passed. GitHub checks including Docker build passed. **On .193, 2 December 2026:** After full HA and app/options backups, averages 10/15/20/30, counter decreases 0/2/−103, left 1 kWh and trapezoidal 1.5 kWh, invalid sample, reset and the actual runtime clock confirmed. Existing HA test readings 1.25/2.25 yield 1.75 without writes. Actual Blocks JS runtime confirms all four blocks and energy over one second. Names, methods, sign mode and 12.125 s gap retained after reload. All 71 previous projects and options unchanged; two new examples stopped, without autostart. No device action executed.

[DE/EN/FR](./user-guide/blocks-js#messwerte) · [225 Blocks JS / 179 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.146](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.146).

#### Sequential entity lists · 0.1.145 {#entitaetenliste}

Blocks JS: **Loops → Process entities sequentially**. Select 1–100 targets through HA search. Duplicate IDs run once in selected order. The list is a snapshot; later additions are excluded.

Connect actions inside **for each entity**. **Current list entity** provides the ID, for example as the target of **Actions → HA action with entity value**. Optional data is an object, e.g. `{brightness: 80}` for `light.turn_on`. The domain and service must match the target. WRITE remains required; actual read blocks require READ. The loop itself reads no states.

**Pause between entries**: 0–3600 seconds, including decimals. Only between entries, never before the first or after the last. Each action and error branch is awaited; blocks after the loop run when it finishes. **On error** runs first and **List error · text** supplies the message there. **stop** is the default; **continue** proceeds after the error branch and pause. An error in the error branch always aborts. No retry or automatic restart after reconnect. Aborting cannot undo an action already submitted to HA.

The new **HA action with entity value** returns rejections to the error branch. Existing blocks retain their error policies; fatal runtime errors may stop the entire project. Context values belong to the nearest enclosing sequence; error text is restricted to its error branch. At most four active, including nested, sequences. No persistence across project/app restarts. Blocks A keeps native HA repeats.

JS/TS: `await ha.forEachEntity(ids, async (id, index) => { await ha.callEntityAction('light.turn_on', id); }, {pauseMs: 250, errorMode: 'continue', onError: async (error, id, index) => log(id + ': ' + error)})`.

Index starts at 1; result `{processed, failed}` counts successful and failed entries.

**Verified:** 180 Node and 18 server tests, actual generator, QuickJS JS/TS, ordering, pause, error branches, permissions, disconnect and DE/EN/FR save/load passed. GitHub checks including Docker build passed. **On .193, 2 December 2026:** After full HA and separate app/options backups, own sensors set to 1.25/2.25; pause at least 250 ms, duplicate once, continuation and default stop confirmed. Actual Blocks JS runtime with HA multiselection confirms both error branches and completion; stop mode never reaches the second target. Selection, pause and mode retained after reload. All 69 previous projects and options unchanged; two new examples stopped, without autostart. No device action executed.

[221 Blocks JS / 179 Blocks A](./block-catalog) · [ZIP / Changelog 0.1.145](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.145).

#### Check multiple entities · 0.1.144 {#entitaetengruppe}

**Blocks JS → Logic → Check entities**: select multiple entities using HA search and apply the selection. Choose **all**, **at least one** or **none**, then enter exact state text such as `on`, `off` or `halb`. The result is true/false and fits an if block. For two targets: both `on` → all is true; only one `on` → at least one is true; both `off` → none is true.

1–100 entities; duplicate IDs are merged. Empty/invalid selections are rejected. If any selected entity is missing or `unknown`/`unavailable`, **all three modes return false**, including none. READ required for every target. Read-only, no device action or new permission. Checks when reached; use a trigger for subsequent changes. State text `on`/`off` is not converted into true/false here; comparisons are case-sensitive.

JS/TS: `ha.entitiesMatch(['switch.a', 'switch.b'], 'on', 'all')`. Modes: `all` (default), `any`, `none`. Blocks A retains native state conditions with AND/OR/NOT; the new block belongs to Blocks JS. **166 Node and 18 server tests** passed, including actual generator, QuickJS JS/TS, READ checks for every target and DE/EN/FR save/load. [Block catalog](./block-catalog) with 217 Blocks JS and 179 Blocks A · [ZIP / changelog 0.1.144](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.144).

**Verified on .193, 2 December 2026:** Updated after full HA and separate app/options backups. Actual Blocks JS runtime with two own virtual sensors: all/any/none for on/off returns `false / true / false`. JavaScript verifies both on, both halb and unknown. HA multiselection and mode retained after save/reload. All 67 previous projects and options unchanged; two new examples stopped, without autostart. No device actions.

#### 0.1.143 · JSON paths and illustrated block catalog {#json-pfad}

**Blocks JS → Object → Read JSON path** reads nested keys and list indices, such as `daten.solar.leistung` or `devices[0].value`. Missing paths return the connected fallback. Existing `0`, `false`, empty text and `null` are preserved. JS/TS: `ha.jsonPath(data, 'devices[0].value', 0)`. No code evaluation; Blocks A retains native object/Jinja blocks.

The dedicated **[Block catalog](./block-catalog)** documentation menu entry now contains **216 Blocks JS and 179 Blocks A entries**, in categorized image/function tables in DE/EN/FR. Images open at original size. Descriptions for action data, time boundaries, Jinja and native HA actions were refined. **158 Node and 18 server tests** passed. Projects and permissions are preserved; proposals 9–16 remain open separately.

[Using JSON paths](./user-guide/blocks-js#json-pfad) · [ZIP / Changelog 0.1.143](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.143)

**Verified on .193, 2 December 2026:** Updated after HA and separate app/options backups. Simulation and actual JavaScript runtime return `[33.25,0.5,99,0,false,"",null]`. New block image and description present in the HA catalog. All 66 previous projects and options unchanged; own example saved, stopped and without autostart. No HA entities read or changed. Blockly generator and JS/TS tested locally; GitHub Docker build passed.

#### 0.1.142 · Block catalog {#bausteinuebersicht}

The dedicated **Block catalog** entry beside the project list opens a reference for **215 Blocks JS and 179 Blocks A blocks**. Choose a category or search by name, function and block ID. Each entry shows a current, enlargeable Blockly image, function description, value/statement type and gear hint where applicable. Import/compatibility blocks form a separate category. DE/EN/FR are directly selectable.

The reference uses safe example data, without reading HA entities or executing actions. The editor stays mounted, preserving unsaved drafts. Locally: **150 Node and 18 server tests**, all **394 images** loaded successfully in the browser.

[Using the catalog](./user-guide/blocks-js#bausteinuebersicht) · [ZIP / Changelog 0.1.142](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.142)

**Verified on .193, 1 December 2026:** Updated from the published ZIP after HA and separate app/options backups. All 394 images loaded through HA ingress; search, categories, language switching and enlargement passed. Unsaved test draft preserved, then discarded. All 66 saved projects and app options unchanged, app running. GitHub checks including Docker build passed.

#### 0.1.141 · Project data, responses and calendars {#projekt-daten-antworten-kalender}

Eight new Blocks JS additions and matching JS/TS APIs: virtual data points with name, type, unit, initial value and persistence; Companion notifications with one to three response branches configured through a gear; read-only calendar queries with time/title filters. Existing projects and permissions are preserved. Blocks A retains native HA features.

141 Node tests and 18 server tests passed, including real QuickJS execution, restored decimal values, response correlation, gear reordering with connected actions and calendar filtering.

**Verified on .193:** After backup on 1 December 2026, version 0.1.141 passed checks for data points 33.25, true and “halb”, restoring 33.25 after an app restart instead of initial 0.5, two calendar events and one title-filter match. Notification errors are handled and execution continues. No Companion service exists there; phone delivery/clicks were not live-tested. Options and all saved projects are preserved. New example stopped, autostart disabled.

The dedicated block catalog is available since 0.1.142.

[Complete guide and limitations](./user-guide/blocks-js#projekt-daten-antworten-kalender) · [ZIP / Changelog 0.1.141](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.141)

#### 0.1.140 · State tools {#zustandswerkzeuge}

Blocks JS and JS/TS provide **Run action and await state**, an on/off check with a separate unknown branch, hold-time and hysteresis threshold triggers, plus named debounce, throttle and time-filter cancellation. Action and feedback entities can be selected separately. No automatic retry or new permissions. Existing projects and autostart are preserved; Blocks A retains native HA functionality.

**Locally verified:** 121 Node tests and 17 server tests passed, including real QuickJS execution with isolated HA communication, permissions, timeout, reconnection, nested procedures and DE/EN/FR save/load.

**Verified on .193:** Version 0.1.140 passed controlled tests after backup on 1 December 2026: action confirmation, timeout, error without stopping the project, on/off/unknown, stable state, hysteresis and debounce/throttle/cancel. Only virtual test entities were used; their states and attributes were restored afterwards. App options are unchanged and all 64 existing projects preserved. New examples remain stopped with autostart disabled.

[Guide with timing rules, limits and all blocks](./user-guide/blocks-js#zustandswerkzeuge) · [ZIP / Changelog 0.1.140](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.140)

#### 0.1.139 · When project starts {#beim-projektstart}

**Practical test and entity values · 1 December 2026**

The user successfully tested **When project starts** in the “teich fake” project: the current switch value is evaluated at startup and the associated sensors receive the intended values. In the shown setup, the pump check sets `150` for true and `0` for false; the lamp check sets `16` or `0`, respectively. The user confirmed that it works correctly. This is a user-reported practical test, not an additional automated test.

Home Assistant reports switch states as `on` and `off`. The Blocks JS blocks expose them differently:

| Block | Switch on | Switch off | Matching comparison |
| --- | --- | --- | --- |
| **Value of entity** | `true` | `false` | true / false |
| **State of entity** | `"on"` | `"off"` | text on / off |

Logic Studio performs the conversion; the entity itself is unchanged. “Convert to boolean” is unnecessary for this switch value but may remain. Do not compare a boolean value with the text `on` or `off`. This mapping applies to these switch states, not to all sensor values.

Place initialization checks and actions inside **When project starts**. After editing, **Save → Stop → Play**. **Run when the app starts** enables saved app autostart. Use a separate change trigger for later switch changes. Debug inside a branch runs only when its condition matches; debug after the complete If/Else block reads after the confirmed sensor write.

[GitHub · ZIP · Changelog 0.1.139](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.139)

**Controlled test on .193:** On 1 December 2026, after backup, version 0.1.139 passed checks for initialization once, sensor value `33.25` before debug, later value changes without reinitialization, editor reload, Stop/Play and app restart with saved autostart. Afterwards the test sensor and its attributes were restored, the example stopped and its autostart disabled. Existing projects and app options were preserved. 94 Node tests and 17 server tests passed. Blocks A: YAML output checked; no actual HA startup for this test.

#### 0.1.138 · Start Blocks JS after an app restart {#blocks-js-autostart}

**Blocks JS autostart from 0.1.138:** In the desired project, enable **Run when the app starts** and **Save**. After an app restart or update, the app regenerates the saved Blockly workspace without an open browser and starts it with the existing runtime permissions. Play alone does not set this option. Existing projects without the saved option remain off; function-plan, JS and TS autostart is preserved. 105 local tests passed, including persisted autostart and a new server instance with an intercepted runtime start. No live HA test of 0.1.138.

[GitHub · ZIP · Changelog 0.1.138](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.138)

#### 0.1.137 · Dotted grid and mouse wheel {#punkteraster-mausrad}

Blocks A and Blocks JS show a dotted grid without forced snapping. The wheel pans, Shift + wheel pans horizontally, and Ctrl + wheel zooms. Zoom buttons and pinch are also available. Saved block positions, projects and permissions are preserved. 101 automated tests passed; both grids, wheel panning and zoom were checked locally in Chrome. No live HA test of 0.1.137; the following .193 test evidence applies to 0.1.136.

[GitHub · ZIP · Changelog 0.1.137](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.137)

#### 0.1.136 · State branches and confirmed execution order {#zustandstrigger-reihenfolge}

**New Blocks JS trigger “When entity value changes”:** Select one entity and evaluate its **State** or an **Attribute**. Edit the default on/off branches. Use the gear editor for additional state branches and optional **else**. Each branch accepts **Text** (`half`, `open`, `closed`) or a **Number** (`50` for `current_position`). Duplicate values prevent startup. A branch runs when the value changes to its target; the initial project state does not trigger it.

**Corrected Blocks JS order:** Write sensor → HA confirmation → following read/debug step with the confirmed sensor value. Both JS sensor blocks and outputs inside Blockly procedures wait for completion. Normal HA outputs wait for request acceptance; this does not confirm a physical device movement. Timers and explicitly asynchronous callback blocks remain separate continuations. Blocks A YAML retains its native event bridge.

**Editor and log:** Clicking away or pressing Tab commits fields without Enter. A warning about previous runtime code points to **Save → Restart runtime**. The comparison dropdown includes on/off strings beside real true/false values. **Clear log** removes the current project's messages, including persisted runtime lines, without stopping its process. Old polling responses cannot restore cleared lines; new messages are retained.

**Verified locally:** 85 Node tests and 14 server tests (99 total), 289 registered blocks and 52 direct entity fields. The complete user export runs in the real QuickJS runner with locally mocked, delayed HA responses: `on → 1.5`, `off → 0`, each followed by correct debug values. Write failures, focus changes, gear branches, custom values, attributes, DE/EN/FR serialization and log clearing checked. Existing projects, options and permissions retained.

**Live verified on 28 November 2026:** After a full backup, the published 0.1.136 package ran successfully on Home Assistant 2026.11.3 (.193, port 80): `on → 1.5`, `off → 0`, each immediately followed by the new sensor value in debug output. Input `33.25` without Enter, saving/reloading, the previous-runtime-code warning and clearing the log while the script kept running were confirmed. Attribute branches for number `50`, text `halb` and the fallback (`25`) worked. Test values and attributes were restored; existing projects, options and permissions were preserved. The two new examples remain saved and stopped. The live test covers Blocks JS and the shared Studio UI, not a new Blocks A or physical device test.

[GitHub · ZIP · Changelog 0.1.136](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.136) · [Blocks JS](./user-guide/blocks-js#zustandstrigger-reihenfolge)

#### 0.1.135 · Entity selection and compact triggers {#entitaetsauswahl-kompakte-trigger}

**“If entities … changed”** now offers HA-style multi-selection. Search by name or ID, select or deselect entities and choose **Apply**. Existing comma/whitespace-separated lists remain compatible.

The three Blocks JS triggers for a single entity, multiple entities and attributes use compact vertical rows inspired by ioBroker: heading, entity selection and change condition. Long entity captions are shortened only visually; complete IDs, conditions, connections and saved projects are retained. The ioBroker acknowledgement filter is not added as a non-functional option because HA state events do not implement the ioBroker ack model.

**Checked locally:** 285 registered blocks and all 51 direct entity fields in Blocks A/JS. 68 Node tests and 12 server tests passed, including searching, multi-selection, deselection, applying, cancelling, save/load, generated code and trigger layout in DE/EN/FR. No HA live test for 0.1.135. Runtime permissions are unchanged.

[GitHub · ZIP · Changelog 0.1.135](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.135) · [Blocks JS](./user-guide/blocks-js#entitaetsauswahl-kompakte-trigger)

#### 0.1.134 · Set sensor state · Decimal number {#sensor-dezimalzahl}

**System** in Blocks A and Blocks JS now also includes **Set sensor state · Decimal number**. Select an existing sensor and enter `0.5` or `33.25` in the direct number field. Use a decimal point. The default is `0.5`; fractional values are retained without rounding. The existing value-input block remains available.

Both variants use the same WRITE permission and retain sensor attributes. Blocks JS generates, for example, `ha.setSensorState("sensor.example", 33.25)`. Blocks A generates the native `logic_studio_set_sensor_state` event with numeric `state: 33.25`; the Studio app must be running. The action sets a state without creating a persistent sensor. The owning integration can overwrite it.

**Verified successfully:** 60 Node tests and 12 server tests. After backup on Home Assistant 2026.11.3, Blocks JS wrote exactly **0.5 W** and **33.25 W**. Blocks A YAML contained both values as numbers; its event data was executed through the bridge and the HA states were confirmed. Both number fields retained `33.25` after saving and reloading. Attributes, projects and user permissions were preserved. The original sensor value was restored; two saved examples remain stopped. No startup automation was enabled.

[GitHub · ZIP · Changelog 0.1.134](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.134) · [Blocks A](./user-guide/blocks-a#sensor-dezimalzahl) · [Blocks JS](./user-guide/blocks-js#sensor-dezimalzahl)


#### 0.1.133 · Sensor states and new function plans {#sensorzustand-funktionsplan}

**System → Set sensor state** is available in Blocks A and Blocks JS. Select an existing `sensor.*` and connect a number, text or calculation block. HA-style selection shows sensor names, IDs and states. Units, device class and other attributes are retained. The sensor requires WRITE permission; READ alone is insufficient.

Blocks JS uses `ha.setSensorState("sensor.example", 42)`. Blocks A exports the native HA event `logic_studio_set_sensor_state` with `entity_id` and `state`. The **running Studio app** receives it and checks the same WRITE permission. This internal input does not require general EVENT permission. Without the app, the write request is not processed. Bridge errors appear in the app log; firing the event alone is not confirmation of a successful write.

This behaves like **Developer Tools → States**: no device is controlled and no persistent sensor is created. An integration or an HA restart may replace the value. JS test runs simulate writes; YAML previews perform no writes.

**New project → Function plan** now requests a name and folder every time. Multiple independent plans can be created, each starting empty. Existing plans, folders and settings are preserved. Cancelling creates no project.

**Verified:** 50 Node tests and 12 server tests. After backup on Home Assistant 2026.11.3, Blocks JS wrote 40 + 2 as **42 W**; the event data generated by Blocks A set **43 W** through the bridge. Attributes were retained. A write was rejected after revoking WRITE permission. Two new plans remained separate after reloading and the existing plan was preserved. Original permissions were restored. Block labels were checked in DE/EN/FR.

[GitHub release 0.1.133 with ZIP and changelog](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.133) · [Blocks A](./user-guide/blocks-a#sensorzustand-setzen) · [Blocks JS](./user-guide/blocks-js#sensorzustand-setzen) · [New function plans](./user-guide/function-plan#neue-funktionsplaene)

#### 0.1.132 · Four separate runtime permissions {#runtime-alle-freigaben}

Under **Settings → Apps → HA Logic Studio Pro → Configuration**, there is a separate “All” checkbox for **READ**, **WRITE**, **EVENT** and **TOPICS**. Labels are available in DE/EN/FR.

| Checkbox | Associated list | Effect when on |
| --- | --- | --- |
| `runtime_read_all` · READ | `runtime_read_entities` | Read all valid HA entity IDs, including new entities. |
| `runtime_write_all` · WRITE | `runtime_write_entities` | Allow all target IDs for supported runtime actions. |
| `runtime_events_all` · EVENT | `runtime_events` | Allow all supported event types; the script still subscribes to specific names. |
| `runtime_mqtt_all` · TOPICS | `runtime_mqtt_topics` | Allow publishing to all concrete MQTT topics. |

All checkboxes are **off** by default. When **on**, only the associated list is ignored; its entries stay stored and apply again when switched **off**. The standard HA form still lets you edit these lists and does not automatically grey them out. READ, WRITE, EVENT and TOPICS are configured independently.

For a sensor reporting “HA input not allowed”, enabling **READ** is sufficient. After saving, restart the affected project and, if necessary, the app. WRITE alone does not enable general read access. ID/action validation, concrete MQTT topics without `+`/`#` and the existing `logic_studio_*` restriction for sent events remain in place.

**Since 0.1.131:** All seven editors and import mappings share one HA-style entity picker: search as you type, icon, name, area/device, ID, state, keyboard navigation and more results. Attributes, output modes, multiple selections and expandable manual entry remain available.

**Local verification:** 41 Node tests and ten server tests, including independent permissions, preserved lists, new entities and reconnection. The entity picker was checked with artificial data in all seven editors in an isolated browser. No real device actions; a live HA test is still pending.

[HA Logic Studio Pro 0.1.132 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.132)

**0.1.130 · Preserve ioBroker adapter restart when importing**

In the test with an actual Blockly export on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the imported `control_instance` block preserved the **admin.0** adapter instance and the **Restart** action. The on-block hint lists `hassio.app_restart` for an HA app and `homeassistant.reload_config_entry` for an integration. Play blocked the placeholder and the test triggered no restart.

[HA Logic Studio Pro 0.1.130 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.130)

**0.1.129 · Existence check with a computed ioBroker ID**

In the Play test on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the imported `state_exists_var` block returned `true` for an existing HA entity and `false` for a mapped entity that did not exist. When a mapping was missing, the log reported the computed ioBroker ID. The mapping hint appeared on the block.

[HA Logic Studio Pro 0.1.129 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.129)

**0.1.128 · ioBroker expiration notice in Blocks JS**

For `control_ex` with `expire`, Blocks JS preserves the block and its inputs as a placeholder. ioBroker removes the stored state when it expires. An HA toggle helper retains its on/off state. In the Play test with an actual Blockly export on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the **notice appeared on the block**. Play was blocked and the helper stayed off.

[HA Logic Studio Pro 0.1.128 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.128)

**0.1.127 · Delayed control with a computed ioBroker ID**

Blocks JS imports `control_ex` in control mode with a computed ID, a boolean value and a computed delay. In the Play test with an actual ioBroker Blockly export on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the mapped HA toggle helper was still off after about four seconds and switched on after the computed **15-second** delay.

[HA Logic Studio Pro 0.1.127 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.127)

**0.1.126 · Delayed update with a computed ioBroker ID**

Blocks JS imports `control_ex` in update mode with a computed ID and delay. The ID is explicitly mapped to an HA helper. During the Play test with an actual ioBroker Blockly export on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the number helper changed from **0** to **42** after the computed delay of **15 seconds**.

[HA Logic Studio Pro 0.1.126 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.126)

**0.1.125 · ioBroker message with response in Blocks JS**

Blocks JS imports `sendto_custom` with named parameters and its response branch. During import, you can map an HA script action that returns data. In the Play test with an actual ioBroker Blockly export on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the parameters `left: 17` and `right: 25` produced **42**. The response branch read `result.total` and logged **42**.

[HA Logic Studio Pro 0.1.125 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.125)

**0.1.124 · Direct ioBroker binding in Blocks JS**

Blocks JS imports the ioBroker `direct` block with separate source and target mappings and the “only on change” option. In the Play test with an actual Blockly export on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), changing the source from **0** to **53** wrote **53** to the target helper. The target was then set to **7** as a control. Changing only a source attribute while its value stayed at **53** left the target at **7**.

[HA Logic Studio Pro 0.1.124 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.124)

**0.1.123 · Asynchronous value import in Blocks JS**

Blocks JS imports `get_value_async` with HA entity mapping and the response branch. The “Read value” block returns the selected value in that branch. In the Play test with an actual ioBroker Blockly export on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the script read and logged **52** and wrote **52** to a separately mapped HA number helper.

[HA Logic Studio Pro 0.1.123 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.123)

**0.1.122 · ioBroker data points as HA helpers**

Blocks JS imports `createState` along with the blocks that read and update the value. In the import dialog, you can map an existing HA helper, create a new helper, or map it later.

In the live test on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), Blocks JS created a number helper with an initial value of **17**. The script read **17**, wrote **42**, and read **42** again after a script restart. The actual ioBroker Blockly export produced the same workspace. It was used in Chrome to verify mapping to an existing helper.

[HA Logic Studio Pro 0.1.122 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.122)

**0.1.121 · Compact tabs and Save all**

Each tab combines the project name, a red square for unsaved changes, and a close button. A blue line marks the active tab.

In Chrome, **Save all** remained hidden with one modified tab. With two modified tabs, it appeared between **Save** and **Cancel**. Both changes were still present after clicking the button and reloading. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.121 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.121)

### HA Logic Studio Pro 0.1.101–0.1.120

**0.1.120 · Async object reads and Save all**

Blocks JS imports `get_object_async` with explicit mapping to an HA entity. In the Play test on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the response branch returned the display name **Logic Studio Runtime Test** through `common.name`.

**Save all** appears when multiple tabs are open. It saves the changes in all open projects together. A red square marks each tab with unsaved changes.

[HA Logic Studio Pro 0.1.120 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.120)

**0.1.119 · Importing the ioBroker selector**

Blocks JS imports the ioBroker `$()` selector as a list block. The original expression remains visible on the block. The HA entities explicitly mapped during import are saved as a fixed list. In the Play test on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the imported loop logged `input_boolean.logic_studio_runtime_test` and `input_number.ugso_rules_080_level` once each.

[HA Logic Studio Pro 0.1.119 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.119)

**0.1.118 · Importing ioBroker category members**

Blocks JS imports `get_enum_members` with “states only” enabled. During import, the category is mapped to a Home Assistant area or label. In the Play test on the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the imported loop logged both IDs from the HA label exactly once each. The log showed `input_boolean.logic_studio_runtime_test` and `input_number.ugso_rules_080_level`.

[HA Logic Studio Pro 0.1.118 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.118)

**0.1.117 · Importing the ioBroker category trigger**

When importing `onEnumMembers`, Blocks JS maps the category to a Home Assistant area or label and saves the resolved entities. On the [PC test system (64)](/en/collection/test-systems#testsystem-pc), a Blockly export was mapped to an HA label with two test helpers. The running script logged `input_boolean.logic_studio_runtime_test` with `true` and `input_number.ugso_rules_080_level` with `42.0`. A state change on `counter.ugso_rules_080_count` outside the label produced no output.

[HA Logic Studio Pro 0.1.117 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.117)

**0.1.116 · Importing the ioBroker log trigger**

Blocks JS imports `onLog` and its message text and log level blocks. A real ioBroker Blockly export was imported on the [PC test system (64)](/en/collection/test-systems#testsystem-pc). When `system_log_event` was fired manually in Home Assistant with `WARNING`, the running script logged the message and `warn`. The `ERROR` control event produced no output. To receive automatically generated log events, enable `system_log.fire_event` in Home Assistant and allow `system_log_event` under `runtime_events` in the app.

[HA Logic Studio Pro 0.1.116 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.116)

**0.1.115 · Guidance on the ioBroker file change trigger**

On the [PC test system (64)](/en/collection/test-systems#testsystem-pc), importing a real ioBroker Blockly export containing `onFile` preserved the file pattern `ugso-115-*.txt` and the filename block `onFile_data` in the callback. The note appeared in the import review and on the block itself. It explains how a Home Assistant automation with Folder Watcher reads the filename from `trigger.to_state.attributes.file`.

[HA Logic Studio Pro 0.1.115 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.115)

**0.1.114 · Guidance for the legacy ioBroker GET block**

On the [PC test system (64)](/en/collection/test-systems#testsystem-pc), importing a real ioBroker Blockly export containing `request` preserved the GET URL and the response branch with `result`. The note appeared in the import review and on the block itself. It explains how to switch to “HTTP GET · HA REST” and map `result`, `response.statusCode`, and `error` to the response blocks. The test verified the import and the note.

[HA Logic Studio Pro 0.1.114 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.114)

**0.1.113 · Guidance on the ioBroker Read file block**

On the [PC test system (64)](/en/collection/test-systems#testsystem-pc), the native Home Assistant action `file.read_file` returned `data.probe = 42` for the JSON test file. Importing the real ioBroker Blockly export into Blocks JS preserved the filename and the nested `file_data` block in the callback. The note appeared in the import review and on the block itself. It explains how a Home Assistant script processes the contents through `response_variable` and `.data`.

[HA Logic Studio Pro 0.1.113 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.113)

**0.1.112 · Guidance on the ioBroker Write file block**

On the [PC test system (64)](/en/collection/test-systems#testsystem-pc), Blocks JS imported a real ioBroker Blockly export containing `file_write`. The placeholder retained the inputs for the storage object, filename and content. The note appeared in the import review and on the block itself. It explains how `notify.send_message` appends text to a configured file and when a dedicated service is needed to reproduce the original write behavior.

[HA Logic Studio Pro 0.1.112 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.112)

**0.1.111 · Guidance on the ioBroker response-to-file block**

On the [PC test system (64)](/en/collection/test-systems#testsystem-pc), importing a real ioBroker Blockly export preserved the filename `ugso-111-probe.txt`. The note appeared in the import review and on the block itself. It explains that `downloader.download_file` makes a separate GET request. Saving the response already received and reusing its file path requires a configured service. After the local rebuild, the Studio header in Chrome showed `0.1.111`.

[HA Logic Studio Pro 0.1.111 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.111)

**0.1.110 · Guidance for the HTTP arraybuffer response type**

Blocks JS retains the ioBroker Blockly export with `arraybuffer` as a labeled placeholder. In the Play control test with the HTTP block in text mode, Home Assistant returned the four bytes `00 41 C3 A9` as **three text characters**. `byteLength` was `null`. For `00 41 FF 80`, Home Assistant reported a decoding error and Blocks JS received no bytes. The block note explains how an endpoint can return binary data as **Base64 in JSON**. Response handling must be adapted accordingly. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

In the follow-up Play test on the PC test system (64), a JavaScript function in Blocks JS decoded the Base64 field in the JSON response into the bytes `00 41 FF 80`. The runtime log showed the byte sequence and the length `4`.

[HA Logic Studio Pro 0.1.110 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.110)

**0.1.109 · Handling invalid JSON responses**

In the live test via Play, both invalid JSON responses reached the error branch. When Home Assistant could not decode the response as JSON, the branch received a clear error and the HTTP status was `null`. When Blocks JS parsed the invalid response text itself, it reported “Invalid JSON response.” and kept **HTTP 200**. In the same run, the valid follow-up request returned **`42`** and the script kept running. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.109 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.109)

**0.1.108 · JSON HTTP response type in ioBroker imports**

Blocks JS imports the `json` response type and makes the response data available for direct field access. In the live test via Play, the original ioBroker Blockly export with JSON-to-object conversion and the adapted XML test variant with `TYPE=json` and direct field access both returned **`42`** for **`result.value`**. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.108 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.108)

**0.1.107 · Computed HTTP URLs in ioBroker imports**

Blocks JS preserves the ioBroker URL expression. The approved HA REST command defines the host and fixed URL prefix. Blocks JS passes the variable part as `url_suffix`. In the live GET test via Play, the endpoint received **`garten & 42`** as one query value and returned **HTTP 200**. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

In a follow-up **live POST test via Play** using an ioBroker Blockly export, the endpoint received the computed query value `garten & 42` and the JSON payload `{"probe":42}` in the same request. It returned **HTTP 200**. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.107 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.107)

**0.1.106 · Request headers in ioBroker POST imports**

Blocks JS preserves custom Content-Type values from ioBroker POST blocks. The imported value is shown in the block as a reference for the HA REST command. In the live Play test, the endpoint confirmed **`Content-Type: application/vnd.ugso+json`** and **`Accept: application/json`**. The POST returned HTTP 200 and delivered the JSON value `42`. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.106 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.106)

**0.1.105 · HTTP error handling in Blocks JS**

Blocks JS imports the ioBroker error block for HTTP requests. In two live runs via Play, the imported script first logged **HTTP 404**. On the second request, a **connection error** reached the error branch without an HTTP status. The runtime stayed active in both cases. In a further live test via Play, a slow test endpoint caused an **HTTP timeout**. The error branch ran with no HTTP status (`null`), and the script kept running. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.105 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.105)

**0.1.104 · HTTP response headers in Blocks JS**

Blocks JS imports ioBroker response headers. Header names are lowercased so a key such as `content-type` can be read. In the live Play test, the real GET request returned **`Content-Type: application/json`**. The imported script read the header and logged `application/json`. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.104 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.104)

**0.1.103 · HTTP POST import in Blocks JS**

Blocks JS imports ioBroker HTTP POST with its JSON payload, status check and response processing. In the live Play test, the temporary endpoint received `{"probe":42}` and returned **status 200**. The imported script read the JSON field `value` and logged **42**. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.103 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.103)

**0.1.102 · HTTP GET import in Blocks JS**

Blocks JS imports ioBroker HTTP GET with its status check and JSON processing. To run the block, assign it an allowed Home Assistant REST command. In the live test, the real HTTP request returned **status 200**. The imported script read the `value` field and logged **42**. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.102 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.102)

**0.1.101 · Guidance on the imported exec block**

The ioBroker test export contains a comparison of the current time with 12:00 as the input to `exec`. The test verified that guidance appeared both in the import review and on the Blockly placeholder itself. The comparison was preserved. The note explains how to connect it to “if” and place the intended HA action in “do”. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.101 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.101)

### HA Logic Studio Pro 0.1.81–0.1.100

**0.1.100 · Template condition in Rules**

Expert mode lets you add a Jinja condition. Rules exports it as a native Home Assistant template condition. In the live test, THEN switched the test helper on and ELSE switched it off again. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.100 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.100)

**0.1.99 · Structure validation for nested HA YAML branches**

The HA YAML editor marks structural errors in nested `choose` branches on the affected line. On the test system, the editor marked **line 10**. The blueprint export matched all 159 bytes, including the inputs and extension field. The JavaScript and TypeScript test runs both linked to **line 2**. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.99 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.99)

**0.1.98 · Runtime log retention**

Runtime logs are kept for up to **30 days** per project, with limits of **64 KiB** and **100 entries**. Cleanup also covers stopped projects. The live test removed a 31-day-old entry and reduced an oversized log file from **84,240 to 65,430 bytes**. The new runtime entry was still available in the stopped test project after the app restarted. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.98 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.98)

**0.1.97 · Blocks JS exchange and function block memory**

The entity ID view in Blocks JS also shows the original ioBroker ID of a selected imported block. The import hints were checked with the original `test33.xml` and `test33.js` exports. The selected update block and its connected value were imported into a separate draft from both JSON text and a file.

In the function block diagram, the saved plan retained counter `1` and latch `true` when it was started again after an app restart. Automated tests using the runtime runner cover a restart with an already active input and verify that rewiring the plan discards old values. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.97 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.97)

**0.1.96 · Rules groups and Blocks A target catalogs**

**Rules.** Nested AND, OR, and NOT groups can be combined with trigger IDs. In the live HA test, `first` ran THEN. An inner condition blocked `second`, so ELSE ran. The trace confirmed waiting for a state, the script parameter `42`, the notification, and the final event. The area and label selected the same test entity. To refresh the entity list after assignments change, select the area or label again.

**Blocks A.** The test area, test label, loopback test device, and test floor could each be selected. The generated HA YAML draft contained the corresponding IDs under `area_id`, `label_id`, `device_id`, and `floor_id`. The test objects were then removed. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.96 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.96)

**0.1.95 · Rules condition: Triggered by**

Triggers can have an optional **trigger ID**. The **Triggered by** condition references one of these IDs and exports as `condition: trigger` in HA YAML. In the live test, the HA event with trigger ID `first` ran the **THEN** branch. The event with `second` ran the **ELSE** branch. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.95 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.95)

**0.1.94 · Link HA YAML to an automation or script**

Use **Link HA entry** to associate a YAML project with an existing automation or script. After saving, the editor shows its status and last trigger time when available. On the PC test system (64), the test automation was disabled, enabled, and triggered with its conditions checked. The test script was started and stopped. Both links persisted after reloading. **Cancel** restored the saved link. [PC test system (64)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.94 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.94)

**0.1.93 · YAML round-trip export with blueprint instances**

YAML round-trip export preserves the original content, including additional fields, comments, YAML tags, the blueprint path and its inputs. On the PC test system (64), the hallway test file with additional nested fields and a blueprint instance were imported and exported again. SHA-256 comparison confirmed that both exports were byte-for-byte identical to their input files. Chrome left both files with a `.crdownload` suffix during the test.

[HA Logic Studio Pro 0.1.93 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.93)

**0.1.92 · Insert entities and actions at the YAML cursor**

Use **Insert entity** or **Insert HA action** to insert the chosen ID at the cursor. If text is selected, the ID replaces it. In the hallway automation test on the PC test system (64), `sun.sun` and `homeassistant.turn_off` were inserted exactly at the intended cursor positions. All three `choose` branches remained visible.

[HA Logic Studio Pro 0.1.92 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.92)

**0.1.91 · Home Assistant catalog checks in the YAML editor**

The YAML editor marks unknown entities, invalid target fields and action fields absent from the Home Assistant catalog directly in the code. The catalog check skips dynamic templates. In the hallway automation test on the PC test system (64), it flagged an unknown entity on **line 28** and an invalid `light.turn_on` field on **line 45**. Both test markers cleared after correction. All three `choose` branches remained visible.

[HA Logic Studio Pro 0.1.91 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.91)

**0.1.90 · HA YAML syntax highlighting and error markers**

The HA YAML editor shows syntax highlighting and line numbers. Errors are marked in the code and in the gutter. In the hallway automation test on the PC test system (64), the editor flagged an intentionally duplicated `mode` key on **line 79**. After correction, the marker disappeared and all three `choose` branches remained visible.

[HA Logic Studio Pro 0.1.90 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.90)

**0.1.89 · JSON import in HA YAML**

Use **Import JSON** to select a file or paste its contents. The validated configuration opens as a YAML draft. Choose **Save** to keep it.

On the PC test system (64), both `Flur.automation.json` from Logic Studio Pro and `flur test.flode.json` from FLODE were imported using the file picker. Both produced equivalent YAML and preserved all three `choose` branches for toggle, turn on and turn off.

[HA Logic Studio Pro 0.1.89 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.89)

**0.1.88 · Visual HA YAML preview**

The Choose card is centred between its branches and always shows the labelled ports. On the PC test system (64), the hallway automation showed **Option 1**, **Option 2**, **Option 3** and **Default**. All seven connections were visible, the cards did not overlap, and the YAML text remained unchanged when switching views.

[HA Logic Studio Pro 0.1.88 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.88)

**0.1.87 · React Flow**

The graphical HA YAML preview uses React Flow with a fine dot grid, compact cards, a minimap, zoom, panning and Fit view. Each `choose` card has a labelled output for every option and a default output. The graph is a read-only view. Make changes in the YAML editor.

All three outputs of the hallway automation were verified on the PC test system (64). Cards stayed separate with long entity IDs, and the YAML text matched the input after switching back to the editor.

[HA Logic Studio Pro 0.1.87 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.87)

**0.1.86 · Visual HA YAML preview**

The visual preview displays triggers, conditions, and actions as cards. For a `choose` action, it shows each branch with its conditions and actions.

On the PC test system (64-bit), the hallway automation showed all four triggers and all three `choose` branches. The two downloaded YAML files were byte-identical. Comparing them with the input confirmed that all fields were preserved, including trigger IDs, the device ID and event options, target entities, sun offsets, and `mode: restart`. [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.86 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.86)

**0.1.85 · Time windows and weekdays in Rules**

**Time window and weekdays** lets you combine a start time, an end time, and selected weekdays. You can also select weekdays alone. The export uses Home Assistant’s native `condition: time`.

In the live test, the automation ran only when both the time and the weekday matched. The test helpers stayed off outside the time window and on a nonmatching weekday. [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.85 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.85)

**0.1.84 · Home Assistant startup trigger in Rules**

The Rules palette and wizard offer **Home Assistant started**. The YAML export uses `trigger: homeassistant` with `event: start`.

In the live test, the automation turned on the test helper after Home Assistant Core restarted. [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.84 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.84)

**0.1.83 · MQTT triggers in Rules**

The Rules wizard offers **MQTT message** with a required topic and an optional payload filter. With no filter, any message on the topic triggers the automation.

In the live test, the automation ran exactly once when both the topic and payload matched. A wrong topic and a different payload produced no runs. The Home Assistant trace confirmed the counter action. [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.83 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.83)

**0.1.82**

The Rules wizard offers a **Time from helper** trigger. Select a Home Assistant `input_datetime` helper that includes a time. The YAML export uses `trigger: time` and sets `at` to the entity ID. Home Assistant picks up changes made to the helper’s time.

In the live test on the PC test system (64-bit), the helper time was changed from 17:27:27 to 17:27:56. The original time passed without a run. The Home Assistant trace confirms the automation ran at **17:27:56**. [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc)

[HA Logic Studio Pro 0.1.82 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.82)

**0.1.81**

The Rules wizard offers sunrise and sunset triggers. Enter the optional offset in minutes. Negative values trigger before the solar event and positive values trigger after it.

The YAML export was checked and validated in the installed version on the [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc). For 30 minutes before sunrise, it generated `event: sunrise` and `offset: -1800`. For 15 minutes after sunset, it generated `event: sunset` and `offset: 900`. The YAML offsets are in seconds.

[HA Logic Studio Pro 0.1.81 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.81)

### HA Logic Studio Pro 0.1.61–0.1.80

::: details Release history

**0.1.80**

The Rules wizard offers a **Numeric threshold** trigger with an above limit, a below limit, or both limits for a range. The attribute and minimum duration are optional. The YAML export uses Home Assistant’s native `numeric_state` trigger.

On the [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc), the installed Rules editor generated `above: 50` for a threshold of 50. In the live test of the exported YAML, the automation fired once at 51. The counter stayed at 1 at both 65 and 49. It reached 2 when the value crossed the threshold again at 52.

[HA Logic Studio Pro 0.1.80 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.80)

**0.1.79**

The Blocks JS import preview shows which Home Assistant entity each block needs or which code change is still required. Fixed ioBroker IDs can be mapped to HA entities directly in the preview.

Using the original `test33.xml` export on the [PC test system (64-bit)](/en/collection/test-systems#testsystem-pc), the state trigger was mapped to a sensor and the write block to a number helper. The test run simulated writes of `21` and `20`.

[HA Logic Studio Pro 0.1.79 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.79)

**0.1.78**

In **Global scripts**, JavaScript and TypeScript projects can select saved scripts from the folder of the same name. The dialog shows how to call named functions exposed with `export function`, such as `shared.script_43.twice(21)`.

On the [PC (64) test system](/en/collection/test-systems#testsystem-pc), one general JavaScript project and one general TypeScript project called the same global TypeScript function. Both returned `42` in the test run and in the runtime. TypeScript highlighted an argument with the wrong type on line 2. The selection persisted after reloading.

[HA Logic Studio Pro 0.1.78 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.78)

**0.1.77**

**Check types** checks the TypeScript source and the script API types. The editor highlights lines with errors. Clicking a line number in the log jumps to the original source. Test runs and the runtime check types before executing the script.

On the [PC (64) test system](/en/collection/test-systems#testsystem-pc), two deliberate type errors were highlighted on lines 2 and 3. After correction, the test run succeeded. Starting the faulty script in the runtime reported line 2.

[HA Logic Studio Pro 0.1.77 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.77)

**0.1.76**

In the JavaScript and TypeScript editors, typing `ha.` suggests script API methods. The list shows parameters and return types. The editor highlights the current parameter while you enter a call.

The Chrome test on the [PC (64) test system](/en/collection/test-systems#testsystem-pc) verified keyboard selection in both editors and the signatures for `ha.readState`, `ha.callAction` and `ha.pause`.

[HA Logic Studio Pro 0.1.76 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.76)

**0.1.75**

When a test run or runtime error can be traced to the source, the log shows the original JavaScript or TypeScript line. Clicking the line number jumps to it in the editor.

On the **PC (64) test system**, both execution modes reported the deliberate errors at **JavaScript line 3** and **TypeScript line 5**. The TypeScript line number was correct even though transpilation removed a type declaration.

[HA Logic Studio Pro 0.1.75 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.75)

**0.1.74**

Logic Studio Pro keeps the last 100 runtime log entries per user and project. On the PC (64) test system, an entry remained available with the same timestamp after an app restart. The script was stopped, and the entry did not appear in another project.

[HA Logic Studio Pro 0.1.74 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.74)

**0.1.73**

In the runtime test on the PC (64) test system with 0.1.72, the second trigger started before the first had finished. Both completed. A deliberate error stopped the affected script. The other script then successfully handled a third trigger.

After the local update to 0.1.73 on the PC (64) test system, the Home Assistant app page no longer displayed “Experimental”, and the Studio header no longer displayed “Internal test”. The three test projects were deleted.

[HA Logic Studio Pro 0.1.73 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.73)

**0.1.72**

Blocks JS imports ioBroker script messages with replies and computed target addresses. The preview identifies the receiver address and reply handling to review for each affected block.

On the PC (64) test system, one running Blocks JS script built the target address from two pieces of text. The second script logged receipt, and the sender executed its reply block. Both test projects were then deleted and the temporary permission for `logic_studio_script_message` was removed.

[HA Logic Studio Pro 0.1.72 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.72)

**0.1.71**

The Expert mode toggle in the project menu saves the preference for each Home Assistant user. It reveals advanced tools, including source and scripting API in JavaScript, import and code output in Blocks JS, and diagnostics and execution settings in function block diagrams. Save, Cancel, Test run and Play remain directly accessible in the editors that support them.

After a full backup on the PC (64) test system, the three editors were checked. The preference persisted after reloading. The original setting was then restored and confirmed after another reload.

[HA Logic Studio Pro 0.1.71 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.71)

**0.1.70**

Use the pencil icon in the project tree to rename a custom folder. After a full backup on the PC (64) test system, the project tree exports before renaming and after reloading showed the same folder ID, project assignments and order for both projects. The original folder name was restored and verified after another reload.

[HA Logic Studio Pro 0.1.70 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.70)

**0.1.69**

The Rules wizard follows language changes in the open editor. After a full backup on the PC (64) test system, the Chrome tablet viewport (820 × 1180 px) test verified that the title, steps and triggers followed **DE → EN → FR → DE**. Both the Studio interface and the Home Assistant app manager displayed **0.1.69**. The server now reads the displayed version from the package metadata.

[HA Logic Studio Pro 0.1.69 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.69)

**0.1.68**

The YAML export downloads the file directly from the editor. Two exports on the PC (64) test system produced two complete, byte-identical YAML files. Chrome flagged the second export as an **insecure download**. After the tester selected **Keep**, the second file was also complete in the Downloads folder.

[HA Logic Studio Pro 0.1.68 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.68)

**0.1.67**

Current public test release. Create a full backup and try the update on a test system first.

The imported “State exists?” and “Object ID” blocks retain their ioBroker IDs. Explicitly map each ID to a Home Assistant entity in its block. Blocks JS also finds embedded Blockly data in JavaScript files when other comments follow it.

The import preview’s **Required code changes** section explains how to replace unsupported blocks such as `exec`. After a full backup on the PC (64) test system, XML and JavaScript test files were imported and the new mapping fields were checked in the editor.

**Reconnection after a Core restart**

A full backup was created on the PC (64) test system before the test. After Home Assistant Core restarted, the runtime reconnected 31 seconds after the connection dropped. The same JavaScript run then received the test helper’s change from `off` to `on` and the custom HA event `logic_studio_runtime_test` with its test payload.

**Folder and script order after reloading**

After a full backup on the PC (64) test system, two test scripts were moved to a different folder by drag and drop. After saving the order and reloading Logic Studio Pro, both scripts were still in the destination folder in the saved order.

[HA Logic Studio Pro 0.1.67 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.67)

**0.1.66**

Enable **Save counters and latches** in the function block diagram and save the project. CTU, CTD, CTUD, RS and SR can restore their values after an app restart.

The Blocks JS import report lists calculated ioBroker IDs separately. Use the imported block’s **ID mapping (JSON)** field to map each possible ioBroker ID to a Home Assistant entity.

On the PC (64) test system, the CTU counter and RS latch retained `1` and `true` after an app restart.

In the live test on the PC (64) test system, the imported Blocks JS script calculated the ioBroker ID `zigbee.0.sensor`. It used **ID mapping (JSON)** to read the Home Assistant test helper `input_boolean.logic_studio_runtime_test`. Two runs started with **Play** logged `false` with the helper off and `true` with it on.

[HA Logic Studio Pro 0.1.66 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.66)

**0.1.65**

**Autostart, simulation and ioBroker import**

JavaScript, TypeScript and function block diagrams can run when the app starts. Enable **Run when the app starts** and save the project. The simulation supports breakpoints and single stepping. Automatic layout preserves pinned blocks. The Blocks JS ioBroker import preview lists unsupported blocks and fixed IDs to map.

On the PC (64) test system, the saved JavaScript test project started automatically after an app restart. A simulation breakpoint and single step were also checked, as was the ioBroker import preview with a fixed ID.

[HA Logic Studio Pro 0.1.65 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.65)

**Expanded Rules and live test on the PC (64) test system**

State triggers support from and to values, an attribute and a minimum duration. Conditions check states, attributes and numeric limits. THEN and ELSE support a Home Assistant action picker with JSON parameters and separate delay steps.

The editor and action picker were tested locally in the browser. After a full backup, the generated YAML ran directly in Home Assistant on the PC (64) test system. A brief pulse did not trigger a run. Holding the state for three seconds ran THEN. A change to the display name ran ELSE. Both traces confirmed a two-second delay and the expected text value. The test automation and both helpers were removed.

The new blocks export as HA YAML. Rules → JS reports when a block prevents conversion.

[HA Logic Studio Pro 0.1.62 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.62)

**YAML export and live test on the PC (64) test system**

The Rules exporter preserves states such as `on` and `off` as strings instead of YAML booleans. The corrected automation ran directly in Home Assistant on the PC (64) test system using test helpers.

| Trigger | Condition | Home Assistant trace result |
| --- | --- | --- |
| State change | OR matched | Both THEN actions |
| State change | AND did not match | Both ELSE actions |
| HA event | NOT matched | Both THEN actions |
| Time 20:26 | NOT did not match | Both ELSE actions |

A full backup was taken before testing. The test automation and all three helpers were removed afterwards.

[HA Logic Studio Pro 0.1.61 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.61)

:::

### HA Logic Studio Pro 0.1.41–0.1.60

::: details Release history

**Rules: compact palette and multiple triggers**

The editor has a compact icon list on the left. A rule can combine state changes, a daily time and Home Assistant events. Conditions support AND, OR and NOT. Both THEN and ELSE run multiple actions in the order shown.

On the PC (64) test system, an existing rule was tested with three triggers, two conditions and two actions per branch. The YAML preview showed the expected structure. In the Studio test run, all three simulated triggers ran both THEN actions when the OR condition was met. When the AND condition was not met, both ELSE actions ran in the configured order. No real devices were operated.

[HA Logic Studio Pro 0.1.60 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.60)

![Rules editor on the PC (64) test system with a compact palette and both action branches](/images/logic-studio/0.1.60-rules-test-193.png)

**Create rules with the wizard**

Select **Rules → Wizard**. It takes you through **Trigger → Conditions → Actions → Review**. A rule can react to a state change, a daily time in the HA time zone, or a Home Assistant event. Conditions and the ELSE branch are optional. Review shows the YAML preview. **Apply** transfers the draft to the editor; **Save** persists it. Existing rules can still be edited and opened as JavaScript or HA YAML.

[HA Logic Studio Pro 0.1.59 · GitHub / ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.59)

On 12 November 2026, all three triggers were tested directly in Home Assistant on the PC (64) test system. A state change from off to on, the daily trigger at 19:38 (HA local time), and the `rules_live_0159_event` event each switched the test output on. A full backup was created before testing. The three test automations and both test helpers were removed afterward.

![Home Assistant shows the last run of all three Rules test automations and the test output switched on](/images/logic-studio/0.1.59-rules-live-test-193.png)

**Changes since 0.1.12**

- **Project tree and editors:** Projects and folders are stored on the server per HA user. Existing browser projects can be migrated on first launch from the original browser. JavaScript and TypeScript have syntax highlighting, line numbers and their own toolbars. The project picker, tree and filters use matching icons and colors. Blocks A and Blocks JS have separate filters. The automatic project pane width can still be adjusted with the handle.
- **Blocks A and Blocks JS:** Blocks A uses the bundled Blocks for HA catalog. Blocks JS has its own JavaScript palette. Blocks A exports HA automations as YAML. Blocks JS generates JavaScript for the test run and runtime. Unrecognized ioBroker blocks are retained as placeholders and prevent code generation until replaced. Map ioBroker object IDs to Home Assistant entity IDs.
- **Function block diagram:** Simulation, one-second step and reset have icons in the top toolbar. Output format and preview sit on the right. Connections can be moved to another target input, and signal values appear at the input.
- **Server runtime:** Play starts JavaScript, transpiled TypeScript or Blocks JS on the HA server. Stop and restart are available in the editor. Runtime status and logs remain available across browsers. The separate **test run** uses simulated states and events. HA YAML scripts and automations can be exported and run in Home Assistant after import.

**Configure the live runtime**

Under **Settings → Apps → HA Logic Studio Pro → Configuration**, add the required entries, save and restart the app. The lists start empty. Example for a dedicated test helper:

```yaml
runtime_read_all: false
runtime_read_entities: []
runtime_write_all: false
runtime_write_entities:
  - input_boolean.logic_studio_runtime_test
runtime_events_all: false
runtime_events:
  - logic_studio_runtime_test
runtime_mqtt_all: false
runtime_mqtt_topics: []
```

Write access also allows reads. `ha.readState` and `ha.readAttribute` return the latest values confirmed by HA. `ha.onState`, `ha.onAttribute` and `ha.onEvent` respond to authorized changes and events. `ha.callAction` supports switching, setting number, text and select helpers, and pressing buttons on a single authorized target. `ha.schedule` handles time patterns and fixed times with optional weekdays in the HA time zone.

Scripts need to be started again after an app restart. On connection loss or a rejected action, the runtime stops the script and logs the error. Astronomical triggers and automatic reconnection are pending.

**Verified on the PC (64) test system with HA 2026.11.1:** The runtime read a helper state and attribute, turned the helper on with a schedule and turned it off in response to a real HA event. Both state changes were reported. An imported Blocks JS schedule ran every two seconds. Earlier tests verified start, stop, restart and continued execution after leaving Studio with JavaScript and TypeScript.

**Control scripts and automations**

Under **Blocks JS → System**, use **Select script or automation** to choose a Home Assistant entity and connect the block to **Control**. You can start or stop scripts and enable, disable, or trigger automations once. **Check conditions** is enabled by default when triggering an automation. Turn it off to skip the conditions. For live execution, allow the target entity in `runtime_write_entities`.

[HA Logic Studio Pro 0.1.58 · GitHub and ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.58)

**Functions and ioBroker import**

**Blocks JS → Functions** offers two JavaScript function blocks, one with a return value and one without. Use the gear icon to set parameters and **…** to edit the code. After you add a definition, its call block appears in the palette.

ioBroker import preserves definitions, calls, parameters, and JavaScript code. Adapt ioBroker-specific API calls to the HA runtime and explicitly map imported object IDs to HA entities.

**Query history**

Use **Blocks JS → Sendto → Query history** to read states recorded by HA Recorder. If you omit the time range, the query uses the current day in the HA time zone. The result block returns timestamped values. ioBroker import preserves the time range, aggregation, interval, and count.

[HA Logic Studio Pro 0.1.57 · GitHub and ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.57)

:::

### HA Logic Studio Pro 0.1.21–0.1.40

::: details Release history

**0.1.29 · Manual saving and block editors**

All editors save changes through **Save**. **Cancel** restores the last saved version or discards a new project. Unsaved changes disable **Play** and **Restart**. Running scripts can still be stopped. Blocks A opens the entity picker directly from the block field. Blocks JS has an ioBroker-inspired palette with HA entities, actions and triggers, without Jinja.

[Test update and ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.29)

**0.1.28 · Editor translations**

Version **0.1.28** adds translations for Rules, Blocks A, Blocks JS, JavaScript, TypeScript and HA YAML. The language setting also applies to the function block diagram. [Test update and ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.28)

Browser tests on the PC (64) test system covered the toolbars for function block diagrams, Rules, Blocks A, Blocks JS, JavaScript, TypeScript, HA automations and HA scripts in all three languages. The French code example dialog was also checked.

To install the Pro app, select **HA Logic Studio Pro** in the shared UGSo repository in the app store. For an existing GitHub installation, check for updates and select **HA Logic Studio Pro → Update**. Use **DE**, **EN** or **FR** at the top of the project pane to switch the editor language.

**0.1.26 · FBD Runtime**

Use **Play** to run a function block diagram on the HA server. **Automatic** responds to changes in authorized states and attributes; **Fixed cycle** evaluates the diagram every 100 to 60,000 ms. Simulation and YAML export are separate. **Save** commits the draft; **Cancel** restores the last saved version. The toolbar is available in DE/EN/FR.

On the PC (64) test system, starting in automatic mode turned the test helper on, and the 200 ms cycle turned it off again. Stop and discarding an unsaved change were also verified. Both modes were additionally tested locally with input changes.

[GitHub test update and ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.26) · [App in the shared repository](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/ha_logic_studio_pro)

:::

### HA Logic Studio Pro 0.1.1–0.1.20

::: details Release history

The first public test releases introduced the standalone app with function block diagrams, Home Assistant import and React Flow.

[HA Logic Studio Pro · GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases?q=ha-logic-studio-pro+0.1.&expanded=true)

:::

## Test installation from GitHub

[![Add repository to Home Assistant](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Frockbaer2007%2Fugso-ha-mqtt-addons)

1. Under **Settings → Apps → App store → Repositories**, add the URL below. If “UGSo HA Apps” is already configured, check for updates instead.
2. Select and install **UGSo Logic Studio**. Enable advanced mode in your HA profile if experimental apps are hidden.
3. Start it and open its web UI. Supports **HA OS/Supervised**, **amd64 and aarch64**. The first container build may take several minutes. This is not a HACS/Marketplace frontend package.

```text
https://github.com/rockbaer2007/ugso-ha-mqtt-addons
```

**Keep an existing local test installation:** GitHub and local apps have different repository IDs and separate data. Export your old plan using **Projekt** as JSON, then use **Öffnen** in the GitHub app. There is no automatic migration or uninstall. Each app retains its project and palette settings under `/data`.

**Update an existing GitHub app:** Back up first, check for updates in the app manager and choose **UGSo Logic Studio → Update**. Keep the app installed: `/data`, entity IDs and existing plans are preserved. Do not uninstall or switch app IDs. On the PC (64) test system, the original plan, favorites, recent blocks and collapsed categories remained intact after the update.

## Language, toolbar and documentation

Choose **Language → Deutsch / English / Français** in the header. Menus, block descriptions, entity picker and import/export dialogs switch without reloading. The choice is saved with browser/app preferences. **Custom names, entity IDs, values, port names and generated YAML/JavaScript code are not translated.**

**Documentation** on the right lists implemented keyboard shortcuts and, when a block is selected, its description and input/output ports. **Ctrl+Z / Ctrl+Y**: undo/redo; **Delete**: delete selection; **Esc**: cancel a connection/close a menu. Use Tab and Enter/Space to select and connect ports. Debugger commands from the ioBroker reference editor are not presented as implemented features.

The toolbar groups **Undo/redo → Project → Simulation → Output**. The three simulation buttons have equal dimensions and separate borders. The project menu also offers **New project** and **Load example**. Open entity selection using the icon **beside HA entity ID** in STATE_IN/STATE_OUT properties; the previous top entity button is removed.

![German documentation view on the PC (64) test system with the original plan intact](/images/logic-studio/0.1.12-193-de-documentation.png)

![English documentation view of the same plan on the PC (64) test system](/images/logic-studio/0.1.12-193-en-documentation.png)

![French documentation view of the same plan on the PC (64) test system](/images/logic-studio/0.1.12-193-fr-documentation.png)

## Two kinds of plan

| Plan | Purpose and output |
| --- | --- |
| Dataflow | Typed inputs/outputs, logic, math, selection, latches, edges, timers and counters. 33 implemented types; other reference types are marked templates. Export HA automation YAML, HA script YAML or a JavaScript function with a host interface. |
| Native HA flow | Import automations, scripts and blueprints as nested blocks. 53 additional HA types cover triggers, conditions, branches, loops, waits, variables and blueprint inputs. Export native HA YAML only. |

Dataflow simulation uses demo/snapshot values. Persistent blocks need the documented HA text helpers or a JavaScript memory host. Native HA flows are neither executed in the editor nor automatically translated to JavaScript. The JavaScript output is not an ioBroker script.

## Drag connections and overview

Hold the mouse button on a colored pin, drag to a matching opposite pin and release. The cursor becomes a crosshair and a wire preview follows the mouse. Compatible targets are highlighted green; incompatible or occupied inputs are marked red. Dragging from an input back to an output also works. **Esc** or releasing on empty canvas cancels; **Undo** removes a newly created wire.

**BOOL connects only to BOOL.** Identical signal types are compatible, with additional `INT → REAL` widening. Explicit `ANY` pins are universal. Numbers and text are not silently converted to BOOL. Each input accepts exactly one wire; incompatible types, matching pin directions, self-connections and cycles are rejected with an explanation. For keyboard operation, select the output with Tab/Enter, then select the input and press Enter.

![Compatible BOOL pins connected by mouse on the PC (64) test system](/images/logic-studio/0.1.7-bool-verbunden.png)

![STRING to BOOL is rejected with a clear type error](/images/logic-studio/0.1.7-typ-abgewiesen.png)

The bottom-right **MiniMap** shows colored block positions and the visible viewport. Drag inside it to navigate and use the wheel to zoom. Drag empty canvas to pan; **+/−** change the zoom and **Alles anzeigen** fits all blocks. Drag a block by its header. The **React Flow** attribution remains visible at the bottom right. Since 0.1.8 the library actually runs in the editor; domain logic, type validation and exporters remain independent Logic Studio components.

![React Flow canvas with preserved original plan and MiniMap on the PC (64) test system](/images/logic-studio/0.1.8-react-flow-193.jpg)

![Local React Flow test with typed blocks](/images/logic-studio/0.1.8-react-flow-local.jpg)

The following images additionally document the earlier 0.1.7 tests.

![Overview with block positions and visible viewport on the PC (64) test system](/images/logic-studio/0.1.7-miniuebersicht.png)

## Import and editing

Open **HA importieren**, choose automations/scripts/blueprints, and use **Aus HA einlesen**, a YAML/JSON file or pasted text. Select an entry, review its preview, then choose **Import übernehmen**. Save your existing plan as JSON first; project and source-file backups are also created.

The HA configuration mount is **read-only**. The app reads `automations.yaml`, `scripts.yaml` and blueprint files. Before parsing, sources are copied to `/data/ha-source-backups/<timestamp>/` using their original names. `secrets.yaml` is not opened; `!secret` and `!include` remain unresolved. Import referenced include files manually.

Orange **FLOW** wires represent execution order and branches: branch output → **DO**, then **NEXT → DO**. Yellow **VALUE/REF** wires show blueprint parameters and their `!input` usage. Properties contain HA configuration and branch paths as JSON. Parameter/field keys must be unique. Unknown sections remain **YAML_ORIGINAL**; missing wires can block export.

![Import preview of existing HA blueprints](/images/logic-studio/blueprint-import.png)

Each block’s **⋮ menu** offers **Eigenschaften** (properties), **Duplizieren** (duplicate) and **Löschen** (delete). Duplication copies properties without wires. Deletion removes associated wires; undo restores them. Search, favorites and recently used blocks help navigation.

![Per-block three-dot menu](/images/logic-studio/block-menu.png)

## Validation and limits

**0.1.12 on the PC (64) test system / HA Core 2026.10.4:** Updated the local app from 0.1.8 after a full backup. DE/EN/FR, documentation and real HA entity selection passed. French survived browser reload, app restart and loading the saved app project again; German was restored afterwards. Project JSON differs **only in version**: all five blocks, three connections, names, values and positions are identical. Generated YAML is identical in EN and FR. No devices controlled. **31 Node and nine Python tests** passed. Older reports below remain as history.

![German restored after the successful app restart on the PC (64) test system](/images/logic-studio/0.1.12-193-neustart-de.png)

**0.1.8 on the PC (64) test system / HA Core 2026.10.4:** Updated the existing local app after a full backup. Typed mouse connections, STRING→BOOL rejection, occupied inputs, move/undo, duplicate, zoom and MiniMap passed. The entity picker reads HA entities; a nested script with If/Then/Else, Delay and Stop was imported and exported with its structure preserved. The original plan was restored and compared after reload: **all IDs, positions, parameters and three wires unchanged**, along with favorites, recent blocks and collapsed categories. No devices were controlled. Docker build and container HTTP smoke test passed, as did **29 Node and eight Python tests**. Screenshots show the German UI. Light/dark switching was not manually retested in this step.

The **0.1.5** functional baseline was tested on **PC (64) test system / HA Core 2026.10.4**: actual blueprint import, automation/script/blueprint fixtures, semantically identical YAML exports and menu actions. **0.1.6** is its first public packaging. 22 Node and eight Python tests cover export, persistence, nested flows and safe source import; GitHub checks also build the container.

**0.1.7 on the PC (64) test system / HA Core 2026.10.4:** Real mouse-drag tests passed for BOOL → BOOL and the reverse direction. STRING → BOOL and an occupied input were rejected. Overview, click navigation and Home were verified. The original plan was restored and compared with its backup: **five blocks, three wires and all palette preferences preserved**, including after the local update to 0.1.7. Full HA and separate plan/settings backups were created first; no devices were controlled. **26 Node and eight Python tests** currently pass. Screenshots show the German UI.

The editor does not provide complete HA semantic validation: verify targets, templates and selectors in HA. Comments, YAML anchors and formatting are not reconstructed. Import limits: **1 MB, 200 blocks, 500 wires**, bounded nesting and up to 250 blueprint files in standard folders. Controllers, calendar and custom subplans partly remain templates.

For local tests, extract the entire release ZIP, install Python 3.10+ and `requirements.txt`, then run **Start-Demo.cmd** on Windows. `http://127.0.0.1:4180/` shows demo entities without connecting to HA. The ZIP also contains `addon/logic_studio/` for local app installations.

[Report issues on GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/issues) with versions, architecture and a minimal anonymized example. Do not publish credentials, personal automations or full backups. Further guides and the test report are included. MIT license; extracted block metadata attribution is in `THIRD-PARTY.txt`.
