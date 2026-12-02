# Blocks A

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

## Set sensor state {#sensorzustand-setzen}

### Enter decimal values directly {#sensor-dezimalzahl}

Since **0.1.134**: Choose **System → Set sensor state · Decimal number**, select a sensor and enter the value directly. The default is `0.5`; enter values such as `33.25` using a decimal point. Values are not rounded to integers and survive saving and reloading. The existing value-input block remains available. WRITE permission and sensor attributes are handled in the same way. Blocks A requires the running Studio app.

**Verified:** 72 local tests plus, after backup on HA 2026.11.3, `0.5` and `33.25` through Blocks JS Play and the generated and inspected Blocks A event data. Both fields were confirmed after reloading; settings and attributes were retained.

From **0.1.133**, **System** includes **Set sensor state**:

1. Select an existing `sensor.*` using HA-style entity selection.
2. Connect a number, text or calculation block to the value input (state length: at most 255 characters).
3. Permit this sensor under **WRITE – individual targets** (`runtime_write_entities`) in the app configuration. Preserve existing entries. READ alone is insufficient.
4. Choose **Check blocks → Open as HA YAML**. Review and install the automation in Home Assistant yourself.

Example generated action:

```yaml
actions:
  - event: logic_studio_set_sensor_state
    event_data:
      entity_id: sensor.example
      state: 43
```

The running Studio app receives the event and checks WRITE. Without the app, it is not processed. No general EVENT permission is required for this internal input. Errors appear in the app log; successfully firing an event does not confirm that the write succeeded.

The block retains unit, device class and other attributes. It behaves like **Developer Tools → States**, controls no device and creates no persistent sensor. The owning integration may replace the value later. YAML previews perform no writes.

## First example

The example turns on a hallway light when the motion sensor changes to `on`.

1. Choose **New project → Blocks A** and name the project. The workspace contains an **Automation** block.
2. Open **Triggers** and drag the state trigger into **When**. The screenshot uses `binary_sensor.flur_bewegung` and the state `on`. Select your own test helper or sensor.
3. Open **Actions** and drag a switch action into **Then**. The example uses `light.flur` and **turn on**. You can target a second test helper instead. Leave **Only if** empty for this example.
4. Click the flag icon to check the blocks. When the check passes, choose **Open as HA YAML** and review `triggers` and `actions` before exporting.

[![Blocks A with a state trigger in When and a switch action in Then](/images/logic-studio/user-guide/blocks-a-en.png)](/images/logic-studio/user-guide/blocks-a-en.png)

## Features

### Palette and connectors

Pick blocks by their role. Connector shapes indicate where a value or an action fits.

### Triggers and conditions

A trigger starts the automation. A condition can check whether the other helper is off.

### Actions

Stack actions in the order they should run.

### HA selectors

Choose entities, actions, devices, areas, labels or floors. Check the corresponding ID in YAML.

### HA-YAML draft

Open the generated automation as a draft that identifies its source project.

### Export

Check the YAML and use it in HA. Test the trigger and inspect the automation trace there.

## If something goes wrong

If a selector is empty, check the connected HA system for matching entries.
