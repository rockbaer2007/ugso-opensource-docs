---
title: Spark Overlay Icon
description: Superposez une icône ha-icon, une image ou une ha-state-icon sur n'importe quel élément cible avec le spark overlay-icon de UIX Forge.
icon: material/star-four-points-outline
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/forge/sparks/overlay-icon.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.


# :material-star-four-points-outline: Spark Overlay Icon

Le spark `overlay-icon` superpose une icône à n'importe quel élément créé avec [UIX Forge](../index.md).

- Si `entity` est défini, le spark affiche une `ha-state-icon`.
- Si `image_url` est défini, il affiche une `div` dont l'image est définie avec `background-image`.
- Sinon, il affiche une `ha-icon`.

L'icône peut provenir :

- d'une icône MDI ou personnalisée (`icon`)
- d'une URL d'image (`image_url`)
- de l'icône d'état d'une entité (`entity`)

## Utilisation de base

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-tile-card $ ha-tile-icon
      icon: mdi:shimmer
element:
  type: tile
  entity: light.bed_light
```

![Exemple de base](../../assets/page-assets/forge/sparks/overlay-icon-basic.png)

## Référence de configuration

### Clés principales

| Clé | Type | Valeur par défaut | Description |
|---|---|---|---|
| `type` | string | — | Doit être défini sur `overlay-icon`. |
| `for` | string | `element` | Sélecteur UIX de l'élément à recouvrir. Avec la [configuration de carte vide](../forge.md#blank-card-config), la valeur par défaut est `uix-forge-blank-card $ div.content`. Sinon, `element` désigne la racine de l'élément créé avec Forge. |
| `icon` | string | — | Icône MDI ou personnalisée à afficher. Utilisez `icon` ou `image_url`. |
| `image_url` | string | — | Image statique superposée. Les URI `media-source://` sont prises en charge. Utilisez `icon` ou `image_url`. |
| `entity` | string | — | Affiche une icône d'état (`ha-state-icon`). Si `entity` est défini, `icon` et `image_url` sont ignorés. |
| `value` | string | — | Permet de remplacer la valeur d'état utilisée pour générer l'icône de l'entité. |
| `color` | string | `state` | Avec `entity`, définit la couleur de l'icône lorsque l'entité est active. Par défaut, elle dépend de l'état, du domaine et de la classe d'appareil. Utilisez `none` pour conserver la couleur par défaut. Valeurs acceptées : `state`, `none`, un [jeton de couleur Home Assistant](https://www.home-assistant.io/dashboards/tile/#available-colors) ou un code hexadécimal. Avec `none`, la couleur par défaut est `var(--white-color)` pour une cible `ha-tile-icon`, sinon `var(--primary-color)`. |
| `icon_color` | string | `var(--white-color)` pour `ha-tile-icon`, sinon `var(--primary-color)` | Couleur CSS de l'icône. Remplace `color` si cette option est définie. |
| `icon_position` | object | Pour `hui-generic-entity-row` : `{top: '8px', left: '30px'}` ; pour `ha-tile-icon` : `{top: '2px', left: '30px'}` ; sinon non définie | Décalages en pixels de l'icône dans la superposition. Accepte `top`, `bottom`, `left` et `right`. Les nombres sont interprétés en pixels ; les chaînes acceptent toute valeur CSS. `left` est prioritaire sur `right`, et `top` sur `bottom`. En raison du mécanisme de superposition, `right` est converti en `left: calc(100% - var(--uix-overlay-icon-size, <icon_size>) - <icon_position.right>)` et `bottom` en `top: calc(100% - var(--uix-overlay-icon-size, <icon_size>) - <icon_position.bottom>)`. |
| `icon_size` | nombre ou chaîne | `12px` pour `ha-tile-icon`, sinon `24px` | Taille de l'icône. Les nombres sont interprétés en pixels ; les chaînes sont transmises telles quelles. |
| `icon_background` | arrière-plan CSS | `var(--primary-color)` pour `ha-tile-icon`, sinon non défini | Arrière-plan explicite de l'icône ; remplace le comportement par défaut de `background-color`. |

## Personnaliser l'apparence de la superposition

L'icône superposée utilise les propriétés CSS personnalisées suivantes. Définissez-les dans `uix.style` de l'élément Forge ou dans un thème :

| Variable CSS | Valeur par défaut | Description |
|---|---|---|
| `--uix-overlay-icon-z-index` | `1` | Ordre de superposition. |
| `--uix-overlay-icon-display` | `block` | Valeur CSS `display` de la superposition. |
| `--uix-overlay-icon-opacity` | `1` pour `ha-tile-icon`, sinon `0.5` | Opacité de l'ensemble icône et arrière-plan. |
| `--uix-overlay-icon-border-radius` | `inherit` | Rayon de bordure de la superposition, hérité de la cible. |
| `--uix-overlay-icon-row-border-radius` | `--uix-overlay-icon-border-radius` | Rayon de bordure lorsque le moule Forge est `row`. |
| `--uix-overlay-icon-border` | `unset` | Style CSS de la bordure. |
| `--uix-overlay-icon-size` | `24px` ; `12px` pour `ha-tile-icon` | Taille de l'icône. Remplace `icon_size` dans la configuration du spark. |
| `--uix-overlay-icon-color` | `var(--primary-color)` ; `var(--white-color)` pour `ha-tile-icon` | Couleur de l'icône. |
| `--uix-overlay-icon-background` | `transparent` ; `var(--primary-color)` pour `ha-tile-icon` | Arrière-plan de l'élément icône si `icon_background` n'est pas défini. |
| `--uix-overlay-icon-border-radius` | `none` ; `50%` pour `ha-tile-icon` | Rayon de bordure de l'élément icône. |
| `--uix-overlay-icon-padding` | `0` ; `2px` pour `ha-tile-icon` | Marge intérieure autour de l'icône. |
| `--uix-overlay-icon-position` | `none` | Valeur CSS `translate` appliquée à l'icône, par exemple `30px 6px`. Elle se combine avec `icon_position` si cette option est définie. |

::: warning
Les lignes des cartes Entities sont affichées en ligne (`display: inline`). Il n'est donc pas possible de cibler un élément plus profond, car les superpositions ne fonctionnent pas sur les éléments en ligne. Le spark `overlay-icon` ne peut s'appliquer qu'à une ligne entière.

:::
::: note
Si la position calculée de l'élément cible est `static`, les sparks de superposition lui appliquent `position: relative` afin d'ancrer correctement la superposition absolue.

:::
## Exemples

### Badge superposé à l'icône d'une tuile

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-tile-card $ ha-tile-icon
      icon: mdi:check-decagram
      icon_color: white
      icon_background: "#22b922"
element:
  type: tile
  entity: light.bed_light
```

![Exemple de badge](../../assets/page-assets/forge/sparks/overlay-icon-badge.png)

::: note
Pour les superpositions sans entité, si plusieurs sources d'icône sont définies, le spark applique cet ordre de priorité :
`image_url` → `icon`.

:::
### Icône superposée liée à une entité avec remplacement de valeur

```yaml
type: entities
entities:
  - type: custom:uix-forge
    forge:
      mold: row
      sparks:
        - type: overlay-icon
          for: $ hui-generic-entity-row
          entity: sensor.outside_temperature_battery
          state_color: true
          value: "10"
      uix:
        style: |
          :host {
            --uix-overlay-icon-opacity: 1;
          }
    element:
      entity: light.bed_light
```

![Exemple d'une entité affichée en ligne avec state_color activé](../../assets/page-assets/forge/sparks/overlay-icon-entity-row.png)

### Icône superposée sur un bouton indiquant le nombre de lumières allumées (maximum 9)

Une macro convertit le nombre de lumières allumées en icône numérique circulaire.

*Un bouton supplémentaire change l'état d'une lumière dans l'exemple animé.*

```yaml
type: custom:uix-forge
forge:
  macros:
    icon:
      params:
        - group_id
      template: |
        {% set icons =
           { 0: 'mdi:numeric-0-circle',
             1: 'mdi:numeric-1-circle',
             2: 'mdi:numeric-2-circle',
             3: 'mdi:numeric-3-circle',
             4: 'mdi:numeric-4-circle',
             5: 'mdi:numeric-5-circle',
             6: 'mdi:numeric-6-circle',
             7: 'mdi:numeric-7-circle',
             8: 'mdi:numeric-8-circle',
             9: 'mdi:numeric-9-circle',
           }
        %}
        {% set lights = state_attr(group_id, 'entity_id')
          | expand
          | selectattr('state', 'eq', 'on')
          | list
          | count %}
        {% set iconIndex = [lights, 9] | min %}
        {{ icons[iconIndex] }}
  mold: card
  sparks:
    - type: overlay-icon
      icon: |
        {{ icon(config.element.entity) }}
      icon_size: 36px
      icon_color: |
        {{ "var(--state-active-color)" if is_state(config.element.entity, "on")  else "var(--state-inactive-color)" }}
      icon_position:
        left: calc(100% - 36px - 6px)
        top: 6px
element:
  show_name: true
  show_icon: true
  type: button
  entity: light.all_lights
```

![Exemple de bouton utilisant une macro](../../assets/page-assets/forge/sparks/overlay-icon-button.gif)

### Icône superposée à partir d'une image media-source, stylée comme un badge contextuel

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-button-card $ ha-card $
      icon_size: 36
      image_url: media-source://media_source/local/daniel_craig_cropped.jpg
  uix:
    style: |
      :host {
        --uix-overlay-icon-opacity: 1;
        --uix-overlay-icon-border-radius: 50%;
        --uix-overlay-icon-position: 0px -16px;
      }
element:
  type: button
  entity: light.bed_light
  uix:
    style: |
      ha-card {
        overflow: visible !important;
      }
```

![Exemple de bouton avec image dans un badge contextuel](../../assets/page-assets/forge/sparks/overlay-icon-button-popover-style.png)

### Icône superposée à l'icône d'un bouton

::: tip
Si l'icône ne s'affiche pas, vérifiez si elle doit être ajoutée au shadowRoot de la cible. Par exemple, elle ne sera pas visible avec `for: hui-button-card $ ha-state-icon`, mais le sera avec `for: hui-button-card $ ha-state-icon $`. Dans le premier cas, elle est ajoutée au DOM, mais la structure de celui-ci empêche son affichage.

:::
```yaml
type: custom:uix-forge
  forge:
    mold: card
    sparks:
      - type: overlay-icon
        for: hui-button-card $ ha-state-icon $
        icon: mdi:shimmer
        icon_color: white
        icon_background: "#22b922"
    uix:
      style: |
        :host {
          --uix-overlay-icon-border-radius: 50%;
          --uix-overlay-icon-position: 20px;
          --uix-overlay-icon-opacity: 0.9;
        }
  element:
    show_name: true
    show_icon: true
    type: button
    entity: light.bed_light
```

![Exemple avec l'icône d'une carte bouton](../../assets/page-assets/forge/sparks/overlay-icon-button-icon.png)

### Icône superposée dans custom:template-entity-row

::: tip
La cible peut être le shadowRoot de l'élément ou une `div` qui s'y trouve. Pour ajouter une icône superposée dans `custom:template-entity-row`, utilisez `for: $ #wrapper`. Ajustez sa position pour correspondre à celle appliquée automatiquement par l'adaptateur de cible `hui-generic-entity-row`.

:::
```yaml
type: entities
  entities:
    - type: custom:uix-forge
      forge:
        mold: row
        sparks:
          - type: overlay-icon
            for: "$ #wrapper"
            entity: sensor.outside_temperature_battery
            state_color: true
            value: "10"
            icon_position:
              top: 8px
              left: 30px
        uix:
          style: |
            :host {
              --uix-overlay-icon-opacity: 1;
            }
      element:
        type: custom:template-entity-row
        entity: light.bed_light
```

![Exemple avec custom:template-entity-row](../../assets/page-assets/forge/sparks/overlay-icon-custom-entity-row.png)

## Exemples complémentaires de la référence allemande {#german-reference-examples}

:::: details Afficher les configurations complémentaires
Ces configurations complètent la référence traduite ci-dessus. Elles reprennent les exemples techniques de la [page allemande](/projects/uix/forge/sparks/overlay-icon). Les clés, expressions, valeurs et textes de démonstration sont conservés tels quels ; remplacez les entités par les vôtres. Les limites de version indiquées dans la référence restent applicables.

### 1. Utilisation de base {#reference-example-1}

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-tile-card $ ha-tile-icon
      icon: mdi:star
      icon_position:
        top: 2
        left: 30
element:
  type: tile
  entity: light.living_room
```

### 2. Badge sur l’icône Tile {#reference-example-2}

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-tile-card $ ha-tile-icon
      icon: mdi:alert
      icon_color: var(--white-color)
      icon_background: var(--error-color)
      icon_position:
        top: 2
        left: 30
element:
  type: tile
  entity: light.living_room
```

### 3. Icône de surimpression avec valeur selon l’état {#reference-example-3}

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-tile-card $ ha-tile-icon
      entity: binary_sensor.window
      value: "on"
element:
  type: tile
  entity: light.living_room
```

### 4. Afficher le nombre de lumières allumées sur un bouton {#reference-example-4}

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-button-card
      icon: "mdi:numeric-{{ [states.light | selectattr('state', 'eq', 'on') | list | count, 9] | min }}"
      icon_position:
        top: 4
        right: 4
element:
  type: button
  entity: light.living_room
```

### 5. Image Media Source comme badge de fenêtre contextuelle {#reference-example-5}

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      image_url: media-source://media_source/local/icons/warning.png
      icon_position:
        top: -8
        right: -8
element:
  type: tile
  entity: sensor.warning_count
uix:
  style: |
    :host {
      --uix-overlay-icon-size: 28px;
      --uix-overlay-icon-background: var(--card-background-color);
      --uix-overlay-icon-border-radius: 999px;
      --uix-overlay-icon-padding: 4px;
    }
```

### 6. Surimpression sur l’icône du bouton {#reference-example-6}

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: overlay-icon
      for: hui-button-card $ ha-state-icon
      icon: mdi:check
      icon_position:
        bottom: 0
        right: 0
element:
  type: button
  entity: input_boolean.ready
```

### 7. Surimpression dans `custom:template-entity-row` {#reference-example-7}

```yaml
type: custom:uix-forge
forge:
  mold: row
  sparks:
    - type: overlay-icon
      for: hui-generic-entity-row
      entity: binary_sensor.front_door
element:
  type: custom:template-entity-row
  entity: sensor.front_door_status
```

### 8. Positionnement {#reference-example-8}

```yaml
icon_position:
  top: 4
  right: 4
```

### 9. Positionnement {#reference-example-9}

```yaml
icon_position:
  bottom: "0.25rem"
  left: "calc(100% - 18px)"
```

### 10. Couleur de l’entité {#reference-example-10}

```yaml
forge:
  sparks:
    - type: overlay-icon
      entity: binary_sensor.motion
      color: state
```

### 11. Couleur de l’entité {#reference-example-11}

```yaml
forge:
  sparks:
    - type: overlay-icon
      entity: binary_sensor.motion
      color: none
      icon_color: var(--primary-text-color)
```

### 12. Image en surimpression {#reference-example-12}

```yaml
forge:
  sparks:
    - type: overlay-icon
      image_url: /local/icons/package.png
      icon_position:
        top: -6
        right: -6
```

::::
