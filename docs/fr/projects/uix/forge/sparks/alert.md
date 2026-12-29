---
title: Spark Alert
description: Cartes et badges d’alerte avec états, noms, icônes et couleurs personnalisables.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/forge/sparks/alert.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# Spark Alert

::: info Version stable actuelle : UIX 10.1.0
Ce spark est inclus dans la version stable **UIX 10.1.0**.

**Introduction historique :** **10.1.0-beta.0**.
:::

Le spark `alert` crée une carte ou un badge d’alerte avec les composants natifs Tile/Badge. Utilisez une carte ou un badge Forge vide, sans `element`. Il accepte les entités de tous les domaines, des états d’alerte configurables, noms, icônes, couleurs, actions et une pulsation facultative. Une condition `active` est également possible sans entité.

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

Pour un badge, placez `type: custom:uix-forge` dans la liste `badges` du tableau de bord, avec `mold: badge` et la même configuration du spark. Le spark remplace la présentation de l’élément vide ; utilisez un seul Alert par carte ou badge vide. Les autres sparks peuvent toujours utiliser sa cible par défaut ; leur contenu apparaît à côté, dans un conteneur séparé.

## Configuration

| Clé | Type | Défaut | Signification |
| --- | --- | --- | --- |
| `type` | string | — | `alert`. |
| `entity` | string | — | Identifiant d’entité ; requis si `active` est absent. |
| `alert_state` | string, number, boolean | Défaut du domaine | État activant l’alerte. Mettez `"on"` et `"off"` entre guillemets en YAML. |
| `alert_states` | Liste | Défaut du domaine | États activant l’alerte ; prioritaire sur `alert_state`. |
| `active` | boolean | — | Remplace la comparaison d’état, par exemple avec un modèle Forge. Sans entité, détermine l’état d’alerte. |
| `alert_color` | string | `state` | Couleur active : `state`, `none`, couleur HA ou CSS. |
| `clear_color` | string | `none` | Couleur inactive avec les mêmes possibilités. |
| `pulse` | boolean | `false` | Anime l’arrière-plan actif ; la préférence de mouvement réduit désactive l’animation. |
| `name`, `icon` | string | Défauts de l’entité | Nom/icône pour les deux états. Sans entité : `Alert` et `mdi:alert-circle-outline`. |
| `clear_name`, `clear_icon` | string | `name`, `icon` | Présentation inactive, également utilisée par défaut à l’état actif. Si les deux alias existent, `clear_name`/`clear_icon` ont priorité. |
| `alert_name`, `alert_icon` | string | Nom/icône d’alerte | Remplace la présentation active. |
| `hide_state` | boolean | `false` | Masque l’état et le temps sur une carte. |
| `vertical` | boolean | `false` | Présentation Tile verticale d’une carte. |
| `show_name`, `show_state`, `show_icon` | boolean | `true` | Affiche la partie correspondante du badge. |
| `tap_action`, `hold_action`, `double_tap_action` | Action | More-info au toucher avec une entité, sinon aucune | Actions HA natives. |

Les états d’alerte par défaut suivent HA : `triggered` pour les alarmes, `open` pour les volets, `jammed`, `unlocked` ou `open` pour les serrures, et `on` pour les autres domaines. Une entité configurée mais absente affiche une erreur. Les couleurs suivent les règles HA ; définissez `alert_color` si l’entité n’a pas de couleur d’état. Sans entité, `state` utilise la couleur d’erreur du thème ; aucun état ni temps relatif n’est affiché.

## Conditions avec modèles

Un modèle Forge dans `active` permet des conditions plus complexes. Ajoutez `entity` pour afficher l’état et sa dernière modification, et permettre l’action More-info par défaut. Cet exemple définit l’entité au niveau extérieur puis réutilise `config.entity` :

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

Avec `active`, l’entité est facultative. Ce badge calcule l’alerte à partir d’un modèle sans afficher une entité particulière :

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

Voir les [modèles Forge](../forge.md) pour la configuration et l’évaluation.
