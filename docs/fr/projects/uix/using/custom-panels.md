---
description: Apprenez à styliser les panneaux personnalisés.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/custom-panels.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# Styliser les panneaux personnalisés

::: info Style expérimental des panneaux intégrés dans un frame
UIX peut styliser directement les panneaux personnalisés sans réglage supplémentaire. Le style à l'intérieur des frames de panneaux personnalisés et d'applications est expérimental et doit être activé. Consultez [Extras — Styliser les panneaux intégrés dans un frame](../extras/style-frame-panels.md).
:::

UIX stylise directement les panneaux personnalisés chargés dans Home Assistant. Pour ceux qui sont chargés dans une iframe, UIX peut également injecter un moteur interne dans la frame. Ce moteur expérimental est partagé avec les frames d'applications et ne dépend pas du type de panneau qui l'appelle.

::: info Panneau personnalisé chargé dans une iframe — fonctionnement
1. Les panneaux personnalisés chargés dans une iframe sont stylisés par le moteur interne des frames UIX, injecté par le correctif de `ha-panel-custom`. Ce même moteur est utilisé pour les frames d'applications et ne dépend pas du type de panneau qui l'a appelé.
2. Si UIX détecte qu'aucun thème n'est appliqué, il applique UIX Styling avec le thème actuellement chargé dans le frontend Home Assistant. Certains panneaux appliquent déjà le thème. Dans ce cas, le style UIX hérite de celui-ci.
3. La configuration des [panneaux personnalisés Home Assistant](https://www.home-assistant.io/integrations/panel_custom/) contient un champ `name:`. UIX Styling utilise ce nom pour créer la variable de thème UIX qui stylise les panneaux chargés dans une iframe.

:::
## Exemples

### Styliser les panneaux personnalisés chargés directement

Utilisez la variable de thème directe `uix-panel-custom(-yaml)`.

Exemple de style appliqué uniquement au panneau Browser Mod :

```yaml
UIX Test:

  uix-theme: UIX Test

  uix-panel-custom-yaml: |
    browser-mod-browser-panel $: |
      browser-mod-browser-settings-card {
        --card-background-color: red;
        --primary-text-color: white;
        --secondary-text-color: whitesmoke;
        --ha-color-form-background: darkorange;
      }
```

Exemple de style appliqué à tous les panneaux personnalisés chargés directement :

```yaml
UIX Test:

  uix-theme: UIX Test

  uix-panel-custom: |
    ha-panel-custom > * {
      --card-background-color: red;
      --primary-text-color: white;
      --secondary-text-color: whitesmoke;
      --ha-color-form-background: darkorange;
    }
```

Dans les deux cas, le résultat est identique lorsque le panneau de navigateur Browser Mod est affiché.

::: example Browser Mod browser panel styling
![Browser Mod browser panel styling](../assets/page-assets/using/custom-panel-browser-mod.png)

:::
::: info
La structure DOM de certains panneaux personnalisés peut ne pas utiliser de DOM fantôme ni d'éléments Home Assistant. Inspectez le panneau pour savoir quels éléments peuvent être thématisés.

:::
### Styliser les panneaux personnalisés chargés par iframe

Utilisez la variable de thème `uix-<name>(-yaml)`, où `name` correspond au [nom du panneau personnalisé](https://www.home-assistant.io/integrations/panel_custom/). En cas de doute, inspectez sur ordinateur le premier élément du DOM de l'iframe : le nom de sa balise indique celui du panneau.

::: warning Mise à jour des thèmes
Les mises à jour du thème sélectionné par l'utilisateur sont appliquées pendant l'affichage du panneau personnalisé. Toutefois, si vous changez le thème de l'utilisateur pendant qu'il consulte le panneau, actualisez celui-ci pour appliquer le nouveau thème.
:::
