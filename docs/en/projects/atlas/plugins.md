# Plugin Documentation

The plugin documentation has moved into its own section:

[Open ATLAS plugin documentation](/en/projects/atlas-plugins/)

This old page remains as a bridge for existing links.

## Direct Ingress plugin launch from 0.1.336

**ATLAS App 0.1.336** and **ATLAS Runtime integration 0.1.307** let plugins open directly from the HA sidebar without first opening the main ATLAS page. The launcher uses your existing HA sign-in, resolves the current Ingress address and establishes the session before loading the plugin. It renews expired sessions without reloading an open plugin editor. HA access tokens are never placed in URLs or forwarded to plugins.

1. Update the ATLAS App and install or update **ATLAS Runtime integration 0.1.307** through Marketplace. Restart HA after a regular integration installation. Existing integration options are retained.
2. In **Plugin Hub → sidebar dialog**, check the app slug. It is detected inside HA, including when returning from a plugin. Otherwise enter the slug from the HA app information page, for example `local_atlas`.
3. **Copy URL** and replace only the URL of an existing Webpage dashboard. Keep its title, dashboard path, sidebar visibility and permissions. Alternatively, create a new entry using the provided `panel_iframe` block.

Example; replace the HA address and app slug:

```text
https://homeassistant.example/atlas_frontend/frontend/atlas-sidebar.html?addon=local_atlas&plugin=atlas.plugin.icon-library&language=de&theme=auto
```

The launcher must be embedded inside Home Assistant and respects existing access permissions. It does not sign in users without an HA login or start stopped apps. Errors offer a retry and the regular ATLAS entry. Replace old fixed `/api/hassio_ingress/` links; they may still return 401 without a session. Standalone/Docker access retains its existing address, mapped port and reverse-proxy prefix.

On **2026-11-29**, all six plugin launches passed on **.193, HA 2026.11.3 on port 80**: `homeassistant-card-editor`, `file-studio`, `automation-exporter-editor`, `terminal`, `icon-library` and `icon-studio`. The library opened directly without first opening ATLAS and loaded 7,447 icons. Hub and Administration generate the new links for all six plugins. No terminal command was executed. Testing used the new frontend files on the existing App backend 0.1.335; its running backend version was not rewritten. Expired-session renewal is additionally covered by automated tests.

PC sources and modified files were backed up first, along with a complete 314.39 MB HA backup. Existing plugin settings, shared projects and dashboards are not migrated or replaced; the test uses a separate **ATLAS Pluginstart Test** dashboard.
