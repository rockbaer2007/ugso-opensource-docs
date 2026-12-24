---
title: Directives
description: "Appliquer des opérations déclaratives UIX Broker à un élément sélectionné."
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/cd575278a135f228e2974b498233967023137d17/docs/source/broker/directives.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 24/12/2026. Base stable **10.0.0**, aperçu **10.1.0-beta.8** explicitement indiqué. Home Assistant **2026.12.0** minimum.

# Directives

Les directives s'exécutent une par une après que toutes les règles de l'interaction correspondent. Chaque directive effectue une opération configurée, en utilisant l'ancre d'interaction par défaut ou une ancre de directive explicitement sélectionnée si elle est prise en charge. À l'exception de `block`, une directive peut également avoir son propre `rules` ; la directive ne s'exécute que lorsque toutes correspondent, sinon Broker l'ignore et passe à la directive suivante.

- [Block](#bloquer) — empêche l'action et la propagation par défaut de l'événement initiateur du navigateur.
- [Property](#propriete) — définit ou efface une propriété d'objet JavaScript.
- [Event](#evenement) — envoie un `CustomEvent`.
- [Call](#appeler) — invoque une méthode d'élément.
- [Button](#bouton) — insérez un bouton interactif Home Assistant.
- [Badge](#badge) — insérer ou positionner un badge de texte/icône.
- [Texte](#text-content) — ajouter du texte après l’ancre.
- [Verrou](#lock) — protéger l’élément par une superposition.
- [Gestionnaire d’actions](#action-handler) — attacher les actions HA à l’ancre.
- [Icône de vignette](#icone-de-tuile) — insérez une icône de vignette interactive Home Assistant.
- [Action](#action) — exécutez une action Home Assistant, frontend ou UIX.
- [Template](#modele) — affiche un modèle Jinja2 une fois et enregistre son résultat.
- [JavaScript](#javascript) — évalue JavaScript de manière synchrone et enregistre sa valeur de retour.
- [Wait](#attendez) — retarde la prochaine directive.

## Règles de la directive

Ajoutez `rules` à n'importe quelle directive sauf `block` pour conditionner uniquement cette directive. La syntaxe correspond aux [règles d'interaction](./rules). Pour `property`, `event`, `call`, `action-handler`, `button`, `badge`, `text-content`, `tile-icon`, `tooltip` et `lock`, les règles d'élément hôte inspectent par défaut l'ancre de directive résolue. Pour `action`, `template`, `javascript` et `wait`, elles inspectent l'ancre d'interaction. Une directive `event` ciblant `window` ou `document` utilise aussi l'ancre d'interaction pour ces règles. L'`anchor` propre à une règle reste relatif à cette ancre par défaut ou peut être absolu.

Les règles compactes de directive peuvent vérifier un résultat enregistré par une directive `template` ou `javascript` précédente.

Utilisez son `id` avec le préfixe `@`, éventuellement suivi d’un chemin en notation pointée ou entre crochets. Cette syntaxe est réservée aux règles de directive : les règles d’interaction sont évaluées avant les directives et ne peuvent donc pas accéder à leurs résultats.

```yaml
- type: javascript
  id: permission
  code: |
    return { allowed: hass.user.is_admin };
- type: button
  rules:
    - "@permission.allowed": true
  icon: mdi:shield-check
```

```yaml
directives:
  - type: property
    set: config.mode
    value: advanced
  - type: call
    method: openAdvancedEditor
    rules:
      - type: captured
        path: allow_advanced
        match: true
```

Les règles `panel` obtiennent l'état actuel du panneau lorsqu'il est nécessaire pour la première fois, puis le réutilisent pendant le reste de l'interaction. Si l'interaction possède elle-même une règle de panneau, les règles de directive réutilisent cet état. Une règle de panneau au niveau d'une directive permet d'exécuter une directive antérieure indépendamment du panneau et une directive ultérieure seulement si le panneau correspond.

`block` n'accepte pas les règles de directive. Placez sa condition dans le `rules` de l'interaction afin que l'événement soit bloqué de manière synchrone uniquement lorsque l'interaction complète correspond.

<span id="block"></span>

## Bloquer

`block` appelle `preventDefault()` et `stopImmediatePropagation()` sur l'événement de navigateur initiateur.

```yaml
- type: block
```

Il est disponible uniquement dans les domaines `browser` et `shortcut`. L'ancre d'interaction et les ancres de règle d'élément hôte doivent être résolues de manière synchrone ; si une ancre `select_tree` requise n'est pas déjà présente, UIX Broker ignore l'interaction complète. Une directive `block` est appliquée avant que les directives restantes ne soient traitées, même lorsqu'elle apparaît plus tard dans la liste.

## Ancres de directive

Les directives `property`, `event`, `call`, `action-handler`, `button`, `badge`, `text-content`, `tile-icon`, `tooltip` et `lock` utilisent l'ancre d'interaction par défaut. Chacun peut remplacer cette valeur par défaut avec sa propre configuration `anchor`. Une chaîne nue est relative à l'ancre d'interaction, une chaîne commençant par `&` est un chemin `select_tree` de racine de document absolu compact et `{ select_tree: ... }` est la forme absolue longue équivalente.

```yaml
directives:
  - type: property
    anchor: "$ ha-dialog"
    set: withoutHeader
    value: true
  - type: event
    anchor: "&home-assistant $$ ha-automation-sidebar"
    name: broker-sidebar-event
  - type: call
    anchor:
      select_tree: "home-assistant $ ha-more-info-dialog"
    method: closeDialog
```

Utilisez l'assistant de console `uix_broker_path($0)` dans la console du navigateur pour rechercher un chemin d'ancrage de directive relatif.

Voir [Interaction Anchors](./interaction-anchors.md#ancres-dans-les-regles-et-directives) pour les formats de sélection.

Voir [Recherche de chemins dans la console du navigateur](./interaction-anchors.md#rechercher-des-chemins-dans-la-console-du-navigateur) pour plus d'informations sur les aides de console disponibles.

## Propriété

La directive `property` modifie l'objet JavaScript de l'ancre sélectionnée. `set` prend un chemin de propriété séparé par des points, crée tous les niveaux d'objet simple intermédiaires manquants et attribue la valeur à la propriété finale. `clear` emprunte le même type de chemin et supprime uniquement la propriété finale ; il ne supprime pas ses objets parents.

```yaml
- type: property
  set: config.heading
  value: New title
- type: property
  clear: config.icon
```

Les valeurs peuvent faire référence à des données capturées ou à un résultat `template` ou `javascript` précédent. `@captured` résout l'objet de données capturées complet, tandis que `@captured.path` résout la valeur sur ce chemin séparé par des points. Les index de tableau peuvent utiliser la notation par points (`items.0`) ou par crochets (`items[0]`) ; utilisez une clé entre crochets entre guillemets pour les propriétés d'objet contenant des signes de ponctuation, telles que `settings['icon-color']`. La référence est remplacée avant que la propriété ne soit définie et doit être citée en YAML car elle commence par `@`.

```yaml
- type: property
  set: config.entity
  value: "@captured.entity_id"
```

Les directives `template` et `javascript` sauvegardent leur valeur sous leur `id`. Une directive ultérieure peut utiliser `@id` ou une propriété telle que `@id.path` ; la valeur conserve son type d'origine, y compris les objets et les tableaux. Les références occupent une valeur YAML complète — Broker ne les interpole pas dans une chaîne plus longue.

## Événement

`event` envoie un `CustomEvent`. Son `target` est par défaut `anchor`, ce qui signifie l'ancre de directive sélectionnée (ou l'ancre d'interaction lorsqu'aucune ancre de directive n'est définie). Définissez `target: window` ou `target: document` pour qu'il soit distribué globalement ; ces cibles n'utilisent ni ne résolvent d'ancre de directive spécifique à un événement. `bubbles` et `composed` sont par défaut `false`, correspondant à l'API DOM.

```yaml
- type: event
  name: broker-demo-event
  bubbles: true
  composed: true
  data:
    entity: light.bed_light
```

```yaml
- type: event
  target: window
  name: broker-window-event
  data:
    source: uixBroker
- type: event
  target: document
  name: broker-document-event
```

Définissez `capture_data: true` pour copier les données d'événement capturées dans un événement modifié. Le `detail` de l'événement sortant commence par les données capturées de l'interaction initiatrice, puis superpose superficiellement les valeurs de l'objet `data` de cette directive. L'option `capture_data` est disponible uniquement pour la directive `event`.

```yaml
- type: event
  name: broker-forwarded-event
  capture_data: true
  data:
    source: uixBroker
```

Définissez `capture_data: deep` lorsque les objets simples imbriqués doivent être fusionnés à la place. La directive `data` l'emporte pour les valeurs contradictoires ; les tableaux et les objets non simples sont remplacés en tant que valeurs complètes. Cela laisse `capture_data: true` inchangé.

```yaml
- type: event
  name: broker-forwarded-event
  capture_data: deep
  data:
    params:
      source: uixBroker
```

## Appeler

`call` invoque une méthode sur l'ancre sélectionnée. `method` accepte un chemin de méthode sécurisé séparé par des points et préserve la liaison `this` de l'objet méthode. `args`, lorsqu'il est fourni, doit être un tableau et prend en charge la substitution des données capturées.

```yaml
- type: call
  method: focus
- type: call
  method: setSelectionRange
  args: [0, 5]
```

## Bouton

`button` insère un Home Assistant `ha-button` à côté de l'ancre de directive. Il utilise la même configuration de bouton et la même gestion des actions que le [bouton Forge spark](../forge/sparks/button.md). Le bouton est inséré par défaut après l'ancre de la directive.

Utilisez `after` ou `before` pour sélectionner un autre élément de référence. Ces chemins sont relatifs à l'ancre de directive résolue et prennent en charge la syntaxe UIX `select_tree` habituelle. Le bouton est toujours inséré en tant que frère de l’élément de référence correspondant.

```yaml
- type: button
  label: Toggle
  entity: light.living_room
  tap_action:
    action: toggle
```

```yaml
- type: button
  anchor: "$ ha-dialog"
  before: "div.header"
  label: Toggle
  entity: light.living_room
  tap_action:
    action: toggle
```

Utilisez `style` pour un mappage plat des noms et valeurs des propriétés CSS. Les propriétés sont définies en ligne sur le `ha-button` généré, ce qui est utile pour les dimensions et l'espacement des boutons qui ne peuvent pas être stylisés à partir de la configuration du tableau de bord.

```yaml
- type: button
  anchor: "$ div.menu div.title"
  icon: mdi:hammer
  color: red
  size: s
  tap_action:
    action: navigate
    navigation_path: /config/tools
  style:
    "--ha-button-box-shadow": rgba(0, 0, 0, 0.1) 0px 4px 12px
    "--ha-icon-button-size": 32px
```

Utilisez `uix` pour le style UIX, y compris les styles à l’intérieur de la racine fantôme du bouton. Son type UIX est `uix-broker-button` et les paramètres de bouton résolus sont disponibles sous la forme `config` dans les modèles UIX ; les résultats des directives `template` ou `javascript` précédentes sont disponibles dans `directive`.

::: info
Style UIX `button` disponible dans la version 8.3.0-beta.3

:::
```yaml
- type: button
  entity: light.living_room
  label: Toggle
  uix:
    style: |
      :host {
        --uix-button-margin: {{ '6px' if is_state(config.entity, 'on') else '0px' }};
      }
```

| Clé | Type | Par défaut | Description |
| --- | --- | --- | --- |
| `after` | `string` | ancre directive | Sélecteur relatif pour l'élément de référence. Le bouton est inséré après. |
| `before` | `string` | — | Sélecteur relatif pour l'élément de référence. Le bouton est inséré avant lui. |
| `entity` | `string` | — | ID d'entité utilisé par les actions basées sur l'entité. |
| `icon` | `string` | — | Icône MDI placée dans la fente pour étiquette du bouton. Il est prioritaire sur `label`. |
| `color` | `string` | — | Couleur de l’icône pour un bouton contenant uniquement une icône. |
| `label` | `string` | `""` | Etiquette du bouton. |
| `start_icon` / `end_icon` | `string` | — | Icône MDI avant ou après l'étiquette. |
| `variant` | `string` | Par défaut de Home Assistant | `brand`, `neutral`, `danger`, `warning` ou `success`. Les boutons contenant uniquement des icônes sont par défaut `neutral`. |
| `appearance` | `string` | Par défaut de Home Assistant | `accent`, `filled`, `outlined` ou `plain`. Les boutons contenant uniquement des icônes sont par défaut `plain`. |
| `size` | `string` | — | `s` (petit) ou `m` (moyen). |
| `style` | objet | — | Carte plate des noms de propriétés CSS et des valeurs de chaîne ou numériques, définie en ligne sur `ha-button`. |
| `uix` | objet | — | Configuration UIX appliquée au bouton généré en tant que type `uix-broker-button`. |
| `tap_action` / `hold_action` / `double_tap_action` | actions | — | Action Home Assistant à exécuter à partir du bouton. |

::: note
- Définissez au maximum un des `after` et `before`.
- Les clics sur les boutons sont isolés du propre gestionnaire d'action de l'élément de référence.
- Les événements de pointeur, de souris, de toucher et de clic s'arrêtent au bouton généré. Cela empêche l'ondulation ou le gestionnaire d'action d'un élément conteneur de réagir tout en conservant l'action et l'ondulation du bouton.
- La même variable CSS `--uix-button-margin` que l'étincelle du bouton Forge s'applique. La marge par défaut est `-6px` pour un bouton étiqueté et `0px` pour un bouton contenant uniquement une icône.
- D'autres variables CSS applicables à l'étincelle du bouton Forge s'appliquent également.

:::
## Icône de tuile

::: info
Directive `tile-icon` disponible en 8.3.0-beta.3


:::
`tile-icon` insère un Home Assistant `ha-tile-icon` à côté de l'ancre directive. Il utilise le même rendu d'icône et la même gestion des actions que [Forge Tile-icon spark](../forge/sparks/tile-icon.md). L'icône de vignette est insérée par défaut après l'ancre de la directive.

Utilisez `after` ou `before` pour sélectionner un autre élément de référence. Ces chemins sont relatifs à l'ancre de directive résolue et prennent en charge la syntaxe UIX `select_tree` habituelle. L'icône de tuile est insérée en tant que frère de l'élément de référence correspondant.

```yaml
- type: tile-icon
  entity: light.living_room
  tap_action:
    action: toggle
```

```yaml
- type: tile-icon
  anchor: "$ ha-dialog"
  before: "div.header"
  entity: light.living_room
  icon: mdi:star
  color: orange
  tap_action:
    action: more-info
```

Utilisez `style` pour un mappage plat des noms et valeurs des propriétés CSS. Les propriétés sont définies en ligne sur le `ha-tile-icon` généré, ce qui est utile pour positionner et dimensionner l'icône là où le style du tableau de bord ne peut pas l'atteindre.

```yaml
- type: tile-icon
  entity: light.living_room
  style:
    margin-inline-start: 8px
    "--tile-icon-size": 28px
    z-index: 1
```

Utilisez `uix` pour le style UIX, y compris les styles à l’intérieur de la racine fantôme de l’icône de vignette. Son type UIX est `broker-tile-icon`, et les paramètres d'icône de tuile résolus sont disponibles en tant que `config` dans les modèles UIX ; les résultats des directives précédentes sont disponibles dans `directive`.

```yaml
- type: tile-icon
  entity: light.living_room
  uix:
    style: |
      :host {
        --tile-icon-size: {{ '32px' if is_state(config.entity, 'on') else '24px' }};
      }
```

| Clé | Type | Par défaut | Description |
| --- | --- | --- | --- |
| `after` | `string` | ancre directive | Sélecteur relatif pour l'élément de référence. L'icône de tuile est insérée après. |
| `before` | `string` | — | Sélecteur relatif pour l'élément de référence. L'icône de tuile est insérée devant elle. |
| `entity` | `string` | — | Entité dont l'icône d'état est rendue. Il fournit l'action d'appui par défaut : `toggle` pour les entités basculables, sinon `none`. |
| `icon` | `string` | — | Icône MDI. Avec `entity`, il remplace l'icône d'état normal de l'entité. |
| `icon_path` | `string` | — | Chemin SVG transmis à `ha-tile-icon` sous le nom `iconPath`. |
| `image_url` | `string` | — | URL de l'image transmise à `ha-tile-icon` sous le nom `imageUrl`. |
| `color` | Couleur CSS | — | Couleur de l’icône de tuile. Avec `entity`, ceci est appliqué pendant que l'entité est active. |
| `style` | objet | — | Carte plate des noms de propriétés CSS et des valeurs de chaîne ou numériques, définie en ligne sur `ha-tile-icon`. |
| `uix` | objet | — | Configuration UIX appliquée à l'icône de vignette générée en tant que type `broker-tile-icon`. |
| `tap_action` / `hold_action` / `double_tap_action` | actions | — | Action Home Assistant à exécuter à partir de l’icône de la vignette. |

::: note
- Définissez au plus un des `after` et `before`.
- Fournissez une source d'icônes avec `icon`, `icon_path`, `image_url` ou `entity`.
- Les icônes de vignettes basées sur les entités sont mises à jour lorsque l'état de Home Assistant est mis à jour.
- Les événements de pointeur, de souris, de toucher et de clic s'arrêtent à l'icône générée. Cela empêche l'ondulation ou le gestionnaire d'action d'un élément conteneur de réagir tout en conservant l'action et l'ondulation de l'icône de tuile.
- Broker ajoute l'attribut `data-uix-broker-tile-icon` à chaque icône de tuile générée, afin qu'il puisse être sélectionné à partir du style UIX.

:::
## Info-bulle {#tooltip}

`tooltip` place une info-bulle Home Assistant `wa-tooltip` à côté de la cible sélectionnée. Ses options et variables CSS correspondent au [spark Info-bulle de Forge](../forge/sparks/tooltip). Par défaut, `for` désigne l'ancre de directive résolue ; un sélecteur est relatif à cette ancre et utilise la syntaxe UIX `select_tree`. La cible doit être un élément, pas un shadow root terminal.

```yaml
- type: tooltip
  content: Open the living-room light controls
  placement: bottom
```

Avec `for: previous`, l'info-bulle est associée au dernier élément produit par une directive antérieure de la même interaction. Cela fonctionne avec `button`, `badge`, `text-content`, `tile-icon` et `lock` (qui produit la superposition de verrouillage). Les directives qui ne produisent pas d'élément laissent cette référence inchangée.

```yaml
- type: button
  icon: mdi:lightbulb
  tap_action:
    action: toggle
- type: tooltip
  for: previous
  content: Toggle the light
  placement: bottom
```

```yaml
- type: tooltip
  for: "$ ha-dialog ha-icon-button"
  content: Close
  without_arrow: true
```

Utilisez `style` pour un objet plat de propriétés CSS, notamment pour définir les variables `--uix-tooltip-*` directement sur l'info-bulle créée.

```yaml
- type: tooltip
  for: previous
  content: Toggle the light
  style:
    "--uix-tooltip-background-color": var(--primary-color)
    "--uix-tooltip-content-color": white
    "--uix-tooltip-max-width": 24ch
```

`trigger` accepte les modes Web Awesome `hover`, `focus`, `click` et `manual`, séparés par des espaces. Avec `hover`, l'info-bulle reste ouverte lorsque le pointeur passe de la cible à son contenu, permettant de faire défiler un contenu limité en hauteur. `manual` n'active rien automatiquement ; `open` définit l'état à l'exécution de la directive.

```yaml
- type: tooltip
  for: previous
  trigger: manual
  open: true
  content: This tooltip is opened by the directive
```

| Clé | Type | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `for` | string | Ancre de directive | Sélecteur cible, ou `previous` pour le dernier élément produit. |
| `content` | string ou number | `""` | Contenu HTML de l'info-bulle. Les nombres sont affichés comme texte. |
| `placement` | string | `"top"` | `top`, `top-start`, `top-end`, `bottom`, `bottom-start`, `bottom-end`, `left`, `left-start`, `left-end`, `right`, `right-start` ou `right-end`. |
| `distance` | number | `8` | Espace en pixels entre l'info-bulle et la cible. |
| `skidding` | number | `0` | Décalage en pixels le long de l'axe de la cible. |
| `show_delay` | number | `150` | Délai d'affichage en millisecondes. |
| `hide_delay` | number | `150` | Délai de masquage en millisecondes. |
| `trigger` | string | `"hover focus"` | Modes séparés par des espaces : `hover`, `focus`, `click`, `manual`. |
| `open` | boolean | `false` | État ouvert à l'exécution de la directive, notamment avec `trigger: manual`. |
| `without_arrow` | boolean | `false` | Masque la flèche directionnelle. |
| `style` | object | — | Objet plat de propriétés CSS et de valeurs chaîne ou nombre, appliqué directement à `wa-tooltip`. |

L'info-bulle est insérée comme élément frère de sa cible. Définissez les variables CSS `--uix-tooltip-*` sur le parent de la cible ou un ancêtre pour la personnaliser ; consultez la [référence du spark Info-bulle](../forge/sparks/tooltip).

## Verrou {#lock}

La directive recouvre l’ancre avec un verrou du frontend ou sécurisé. Définissez d’abord `household` dans les [verrous sécurisés](../forge/sparks/lock.md#define-secure-locks).

```yaml
- type: lock
  action: tap
  duration: 5s
  entity: light.living_room
  unlocked_action:
    action: toggle
  secure_locks: household
```

La cible par défaut est l’ancre de la directive. `for` sélectionne un descendant, `for: previous` l’élément créé juste avant ; `anchor` change la racine de sélection.

```yaml
- type: button
  icon: mdi:account
- type: lock
  for: previous
  secure_locks: household
```

`locks`, `secure_locks`, `permissive`, `code_dialog`, `action`, `duration`, `icon_locked`, `icon_unlocked`, `icon_locked_color`, `icon_unlocked_color`, `icon_position` et `icon_size` suivent le [Spark Lock](../forge/sparks/lock.md). Ne configurez pas les deux types de verrous ensemble. Les verrous sécurisés acceptent `retry_action` et `failed_action` sur le backend ; voir les [tentatives incorrectes](../forge/sparks/lock.md#retry-actions).

`unlocked_action` est facultatif. Les actions HA ordinaires utilisent `entity` ; `element_tap`, `element_hold` et `element_double_tap` déclenchent l’action correspondante de la configuration de l’élément si elle existe. Le verrou ne remplace pas les autorisations HA.

`uix` personnalise la superposition avec le type UIX `uix-broker-lock`. `config` contient la configuration résolue de la directive.

```yaml
- type: lock
  style:
    "--uix-lock-background": rgba(0, 0, 0, 0.25)
    "--uix-lock-icon-size": 20px
    z-index: 2
```

## Gestionnaire d’actions {#action-handler}

`action-handler` attache le gestionnaire HA normal à l’ancre. Il accepte `tap_action`, `hold_action` et `double_tap_action` et les transmet comme événements `hass-action`. Broker prend possession de chaque type d’action configuré : son événement `action` n’atteint pas les autres écouteurs de l’ancre ou de ses ancêtres. Cela remplace le comportement existant, sans combiner les actions. Omettre un type ou définir `action: none` le laisse intact.

```yaml
- type: action-handler
  anchor: "$ div.menu div.title"
  cursor: default
  entity: light.living_room
  tap_action:
    action: toggle
  hold_action:
    action: more-info
  double_tap_action:
    action: navigate
    navigation_path: /dashboard-lights
```

`entity` fournit l’ID pour les actions telles que `toggle` et `more-info`. `cursor` ne concerne que cette ancre et vaut `pointer` par défaut ; d’autres valeurs CSS comme `default` ou `auto` sont possibles.

## Badge {#badge}

`badge` insère un `uix-badge`. Sans `after`/`before`, l’ancre de directive sert de référence ; sinon les sélecteurs UIX sont relatifs à celle-ci. `for: previous` reprend l’élément créé immédiatement avant et ne peut pas être combiné avec `after` ou `before`.

```yaml
- type: button
  label: Salon
  end_icon: mdi:lightbulb-fluorescent-tube-outline
  tap_action:
    action: toggle
- type: badge
  for: previous
  content: 3
  variant: danger
  pill: true
```

`content` est du texte ou un nombre, jamais du HTML. `variant` accepte `brand` (défaut), `neutral`, `success`, `warning`, `danger` ; `appearance` accepte `accent` (défaut), `filled`, `outlined`, `filled-outlined`. `pill` vaut `false` par défaut ; `attention` accepte `none` (défaut), `pulse`, `bounce`. `start_icon` et `end_icon` ajoutent des icônes MDI. `style` est une table CSS plate ; `uix` applique les styles au type `uix-broker-badge`.

Seuls `ha-button` et `ha-tile-icon` reçoivent automatiquement le badge directement, en `top-end` par défaut. Un wrapper de bouton UIX est reconnu comme son `ha-button` interne. Sur les autres cibles, sans `placement`, le badge est un frère normal. Avec `placement`, il est positionné sur le **parent**, sans mesurer ni modifier la cible ; cela convient surtout à une cible remplissant son parent.

`placement` accepte `top`, `bottom`, `left`, `right` et leurs variantes `-start`/`-end`. Le placement utilise `--ha-font-size-xs` et un padding `0.25em 0.5em`. Les [variables CSS du badge](../forge/sparks/badge#variables-css) s’appliquent aussi ; `--uix-badge-offset-x` et `--uix-badge-offset-y` déplacent vers la droite/le bas si positifs. Définir au maximum l’un de `after` et `before`.

## Texte {#text-content}

`text-content` insère un `<span>` réutilisé, marqué `data-uix-broker-text-content`, immédiatement après l’ancre. `content` est une chaîne ou un nombre, vide par défaut ; les données capturées et résultats Template/JavaScript antérieurs sont acceptés. Le contenu est toujours du texte, jamais du HTML. `style` applique des propriétés CSS plates avec valeurs textuelles ou numériques.

```yaml
- type: text-content
  content: Sécurisé
  style:
    display: block
    font-size: var(--ha-font-size-s)
    color: var(--success-color)
- type: tooltip
  for: previous
  content: Toutes les zones d’alarme sont sécurisées
```

Pour un slot nommé, choisir le vrai élément `<slot>` ou un élément du Light DOM déjà affecté à ce slot. Dans ce dernier cas, UIX copie son attribut `slot` au span. La directive n’a pas d’option `slot` propre.

## Action

`action` exécute un appel de service Home Assistant, une action frontale standard ou l'une des actions spécifiques à UIX Broker.

```yaml
- type: action
  action: light.turn_on
  target:
    entity_id: light.example

- type: action
  action: fire-dom-event
  uix:
    action: toast
    data:
      message: Done
```

### Action JavaScript {#javascript-action}

`action: javascript` est une action de courtier UIX. Mettez le code dans `data.code`. UIX Broker transmet automatiquement `hass`, `anchor`, `event` et `captured` en tant que variables. `hass` est l'objet Home Assistant actif, `anchor` est l'élément DOM d'ancrage d'interaction résolu, `event` est l'événement initiateur et `captured` est les données capturées de l'interaction.

```yaml
- type: action
  action: javascript
  data:
    code: |
      console.log(anchor, event, captured)
```

Utilisez JavaScript uniquement à partir de configurations UIX fiables.

## Modèle

`template` rend un modèle Home Assistant Jinja2 une seule fois. Son résultat textuel est stocké sous `id` pour les autres directives de cette interaction. Home Assistant peut d’abord interpréter le résultat comme un nombre, un booléen ou une valeur structurée avant que UIX le reconvertisse en texte ; par exemple, `1.00` devient `1`. Ajoutez un préfixe textuel si le format numérique exact est important.

Chaque rendu non mis en cache est un aller-retour vers le serveur Home Assistant. Évitez de l'utiliser sur des interactions qui peuvent s'exécuter fréquemment. Définissez `cache` sur un nombre positif de millisecondes lorsqu'une valeur légèrement obsolète est acceptable :

```yaml
- type: template
  id: example
  cache: 5000
  template: "{{ states('sensor.example') }}"
```

Le cache est conservé dans le navigateur et partagé par les directives de modèle en utilisant le même texte de modèle et les mêmes résultats de directive précédente. Une valeur mise en cache est utilisée uniquement lorsque son âge est inférieur à la durée `cache` de la directive ; `cache: 0` (ou l'absence de `cache`) impose toujours un nouveau rendu. Le cache stocke uniquement les résultats réussis, est effacé lors du rechargement de la configuration du Broker et n'observe pas les modifications de modèle pendant la période de cache. Lorsque `cache` est activé, les résultats des directives précédentes doivent être sérialisables en JSON car ils font partie de la clé de cache ; les objets circulaires ne peuvent pas être mis en cache.

```yaml
- type: template
  id: log_provider_url
  template: "/config/logs?provider={{ states('input_select.log_provider') }}"
- type: button
  after: "&home-assistant $ home-assistant-main $ ha-config-system-navigation $ ha-config-navigation-list $ ha-list-item-button:nth-of-type(4) $ a#item div.content"
  icon: mdi:open-in-new
  color: var(--primary-color)
  tap_action:
    action: url
    url_path: "@log_provider_url"
```

`id` doit commencer par une lettre ou un trait de soulignement et peut ensuite contenir des lettres, des chiffres, des traits de soulignement et des traits d'union. Le nom `captured` est réservé aux données d'événement `@captured` et ne peut pas être utilisé comme identifiant. Utilisez des chemins de tableau de points ou de crochets pour sélectionner un objet ou une valeur de tableau enregistré, tout comme pour `@captured`. Les clés de support citées fonctionnent également, par exemple `@config_path['icon-color']` ou `@config_path["icon-color"]`.

Les modèles reçoivent les résultats des directives antérieures dans la variable `directive` de niveau supérieur. Par exemple, une directive antérieure avec `id: provider` est disponible sous le nom <code v-pre>{{ directive.provider }}</code>. Cet espace de noms contient uniquement les résultats des directives précédentes dans la même interaction.

## JavaScript

`javascript` évalue une fois `code` et enregistre sa valeur de retour synchrone sous `id`. Le code reçoit `hass`, `anchor`, `event`, `captured` et `directive` ; `directive` contient des résultats de directives antérieures issus de la même interaction. Renvoie un scalaire, un objet ou un tableau ; les directives suivantes peuvent l'utiliser comme `@id` sans conversion. Les mêmes [exigences d'identifiant](#modele) que pour `template` s'appliquent. Une Promise retournée n'est pas attendue. Utilisez une directive [`action: javascript`](#javascript-action) retournant une Promise lorsque les directives suivantes doivent attendre une opération asynchrone.

```yaml
- type: javascript
  id: config_path
  code: |
    const provider = hass.states['input_select.log_provider'].state;
    return {
      path: `/config/logs?provider=${provider}`,
      label: `Open ${provider.charAt(0).toUpperCase() + provider.slice(1)} logs`,
    };
- type: button
  icon: mdi:open-in-new
  label: "@config_path.label"
  tap_action:
    action: url
    url_path: "@config_path.path"
```

Utilisez JavaScript uniquement à partir de configurations UIX fiables.

## Attendez

Utilisez `wait` pour suspendre une séquence de directives sans effectuer une autre opération. Cela nécessite un nombre de millisecondes non négatif.

```yaml
directives:
  - type: wait
    wait: 500
  - type: action
    action: light.turn_on
    target:
      entity_id: light.example
```

Chaque directive accepte également `wait`, un nombre non négatif de millisecondes. Sous cette forme, UIX Broker attend après avoir appliqué la directive avant de démarrer la suivante. Une directive `block` s'exécute toujours de manière synchrone, bien qu'elle puisse inclure `wait` pour retarder les directives ultérieures.

```yaml
directives:
  - type: event
    name: broker-started-event
    wait: 250
  - type: action
    action: light.turn_on
```

## Exemples de directives complétés

### Badge après l’ancre

Sans `after`/`before`, le badge est inséré après l’ancre de la directive.

```yaml
- type: badge
  content: 3
  variant: danger
  appearance: filled
  pill: true
```

### Style du badge et configuration résolue

`style` est une table CSS plate ; `uix` stylise `uix-broker-badge`. Les valeurs résolues du badge y sont disponibles dans `config`.

```yaml
- type: badge
  anchor: "$ div.title"
  before: ".label"
  content: Experimental
  variant: warning
  appearance: outlined
  start_icon: mdi:flask-outline
  style:
    margin-inline-start: 8px
```

### Placement sur un bouton

`ha-button` et `ha-tile-icon` prennent en charge le placement direct. Les autres cibles utilisent leur parent lorsque `placement` est défini.

```yaml
- type: badge
  after: "$ ha-button"
  content: 3
  variant: danger
  pill: true
  placement: bottom-end
```

### Verrouiller le bouton créé précédemment

`for: previous` désigne l’élément qui vient d’être créé par une directive.

```yaml
- type: button
  icon: mdi:account
- type: lock
  for: previous
  secure_locks: household
```

### Styliser la superposition de verrouillage

Le type UIX est `uix-broker-lock`. Les paramètres résolus sont disponibles dans `config` ; les résultats des directives Template ou JavaScript précédentes restent accessibles.

```yaml
- type: lock
  secure_locks: household
  uix:
    style: |
      :host {
        --uix-lock-background: {{ 'rgba(0, 0, 0, 0.35)' if config.secure_locks else 'transparent' }};
      }
```

### Action Handler sur une autre ancre

Le gestionnaire attache l’action uniquement à l’ancre indiquée ; le curseur par défaut est `pointer`.

```yaml
- type: action-handler
  anchor: "$ div.menu div.title"
  tap_action:
    action: navigate
    navigation_path: /home
```
