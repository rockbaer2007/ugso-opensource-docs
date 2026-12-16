---
title: HA template editor
description: Edit templates visually using the function-plan canvas and save safely to included template or package files.
---
# HA template editor

From **Logic Studio Pro 0.1.153**, **Create new logic → HA template** opens a
visual sensor and binary-sensor editor. It shares the function-plan canvas,
block colors and typed connections. HA evaluates the resulting templates;
no Studio project needs to keep running.

## Files and tree

**HA templates → template.yaml** lists its templates.
**HA templates → Packages → filename.yaml** lists templates per package.
Folder icons, compact project rows and small open icons match the project list.

New templates ask for a destination: an included template file, any existing
included package, or a new YAML file inside an included package directory. A
missing `template:` section is added to an existing package while retaining its
other sections. Ordinary project folders are excluded. **Rescan** refreshes the tree.

Typical configuration:

```yaml
template: !include template.yaml
homeassistant:
  packages: !include_dir_named packages
```

Extend existing sections instead of duplicating them. The app does not silently
change these includes. `!include_dir_named` automatically includes new package
files. Other included file names, `!include_dir_merge_list` and inline templates
in `configuration.yaml` are also detected.

## Blocks

| Category | Blocks | Purpose |
| --- | --- | --- |
| HA | STATE_IN, CONST | Entity state/attribute and constants |
| Logic | AND, OR, XOR, NOT | Boolean operations |
| Comparison | GT, GE, LT, LE, EQ, NE | Comparisons |
| Selection | SEL, LIMIT | Conditional selection and limits |
| Arithmetic | ADD, SUB, MUL, DIV, MIN, MAX, ROUND | Calculations and rounding |
| Conversion | TO_BOOL, TO_INT, TO_REAL, TO_STRING, CONCAT | Types and text |
| Structure | COMMENT | Comments |
| Template | JINJA, TEMPLATE_OUT | Custom expression; state and availability |

27 existing value blocks are reused, with two template-specific additions.
An average can use ADD and DIV. STATE_OUT, HA_READY, PROJECT_START, timers,
counters and device/MQTT actions are excluded. Historical calculations require
appropriate HA helpers or integrations.

Fake pump power: **STATE_IN (BOOL) → SEL.G**, **SEL.IN0 = 0**, **SEL.IN1 = 150**,
**SEL.OUT → TEMPLATE_OUT.IN**. Set output unit **W**, device class **power** and
state class **measurement**. Use **16** for a UV lamp.

## Edit existing templates

Opening preserves existing YAML/Jinja. Supported simple expressions additionally
become a calculation graph. Complex templates with variables, loops or custom
functions remain editable code. **Blocks → code** explicitly replaces
`state`. Existing availability checks are retained by default; automatic
availability is optional. Attributes and other entity options remain editable
in the YAML field. Shared template triggers/actions are preserved.

## Save safely

1. **Save draft** saves only the Studio project.
2. **Review changes** shows the entire affected file before and after.
3. **Save to HA and reload** requires **Edit templates** in app settings, off by
   default and separate from runtime permissions.
4. The app checks the revision, writes atomically, validates HA configuration
   and reloads templates. Failed configuration validation restores the original.
   A reload-only failure leaves the validated file saved and displays a warning.

Files are backed up before reading under `/data/ha-template-backups`, preserving
relative filenames. Concurrent edits are not overwritten. Existing unique IDs
are retained; entities without unique IDs also keep their names. Unknown options,
unrelated package sections and existing projects are preserved. Unsafe YAML
layouts are rejected.

## Screen size

The canvas fills the window space remaining after the header, tabs and log.
Palette and properties can be collapsed and automatically hide on narrow views.
Zoom, arrange and fit view remain available.

<!-- template-live-result -->
**Verified on .193 with HA 2026.12.2 (16 December 2026):** an include list without a `template:` wrapper; an existing package without the section; an existing section without duplication; and a new package with exactly one section. HA confirmed 33.25, 41.25, 51.5 and 63.75 plus automatic updates from 6.25 to 8.5. Conflict protection, source reload and DE/EN/FR verified. All 82 existing projects, five folders and options preserved; four examples added. Write permission disabled again after testing.


**Show YAML code** opens the planned complete destination file in a read-only popup, including existing entries. Nothing is saved to HA. An included list has no `template:` wrapper; existing and new packages contain that section exactly once. **Code → blocks** reads the editor state template into blocks; **Blocks → code** applies the graph to the editor. Neither action writes the HA file without a separate review and save.
