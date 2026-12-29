---
title: Utiliser UIX
description: Découvrez comment utiliser UI eXtension pour styliser les éléments de votre interface Home Assistant.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/index.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# Utiliser UIX Styling pour Home Assistant

UIX Styling permet de personnaliser avec du CSS presque tous les éléments visibles de l’interface Home Assistant : cartes, lignes, badges, icônes, images, sections, vues et variables de thème.

- :bar_chart: [Styliser les cartes](./cards.md)
- :bulb: [Styliser les entités, badges, éléments et marqueurs d'entité](entities.md)
- :red_circle: [Styliser les icônes](./icons.md)
- :adult: [Styliser les images d'entité](./images.md)
- :white_square_button: [Arrière-plans de sections](./section-backgrounds.md)
- :film_frames: [Arrière-plans de vues : caméra, vidéo et image](./view-backgrounds.md)
- :abacus: [Styliser les panneaux personnalisés](./custom-panels.md)
- :material-application-cog: [Styliser les panneaux d'applications et d'Ingress](./apps.md)
- :clipboard: [Modèles](./templates.md)
- :art: [Thèmes](./themes.md)
- :hammer_and_pick: [Autres options](other.md)

La configuration s’écrit généralement en YAML sous `uix:`. Selon l’élément, UIX peut cibler différentes parties du DOM, traverser des racines Shadow DOM imbriquées et évaluer des modèles. L’exemple de base ci-dessous illustre cette structure.

## Exemples complémentaires de la référence allemande {#german-reference-examples}

:::: details Afficher les configurations complémentaires
Ces configurations complètent la référence traduite ci-dessus. Elles reprennent les exemples techniques de la [page allemande](/projects/uix/using/index). Les clés, expressions, valeurs et textes de démonstration sont conservés tels quels ; remplacez les entités par les vôtres. Les limites de version indiquées dans la référence restent applicables.

### 1. Principe de base {#reference-example-1}

```yaml
uix:
  style: |
    ha-card {
      border-radius: 12px;
    }
```

::::
