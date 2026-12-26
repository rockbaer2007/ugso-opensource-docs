---
title: RF MQTT Manager
description: Sonoff RF Bridge 433 / Tasmota · MQTT · Home Assistant · 0.1.7
---

# UGSo RF MQTT Manager

[DE](/projects/rf-mqtt-manager/) · [EN](/en/projects/rf-mqtt-manager/) · [FR](/fr/projects/rf-mqtt-manager/)

Local Home Assistant integration for learning RF codes from several MQTT sources.
Version **0.1.7**, Home Assistant **2026.12 or newer**. Receive only.

**Tested with a Sonoff RF Bridge 433 running Tasmota firmware.**

[Release and ZIP](https://github.com/rockbaer2007/ha-rf-mqtt-manager/releases/latest) ·
[Documentation](https://opensource.ugso-software.de/en/projects/rf-mqtt-manager/) ·
[Second domain](https://ugso-opensource.net/en/projects/rf-mqtt-manager/)

## Features

- Up to 20 independent MQTT sources with configurable topic, code path and optional timestamp path. Example: `tele/rf_bridge/RESULT`, `RfReceived.Data`, `Time`.
- Add sources from the administrator sidebar panel **RF MQTT Manager**. Each source has its own native HA configuration entry; all use the existing HA MQTT connection.
- Learning duration per source: 1–600 seconds (default 60). Manual mode runs until stopped, at most 10 minutes; remaining time is displayed. Off after restart. At most 100 recent messages in memory. Assign codes explicitly; several codes may belong to one device.
- Source, actual topic and code identify a reception. Identical codes from different sources remain separate by default; additional receivers require explicit selection.
- Three native entities per button device: pulse binary sensor, button-press event and image.
- Default pulse: 0.5 seconds after the last matching packet. Repeated packets restart the timer.
- Optional separate motion binary sensor with `device_class: motion`. Enable it in the device editor. Default reset after 10 seconds without a matching packet; configurable from 0.5 to 3600 seconds. Motion and pulse have independent timers.
- Default event debounce: 0.15 seconds of radio silence; zero produces an event for every packet. Matching packets extend motion even when event debounce groups them.
- A new reception with the same code and the same sender timestamp still counts. Reception time and debounce determine events, rather than comparing sender timestamps.
- Retained messages do not trigger entities. Pulse and motion start off.
- Shared image gallery with previews: PNG/JPEG/WebP, up to 2 MB per image. Exact content hashes prevent byte-identical duplicates. Reuse an existing image; images still assigned to devices cannot be deleted.
- Native authenticated HA image entities; no public upload directory or external image requests.
- UUID-based identifiers survive editing. Existing MQTT entities and automations are not modified.

## Screenshots

These screenshots were supplied for publication and show the German interface of
0.1.7. Names, topics and RF codes belong to the illustrated example configuration;
use your own values for your installation. A prepared MQTT source does not prove radio reception.

### MQTT sources

Four configured sources with separate topics, each shown with a 120-second learning
duration, manual start limited to 10 minutes, and stop.

[![Four MQTT sources with learning duration and manual start](/images/rf-mqtt-manager/mqtt-sources.png)](/images/rf-mqtt-manager/mqtt-sources.png)

### Device overview

Motion detectors and window/door contacts with device pictures, codes,
open/closed mapping and explicitly selected additional receivers.

[![Device overview with detectors, contacts and multiple receivers](/images/rf-mqtt-manager/devices.png)](/images/rf-mqtt-manager/devices.png)

### Learning and image gallery

Learning selection and combined adoption (shown without received entries), plus reusable
device pictures. Learning is off in this view; assigned pictures are protected from deletion.
Click an image to open it at full size.

[![Learning selection and shared image gallery](/images/rf-mqtt-manager/learning-and-gallery.png)](/images/rf-mqtt-manager/learning-and-gallery.png)

## Installation and updates

Back up Home Assistant first. Download the release ZIP and extract its
`custom_components/ugso_rf_manager` directory into `/config/custom_components/ugso_rf_manager`.
The ZIP already contains the `custom_components` prefix: extract into `/config`,
not into another nested `custom_components` directory. Restart HA Core once.

Open **Settings → Devices & services → Add integration** and search for
**UGSo RF MQTT Manager**. Add the first source, then add further sources and devices
in the sidebar panel. An operational HA MQTT integration is required; no second
broker or separate credentials are needed.

Alternatively add this repository to HACS as a custom repository, category
**Integration**, and download it there. Publication does not imply inclusion in
the default HACS catalogue.

For updates replace only the program directory. Keep the integration, devices and
HA registry entries: do not delete and recreate them. This preserves settings,
UUIDs and entity IDs. Store backups outside `custom_components`.

## Learning and automation

Select a source, start learning, then operate the RF transmitter. Create a device
from the received code and optionally select an existing gallery image or upload
one. For a motion detector enable motion and set its reset delay.

Use the pulse sensor for a short on/off signal, the native press event for button
actions, or the motion binary sensor for HA motion automations. Use the actual
entity ID assigned by HA. Existing automations are not reassigned automatically.
No RF or device-control commands are transmitted.

## Open/closed contacts in 0.1.4

1. Start learning on the appropriate source, then open and close the contact.
2. Tick the checkboxes beside two distinct codes. Repeated packets appear once per
   source, topic and code; selection survives automatic refreshes.
3. Choose **Auswahl übernehmen** (use selection) and assign **Code für OFFEN**
   (open) and **Code für GESCHLOSSEN** (closed), a name, door/window type and an optional gallery image.
4. Verify both assignments against the transmitter, then save.

A single selected code can still create a button device. A pair must belong to the
same source and actual topic. Reception order is not authoritative: explicitly
check which code means open and which means closed.

The new contact has one native binary sensor with door/window `device_class`:
`on` means open and `off` closed. There is no reset timer and no extra pulse or press
entity for the contact. Its native image entity remains available as a separate
image feature. Before its first reception the contact is unknown. A normal restart
restores its last known state if the code mapping is unchanged. This is not a new
physical reading: lost packets or changes while HA was offline cannot be detected.
Changing the open/closed mapping resets the state to unknown until the next packet.

Existing individual devices may continue using the same codes. They are neither
deleted nor converted, preserving all old IDs. A second contact with overlapping
codes from the same source/topic is rejected. Reassign automations explicitly if wanted.

## Receive through multiple sources in 0.1.5

Enable **Über mehrere Quellen empfangen** in the device editor. Explicitly tick each
additional source and provide its **actual device topic**. Codes must refer to the same
physical transmitter. This works for buttons, motion detectors and open/closed contacts,
preserving the name, device UUID and entity IDs.

The option is off by default. Newly configured sources never join automatically. The
primary source still owns the HA entities and must remain loaded even when an additional
receiver provides packets. Unselected sources and different topics cannot trigger the device.

The **duplicate window** is adjustable per device from **0 to 10 seconds**. Missing
settings retain the 0.5-second default; 0 disables the filter. For receivers delayed
by 1–1.8 seconds, **2.5 seconds** is a useful starting point.
The same code from different selected receivers within that window is treated as a
duplicate reception. Button events fire once, even with event debounce set to zero.
Copies extend pulse/motion timers that are still active. Finished timers stay off,
so a delayed copy cannot create a second on-pulse. Contacts do not reapply
these copies: a delayed open copy cannot reopen an already closed contact within this window.

The window uses reception time, not the transmitter’s second-resolution timestamp.
New presses from the same receiver follow normal device debounce. Very fast identical
presses through alternating receivers within the configured window may be grouped; later copies outside
the window cannot reliably be distinguished from a new press. Turning the option off
only removes additional receiver bindings, never devices or entities.

## Limits and troubleshooting

This version supports buttons, optional motion and open/closed contacts.
Tamper states, RF protocol decoding and RF transmission are not included. Lost
radio packets cannot be reconstructed. Differently compressed or cropped images
can have different hashes despite looking similar.

Limits: 20 sources, 256 devices, 30 images / approximately 12 MB of image data.
Device and gallery data use HA Store and belong in HA configuration backups.
If no reception appears, check the exact MQTT topic and JSON code path using the
HA MQTT listener. Retained packets are intentionally ignored. The panel requires
an administrator account; the HA log provides integration errors.

## Validation and development

0.1.7: **65 Python tests and Node panel tests** pass. Additional regressions ensure
that delayed receiver copies cannot restart a finished pulse or motion state.
Active timers continue to extend.

0.1.6: **62 Python tests and Node panel tests** pass. Native tests filtered a copy
delayed by 1.867 seconds with a 2.5-second window; a delayed open copy left the contact
closed. Short learning duration expired automatically; manual start showed 600 seconds
remaining and could be stopped. The 10-minute boundary is additionally covered by
a controlled-clock unit test. [Validation](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

0.1.5: **53 Python tests and Node panel tests** pass. Native tests used two isolated
MQTT sources for one device: duplicate reception was detected, and the contact opened
through the second receiver and closed through the first. Selection and contact state
survived reloading. Existing devices stay separate unless explicitly configured.
No RF transmissions; temporary test objects were removed. [Validation](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

0.1.4: **44 Python tests and additional panel regression tests** pass. Native checks
on HA Core 2026.12.3 cover checkboxes, assignment dialog, open/closed state, door/window
classes, initial unknown state and restoration when reloading the test source.
Temporary source and contact removed afterwards. All 17 existing entity IDs and
existing device/image data preserved. A stale connection warning is cleared after
a successful API connection. [Validation report](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

The user confirmed the real Sonoff/Tasmota test. Native tests on HA Core 2026.12.3
also verified source isolation, retained-message handling, images and stable IDs.
Synthetic MQTT tests measured approximately 0.501 seconds per pulse; two packets
2.361 seconds apart kept motion on for 12.362 seconds, ending 10.001 seconds after
the last packet. Temporary test objects were removed; no device commands sent.

35 deterministic local tests pass. HA interfaces are stubbed in unit tests;
native HA tests provide additional compatibility coverage. Codes, topics, photos
and configuration backups not explicitly approved for publication are not published.

```sh
python -m pip install Pillow voluptuous
python -m unittest discover -s tests -v
node --check custom_components/ugso_rf_manager/panel.js
node tests/panel.test.cjs
python scripts/package.py
```

