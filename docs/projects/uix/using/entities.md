---
title: Entitäten
description: Entitäten, Badges, Picture-Elements und Entity-Marker stylen.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/entities.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Entitäten, Badges, Elemente und Entity-Marker stylen

In `entities`-, `glance`- und `map`-Karten kann jede Entität eigene Optionen haben. Diese Elemente können individuell gestylt werden, indem der jeweiligen Entity-Konfiguration ein `uix`-Parameter hinzugefügt wird.

In diesen Fällen werden Styles in einen Shadow Root injiziert. Das unterste Element wird daher über `:host` angesprochen.

Das gilt auch für View-Badges und Elemente in `picture-elements`-Karten.

```yaml
type: entities
entities:
  - entity: light.bed_light
    uix:
      style: |
        :host {
          color: red;
        }
  - entity: light.ceiling_lights
    uix:
      style: |
        :host {
          color: green;
        }
  - entity: light.kitchen_lights
    uix:
      style: |
        :host {
          color: blue;
        }
```

![Entities row coloring](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/page-assets/using/entities-base.png)

## Conditional Rows in Entities-Karten stylen

Rows innerhalb von Entities-Conditional-Rows können direkt gestylt werden. Wenn du stattdessen die Conditional-Konfiguration selbst stylst, musst du vorsichtig sein: Der Conditional-Row-Wrapper liegt nicht in einem Shadow Root. Dadurch können Styles auf andere Rows oder Elemente durchsickern.

::: details Conditional-Row-Beispiele

Direktes Styling einer Conditional Row. Nur die Entity Row wird gestylt.

```yaml
type: entities
entities:
  - entity: light.ceiling_lights
  - type: conditional
    conditions:
      - condition: state
        entity: input_boolean.test_boolean
        state: 'on'
    row:
      entity: light.bed_light
      uix:
        style: |
          :host {
            color: red;
          }
```

Styling einer Conditional-Row-Konfiguration über Shadow Root. Diese Methode ist für ältere Konfigurationen verfügbar.

```yaml
type: entities
entities:
  - entity: light.ceiling_lights
  - type: conditional
    conditions:
      - condition: state
        entity: input_boolean.test_boolean
        state: "on"
    row:
      entity: light.bed_light
    uix:
      style:
        hui-toggle-entity-row $ hui-generic-entity-row $: |
          .row {
            color: red;
          }
```

Beide Varianten erzeugen dasselbe Ergebnis.

![Conditional row styling](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/page-assets/using/entities-conditional-regular.gif)

Styling einer Conditional-Konfiguration, bei der Styles auf alle Rows durchsickern können:

```yaml
type: entities
entities:
  - entity: light.ceiling_lights
  - type: conditional
    conditions:
      - condition: state
        entity: input_boolean.test_boolean
        state: "on"
    row:
      entity: light.bed_light
    uix:
      style: |
        :host {
          --primary-text-color: red;
        }
```

![Conditional entities leakage](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/page-assets/using/entities-conditional-leakage.gif)

:::

## Conditional Elements in Picture-Elements-Karten stylen

Elemente in einem Conditional Element einer `picture-elements`-Karte können direkt gestylt werden. Wenn du die Conditional-Konfiguration selbst stylst, ist Vorsicht nötig, weil der Conditional-Wrapper nicht in einem Shadow Root liegt und Styles auf andere Elemente durchsickern können.

::: details Conditional-Picture-Elements-Beispiel

Direktes Styling eines Conditional Elements. Nur dieses Element wird gestylt.

```yaml
type: picture-elements
image:
  media_content_id: https://picsum.photos/id/870/200/100?grayscale&blur=2
elements:
  - type: state-badge
    entity: light.ceiling_lights
    style:
      left: 25%
      top: 50%
  - type: conditional
    conditions:
      - entity: input_boolean.test_boolean
        state: "on"
    elements:
      - type: state-badge
        entity: light.bed_light
        style:
          left: 75%
          top: 50%
        uix:
          style: |
            :host {
              color: white;
            }
```

Styling der Conditional-Konfiguration. Diese Methode ist für ältere Konfigurationen verfügbar.

```yaml
type: picture-elements
image:
  media_content_id: https://picsum.photos/id/870/200/100?grayscale&blur=2
elements:
  - type: state-badge
    entity: light.ceiling_lights
    style:
      left: 25%
      top: 50%
  - type: conditional
    conditions:
      - entity: input_boolean.test_boolean
        state: "on"
    elements:
      - type: state-badge
        entity: light.bed_light
        style:
          left: 75%
          top: 50%
    uix:
      style:
        hui-state-badge-element $ ha-state-label-badge $: |
          :host {
            color: white;
          }
```

Beide Varianten erzeugen dasselbe Ergebnis.

![Conditional picture element styling](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/page-assets/using/elements-conditional-regular.gif)

Styling der Conditional-Konfiguration, bei der Styles auf alle Elemente durchsickern können:

```yaml
type: picture-elements
image:
  media_content_id: https://picsum.photos/id/870/200/100?grayscale&blur=2
elements:
  - type: state-badge
    entity: light.ceiling_lights
    style:
      left: 25%
      top: 50%
  - type: conditional
    conditions:
      - entity: input_boolean.test_boolean
        state: "on"
    elements:
      - type: state-badge
        entity: light.bed_light
        style:
          left: 75%
          top: 50%
    uix:
      style: |
        :host {
          --primary-text-color: white;
        }
```

![Conditional picture element styling leakage](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/page-assets/using/elements-conditional-leakage.gif)

:::

## Entity-Marker auf einer Map stylen

Seit Home Assistant 2026.10.0 können Marker und deren Bilder über CSS-Parts von `ha-map` gestaltet werden. `marker` und `picture` gelten für alle Marker bzw. Bilder. Entitätsspezifische Parts heißen `marker-<css-safe-entity_id>`; ersetze dafür den Punkt in der Entity-ID durch einen Bindestrich.

Alle Marker einer Map-Karte stylen:

```yaml
  type: map
  show_all: true
  auto_fit: true
  uix:
    style: |
      ha-map::part(marker) {
        border: red solid 4px !important;
      }
```

Nur den Marker der Entität `person.dev` stylen:

```yaml
element:
  type: map
  show_all: true
  auto_fit: true
  uix:
    style: |
      ha-map::part(marker-person-dev) {
        border: red solid 4px !important;
      }
```

## Entity-Marker auf einer Map stylen (bisherige Methode)

Die vor Home Assistant 2026.10.0 verwendete Methode funktioniert weiterhin.

Entity-Marker auf einer Map können individuell über Kartenkonfiguration oder über ein Theme gestylt werden. In beiden Beispielen wird auch das Picture Image gestylt.

Styling über Kartenkonfiguration:

```yaml
type: map
entities:
  - entity: device_tracker.uix_test_person
    uix:
      style: |
        div.marker {
          border-color: red !important;
          border-width: 5px;
        }
theme_mode: auto
```

Styling über Theme. Hier wird der Host-Selektor `&` genutzt, weil `ha-entity-marker` die Entity-ID als Attribut besitzt.

```yaml
uix-entity-marker-yaml: |
  "&[entity-id='device_tracker.uix_test_person']": |
    :host {
      --uix-image: /local/media/person_grey.png
    }
    div.marker {
      border-color: red !important;
      border-width: 5px;
    }
```

Beide Varianten erzeugen dasselbe Ergebnis.

![Entity marker styling](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/page-assets/using/entity-marker.png)
