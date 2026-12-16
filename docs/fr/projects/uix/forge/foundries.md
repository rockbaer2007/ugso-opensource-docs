---
title: Fonderies
description: "Les fonderies sont des configurations UIX Forge enregistrées sur le serveur. Elles permettent de définir une configuration Forge et élément réutilisable, puis de l'appliquer à plusieurs éléments."
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/a36e175ee1326afbc848e13cf061e0b82026da35/docs/source/forge/foundries.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 15/12/2026. Base stable **10.0.0**, aperçu **10.1.0-beta.0** explicitement indiqué. Home Assistant **2026.12.0** minimum.

# Fonderies

::: warning Droits administrateur depuis 10.0.0
Les commandes de gestion des Foundries nécessitent les droits administrateur Home Assistant. Les utilisateurs des tableaux de bord reçoivent toujours la configuration nécessaire à leur affichage. Restreindre la gestion ne rend pas privées les valeurs transmises au navigateur. Voir la [liste de migration](../index#upgrade-10-0-0).
:::

Depuis **9.2.0**, un filtre Entities nommé peut être partagé entre un résumé Home, un patch de stratégie et une carte Entities. Chaque Forge exécute sa propre requête et choisit la collecte ou l'écriture d'une liste. Voir [réutiliser une Foundry Entities](./sparks/entities#reuse-an-entities-foundry-query-in-another-element).

Une **fonderie** est une configuration UIX Forge nommée et enregistrée dans Home Assistant. Elle sert de base réutilisable : définissez une fois les configurations `forge` et `element`, attribuez-leur un nom, puis référencez-les dans autant d'éléments que nécessaire avec la clé `foundry:`. La configuration locale de l'élément est fusionnée avec cette base ; vous pouvez donc remplacer chaque valeur pour une instance donnée.

Une fonderie peut aussi fournir un fragment `element_base`. La base appartenant à l'élément et la surcouche Forge `element` sont résolues séparément. Une base résolue active la [configuration en couches](./forge#layered-configuration), intégrée à la version stable **9.0.0**.

::: info UIX 9.0.0
`element_base` d’une Foundry est une source native préservée par l’éditeur : la créer ou la modifier depuis le YAML du **Export** de Forge, puis la conserver pour une future prise en charge visuelle. Elle est fusionnée par héritage avant la base locale ; ses modèles sont évalués par HA ou l’élément enveloppé, pas par Forge. Les valeurs `element` s’appliquent ensuite. Le sélecteur visuel ne choisit pas encore une Foundry héritant `element_base`.
:::

### Type de Foundry et éditeur Native

Une Foundry peut définir un `element.type` concret. Pour le Native editor, répéter exactement ce type dans `element_base.type` local :

```yaml
# Foundry room_tile
forge:
  mold: card
element:
  type: tile
  name: "{{ config.entity }}"
```

```yaml
# Carte
type: custom:uix-forge
foundry: room_tile
element_base:
  type: tile
  entity: light.kitchen
```

Les deux types doivent être la même chaîne concrète. Avec une base, un type dynamique, incompatible ou un `element.type` local est invalide. Le type hérité correspondant sert seulement d’ancrage Native et est retiré de la surcouche avant composition. Voir la [base native](./forge#keep-the-elements-configuration-in-element_base).

<a id="global-foundries"></a>
## Fonderies globales

Deux noms de fonderie réservés sont fusionnés automatiquement dans **toutes** les configurations Forge du tableau de bord, qu'elles demandent explicitement une fonderie ou non.

- `global` — si une fonderie porte exactement ce nom, elle est fusionnée comme configuration de base de toutes les instances Forge.
- `global_<mold-type>` — si une fonderie porte ce nom (par exemple `global_card`, `global_badge` ou `global_row`), elle est fusionnée juste après `global` pour toutes les instances utilisant ce type de `mold`. Celui-ci est déterminé à partir de la configuration locale ou d'une fonderie explicitement référencée.

Ces fonderies permettent de définir un ensemble cohérent de macros, de sparks ou de styles par défaut sans ajouter `foundry: ma_fonderie_de_base` à chaque élément.

Consultez l'[exemple de fonderie globale utilisant une macro](#example-global-foundry-using-macro).

## Gérer les fonderies

Les fonderies se gèrent de deux façons : comme **fonderies via l'interface**, configurées dans Home Assistant (adaptées à un petit nombre de fonderies), ou comme **fonderies dans des fichiers YAML**, enregistrées sur le disque (plus pratiques pour les grandes collections, la création en série et le contrôle de version).

### Fonderies via l'interface

Les fonderies via l'interface se configurent dans l'interface de l'intégration Home Assistant et sont gérées par celle-ci.

1. Ouvrez **Paramètres → Appareils et services → UI eXtension → Configurer (roue dentée)**.
2. Choisissez **Gérer les fonderies de l'interface**, puis l'une des options :
   - **Ajouter une fonderie** — saisissez un nom et un objet de configuration YAML.
   - **Modifier une fonderie** — sélectionnez une fonderie dans la liste, puis modifiez sa configuration.
   - **Supprimer une fonderie** — sélectionnez une fonderie dans la liste et confirmez.

Le nom de la fonderie doit être unique. Il est utilisé avec la clé `foundry:` dans la configuration de l'élément.

### Fonderies dans des fichiers YAML

Vous pouvez enregistrer les fonderies dans des fichiers YAML ordinaires situés dans le dossier de configuration Home Assistant, ou accessibles depuis celui-ci, puis déclarer ces fichiers dans UIX. Cette méthode :

- permet le contrôle de version (Git, par exemple) ;
- permet d'utiliser l'éditeur de texte de votre choix ;
- prend en charge les ancres YAML (`&`) et les clés de fusion (`<<: *`) pour éviter les répétitions ;
Les fichiers enregistrés suivent les restrictions de [sécurité YAML](#yaml-security), notamment les limites des includes.

#### Format du fichier

Chaque fichier doit contenir à la racine la clé `uix_foundries`, associée à une table reliant les noms des fonderies à leurs configurations :

```yaml
uix_foundries:
  light_tile:
    forge:
      mold: card
    element:
      type: tile
      entity: light.bed_light

  switch_tile:
    forge:
      mold: card
    element:
      type: tile
      entity: switch.living_room
```

#### Ancres YAML

Les ancres YAML et les clés de fusion facilitent le partage de valeurs répétées au même niveau de configuration. Par exemple, elles permettent de réutiliser des options de mise en forme pour plusieurs entités d'une carte `custom:multiple-entity-row` :

```yaml
uix_foundries:
  browser_multiple_entity_anchors:
    forge:
      mold: row
      billets:
        id: my_browser_id
    element:
      type: custom:multiple-entity-row
      entity: binary_sensor.{{ id }}
      entities:
        - entity: sensor.{{ id }}_browser_battery
          <<: &width                    # définir l'ancre dès sa première utilisation
            format: precision2
            styles:
              text-align: center
        - entity: sensor.{{ id }}_browser_height
          <<: *width                    # réutiliser les mêmes options de mise en forme
```

::: warning "Les clés de fusion YAML sont superficielles"
Les clés de fusion YAML (`<<: *anchor`) effectuent une fusion **superficielle** : elles ne copient que les clés de premier niveau. Elles ne conviennent donc pas au partage d'une base commune `forge` et `element` entre plusieurs fonderies, car une fusion à la racine remplacerait tout l'objet `element` au lieu d'en fusionner le contenu. Utilisez plutôt les [fonderies imbriquées](#nested-foundries), qui effectuent une fusion récursive en profondeur.

:::
#### Déclarer un fichier

1. Ouvrez **Paramètres → Appareils et services → UI eXtension → Configurer (roue dentée)**.
2. Choisissez **Gérer les fichiers de fonderies**, puis **Déclarer un fichier de fonderies**.
3. Saisissez le chemin du fichier, absolu ou relatif au dossier de configuration Home Assistant (par exemple `uix/mes_fonderies.yaml`).

UIX vérifie le fichier avant d'enregistrer sa déclaration. Une erreur s'affiche si le fichier est introuvable, illisible ou dépourvu de la clé obligatoire `uix_foundries`.

#### Recharger les fichiers

Le contenu des fichiers est lu à la première demande de fonderies par le navigateur, puis à chaque mise à jour des fonderies. Pour forcer toutes les sessions connectées à recharger les derniers fichiers sans redémarrer Home Assistant :

1. Ouvrez **Paramètres → Appareils et services → UI eXtension → Configurer (roue dentée)**.
2. Choisissez **Gérer les fichiers de fonderies**, puis **Recharger les fichiers de fonderies**.

Si votre tableau de bord est en **mode YAML**, vous pouvez aussi utiliser le bouton **Actualiser** intégré au tableau de bord. UIX écoute l'événement `config-refresh` envoyé par ce bouton et relit automatiquement tous les fichiers de fonderies déclarés.

L'onglet YAML des outils Home Assistant comporte également un bouton `UIX Foundries` pour recharger les fichiers et afficher les éventuelles erreurs.

#### Supprimer la déclaration d'un fichier

1. Ouvrez **Paramètres → Appareils et services → UI eXtension → Configurer (roue dentée)**.
2. Choisissez **Gérer les fichiers de fonderies**, puis **Retirer la déclaration d'un fichier** et sélectionnez le fichier dans la liste.

Seule la déclaration est supprimée ; le fichier lui-même n'est pas effacé.

#### Priorité

Lorsqu'un même nom de fonderie apparaît dans un fichier YAML et dans l'interface, la **fonderie de l'interface est prioritaire**. Si le nom apparaît dans plusieurs fichiers, le **dernier fichier déclaré l'emporte**. Cette règle s'applique aussi aux noms réservés `global` et `global_<mold-type>`.

<a id="using-a-foundry"></a>
## Utiliser une fonderie

Référencez une fonderie par son nom avec la clé `foundry:` :

```yaml
type: custom:uix-forge
foundry: my_tile
```

Les configurations `forge`, `element` et, lorsqu'elle est fournie, `element_base` de la fonderie sont appliquées comme si elles figuraient directement dans la configuration UIX Forge.

Vous pouvez ajouter ou remplacer localement n'importe quelle clé ; les valeurs locales sont prioritaires sur celles de la fonderie :

```yaml
type: custom:uix-forge
foundry: my_tile
element:
  entity: light.kitchen
```

## Structure de la configuration d'une fonderie

Une fonderie est un objet YAML qui peut contenir `foundry`, `forge`, `element` et, à partir de UIX 9.0.0-beta.0, `element_base` :

```yaml
forge:
  mold: card
  uix:
    style:
      hui-tile-card $: |
        ha-card {
          --tile-color: red !important;
        }
element:
  type: tile
  entity: "{{ 'sun.sun' }}"
```

`element_base` et `element` sont résolus indépendamment, puis composés si une base est présente. `element_disabled_paths` reste local à l'instance Forge : les fonderies, y compris `global` et `global_<mold>`, ne peuvent pas le définir. Consultez la [configuration en couches](./forge#layered-configuration) et [UIX Forge](./index.md) pour les autres options.

## Sécurité YAML {#yaml-security}

Les configurations Foundry et Broker sont transmises aux utilisateurs HA connectés. N’y placez aucun mot de passe, PIN, jeton ou autre secret, même via un modèle ou un fichier inclus. Une valeur envoyée au navigateur n’est plus privée ; un verrou du frontend ne la protège pas.

Les fichiers enregistrés acceptent `!include` et `!include_dir_*` dans le dossier du fichier enregistré et ses sous-dossiers. Les chemins sont relatifs au fichier contenant le tag. Les autres dossiers, chemins cachés et `secrets.yaml` sont bloqués. Les ancres YAML et clés de fusion restent disponibles.

### Paramètres dans un fichier séparé {#parameters-in-a-separate-file}

`!uix_param [file, key]` sélectionne une clé racine d’un autre mapping YAML. Le chemin est relatif au fichier contenant le tag et suit les restrictions des includes. Le nom de fichier et la clé doivent être des chaînes non vides. Un fichier ou une clé absent, un contenu autre qu’un mapping, un tag invalide ou une inclusion récursive invalident le fichier enregistré.

```yaml
uix_broker:
  - realm: browser
    anchor: "&home-assistant"
    rules:
      - type: user
        match: !uix_param [parameters/users.yaml, wall_panel]
    directives: []
```

```yaml
# parameters/users.yaml
wall_panel: "Wall Panel"
administrator: "Darryn"
```

La valeur peut être un scalaire, une liste ou un mapping. Les paramètres facilitent la réutilisation et le partage, **mais n’empêchent pas la divulgation** : leurs valeurs sont envoyées aux navigateurs. `!secret` et `!env_var` restent bloqués dans les fichiers de paramètres et leurs includes. Les configurations de l’interface ne résolvent pas `!uix_param` ; utilisez un fichier YAML enregistré.

UIX remplace par `null` les tags `!secret` et `!env_var` des fichiers Foundry/Broker et de leurs includes. Les configurations de l’interface remplacent aussi les expressions entre guillemets telles que `"!secret my_pin"` ou `"!include file.yaml"` par `null`, sans les résoudre. UIX crée une réparation et journalise un avertissement. La réparation disparaît après actualisation/rechargement lorsque tous les fichiers et réglages peuvent être vérifiés et ne contiennent plus de secrets bloqués. Le YAML des tableaux de bord Home Assistant n’est pas concerné.

::: warning Migration vers UIX 10.0.0
Déplacez les codes privés dans les [verrous sécurisés](sparks/lock.md#define-secure-locks), qui acceptent toujours `!secret`. Les `locks` du frontend peuvent contenir un code littéral si tous les destinataires peuvent le voir. Retirez les autres secrets ou conservez leur usage sur le backend. Un `code`/`pin` bloqué laisse le verrou fermé et affiche une erreur. Examinez les identifiants précédemment utilisés et modifiez ceux qui ont pu être exposés.
:::

## Fonctionnement de la fusion

Lorsqu'une configuration Forge est résolue, ses paramètres sont fusionnés à partir de plusieurs sources. L'ordre de fusion est le suivant ; chaque source remplace les précédentes :

1. **Globale** — la configuration de la fonderie `global`, si elle existe.
2. **Moule global** — la configuration `global_<mold-type>`, si elle existe pour le type de moule résolu.
3. **Fonderie(s) de base** — si la fonderie nommée contient elle-même une clé `foundry:`, ses bases sont résolues récursivement.
4. **Fonderie** — la configuration de la fonderie explicitement nommée.
5. **Locale** — les clés définies directement dans la configuration Forge.

Pour les **objets** (par exemple `forge`, `element` et `element_base`), la fusion est récursive : les clés imbriquées sont fusionnées individuellement. `element_base` et `element` restent séparés pendant la résolution des fonderies, puis sont composés en couches si une base est présente. Pour les **tableaux et les valeurs simples**, la valeur locale remplace entièrement celle de la fonderie. `forge.sparks` fait exception :

- Par défaut, les sparks locaux sont **ajoutés** à la liste héritée.
- Pour remplacer ou fusionner un spark, attribuez le même `id` (ou `spark_id`) aux deux entrées.
- Le remplacement exige que l'identifiant et le `type` du spark soient identiques.
- Définissez localement `forge.sparks: []` pour supprimer explicitement les sparks hérités.

### Exemple de fusion

Fonderie `weather_tile` :

```yaml
forge:
  mold: card
  macros:
    entity_color: "my_macros.jinja"
element:
  type: weather-forecast
  show_current: true
  show_forecast: false
```

Configuration de l'élément :

```yaml
type: custom:uix-forge
foundry: weather_tile
element:
  entity: weather.home
  show_forecast: true
```

Configuration obtenue :

```yaml
forge:
  mold: card
  macros:
    entity_color: "my_macros.jinja"
element:
  type: weather-forecast
  entity: weather.home        # from element
  show_current: true          # valeur provenant de la fonderie
  show_forecast: true         # valeur remplacée par l'élément
```

<a id="nested-foundries"></a>
## Fonderies imbriquées

Une fonderie peut elle-même référencer une autre fonderie avec la clé `foundry`. Vous pouvez ainsi créer une hiérarchie de configurations partagées.

Fonderie `base_tile` :

```yaml
forge:
  mold: card
  uix:
    style:
      hui-tile-card $: |
        ha-card {
          border-radius: 20px;
        }
element:
  type: tile
```

Fonderie `light_tile` (qui étend `base_tile`) :

```yaml
foundry: base_tile
element:
  vertical: false
  features_position: inline
  features:
    - type: light-brightness
```

Configuration Forge :

```yaml
type: custom:uix-forge
foundry: light_tile
element:
  entity: light.living_room
```

La configuration obtenue fusionne les trois niveaux : `base_tile` → `light_tile` → configuration Forge.

::: warning "Références circulaires"
Si une chaîne de références revient vers une fonderie déjà parcourue, UIX détecte la boucle et renvoie une erreur. Veillez toujours à ce que la hiérarchie de vos fonderies ne contienne aucun cycle.

:::
<a id="billets-in-foundries"></a>
## Billets dans les fonderies

Les [billets](./forge.md#billets) conviennent bien aux fonderies : ils servent d'emplacements nommés que chaque instance Forge peut renseigner ou remplacer sans modifier les modèles de la fonderie.

Deux méthodes complémentaires sont possibles :

### Méthode 1 — définir des valeurs par défaut et les remplacer pour chaque instance

Définissez une valeur par défaut pertinente dans la fonderie. Chaque instance peut la conserver ou la remplacer par une valeur locale. Les modèles de la fonderie utilisent directement le billet, sans logique de repli supplémentaire.

Fonderie `accent_tile` :

```yaml
forge:
  mold: card
  billets:
    accent: teal
element:
  type: tile
  entity: "{{ config.entity }}"
  uix:
    style: |
      ha-card {
        --tile-color: {{ accent }} !important;
      }
```

Instance — conserve la valeur par défaut de la fonderie :

```yaml
type: custom:uix-forge
foundry: accent_tile
entity: light.bed_light
```

![Exemple de billets dans une fonderie](../assets/page-assets/forge/foundries-billets.png)

Instance — remplace la couleur d'accentuation :

```yaml
type: custom:uix-forge
foundry: accent_tile
entity: light.bed_light
forge:
  billets:
    accent: blue
```

![Exemple de remplacement d'un billet de fonderie](../assets/page-assets/forge/foundries-billets-override.png)

### Méthode 2 — définir des emplacements de billets vides

Si la fonderie ne doit imposer aucune valeur et que l'instance doit fournir le billet, définissez-le avec `~` (valeur nulle). Les modèles de la fonderie doivent alors gérer le cas `none`, soit avec une valeur de repli (`or` ou `default()`), soit avec une condition `{% if %}`.

Fonderie `flexible_tile` :

```yaml
forge:
  mold: card
  billets:
    accent: ~          # emplacement vide, à renseigner dans l'instance
    label: ~           # libellé facultatif ; les modèles gèrent la valeur nulle
element:
  type: tile
  entity: "{{ config.entity }}"
  name: "{{ label or state_attr(config.entity, 'friendly_name') }}"
  uix:
    style: |
      ha-card {
        {%- if accent %}
        --tile-color: {{ accent }} !important;
        {%- endif %}
      }
```

Instance — renseigne la couleur et laisse le libellé vide :

```yaml
type: custom:uix-forge
foundry: flexible_tile
entity: light.bed_light
forge:
  billets:
    accent: teal
```

![Exemple d'emplacements de billets vides](../assets/page-assets/forge/foundries-billets-empty.png)

Instance — renseigne les deux billets :

```yaml
type: custom:uix-forge
foundry: flexible_tile
entity: light.bed_light
forge:
  billets:
    accent: pink
    label: Applique de chambre
```

![Exemple avec les deux billets renseignés](../assets/page-assets/forge/foundries-billets-empty2.png)

::: note "Les commentaires sont supprimés dans les fonderies via l'interface"
Home Assistant enregistre ces configurations au format JSON ; les commentaires YAML ne sont donc pas conservés. Utilisez des noms de billets explicites (par exemple `accent_color` ou `card_label`) afin que leur rôle soit clair pour toute personne qui modifie les instances. Les fonderies enregistrées dans des fichiers YAML ne sont pas concernées : leurs commentaires sont conservés.

:::
## Appliquer UIX Styling depuis une fonderie

Une fonderie peut inclure une clé `uix` sous `forge` pour appliquer [UIX Styling](../using/index.md) à l'enveloppe de l'élément généré. Les styles de la fonderie sont fusionnés avec la clé `uix` de la configuration Forge locale, qui reste prioritaire.

::: tip "Combiner les styles"
Pour appliquer des styles à la racine et dans une racine Shadow DOM, utilisez des sélecteurs YAML et placez les styles de racine dans la clé `.:`. Si vous définissez uniquement du texte dans `style:` de l'élément, vous remplacerez tous les styles YAML des fonderies.

:::
```yaml
# Fonderie : "styled_tile"
forge:
  mold: card
  uix:
    style:
      hui-tile-card $: |
        ha-card {
          --tile-color: red !important;
        }
element:
  type: tile
```

```yaml
# Forge — ajoute son propre style uix par-dessus
type: custom:uix-forge
foundry: styled_tile
forge:
  uix:
    style:
      .: |
        :host {
          --ha-card-border-radius: 20px;
        }
element:
  entity: light.bed_light
```

![Style UIX défini dans une fonderie](../assets/page-assets/forge/foundries-uix-styling.png)

<a id="example-global-foundry-using-macro"></a>
## Exemple de fonderie globale utilisant une macro

::: tip
Pour utiliser une macro comme valeur booléenne, elle doit employer le format `returns`. Sinon, elle renverra une chaîne et le résultat risque d'être inattendu.

:::
Fonderie nommée `global` :

```yaml
forge:
  macros:
    is_festive_day:
      returns: true
      template: "{% do returns(is_state('input_boolean.festive_day','on')) %}"
```

Carte Picture créée avec UIX Forge :

```yaml
type: custom:uix-forge
forge:
  mold: card
  grid_options:
    columns: full
    rows: 4
element:
  type: picture
  image:
    media_content_id: |
      media-source://media_source/local/{{ 'birthday.jpg' if is_festive_day() else 'kitchen.jpg' }}
```

![Exemple de fonderie globale utilisant une macro](../assets/page-assets/forge/foundries-global-macro.gif)

## Précisions sur les fusions, billets et fichiers

La fusion YAML avec `&name` et `<<: *name` est superficielle ; elle ne remplace pas l’héritage récursif des Foundries. Les valeurs locales, par exemple l’entité ou `show_forecast`, remplacent les valeurs correspondantes ; les autres options comme `show_current` et les imports de macros sont conservées. Sans billet local, la valeur définie par la Foundry reste applicable.

Une Foundry peut déclarer `accent: ~` et `label: ~` dans `forge.billets`. Les modèles doivent traiter explicitement `none`, avec un repli, `default()` ou une condition. Utilisez des noms explicites : les Foundries de l’interface sont enregistrées en JSON et perdent leurs commentaires YAML ; les Foundries de fichiers les conservent.

Les fichiers suivent les règles de [sécurité YAML](#yaml-security) ; les références privées ne sont pas résolues dans Foundry/Broker.

## Exemples complémentaires de la référence allemande {#german-reference-examples}

:::: details Afficher les configurations complémentaires
Configurations techniques de la [référence allemande](/projects/uix/forge/foundries). Les clés, expressions et valeurs de démonstration restent inchangées ; remplacez les entités par les vôtres.

### 1. Format de fichier {#reference-example-1}

```yaml
uix_foundries:
  light_tile:
    forge:
      mold: card
    element:
      type: tile
      entity: light.bed_light
  switch_tile:
    forge:
      mold: card
    element:
      type: tile
      entity: switch.living_room
```

### 2. Utiliser une Foundry {#reference-example-2}

```yaml
type: custom:uix-forge
foundry: light_tile
element:
  entity: light.kitchen
```

### 3. Foundry room_tile {#reference-example-3}

```yaml
# Dashboard-Karte
type: custom:uix-forge
foundry: room_tile
element_base:
  type: tile
  entity: light.kitchen
```

### 7. Modèle 2 : définir des billets vides {#reference-example-7}

```yaml
element:
  name: "{{ label or state_attr(config.entity, 'friendly_name') }}"
```

### 8. Styles UIX issus d’une Foundry {#reference-example-8}

```yaml
type: custom:uix-forge
foundry: styled_tile
forge:
  uix:
    style:
      .: |
        :host { --ha-card-border-radius: 20px; }
element:
  entity: light.bed_light
```

### 9. Ancres YAML dans une liste d’entités {#reference-example-9}

```yaml
uix_foundries:
  browser_multiple_entity_anchors:
    forge:
      mold: row
      billets:
        id: my_browser_id
    element:
      type: custom:multiple-entity-row
      entity: binary_sensor.{{ id }}
      entities:
        - entity: sensor.{{ id }}_browser_battery
          <<: &width                    # define anchor inline on first use
            format: precision2
            styles:
              text-align: center
        - entity: sensor.{{ id }}_browser_height
          <<: *width                    # reuse the same formatting options
```

### 12. Résultat de la fusion {#reference-example-12}

```yaml
forge:
  mold: card
  macros:
    entity_color: "my_macros.jinja"
element:
  type: weather-forecast
  entity: weather.home        # from element
  show_current: true          # from foundry
  show_forecast: true         # overridden by element
```

### 13. Foundry complète avec billets vides {#reference-example-13}

```yaml
forge:
  mold: card
  billets:
    accent: ~          # empty slot — instance is expected to override this
    label: ~           # optional label, templates handle none gracefully
element:
  type: tile
  entity: "{{ config.entity }}"
  name: "{{ label or state_attr(config.entity, 'friendly_name') }}"
  uix:
    style: |
      ha-card {
        {%- if accent %}
        --tile-color: {{ accent }} !important;
        {%- endif %}
      }
```

### 14. Définir l’accent et le libellé {#reference-example-14}

```yaml
type: custom:uix-forge
foundry: flexible_tile
entity: light.bed_light
forge:
  billets:
    accent: pink
    label: Bed sconce
```

### 15. Base de style pour styled_tile {#reference-example-15}

```yaml
# Foundry: "styled_tile"
forge:
  mold: card
  uix:
    style:
      hui-tile-card $: |
        ha-card {
          --tile-color: red !important;
        }
element:
  type: tile
```

::::
