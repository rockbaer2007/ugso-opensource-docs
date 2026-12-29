> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/themes.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# Thèmes

## Premiers pas

Pour commencer, activez les thèmes dans Home Assistant.

La méthode recommandée consiste à créer un dossier `/config/themes/`, puis à ajouter les lignes suivantes à votre fichier `configuration.yaml` :

```yaml
frontend:
  themes: !include_dir_merge_named themes/
```

Après avoir redémarré Home Assistant, placez les fichiers de thème dans ce dossier et chargez-les avec le service Frontend [reload_theme](https://www.home-assistant.io/integrations/frontend/#setting-themes).

Les fichiers de thème sont généralement des documents YAML contenant les paramètres des nombreuses variables personnalisables de Home Assistant.

`/config/themes/red.yaml`

```yaml
red-theme:
  primary-color: red
  ha-card-border-radius: 20px
```

::: tip Nom du thème
Le nom du thème doit figurer sur la première ligne ; le reste doit être indenté d'un niveau.

:::
![Red theme example](../assets/page-assets/using/theme-red.png){ width="500" }

## Thème UIX de base

::: info Variable du thème
Le thème DOIT définir une variable `uix-theme` dont la valeur désigne la configuration de thème utilisée par UIX pour ses styles, ses macros et ses [polices](#fonts). En général, `uix-theme` correspond au nom du thème Home Assistant, mais peut désigner un autre thème si vous souhaitez réutiliser sa configuration UIX.

`uix-theme` correspondant au thème Home Assistant :

```yaml
my-awesome-theme:
  uix-theme: my-awesome-theme

  ... UIX theme variables, styles, macros go here ...
```

`uix-theme` désignant un autre thème :

```yaml
theme-mods:
  ... UIX theme variables, styles, macros go here ...

my-awesome-theme:
  uix-theme: theme-mods
```

:::
`/config/themes/red.yaml`

```yaml
red-theme:
  uix-theme: red-theme # this variable must match a valid Home Assistant theme name including case

  primary-color: red
  primary-text-color: white
  ha-card-border-radius: 20
```

Une fois `uix-theme` défini, vous pouvez utiliser les fonctionnalités avancées de UIX.

Pour appliquer globalement les fonctions de base de UIX, utilisez les variables `uix-<thing>`, où `<thing>` correspond à n'importe quelle [variable de thème](#variables-de-theme).

Par exemple, pour ajouter une bordure autour de chaque ligne d'une carte Entités, vous pouvez procéder ainsi :

```yaml
type: entities
entities:
  - entity: light.bed_light
    style: |
      :host {
        display: block;
        border: 1px solid black;
      }
  - entity: light.ceiling_lights
    uix:
      style: |
        :host {
          display: block;
          border: 1px solid black;
        }
  - entity: light.kitchen_lights
    uix:
      style: |
        :host {
          display: block;
          border: 1px solid black;
        }
```

Vous pouvez maintenant déplacer cette règle dans le thème :

```yaml
red-theme:
  uix-theme: red-theme
  ...
  uix-row: |
    :host {
      display: block;
      border: 1px solid black;
    }
```

![Red theme row border example](../assets/page-assets/using/theme-red-black-rows-border.png){ width="500" }

::: tip Variables `uix-<thing>`
Les variables `uix-<thing>` contiennent du code CSS sous forme de chaînes. Elles doivent commencer par `|` ou `>` et leur contenu doit être indenté d’au moins un niveau.

:::
Comme pour les styles habituels, vous pouvez utiliser les modèles Jinja2 pour traiter les règles.

```yaml
red-theme:
  uix-theme: red-theme
  ...
  uix-row: |
    :host {
      display: block;
      border: 1px solid {% if is_state(config.entity, 'on') %} red {% else %} black {% endif %};
    }
```

![Red theme with template row borders](../assets/page-assets/using/theme-red-red-rows-template.png){ width="500" }

## Classes

UIX permet d’attribuer une classe CSS aux éléments, puis de la cibler dans votre thème.

```yaml
red-theme:
  uix-theme: red-theme
  ...
  uix-row: |
    ...
    :host(.teal) {
      background: teal;
    }
    :host(.purple) {
      background: purple;
    }
```

```yaml
type: entities
entities:
  - entity: light.bed_light
  - entity: light.ceiling_lights
    uix:
      class: teal
  - entity: light.kitchen_lights
    uix:
      class: purple
```

![Red theme with classes](../assets/page-assets/using/theme-red-classes.png){ width="500" }

## Naviguer dans le DOM shadow

Comme pour les styles UIX appliqués à une carte, vous pouvez parcourir la structure DOM fantôme de l'élément à styliser. Pour cela, indiquez la variable `uix-<thing>-yaml` ; la syntaxe reste identique.

```yaml
red-theme:
  uix-theme: red-theme
  ...
  uix-row-yaml: |
    ...
    hui-generic-entity-row $ state-badge $: |
      @keyframes pulse {
        50% {
          opacity: 0.5;
        }
      }
      ha-state-icon {
        animation: pulse 2s infinite;
      }
```

::: tip Les variables de thème DOIVENT être des chaînes
Bien que la valeur de `uix-<thing>-yaml` soit du YAML, elle DOIT être une chaîne du point de vue du thème, contenant elle-même d'autres chaînes.

:::
## Liaisons de contexte

`uix-<thing>-context-yaml` contient une liste YAML de liaisons de contexte structurées pour toute cible UIX. Le guide des [contextes UIX](../concepts/context) présente les ancres, les règles de nom d’entité et des exemples.

## Surcharge locale de thème avec `uix.theme` { #local-theme-override-with-uixtheme }

Vous pouvez imposer à une carte, une ligne, un badge ou un élément stylisé un thème Home Assistant différent du thème global actif. Pour ce nœud UIX, `uix.theme` est prioritaire sur le thème hérité ou actif.

Thème principal de ligne rouge :

```yaml
row-red:
  uix-theme: row-red
  uix-row-yaml: |
    hui-generic-entity-row $: |
      .info{
        color: red;
      }

```

Thème de remplacement de ligne bleue :

```yaml
row-blue-override:
  uix-theme: row-blue-override
  uix-row-yaml: |
    hui-generic-entity-row $: |
      .info{
        color: blue;
      }
```

Carte Entités avec un thème de remplacement pour une ligne :

```yaml
type: entities
title: Lights
entities:
  - entity: light.bed_light
  - entity: light.ceiling_lights
  - entity: light.kitchen_lights
    uix:
      theme: row-blue-override
```

![UIX Theme override example](../assets/page-assets/using/theme-local-override.png){ width="500" }

::: warning Utiliser les remplacements de thème avec précaution
La personnalisation des styles et des thèmes dans Home Assistant peut devenir complexe. Une variable CSS peut ne pas s'appliquer comme prévu. Par exemple, si vous définissez `--primary-text-color: color;` sur une ligne Entités avec un style UIX direct sur `:host {}` ou avec `uix.theme`, vous pourriez vous attendre à ce que le texte prenne cette couleur. Toutefois, dans ce cas, la propriété `color` est définie sur l'élément `ha-card` de la carte Entités ; le remplacement n'aura donc aucun effet.

:::
## Mettre à jour une variable `uix-<thing>` vers `uix-<thing>-yaml`

::: tip Priorité des variables de thème UIX
`uix-<thing>-yaml` est toujours prioritaire sur `uix-<thing>`. Cette dernière n’est pas utilisée si le thème contient `uix-<thing>-yaml`.

:::
En développant vos thèmes UIX, vous pourriez commencer avec des chaînes CSS simples dans `uix-<thing>`, puis avoir besoin de passer à `uix-<thing>-yaml`. Utilisez alors le sélecteur YAML racine `.:`. Voici l'exemple complet du thème rouge avec `uix-row-yaml`.

```yaml
red-theme:
  uix-theme: red-theme # this variable must match a valid Home Assistant theme name including case

  primary-color: red
  ha-card-border-radius: 20px

  uix-row-yaml: |
    .: |
      :host {
        display: block;
        border: 1px solid {% if is_state(config.entity, 'on') %} red {% else %} black {% endif %};
      }
      :host(.teal) {
        background: teal;
      }
      :host(.purple) {
        background: purple;
      }
    hui-generic-entity-row $ state-badge $: |
      @keyframes pulse {
        50% {
          opacity: 0.5;
        }
      }
      ha-state-icon {
        animation: pulse 2s infinite;
      }
```

## Variables de thème

- `uix-card`
- `uix-row`
- `uix-glance`
- `uix-badge`
- `uix-heading-badge`
- `uix-assist-chip`
- `uix-element`
- `uix-entity-marker`
- `uix-root`
- `uix-view`
- `uix-more-info`
- `uix-sidebar`
- `uix-config`
- `uix-app`
- `uix-panel-custom`
- `uix-top-app-bar-fixed`
- `uix-dialog`
- `uix-toast`
- `uix-grid-section`
- `uix-calendar`
- `uix-todo`
- `uix-history`
- `uix-marketplace`
- `uix-states-history-charts`
- `uix-drawer`
- `uix-view-background`
- `uix-persistent-notification-item`

Aussi `<any variable>-yaml`.

## Polices {#fonts}

`uix-fonts` charge des polices web lorsqu'un thème global est sélectionné. UIX crée des objets [`FontFace`](https://developer.mozilla.org/en-US/docs/Web/API/FontFace/FontFace) et les enregistre dans `document.fonts`. Les composants Home Assistant peuvent les utiliser, y compris dans les shadow roots. Cette option charge uniquement les polices ; les variables de thème ou les styles UIX déterminent leur utilisation.

Les valeurs des thèmes Home Assistant doivent être des chaînes. Placez la définition dans un bloc `|` :

```yaml
retro-theme:
  uix-theme: retro-theme
  uix-fonts: |
    ChicagoFLF:
      source: url("https://cdn.jsdelivr.net/npm/@sakun/system.css@0.1.11/fonts/ChicagoFLF.woff2") format("woff2")
    dashboard-regular:
      family: My Dashboard Font
      source: url("/local/fonts/dashboard-regular.woff2") format("woff2")
      descriptors:
        weight: "400"
        style: normal
        display: swap
    dashboard-bold:
      family: My Dashboard Font
      source: url("/local/fonts/dashboard-bold.woff2") format("woff2")
      descriptors:
        weight: "700"

  ha-font-family-body: '"ChicagoFLF", sans-serif'
  ha-font-family-heading: '"ChicagoFLF", sans-serif'
  uix-card: |
    ha-card {
      font-family: "ChicagoFLF", sans-serif;
    }
```

| Clé | Obligatoire | Description |
| --- | --- | --- |
| `family` | Non | Famille CSS ; par défaut, la clé de l'entrée. Plusieurs variantes peuvent partager la même famille. |
| `source` | Oui | Source CSS, par exemple `url("/local/fonts/example.woff2") format("woff2")`. Accepte des alternatives séparées par des virgules et `local("Font Name")`. Utilisez des fichiers de police, pas l'URL d'une feuille CSS du fournisseur. |
| `descriptors` | Non | Descripteurs `FontFace` avec leurs noms JavaScript : `weight`, `style`, `stretch`, `display`, `unicodeRange`, `featureSettings`, `variationSettings`, `ascentOverride`, `descentOverride`, `lineGapOverride`. Les valeurs sont des chaînes ; `weight` accepte aussi un nombre. |

Utilisez une entrée distincte pour chaque graisse ou style. Une police variable peut définir une plage comme `weight: "100 900"`. Les fichiers de `/config/www/fonts/` sont servis sous `/local/fonts/`. Les serveurs distants doivent autoriser les requêtes inter-origines. Les descripteurs correspondent à l'API `FontFace` ; la prise en charge de `variationSettings`, `ascentOverride`, `descentOverride` et `lineGapOverride` varie, Safari pouvant ignorer certaines valeurs.

Les polices suivent le **thème global Home Assistant**, y compris `modes.light` et `modes.dark`. Le `uix-fonts` d'un mode remplace la définition de base ; `uix-fonts: "{}"` indique un mode sans police personnalisée. Si `uix-theme` désigne un autre thème, UIX utilise sa définition de polices. Les anciennes références `card-mod-theme` sont prises en charge. Un thème sélectionné uniquement pour une vue, une carte ou via `uix.theme` ne charge pas ses polices.

UIX lance les téléchargements sans retarder les styles et n'enregistre qu'une fois les entrées identiques. Un changement ou rechargement de thème supprime les enregistrements UIX inutiles, y compris les polices en cours de chargement. Les polices de Home Assistant et des autres intégrations sont conservées. Les entrées invalides et échecs de téléchargement produisent des avertissements dans la console sans bloquer les autres polices ou styles. Rechargez les thèmes pour réessayer les téléchargements échoués.

`uix-fonts` accepte une définition YAML statique sans modèles. Il n'insère ni CSS ni éléments `<style>` dans l'en-tête du document.

## Sources multimédias {#media-sources}

::: info Version stable actuelle : UIX 10.1.0
Les sources multimédias sont incluses dans la version stable actuelle **10.1.0**. **Introduction historique :** **10.1.0-beta.1**.
:::

Utilisez `uix-media-source` pour résoudre des sources multimédias Home Assistant nommées en variables CSS. La valeur externe est une chaîne YAML contenant une table de correspondance. Chaque entrée est un identifiant de source, un modèle qui en renvoie un, ou une correspondance avec `template` et un intervalle `refresh` facultatif.

```yaml
my-theme:
  uix-theme: my-theme
  uix-media-source: |
    james_bond: >
      {% set person = 'person.james_bond' %}
      {% set id = states[person].object_id %}
      {% set path = 'media-source://media_source/local/images/people/' %}
      {% set ext = '_not_home.png' if states(person) == 'not_home' else '.jpg' %}
      {{ path }}{{ id }}{{ ext }}
    room:
      template: "media-source://media_source/local/images/room.jpg"
      refresh: 6h
```

Les noms peuvent contenir des lettres, des chiffres et des traits de soulignement, indépendamment des identifiants d’entité. UIX s’abonne à chaque modèle, résout son dernier résultat via la connexion Home Assistant du navigateur actuel et définit deux variables héritées sur la racine du document. Pour `james_bond`, `--uix-media-source-james_bond` contient une URL entre guillemets pour les fonctions UIX qui lisent une URL simple ; `--uix-media-source-james_bond-url` contient une valeur CSS `url(...)` pour les propriétés d’image.

```css
background-image: var(--uix-media-source-james_bond-url, url("/local/fallback.jpg"));
```

Ces variables sont accessibles au CSS ordinaire du même document, y compris dans les racines shadow, selon les règles normales d’héritage et de surcharge locale. Elles ne s’utilisent pas directement comme attributs HTML ou valeurs de configuration JavaScript. Un iframe séparé possède son propre document et registre.

Les modèles reçoivent les variables UIX habituelles `user`, `browser`, `panel` et `hash`. UIX supprime les deux variables si le modèle renvoie un identifiant vide ou invalide, ou si la résolution échoue, permettant les valeurs de repli CSS. Il réessaie les résolutions échouées tant que l’entrée est active. Lors d’un changement de source, l’ancien résultat est supprimé jusqu’à la résolution du nouveau.

Les modèles de sources multimédias peuvent appeler les macros de `uix-macros-yaml` du thème global sélectionné. Le commentaire <code v-pre>{# uix.debug #}</code> journalise leur liaison et leurs mises à jour ; voir [Modèles](./templates). Cet ajout issu de `9153bd7`/`dcf90fc` est inclus dans la version stable **10.1.0**.

`refresh` accepte une durée positive avec le suffixe `s`, `m`, `h` ou `d`, entre une seconde et 24 jours. La valeur par défaut est `23h` ; choisissez un intervalle plus court si les URL du fournisseur expirent plus tôt. Les fournisseurs n’indiquent généralement pas leur expiration ; aucun intervalle ne garantit donc leur validité permanente. UIX actualise aussi lors du rétablissement de la connexion ou lorsque l’onglet redevient visible. Les URL résolues peuvent donner accès à des médias privés : ne les partagez pas.

Les sources suivent le thème global et son mode comme `uix-fonts`. Le `uix-media-source` d’un mode remplace la correspondance de base. Les entrées sont actives pour le thème sélectionné même si aucun CSS ne les utilise. Changer de thème ou supprimer une entrée efface ses variables et abonnements.

## Boîtes de dialogue

`uix-dialog` et `uix-dialog-yaml` s’appliquent aux styles dont la racine est l’élément du dialogue : `ha-dialog`, `ha-adaptive-dialog` ou `ha-drawer` (les notifications utilisent un dialogue contenant un élément de type drawer). Les dialogues reçoivent aussi la classe `type-<dialog-type>` ; `<dialog-type>` correspond au nom de l’élément sans le préfixe `ha-`. UIX ajoute par exemple `type-dialog-box` aux boîtes d’alerte et aux dialogues de ce type. Le gestionnaire de dialogues de Home Assistant les place dans la racine Shadow DOM de l’élément `<home-assistant>` principal. Le dialogue actif en est le dernier enfant : inspectez-le pour déterminer celui à cibler.

Consultez le guide UIX [Styliser les boîtes de dialogue avec UI eXtension](https://uix-guides.lf.technology/dialogs/2026/02/27/styling-dialogs.html).

## Macros

Les thèmes peuvent définir des macros Jinja2 réutilisables par toutes les cartes qui les utilisent. Les macros sont déclarées sous la clé de thème `uix-macros-yaml`, sous forme de dictionnaire YAML de définitions. Consultez [Modèles - Macros](templates.md#macros) pour la référence complète de configuration.

```yaml
my-awesome-theme:
  uix-theme: my-awesome-theme

  uix-macros-yaml: |
    is_on:
      params:
        - entity_id
      returns: true
      template: "{%- do returns(is_state(entity_id, 'on')) -%}"
    badge_color:
      params:
        - entity_id
        - name: color_on
          default: "'var(--state-active-color)'"
        - name: color_off
          default: "'var(--state-inactive-color)'"
      template: "{{ color_on if is_on(entity_id) else color_off }}"
```

Exemple de badge utilisant les valeurs par défaut de la macro de thème `badge_color()` :

```yaml
  badges:
    - type: entity
      entity: light.bed_light
      tap_action:
        action: toggle
      uix:
        style: |
          ha-badge {
            --badge-color: {{ badge_color(config.entity) }} !important;
          }
```

![Example using theme macros with defaults](../assets/page-assets/using/theme-macros-badge-1.gif)

Exemple de badge définissant la variable nommée `color_on` sur `red` dans la macro de thème `badge_color()` :

```yaml
  badges:
    - type: entity
      entity: light.bed_light
      tap_action:
        action: toggle
      uix:
        style: |
          ha-badge {
            --badge-color: {{ badge_color(config.entity, color_on='red') }} !important;
          }
```

![Example using theme macros with defaults](../assets/page-assets/using/theme-macros-badge-2.gif)

Les macros `uix.macros` définies sur une carte sont prioritaires sur celles du thème portant le même nom.

::: warning
Les [macros de thème](#macros) sont disponibles uniquement dans les modèles de style UIX, pas dans les modèles element/forge de UIX Forge.
Utilisez les [fonderies globales](../forge/foundries.md#global-foundries) de UIX Forge pour définir des `forge.macros` disponibles globalement ou pour un `mold`.
:::

## Formes YAML et valeurs de repli

Les variables `uix-<thing>` contiennent du CSS sous forme de chaîne multiligne. Leur variante `uix-<thing>-yaml` permet une structure YAML avec sélecteurs ; les chaînes commencent par `|` ou `>` et leur contenu doit être indenté. Les modèles Jinja peuvent employer les variables configurées et les macros du thème. La variable `uix-theme` est obligatoire et peut référencer un autre thème pour réutiliser ses styles.

Après activation des thèmes et redémarrage de HA, `reload_theme` permet de recharger leurs fichiers. Un remplacement local par `uix.theme` change la référence pour l’élément concerné ; il ne modifie pas le thème global. Les exemples de la référence allemande ci-dessous conservent leurs noms et textes de démonstration.

## Exemples complémentaires de la référence allemande {#german-reference-examples}

:::: details Afficher les configurations complémentaires
Configurations techniques de la [référence allemande](/projects/uix/using/themes). Les clés, expressions et valeurs de démonstration restent inchangées ; remplacez les entités par les vôtres.

### 1. Thème UIX simple {#reference-example-1}

```yaml
my-awesome-theme:
  uix-theme: my-awesome-theme
```

### 2. Thème UIX simple {#reference-example-2}

```yaml
theme-mods:
  # UIX theme variables, styles and macros

my-awesome-theme:
  uix-theme: theme-mods
```

### 3. Thème UIX simple {#reference-example-3}

```yaml
red-theme:
  uix-theme: red-theme

  primary-color: red
  primary-text-color: white
  ha-card-border-radius: 20
```

### 4. Thème UIX simple {#reference-example-4}

```yaml
type: entities
entities:
  - entity: light.bed_light
    uix:
      style: |
        :host {
          display: block;
          border: 1px solid black;
        }
  - entity: light.ceiling_lights
    uix:
      style: |
        :host {
          display: block;
          border: 1px solid black;
        }
```

### 5. Thème UIX simple {#reference-example-5}

```yaml
red-theme:
  uix-theme: red-theme

  uix-row: |
    :host {
      display: block;
      border: 1px solid black;
    }
```

### 6. Thème UIX simple {#reference-example-6}

```yaml
red-theme:
  uix-theme: red-theme

  uix-row: |
    :host {
      display: block;
      border: 1px solid {% if is_state(config.entity, 'on') %} red {% else %} black {% endif %};
    }
```

### 7. Classes {#reference-example-7}

```yaml
red-theme:
  uix-theme: red-theme

  uix-row: |
    :host(.teal) {
      background: teal;
    }
    :host(.purple) {
      background: purple;
    }
```

### 8. Parcourir le Shadow DOM {#reference-example-8}

```yaml
red-theme:
  uix-theme: red-theme

  uix-row-yaml: |
    hui-generic-entity-row $ state-badge $: |
      @keyframes pulse {
        50% {
          opacity: 0.5;
        }
      }
      ha-state-icon {
        animation: pulse 2s infinite;
      }
```

### 9. Remplacement local de thème avec `uix.theme` {#reference-example-9}

```yaml
row-red:
  uix-theme: row-red
  uix-row-yaml: |
    hui-generic-entity-row $: |
      .info {
        color: red;
      }
```

### 10. Remplacement local de thème avec `uix.theme` {#reference-example-10}

```yaml
row-blue-override:
  uix-theme: row-blue-override
  uix-row-yaml: |
    hui-generic-entity-row $: |
      .info {
        color: blue;
      }
```

### 11. Passer de `uix-<thing>` à `uix-<thing>-yaml` {#reference-example-11}

```yaml
red-theme:
  uix-theme: red-theme

  primary-color: red
  ha-card-border-radius: 20px

  uix-row-yaml: |
    .: |
      :host {
        display: block;
        border: 1px solid {% if is_state(config.entity, 'on') %} red {% else %} black {% endif %};
      }
      :host(.teal) {
        background: teal;
      }
      :host(.purple) {
        background: purple;
      }
    hui-generic-entity-row $ state-badge $: |
      @keyframes pulse {
        50% {
          opacity: 0.5;
        }
      }
      ha-state-icon {
        animation: pulse 2s infinite;
      }
```

### 12. Macros {#reference-example-12}

```yaml
badges:
  - type: entity
    entity: light.bed_light
    tap_action:
      action: toggle
    uix:
      style: |
        ha-badge {
          --badge-color: {{ badge_color(config.entity) }} !important;
        }
```

### 13. Macros {#reference-example-13}

```yaml
badges:
  - type: entity
    entity: light.bed_light
    tap_action:
      action: toggle
    uix:
      style: |
        ha-badge {
          --badge-color: {{ badge_color(config.entity, color_on='red') }} !important;
        }
```

::::
