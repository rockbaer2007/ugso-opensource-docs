---
title: Frontend State Throttling
description: Frontend-State-Updates drosseln.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/extras/frontend-states-throttling.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Frontend States Throttling

Frontend States Throttling reduziert, wie häufig State-Updates im Browser zu Re-Renders führen. Das kann bei Dashboards mit sehr vielen Entitäten, schnellen Sensoren oder leistungsschwachen Geräten helfen.

::: info Was wird gedrosselt?
Gedrosselt werden Frontend-State-Update-Verarbeitungen im Browser. Home Assistant selbst, Automationen und Backend-State-Änderungen werden dadurch nicht verlangsamt.

Nur Änderungen von `hass.states` werden gedrosselt. Andere `hass`-Änderungen wie Theme, Sprache und angemeldeter Benutzer werden sofort durchgereicht; die Oberfläche bleibt dafür unmittelbar reaktionsfähig.
:::

## Aktivierung über die Integrations-UI

1. In Home Assistant zu **Settings -> Devices & Services -> UI eXtension -> Configure** gehen.
2. **Performance settings** öffnen.
3. **Throttle entity state updates** aktivieren.
4. Optional das **Throttle interval** einstellen.
5. Speichern.

## So funktioniert es

UIX sammelt schnelle State-Update-Signale im Browser und lässt Aktualisierungen nur in einem konfigurierten Mindestabstand durch. Dadurch sinkt die Zahl der Re-Renders.

### Letztes Update flushen

Nach jedem zurückgehaltenen Update startet UIX einen Timer neu. Er übernimmt das letzte Update nach dem konfigurierten Intervall plus 50 ms, gerechnet ab dem letzten zurückgehaltenen Update. Wird vorher ein reguläres Update durchgereicht, entfällt dieser zusätzliche Renderdurchlauf.

## Clientseitige Override-API

`window.uixCoordinator` stellt eine Override-Methode bereit, mit der Integrationen wie Browser Mod pro Browser, Nutzer oder Gerät Einstellungen setzen können.

```js
window.uixCoordinator.setThrottleOverride({ enable: true, ms: 500 })
window.uixCoordinator.setThrottleOverride(null)
```

### Mit Browser Mod verwenden

```yaml
# In der Browser-Mod-Konfiguration für eine bestimmte Browser-ID:
service: browser_mod.javascript
data:
  browser_id: kitchen-tablet
  code: |
    window.uixCoordinator?.setThrottleOverride({ enable: true, ms: 500 })
```

### Mit custom:button-card verwenden

```yaml
# Throttling mit 500 ms für diese Browser-Session aktivieren:
tap_action:
  action: fire-dom-event
  uix:
    action: javascript
    data:
      code: window.uixCoordinator?.setThrottleOverride({ enable: true, ms: 500 })

# Override entfernen und wieder die Integrationsvorgabe verwenden:
hold_action:
  action: fire-dom-event
  uix:
    action: javascript
    data:
      code: window.uixCoordinator?.setThrottleOverride(null)
```

## Konfigurationsreferenz

| Einstellung | Standard | Beschreibung |
| --- | --- | --- |
| Throttle entity state updates | Aus | Aktiviert oder deaktiviert die State-Drosselung global. |
| Throttle interval | 200 ms | Mindestabstand zwischen State-Update-Re-Renders. Bereich: 50 bis 10.000 ms. |

## Wann sollte Throttling genutzt werden?

Nutze Throttling bei Dashboards mit vielen Karten, vielen schnell wechselnden Sensoren oder Geräten, auf denen das Frontend spürbar ruckelt.

::: warning
Ein zu großes Intervall kann Anzeigen träge wirken lassen. Starte konservativ, zum Beispiel mit 200 bis 500 ms, und prüfe die Bedienung danach im Alltag.
:::

## Reihenfolge der Einstellungen

| Quelle | Wirkung |
| --- | --- |
| Integrations-UI | Globaler Standard für alle Browser |
| `setThrottleOverride({ enable: true, ms: 500 })` | Aktiviert die Drosselung mit 500 ms für diese Browser-Session |
| `setThrottleOverride(null)` | Entfernt den Session-Override und nutzt wieder den globalen Standard |

Der Session-Override eignet sich für Geräte mit schwacher Hardware, etwa ältere Tablets, ohne schnelle Desktop-Browser unnötig zu bremsen.

Änderungen greifen sofort ohne Neuladen. `setThrottleOverride(null)` stellt die Integrationsvorgabe wieder her; bei global aktiver Drosselung bleibt diese also eingeschaltet. Mit `setThrottleOverride({ enable: false })` schaltest du sie für die Session ausdrücklich aus.

## Was nicht gedrosselt wird

Frontend States Throttling betrifft nur die Verarbeitung im Browser.

- Home-Assistant-States im Backend werden normal aktualisiert.
- Automationen laufen unverändert.
- MQTT, Recorder, History und Template-Sensoren werden nicht gebremst.
- Services werden weiterhin sofort ausgeführt.

Gedrosselt wird nur, wie oft das Frontend State-Änderungen an UI-Elemente weitergibt und dadurch Re-Renders auslöst.

## Geeignete Intervalle

| Intervall | Einsatz |
| --- | --- |
| `50` bis `150` ms | Sehr leichte Drosselung, kaum sichtbar |
| `200` bis `500` ms | Gute Startwerte für große Dashboards |
| `1000` ms | Für Wanddisplays mit vielen Sensoren |
| Über `1000` ms | Nur testen, wenn Trägheit akzeptabel ist |

## Beispiele für problematische Dashboards

- viele Energie-, Leistungs- oder Wetter-Sensoren mit schnellen Updates
- große Karten wie Map, History, ApexCharts oder Auto-Entities
- mehrere Tabs/Views auf schwacher Tablet-Hardware
- viele Template-Ausdrücke in UIX-Styles
- viele Karten mit häufig aktualisierten Entities

## Prüfen, ob es hilft

1. Dashboard ohne Throttling öffnen.
2. Browser-Performance oder sichtbares Ruckeln beobachten.
3. Throttling mit 200 ms aktivieren.
4. Wirkung ohne Neuladen vergleichen; ein Neuladen entfernt den temporären Session-Override.
5. Schrittweise auf 500 ms oder 1000 ms erhöhen, wenn es noch ruckelt.

Wenn wichtige Anzeigen zu langsam reagieren, reduziere das Intervall wieder oder nutze einen Session-Override nur auf dem betroffenen Gerät.

### Browser-Override der Drosselung

`setThrottleOverride()` überschreibt die Integrationsvorgabe nur für diese Browsersitzung. Die einzelnen Felder können unabhängig überschrieben werden.

```js
// Enable throttle with a 500 ms interval for this browser session:
window.uixCoordinator.setThrottleOverride({ enable: true, ms: 500 });

// Override only the interval (inherits the server enable/disable flag):
window.uixCoordinator.setThrottleOverride({ ms: 1000 });

// Remove the override and revert to server-configured defaults:
window.uixCoordinator.setThrottleOverride(null);
```

### Drosselung mit einer Button Card einschalten

Die Button Card aktiviert für diesen Browser ein Intervall von 500 Millisekunden.

```yaml
# Enable throttling at 500 ms for this browser session:
type: custom:button-card
name: Enable Throttle
icon: mdi:speedometer
tap_action:
  action: javascript
  javascript: |
    [[[ window.uixCoordinator?.setThrottleOverride({ enable: true, ms: 500 }); ]]]

---

# Disable throttling (clear override) for this browser session:
type: custom:button-card
name: Disable Throttle
icon: mdi:speedometer-slow
tap_action:
  action: javascript
  javascript: |
    [[[ window.uixCoordinator?.setThrottleOverride(null); ]]]
```

### Vollständiger Umschalter mit Statusanzeige

Das Beispiel liest den aktuellen Zustand, schaltet die Drosselung um und zeigt den effektiven Zustand auf der Karte an.

```yaml
type: custom:button-card
grid_options:
  rows: 2
  columns: 6
section_mode: true
update_timer: 500ms
variables:
  throttle: |
    [[[ return window.uixCoordinator?.hassThrottleEnable; ]]]
  throttleMs: |
    [[[ return window.uixCoordinator?.hassThrottleMs; ]]]
styles:
  card:
    - "--throttle-icon-color": >
        [[[ return variables.throttle ? "var(--state-active-color)" :
        "var(--state-inactive-color)"; ]]]
    - "--ha-ripple-hover-color": >
        [[[ return variables.throttle ? "var(--state-active-color)" :
        "var(--state-inactive-color)"; ]]]
name: >
  [[[ return variables.throttle ? `Throttle ON (${variables.throttleMs}ms)` :
  "Throttle OFF"; ]]]
icon: >
  [[[ return variables.throttle ? "mdi:speedometer" : "mdi:speedometer-slow";
  ]]]
color: var(--throttle-icon-color)
tap_action:
  action: javascript
  javascript: >
    [[[ variables.throttle ? window.uixCoordinator?.setThrottleOverride({
    enable: false }) : window.uixCoordinator?.setThrottleOverride({ enable: true
    }); ]]]
```
