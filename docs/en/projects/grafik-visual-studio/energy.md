---
title: Energy – Widgets
description: Energy flow, consumption, battery and prices as a separate Home Assistant widget set.
---

# Energy – Widgets

**Since Studio 0.1.308:** The existing Energy package 0.1.1 gains optional [native HA long-term statistics and one to four separate fixed energy tariffs](./editor#energy-statistics), including archived sources without live entities. Both groups start disabled; Recorder remains the default. Check complete-hour/data-gap limits, fixed-price assumptions and local/live verification.

**Energy 0.1.1** is a separate external set for **Grafik Visual Studio 0.1.255 or newer**, independent of Industrial. Entity selection and live readings work in editor and runtime. Period selection changes the runtime dashboard locally without writing Home Assistant states.

## Original project and attribution

The reference is [ioBroker.vis-2-widgets-energy](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy) by **bluefox / GermanBluefox and contributors**, licensed under **MIT**. See the [original documentation](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy/tree/main/docs/en) for the ioBroker version. Inspected revision: [d0a53871](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy/commit/d0a53871ea7e57c5100de2a1f2ef7b2ee82059c7), October 7, 2026.

Energy is an **independent Home Assistant adaptation by rockbaer2007**, not an unchanged port or an official ioBroker release. Rendering, icons and HA integration are newly implemented; original React/vis-2 code and images are not embedded. The package also includes attribution and license information.

## Images

These runtime images use **test data**, not live measurements.

![Energy distribution between grid, house, PV, battery and wallbox](/images/grafik-visual-studio/energy-distribution.png)

| Battery | Dynamic electricity price |
| --- | --- |
| ![Battery charge, power and remaining time](/images/grafik-visual-studio/energy-battery.png) | ![Hourly prices with cheap and expensive hours highlighted](/images/grafik-visual-studio/energy-price.png) |

## Installation

1. Update Studio to **0.1.255 or newer**, then reload with **Ctrl+F5**.
2. [Download ugso.energy.wg](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/raw/master/ha_grafik_visual_studio/packages/energy/ugso.energy.wg).
3. Install through **Settings → Widget packages → Local**. **Energy** appears in the palette.
4. Insert a widget and use **…** to select its Home Assistant entities.

The package contains eight declarative widgets, original SVG palette icons and license/instructions, without executable package code. [Source and package instructions](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/ha_grafik_visual_studio/packages/energy).

## The eight widgets

| Widget | Features and sources |
| --- | --- |
| Energy distribution | House and grid plus **1–10 additional nodes**. Each has a name, color, power entity, factor, reversible flow and optional second reading/unit. Animation can be disabled. |
| Energy consumption | Up to **six Recorder series**, bar or line chart, counter differences or sums of individual consumption amounts; hourly/daily/monthly buckets by period. |
| Consumption comparison | Live values from up to **six devices**, bar/line/pie, sorting, per-series color and unit. Mixed units are not combined on one axis. |
| Period selector | Day/week/month/year, date and Previous/Today/Next. One selector can control multiple history widgets on the same page. |
| Self-sufficiency and self-consumption | Two rings from production, grid import/export and optional house consumption. Without a house entity it is calculated from the balance. |
| Battery storage | Charge, power, capacity, stored energy and estimated time to full/empty. Configurable charging sign and W/kW power. |
| Energy costs | Consumption × purchase price + base fee per calendar day − export revenue; live energy counters or Recorder period. Configurable currency. |
| Dynamic electricity price | JSON state or attribute, hourly bars, current/cheap/expensive hours and average. Negative prices are preserved. |

## Units and unknown values

Set **factors explicitly**, e.g. `0.001` for Wh → kWh or W → kW. Power is not automatically integrated into energy. Self-sufficiency requires matching quantities and units: either power or energy from the same period.

Positive grid values mean import, negative values export. A configured separate export source replaces the negative grid component. Positive distribution node values flow toward the house by default; enable **reverse flow** for consumers or batteries using the opposite sign convention.

Missing or invalid sources show **—**, without fabricated preview measurements. Zero denominators produce unknown ratios. Remaining battery time is an estimate from current power and capacity, not a prediction of future operation.

## Recorder and period selection

History and historical costs require numeric entities retained by the **Home Assistant Recorder**. Enter the selector widget ID from the same page in **period selector ID**, e.g. `widget-3`. Without a linked selector, the widget uses its own period/date. Empty date means today.

**counter** calculates differences from held Recorder states. Unknown states or counter resets create gaps; resets are not counted as consumption. **sum** adds individual consumption amounts and must not be used with cumulative counters. Current periods include only recorded data; future buckets stay unknown. Total costs require valid complete data in the already recorded part.

Limits: **366 days**, **six entities**, **20,000 states per series**. Excessive responses are rejected with a notice rather than silently truncated. Calendar boundaries use the local browser time zone. Older periods may be unavailable due to Recorder retention. These limits apply to Recorder mode. Studio 0.1.308 adds optional [native HA long-term statistics](./editor#energy-statistics) (eight statistic IDs, hourly changes in kWh); no ioBroker history instances or automatic power integration. Base fees cover the selected calendar period; live counters must match that period.

## Real meter test {#real-meter-check-323}

Tested on 22 December 2026 with Studio 0.1.323 / HA 2026.12.3 on Raspberry Pi after a complete backup: two real MQTT meters, each supplying power, import and export, plus two local price helpers. Read-only access, no device commands. Live displays and a separate fixture survive saving/reloading. Both Recorder consumption series advance automatically; the completed native statistics hour matches counter differences independently exported from HA. All six sensors report “No problem” in statistics; no isolated runtime errors.

Two separate tariffs with distinct statistic IDs and fixed import prices are saved and checked. **A positive daily total-cost display remains unverified:** sensors were created at midday, leaving morning hours missing. Missing coverage remains unknown rather than becoming zero. After midnight, wait for at least one completed statistics hour of the new day, then verify both costs and their sum. Fixed widget prices are separate settings; price helpers are not automatically used as historical price series. No reproducible app defect or new app ZIP required. [DE/EN/FR report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/meter-recorder-tariffs-20261222.md).

## Multi-hour Raspberry Pi report {#multi-hour-check-323}

**Verification dated 22 December 2026: Studio 0.1.323 / HA 2026.12.3.** After a fresh full backup, two real MQTT meters were observed in a separate test copy for **2 hours 8 seconds, with 112 timestamped samples**, without manual reloads during the observation period. Projects and settings were preserved; no devices were operated and no statistics values were changed.

- Both Recorder consumption series advanced automatically. Two hour transitions also appeared in native HA long-term statistics without manual status queries.
- Two completed hourly intervals matched independently exported HA history data exactly for each meter. Completed hourly values remained stable.
- Subsequent saving, reloading the separate runtime and the entire app frame, and reopening the test project passed. Sources, three test widgets and separate fixed tariff assignments were retained; live values continued updating.
- The final runtime diagnosis reported no isolated errors; all five project-wide services were active. One DOM sample captured a redraw with no chart titles; the next check about five seconds later was complete. No persistent empty-data display was observed. Samples are not a continuous screen recording; the largest interval was about two minutes.

**Daily costs remain a separate pending check.** Morning hours were still missing on the creation day, so individual costs and the total correctly remained unknown. A follow-up on the same day confirmed this coverage gap. Hourly comparisons do not verify a complete daily bill. Repeat only at the user's request after a day boundary, with complete coverage from midnight and at least one completed statistics hour; no automatic follow-up was scheduled. Fixed widget prices are not dynamic bindings to price helpers.

This public report contains no private meter readings, consumption or price values, costs, credentials or raw exports. Detailed measurement evidence remains local. This run found no reproducible application defect; no new application version or ZIP was required.

## Daily costs checked after a power outage {#daily-cost-outage-323}

**Follow-up on 23 December 2026 with Studio 0.1.323 / HA 2026.12.3 on Raspberry Pi, after a fresh full backup.** Positive separate costs for both tariffs and their combined total have now been independently verified for the completed part of the current day **from midnight to 17:00**. This confirms the previously pending positive daily-cost display for that period; it does not establish a completed 24-hour bill.

- All **17 completed hourly intervals per import meter (34 values)** match independently exported HA history data exactly. Both daily export-counter differences also match; no counter reset was observed. Fixed tariff assignments and costs were independently checked separately and as a total.
- The power outage is visible as `unavailable` and `unknown`, followed by numeric states returning. This does not determine the exact outage duration. **No claim of uninterrupted Recorder availability:** The Recorder consumption chart omits the affected hour, while native HA statistics include it. Its energy amount and the daily differences match cumulative counter readings at the time boundaries. This confirms amounts and fixed costs for the checked period, not second-by-second load distribution during the interruption. No gap was artificially filled and no statistics values were changed.
- Editor and separate runtime show identical results; completed values survive a runtime reload. Current Recorder values update automatically but only enter the native cost total after the hour completes. No isolated errors in runtime diagnosis; all five project-wide services active.
- Projects, settings and tariff sources preserved. No project definition changed or saved, no devices operated and no restart triggered. Temporary history filters restored. No new application version or ZIP required.

**Still pending:** Independently compare a fully completed daily bill after the next day boundary; this test proves neither a finished 24-hour day nor uninterrupted availability throughout a whole day. No automatic follow-up scheduled. Earlier pending daily-cost notes above describe the position on 22 December; they are resolved for the current-day period now checked.

Private counter readings, consumption, price and cost values, exact outage timestamps, credentials and raw exports remain local. This report publishes only the test scope, outcome and limitations.

## Price data

Arrays can come from a state or selected attribute, optionally wrapped in `prices`, `today`, `data`, `values` or `result`. Automatic time fields: `startsAt`, `start_timestamp`, `start`, `date`, `x`; price fields: `total`, `marketprice`, `price`, `value`, `y`. Custom field names are supported. Times may be ISO, seconds or milliseconds. A numeric array represents hours starting at local midnight today.

Use factor **100** for EUR/kWh → ct/kWh or **0.1** for EUR/MWh → ct/kWh. Future-only mode, hour count, cheap/expensive hour counts and highlight colors are configurable.

## Differences from the original

The eight widget categories follow the original concept, with settings and data integration adapted to Studio and Home Assistant. This first version uses local period selection and Recorder states rather than ioBroker OIDs/history. It does not reproduce all vis-2 layout/chart options or provide direct device writes.
