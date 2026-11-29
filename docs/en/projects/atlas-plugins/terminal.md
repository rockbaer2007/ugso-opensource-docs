---
title: ATLAS Terminal
description: ATLAS browser terminal with ANSI colors, optional SSH, Oh My Posh themes and a server-served Nerd Font.
---
# ATLAS Terminal

**HA 2026.11, 2026-11-05:** Terminal 0.1.10's interface loaded on the [ARM test system (Pi 5)](/en/collection/test-systems#testsystem-arm). The user subsequently confirmed: **ATLAS Terminal works.** This adds user confirmation to the initially incomplete terminal check. All SSH targets and Oh My Posh themes were not tested separately.

[Scope, results and remaining findings](/en/collection/ha-2026-11-compatibility).

ATLAS Terminal is a standalone plugin repository for an authenticated browser terminal. It provides ANSI colors, an adjustable font size, selectable Oh My Posh themes and an optional SSH connection to a server-configured target.

The interface is available in German, English and French. The language choice is saved in the browser and can also be passed in the `language` URL parameter.

## Repository and Installation

- GitHub: [rockbaer2007/atlas-terminal-plugin](https://github.com/rockbaer2007/atlas-terminal-plugin)
- Install page: [Add ATLAS Terminal](https://rockbaer2007.github.io/atlas-terminal-plugin/install.html)
- Repository manifest: [repository.json](https://raw.githubusercontent.com/rockbaer2007/atlas-terminal-plugin/main/repository.json)
- Plugin version: `0.1.10`

In ATLAS Administration, open **Plugins → Add repository**, choose **Plugin**, and enter the manifest URL. Review the repository and install the plugin package. The ATLAS host must provide a compatible Terminal backend.

## Features

- browser terminal with ANSI colors
- locally adjustable font size
- selectable Oh My Posh themes for local Bash sessions
- Meslo LGM Nerd Font is served by Home Assistant; clients do not need a local font installation
- optional SSH target with a server-configured host, user, key and `known_hosts`
- host-key verification stays enabled; the browser cannot select an arbitrary SSH target
- independently versioned frontend in the plugin repository
- collapsible token settings: they close on connect and reopen after disconnecting or when the session ends
- local shell sessions start at filesystem root `/` inside the ATLAS container instead of `/app`; SSH keeps the target server's default directory

## Setting up the Nerd Font

Place `MesloLGMNerdFontMono-Regular.ttf` and `MesloLGMNerdFontMono-Bold.ttf` in `/config/www/fonts/` or directly in `/config/www/`. Home Assistant serves them at `/local/fonts/` or `/local/`, and the terminal loads the font files from there.

## Requirements and Security

The repository contains the plugin frontend, but it is **not a standalone SSH server or a Home Assistant add-on**. The ATLAS host provides the shell, Supervisor and WebSocket functions. Since plugin `0.1.10`, catalog, package and manifest declare App/runtime `>=0.1.215 <0.2.0`, host `administration-local` and Home Assistant `>=2026.8`. The previous `>=0.2.0-alpha.79` referred to a framework version and was incorrect in `compatibility.atlas`. App and framework have separate version identities.

Existing shared Terminal descriptors may retain the old requirement. Back up HA and shared plugin state first, then correct only the proven version-identity error with a current revision check. Preserve activation, other requirements and all other entries. Refreshing the repository alone does not change saved state. Existing recovery snapshots keep their requirements; do not rewrite them without review or bypass compatibility checks. Correcting metadata migrates neither tokens nor plugin data. Loading the Meslo font requires App/Add-on `0.1.214`; the root working directory and collapsible token settings require `0.1.215` or newer.

The terminal is disabled by default. Enable it only after configuring a strong, random access token of at least 32 URL-safe characters on the ATLAS host. The local shell runs with the permissions of the ATLAS process. In Home Assistant App/Add-on mode, Supervisor permissions may also enable administrative `ha` commands. Treat terminal access as administrative access.

The access token stays in local browser storage and is sent during connection setup through the WebSocket subprotocol, not in a URL. The token settings collapse when a session connects and reopen after disconnecting or when the session ends. They are open on first load if no token is saved. Scripts from the same website can access this storage. Use the terminal only in a trusted browser profile.

## Status and License

The plugin is listed as **experimental** because it requires a compatible ATLAS backend. It is licensed under [MIT](https://github.com/rockbaer2007/atlas-terminal-plugin/blob/main/LICENSE).

## Standard Linux prompt from ATLAS App 0.1.337

Without a selected Oh My Posh theme, a local session displays the actual user, the ATLAS container's short hostname and the current directory, for example `root@container:/opt#`. Root uses `#`, other users `$`; home appears as `~`. Bash updates the path after changing directories. The previous fixed “atlas” label is removed.

This change is in the ATLAS host: update the App to **0.1.337**; updating only the Terminal plugin is insufficient. The plugin version remains **0.1.11**, the Runtime integration **0.1.307**. Saved tokens, font size and other settings are retained. Selected Oh My Posh themes and remote SSH systems keep their own prompt. The hostname identifies the container; filesystem mounts and permissions are not expanded.

**Live test on 2026-11-29 on .193, HA 2026.11.3 (port 80):** Following a verified full backup (314.63 MB), the regular package update installed App **0.1.337**. The browser terminal displayed `root@a5967f93-atlas:/#`; `id`, `hostname` and `pwd` confirmed the values. After `cd /config` it showed `/config#`, then `/#` again. A further App restart and reconnect also passed. Existing App settings, DE/Auto, local target, Standard theme and 14 px font size were retained.

## Shared plugin layout

Terminal 0.1.11, File Studio 0.1.53, Icon Library 0.1.10 and Icon Studio 0.1.18 share a compact full-width shell: Auto/Light/Dark theme controls, Plugin Hub and DE/EN/FR on the right. Existing settings are preserved. File Studio can hide its tree and file list independently; an explicitly saved width limit remains respected.

Icon Library defaults to “All available HA icon sets” and searches bundled MDI, saved collections, supported static files in approved `/config/www/` paths and reachable HA adapters offering an icon list. Icon set, search and source fields sit side by side on larger screens. Sets without a list or inaccessible from this window cannot be discovered automatically. Clicking copies the complete icon code. Local HTTP pages use a copy fallback; if the browser blocks both methods, the selected code is offered for manual copying.
