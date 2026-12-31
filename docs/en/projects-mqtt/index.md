# UGSo HA Apps

**Project status:** The original **UGSo Logic Studio** and **Blocks for HA** are archived / deprecated. Their guides and existing projects are preserved. **HA Logic Studio Pro remains current.**

The shared repository is the central publishing location for all UGSo Software Home Assistant apps: MQTT apps, Grafik Visual Studio, Blocks for HA and future projects. Each app has its own subdirectory, version and documentation. The existing repository URL is retained.

## UGSo HA Apps and other projects

Version numbers below identify earlier documented feature snapshots, not automatically the latest release. Follow each project link for its maintained status and current downloads.

| Project | Documentation |
| --- | --- |
| [UGSo MariaDB Hygiene Manager](/en/projects/mariadb-hygiene-manager/) | 0.1.13: MariaDB extension of RS DB Hygiene Manager. Fundamental development by Andreas Felsch / Raketenschnecke; UGSo extended and adapted it. SQLite read-only verification, load controls and local-to-repository App transfer documented. |
| [Festtags-Card-Editor](/en/projects/festtags-card-editor/) | 0.1.12: five Christmas schedules, observance sensors, own images/GIFs and snowfall with pixel diameter. GIF and 30 animated particles confirmed in Chrome; DE/EN/FR docs. |
| [HA Logic Studio Pro](/en/projects/logic-studio/#ha-logic-studio-pro) | **Current.** Shared environment with function plans, Rules, Blocks A, Blocks JS, JavaScript, TypeScript and HA-YAML, plus project management and runtime. |
| <img class="package-icon" src="/images/logic-studio/icon.svg" width="32" height="32" alt="" aria-hidden="true"> [UGSo Logic Studio (archived)](/en/projects/logic-studio/#ugso-logic-studio-archive) | **Archived / deprecated.** Status package 0.1.13, editor 0.1.12. No further development; existing projects, settings and exports remain usable. |
| <img class="package-icon" src="/images/packages/projects-dashboard-user-manager.png" width="32" height="32" alt="" aria-hidden="true"> [Dashboard User Manager](/en/projects/dashboard-user-manager/) | 0.1.4: user checkbox columns, bulk/individual assignments, automatic DE/EN/FR interface and dashboard backup before saving. |
| <img class="package-icon" src="/images/packages/projects-callmebot.png" width="32" height="32" alt="" aria-hidden="true"> [CallMeBot Whatsapp](/en/projects/callmebot/) | Experimental HA App 0.1.4: recipient profiles, WhatsApp texts via MQTT, DE/EN/FR and matching Blockly blocks. |
| <img class="package-icon" src="/images/packages/projects-callmebot-signal.png" width="32" height="32" alt="" aria-hidden="true"> [CallMeBot Signal](/en/projects/callmebot-signal/) | Experimental HA app 0.1.0: Signal texts, phone/UUID profiles, separate MQTT namespace and Blockly profile selection in DE/EN/FR. |
| <img class="package-icon" src="/images/packages/projects-blocks-for-ha.png" width="32" height="32" alt="" aria-hidden="true"> [Blocks for HA (archived)](/en/projects/blocks-for-ha/) | **Archived / deprecated.** Status package 0.1.67, editor 0.1.66. No further development; existing projects and exports remain usable. |
| <img class="package-icon" src="/images/packages/projects-grafik-visual-studio.png" width="32" height="32" alt="" aria-hidden="true"> [Grafik Visual Studio](/en/projects/grafik-visual-studio/) | Graphical editor and runtime for HA visualizations. |

These projects live in the same repository as the MQTT apps below.

## Additional frontend extensions

| Project | Documentation |
| --- | --- |
| <img class="package-icon" src="/images/packages/projects-sidebar-colors.svg" width="32" height="32" alt="" aria-hidden="true"> [Sidebar Colors](/en/projects/sidebar-colors/) | 0.1.1: per-entry colors and opacity in the native HA sidebar editor. DE/EN/FR, synchronized per user; separate [GitHub repository](https://github.com/rockbaer2007/ha-sidebar-colors), for HACS and Marketplace. Not a Supervisor app. |
| <img class="package-icon" src="/images/packages/projects-sidebar-manager.svg" width="32" height="32" alt="" aria-hidden="true"> [Sidebar Manager](/en/projects/sidebar-manager/) | 0.1.10: colors/opacity, folders with icons, shared ordering, expanded-only separators and custom links in a new tab or iframe. DE/EN/FR, [GitHub](https://github.com/rockbaer2007/ha-sidebar-manager), HACS-compatible frontend plugin. |
| <img class="package-icon" src="/images/automation-status-card/icon.svg" width="32" height="32" alt="" aria-hidden="true"> [Automation Status Card](/en/projects/automation-status-card/) | 0.1.3: automatic list, configurable rows/scrolling, optional controls, checkbox selection and run/trace diagnostics. DE/EN/FR; verified on HA 2026.10.4. |

## Shared Add-on Repository

The MQTT projects are now primarily provided through a shared Home Assistant add-on repository. Home Assistant only needs one repository URL; after adding it, the individual projects appear separately in the add-on store.

Repository URL for Home Assistant:

```text
https://github.com/rockbaer2007/ugso-ha-mqtt-addons
```

Included add-ons:

- FRITZ!Box to MQTT
- Heizöl to MQTT
- Parcel to MQTT (development discontinued)
- <img class="package-icon" src="/images/packages/projects-mqtt-client.png" width="32" height="32" alt="" aria-hidden="true"> [MQTT-Client](/en/projects/mqtt-client/): send selected Home Assistant devices and values to ioBroker or an external MQTT broker. **0.1.16** adds live state changes with polling fallback, detailed status, confirmed cleanup of recorded obsolete retained topics, additional commands, JSON settings backup and custom TLS certificates. Existing settings remain valid; retained data is never deleted automatically. The existing HA broker stays in place.

- [Open the shared add-on repository on GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons)

The former single-project repositories remain visible as archived history and point to this shared repository.

## <img class="package-icon" src="/images/packages/projects-fritzbox-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> FRITZ!Box to MQTT

**FRITZ!Box to MQTT**

A Home Assistant app that publishes FRITZ!Box data as MQTT Discovery entities. It combines TR-064, FRITZ!Box web/Lua queries and the live call monitor.

- <img class="package-icon" src="/images/packages/projects-fritzbox-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> [Open the FRITZ!Box to MQTT documentation](/en/projects/fritzbox-to-mqtt/)
- [Open the archived single-project repository on GitHub](https://github.com/rockbaer2007/fritzbox-to-mqtt)

## <img class="package-icon" src="/images/packages/projects-heizoel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> Heizöl to MQTT

**Heizöl to MQTT**

A Home Assistant app that publishes heating-oil prices from Esyoil and Heizöl24 as MQTT Discovery entities. It currently publishes best prices and up to six provider offers per source and amount.

- <img class="package-icon" src="/images/packages/projects-heizoel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> [Open the Heizöl to MQTT documentation](/en/projects/heizoel-to-mqtt/)
- [Open the archived single-project repository on GitHub](https://github.com/rockbaer2007/heizoel-to-mqtt)
- Adapted from: [TA2k/ioBroker.heizoel](https://github.com/TA2k/ioBroker.heizoel)

## <img class="package-icon" src="/images/packages/projects-parcel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> Parcel to MQTT

**Parcel to MQTT**

**Development discontinued:** Parcel Tracker is already much further along, so we are discontinuing development of our package. We recommend taking a look at [Parcel Tracker by SoerenKaiser99](https://github.com/SoerenKaiser99/parcel_tracker). Our existing documentation remains available as an archive.

A Home Assistant app that publishes parcel tracking data as MQTT Discovery entities. The current version uses DHL account parcel lists, optional DHL tracking numbers and Hermes parcel tracking.

- <img class="package-icon" src="/images/packages/projects-parcel-to-mqtt.png" width="32" height="32" alt="" aria-hidden="true"> [Open the Parcel to MQTT documentation](/en/projects/parcel-to-mqtt/)
- [Open the package in the shared add-on repository](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/parcel_to_mqtt)
- [Open the archived single-project repository on GitHub](https://github.com/rockbaer2007/parcel-to-mqtt)
- Adapted from: [TA2k/ioBroker.parcel](https://github.com/TA2k/ioBroker.parcel)

## More Project Areas

- [Open C# Projects](/en/projects/)
- [Open Misc Projects](/en/projects-diverse/)
- <img class="package-icon" src="/images/packages/projects-atlas.png" width="32" height="32" alt="" aria-hidden="true"> [Open ATLAS](/en/projects/atlas/)
