---
title: Alert Spark
description: Alarmkarten und Badges mit wählbaren Zuständen, Namen, Icons und Farben.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/forge/sparks/alert.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Alert Spark

::: info Aktuell stabil: UIX 10.1.0
Dieser Spark ist in der stabilen **UIX 10.1.0** enthalten.

**Historische Einführung:** **10.1.0-beta.0**.
:::

Der `alert`-Spark erzeugt eine Alarmkarte oder ein Badge mit nativen Tile-/Badge-Komponenten. Verwende eine leere Forge-Karte oder ein leeres Forge-Badge, ohne `element`. Unterstützt werden Entitäten aller Domains, wählbare Alarmzustände, Namen, Icons, Farben, Aktionen und ein optionaler Puls. Eine Bedingung `active` ist auch ohne Entität möglich.

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: alert
      entity: update.router
      alert_state: "on"
      alert_color: orange
      clear_color: green
      pulse: true
      name: Router update
```

Für ein Badge kommt `type: custom:uix-forge` in die `badges`-Liste des Dashboards; setze `mold: badge` und dieselbe Spark-Konfiguration. Der Spark ersetzt die Darstellung des leeren Elements. Verwende einen Alert-Spark je leerer Karte bzw. Badge. Andere Sparks können weiterhin das Standardziel des leeren Elements nutzen; ihre Inhalte erscheinen daneben in einem separaten Karten-/Badge-Container.

## Konfiguration

| Schlüssel | Typ | Standard | Bedeutung |
| --- | --- | --- | --- |
| `type` | string | — | `alert`. |
| `entity` | string | — | Entitäts-ID; erforderlich, wenn `active` fehlt. |
| `alert_state` | string, number, boolean | Domain-Standard | Zustand, der den Alarm aktiviert. YAML-Werte wie `"on"` und `"off"` quoten. |
| `alert_states` | Liste | Domain-Standard | Aktivierende Zustände; hat Vorrang vor `alert_state`. |
| `active` | boolean | — | Zustandsvergleich überschreiben, etwa durch Forge-Template. Ohne Entität bestimmt dies den Alarmzustand. |
| `alert_color` | string | `state` | Aktive Farbe: `state`, `none`, HA-Farbtoken oder CSS-Farbe. |
| `clear_color` | string | `none` | Inaktive Farbe mit denselben Möglichkeiten. |
| `pulse` | boolean | `false` | Hintergrund bei Alarm animieren; reduzierte Bewegung deaktiviert die Animation. |
| `name`, `icon` | string | Entitätsvorgaben | Name/Icon für beide Zustände. Ohne Entität: `Alert` und `mdi:alert-circle-outline`. |
| `clear_name`, `clear_icon` | string | `name`, `icon` | Inaktive Darstellung; zugleich Standard für den aktiven Zustand. Bei beiden Aliasformen hat `clear_name` bzw. `clear_icon` Vorrang. |
| `alert_name`, `alert_icon` | string | Alarmname/-Icon | Aktive Darstellung überschreiben. |
| `hide_state` | boolean | `false` | Zustand und Zeit auf Karten ausblenden. |
| `vertical` | boolean | `false` | Vertikales Tile-Layout auf Karten. |
| `show_name`, `show_state`, `show_icon` | boolean | `true` | Entsprechenden Bestandteil eines Badges anzeigen. |
| `tap_action`, `hold_action`, `double_tap_action` | Aktion | Bei Entität More-info durch Tippen, sonst keine | Native HA-Aktionen. |

Die Standard-Alarmzustände entsprechen HA: `triggered` für Alarmanlagen, `open` für Covers, `jammed`, `unlocked` oder `open` für Locks, sonst `on`. Eine konfigurierte, aber fehlende Entität zeigt einen Fehler. Zustandsfarben folgen den HA-Regeln; setze `alert_color` explizit, falls die Entität keine Zustandsfarbe besitzt. Ohne Entität nutzt `state` die Theme-Fehlerfarbe; Zustand und relative Zeit werden nicht angezeigt.

## Bedingungen mit Templates

Mit einem Forge-Template in `active` sind komplexere Bedingungen möglich. Setze zusätzlich `entity`, wenn Zustand, letzter Zustandswechsel und die normale More-info-Tippaktion angezeigt werden sollen. Dieses Beispiel definiert die Entität außen und verwendet `config.entity` erneut:

```yaml
type: custom:uix-forge
entity: input_number.test_number
forge:
  mold: card
  sparks:
    - type: alert
      entity: |
        {{ config.entity }}
      active: |
        {{ states(config.entity) | int(0) == 1 }}
      alert_color: red
      clear_color: green
      pulse: true
      name: Temperature normal
      alert_name: Temperature alert
      icon: mdi:thermometer
      alert_icon: mdi:thermometer-alert
```

Mit `active` ist eine Entität optional. Dieses Badge zeigt den aus einem Template abgeleiteten Alarm, ohne eine bestimmte Entität darzustellen:

```yaml
type: custom:uix-forge
forge:
  mold: badge
  sparks:
    - type: alert
      active: "{{ states('sensor.server_temperature') | float(0) > 60 }}"
      alert_color: red
      clear_color: green
      clear_name: Server normal
      alert_name: Server hot
      clear_icon: mdi:thermometer
      alert_icon: mdi:thermometer-alert
```

Siehe [Forge-Templates](../forge.md) für Konfiguration und Auswertung.
