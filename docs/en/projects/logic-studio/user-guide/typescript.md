# TypeScript

## Project data, responses and calendars · 0.1.141

Eight new Blocks JS additions and matching JS/TS APIs: virtual data points with name, type, unit, initial value and persistence; Companion notifications with one to three response branches configured through a gear; read-only calendar queries with time/title filters. Existing projects and permissions are preserved. Blocks A retains native HA features.

JS/TS durations are milliseconds. Definitions restore saved values on the next project start; back up app data. Notifications require a Companion service with WRITE/EVENT permissions. Calendar queries are read-only and require READ.

`ha.defineDataPoint`, `ha.setDataPoint`, `ha.getDataPoint`, `ha.dataPointEntity`, `ha.notifyWithActions`, `ha.calendarEvents`.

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


[Complete guide and limitations](./blocks-js#projekt-daten-antworten-kalender)

## New state and timing functions · 0.1.140

Since **0.1.140**, JavaScript and TypeScript also expose `ha.actionAndWait`, `ha.binaryStatus`, `ha.onStateFor`, `ha.onThreshold`, `ha.debounce`, `ha.throttle`, `ha.cancelGate`. API durations use milliseconds. State actions require existing read/write permissions. Results contain ok and reason (success, timeout, action_error, disconnected).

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

[Guide with timing rules, limits and all blocks](./blocks-js#zustandswerkzeuge)

Since **0.1.136**, HA write APIs return promises. For ordered execution, use `await ha.setSensorState("sensor.example", 1.5);` and then read with `ha.readState("sensor.example")`. The sensor API waits for HA confirmation and makes the confirmed value available in the readable snapshot. `await ha.callAction(...)` waits for request acceptance, not a physical device movement. Timers and explicit callback blocks remain separate continuations. 99 local tests passed; Additionally live-tested on 28 November 2026 after a full backup on HA 2026.11.3 (.193, port 80): Blocks JS state/attribute branches, writing before debug, decimal input without Enter, the previous-code warning and log clearing. Test values restored, projects and permissions preserved; examples stopped. [Live test evidence](../#zustandstrigger-reihenfolge).

## First example

The screenshot contains a deliberate type error. A variable declared as `number` is assigned the text `'42'`.

1. Choose **New project → TypeScript** and enter the code shown. The second line, `ha.log(String(zahl));`, logs the value as text.
2. Start a **test run**. The log explains that text cannot be assigned to a number. Use the line link to jump to line 1.
3. Remove the quotes around `42` and run the test again. The log should show `42`.

[![TypeScript assignment with the type error and a link to line 1](/images/logic-studio/user-guide/typescript-en.png)](/images/logic-studio/user-guide/typescript-en.png)

## Features

### Types

A type describes valid values. `number` requires a number and `string` requires text.

### Type checking

Checks declarations, assignments and calls. Fix the highlighted line and check again.

### Completion and signatures

Use API suggestions and read which arguments a function expects.

### Test run and errors

Test with simulated states. Execution errors point back to the original TypeScript line.

### Global functions and autostart

Select exported functions from global scripts and configure autostart per project.

### Play and log

Save before starting Play. Use the log to check output and errors.

## If something goes wrong

Convert state text to a number before using it in calculations.
