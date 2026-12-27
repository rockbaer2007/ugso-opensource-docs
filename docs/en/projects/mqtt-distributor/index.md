---
title: "MQTT Distributor: settings and ioBroker example"
description: "MQTT Distributor 0.1.7 · export/import · independent targets · Keller 1.1.2"
---

# MQTT Distributor 0.1.7 and ioBroker example 1.1.2

[DE](/projects/mqtt-distributor/) · [EN](/en/projects/mqtt-distributor/) · [FR](/fr/projects/mqtt-distributor/)

The standalone script runs in the ioBroker JavaScript adapter, not on the MQTT distributor. It uses **MQTT Broker/Client** (`mqtt.0`) and original Zigbee2MQTT messages plus `zigbee2mqtt-keller/bridge/devices` metadata. The separate `mqtt-client.0` adapter and HA discovery are not required. The distributor installer does not install or start this example in ioBroker.

Example for the UGSo MQTT Distributor: JSON splitting, roles, units and a shared MQTT command path. The standalone Keller script remains unchanged at 1.1.2; the broker/installer is 0.1.7.

[GitHub](https://github.com/rockbaer2007/ugso-mqtt-distributor/tree/main/examples/zigbee2mqtt-keller) · [JavaScript 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.js) · [ZIP 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.zip) · [Domain 1](https://opensource.ugso-software.de/en/projects/mqtt-distributor/) · [Domain 2](https://ugso-opensource.net/en/projects/mqtt-distributor/)

## Distributor 0.1.7: independent connections and settings

[Installer and ZIP 0.1.7](https://github.com/rockbaer2007/ugso-mqtt-distributor/releases/tag/v0.1.7) · [Test report](https://github.com/rockbaer2007/ugso-mqtt-distributor/blob/main/docs/TESTBERICHT.md)

User changes reload the password file without restarting the central broker. Disabling, removing or changing a password disconnects only clients attributed through current authentication logs and TCP connections. Incomplete attribution or missing kernel support rolls the change back. Each MQTT destination has its own service; changes affect only that destination. Only changing the central MQTT port restarts the broker. Installing this architecture update restarts the services once.

The **Restrict Zigbee return path to commands** option protects current states against old messages from a destination broker. For complete base filters such as `zigbee2mqtt/#`, `zigbee_garten/#` or `z2m/#`, states travel to the destination; only `/set`, `/get` and `/bridge/request/...` return. Device names containing slashes are supported. Other data ranges remain bidirectional. HA discovery configuration travels only to the destination; only a new, non-retained discovery status message may return. Stored Zigbee commands are discarded on reconnection; send new commands without Retain.

Under **Backup, export and import**, **Export settings** downloads a JSON file containing server settings, users, destination credentials and discovery mappings with their IDs. **It contains unencrypted destination passwords and password hashes. Store it securely and do not publish it.** MQTT measurements, broker persistence and internal status credentials are excluded.

To import, select the file, choose **Check import**, read the preview and choose **Apply import**. A backup is created first. Matching usernames and destination/discovery IDs are updated; additional existing entries remain. The local IP and network boundary remain unchanged. A different discovery installation ID is rejected if values already exist. Existing local measurements remain intact; importing an unchanged export does not restart connections. Configuration changes require a new preview. The export does not replace a full Pi backup. The current web interface uses German button labels.

0.1.7 also fixes the loss of retained messages when Paho's outgoing queue is full. A separate FIFO buffer retries delivery while network callbacks remain free. Each direction is limited to 4096 messages and 16 MiB. Overload rebuilds only the affected destination service. The new load test delivers all 120 retained values despite a Paho queue of only two slots and just one unacknowledged packet at a time. The failure was first reproduced with 0.1.6. Linux tests use the distribution packages and additionally Paho 2.1.0 as used by Debian Trixie.

Test status: local and isolated Linux tests passed, including MQTT 5/3.1.1, return-path filtering, independent destination restarts, targeted user disconnection and import without restart. 0.1.7 is installed on the Pi; all 95 Python checks and export, preview and unchanged import passed. An own temporary test user was selectively disabled and then removed. Six existing TCP connections and both destinations stayed connected; settings and destination IDs remained unchanged. After the update, 532 checked HA entities were available again without another manual HA-online announcement. Automatic HA changes and new timestamps in all four ioBroker data ranges were observed passively. Optional values that were already unknown were not assigned artificial states. This is a short follow-up, not a long-term result for every sensor. No devices were switched; private measurements are not published.

## Setup

Back up the existing script, object definitions and states. Preserve existing CONFIG settings, IDs and the target root when updating. Do not delete points. Configure `MQTT_INSTANCE`, `BASE_TOPIC` and `ROOT`; defaults are `mqtt.0`, `zigbee2mqtt-keller` and `0_userdata.0.zigbee2mqtt_keller`. Source objects must retain the original topic in `native.topic`.

**Before starting, select `MODE: 'preview'` and `ENABLE_COMMANDS: false`. The unchanged file contains the operating settings `apply` / `true`.** Preview only logs; it creates no objects and sends no commands. Run only one script version at a time. After reviewing the result, select `apply` to maintain the points; leave commands disabled until control is explicitly wanted. The script does not change broker credentials or adapter permissions.

## Values and commands

One point per property: `ROOT.devices.<encoded device>.values.<property>`. Writable switches are `boolean` / `switch`; ON/OFF become true/false. There is no separate `.set.*` point. Spaces, underscores and dots have collision-free encoding; original MQTT device names remain unchanged.

Only a new valid user write with `ack=false` may publish to the original device topic plus `/set`, with retain disabled. A newer MQTT report confirms it with `ack=true`. A missing confirmation produces a quality error after 30 seconds; commands are never retried automatically. Startup, received reports and preview send no commands. Old writes are not replayed.

## Roles, units and preservation

Numeric Zigbee2MQTT `exposes` supply matching roles and units: power `value.power` / W; energy including daily/monthly totals `value.energy` / kWh; voltage/current `value.voltage` / V and `value.current` / A; temperature `value.temperature` / °C; humidity `value.humidity` / %; battery `value.battery` / %; link quality `value` / lqi; frequency, pressure and illuminance `value.frequency`, `value.pressure`, `value.brightness` with Hz, hPa, lx as examples. Other supported reported units are preserved, without conversion. Writable numeric limits remain `level`.

Missing metadata is not guessed. Late device metadata enriches owned generic points from the last received MQTT report. Before changing an owned definition, the complete previous object/state is saved and read back at `ROOT_helper.backup`. Custom names, meaningful roles, existing units, custom configuration and ACL are preserved. Foreign points are rejected. Only the precisely recognized old `mixed` format is repaired; unknown type changes are not forced. Definition repairs require the JavaScript adapter's existing `setObject` permission, which the script does not enable itself.

## Validation on 27 December 2026

Verified with ioBroker JavaScript adapter 10.8.0 and MQTT Broker/Client: 14 local tests passed; four appliance switch points were `boolean` / `switch`. Passive observation confirmed new reports from three sources and changes in four target values. All 91 final object definitions, roles, units and IDs remained unchanged. Real reception also created five points for a newly reporting sensor. No device commands were sent during testing. This is not a long-term guarantee for every sensor; private measurements are excluded.

Offline checks:

```bash
node --check zigbee2mqtt-keller-json.js
node --test test.cjs
```
