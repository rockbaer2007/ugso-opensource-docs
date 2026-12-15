---
title: UIX Actions
description: UIX-Actions für Cache, More-info, Toasts, Popover, JavaScript und Aktionen mit Code-Abfrage.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/a36e175ee1326afbc848e13cf061e0b82026da35/docs/source/extras/uix-actions.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 15.12.2026. Stabile Basis **10.0.0**, Vorschau **10.1.0-beta.0** ausdrücklich gekennzeichnet. Home Assistant ab **2026.12.0**.

# UIX Actions

UIX Actions erweitern Home-Assistant-Actions um zusätzliche Frontend-Funktionen. Sie können in normalen Home-Assistant-Action-Konfigurationen genutzt werden, wenn ein Element `fire-dom-event` auslöst und darunter ein `uix`-Action-Block steht.

::: info
UIX Actions laufen im Browser. Sie eignen sich für Frontend-Aktionen wie Cache leeren, More-info öffnen, Toast anzeigen oder JavaScript ausführen.
:::

Grundform:

```yaml
# ... card config
tap_action:
  action: fire-dom-event
  uix:
    action: toast
    data:
      message: Hallo von UIX
```

::: info
Die genaue Unterstützung hängt davon ab, ob die jeweilige Karte `fire-dom-event` weiterleitet. Viele Custom Cards tun das, Standardkarten je nach Action-Kontext.
:::

## `clear-cache`: Home-Assistant-Frontend-Cache leeren

| Konfiguration | Einstellung | Standard | Beschreibung |
| --- | --- | --- | --- |
| `action: clear-cache` | - | - | Leert den Home-Assistant-Application-Cache und lädt den Browser neu. |
| `data:` | - | - | Wird nicht verwendet. |

```yaml
tap_action:
  action: fire-dom-event
  uix:
    action: clear-cache
```

Wenn ein Forge-Form-Spark die Aktion `event` auslöst, werden seine aktuellen Formularwerte den Aktionsdaten und damit dem `detail` des Events hinzugefügt.

`clear-cache` erhält `localStorage`, einschließlich der Browser-Mod-Browser-ID. Es löscht nicht sämtliche Browser- oder App-Daten. Die Aliasnamen `clear_cache` und `more_info` sind ebenfalls zulässig.

## `event`: Browser-Event auslösen {#event}

Diese Action sendet ein `CustomEvent` auf `window`. Damit können Dashboard-Aktionen Broker-Interaktionen im Realm `browser` auslösen, ohne einen weiteren `fire-dom-event`-Listener zu entpacken. `name` ist erforderlich, `data` ist das Event-`detail` und standardmäßig `{}`.

```yaml
type: button
name: YAML umschalten
tap_action:
  action: fire-dom-event
  uix:
    action: event
    name: toggle-yaml-mode
    data:
      source: dashboard-button
```

Bei einer Broker-`button`-Direktive wird stattdessen automatisch vom Platzierungsbezug (`after`, `before` oder Direktiven-Anchor) mit `bubbles: true` und `composed: true` gesendet. Empfangende Interaktionen können dadurch `target`, `<` oder `<$` aus dem Eventpfad verwenden, statt absolute `select_tree`-Pfade erneut zu suchen. Bei Auslösung durch den [Form Spark](../forge/sparks/form) werden aktuelle Formularwerte an `data` angehängt und Eigenschaften von `detail`.

## `more-info`: More-info für eine Entität mit Startansicht öffnen

| Konfiguration | Einstellung | Standard | Beschreibung |
| --- | --- | --- | --- |
| `action: more-info` | - | - | Öffnet den Home-Assistant-More-info-Dialog mit den Optionen aus `data`. |
| `data:` | - | - | Entity- und View-Optionen für More-info. |
| | `entity` | - | Entity-ID, für die More-info geöffnet wird. |
| | `view` | `info` | Startansicht: `info`, `history`, `settings`, `related`, `add_to`, `details`. |

```yaml
tap_action:
  action: fire-dom-event
  uix:
    action: more-info
    data:
      entity: light.bed_light
      view: history
```

## `toast`: Home-Assistant-Toast anzeigen

Aktuelles kanonisches Beispiel mit Zusatztext, Icon und geöffnet bleibender Aktion:

```yaml
type: tile
entity: light.bed_light
tap_action:
  action: fire-dom-event
  uix:
    action: toast
    data:
      message: "Bed Light"
      supportingText: "The light can be controlled from this notification."
      duration: 10000
      dismissable: true
      bottomOffset: 550
      action:
        icon: mdi:lightbulb
        text: Toggle bed light
        keepOpen: true
        tap_action:
          action: perform-action
          perform_action: light.toggle
          target:
            entity_id: light.bed_light
```

::: info Ergänzungen ab UIX 9.2.0
`supportingText` ergänzt kleinere Zusatzinformationen unter `message` als Text oder Objekt mit `translationKey` und optional `args`. `action.icon` und `secondary_action.icon` akzeptieren Iconnamen oder SVG-Pfade. Ein einzelner SVG-Pfad mit ViewBox `0 0 24 24` wird unterstützt. Nach zwei Sekunden ohne geladenes Icon oder bei ungeeignetem Format erscheint der Text, ersatzweise der Iconname. Bei Icon plus Text ist der Text die barrierefreie Beschriftung. `action.keepOpen` und `secondary_action.keepOpen` halten bei `true` den Toast nach der Aktion offen; Standard ist `false`.
:::

| Konfiguration | Einstellung | Standard | Beschreibung |
| --- | --- | --- | --- |
| `action: toast` | - | - | Zeigt eine Home-Assistant-Toast-Benachrichtigung mit Optionen aus `data`. |
| `data:` | - | - | Toast-Optionen. |
| | `id` | - | ID der Toast-Nachricht. Gleiche ID ersetzt eine vorhandene Nachricht. |
| | `message` | **Pflicht** | String oder Übersetzungsobjekt mit `translationKey` und optionalen `args`. |
| | `duration` | `4000` | Dauer in ms. Werte unter 4000 werden auf 4000 gesetzt. `-1` zeigt den Toast unbegrenzt. |
| | `dismissable` | `false` | Zeigt ein Schließen-Icon. |
| | `bottomOffset` | `0` | Zusätzlicher Abstand vom unteren Fensterrand. |
| | `action` | - | Optionale Schaltfläche mit `action.tap_action`. |
| | `action.primary` | - | Rendert die Action-Schaltfläche im Primary-Stil. |
| | `supportingText` | — | Zusatztext oder Übersetzungsobjekt. |
| | `action.text` | Pflicht ohne `action.icon` | Text oder Übersetzungsobjekt; mit Icon barrierefreie Beschriftung. |
| | `action.icon` | Pflicht ohne `action.text` | Iconname oder SVG-Pfad. |
| | `action.keepOpen` | `false` | Toast nach der Aktion offen halten. |
| | `action.tap_action` | **Pflicht** | Home-Assistant-Action-Konfiguration. |
| | `secondary_action` | - | Zweite Schaltfläche links neben `action`. |
| | `secondary_action.primary` | - | Rendert die zweite Schaltfläche im Primary-Stil. |
| | `secondary_action.text` | Pflicht ohne `secondary_action.icon` | Text oder Übersetzungsobjekt für die zweite Action. |
| | `secondary_action.icon` | Pflicht ohne `secondary_action.text` | Icon für die zweite Action. |
| | `secondary_action.keepOpen` | `false` | Toast nach der zweiten Aktion offen halten. |
| | `secondary_action.tap_action` | **Pflicht** | Home-Assistant-Action-Konfiguration. |

```yaml
tap_action:
  action: fire-dom-event
  uix:
    action: toast
    data:
      id: uix-demo
      message: UIX wurde ausgeführt
      duration: 5000
      dismissable: true
      action:
        text: Details
        tap_action:
          action: more-info
          entity: light.bed_light
```

## `popover` — verankertes Home-Assistant-Popover anzeigen {#popover}

::: info UIX 9.0.0
`timeout` benötigt Home Assistant **2026.11.0 oder neuer**.
:::

Zeigt ein adaptives Home-Assistant-Popover neben dem Element an, das die Aktion `ll-custom` ausgelöst hat. Es enthält den standardmäßigen barrierefreien Schließen-Button von Home Assistant und entfernt sich nach dem Schließen.

| Konfiguration | Einstellung | Standard | Beschreibung |
| --- | --- | --- | --- |
| `action: popover` | — | — | Zeigt ein adaptives Popover mit den Optionen aus `data:`. |
| `data:` | — | — | Popover-Optionen. |
| | `target` | Aktionsquelle | DOM-`Element`, neben dem das Popover erscheint. `none` zeigt einen zentrierten adaptiven Dialog unter Home Assistants Shadow Root. |
| | `title` | — | Setzt `headerTitle`. |
| | `subtitle` | — | Setzt `headerSubtitle`. |
| | `subtitle_position` | `below` | Setzt `header-subtitle-position`: `above` oder `below`. |
| | `width` | `small` | Breite: `small`, `large` oder `full`. |
| | `timeout` | `0` | Schließt das Popover automatisch nach dieser Anzahl Millisekunden seit dem Öffnen. Weglassen oder `0` deaktiviert den Timer. Erlaubt sind ganze Zahlen von `0` bis `2147483647`. |
| | `without_header` | `false` | Verbirgt Kopfzeile und Schließen-Button. <kbd>Escape</kbd> schließt weiterhin, sofern `dismissible` nicht `false` ist. |
| | `dismissible` | `true` | Erlaubt Schließen-Button, <kbd>Escape</kbd> und Schließen durch Klicken außerhalb. Bei `false` ist ein Footer-Button erforderlich. `dismissable` wird als Alias akzeptiert. |
| | `content` | — | HTML-Inhalt; kann nicht gemeinsam mit `card` verwendet werden. |
| | `card` | — | Home-Assistant-Kartenkonfiguration; kann nicht gemeinsam mit `content` verwendet werden. |
| | `style` | — | Flache Zuordnung von CSS-Eigenschaften zu Zeichenketten oder Zahlen; wird inline auf `ha-adaptive-popover` angewendet. |
| | `uix` | — | UIX-Styling als `dialog` mit der Klasse `type-uix-popover`. |
| | `icons` | — | Liste reiner Icon-Buttons in der Kopfzeile. Jeder Eintrag benötigt `icon`. |
| | `buttons` | — | Optionale Footer-Buttons. Bei `dismissible: false` ist mindestens einer erforderlich. |
| | `buttons.primary` | — | Button am primären Footer-Ende; Standard: `variant: brand`, `appearance: accent`. |
| | `buttons.secondary` | — | Button vor dem primären Button; Standard: `variant: neutral`, `appearance: filled`. |

`buttons.primary` und `buttons.secondary` verwenden die Einstellungen des [Forge-Button-Sparks](../forge/sparks/button), außer dessen Platzierungseinstellungen. Möglich sind `label`, `icon`, `start_icon`, `end_icon`, `entity`, `size`, `variant`, `appearance`, `tap_action`, `hold_action` und `double_tap_action`. Die Positionen folgen der Schreibrichtung: Der primäre Button steht bei Links-nach-rechts rechts, bei Rechts-nach-links links. Ein Button mit Aktion schließt das Popover nach ihrer Ausführung; ein Button ohne Aktion schließt es beim Klicken.

Enthält die Karte einen [Forge-Form-Spark](../forge/sparks/form), werden dessen aktuelle Formularwerte den Aktionsdaten beider Footer-Buttons hinzugefügt. Der Form-Spark kann dabei auf eigene Absenden- und Leeren-Buttons verzichten.

Mit `timeout: 20000` schließt das Popover nach 20 Sekunden. Jedes Popover hat einen eigenen Timer, der beim Öffnen beginnt und beim vorzeitigen Schließen aufgehoben wird. Interaktionen setzen den Timer nicht zurück. Er schließt auch bei `dismissible: false`, führt aber keine Footer-Aktionen aus und sendet keine Formulare ab.

```yaml
type: button
name: Quick controls
tap_action:
  action: fire-dom-event
  uix:
    action: popover
    data:
      title: Bed light
      timeout: 20000
      card:
        type: tile
        entity: light.bed_light
```

Mit `target: none` erscheint derselbe Inhalt als zentrierter adaptiver Dialog. Integrationen oder benutzerdefinierte Aufrufer können ein tatsächliches DOM-Element als `target` übergeben, um einen anderen Anchor zu wählen.

Jeder Eintrag unter `icons` verwendet Home Assistants runden Icon-Button und benötigt `icon`. `label` definiert den barrierefreien Namen. Unterstützt werden `entity`, `color`, `tap_action`, `hold_action` und `double_tap_action`. Header-Icons schließen das Popover nicht und eignen sich beispielsweise für Einstellungen oder Hilfe.

`style` setzt direkte Eigenschaften des Popovers; `uix` gestaltet Kopfzeile, Footer und andere interne Elemente mit der üblichen UIX-DOM-Navigation. Die Aktionsdaten stehen Templates als `config` zur Verfügung. Eine mit `card` erzeugte Karte erhält die Klasse `uix-popover-card`. Mit `.uix-popover-card` setzt du CSS-Variablen direkt auf dem Karten-Host; `".uix-popover-card $"` erreicht das Innere seines Shadow Roots.

Dieses Originalbeispiel zeigt HTML-Inhalt beim Betätigen eines Buttons:

```yaml
type: button
show_icon: false
name: Popover
tap_action:
  action: fire-dom-event
  uix:
    action: popover
    data:
      title: Bed light
      subtitle: Quick controls
      subtitle_position: above
      width: small
      content: |
        <p>You can toggle the light using the primary action.</p>
        <p>You can navigate to config/dashboard with the cog icon.</p>
      style:
        "--ha-dialog-border-radius": 12px
      uix:
        style:
          "$": |
            .content-wrapper {
              --dialog-content-padding: 0 var(--ha-space-6) var(--ha-space-6);
            }
      icons:
        - icon: mdi:cog
          label: Settings
          tap_action:
            action: navigate
            navigation_path: /config/dashboard
      buttons:
        secondary:
          label: Cancel
        primary:
          label: Toggle
          entity: light.bed_light
          tap_action:
            action: toggle
```

![Popover mit HTML-Inhalt](../assets/page-assets/extras/extra-popover-action.gif)

Ersetze `content` durch `card`, um eine Karte anzuzeigen. Das folgende Originalbeispiel entfernt außerdem Rahmen und Hintergrund der Karte:

```yaml
type: button
show_icon: false
name: Popover
tap_action:
  action: fire-dom-event
  uix:
    action: popover
    data:
      title: Bed light
      subtitle: Quick controls
      subtitle_position: above
      width: small
      card:
        type: entities
        entities:
          - light.bed_light
      uix:
        style: |
          .uix-popover-card {
            --ha-card-border-width: 0px;
            --ha-card-background: none;
          }
```

![Popover mit Home-Assistant-Karte](../assets/page-assets/extras/extra-popover-action-card.gif)

## `javascript`: JavaScript in der Browser-Session ausführen

Die Aktion erhält `hass` sowie das optionale Objekt `variables`. Beispielsweise kann Code über `hass.callService(...)` einen Dienst aufrufen. Er läuft mit den im aktuellen Browser verfügbaren HA-Daten und Berechtigungen.

::: warning
Führe JavaScript nur aus vertrauenswürdigen UIX-Konfigurationen aus. JavaScript läuft im Browserkontext.
:::

| Konfiguration | Einstellung | Standard | Beschreibung |
| --- | --- | --- | --- |
| `action: javascript` | - | - | Führt JavaScript-Code mit Optionen aus `data` aus. |
| `data:` | - | - | JavaScript-Optionen. |
| | `code` | **Pflicht** | Auszuführender JavaScript-Code. |
| | `variables` | `{}` | Optionales Variablenobjekt. Jede benannte Variable ist als `variables.<name>` verfügbar. |

```yaml
tap_action:
  action: fire-dom-event
  uix:
    action: javascript
    data:
      variables:
        entity: light.bed_light
      code: |
        console.log('UIX JavaScript action', variables.entity)
```

Wenn ein Forge-Form-Spark die Aktion `javascript` auslöst, werden seine aktuellen Werte `data.variables` hinzugefügt. Im Code sind sie als `variables.<Feldname>` verfügbar.

## `locked_action`: Aktion nach einer Sperrabfrage {#locked_action}

`locked_action` führt eine normale HA-Frontend-Aktion nach erfolgreicher Frontend- oder sicherer Sperrabfrage aus. Definiere eine [sichere Sperre](../forge/sparks/lock.md#define-secure-locks) und referenziere ihre ID:

```yaml
tap_action:
  action: fire-dom-event
  uix:
    action: locked_action
    data:
      secure_locks: household
      locked_action:
        action: toggle
```

`secure_locks` akzeptiert eine ID oder eine geordnete Liste. Alternativ nimmt `locks` Frontend-Sperrobjekte mit optionalem `permissive` an. Kombiniere diese beiden Schlüssel nicht. `code_dialog` passt die Abfragetexte an; `entity` liefert die Zielentität für die verschachtelte Aktion. UIX führt die Frontend-Aktion erst nach der Prüfung aus. HA-Berechtigungen gelten weiterhin; die Bediensperre verhindert keine anderweitig erlaubten API-Aufrufe.

### Ersetzungen in Aktionsdaten {#action-data-substitutions}

Die Frontend-`locked_action` und `unlocked_action` einer Forge-/Broker-Sperre ersetzen exakte `$uix.*`-Werte rekursiv in `data`-Mappings und Listen. Andere Strings, Aktionsnamen, Ziele und Datenschlüssel bleiben unverändert.

| Token | Wert |
| --- | --- |
| `$uix.user` oder `$uix.user.name` | Aktueller HA-Benutzername oder `null`. |
| `$uix.user.id` | Benutzer-ID oder `null`. |
| `$uix.user.is_admin` | Ist der Benutzer Administrator? |
| `$uix.retry` oder `$uix.retry.count` | Bei erfolgreicher Entsperrung `0`. |
| `$uix.browser` oder `$uix.browser_id` | Browser-Mod-ID, `CAST` oder `null`. |

Wiederholungs- und Fehleraktionen sicherer Sperren verwenden stattdessen [native Home-Assistant-Templates](../forge/sparks/lock.md#retry-actions).
