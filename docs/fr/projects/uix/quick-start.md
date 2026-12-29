---
title: Démarrage rapide
description: Premiers pas avec UI eXtension pour Home Assistant.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/quick-start.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# Démarrage rapide

La base stable est **UIX 10.1.0**, avec **Home Assistant 2026.12.0 ou ultérieur**. Voir la [version 10.1.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.1.0).

Avant la mise à jour, suivre la [liste de migration](./index#upgrade-10-0-0) : la gestion des Foundries et du Broker nécessite désormais les droits administrateur ; vérifier les valeurs privées et les chemins inclus. Redémarrer HA, recharger la configuration UIX modifiée et contrôler le résultat avec les comptes administrateur et non administrateur prévus.

::: note Utilisateurs de Card-mod
Si vous migrez depuis Card-mod, consultez la [FAQ](./faq.md), qui répond à la plupart des questions. Pour toute autre question, utilisez les [discussions GitHub](https://github.com/Lint-Free-Technology/uix/discussions).

:::
## Installation

### Marketplace

[![Ouvrir UIX dans le Marketplace de Home Assistant.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Lint-Free-Technology&repository=uix&category=integration)

Ouvrez UI eXtension dans le [Marketplace de Home Assistant](https://www.home-assistant.io/integrations/marketplace/), puis choisissez **Installer**. Le Marketplace ajoute également UI eXtension comme service.
### Installation manuelle

Utilisez votre méthode habituelle pour accéder aux fichiers de configuration Home Assistant. Ajoutez le dossier `uix` à `custom_components`, puis copiez dans ce dossier tous les fichiers de [custom_components/uix](https://github.com/Lint-Free-Technology/uix/tree/master/custom_components/uix). Redémarrez Home Assistant.

#### Ajouter le service après une installation manuelle {#ajouter-lintegration-ui-extension}

[![Ouvrir l'intégration dans votre instance Home Assistant.](https://my.home-assistant.io/badges/integration.svg)](https://my.home-assistant.io/redirect/integration/?domain=uix)

Après le redémarrage, ajoutez UI eXtension comme service dans **Paramètres → Appareils et services**. Le bouton ci-dessus vous guide à travers les étapes nécessaires.

Une fois UI eXtension ajouté, actualisez la page pour rendre la ressource Frontend disponible.

## Votre premier style UIX

- Ouvrez votre carte dans l'éditeur graphique Home Assistant.
- Cliquez sur `Afficher l'éditeur de code` au bas de la boîte de dialogue.
- Ajoutez ce code à la fin de la configuration YAML :

```yaml
type: tile
entity: light.bed_light
uix:
  style: |
    ha-card {
      background: red;
    }
```

Le fond de la carte devrait devenir rouge pendant la saisie. Une petite icône de pinceau apparaît aussi près du bouton `Afficher l'éditeur visuel`. Elle indique que la carte contient du code UIX, qui n'est pas affiché dans l'éditeur visuel.

![Démarrage rapide](./assets/page-assets/quick-start/quick-start-basic.png)

## Votre premier UIX Forge

Utilisez le YAML suivant, en l'adaptant à votre entité, pour créer une carte Tile masquée lorsque `input_boolean.test_boolean` est à `on`. Les autres options de `forge` et `element` utilisent ici des valeurs simples, mais montrent que toute la configuration de l'élément, ainsi que `hidden`, `grid_options` et les `sparks`, peuvent être construits avec des modèles.

```yaml
type: custom:uix-forge
forge:
  mold: card
  show_error: false
  hidden: "{{ is_state('input_boolean.test_boolean', 'on') }}"
  grid_options:
    columns: "{{ 6 }}"
    rows: 1
element:
  type: tile
  icon: "{{ 'mdi:test-tube' }}"
  entity: "{{ 'sun.sun' }}"
  uix:
    style: |
      ha-card {
        background: red;
      }
```

![Premier UIX Forge](./assets/page-assets/quick-start/basic-first-forge.gif)
