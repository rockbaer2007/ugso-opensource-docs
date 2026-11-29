---
title: ATLAS Icon Studio
description: Manage, import, delete and save Home Assistant icon sets with ATLAS Icon Studio.
---
# ATLAS Icon Studio

ATLAS Icon Studio is a separately installed plugin for creating and managing Home Assistant icon sets with the `atlas:` prefix. Version 0.1.15 supports large collections without a fixed icon-count limit; the list renders 24 entries at a time.

## Managing icons

Current plugin version: **0.1.20**.

The collection is stored in browser-local IndexedDB. Older local data is
adopted; export the collection as JSON before changing browser or address.

## Drawing and image previews

A separate drawing area supports colored SVGs with shapes, freehand and text,
layer ordering and up to ten undo/redo steps. Save as exports SVG, PNG or WebP,
optionally with a transparent background. Raster images can be previewed and
optionally traced, but do not directly become `atlas:` icons; HA icon sets need
SVG paths. File Studio can hand supported images directly to Icon Studio on the
same ATLAS server. Downloads are not automatically copied to HA.

## Editing a collection

Select an icon in the collection and use **Delete icon** to remove it. Icon Studio automatically selects the next deletable icon, so you can remove several icons in succession without selecting each one again. The reference icon `atlas:home` is protected and cannot be deleted. At least one icon remains in the collection.

Search, keyboard navigation and export cover the full collection, even when only a small portion is visible. Collections can be backed up and restored as JSON; name conflicts can be replaced, skipped or renamed automatically.

## Home Assistant

Icon sets can be exported locally as `atlas-iconset.js` or read directly from `/config/www/atlas-iconset.js` through File Studio. When saving, you can replace the existing file; File Studio creates a backup first. Alternatively, Icon Studio creates a new numbered file and displays its `/local/...` resource path for registration in Home Assistant. Direct access requires `/config/www` to be approved in File Studio.

See the [plugin README](https://github.com/rockbaer2007/atlas-icon-studio-plugin#readme) for installation, format and path details.

## Safe plugin recovery

Back up the collection as JSON, export the iconset and save drawings separately
as SVG. In **Administration → Plugin Manager → Icon Studio → Restore**, select
a backup, review version/compatibility and use the action that backs up the
current plugin and applies the selected version. Cancel leaves it unchanged.

::: info Isolated qualification on 2026-10-16
ATLAS 0.1.312 passed **0.1.16 → 0.1.17** and recovery **0.1.17 → 0.1.16 → saved
0.1.17**, including App restart. All twelve assets matched their actual packages.
A collection of 131 icons and a drawing with two text objects survived on the same
browser origin/profile. Re-exported JSON, iconset JavaScript and SVG were
byte-identical. New text creation, duplicate and undo worked. Test files,
existing iconset, project, another plugin, trash and history remained intact.
Repositories, server data and browser exports were backed up beforehand.
**Pi 5 and Proxmox were neither queried nor changed in this isolated test.**
Data-format migrations remain separate.
:::

::: info Pi 5 and Proxmox qualification on 2026-10-16
After fresh local HA backups, PC file copies and browser exports, Administration
passed **0.1.16 → 0.1.17 → original 0.1.16 → 0.1.17**. All twelve package assets
match; settings, existing files, six active plugins, project, trash and history
remain intact. ATLAS 0.1.312 and HA 2026.10.1 needed no restart. Both hosts finish
with Icon Studio 0.1.17. If a stale update preview is rejected after recovery,
reload Administration and select the update again.
Direct access and HA Ingress were checked on each host: three reference icons
and an empty drawing draft in each context. Collection JSON stays byte-identical,
and the draft is unchanged after reload. Text creation and undo work.
Larger collections and populated drawings were covered by the isolated test.
:::

Package recovery does not restore deleted browser data. IndexedDB and the local
drawing draft belong to the browser profile and origin (scheme, host and port).
HA/server backups do not contain those browser stores. From 0.1.20, collection
JSON includes graphics and drafts; iconset JavaScript includes monochrome path
icons only. Undo history is not included. Current draft shapes and filename persist locally;
tool selection, search and undo/redo history belong to the session.

## Shared plugin layout

Terminal 0.1.11, File Studio 0.1.53, Icon Library 0.1.10 and Icon Studio 0.1.18 share a compact full-width shell: Auto/Light/Dark theme controls, Plugin Hub and DE/EN/FR on the right. Existing settings are preserved. File Studio can hide its tree and file list independently; an explicitly saved width limit remains respected.

Icon Library defaults to “All available HA icon sets” and searches bundled MDI, saved collections, supported static files in approved `/config/www/` paths and reachable HA adapters offering an icon list. Icon set, search and source fields sit side by side on larger screens. Sets without a list or inaccessible from this window cannot be discovered automatically. Clicking copies the complete icon code. Local HTTP pages use a copy fallback; if the browser blocks both methods, the selected code is offered for manual copying.

## Dot grid and snapping from 0.1.19

The dot grid and “Snap to grid” can be enabled independently. Grid spacing is 4, 8, 16, 32 or 64 SVG units. Drawing and moving respect snapping; rectangles and ellipses have four resize handles, and lines have two endpoint handles.

Canvas size offers 1× and 2×. At 100% zoom these display at 512×512 or 1024×1024 pixels; the additional zoom remains available. SVG coordinates and export stay at 512×512. Grid dots and handles are not exported. The canvas area scrolls when the screen is too small.

Grid visibility, snapping, spacing, canvas size and zoom are saved in the browser separately from drawings and icon collections. Existing data is preserved. Drawing, moving, resizing, 2× display and preference restoration after reload were verified on `.193`; the temporary test drawing was undone.

## Collection and drawing editor exchange from 0.1.20

**Open in drawing editor** loads the selected collection entry below. An existing drawing is retained in **Saved drafts** first. **Add to collection** asks for a unique name; **Apply changes** updates the loaded entry. **New icon** in the drawing area starts a new draft and preserves the previous one. Selection, thumbnail and preview update immediately.

The collection distinguishes monochrome `atlas:` path icons and colored **SVG graphics**. Graphics retain colors and strokes and are used as SVG files; the displayed `/local/atlas-icons/svg/NAME.svg` path requires placing the exported file there. Converting an existing path icon to a graphic requires explicit confirmation; the `home` reference remains protected. HA iconset export and JavaScript-file saving include monochrome icons only and ask before excluding graphics from a mixed collection.

SVG import supports paths and curves, simple groups, rectangles, circles, ellipses, lines, polylines, polygons and numeric transforms. External primitives become movable paths; this is not a general node editor. Colors and strokes are retained. Complex CSS, gradients, filters, rounded rectangles and arbitrarily transformed external text are rejected with a reason; convert external text to paths first if needed. Imported SVG code is never executed.

Own SVG exports include validated editable shape data. Re-import retains native rectangles, ellipses, lines, freehand paths and text with their properties. **Back up collection** creates schema-2 JSON containing icons, graphics, the current draft and saved drafts. Legacy schema-1 backups remain readable. Imported drafts are added to the list rather than replacing the canvas without asking. Undo/redo history remains session-local. Browser data still belongs to its profile, scheme, host and port; an HA backup alone does not include it.

Selection/preview, opening, adding, color changes, applying edits, reload, real SVG file import and full JSON restore were verified on `.193`. The four original icons were unchanged and the original drawing was restored exactly. Examples `ugso-exchange-test` and `ugso-svg-import-test` remain available. A full backup and local source/collection backups were created first.

## User report from production use, 29 November 2026

After installing the update, the user reports a successful practical test on their production system so far: everything appears to be working correctly. This report supplements the documented functional checks on `.193`.
