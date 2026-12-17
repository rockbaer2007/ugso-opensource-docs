# User guide

This guide is for beginners. Open HA Logic Studio Pro in Home Assistant, select **New project**, then choose an editor and a name. For the examples, create a toggle helper under **Settings → Devices & services → Helpers**. The examples use `input_boolean.studio_test`. Use your helper’s actual entity ID.

## Recipe library and project versions {#recipes-versions}

From **0.1.162**, both entries appear beside the project tree. In **Recipe library**, select a recipe, enter a project name and map matching entities. Optionally select a device first; stable entity IDs are saved. Review the code preview, **Open as new project**, then save in the editor. No automatic execution, HA transfer or permission expansion occurs.

| Recipe | Behaviour |
| --- | --- |
| Motion light | HA automation: on with motion, off ten seconds after motion clears, restart mode. |
| Monitor power | HA automation: enable a toggle above 100 W; map a numeric power sensor. |
| Mirror two states | HA automation: mirror switches at HA startup and on/off changes; no self-reference. |
| Log startup values | Studio JavaScript: wait for HA readiness, then read and log a sensor once. |

For updates, select the same recipe and an **Existing recipe project**. Compare old template, local source and new template side by side. Explicitly approve replacement of local edits or open a new project instead. Updating replaces the full source without an automatic merge and disables project autostart. Review YAML and install it yourself through the existing export/link workflow. Only shipped recipes are used.

In **Project versions**, select a project and saved version, compare them and confirm **Restore this version**. Save and stop the chosen project first. A conflicting browser revision blocks replacement. Only this Studio project is restored; its previous saved definition remains in history, while other projects and folders remain intact. Deleted projects stay selectable. Missing folders fall back to the root. The project does not start automatically; check entities, global scripts and permissions before starting it again.

At most **30 versions per user/project** remain in app storage; older versions expire automatically. History starts with 0.1.162 and saves an existing project's baseline on its first edit. Unchanged projects and folder-only edits create no version. History is app data included in HA app backups, not a substitute for full backups. It does not restore HA files, devices, helpers, statistics, runtime data or unsaved edits. [DE/EN/FR details](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/docs/recipes-versions.md).

**0.1.162 live test:** Device mapping, read-only startup recipe, template comparison, overwrite guard and single-project restoration including deleted projects passed on .193 / HA 2026.12.2. Running or unsaved projects cannot be replaced. New IDs remain separate after deletion/reload. YAML checked, never activated. All 86 original projects, five folders, original files and permissions unchanged; own test projects removed, recoverable history retained. 316 Node and 78 Python tests plus container verification passed.

## Which editor should I use?

**Block catalog since 0.1.142:** The dedicated entry beside projects lists all 215 Blocks JS and 179 Blocks A blocks by category, with enlargeable images, function descriptions and search. The open editor and unsaved drafts are preserved. [Usage DE/EN/FR](./user-guide/blocks-js#bausteinuebersicht).

- **Function plan** for signals, timers and counters on a canvas.
- **Rules** for IF → THEN or ELSE rules.
- **Blocks A** to assemble Home Assistant automations from blocks.
- **Blocks JS** to assemble scripts from blocks and import ioBroker projects.
- **JavaScript** or **TypeScript** to write scripts.
- **HA-YAML** to edit, check and visualize automations and scripts.

## Common controls

- **Save** stores changes. Orange indicates pending edits. Gray means there is nothing to save.
- **Cancel** discards edits made since the last save and restores the saved version.
- **Test run** uses simulation in the script editors. In the function plan, you can toggle simulated inputs.
- **Play** starts the saved version in the runtime for Function plan, Blocks JS, JavaScript and TypeScript. Approved HA actions can change real entities there. **Stop** ends the run.
- **Check** shows problems before exporting or running. **Export** creates a file you can use in Home Assistant.
- **Expert mode** in the project menu shows additional editor tools. The **Log** shows output and errors for the open project.

## Editors

- [Function plan](./user-guide/function-plan)
- [Rules](./user-guide/rules)
- [Blocks A](./user-guide/blocks-a)
- [Blocks JS](./user-guide/blocks-js)
- [JavaScript](./user-guide/javascript)
- [TypeScript](./user-guide/typescript)
- [HA-YAML](./user-guide/ha-yaml)
- [Report issues and contribute](./user-guide/feedback)
