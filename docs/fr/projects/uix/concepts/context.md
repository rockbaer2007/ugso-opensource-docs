---
description: Définir un comportement structuré pour certaines zones de l’interface Home Assistant avec les contextes UIX.
---

> Traduit de la [documentation anglaise d’UIX](https://github.com/Lint-Free-Technology/uix/blob/ea3370d69221e169281f4d6f314d298194862139/docs/source/concepts/context.md) de Lint-Free-Technology/uix sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Comparaison avec la branche de développement `dev`, révision `ea3370d`, effectuée le 29 novembre 2026. La base stable documentée sur ce site reste **9.1.0** ; la sélection étendue des chemins de contexte nécessite **9.2.0-beta.4**. Home Assistant **2026.11.0** minimum.

# Contextes UIX

Les contextes UIX définissent un comportement structuré pour un hôte UIX et tous ses descendants. Les éléments peuvent ainsi tenir compte de leur emplacement dans l’interface sans que chacun ait besoin de ses propres règles de sélection.

## Définir un contexte

::: info
Les chemins de contexte complets pour les hôtes et les éléments sont disponibles à partir de **9.2.0-beta.4**.
:::

Les liaisons de thème utilisent `uix-<thing>-context-yaml` sur n’importe quelle cible UIX. La valeur est une liste YAML de liaisons. `anchor` utilise la même [sélection de chemin hôte/élément](dom.md#selection-de-chemin-hote-element) que les styles UIX. Une ancre limitée à l’hôte correspond à l’hôte UIX ou à l’un de ses ancêtres et s’applique à l’hôte UIX. Un chemin après le filtre d’hôte sélectionne des hôtes descendants comme périmètres ; un `$` final sélectionne l’hôte de la racine Shadow DOM. La première liaison correspondante est utilisée pour chaque hôte de périmètre. L’hôte sélectionné doit accepter une propriété `hass` pour qu’UIX puisse lui transmettre le contexte.

Un élément qui accepte déjà `uix:` peut définir directement un contexte avec `uix.context`. Sur un même hôte, la configuration directe prime sur une liaison de thème correspondante.

Un contexte s’applique aussi aux descendants de son hôte. Le contexte d’une vue atteint donc ses cartes et ses lignes. Une carte ou une ligne peut définir un contexte plus précis pour sa propre branche.

## Contexte de nom d’entité

`entity_name` détermine les composants des noms d’entité générés automatiquement. Un nom d’affichage personnalisé par l’utilisateur est conservé.

### Exemple pour le tableau de bord Énergie

```yaml
my-uix-theme:
  uix-theme: my-uix-theme
  uix-root-context-yaml: |
    - anchor: "&ha-panel-energy"
      entity_name:
        rules:
          - when:
              request: [parent_device, device]
            use: [entity]
```

Dans le tableau de bord Énergie, cet exemple remplace les composants du nom correspondant à l’appareil parent et à l’appareil par le seul nom d’entité.

### Exemple de groupe dans un dialogue More-Info

::: info
Cet exemple utilise un chemin de contexte complet pour les hôtes et les éléments et fonctionne uniquement à partir de **9.2.0-beta.4**.
:::

Pour masquer les noms d’appareil des membres d’un groupe dans un dialogue More-Info, filtrer le dialogue selon son entrée de registre et sélectionner son contenu d’information.

```yaml
my-uix-theme:
  uix-theme: my-uix-theme
  uix-more-info-context-yaml: |
    - anchor: "&{.parentNode.host._entry.platform='group'} ha-more-info-info $"
      entity_name:
        rules:
          - when:
              - request: default
              - request: [device, entity]
              - request: [device]
            use: [entity]
```

L’ancre limite la règle aux entités dont la plateforme de registre est `group`, à partir de l’entrée de registre du dialogue. Le chemin sélectionne ensuite l’élément d’information comme hôte du périmètre. Si les membres du groupe partagent un même nom d’entité, Home Assistant peut ne demander que le nom d’appareil ; cet exemple remplace donc aussi `[device]` par `[entity]`. Cela concerne les demandes de nom correspondantes dans tout le contenu d’information. Le titre du dialogue reste en dehors de ce contexte. Les noms d’affichage personnalisés sont conservés.

### Exemple pour une vue

Une vue peut utiliser la cible `view` pour masquer les noms d’appareil répétés dans ses cartes. Une demande de nom d’appareil et d’entité renvoie alors uniquement le nom d’entité.

```yaml
my-uix-theme:
  uix-theme: my-uix-theme
  uix-view-context-yaml: |
    - anchor: "&hui-view"
      entity_name:
        rules:
          - when:
              request: [device, entity]
            use: [entity]
```

Une carte peut définir une exception plus précise avec `uix.context` lorsqu’une entité a besoin de son nom d’appareil.

### Exemple pour une carte

Une carte peut utiliser la cible `card` pour masquer les noms d’appareil répétés dans ses lignes. Une demande de nom d’appareil et d’entité renvoie alors uniquement le nom d’entité. Ici, seules les cartes d’entités portant la classe UIX `type-entities` correspondent.

```yaml
  uix-card-context-yaml: |
    - anchor: "&.type-entities"
      entity_name:
        rules:
          - when:
              - request: default
              - request: [device, entity]
            use: [entity]
```

### Exemple de configuration directe d’une carte

Vous pouvez ajouter un contexte directement à une carte.

```yaml
uix:
  context:
    entity_name:
      rules:
        - when:
            - request: default
            - request:
                - device
                - entity
          use:
            - entity
```

### Règles

`when.request` vaut `default` ou contient la liste exacte des composants demandés. `when` peut regrouper plusieurs demandes dans une liste lorsqu’elles partagent le même résultat. `use` accepte la même forme abrégée sous forme de liste. Les valeurs autorisées sont `floor`, `area`, `parent_device`, `device` et `entity`.

```yaml
entity_name:
  rules:
    - when:
        - request: default
        - request: [device, entity]
      use: [entity]
```

Cet exemple utilise le nom d’entité pour une demande par défaut comme pour une demande de nom d’appareil et d’entité.

```yaml
entity_name:
  rules:
    - when:
        request: [parent_device, device]
      use:
        - type: device
        - type: text
          text: "-"
        - type: entity
```

Home Assistant sépare normalement les composants du nom par des espaces. L’exemple produit donc `Device - Entity`. Pour contrôler précisément la ponctuation, utilisez la forme objet et définissez explicitement le séparateur.

```yaml
entity_name:
  rules:
    - when:
        request: [parent_device, device]
      use:
        items:
          - type: device
          - type: text
            text: " — "
          - type: entity
        options:
          separator: ""
```

### Configuration directe

Un élément qui accepte déjà `uix:` peut définir directement un contexte de nom d’entité.

```yaml
uix:
  context:
    entity_name:
      rules:
        - when:
            request: default
          use: [entity]
```

## Débogage

Sélectionnez un élément concerné dans l’inspecteur du navigateur, puis exécutez `uix_context($0)` dans la console. Le résultat affiche les contextes hérités et propose une fonction `format()` pour vérifier une demande de nom précise.

```js
uix_context($0).format("sensor.sun_next_dusk", [
  { type: "device" },
  { type: "entity" },
]);
```

Définissez `debug: true` pendant la configuration du contexte pour journaliser le contexte appliqué et la première correspondance pour chaque règle de nom d’entité.

```yaml
uix:
  context:
    debug: true
    entity_name:
      rules:
        - when:
            request: default
          use: [entity]
```
