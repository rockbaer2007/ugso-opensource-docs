---
title: HA Grafik Visual Studio
description: A different kind of Home Assistant dashboard, with its current development status and editor guide.
---

# HA Grafik Visual Studio

**Daily-cost follow-up passed on 23 December 2026:** Both tariffs and their combined total independently checked from midnight to 17:00, including a short availability interruption. Current-day period verified; a completed 24-hour bill remains pending. [Report without private measurements](./energy#daily-cost-outage-323).

**Multi-hour check completed on 22 December 2026:** Two real meters observed for two hours, two automatic hour transitions compared against independent HA history, saving/reloading passed. Complete daily costs remain pending because morning hours are missing. [Public report without private measurements](./energy#multi-hour-check-323).

**Physical Android tablet test passed on 21 December 2026:** screen off/wake, Wi-Fi recovery and power saving without errors or manual reload according to the user. [Report and limits](./devices-tablet#android-tablet-323).

**0.1.323 — Material attributes and current practical reports.** [Fix and update ZIP](./editor#material-attributes-323) · [Tablet return](./editor#tablet-return-323) · [Two-hour stability run plus one-hour follow-up on Pi .179](./editor#stability-pi179-323).

**Seven verified widget package updates on Pi .179.** [DE/EN/FR](./editor#package-catalog-sync)

**0.1.322 — Package catalog using the running app version.** [DE/EN/FR](./editor#package-version-322)

**0.1.321 — French interface.** [DE/EN/FR](./editor#french-ui-321)


**0.1.320 — Table cell conditions.** [DE/EN/FR](./editor#table-cells-320)


**0.1.319 — HA Input / Segment Clock.** [DE/EN/FR](./editor#input-segment-319)


**0.1.318 — Weather/heating selection by HA area.** [DE/EN/FR](./editor#ha-areas-318)


**0.1.317 — media player with shuffle/repeat, album information and optional sizes.** [DE/EN/FR](./editor#media-player-317)

**0.1.316 — Material appearance presets with confirmation and schematic preview.** [DE/EN/FR](./editor#material-presets-316)

**0.1.315 — Gauge/Energy variants and corrected grid-export/source handling.** [DE/EN/FR](./editor#gauge-energy-variants-315)

**0.1.314 — Interactive effects, themes, digital/flip clocks and borders.** [DE/EN/FR](./editor#interactive-design-314)

**0.1.313 — New: Technic text rows, safe Material text input and gauge details.** [DE/EN/FR](./editor#widget-details-313)

**Studio 0.1.312:** [Widget isolation and project-wide browser services](./editor#runtime-health) in DE/EN/FR. 500 Node/216 Python tests and live .193 / HA 2026.12.2 checks passed, including 192 types in 14 sets, fault isolation and automatic live values. Projects/settings preserved; own fixtures cleaned up without device actions. [ZIP and verification reports](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.312).

**Studio 0.1.311:** [Runtime/tablet remote control from HA](./editor#runtime-remote) in DE/EN/FR, four short-lived commands and separate app/browser permission. 490 Node/216 Python tests and .193 / HA 2026.12.2 live checks passed. Projects/settings preserved; permissions disabled after testing. [ZIP, HA integration and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.311).

**Studio 0.1.310:** [Server-side project, page, editor and action permissions](./editor#access-rights) in DE/EN/FR, initially disabled. 482 Node/197 Python tests and .193 / HA 2026.12.2 live checks passed. Projects/settings retained; disabled protection restored and test rules removed. [ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.310).

**Studio 0.1.309:** [Project style templates and local overrides](./editor#project-styles) in DE/EN/FR. Explicit assignment, stored widget values and Industrial housing preserved. 479 Node/173 Python tests and .193 / HA 2026.12.2 live verification passed. [ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.309).

**Studio 0.1.308:** [Native HA long-term statistics and separate energy tariffs](./editor#energy-statistics): hourly kWh, individual prices for up to four tariffs and separate currency totals. 469 Node/172 Python tests and .193 / HA 2026.12.2 verification passed. Two archived hours matched native HA; daily costs stay unknown across gaps. Projects/settings preserved. [ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.308).

**Studio 0.1.307:** [Shared action editor](./editor#action-editor) for scenes, scripts and buttons in DE/EN/FR. Three gestures, optional confirmation, scene transitions and typed script variables. 460 Node/164 Python tests and .193 / HA 2026.12.2 verification with artificial states passed, without device switching. Projects/settings preserved. [ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.307).

**Studio 0.1.306:** Six additional [device domains](./editor#device-domains): cover, fan, media player, lock, vacuum and binary contact, each as tile/floor-plan marker. DE/EN/FR, capability checks and confirmed unlock. Existing projects preserved. 451 Node and 159 Python tests passed; verified on .193 with HA 2026.12.2 without device switching. Projects/settings preserved. [ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.306).

**Studio 0.1.305:** Generate pages from HA areas, floors,
labels or devices with a DE/EN/FR selection/preview assistant. Existing pages
are preserved; new tiles start read-only. [Usage and limits](./editor#page-generator).
444 Node and 155 Python tests passed; verified on .193 with HA 2026.12.2.
Projects/settings preserved. [ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.305).

**Studio 0.1.304:** Graphical property bindings and nested
multiple conditions with DE/EN/FR live preview. New rules default to disabled;
existing projects are preserved. [Usage and limits](./editor#property-bindings).
435 Node and 151 Python tests passed. Tested on .193 with HA 2026.12.2;
projects and settings preserved. [ZIP and verification](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.304).

**Studio 0.1.303:** Responsive sections, resolution profiles and page
settings with a DE/EN/FR dialog. Existing free layouts are preserved.
[Usage, limits and verification](./editor#responsive-layout). Tested on .193 with
HA 2026.12.2: wrapping, connected widgets, profiles, fitting, navigation and
persistence. Projects and settings preserved.
[ZIP and verification report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.303).

**Studio 0.1.302:** shared HA push session with readiness indicator and
cross-project entity-usage search linking directly to widgets. Existing projects
and settings preserved. [Usage and limits](./editor#ha-session-usage).
Verified on .193 with HA 2026.12.2: live values, shared connection, search across
two projects and nested tabs, DE/EN/FR and readiness after an app restart.
Original projects/settings preserved; experimental package status removed.
[ZIP and verification report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.302).

**Studio 0.1.301:** Complete project packages (`.gvsp.zip`) with local media,
widget packages, checksums and entity mapping, plus automatic project versions,
comparison, restore and save-conflict protection. Existing projects/settings are
preserved. [Usage and limits](./editor#project-packages-history).
Verified on .193 with HA 2026.12.2: a two-page project/media archive round trip,
version comparison and restore. 406 Node and 133 Python tests passed.
New dialogs support DE/EN/FR. [ZIP and test report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.301).

**Studio 0.1.300 (November 12, 2026).** Import and export pages beside the page tabs. Internal widget references on import and duplication were verified on the [ARM test system (Pi 5)](/en/collection/test-systems#testsystem-arm) and [PC (64) test system](/en/collection/test-systems#testsystem-pc) after full backups. [Editor guide](./editor) · [GitHub update](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.300).

**Studio 0.1.299:** [Recently used, miniature palette and runtime start/stop](./palette-runtime). Up to twelve distinct recently inserted widget types persist in the browser. Runtime starts beside the page tabs over the canvas; the separate window remains available. Settings and projects are retained.

## Current verification and next steps

**Status on 21 December 2026, Studio 0.1.323.** All points 1–15 of the existing VIS2 comparison and the planned widget-pack additions are implemented. The full Studio interface supports DE/EN/FR since 0.1.321. Material attribute fixes, browser return, recovery after Studio unavailability and two separate stability runs on Pi .179 / HA 2026.12.3 are verified. [Results and limits](./editor#stability-pi179-323). Projects and settings retained; no device switching.

Remaining work:

1. **Further tablet coverage:** the single-device Android browser test is documented as successful. Exact device details may be added later; iPadOS, other devices and longer standby/roaming/expired-login cases remain unverified.
2. **Completed billing day:** Positive costs for both tariffs and their sum were independently confirmed on 23 December for the current day up to 17:00, despite a short Recorder interruption. A fully completed day still needs comparing after a day boundary. [Evidence and outage limitations](./energy#daily-cost-outage-323).
3. **Further device coverage:** advanced Climate controls and Companion on real hardware. Existing results do not cover every widget option or device.

**Next practical step:** Use the existing meter sources to compare a fully completed billing day after a day boundary; do not fabricate missing hours. Additional tablet/device cases as needed. Widget error isolation and project-wide browser services are implemented since 0.1.312, not outstanding basic tasks. Larger product ideas are listed separately under “Planned extensions”.

**Studio 0.1.297:** Built-in [device set and tablet features](./devices-tablet): five device types as tiles and floorplan markers, live heading values, tablet return, optional inactivity home page and demand-loaded renderers. Package changes and optional capabilities appear without restarting. Checked on the ARM test system (Pi 5) and PC (64) test system; existing settings and projects are retained. [GitHub update 0.1.297](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/grafik-visual-studio-v0.1.297).

**Studio 0.1.296:** The remaining **62 widget types** gain DE/EN/FR properties and runtime messages, optional Climate controls and source/attribute/unit checks. Existing projects and package versions remain valid; new groups start disabled. [Guide and limits](./ha-quellen-climate). Mocked tests do not verify real devices/Companion. [Audit report](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/remaining-widget-audit-2026-10-12.md).

Since **0.1.289**, **Save** changes colour during saving: **amber** while the request is pending, **green** after success and **red** on failure. The original colour returns after 1.4 seconds. This also applies to autosave in both light and dark appearance.

From **Studio 0.1.287**, **every widget** has an **In Runtime verstecken** (Hide in runtime) checkbox at the top of its **WIDGET** tab. It hides the widget in runtime independently of z-index while retaining editor visibility. Calculations and data flow remain active, including hidden Number widgets and Math boxes. Save the project after changing it.

Other changes through **Studio 0.1.285**: [SVG lines](./svg-line) and Value connections support vertical starting positions, vertical-first orthogonal routes and less sensitive point dragging. [Rotary outputs](./industrial) directly control line animation. The [Number-to-Math example](./svg-linebox-math) explains battery net flow using `O - P`; the [gallery](./bildergalerie) shows the editor setup before the animated demo.

New in Studio **0.1.280**: [Solar 0.1.3](./solar) offers seven bottom line ports on the standalone inverter. Also includes four PV inputs on the stack head, battery ports at the enclosure seam, separate battery reading colors and a mirrored solar panel with base.

New in Studio **0.1.215**: The external [Material Design 1.0.0 package](materialdesign.md) contains **49 widget entries**, including autocomplete, inputs, buttons, displays, lists, charts, calendar and page layouts. A comparison project prepares the widget-by-widget review.

New in Studio **0.1.214**: Material Design package **0.3.0** adds [Dialog iFrame](materialdesign.md) as the third widget, with source, sandbox, scrolling and compact/advanced dialog layout options.

New in Studio **0.1.210**: the external [Material Design set](materialdesign.md) starts with **Preview Color Schemes**, 26 palette rows and Classic/Material 3/Project default. Package 0.1.0 is prepared for testing community catalog registration.

## Package catalog and downloads

The **Weather and Heating 1.7.1** package uses the original preview images from [ioBroker weather-and-heating](https://github.com/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating) for seven widgets. “Inform my landlord” uses an envelope icon because the image referenced upstream is missing. The original images' MIT license is included. The update only changes widget images and preserves existing settings. Updating the images requires Studio **0.1.216** or newer.

Starting with catalog website **0.1.11**, the original package uploaded during registration is stored privately for admin review. Analysis and approval reuse this file without another upload; a replacement file can optionally be uploaded. Administration can download the original. SHA-256 detects changes. The private copy is removed after approval, rejection, deletion or the 90-day retention period. Older submissions require one new upload because previous versions only analyzed the file.

Starting with catalog website **0.1.10**, widget registration only accepts `.wg` and tool registration only accepts `.tp`. The file picker filters by the appropriate extension. The server checks upload filenames and download URL paths, while continuing to validate package contents and manifest type. Upload validation also applies in Administration.

Catalog website **0.1.9** asks whether a package needs new Studio features (Yes/No/Unsure); Yes or Unsure requires a description and allows the minimum version to be marked “Not yet known”. No requires a specific minimum version. Administration determines the minimum version during review and after any required Studio changes; a specific version must be entered before approval. An optional package upload identifies its renderers/actions; without a file, analysis occurs in Administration. Unknown features receive “Studio update required” and remain outside the public catalog until implemented and reviewed again. The operator must upload the website update.

Starting with Studio **0.1.212**, a red `mdi:alert` icon marks the GitHub source and installation notice for widget and tool packages. Installation requires accepting the installation risk.

Starting with Studio **0.1.213**, available package updates have a green card border. New compatible packages highlight only the **Install** button in blue. The highlight disappears after successful installation or update.

Studio detects newer approved package versions when opening package settings or choosing **Refresh catalog**, then offers **Update**. Package IDs must match, including packages previously installed locally or from GitHub. Updates are installed deliberately. Arbitrary GitHub repositories are not monitored automatically.

Widget packages, tool packages and helper tools are provided centrally in the [UGSo package catalog at visualstudio.ugso-software.de](https://visualstudio.ugso-software.de/?lang=en). These include Technic, Weather/Heating, the Colorpicker, and **Widget Test** and **Tools Test** for checking package installation. The **Packer for Windows and Linux** is listed under **Helper tools**. Descriptions and instructions remain on this open-source site; package files are provided through the catalog subdomain.

**A different kind of Home Assistant dashboard.** Grafik Visual Studio is a Home Assistant app with a freeform editing surface, widgets and a separate runtime. Planned extensions are tracked in the project roadmap.

[Editor and keyboard shortcuts](./editor) · [All 74 widgets](./widgets) · [SVG-Line](./svg-line) · [SVG LineBox with videos](./svg-linebox) · [SVG LineBox Math](./svg-linebox-math) · [Widget package interface](./widget-packages) · [Tool package interface](./tool-packages) · [Package packer](./packer) · [Source and Home Assistant app](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/ha_grafik_visual_studio)

![HA Grafik Visual Studio editor with widget palette and SVG connection lines](/images/grafik-visual-studio/editor-zeichnung.png)

*Editor view with drawn connection lines. [Open the full-resolution image](/images/grafik-visual-studio/editor-zeichnung.png).*

## What works today

Starting with Studio **0.1.222**, the light theme uses a gray editor canvas with anthracite grid lines. The dark theme keeps the existing background with slightly brighter grid lines for easier orientation. This appearance applies to the editor. Runtime continues to use the saved page background.

Starting with Studio **0.1.221**, the interface automatically follows the light/dark preference reported by the browser. The toolbar, sidebars, dialogs and fields also update while Studio is open, without reloading. Saved page backgrounds and widget colors are preserved; changing the theme does not modify saved project settings.

Starting with Studio **0.1.220**, new pages open the **VIEW** tab directly. It contains general CSS, background, font and text, options, navigation, app bar and responsive settings. Sections can expand and collapse but have no activation checkboxes: page values are preserved on save. Checkboxes for individual options such as “Default” remain available.

Starting with Studio **0.1.218**, failed HA switch commands show a red runtime alert with the entity ID and error reason. Since **0.1.219**, clicking a blocked Switch also explains the reason, such as a missing or unavailable HA state. Switch widgets control Home Assistant in runtime; editor interaction is a preview.

Starting with Studio **0.1.217**, the entity dialog searches friendly names, custom and original entity names, entity IDs and device names. Multiple search words can match across entity and device metadata: **Licht Tv1**, for example, finds an entity named “Licht” on device “TV1”. Search is case-insensitive; matching device groups automatically expand while searching.

- Manage multiple projects and named pages, each with its own size, background and widgets. The runtime presents visible pages separately.
- Place, move, resize and name widgets on a scrollable canvas, and arrange them with z-index. The editor supports multiple selection, alignment, size matching, copy/paste and undo/redo.
- Use 74 widgets from “HA Grafik – Basis”, “HA Grafik – Interaktiv”, “HA Grafik – Spezial”, “HA Grafik – Datenfluss” and “HA Grafik – Gauges”. These include HTML, images, numbers, controls, tables, calendars, dashboard embedding, SVG lines, calculations, converters and ten measuring instruments. The palette shows a preview or icon appropriate to each type.
- Edit layout, CSS, “Generell”, visibility and docking-point properties. The editor widget filter uses the “Filterwort” property in “Generell”.
- Draw connection lines with intermediate points, explicitly enabled collector points, colors, arrowheads and animations. Lines that cross do not connect automatically.
- Select files from Home Assistant's `/config/www/studio` folder and upload supported files. The file browser automatically creates this root folder when opened. If write permissions are missing, it displays instructions for creating the folder manually. Widget image selection uses the same folder; applied and copied paths start with `/local/studio/`. The entity browser can search entities and current states and insert entity IDs into widget fields.
- The Files search field searches filenames and paths across all `/config/www/studio` subfolders, independently of the open folder and without case sensitivity. Results show image previews and relative paths; file-type filters and image insertion remain available. Clearing the search restores the open folder listing.
- Individual and all-widget checkboxes immediately update the editor selection. The selection list stays in front of all widgets. From **0.1.209**, use the toolbar's **Copy** and **Delete** actions for checked widgets; duplicate buttons at the bottom of the list have been removed. Deletion uses the confirmation dialog. Signal images, extra controls and docking points are disabled for new widgets and can be enabled when needed.
- Drag any selected widget to move the entire selection together, including after copying and pasting. Selected SVG lines and intermediate points move with the selection while existing attachments remain intact. Locked widgets block the shared move. Each drag can be undone as one operation.
- Deleting widgets opens a confirmation dialog listing their IDs. Cancel or Escape aborts deletion. “Suppress this question for the next 5 minutes” skips subsequent deletion prompts for five minutes in the open editor. Deletion remains undoable.
- Save changes automatically after a configurable delay (five seconds by default) or save manually. Widgets can be exported and imported as JSON.
- The interface follows Home Assistant's language: German when HA is set to German, English otherwise. Under **Settings → Language**, each browser can choose **Automatic**, **German** or **English**. Project and widget content is left unchanged.

## Updates through 0.1.158

The [widget reference](./widgets) now explains the VIS2-inspired value lists, Bool HTML/Checkbox/Select, Table, HTML State, Bar, HTML/navigation, filters, String and Input val, with screenshots. CSS General stays enabled for every widget. Migration hints can be switched off under Settings → General.

**Dashboard in widget** under Special embeds an HA dashboard up to 800 × 640 pixels. **View in widget** continues to embed Studio pages. [Data flow](./datenfluss) provides Value connection, Value converter and Value calculation; [LineBox Math](./svg-linebox-math) supports four calculations and configurable presentation.

## Planned extensions

Grafik Visual Studio is intended to support creating, distributing and independently displaying visualizations. The following items are development goals. They do not describe fully available features yet; their scope and order may change based on testing and feedback. The current feature set is listed under **What works today**.

Complete project packages and project version history are **already available since 0.1.301**, not part of this backlog. [Project import/export and versions](./editor#project-packages-history).
- **Standalone runtime on a separate device:** Run finished visualizations independently of the editor, for example on a Raspberry Pi used as a wall display or control panel. The Home Assistant connection should be configurable. The existing runtime view provides the foundation; a standalone runtime package for separate devices is a further goal.
- **Companion app for connecting installations:** An additional application should simplify setup and connections between Studio, the runtime and Home Assistant. Its exact scope is still to be defined.
- **Extended Packer with GitHub features:** Create widget and tool packages locally, with optional creation of a GitHub repository and publishing of package versions. Local packaging should remain available without GitHub. See [Package packer](./packer) for information about the existing tool.
- **Direct package registration from the Packer:** Submit packages to the [community catalog](https://visualstudio.ugso-software.de/?lang=en), using the same registration process and information about licenses, authors, privacy and Studio compatibility as the website. Public catalog entries will still require review.

### Information to document alongside these features

- **Portability:** Which resources an export includes, which extension packages are required on the destination, and which connections need to be configured there again.
- **Credentials:** How Home Assistant tokens and GitHub credentials are handled. Normal project exports should not contain unencrypted secrets.
- **Runtime requirements:** Supported devices, setup, network connections and behavior when a connection is lost.
- **Package maintenance and compatibility:** Versioning, updates and compatibility between Studio, the runtime and extension packages.
- **Getting involved:** Opportunities for testers and developers, plus ways to report problems and suggest improvements. Problems can be reported through [GitHub Issues](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/issues). Readers arriving from a forum post can also contact the author through that forum's chat feature; experience with ioBroker VIS/VIS2 is welcome.

## Planned: Calendar JSON integration

A dedicated Home Assistant integration is planned to expose HA calendars as JSON event lists for calendar widgets and other consumers. The sensor state will contain the event count; the full list will be stored in the `events` attribute. Date range and refresh interval should be configurable. Event Calendar already supports `calendar.*` directly; the reusable integration has not been implemented yet.

## Current limitations

Supported bindings read actual HA states in the editor and runtime; compatible controls write through explicitly mapped HA actions. Available functions depend on the domain, device capabilities and permissions. Display widgets remain read-only; missing or unavailable values are not confirmed live readings. Sources, attributes and units must match the integration. Recorder history does not replace HA long-term statistics. Group visibility is a presentation rule based on the known Ingress identity, not additional API authorization. External embedding depends on authentication and browser rules. The editor filter only affects the editor.

The app provides one standard Home Assistant Ingress entry. Separate sidebar entries for editor and runtime require the additional integration from `custom_components/ha_grafik_visual_studio`, which requires Home Assistant OS or Supervised with Supervisor. The [repository README](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/README.md) explains the installation.

The interface draws inspiration from VIS2. Grafik Visual Studio is an independent implementation; it does not ship VIS2 code or widgets.
