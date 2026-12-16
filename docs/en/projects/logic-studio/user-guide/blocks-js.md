# Blocks JS

## Project stop, variable timers and JSON import · 0.1.161 {#lifecycle-import}

Under **Timeouts**, **Pause in ms** and **Duration** complement fixed fields. **Duration** converts numbers from ms/s/min. Import also recognizes declared Blockly variable names typed into original ioBroker time fields. Unknown names and arbitrary code expressions remain non-executable placeholders for manual review; time-field code is never evaluated. Dynamic pauses are also awaited inside custom functions.

Project stop/restart waits for the isolated worker to exit; stale results and reconnections cannot continue a new run. Stop cannot undo commands already sent to HA. Variable Blockly timeouts and intervals import correctly. Pauses and timers require integer milliseconds (0–2147483647, interval greater than zero); explicitly convert numeric state strings first. Live processing has a minimum 50-ms cadence; simulation uses virtual time.

JSON points appear as `JSON → input_text`, not a separate HA helper type. Valid initial JSON is compacted to at most 255 characters and 20 nesting levels. Invalid, missing or larger values prevent automatic helper creation. Use MQTT/attributes or external storage for larger data. Explicitly serialize objects before writes and parse read text when needed. No automatic conversion of all later commands or permission expansion; existing projects and IDs remain intact.

Successfully tested on .193 with HA 2026.12.2: stop/restart prevented the old timer write; the new run wrote 75 once after a calculated pause and stayed at 75 beyond the old deadline. Blockly logged PAUSE_OK, TIMEOUT_OK and INTERVAL_OK. Created a compact JSON text helper, mapped both references and read the same text live; invalid and oversized values blocked creation. Own tests removed, final HA configuration check passed. All 86 projects, five folders, original YAML files and options unchanged; template write permission remains off. 309 Node and 74 Python tests plus container CI passed.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/lifecycle-import.md) · [ZIP 0.1.161](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.161).

## Shared HA connection and readiness · 0.1.152 {#shared-ha}

The app maintains one shared HA WebSocket even without running projects. JavaScript, TypeScript, Blocks JS, function plans and the sensor-state bridge share states and readiness checks. Projects connect after HA `RUNNING` and the complete initial snapshot. **When project starts** still additionally checks required entities; missing states, `unknown` and `unavailable` wait, while `off` and `0` are valid.

Projects remain isolated. Stopping a project does not close the shared connection. Reconnection refreshes states and subscriptions; unconfirmed commands are not automatically replayed. A successful project-start action is not run again.

Projects, IDs, folders, options, permissions and autostart selections are preserved. The sidebar status supports DE/EN/FR. Individual REST requests remain unchanged; native Blocks A automations still run in HA.

<!-- shared-ha-live-result -->
Verified in the final 0.1.153 build on .193 with HA 2026.12.2: shared HA readiness without running projects and after rebuilding the app. Local multi-process, startup, permission and reconnect tests passed; existing projects, options and autostart selections preserved.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

## Sensor state and reliable project startup · 0.1.151 {#startup-ready}

**Also verified on .193 with HA Core 2026.12.0:** updated after a fresh full backup; core reports RUNNING. STATE_OUT writes 33.25 W with preserved attributes, HA_READY is true, and PROJECT_START initializes -1 to 33.25 after an app restart. All 81 existing projects, folders and options unchanged; example then stopped with autostart disabled.

**Successfully verified on .193 (2026-12-04):** actual sensor values `0.5` and `33.25 W`, preserved attributes, `HA_READY = true` and a single start pulse. An app restart automatically initialized the value from `-1` to `33.25`. All 81 existing projects, folders and options unchanged. DE/EN/FR checked; own example stopped with autostart disabled. 262 Node and 18 server tests passed.

**When project starts** waits before its first condition for HA core `RUNNING` and required states, for up to 60 seconds. Sensors initialized by that body need no valid prior value. The body then runs once, top to bottom, awaiting write confirmations. Timeouts and rejected writes are errors, not successful initialization. A partially executed startup is not blindly replayed.

[STATE_OUT / HA_READY / PROJECT_START](./function-plan#sensorzustand-start).


## ioBroker import and data point tree · 0.1.150 {#import-datenpunktbaum}

**Successfully verified on .193 (2026-12-02):** helper created with 33.25, all references mapped together, HA selection and one-step undo verified. Actual runtime executes only the active debug block. Mappings and disabled blocks survive reload. All 80 existing projects, folders and options unchanged; own example stopped without autostart. 255 Node and 18 server tests passed.

Since **0.1.150**, Blocks JS accepts workspace XML, individual exported blocks, JavaScript files containing embedded Blockly data and ioBroker script-object JSON, including arrays and maps keyed by `script.js.*`. Explicitly select one script when several Blockly scripts are present. Limit: 1 MB and 100 scripts per file. Plain JavaScript is never executed or converted to blocks; ZIP archives are not imported.

Enable **Expert mode** in the project menu. Open **Expert tools → Paste ioBroker export** or **Import blocks**, then review the import. Disabled blocks from both old and current Blockly versions stay disabled; collapsed state, comments and block data are retained. Review unsupported blocks and missing mappings. Import opens a new draft and does not overwrite existing projects.

Open **Virtual data points · Tree view** during import review or **Virtual data points** beside **Entity ID** in Blocks JS. The tree covers imported IDs under `0_userdata.0.*` and `javascript.<instance>.*`. It shows name, inferred type, current HA value and mapped entity. Initial value is separate, never presented as a current value. Project variables and newly defined Studio data points are outside this import tree.

- Search by name, original ID or HA entity; expand/collapse individual branches or all. The unmapped filter also includes conflicting or incompatible targets.
- **Map** opens HA entity selection with compatible target domains. All references to the same original ID change together, in one editor undo group. **Save** the project to retain the mapping.
- **Create helper** requires HA administrator rights and a supported `create` definition. Review the name and confirm explicitly. Boolean → `input_boolean`, number → `input_number`, text → `input_text`; fixed initial value is applied once. Map computed/ambiguous definitions manually.
- Created HA helpers remain after closing/cancelling the import dialog. Without HA, current values and helper creation are unavailable. Use **Refresh** to update the display. Runtime READ/WRITE permissions are unchanged; review them before starting.

[ZIP / Changelog 0.1.150](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.150).

## Project variables and functions · 0.1.149 {#projektvariablen-funktionen}

Since **0.1.149**, proposals 15 and 16 are complete.

**Successfully verified on .193 (2026-12-02):** 33.25 restored after an actual app restart, volatile variable reset to 0. Correct named function call and native HA/Jinja expressions. All 79 existing projects, folders and options unchanged; own example stopped without autostart. 239 Node and 18 server tests passed. No device actions or HA state writes.

**Variables → Load / define project variable, save, read.** Names such as `counter`: at most 48 ASCII characters, starting with a lowercase letter. Ordinary Blockly variables are not persisted automatically.

**Blocks JS:** Define/load before reading or saving. Supports finite numbers including decimals, text, booleans and null. With “persistent” checked, values survive project/app restarts; initial value only applies to a new name. Unchecked variables start fresh each run. No HA helper, entity or added permission. At most 64 names per project, text 4096 characters and storage 64 KiB. Writes are acknowledged in sequence, so subsequent reads see confirmed values. Renaming a key or copying a project starts separate storage; renaming a project retains storage when its ID stays unchanged. Export/import transfers blocks and initial values, not stored runtime values. Do not store secrets. JS/TS example above.

**Blocks A:** Select an existing `input_text` helper through the HA picker. Use a separate helper per independent value/project; maximum length 255, without YAML `initial` for HA restoration. Load reads JSON and sets the local HA variable; empty/invalid helper uses the supplied initial value. Save writes JSON; load again afterwards to refresh the local variable. JSON quotes count towards the helper limit. Helpers are not created automatically; the exported HA automation must have access.

**Functions:** Existing native Blockly definition/call blocks: edit name, add named inputs with the gear, read parameters using variable blocks and connect a return value. Calls appear in the same category with named arguments. Blocks JS supports actions and awaited asynchronous calls, including variable storage inside functions. Blocks A expands value functions into native Jinja, without actions or recursion, up to eight unique ASCII parameters. Action functions without a return remain available. Definitions belong to the project; JS/TS can additionally use existing shared script libraries.

```javascript
await ha.defineVariable('counter', 0, true);
await ha.setVariable('counter', Number(ha.getVariable('counter')) + 0.5);
log(ha.getVariable('counter'));
```

[234 Blocks JS / 193 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.149](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.149).

## Entity lists and colour temperature · 0.1.148 {#listen-farbtemperatur}

**Successfully verified on .193 (2026-12-02):** 222 Node and 18 server tests, actual JS/Blocks JS runs, HA area/device/label selection dialogs and native Blocks A/Jinja results. Full backup beforehand; unchanged options and existing projects preserved. Own examples stopped with autostart disabled. No device actions or sensor writes.

```javascript
const lamps = await ha.entitiesBy('area', 'wohnzimmer', 'light');
log(lamps.join(', '));
log(ha.temperatureConvert(4000)); // 250 Mired
log(ha.temperatureClamp(7000, 2000, 6500)); // 6500 Kelvin
```

Since **0.1.148**: **Lists → Entity list from area / device / label**. Choose an ID through the HA picker. Domain empty = all; examples: `light`, `sensor`, `switch`. Sorted unique IDs; no matches = `[]`. Membership is queried when reached; use a trigger for subsequent changes. Labels mean directly labelled entities only (`label_entities`), without inherited device/area labels.

Blocks JS filters to READ-permitted entities, including existing WRITE targets. More than 100 permitted results is an error; narrow the domain or permissions. No write permission is granted. Asynchronous queries are awaited by following steps. Blocks A emits native Jinja under the HA automation's permissions, without Studio allowlists. Feed results to ordinary list/loop blocks. The existing sequential-entity block retains its own fixed selection.

**Colour → Colour temperature:** Kelvin ↔ Mired = `1000000 / value`, without rounding. Clamp returns rounded integer Kelvin between inclusive integer min/max bounds; .5 rounds up. Values 1–1000000; reject strings, booleans, zero and nonfinite numbers. No RGB output or light control. HA light actions use `color_temp_kelvin`; read limits through existing attribute blocks using `min_color_temp_kelvin` and `max_color_temp_kelvin`. JS/TS examples above.

Simulation fixtures use ID `demo`: area = `light.flur`, `binary_sensor.bewegung`; device = `sensor.demo_temperature`; label = `light.flur`. Other IDs produce empty simulated lists. Real membership requires HA runtime. Existing projects, options and autostart settings are preserved.

[231 Blocks JS / 185 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.148](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.148).

## Text templates with named values · 0.1.147 {#textvorlagen}

Since **0.1.147**: **Text → Text template** in Blocks A and Blocks JS. Example: `Power is {power} W` with `power = 33.25` produces `Power is 33.25 W`.

1. Enter a template and give each input a unique name without braces.
2. Connect a number, text or entity value. Use **State of entity** for unchanged `on`/`off`; **Value of entity** converts those states to true/false.
3. Add, remove or reorder named values through the **gear**. Names move with their connected values. Names are case-sensitive: A–Z/a–z, digits and underscore, no leading digit; at most 64 characters. Duplicate names are rejected during generation.
4. Missing names stay visible as `{name}`. `null`/`undefined` produce empty text; zero stays `0`, booleans become `false`/`true`. Placeholders may repeat. Inserted text is never processed as another template.
5. <code v-pre>{{</code> and <code v-pre>}}</code> escape literal braces: <code v-pre>{{power}}</code> produces `{power}`. No Jinja/JavaScript execution from template text. Format or round values with the existing text/number blocks first.

**Blocks JS and JS/TS:** `ha.templateText('Power {w} W, state {s}', {w: 33.25, s: 'on'})`. Up to 32 values, 8192 template characters and 32768 output characters. Supports text, finite numbers, booleans and null/undefined; objects/arrays, getters and reserved object names are rejected. Only own named properties are read. This pure text operation needs no HA connection or permission; connected entity readers retain their READ checks.

**Blocks A:** exports native HA/Jinja expressions for text, numbers, booleans and null. No extra integration or running Studio runtime is needed for templates. HA/Jinja rules apply when converting values to text; the output limits above apply to JS/TS. Evaluated when reached; use a trigger for subsequent changes. Existing projects and options are preserved.

[DE/EN/FR](../#textvorlagen) · [226 Blocks JS / 180 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.147](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.147).

**Verified on .193, 2 December 2026:** Updated after full HA and app/options backups. Actual JS and Blocks JS runs confirm 33.25, on, false, null, repeated/missing placeholders and literal braces. Native gear opened with three inputs; names and values retained after save/reload. Native Blocks A output rendered successfully through HA/Jinja. All 73 previous projects and options preserved; own examples stopped, without autostart. No device actions or HA state writes. 209 Node and 18 server tests and GitHub checks including Docker build passed.

## Calculate measurements · 0.1.146 {#messwerte}

**Blocks JS → Math** offers three value blocks and **Reset calculation series**. Each series has a name; different names and calculation kinds remain independent. At most 32 series per project, names of 1–128 characters. Reset before changing an existing series configuration. Project/app restarts start fresh. No automatic sensor creation, persistence or HA statistics; existing projects and permissions are preserved. Blocks A retains native HA features.

- **Moving average:** last 1–1000 valid numbers, initially all available samples. Each call adds a measurement; repeated calls with the same reading count repeatedly. Not time-weighted. Window 3 example: 10, 20, 30, 40 returns 10, 15, 20, 30.
- **Counter difference:** current minus previous valid nonnegative reading in the same unit. First sample 0. On decrease choose **return 0**, **count new reading** or **negative difference**. The new reading then becomes the baseline. Example 100 → 105 → 2: 0, 5 and, by mode, 0 / 2 / −103. Invalid readings retain the baseline; the next valid difference may include the intervening period. No automatic counter rollover detection.
- **Energy from power · kWh:** integrates W over elapsed time between calls. `kWh = W × milliseconds / 3 600 000 000`. **Left** uses previous power; **trapezoidal** averages both samples. First sample 0; the displayed total is energy since this series started. Defaults: maximum 300-second gap, positive power only. Gap range: 0.001–86,400 seconds. Positive mode clips negative samples to 0; signed mode permits negative net energy. The method is an approximation based on samples.
- **Reset:** clears only the internal average, counter and energy series of that name. No HA entity or history is deleted.

Numbers and numeric state text with a decimal point are accepted; `unknown`, `unavailable`, empty text, booleans and invalid numbers return `null`. Average/counter retain previous samples. Energy retains its total but discards the time baseline; the next valid sample starts a new interval. Long gaps and a backwards clock add no energy and establish a new baseline. A duplicate timestamp is ignored. HA disconnection also discards the energy baseline; downtime is never backfilled.

Blocks calculate when reached. Use a change trigger or regular timer for ongoing measurements, with an interval shorter than the gap limit. Connect **State of entity** directly to detect invalid HA readings; converting to 0 first may lose that information. Pure calculations require no new permissions; reading and output still require READ/WRITE. Existing sensor/data-point blocks can publish the results. Persistent counters and the HA energy dashboard additionally require appropriate sensor metadata and restoration; this calculation does not provide those automatically.

### JS / TS

```js
log(ha.movingAverage('temperature', 20, 3)); // 20
log(ha.movingAverage('temperature', 22, 3)); // 21
log(ha.counterDelta('meter', 100));         // 0
log(ha.counterDelta('meter', 101.5));       // 1.5

// Deterministic time example: 1000 W for one hour = 1 kWh.
// Without explicit timestamps, the current runtime clock is used.
const options = {method: 'left', maxGapMs: 3600000, positiveOnly: true};
log(ha.energyFromPower('energy', 1000, options, 0));       // 0
log(ha.energyFromPower('energy', 1000, options, 3600000)); // 1
ha.resetCalculation('energy');
```

**Verified:** 198 Node and 18 server tests, actual generator, QuickJS JS/TS, valid/invalid samples, time gaps, decrease modes, configuration limits and energy baseline after HA reconnect passed. GitHub checks including Docker build passed. **On .193, 2 December 2026:** After full HA and app/options backups, averages 10/15/20/30, counter decreases 0/2/−103, left 1 kWh and trapezoidal 1.5 kWh, invalid sample, reset and the actual runtime clock confirmed. Existing HA test readings 1.25/2.25 yield 1.75 without writes. Actual Blocks JS runtime confirms all four blocks and energy over one second. Names, methods, sign mode and 12.125 s gap retained after reload. All 71 previous projects and options unchanged; two new examples stopped, without autostart. No device action executed.

[225 Blocks JS / 179 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.146](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.146).

## Sequential entity lists · 0.1.145 {#entitaetenliste}

Blocks JS: **Loops → Process entities sequentially**. Select 1–100 targets through HA search. Duplicate IDs run once in selected order. The list is a snapshot; later additions are excluded.

Connect actions inside **for each entity**. **Current list entity** provides the ID, for example as the target of **Actions → HA action with entity value**. Optional data is an object, e.g. `{brightness: 80}` for `light.turn_on`. The domain and service must match the target. WRITE remains required; actual read blocks require READ. The loop itself reads no states.

**Pause between entries**: 0–3600 seconds, including decimals. Only between entries, never before the first or after the last. Each action and error branch is awaited; blocks after the loop run when it finishes. **On error** runs first and **List error · text** supplies the message there. **stop** is the default; **continue** proceeds after the error branch and pause. An error in the error branch always aborts. No retry or automatic restart after reconnect. Aborting cannot undo an action already submitted to HA.

The new **HA action with entity value** returns rejections to the error branch. Existing blocks retain their error policies; fatal runtime errors may stop the entire project. Context values belong to the nearest enclosing sequence; error text is restricted to its error branch. At most four active, including nested, sequences. No persistence across project/app restarts. Blocks A keeps native HA repeats.

JS/TS: `await ha.forEachEntity(ids, async (id, index) => { await ha.callEntityAction('light.turn_on', id); }, {pauseMs: 250, errorMode: 'continue', onError: async (error, id, index) => log(id + ': ' + error)})`.

Index starts at 1; result `{processed, failed}` counts successful and failed entries.

**Verified:** 180 Node and 18 server tests, actual generator, QuickJS JS/TS, ordering, pause, error branches, permissions, disconnect and DE/EN/FR save/load passed. GitHub checks including Docker build passed. **On .193, 2 December 2026:** After full HA and separate app/options backups, own sensors set to 1.25/2.25; pause at least 250 ms, duplicate once, continuation and default stop confirmed. Actual Blocks JS runtime with HA multiselection confirms both error branches and completion; stop mode never reaches the second target. Selection, pause and mode retained after reload. All 69 previous projects and options unchanged; two new examples stopped, without autostart. No device action executed.

[221 Blocks JS / 179 Blocks A](../block-catalog) · [ZIP / Changelog 0.1.145](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.145).

## Check multiple entities · 0.1.144 {#entitaetengruppe}

**Blocks JS → Logic → Check entities**: select multiple entities using HA search and apply the selection. Choose **all**, **at least one** or **none**, then enter exact state text such as `on`, `off` or `halb`. The result is true/false and fits an if block. For two targets: both `on` → all is true; only one `on` → at least one is true; both `off` → none is true.

1–100 entities; duplicate IDs are merged. Empty/invalid selections are rejected. If any selected entity is missing or `unknown`/`unavailable`, **all three modes return false**, including none. READ required for every target. Read-only, no device action or new permission. Checks when reached; use a trigger for subsequent changes. State text `on`/`off` is not converted into true/false here; comparisons are case-sensitive.

JS/TS: `ha.entitiesMatch(['switch.a', 'switch.b'], 'on', 'all')`. Modes: `all` (default), `any`, `none`. Blocks A retains native state conditions with AND/OR/NOT; the new block belongs to Blocks JS. **166 Node and 18 server tests** passed, including actual generator, QuickJS JS/TS, READ checks for every target and DE/EN/FR save/load. [Block catalog](../block-catalog) with 217 Blocks JS and 179 Blocks A · [ZIP / changelog 0.1.144](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.144).

**Verified on .193, 2 December 2026:** Updated after full HA and separate app/options backups. Actual Blocks JS runtime with two own virtual sensors: all/any/none for on/off returns `false / true / false`. JavaScript verifies both on, both halb and unknown. HA multiselection and mode retained after save/reload. All 67 previous projects and options unchanged; two new examples stopped, without autostart. No device actions.

## Read JSON path · 0.1.143 {#json-pfad}

Under **Object → Read JSON path**, connect the object, enter the path and connect a fallback. `daten.solar.leistung` reads a nested key, `devices[0].value` a value from the first list item. Indices start at 0. Missing paths or intermediate objects return the fallback, or `null` if omitted. Existing `null`, `false`, `0` and empty text remain unchanged. Parse JSON text into an object first.

JS/TS: `ha.jsonPath({devices:[{value:33.25}]}, 'devices[0].value', 0)` returns `33.25`. Own keys and nonnegative indices only; no wildcards, function calls, inherited keys or getter calls. Keys `__proto__`, `prototype`, `constructor` are excluded. At most 512 characters and 64 segments. The access does not mutate data and needs no HA connection or extra permissions. Blocks A retains native object/Jinja blocks.

All **216 Blocks JS and 179 Blocks A** also appear in categorized image/function tables under the dedicated **[Block catalog](../block-catalog)** documentation menu entry. Descriptions were refined; 158 Node and 18 server tests passed, including the actual generator, QuickJS JS/TS and DE/EN/FR round trips. [Release 0.1.143](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.143).

**Live test .193, 2 December 2026:** Updated from the published ZIP after backup. Simulation and actual JavaScript runtime return `[33.25,0.5,99,0,false,"",null]`. Block image and description checked in HA catalog. All 66 previous projects and options preserved; own example stopped, without autostart. No HA entities read or changed. Blockly generator/JS/TS tested locally; GitHub Docker build passed.

## Block catalog · 0.1.142 {#bausteinuebersicht}

Open **Block catalog** beside the project list. **Blocks JS** shows 215 blocks, **Blocks A** 179. Category and search filters match names, functions or technical IDs. Up to 24 matches per page; browse with Previous/Next. Reset clears category and query.

Each entry includes an image generated from current Blockly definitions, a function description and value/statement/trigger type. Gear hints explain configurable inputs or branches. Click an image to enlarge it. Close or Escape exits enlargement; use the reference’s upper Close button to return. DE/EN/FR changes only the reference language.

The editor and unsaved drafts are preserved. No HA reads, executed actions or saved project changes. Examples use safe demo IDs. Import/compatibility blocks are grouped separately and need reviewed HA mappings; CallMeBot needs its corresponding setup. **Value of entity** converts on/off to true/false; **State of entity** returns unchanged on/off text.

Locally: **150 Node and 18 server tests** passed; all **394 block images** loaded in the browser. [Release with ZIP and changelog](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.142).

**Verified on .193 on 1 December 2026:** Updated from the published ZIP after backup; all 394 images, search, categories, DE/EN/FR and enlargement passed. An unsaved test draft was preserved, then discarded. All 66 saved projects and app options unchanged. No project started or HA action executed; GitHub checks including Docker build passed.

## Project data, responses and calendars · 0.1.141 {#projekt-daten-antworten-kalender}

The eight new blocks apply to **Blocks JS** and the same APIs to **JS/TS**.
Blocks A retains native HA features. Existing projects, options and permissions
are neither migrated nor automatically expanded.

### System: virtual data points

**Define virtual data point** accepts a technical key, display name, type
**Number / Text / Boolean**, unit and initial value. Units are allowed only for
numbers. Connect a value block of the matching type. **Persist value** defaults
to enabled. Then use **Set data point**, **Data point value** and **Data point
HA entity**. Definition and writing await confirmation; following blocks read
the confirmed value. Decimal values are preserved.

Each user and project has its own namespace:
`sensor.logic_studio_<project-id>_<key>`. WRITE for that specific entity is
required; a permission error includes its ID. Existing sensors belonging to
others are not overwritten. At most 32 points per project, four concurrent
requests; text values up to 255 characters. Keys use lowercase letters, digits
and underscores, start with a letter and have at most 48 characters.

Persistent values are stored atomically in **app data**, isolated by user and
project. Defining again after a project/app restart restores the saved value,
not the initial value. Define under **When project starts** and enable existing
project autostart if needed. Nonpersistent points use the initial value in a
fresh runtime. Changing an existing point’s type or persistence mode requires
a new key; existing stored values are not deleted.

This creates an app-managed **HA state**, not a registered integration sensor
or a physical device command. After HA restarts, the next definition publishes
it again. Manual changes in HA developer tools do not change the stored app
value. Project JSON contains definitions, not private saved values. A copy as a
new project receives a new namespace. Include app data in backups.

### Sendto: notification with responses

**Notification with responses** requires an existing `notify.mobile_app_…`
Companion service, message and optional title. Use the **gear** to add, remove
or reorder one to three buttons; labels and connected actions stay together
when reordered. Every branch has a unique technical response key and visible
button label.

Requires WRITE for the notification service and EVENT for
`mobile_app_notification_action`. Permissions are never enabled automatically.
Event monitoring starts before sending. Each request gets unique response IDs:
another request’s response or a later second click cannot rerun its branch.
It awaits send acceptance and the matching response. The outer sequence continues
after a response, timeout or error.

**Notification result** is available only inside the branches: reason
`response`, `timeout`, `error` or `disconnected`, response key and error text.
Editor durations are seconds, JS/TS durations milliseconds. At most four pending
requests; timeout from 50 ms to 24 hours. Project stop/restart discards pending
responses; disconnection returns `disconnected`. This does not remove a
notification already sent to a phone. Delivery and button display depend on
the Companion app and device settings.

### Date and time: calendar events

**Query calendar events** uses HA entity selection for `calendar.…`, start, end
and optional **Title contains**. Matching ignores case; an empty filter accepts
all titles. Supply dates, epoch milliseconds or ISO strings with an explicit
time zone. At most 366 days and 1000 events per query; oversized responses fail
rather than being silently truncated. READ only; no event changes.

Inside the success branch, **Calendar result → Events** provides a list of
`summary`, `start`, `end`, `allDay`, `description` and `location`. An empty list
is success. Use **Error text** in the error branch. All-day start/end dates are
preserved; their end date is exclusive. HA resolves range boundaries and
recurrences for the requested period. Process results using list/object blocks.
Calendar integrations must already be configured.

**Test run** explicitly simulates data points, one sample event and the first
notification response. It saves no persistent values, reads no real calendar
and sends nothing to a phone.

### JS / TS

```js
const entity = await ha.defineDataPoint('solar', {
  name: 'Solar', type: 'number', unit: 'W', initial: 0.5, persist: true,
});
await ha.setDataPoint('solar', 33.25);
ha.log(entity + ': ' + ha.getDataPoint('solar'));
const events = await ha.calendarEvents('calendar.example',
  '2026-12-01T00:00:00+01:00', '2026-12-08T00:00:00+01:00', 'holiday');
ha.log(JSON.stringify(events));
const result = await ha.notifyWithActions('notify.mobile_app_example', {
  title: 'Studio', message: 'Continue?',
  buttons: [{key: 'yes', title: 'Yes'}, {key: 'no', title: 'No'}],
  timeoutMs: 60000,
});
ha.log(result.reason + ': ' + (result.action ?? ''));
```

[HA REST API](https://developers.home-assistant.io/docs/api/rest/)
· [HA Calendar](https://www.home-assistant.io/integrations/calendar/)
· [Companion notifications](https://companion.home-assistant.io/docs/notifications/actionable-notifications/)

## State tools · 0.1.140 {#zustandswerkzeuge}

The new blocks apply to **Blocks JS** and the JS/TS runtime. Blocks A retains
native HA actions, waits and state/numeric triggers. Existing projects are not
converted. Existing read permissions and WRITE permissions still apply;
selecting an entity grants no access.

### Actions

**Run action and await state:** select the action target and action, optionally
connect an object/data block. Select the feedback entity under **Observe**, its
raw HA target state (such as `on`) and a timeout in seconds. Feedback may come
from another entity. **reached** runs after both action acceptance and observation
of the current target state. **timeout / error** handles timeout, rejection and
disconnection. **State action result**, inside these branches, returns `success`,
`timeout`, `action_error` or `disconnected`. The outer sequence then continues.
No automatic retry. A timeout does not undo an action already started. An
optimistic HA entity cannot independently confirm a physical device movement.

### Conversion

**Check on/off status** has **on**, **off** and **unknown / unavailable** branches.
It checks when reached; it is not a trigger. **On/off status of** returns the
string `on`, `off` or `unknown`. Other, missing and unavailable states return
`unknown`. Existing blocks are unchanged: **Value of entity** converts switch
states to true/false; **State of entity** returns the raw text.

### Triggers

- **When state remains stable:** select an entity, target text state and hold
  time. A subsequent transition into that state starts the timer. Runs once
  after an uninterrupted hold time. Other states cancel it; attribute-only
  changes do not reset it. `0` runs immediately on transition. No startup event.
- **When a numeric value crosses a threshold:** choose **above** or **below**,
  threshold and nonnegative hysteresis. Above `100`, hysteresis `5`: trigger at
  `>100`, rearm only at `<=95`. Below `100`: trigger at `<100`, rearm at `>=105`.
  No startup pulse. Empty, unknown and nonnumeric values never trigger. After
  invalid values, observation restarts with a valid baseline.

### Timeouts

- **Debounce:** run the latest call after a quiet period. Further calls with
  the same name postpone execution and replace its pending contents.
- **Throttle:** run the first call immediately, ignore further calls during
  the interval. No trailing call; no overlap with an active callback of that name.
- **Cancel time filter:** cancel pending debounce or remove a throttle lock.
  Already running actions cannot be undone.

Names are project-local; use different names for independent sequences. Outer
blocks following a time filter do not wait for its callback. Within callbacks,
actions retain their top-to-bottom order. UI durations are seconds, JS/TS
durations milliseconds; maximum 24 hours. Live timers are checked roughly every
50 ms, without a real-time guarantee. Project stop discards timers. Disconnects
discard pending filters and hold times and finish state actions with
`disconnected`. Reconnection starts a new observation, with no catch-up startup
or threshold pulses. Timers do not persist across app restarts.

**Test run** uses virtual time and explicitly simulated state changes, not real
devices. Simulated success does not replace checking a real device's feedback.
New API names also appear under **Show script API**.

```js
const result = await ha.actionAndWait('input_boolean.turn_on', 'input_boolean.example', {
  entity: 'input_boolean.example', state: 'on', timeoutMs: 5000,
});
ha.log(result.reason);
ha.log(ha.binaryStatus('input_boolean.example'));
ha.onStateFor('binary_sensor.example', 'on', 3000, async () => {
  ha.log('stable');
});
ha.onThreshold('sensor.example_power', 'above', 100, 5, async () => {
  ha.log('threshold');
});
ha.debounce('example-debounce', 1000, async () => { ha.log('latest'); });
ha.throttle('example-throttle', 1000, async () => { ha.log('first'); });
ha.cancelGate('example-debounce', 'debounce');
```

## When project starts {#beim-projektstart}

### Practical test and entity values · 1 December 2026

The user successfully tested **When project starts** in the “teich fake” project: the current switch value is evaluated at startup and the associated sensors receive the intended values. In the shown setup, the pump check sets `150` for true and `0` for false; the lamp check sets `16` or `0`, respectively. The user confirmed that it works correctly. This is a user-reported practical test, not an additional automated test.

Home Assistant reports switch states as `on` and `off`. The Blocks JS blocks expose them differently:

| Block | Switch on | Switch off | Matching comparison |
| --- | --- | --- | --- |
| **Value of entity** | `true` | `false` | true / false |
| **State of entity** | `"on"` | `"off"` | text on / off |

Logic Studio performs the conversion; the entity itself is unchanged. “Convert to boolean” is unnecessary for this switch value but may remain. Do not compare a boolean value with the text `on` or `off`. This mapping applies to these switch states, not to all sensor values.

Place initialization checks and actions inside **When project starts**. After editing, **Save → Stop → Play**. **Run when the app starts** enables saved app autostart. Use a separate change trigger for later switch changes. Debug inside a branch runs only when its condition matches; debug after the complete If/Else block reads after the confirmed sensor write.

**Blocks JS autostart from 0.1.138:** In the desired project, enable **Run when the app starts** and **Save**. After an app restart or update, the app regenerates the saved Blockly workspace without an open browser and starts it with the existing runtime permissions. Play alone does not set this option. Existing projects without the saved option remain off; function-plan, JS and TS autostart is preserved. 105 local tests passed, including persisted autostart and a new server instance with an intercepted runtime start. No live HA test of 0.1.138.

**Workspace from 0.1.137:** Dotted grid without snapping. The mouse wheel pans the view; Shift + wheel pans horizontally. Ctrl + wheel zooms. Zoom buttons and pinch are also available. Saved block positions are preserved.

## State trigger with multiple branches {#zustandstrigger-reihenfolge}

1. Under **Trigger → When entity value changes**, select the entity.
2. Choose **State** or **Attribute**. For covers, use an attribute such as `current_position`; `half` is a state only if the entity actually provides that string.
3. Edit the on/off branches. Choose **Text** or **Number** for each branch, for example `50` for an intermediate position.
4. Drag **another state** into the gear editor and optionally add **else**. Reordering keeps connected actions with their branches. Duplicate values prevent startup.
5. Put actions inside the branches, save and start **Play**. A change runs the matching branch; initial startup does not trigger a branch.

Existing new/old event-value blocks also work in the new state and attribute branches. Under **Logic**, comparison values now include on/off strings alongside true/false booleans.

**Write before reading:** Both JS sensor blocks await HA confirmation before subsequent blocks run. Debug therefore reads `1.5` after `on`, and `0` after `off`. Normal HA outputs await request acceptance; timers and explicit callback blocks remain separate continuations.

Fields commit on leaving without Enter. Old running code is marked: **Save → Restart runtime**. On the left of the log, **Clear log** removes this project's local and persisted messages without stopping the process. New messages are still recorded.

**Verification:** 99 local tests including the exported example in the real QuickJS runner with delayed, mocked HA responses. Additionally live-tested on 28 November 2026 after a full backup on HA 2026.11.3 (.193, port 80): Blocks JS state/attribute branches, writing before debug, decimal input without Enter, the previous-code warning and log clearing. Test values restored, projects and permissions preserved; examples stopped. [Live test evidence](../#zustandstrigger-reihenfolge).

## Change triggers and entity selection {#entitaetsauswahl-kompakte-trigger}

Under **Trigger**, choose a trigger for one entity, several entities or an attribute. Since **0.1.135**, these blocks use compact vertical rows. Long captions are shortened; saved IDs remain complete.

1. Click the entity field in the multiple-entity trigger. Search by name or ID; select or deselect multiple results.
2. **Apply** saves the selection. **Close** discards unconfirmed changes. Existing comma/whitespace-separated lists remain compatible.
3. Use the **changed** condition and put the logic and debug output inside the trigger.
4. Save and start **Play**. The contents run again when the state changes. Standalone blocks run only at startup.

Selection grants no runtime permissions. Watched entities require READ permission; output targets still require WRITE. For switches, **State of entity** returns `on`/`off`. **Entity exists** only checks existence.

**Verified:** 285 blocks, 51 direct entity fields and 80 local tests. Selection and compact rows checked in DE/EN/FR; no HA live test for 0.1.135.

## Set sensor state {#sensorzustand-setzen}

### Enter decimal values directly {#sensor-dezimalzahl}

Since **0.1.134**: Choose **System → Set sensor state · Decimal number**, select a sensor and enter the value directly. The default is `0.5`; enter values such as `33.25` using a decimal point. Values are not rounded to integers and survive saving and reloading. The existing value-input block remains available. WRITE permission and sensor attributes are handled in the same way. Blocks A requires the running Studio app.

**Verified:** 72 local tests plus, after backup on HA 2026.11.3, `0.5` and `33.25` through Blocks JS Play and the generated and inspected Blocks A event data. Both fields were confirmed after reloading; settings and attributes were retained.

From **0.1.133**, **System** includes **Set sensor state**. Select an existing `sensor.*` using HA-style selection and connect a number, text or calculation to the value input. Numbers must be finite; text is limited to 255 characters.

The sensor requires WRITE permission, for example in `runtime_write_entities`. Example generated code:

```js
ha.setSensorState("sensor.example", 40 + 2);
```

**Test run** simulates the write. **Save → Play** runs it in the Studio runtime. Unit, device class and other attributes are retained. No device is controlled and no persistent sensor is created. The owning integration may replace the value later. Missing WRITE permissions and write errors appear in the runtime log.

In the backed-up HA live test, the calculation produced **42 W**. A subsequent write was rejected after removing the temporary permission; the original permissions were preserved.

## First example

The test run reads a simulated entity state and writes it to the log.

1. Choose **New project → Blocks JS**. Open **System** and drag **Log** into the workspace.
2. Drag **State of** from the same category into the open input on the log block. Select your test entity. The screenshot uses `binary_sensor.bewegung`.
3. Start a **test run** and open the **Log**. The demo shows the state and message `on`. This script only reads and logs the value.

[![Blocks JS with an entity state block and the resulting log](/images/logic-studio/user-guide/blocks-js-en.png)](/images/logic-studio/user-guide/blocks-js-en.png)

## Features

### System, Actions and Sendto

Read states, control approved targets, message scripts or query history. Dynamic inputs can use an entity ID from a loop.

### Triggers, time and timeouts

Start on state changes, sun events or schedules. Use simple and named CRON jobs, delays, intervals and stop blocks.

### Value blocks

Conversion, objects, logic, math, text, lists and colors produce values. Loops repeat operations.

### Variables and functions

Use variables for intermediate values and functions for reusable steps and return values.

### ioBroker import

In Expert mode, paste the export and check the report. Map entities explicitly and read each block's guidance.

### Check whether a computed ioBroker ID exists

If your ioBroker script builds an ID from several text fragments, use the imported `state_exists_var` block to check it.

1. In the import review, enter the complete computed ioBroker ID and its HA entity ID in **ID mapping (JSON)**, for example `{"0_userdata.0.garden.pump":"switch.garden_pump"}`. The imported block also has this field.
2. Allow the mapped entity under `runtime_read_entities` in the app settings if it has no write permission yet.
3. Save the project and select **Play**. An existing HA entity returns `true`, and a mapped entity that is absent returns `false`. If the computed ID has no entry, the run stops and the log names that ID. Add the mapping on the block and run it again.

### Import an ioBroker data point as an HA helper

If your Blockly export includes the **Create data point** block (`createState`), you can store its value in a Home Assistant helper. The helper appears in Home Assistant under **Settings → Devices & services → Helpers**.

1. Open **Expert tools → Paste ioBroker export**, paste the export, and check the import.
2. Choose one of the three options for the ioBroker ID:
   - **Map helper** uses an existing helper and keeps its current value.
   - **Create helper** suggests a toggle, number, or text helper based on the data type. Check and confirm the name. Creating it requires an HA administrator account. A supported fixed initial value is applied once. For a calculated initial value, you can prepare a helper in HA and map it yourself.
   - **Map later** leaves the mapping open. Open the project and select a compatible HA entity in the imported block before starting the script.
3. Check that the blocks that create, read, and update the same ioBroker ID all point to the same HA entity. Open the import as a project and save it.
4. Allow the helper in the app options under `runtime_read_entities` and also under `runtime_write_entities` for updates. Use **Play** to start the saved script. The script reads the helper’s current value, including changes you make in Home Assistant.

The example creates a number helper with **17**. On the first start, the script logs **17** and writes **42**. After a script restart, the log shows **42**. This verifies that the initial value was applied only when the helper was created. [Blockly example](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/ha-logic-studio-pro-v0.1.122/ha_logic_studio_pro/tests/fixtures/iobroker-create-state.xml)

### Imported HTTP blocks

Select an approved HA REST command for the URL, timeout and request headers. The imported POST Content-Type is shown in the block.

### Test run and Play

Use simulation first. Save before Play and check actual results in the log.

## Check an import step by step

1. Enable **Expert mode** in the project menu. In the editor, open **Expert tools → Paste ioBroker export**.
2. Paste Blockly XML or an ioBroker JavaScript export with embedded Blockly data. Check the import and read which blocks need a mapping.
3. Open the import as a project and resolve the guidance on the affected blocks. For example, select the HA REST command that defines the headers and timeout for an imported POST.
4. Save and start with a **test run**. Use **Play** for live execution, check the **log**, and press **Stop** when finished.

## If something goes wrong

Replace or adapt unsupported placeholders before running the script.
