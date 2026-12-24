---
title: Templates
description: Templates in UIX verwenden.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/cd575278a135f228e2974b498233967023137d17/docs/source/using/templates.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 24.12.2026. Stabile Basis **10.0.0**, Vorschau **10.1.0-beta.8** ausdrücklich gekennzeichnet. Home Assistant ab **2026.12.0**.

# Templates

Ab **9.2.0** können Forge-Element- und Hüllen-Styling-Templates auch Ergebnisse eines benannten Entities Sparks als `uixForge.entities["spark-id"]` lesen, etwa zum Zählen von Entitäten mit einem Label. Siehe [Abfrageergebnisse in Templates](../forge/sparks/entities#use-a-query-result-in-templates).

::: info Forge-Billets und lokale Werte
`forge.billets` steht in Forge-Templates sowie in `uix`-Stilen der Forge und des erzeugten Elements zur Verfügung. Direkt unter `uix` definierte Billets werden damit zusammengeführt; die lokalen `uix`-Werte haben Vorrang.
:::

Alle Styles können [Jinja2-Templates](https://www.home-assistant.io/docs/configuration/templating/) enthalten, die vom Home-Assistant-Backend verarbeitet werden.

UI eXtension stellt Templates zusätzlich diese Variablen bereit:

- `config`: die komplette Konfiguration der Karte, Entity oder Badge. `config.entity` ist oft besonders nützlich.
- `params`: Parameter eines Dialogs oder einer Benachrichtigung. Damit Template-Abonnements unter der WebSocket-Nachrichtengrenze von Home Assistant bleiben, begrenzt UIX die Parameter auf **512 KiB**. Bei Überschreitung werden vollständige Werte auf der obersten Ebene entfernt, beginnend mit dem größten Wert. Kleinere dialogspezifische Angaben wie `params.repository` bleiben dadurch verfügbar, wenn beispielsweise ein großer Wert wie `params.marketplace` entfällt.
- `user`: der Name des aktuell angemeldeten Nutzers.
- `browser`: die `browser_id` deines Browsers, wenn [browser_mod](https://github.com/thomasloven/hass-browser_mod) installiert ist.
- `hash`: alles, was nach `#` in der aktuellen URL steht. UIX beobachtet `location-changed` und `popstate`, sodass Templates bei geändertem `hash` neu gebunden werden. Das kann in den Integrationsoptionen unter Performance deaktiviert werden.
- `panel`: Informationen über das aktuell sichtbare Panel oder Dashboard.

Beispielwerte in `panel`:

- `panel.fullUrlPath`: `"uix/another-test-view"`
- `panel.panelComponentName`: `"lovelace"`
- `panel.panelIcon`: `"mdi:card-bulleted-outline"`
- `panel.panelNarrow`: `true`
- `panel.panelRequireAdmin`: `false`
- `panel.panelTitle`: `"UIX"`
- `panel.panelUrlPath`: `"uix"`
- `panel.viewNarrow`: `true`
- `panel.viewTitle`: `"Test View"`
- `panel.viewUrlPath`: `"another-test-view"`
- `panel.globalTheme`: `"Red theme"`
- `panel.theme`: `"Blue theme"`

::: info Panel-Theme-Variablen
`panel.theme` ist gesetzt, wenn die Dashboard-Ansicht direkt ein Theme nutzt, sonst ist es `None`. `panel.globalTheme` ist das global angewendete Home-Assistant-Theme. Das effektiv genutzte UIX-Theme ist nicht Teil des `panel`-Dictionary.
:::

Templates können mit dem Kommentar <code v-pre>{# uix.debug #}</code> debuggt werden. UIX zeigt dann Meldungen beim Binden, Aktualisieren, Wiederverwenden, Lösen und endgültigen Abmelden des Templates. Templates bleiben normalerweise für eine Cooldown-Zeit von 20 Sekunden abonniert im Cache, was beim Wechsel zwischen Views oder bei mehrfach verwendeten Templates etwas Geschwindigkeit bringen kann. Medienquellen-Templates werden dagegen sofort abgemeldet, sobald ihr letzter Nutzer entfernt wird.

Theme-Medienquellen-Templates unterstützen auch Theme-Makros und den Kommentar <code v-pre>{# uix.debug #}</code>. Siehe [Medienquellen](./themes#media-sources).

Schlägt ein gemeinsam genutztes Template-Abonnement fehl, versucht UIX es erneut, solange aktive Nutzer vorhanden sind. Der erste Wiederholungsversuch folgt nach fünf Sekunden; bei weiteren Fehlern wächst die Wartezeit bis auf eine Minute. Nach Wiederherstellung erhalten die bereits angebundenen Nutzer wieder Aktualisierungen.

::: info Entwicklungsstand
Diese Ergänzungen beschreiben `dev` bis `dcf90fc` (Paketmanifest: 10.1.0-beta.1), keine zugesicherte Verfügbarkeit im bereits veröffentlichten Beta-Tag. Die stabile Basis dieser Doku bleibt 10.0.0.
:::

Broker-Template-Direktiven und Forge-Strategie-Templates werden einmal gerendert. Home Assistant kann zahlenähnlichen Text in eine Zahl umwandeln, bevor UIX ihn erhält; daher kann aus `1.00` der Wert `1` werden.

## Makros

UI eXtension unterstützt wiederverwendbare [Jinja2-Makros](https://jinja.palletsprojects.com/en/stable/templates/#macros). Sie können auf Kartenebene oder über Themes definiert werden und werden jedem Template der Karte vorangestellt.

### Makros auf einer Karte definieren

Makros werden unter `uix.macros` definiert. Ein Makro ohne `returns` rendert sein Template inline als String. Nutze das, wenn du einen Textwert wie eine CSS-Farbe oder einen Icon-Namen direkt in das Template einsetzen möchtest.

```yaml
type: tile
entity: light.living_room
uix:
  macros:
    state_color:
      params:
        - entity_id
        - name: color_on
          default: "'yellow'"
        - name: color_off
          default: "'gray'"
      template: "{{ color_on if is_state(entity_id, 'on') else color_off }}"
  style: |
    ha-card {
      background: {{ state_color(config.entity) }};
    }
```

Jeder Makro-Eintrag unterstützt diese Schlüssel:

| Schlüssel | Pflicht | Beschreibung |
| --- | --- | --- |
| `template` | Ja | Der Jinja2-Template-Body des Makros. |
| `params` | Nein | Liste der Parameter. Ein Eintrag ist entweder ein String oder ein Mapping mit `name` und `default`. |
| `returns` | Nein | Mit `true` wird das Makro über Home Assistants `as_function`-Filter als Funktion aufrufbar. Im Template wird dann <code v-pre>{%- do returns(&lt;wert&gt;) -%}</code> verwendet. |

Einträge in `params` können einfache Strings oder Mappings sein:

```yaml
params:
  - entity_id
  - name: color_on
    default: "'yellow'"
  - name: color_off
    default: "'gray'"
```

Daraus entsteht sinngemäß diese Jinja2-Signatur:

```jinja
{% macro state_color(entity_id, color_on = 'yellow', color_off = 'gray') %}
{{ color_on if is_state(entity_id, 'on') else color_off }}
{% endmacro %}
```

Der `default`-Wert wird unverändert als Jinja2-Ausdruck eingefügt. Strings sollten innerhalb des YAML-Strings mit einfachen Anführungszeichen notiert werden, zum Beispiel `"'yellow'"`.

### Makros mit `returns`

Ein inline renderndes Makro ohne `returns` gibt immer einen String zurück. Auch <code v-pre>{{ is_state(entity_id, "on") }}</code> ergibt dann den String `"True"` oder `"False"`, und nicht leere Strings sind in Jinja2 wahr. Wenn ein tatsächlicher Boolean oder eine Zahl zurückgegeben werden soll, nutze `returns: true`.

```yaml
type: tile
entity: light.living_room
uix:
  macros:
    is_on:
      params:
        - entity_id
      returns: true
      template: "{%- do returns(is_state(entity_id, 'on')) -%}"
  style: |
    ha-card {
      --tile-color: {{ 'yellow' if is_on(config.entity) else 'gray' }} !important;
    }
```

Intern wird daraus ein Makro nach Home-Assistant-`as_function`-Konvention:

```jinja
{% macro macro_is_on(entity_id, returns) %}
{%- do returns(is_state(entity_id, 'on')) -%}
{% endmacro %}
{% set is_on = macro_is_on | as_function %}
```

### Makros zusammensetzen

Makros können andere Makros derselben Karte aufrufen. UIX erkennt diese Abhängigkeiten automatisch und fügt alle benötigten Makros ein, auch wenn im Haupttemplate nur das äußerste Makro verwendet wird.

```yaml
type: tile
entity: light.living_room
uix:
  macros:
    color_for_state:
      params:
        - entity_id
      template: "{{ 'green' if is_state(entity_id, 'on') else 'red' }}"
    border_style:
      params:
        - entity_id
      template: "2px solid {{ color_for_state(entity_id) }}"
  style: |
    ha-card {
      border: {{ border_style(config.entity) }};
    }
```

Obwohl nur `border_style` im Style-Template steht, wird `color_for_state` ebenfalls eingebunden.

```jinja
{% macro color_for_state(entity_id) %}
{{ 'green' if is_state(entity_id, 'on') else 'red' }}
{% endmacro %}
{% macro border_style(entity_id) %}
2px solid {{ color_for_state(entity_id) }}
{% endmacro %}
```

### Makros aus Custom-Template-Dateien importieren

Zusätzlich zu inline definierten Makros können Makros aus [wiederverwendbaren Home-Assistant-Templates](https://www.home-assistant.io/docs/configuration/templating/#reusing-templates) in `/config/custom_templates/*.jinja` importiert werden. Setze dazu den Makro-Eintrag als Dateiname statt als Makro-Objekt:

```yaml
type: tile
entity: light.living_room
uix:
  macros:
    state_color: "my_macros.jinja"
  style: |
    ha-card {
      background: {{ state_color(config.entity) }};
    }
```

Daraus entsteht:

```jinja
{% from 'my_macros.jinja' import state_color %}
```

Das Makro `state_color` muss in `/config/custom_templates/my_macros.jinja` definiert sein. Jeder Eintrag in `macros` importiert sein eigenes Makro:

```yaml
uix:
  macros:
    state_color: "my_macros.jinja"
    is_on: "my_macros.jinja"
    format_date: "utils.jinja"
```

::: tip Template-Datei-Makros verwenden
Alle Template-Dateien müssen die Endung `.jinja` haben und kleiner als 5 MiB sein. Templates im Ordner `/config/custom_templates` werden beim Home-Assistant-Start geladen. Ohne Neustart können sie mit der Aktion `homeassistant.reload_custom_templates` neu geladen werden. Die frühere Singular-Schreibweise war ein Tippfehler des festgehaltenen Originals; siehe [HA-Referenz zu Custom Templates](https://www.home-assistant.io/docs/templating/custom-templates/).
:::

Inline-Makros und aus Dateien importierte Makros können in derselben Karte gemischt werden.

### Theme-Makros

Makros können auch in einem Theme definiert werden, damit sie allen Karten zur Verfügung stehen, die dieses Theme nutzen. Details stehen unter [Themes - Makros](./themes#makros).

Makros auf Kartenebene haben Vorrang vor Theme-Makros mit demselben Namen. So kann eine einzelne Karte ein Theme-Makro überschreiben.

## Billets

Billets sind benannte YAML-Werte, die zu einfachen Template-Konstanten werden. Anders als Makros werden sie **ohne Klammern** verwendet. Sie sind in UIX Styling und UIX Forge Templates verfügbar. Billet-Strings dürfen andere Billets per `{name}` referenzieren; die Deklarationsreihenfolge spielt keine Rolle.

### Billets in UIX Styling

Billets werden auf einer Karte unter `uix.billets` definiert. Jedes Billet wird als <code v-pre>{%- set name = value -%}</code> vor jedes Style-Template dieser Karte gesetzt.

#### Billet-Interpolation

String-Werte können andere Billets über `{name}` referenzieren. Mit `{name[N]}` kann Element `N` einer Liste referenziert werden; die Zählung beginnt bei 0.

```yaml
uix:
  billets:
    room: "bed"
    entity_id: "light.{room}_light"
    scenes:
      - bright
      - dim
    default_scene: "{scenes[0]}"
  style: |
    ha-card { content: "{{ entity_id }} / {{ default_scene }}"; }
```

Billet-Referenzen werden in Abhängigkeitsreihenfolge aufgelöst:

```yaml
billets:
  entity: "light.{room}_light"
  room: "{base}room"
  base: "bed"
```

::: info Zirkuläre Referenzen
Wenn Billets sich direkt oder indirekt gegenseitig referenzieren, können die beteiligten Werte nicht aufgelöst werden. UIX protokolliert einen Fehler und lässt die Werte unverändert.
:::

### Billets in UIX Forge

Billets können auch in UIX Forge verwendet werden, um wiederkehrende Werte wie Farben, Entity-IDs, Helligkeiten oder Tags an einer zentralen Stelle zu definieren.

```yaml
type: custom:uix-forge
entity: light.bed_light
forge:
  mold: card
  grid_options:
    columns: 7
  billets:
    my_color: teal
    max_brightness: 255
    tags:
      - living_room
      - ambient
element:
  type: tile
  entity: "{{ config.entity }}"
  name: "{{ my_color | capitalize }} light"
  tap_action:
    action: perform-action
    perform_action: light.turn_on
    target:
      entity_id: "{{ config.entity }}"
    data:
      brightness: "{{ max_brightness }}"
```
