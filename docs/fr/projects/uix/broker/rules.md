---
title: Règles
description: Faites correspondre les interactions d'UIX Broker avec les éléments, les données capturées et l'identité du navigateur.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/broker/rules.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.


# Règles

Chaque règle d'interaction doit correspondre avant que Broker exécute ses directives. Les règles utilisent l'ancre d'interaction par défaut, mais peuvent également spécifier une ancre de remplacement relative ou absolue.

Pour les interactions non `block`, UIX Broker réessaye une ancre de remplacement de règle manquante toutes les 50 ms pendant deux secondes maximum. Ceci est utile pour les interfaces, telles que les boîtes de dialogue, qui se montent après le déclenchement de leur événement initiateur.

## Règles des éléments hôtes

Les règles de chaîne compacte utilisent [le chemin d'accès de l'élément hôte UIX](../concepts/dom.md#selection-de-chemin-hote-element) correspondant à l'ancre d'interaction ou à une ancre de remplacement.

Les sélecteurs `Tag`, `class`, `id`, `attribute` et `property` sont pris en charge.

Les règles compactes correspondent à l'ancre d'interaction, permettant des définitions de règles concises sur une seule ligne.

La liste de règles ci-dessous correspond au moment où l'interaction s'ancre :

- est `ha-button.action-button[data-action]` ;
- a une propriété d'objet `config.entity` qui est égale à `light.example` ;
- a une propriété d'objet `controller` qui est présente mais `undefined` ; et
- n'a pas la propriété d'objet `uixBrokerGuard`.

```yaml
rules:
  - "ha-button.action-button[data-action]"
  - "{.config.entity=light.example}"
  - "{.controller=undefined}"
  - "{!.uixBrokerGuard}"
```

Utilisez le formulaire développé lorsqu'une règle doit inspecter un élément d'ancrage différent. Sa configuration `anchor` sélectionne l'élément à tester et son `match` applique le [chemin d'accès à l'élément hôte UIX](../concepts/dom.md#selection-de-chemin-hote-element) correspondant à cet élément sélectionné. Une règle `anchor` est relative à l'ancre d'interaction ; préfixez-le avec `&` pour un chemin `select_tree` racine absolue du document. Le formulaire `select_tree` étendu est également disponible et est toujours absolu par rapport à la racine du document.

```yaml
rules:
  # Relative rule anchor with a tag match
  - anchor: "$ ha-dialog"
    match: "ha-dialog"

  # Compact absolute rule anchor with a tag match
  - anchor: "&home-assistant $$ ha-automation-sidebar"
    match: "ha-automation-sidebar"

  # Long absolute rule anchor with a host-element object property match
  - anchor:
      select_tree: "home-assistant $$ ha-automation-sidebar"
    match: "{._yamlMode=false}"
```

::: tip
Les ancres de règle utilisent la même [syntaxe d'arbre de sélection](./interaction-anchors.md#ancres-d-arbre-de-selection) que les ancres de directive et sont réessayées pendant qu'une interaction non-`block` est en cours d'exécution.

:::
::: tip
Correspondance de propriété d'objet d'élément hôte `{.property=undefined}` correspond uniquement lorsque la propriété existe et que sa valeur est `undefined`. `{!.property}` correspond uniquement lorsque la propriété est absente.

:::
## Règles typées

Les règles typées ont une clé `type`. Les types pris en charge sont `browserid`, `user`, `user_is_admin`, `hash`, `search`, `captured` et `panel`.

### Identité du navigateur

La règle `browserid` correspond à un identifiant de navigateur [Browser Mod](https://github.com/thomasloven/hass-browser_mod). Utilisez la clé `id`, `browser_id` ou `value` pour l'identité de navigateur attendue.

```yaml
rules:
  - type: browserid
    id: kitchen-tablet
```

### Utilisateur de Home Assistant

::: info
Règles d'utilisation de Home Assistant disponibles dans la version 8.3.0-beta.1

:::
Utilisez `type: user` pour vérifier l'utilisateur Home Assistant connecté par son nom d'affichage (`hass.user.name`) ou son identifiant stable (`hass.user.id`). Le nom de connexion n'est pas disponible dans l'objet utilisateur du frontend et n'est pas pris en charge. Définissez soit `match`, soit `value`, avec les mêmes opérateurs que les [règles de données capturées](#regles-relatives-aux-donnees-capturees), y compris les jokers, expressions régulières et compositions booléennes.

```yaml
rules:
  # Matches a user named Darryn or whose id is Darryn.
  - type: user
    match: Darryn

  # Prefer the stable id when it is known.
  - type: user
    match: 9f1362c9e0a24d918c66d4fdcf12b001
```

Une comparaison positive peut correspondre au nom ou à l'identifiant. Une comparaison négative, notamment `not` ou `!=`, doit exclure les deux champs. Cet exemple accepte tous les utilisateurs sauf celui nommé `wall-panel` ou portant cet identifiant :

```yaml
rules:
  - type: user
    match:
      not: wall-panel
```

Utilisez `type: user_is_admin` pour correspondre au statut d'administrateur de l'utilisateur actuel.
Sans matcher, cela signifie « est un administrateur » ; réglez `match` ou `value` sur `false` pour
utilisateurs non-administrateurs. Il prend en charge les mêmes objets de correspondance avancés.

Utilisateur administrateur :

    rules:
      - type: user_is_admin

Utilisateur non-administrateur dont le nom ou l'identifiant commence par wall- :

    rules:
      - type: user
        match: wall-*
      - type: user_is_admin
        match: false

### Fragment d'URL du navigateur

Utilisez `type: hash` pour faire correspondre le fragment d'URL du navigateur. La valeur est la partie après `#`, donc aucun `path` n'est requis. `match` et `value` utilisent la même syntaxe et les mêmes opérateurs de correspondance que les [règles de données capturées](#regles-relatives-aux-donnees-capturees).

```yaml
rules:
  - type: hash
    match: settings
```

Cette règle empêche l'exécution des directives de l'interaction à moins que l'URL actuelle ne se termine par `#settings`.

### Paramètres de recherche du navigateur

Utilisez `type: search` pour faire correspondre un paramètre de recherche d'URL nommé. Définissez `path` sur le nom du paramètre. `match` et `value` utilisent la même syntaxe et les mêmes opérateurs de correspondance que les [règles de données capturées](#regles-relatives-aux-donnees-capturees).

```yaml
rules:
  - type: search
    path: entity_id
    match: "light.kitchen*"
```

Cette règle empêche l'exécution des directives de l'interaction à moins que l'URL n'ait un paramètre `?entity_id=` correspondant. Utilisez `exists: false` pour effectuer une correspondance lorsque le paramètre nommé est absent.

## Règles relatives aux données capturées

Utilisez `type: captured` pour faire correspondre les données collectées à partir de l'événement initiateur. `path` est un chemin de chaînage facultatif séparé par des points relatif aux données capturées ; ne le démarrez pas avec `@captured`. Les index de tableau peuvent utiliser la notation par points (`items.0`) ou par parenthèses (`items[0]`). Utilisez des touches entre crochets lorsqu'une propriété contient des signes de ponctuation, par exemple `settings['icon-color']`.

Pour les interactions avec le navigateur et les raccourcis, les données capturées commencent au niveau `detail` de l'événement DOM. Pour les interactions avec le serveur, les données d'événement Home Assistant se trouvent sous `data`. Les index de tableau sont pris en charge.

```yaml
rules:
  - type: captured
    path: data.new_state.state
    match:
      operator: ">="
      value: 20
```

Les valeurs de correspondance simples prennent en charge les valeurs exactes, les caractères génériques, les expressions régulières et les comparaisons numériques :

```yaml
rules:
  - type: captured
    path: button
    match: "save*"
  - type: captured
    path: room
    match: "/^kitchen/i"
  - type: captured
    path: count
    match: ">= 20"
```

### Correspondance avancée

Un objet matcher prend en charge les compositions `operator`, `value` (ou `match`), `ignore_case`, `exists` et les compositions imbriquées `and`, `or` et `not`.

Les opérateurs pris en charge sont `>`, `<`, `=`, `<=`, `>=`, `==`, `!=`, `contains`, `starts_with`, `ends_with` et `is_undefined`.

```yaml
rules:
  - type: captured
    path: button
    match:
      or:
        - "save*"
        - "/^submit$/i"
  - type: captured
    path: count
    match:
      and:
        - "> 0"
        - "<= 10"
  - type: captured
    path: data.value
    match:
      operator: is_undefined
      exists: true
```

`is_undefined` avec `exists: true` distingue une propriété actuelle dont la valeur est `undefined` d'un chemin manquant. Utilisez `exists: false` pour faire correspondre explicitement un chemin manquant.

### Formulaire compact de données capturées

Pour les configurations compactes, mappez un ou plusieurs chemins capturés directement dans une règle d'objet. Chaque entrée doit correspondre. Le préfixe `@captured` est conservé uniquement sous cette forme compacte. À partir de UIX `8.4.0-beta.9`, les [règles de directive](./directives#regles-de-la-directive) peuvent également utiliser `@<directive-id>` pour vérifier un résultat d’une directive `template` ou `javascript` précédente. Cette référence aux résultats n’est pas disponible dans les règles d’interaction.

```yaml
rules:
  - "@captured.user.role": admin
    "@captured.enabled": true
```

## Règles du panel

Utilisez `type: panel` pour faire correspondre l'objet du panneau UIX actuel. UIX Broker obtient cet objet de manière asynchrone ; il contient les mêmes champs `panel` disponibles pour [modèles](../using/templates.md), tels que `fullUrlPath`, `panelUrlPath`, `viewUrlPath` et `panelComponentName`.

`path` (ou son alias `property`) est un chemin de chaînage facultatif séparé par des points par rapport à cet objet panneau. `match` et `value` utilisent exactement la même syntaxe et les mêmes opérateurs de correspondance que les [règles de données capturées](#regles-relatives-aux-donnees-capturees), y compris les caractères génériques, les expressions régulières, les comparaisons numériques, `exists` et la composition `and`/`or`/`not`.

```yaml
rules:
  - type: panel
    path: fullUrlPath
    match: "lovelace/kitchen*"
  - type: panel
    path: fullUrlPath
    match:
      operator: contains
      value: automation/edit
  - type: panel
    path: panelComponentName
    match:
      operator: "="
      value: lovelace
```

::: warning
L'état du panneau est asynchrone. Une interaction comportant une règle de panneau dans ses `rules` au niveau de l'interaction ne peut pas utiliser `block`, car le blocage doit se terminer dans la pile d'appels synchrones de l'événement. Broker ignore ces interactions et journalise un avertissement. Les directives ultérieures autres que `block` peuvent avoir leurs propres règles de panneau : celles-ci conditionnent uniquement ces directives après le blocage de l'événement.
:::

## Exemples complémentaires de la référence allemande {#german-reference-examples}

:::: details Afficher les configurations complémentaires
Ces configurations complètent la référence traduite ci-dessus. Elles reprennent les exemples techniques de la [page allemande](/projects/uix/broker/rules). Les clés, expressions, valeurs et textes de démonstration sont conservés tels quels ; remplacez les entités par les vôtres. Les limites de version indiquées dans la référence restent applicables.

### 1. Règles de l’élément hôte {#reference-example-1}

```yaml
rules:
  - anchor: "$ ha-dialog"
    match: "ha-dialog"

  - anchor: "&home-assistant $$ ha-automation-sidebar"
    match: "ha-automation-sidebar"

  - anchor:
      select_tree: "home-assistant $$ ha-automation-sidebar"
    match: "{._yamlMode=false}"
```

### 2. Utilisateurs Home Assistant {#reference-example-2}

```yaml
rules:
  - type: user
    match: Darryn
  # Wenn bekannt, vorzugsweise die stabile ID verwenden:
  - type: user
    match: 9f1362c9e0a24d918c66d4fdcf12b001
```

### 3. Utilisateurs Home Assistant {#reference-example-3}

```yaml
rules:
  - type: user_is_admin
```

### 4. Utilisateurs Home Assistant {#reference-example-4}

```yaml
rules:
  - type: user
    match: wall-*
  - type: user_is_admin
    match: false
```

::::
