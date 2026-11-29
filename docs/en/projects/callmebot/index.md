---
title: CallMeBot Whatsapp
description: WhatsApp text messages from Home Assistant with recipient profiles and Blockly.
---
# CallMeBot Whatsapp

Since 0.1.5 the app is named **CallMeBot Whatsapp**. Existing profiles, MQTT topics and entity IDs are preserved. The separate [CallMeBot Signal](../callmebot-signal/) uses its own profiles and keys.

Beta **HA App 0.1.7** in the [same repository as Blocks for HA](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/callmebot). Complete **DE/EN/FR** interface and blocks, system language and light/dark/system appearance. Inspired by [ioBroker.whatsapp-cmb](https://github.com/ioBroker/ioBroker.whatsapp-cmb); original UGSo implementation without ioBroker.

**Fix in 0.1.1:** Sending works without `crypto.randomUUID`, including HTTP Ingress. Restart the app and reload the page after updating. Request IDs use random bytes when available or a timestamp/counter fallback; they deduplicate requests and are not authentication tokens.

![English CallMeBot interface](/assets/callmebot/en.png)

## Installation and setup

1. Add `https://github.com/rockbaer2007/ugso-ha-mqtt-addons` to the HA App Store.
2. Install **CallMeBot Whatsapp**, configure the MQTT broker and start the app.
3. Open the Ingress UI. Supervisor MQTT credentials take priority; app options are the fallback.
4. Activate your own recipient using the current bot number from the [official activation guide](https://www.callmebot.com/blog/free-api-whatsapp-messages/). Send exactly `I allow callmebot to send me messages`.
5. Save a profile ID, name, activated phone number **with + and country code**, and its matching API key. Select a default. Up to 16 profiles.
6. The test button really sends to the selected saved profile; an empty selection uses the default.

A blank key field preserves the stored key. Keys are never returned to the UI. They remain in `/data/profiles.json`, outside Blockly, MQTT messages, browser storage and logs. This backend file is not encrypted and is included in HA backups.

## CallMeBot Blockly block

### Select saved profiles

With **CallMeBot 0.1.2 and Blocks for HA 0.1.69**, the profile field opens a searchable list of names, IDs and the default recipient. **Refresh** reloads the list. The block displays the name while projects and YAML retain the original ID. An empty ID uses the current default recipient.

![English CallMeBot profile picker](/assets/callmebot/profiles-en.png)

Update/restart both apps and reload Blocks. HA must connect to the broker and enable MQTT discovery with the standard `homeassistant` prefix. CallMeBot publishes a diagnostic sensor through MQTT Discovery, normally `sensor.ugso_callmebot_profiles`; Blocks reads its catalog through the existing HA connection. Renaming this sensor is supported because its catalog marker identifies it. Technical basis: [HA MQTT sensors and JSON attributes](https://www.home-assistant.io/integrations/sensor.mqtt/).

The retained `ugso/callmebot/profiles` catalog contains IDs, names, default profile, count and a marker only. No phone numbers, messages or API keys are published. Changes and MQTT reconnections refresh it. Profile names are visible in MQTT and HA.

If the app, MQTT, discovery or HA connection is unavailable, manual IDs and the default recipient remain usable. Deleted IDs are never silently replaced in projects; the app rejects sending to a missing profile.

Since **Blocks for HA 0.1.68**, under **Messages → WhatsApp · CallMeBot**.

![CallMeBot block](/assets/blocks-for-ha/blocks/en/ugso_callmebot_action.png)

Enter a profile ID or leave it empty for the default. Connect text, a variable or Jinja as the message. Logging: errors only, none or info. Exports native `mqtt.publish`, serializing JSON after template evaluation so quotes and newlines remain valid.

HA requires MQTT. JSON projects preserve the dedicated block. YAML imports back as a general HA/MQTT action.

## Alternative: existing WhatsApp integration

![WhatsApp integration block](/assets/blocks-for-ha/blocks/en/ugso_whatsapp_action.png)

The second block calls [FaserF’s WhatsApp integration](https://faserf.github.io/ha-whatsapp/services.html). Configure its app URL and **API token from the WhatsApp app** once in the HA setup dialog. The integration manages this token; the block does not need it.

Select `whatsapp.send_message · number` for the older format, `whatsapp.send_message · target` for the current documentation, or `notify.whatsapp` if configured. Recipient: **country code without +**. Message: text/Jinja. The optional account is exported for `whatsapp.send_message` only. Matching YAML imports as the dedicated block; extra options remain in the general HA action.

This alternative requires neither the CallMeBot app nor a CallMeBot key. The existing integration handles installation and WhatsApp connectivity.

## MQTT protocol and limits

- Send: `ugso/callmebot/send`, QoS 0, **retain false**.
- Payload: `{"profile":"default","message":"Hello from HA","loglevel":"errors"}`. Empty/omitted profile uses the default.
- Optional `request_id`: one-hour deduplication per profile, keeping up to 1000 IDs.
- Result: `ugso/callmebot/result`, non-retained profile, request ID, status and timestamp; no message or key.
- Availability: `ugso/callmebot/availability`, retained `online`/`offline` for the broker connection.
- Maximum 4000 characters, queue of 20, at least 10 seconds between attempts per profile. Faster commands are rejected, not delayed.
- No automatic provider retries or replay after restart. Retained send commands are rejected.
- One MQTT namespace/client ID: one app instance per broker. Restrict send-topic write permissions. The internal broker remains default; external MQTT with verified TLS is optional.

CallMeBot Free is for personal texts to your own activated numbers. No groups, media, replies or delivery confirmation. `accepted` confirms API acceptance only. Phone, key and text are transmitted over HTTPS to CallMeBot. Source: [CallMeBot activation and API](https://www.callmebot.com/blog/free-api-whatsapp-messages/).

## Verification

Docker build/start, mock-provider backend tests, MQTT protocol, DE/EN/FR UI, mobile layout and Blockly export were checked. Real WhatsApp delivery and HA Supervisor installation still require verification with your own setup. No real messages were sent.

[Source and local test commands](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/callmebot) · Apache-2.0 · Independent community project.

## Beta: history, profile backup and MQTT TLS

History persists up to 200 entries with timestamp, profile ID, source and result. Filter by profile/error status and explicitly confirm clearing. It contains no messages, numbers, API keys or request IDs. Accepted still means provider acceptance, not confirmed delivery. A storage error never causes automatic resending.

Profile backups encrypt numbers, API keys and the default profile using AES-GCM and a password-derived key (scrypt). Choose at least 12 characters and keep the password separately; it is not stored. Restoration requires it, explicit confirmation and valid authenticated content. Wrong passwords, damaged files or backups from the other CallMeBot app leave profiles untouched. Pending sends block restoration. MQTT credentials and history are excluded; use a full HA app backup for those.

Automatic HA broker selection remains the existing default. Disable it to configure an external host, port, username and password. TLS always checks certificates and hostname; custom PEM CA and client certificate/key uploads are supported. Choose the broker TLS port, often 8883. Empty secret fields preserve saved values. HA/Blocks must use this broker or forward send/result/profile/discovery topics between brokers; this is not an automatic broker bridge.

Existing profiles.json, recipient keys, MQTT topics and entity IDs remain unchanged. History uses /data/history.json; explicitly saved MQTT settings use /data/mqtt.json. No automatic configuration rewrite. All new UI labels support DE/EN/FR.

Beta is displayed in the UI and description. HA has no native beta stage, so the valid experimental configuration stage remains. [HA configuration](https://developers.home-assistant.io/docs/apps/configuration/).

## Compact header from 0.1.7

App icon, name, version/beta label and description sit on the left of a separate framed header. On the right, Auto/DE/EN/FR replace the language dropdown; Auto/Light/Dark replace the appearance dropdown. Existing color palettes are retained. Language and appearance use the same stored browser preferences as before.

Local frontend tests check restored preferences and language/appearance changes with unsaved recipient, message, backup-password and MQTT fields. No write or send request is triggered. Existing backend and request-ID tests still pass. Profiles, credentials, MQTT topics and technical identifiers remain unchanged.
