---
title: UGSo MariaDB Hygiene Manager
description: An extension of RS DB Hygiene Manager for MariaDB, read-only analysis and an adapted DE/EN/FR interface.
---

# UGSo MariaDB Hygiene Manager

**Version 0.1.15** · Home Assistant App in the UGSo collection · DE/EN/FR interface

::: info Original development: Raketenschnecke
**The fundamental design and original development belong to Andreas Felsch (Raketenschnecke), author of [RS DB Hygiene Manager](https://github.com/Raketenschnecke/rs-db-hygiene-manager). UGSo has extended and adapted that work.**

This is a fork, not an independently developed replacement. Its cockpit, clear summary tiles, charts, tables, rule engine and forecasts build on his excellent groundwork. The original MIT license, copyright and links to the original project are retained. Many thanks to Raketenschnecke for this foundation!
:::

## What UGSo added

- MariaDB read adapter for HA Recorder: SQL/data-type adaptations, schema checks, streaming results and estimated table/index sizes.
- MariaDB load controls: bounded queries, pauses and manually resumable attribute pages with saved checkpoints. No fixed CPU quota.
- Compact UGSo interface with DE/EN/FR buttons and Auto/Light/Dark. The original project's clear data views are retained.
- Count-only preview and separate deletion integration through HA Recorder, with permissions, bounded transactions and target checks.
- Connection diagnosis and PyMySQL cleanup fixes. Backend-specific notices since 0.1.12; 0.1.13 protects inserted translations from being translated again, correcting “Attributess”.

## New in 0.1.15: automatic main-analysis continuation

MariaDB main analysis reads states, hourly statistics, five-minute statistics and events in batches of at most 5,000 rows instead of one large grouping query. Cursors and totals are checkpointed together. After three minutes, a **cancellable 30-second load-relief pause** follows; **the same job then continues automatically**. No additional click on “Start analysis” is needed. A second parallel start remains blocked.

The five-second SQL limit and adaptive query pauses remain active. **User cancellation and SQL errors are real stops**; failed SQL queries are not retried automatically. A valid checkpoint remains available for deliberate continuation. Only successful completion atomically replaces the previous results cache. Data above the initial ID bounds belongs to the next run; this is not a transactional snapshot of the active Recorder.

**Heavy attribute analysis remains separate**: it requires its own permission and receives a fresh three-minute budget after main analysis. It still resumes manually. Its interruption is correctly shown as **“Main analysis completed; attribute analysis stopped”**. Completed main analysis is no longer incorrectly reported as stopped. The SQLite workflow remains unchanged.

### Successful test on .197 · 1 December 2026

After backup and updating the existing repository App to **0.1.15**, main analysis was started exactly once and completed fully in **46:54 minutes**. Automatic pauses and continuations within the same job were observed; no additional start click and no SQL timeout. The log reported completion and the interface correctly displayed the completed run.

Rounded result displays contained approximately **10.9 million states**, **2.1 million five-minute statistics rows**, **3.5 million hourly statistics rows**, **527,000 events** and **4,498 entities**. These are displays of the analysed data, not an independent full count of the still-running Recorder.

Heavy attribute analysis was temporarily disabled with permission for this main-analysis test. Afterwards its permission was restored and the App restarted: comparison of all options matched the backed-up baseline; results and chart remained available. **No Recorder data or backups were deleted; no deletion integration was installed or activated.** This test does not qualify separate attribute analysis or deletion.

[0.1.15 test report, scope and backup](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager/blob/main/docs/RELEASE_0.1.15.md)

## Install from the collection

[UGSo HA Apps on GitHub](https://github.com/rockbaer2007/ugso-ha-mqtt-addons) · [Add repository to Home Assistant](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Frockbaer2007%2Fugso-ha-mqtt-addons) · [Source and MIT license](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager) · [Release ZIP](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ugso-mariadb-hygiene-v0.1.15)

Add the repository in HA's App store, then install **UGSo MariaDB Hygiene Manager**. The separate integration is unnecessary for read-only analysis and is not installed or enabled automatically.

### Configure MariaDB

`db_typ: mariadb` is the default. The official MariaDB App normally uses host `core-mariadb`, port `3306`. Database and credentials must match the existing Recorder source. Use a separate SELECT-only account for analysis. An optional TLS CA enables certificate and hostname verification. Keep the existing Recorder URL; this App does not automatically migrate history.

### Configure SQLite

Select `db_typ: sqlite`. The usual path is `/homeassistant/home-assistant_v2.db`; the file is opened read-only. The inherited SQLite analysis path remains available. MariaDB query timeouts and resumable MariaDB attribute pages are not a SQLite load guarantee.

## Replace a local installation with the repository App

**An ordinary update of the same installed App preserves settings and App data. Moving from `local_…` to the collection App creates a separate installation and transfers nothing automatically.**

1. Back up the old App and its data; protect Recorder history through the existing database backup procedure as well.
2. Configure the repository App with automatic analysis and deletion permissions off. Use the same database source and credentials.
3. Export rules from the old App and import them through the new App's existing rules controls.
4. Analysis caches, checkpoints and App logs are not copied automatically. Complete preservation needs a separately verified App-data migration; 0.1.13 provides no assistant for it. Alternatively, deliberately run a fresh analysis.
5. Compare connection, rules and views. Keep the old installation and backup until verified; do not run automatic jobs in parallel.

Recorder history stays in the existing MariaDB/SQLite database. Do not configure an empty replacement Recorder or uninstall the old App before checking the new one.

## Load and actual verification

Startup/nightly analysis and heavy attributes default to off. MariaDB statements have a five-second timeout and adaptive 0.5–30-second pauses. Main analysis continues automatically after each three-minute segment and a 30-second pause. Separate heavy attribute reading retains pages of at most 500 states and 100 entities and its own three-minute budget; checkpoints allow manual resume. Local aggregation/output is also paused between pages. Individual queries can still cause load spikes.

| Check | Actual result |
| --- | --- |
| Local 0.1.15 | 124 Python tests with isolated real MariaDB 11.4.5 including dump/restore and all 19 UI tests passed; automatic continuation, cancellation, SQL stops, attribute status and synthetic SQLite HTTP preview checked |
| Main analysis 0.1.15 on .197 | Completed in 46:54 minutes with automatic pauses/continuation; results retained after App restart, original options restored |
| MariaDB on HA 2026.11.3 / schema 53 | Two installations verified; Pi read-only main analysis completed in 29.8 seconds |
| SQLite on HA 2026.11.3 / schema 53 | Main analysis with 0.1.11 in 0.4 seconds: 97,208 states, 507 entities, 7,378 events; tables and charts checked |
| SQLite notices 0.1.12 | DE/EN/FR live verified, dialogs cancelled, no new analysis |
| Earlier large MariaDB attribute run | 1,309,719 groups, 16,700 identical output rows; supervised CPU samples peaked at 8.92% App and 5.71% MariaDB |
| Bounded HA deletion test | Exactly one old five-minute test row removed, protected comparison data unchanged; not a general qualification of every deletion scenario |

CPU numbers are per-App samples, not total host load or a guarantee for other hardware. The 0.1.13 translation fix is locally qualified; the last HA text test used 0.1.12. SQLite attribute analysis and the SQLite deletion integration on real HA are not qualified. Empty short/long-term statistics on that SQLite test system do not qualify populated statistics tables.

## Enable cleanup deliberately

Recorder schema 53 is currently allowed for deletion. Analysis is read-only. Actual cleanup needs the separate UGSo integration, matching database/server identity, fresh analysis, a reviewed preview and explicit deletion permission. Count preview deletes nothing. Do not disable HA purge or increase retention to decades merely to dismiss yellow messages: without a functioning replacement, automatic cleanup would stop.

EN/FR are machine-assisted and technically checked; complete human linguistic review of every inherited help paragraph is pending. [Detailed test reports](https://github.com/rockbaer2007/UGSo-mariadb-hygiene-manager/tree/main/docs).
