---
title: "MQTT Distributor: Keller script for ioBroker"
description: "Zigbee2MQTT · ioBroker · Keller 1.1.2 · MQTT"
---

# Zigbee2MQTT Keller – ioBroker example 1.1.2

[DE](/projects/mqtt-distributor/) · [EN](/en/projects/mqtt-distributor/) · [FR](/fr/projects/mqtt-distributor/)

The standalone script runs in the ioBroker JavaScript adapter, not on the MQTT distributor. It uses **MQTT Broker/Client** (`mqtt.0`) and original Zigbee2MQTT messages plus `zigbee2mqtt-keller/bridge/devices` metadata. The separate `mqtt-client.0` adapter and HA discovery are not required. The distributor installer does not install or start this example in ioBroker.

Example for the UGSo MQTT Distributor: JSON splitting, roles, units and a shared MQTT command path. Standalone script 1.1.2; broker/installer remains 0.1.5.

[GitHub](https://github.com/rockbaer2007/ugso-mqtt-distributor/tree/main/examples/zigbee2mqtt-keller) · [JavaScript 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.js) · [ZIP 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.zip) · [Domain 1](https://opensource.ugso-software.de/en/projects/mqtt-distributor/) · [Domain 2](https://ugso-opensource.net/en/projects/mqtt-distributor/)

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

