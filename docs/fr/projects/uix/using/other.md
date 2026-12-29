---
description: Découvrez d'autres techniques de style, dont l'utilisation de mod-card pour les cartes personnalisées difficiles à traiter.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/other.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# Autres styles

Les cartes qui ne possèdent pas de `<ha-element>` peuvent tout de même être stylisées avec la carte `custom:mod-card` fournie. Cette solution n'est nécessaire que dans de **très rares** cas et peut créer davantage de problèmes qu'elle n'en résout. Votre carte contient probablement une autre carte : appliquez alors le style à **celle-ci**.

::: warning Utilisez custom:mod-card avec prudence
```yaml
type: custom:mod-card
card:
  type: custom:beloved-custom-card
  ...
uix:
  style: |
    ha-card {
      ...
    }
```
La mod-card crée un élément `<ha-card>` et y place votre carte. Cette carte sera transparente, sans bordure ni arrière-plan.
:::

Les points de suspension de l’exemple sont des emplacements à remplacer par votre configuration de carte et vos règles CSS ; cet extrait n’est pas directement exécutable tel quel.
