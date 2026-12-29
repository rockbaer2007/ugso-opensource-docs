---
title: UIX Broker
description: Deklarative Frontend-Interaktionen für Home Assistant mit UIX Broker.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/broker/index.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# UIX Broker

::: info Versionsstand
Versionsstand: UIX 9.0.0, einschließlich der zuvor mit Beta-Versionen gekennzeichneten Funktionen. `block` blockiert das auslösende Event synchron, bevor die übrigen Direktiven laufen.
:::

UIX Broker wandelt Browser-Events, Tastenkürzel und Home-Assistant-Event-Bus-Events in deklarative Interaktionen um. Eine Interaktion wählt ein Browser-Element aus, prüft optionale Regeln und führt anschließend die Direktiven in der konfigurierten Reihenfolge aus.

```text
Realm -> Listen -> Interaction Anchor -> Rules (optionale Anchors) -> Directives (optionale Anchors)
```

Nutze UIX Broker, wenn sich ein Oberflächenverhalten konfigurieren lässt. Broker kann auf Klicks reagieren, Events vor dem erneuten Auslösen verändern, Elemente fokussieren, Objekteigenschaften aktualisieren und sichere Elementmethoden aufrufen. Es kann Buttons, Badges, Text, Tile-Icons, Tooltips und Entsperr-Abfragen ergänzen, Home-Assistant-Aktionen binden oder ausführen, Templates rendern, JavaScript auswerten und zwischen Operationen pausieren.

```yaml
uix_broker:
  - realm: browser
    listen: click
    anchor: target
    rules:
      - ".action-button"
    directives:
      - type: block
      - type: event
        name: another-action
        data:
          source: action-button
```

## UIX-Broker-Seiten

- [Broker](./broker): Struktur, Konfigurationsquellen, Lebenszyklus und Debugging.
- [Realms](./realms): Browser-Events, Tastenkürzel und Home-Assistant-Event-Bus-Events.
- [Interaction Anchors](./interaction-anchors): Auswahl von Elementen über Event-Pfad und `select_tree`.
- [Rules](./rules): Host-Elemente, Captured Data, Browser-Identität, Benutzer, Administratorstatus, URL-Fragment, Suchparameter und Panels prüfen.
- [Directives](./directives): `block`, `property`, `event`, `call`, `button`, `badge`, `text-content`, `tile-icon`, `tooltip`, `lock`, `action-handler`, `action`, `template`, `javascript`, `wait`.
- [Examples](./examples): Beispiele. Weitere ausführliche Beispiele können zusätzlich in den UIX Guides veröffentlicht werden.

::: info
Für Browser-Identity-Matching wird [Browser Mod](https://github.com/thomasloven/hass-browser_mod) benötigt.
:::
