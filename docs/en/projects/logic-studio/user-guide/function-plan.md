# Function plan

## Entity usage, AVG and PLAUS · 0.1.160 {#usage-math}

**Entity usage** next to project search finds complete HA IDs in Studio projects,
including unsaved edits. Matches show project, source line or field path and an excerpt.
Click to select the JS/TS line or Blockly/function-plan block. Other structured fields
show their path. Search never saves or operates a device. Comments may match; external
HA automations, dashboards, template files not opened as projects and dynamically
assembled IDs are not fully covered. Maximum 500 matches.

**Arithmetic** includes **AVG** and **PLAUS**, each with 2–16 measurement inputs.
Set their count in Properties; DELTA is not counted as a measurement input.

| Block / output | Meaning |
|---|---|
| AVG.OUT | Arithmetic mean of all inputs, not a time-based moving average |
| PLAUS.MIN / MAX / AVG | Results from values strictly less than DELTA away from at least one other input |
| PLAUS.ERR | TRUE when no matching pair exists; all inputs are then used |
| PLAUS.DELTA = 0 | Use all inputs, ERR = FALSE |

Example: -1.4, 2.8, 2.2 with DELTA 3 → MIN 2.2, MAX 2.8, AVG 2.5, ERR FALSE.
1 and 4 with DELTA 3 → AVG 2.5, ERR TRUE. ERR does not suppress outputs automatically;
connect through NOT to STATE_OUT.EN if required. Finite numbers only and DELTA ≥ 0.
Simulation, live runtime and JavaScript/HA-YAML exports are supported. Simulation
operates no devices. Check targets and WRITE permissions before live use.

Successfully tested on .193 with HA 2026.12.2: AVG 1.2; PLAUS with DELTA 3: 2.5 / ERR FALSE, with 0.1: 1.2 / ERR TRUE, with 0: 1.2 / ERR FALSE. Native HA YAML output also executed. Search and navigation checked for function plans, Blockly and unsaved JavaScript. Own tests cleaned up; all 86 projects, five folders, original YAML files and permissions unchanged. Template write permission remains off.

[ZIP / test report 0.1.160](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.160) · [Detailed DE/EN/FR guide](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/usage-math.md).

## Shared HA connection and readiness · 0.1.152 {#shared-ha}

The app maintains one shared HA WebSocket even without running projects. JavaScript, TypeScript, Blocks JS, function plans and the sensor-state bridge share states and readiness checks. Projects connect after HA `RUNNING` and the complete initial snapshot. **When project starts** still additionally checks required entities; missing states, `unknown` and `unavailable` wait, while `off` and `0` are valid.

Projects remain isolated. Stopping a project does not close the shared connection. Reconnection refreshes states and subscriptions; unconfirmed commands are not automatically replayed. A successful project-start action is not run again.

Projects, IDs, folders, options, permissions and autostart selections are preserved. The sidebar status supports DE/EN/FR. Individual REST requests remain unchanged; native Blocks A automations still run in HA.

<!-- shared-ha-live-result -->
Verified in the final 0.1.153 build on .193 with HA 2026.12.2: shared HA readiness without running projects and after rebuilding the app. Local multi-process, startup, permission and reconnect tests passed; existing projects, options and autostart selections preserved.

[DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/shared-ha.md) · [ZIP 0.1.153](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.153).

## Sensor state and reliable project startup · 0.1.151 {#sensorzustand-start}

**Also verified on .193 with HA Core 2026.12.0:** updated after a fresh full backup; core reports RUNNING. STATE_OUT writes 33.25 W with preserved attributes, HA_READY is true, and PROJECT_START initializes -1 to 33.25 after an app restart. All 81 existing projects, folders and options unchanged; example then stopped with autostart disabled.

**Successfully verified on .193 (2026-12-04):** actual sensor values `0.5` and `33.25 W`, preserved attributes, `HA_READY = true` and a single start pulse. An app restart automatically initialized the value from `-1` to `33.25`. All 81 existing projects, folders and options unchanged. DE/EN/FR checked; own example stopped with autostart disabled. 262 Node and 18 server tests passed.

**0.1.151** adds **Sensor state** (`SENSOR_STATE`) to `STATE_OUT`. Select an existing `sensor.*` using the HA picker and connect a numeric output to `IN` (REAL, also accepts INT). Values such as `0.5`, `33.25`, negative numbers and numeric zero are preserved; NaN/Infinity are rejected. Existing attributes remain intact.

The package already enables `homeassistant_api`. Allow the sensor under **WRITE – individual targets**, or use an existing **WRITE – allow all targets** permission. READ alone is insufficient. Inputs require READ; WRITE already includes reading that target. No extra EVENT/MQTT permission or deletion integration is required. Selection never grants access. The app must run and the sensor must exist. This changes HA state, without sending a device command; an integration or HA restart may replace it.

`STATE_OUT.EN` is BOOL and defaults to TRUE, preserving existing plans. FALSE suppresses writes. **HA_READY** outputs whether core reports `RUNNING`, not whether every device is online; simulation uses its demo setting. Native YAML export is rejected for HA_READY; JavaScript hosts provide `isHAReady()`.

**PROJECT_START** produces one pulse after core is RUNNING and all STATE_IN inputs are available. Connect `Q → STATE_OUT.EN`, with the calculation or `CONST REAL 33.25 → IN`. The pulse is consumed only after confirmed writes. Reconnection or input changes do not repeat it; explicitly restarting the project initializes again. Leaving EN unconnected preserves continuous output. Runtime writes await confirmation, overlapping scans are serialized, unchanged outputs are skipped and errors are reported.

Blocks JS **When project starts** now waits before its first condition for RUNNING and required states, for up to 60 seconds with a visible timeout error. Sensors initialized by that body are not required to have a valid prior value. A partially executed Blockly initialization is never blindly replayed. Native Blocks A retain their HA startup trigger.

Sensor YAML export uses the existing Studio event bridge and requires the running app and WRITE permission; firing an event is not synchronous confirmation. JavaScript export requires `setSensorState(entity, value)` resolving after confirmation. PROJECT_START native export requires an automation; the runtime/JavaScript host supplies the boot flag. Credentials are excluded; simulation never writes to HA.


## New function plans with names and folders {#neue-funktionsplaene}

From **0.1.133**, **New project → Function plan** opens **Name**, **Folder** and an automatically derived **ID** for every new plan. Enter a name, choose an existing folder and select **Create**.

Each new plan starts empty. Multiple plans can be edited, saved and reopened independently. Creating a plan no longer jumps to the first existing function plan. Colliding IDs receive a unique suffix. **Cancel** creates no plan.

Existing plans, folder assignments and settings are preserved. Stopped plans can be deleted like other projects. The HA test saved two new plans in different folders and reopened them after reloading; the existing plan retained its four blocks and two connections.

## Invert a signal in the function plan

### 1. Open the plan and add the blocks

Open the function plan from the project tree. In the palette search for `STATE_IN`, `NOT` and `STATE_OUT`, and click each to add it. Drag each block by its header to place them left to right in that order.

### 2. Configure the input

Open the settings for `STATE_IN` using the gear. Enter the entity ID of your test sensor or helper. The demo uses `binary_sensor.bewegung`. Set the signal type to `BOOL` and the demo input to `TRUE`.

### 3. Configure the output

Open the settings for `STATE_OUT`. Enter a suitable target entity ID. The demo uses `light.flur`. Leave output mode set to `BOOL`. A Boolean signal is either `TRUE` or `FALSE`.

### 4. Wire the pins

Drag from the round **Q** output of `STATE_IN` to **IN** on `NOT`. Then drag from **OUT** on `NOT` to **IN** on `STATE_OUT`. The canvas header should show three blocks and two connections.

### 5. Run the simulation

Click **Simulate** (the flask icon). The input shows `Demo: true`. `NOT` inverts the value, so `STATE_OUT` shows `Demo: false`. The simulation uses demo values and leaves the real light unchanged.

### 6. Check the opposite case

Set the demo input to `FALSE` and simulate again. The output should now show `true`. Use the reset simulation button to clear simulation state. Save the project to keep the plan.

[![Function plan with STATE_IN, NOT and STATE_OUT. The demo input is true and the output is false.](/images/logic-studio/user-guide/function-plan-walkthrough-en.jpg)](/images/logic-studio/user-guide/function-plan-walkthrough-en.jpg)

If a wire is rejected, check both pin types. If the simulation reports a missing entity ID, check the input and output settings. Use the simulation button here. **Play** in the project toolbar starts the runtime.

## Features

### Canvas

Drag, move and connect blocks. Zoom or fit the whole plan.

### Parameters

Select a block to set a timer duration or counter target.

### HA bindings

Choose an entity for the signal and an approved HA action for the output.

### Simulation

Toggle inputs and follow signal values at the pins.

### Breakpoint and single step

Pause and advance one scan to inspect the values.

### Auto layout and pinning

Arrange the plan while keeping pinned blocks in place.

### Play and live diagnostics

Start the saved plan and inspect live values and errors.

### Persistent counters and latches

Enable storage to keep values across app restarts. Editing the plan can reset them.

## If something goes wrong

If a connection is refused, compare the types of its pins.
