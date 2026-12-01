# JavaScript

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

This example writes a message to the log with one line of code.

1. Choose **New project → JavaScript** and replace the sample code with `ha.log('Studio-Test');`.
2. Click the test run button at the top right. You can try the code before saving it.
3. Look for `Studio-Test` in the `message` field in the **Log**. Click **Save** to keep the draft.

[![JavaScript test run showing Studio-Test in the log](/images/logic-studio/user-guide/javascript-en.png)](/images/logic-studio/user-guide/javascript-en.png)

## Features

### Completion and signatures

Start typing an API name to see suggestions and expected arguments.

### Test values and test run

Use simulated states and check the output and errors.

### Error lines

Go to the reported line in the original source and inspect the expression.

### Global functions

Export functions from a global script and select that script in the project that uses them.

### Play and autostart

Save and start with Play. Enable autostart per project if it should start after an app restart.

### Runtime log

Read log entries after an app restart. Retention is limited by age and size.

## If something goes wrong

If HA rejects an action, check the app's approved entities and actions.
