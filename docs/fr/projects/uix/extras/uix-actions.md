---
title: Actions UIX
description: "Découvrez les actions UIX : cache, informations détaillées, notifications, popovers, protection par code, JavaScript et événements du navigateur."
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/a36e175ee1326afbc848e13cf061e0b82026da35/docs/source/extras/uix-actions.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 15/12/2026. Base stable **10.0.0**, aperçu **10.1.0-beta.0** explicitement indiqué. Home Assistant **2026.12.0** minimum.

# Actions UIX

UIX propose plusieurs actions personnalisées utilisables dans les tableaux de bord Home Assistant. Elles sont appelées avec `action: fire-dom-event` ; l'objet `uix:` indique l'action et l'objet `data:` contient ses paramètres. Vous pouvez les utiliser avec toute carte prenant en charge `fire-dom-event`, notamment les cartes standard de Home Assistant.

::: info
Les paramètres de l'objet `data:` d'une action UIX dépendent de l'événement Home Assistant appelé et ne sont pas définis par UIX. La configuration comporte donc plusieurs clés `action`, ce qui peut prêter à confusion. Chacune a toutefois son rôle. En cas de problème, suivez la configuration indiquée pour l'action UIX concernée.

:::
```yaml
# ... card config
  tap_action:
    action: fire-dom-event
    uix:
      action: <action>
      data:
        <action-data>
```

::: info
`action: clear_cache` et `action: more_info` sont également acceptés et correspondent respectivement à `action: clear-cache` et `action: more-info`.

:::
<span id="clear-cache-clearing-home-assistant-frontend-cache"></span>

## `clear-cache` — vider le cache du frontend Home Assistant

Cette action vide le cache de l'application frontend Home Assistant et recharge le navigateur, sans toucher à `localStorage`. Elle est pratique lorsque l'option est cachée dans un menu de débogage. Elle vide également d'autres données du cache de l'application ; `localStorage`, qui contient notamment l'identifiant du navigateur Browser Mod, reste intact.

| Configuration | Paramètre | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `action: clear-cache` | — | — | Vide le cache de l'application Home Assistant et recharge le navigateur. |
| `data:` | — | — | Non utilisé |

Exemple de bouton pour vider le cache et recharger la page :

```yaml
show_name: true
show_icon: true
type: button
name: Clear Frontend Cache
tap_action:
  action: fire-dom-event
  uix:
    action: clear-cache
```

## `event` — envoyer un événement du navigateur

Envoie un [`CustomEvent`](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent) sur `window`. Cela permet de relier l'action d'un bouton à une interaction UIX Broker dans le realm `browser`, sans ajouter d'écouteur `fire-dom-event` chargé de déballer un autre événement.

| Configuration | Paramètre | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `action: event` | — | — | Envoie un `CustomEvent` du navigateur sur `window`. |
| `name` | **OBLIGATOIRE** | — | Nom de l'événement. |
| `data` | — | `{}` | Propriété `detail` de l'événement. |

Pour une action de tableau de bord classique, l'événement est envoyé sur `window`. Pour une directive `button` d'UIX Broker, UIX l'envoie automatiquement depuis le point d'insertion du bouton — sa cible `after`, sa cible `before` ou l'ancre de la directive — avec `bubbles: true` et `composed: true`. L'interaction Broker qui le reçoit peut donc utiliser une ancre de chemin d'événement telle que `target`, `<` ou `<$`, sans rechercher à nouveau un chemin absolu `select_tree`.

Par exemple, ce bouton Broker envoie l'événement `toggle-yaml-mode` depuis son point d'insertion :

```yaml
- type: button
  before: $ ha-automation-sidebar $$ ha-automation-sidebar-card $ ha-dialog-header slot:nth-of-type(3) ha-dropdown
  icon: mdi:code-braces
  tap_action:
    action: fire-dom-event
    uix:
      action: event
      name: toggle-yaml-mode
      data:
        source: sidebar-button
```

Lorsqu'un spark Formulaire de Forge déclenche l'action `event`, ses valeurs actuelles sont ajoutées aux données de l'action et donc au `detail` de l'événement.

## `more-info` — afficher les informations détaillées d'une entité

Affiche la boîte de dialogue Home Assistant des informations détaillées. Vous pouvez choisir la vue affichée à son ouverture.

| Configuration | Paramètre | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `action: more-info` | — | — | Affiche la boîte de dialogue des informations détaillées avec les options d'entité et de vue définies dans `data:`. |
| `data:` | — | — | Options d'entité et de vue pour les informations détaillées. |
| | `entity` | — | Identifiant de l'entité à afficher. |
| | `view` | `info` | Vue initiale de la boîte de dialogue : `info`, `history`, `settings`, `related`, `add_to` ou `details`. |

Exemple d'affichage des informations détaillées avec la vue historique :

```yaml
type: tile
entity: light.bed_light
tap_action:
  action: fire-dom-event
  uix:
    action: more-info
    data:
      entity: light.bed_light
      view: history
```

## `toast` — afficher une notification Home Assistant

Exemple canonique avec texte secondaire, icône et action gardant la notification ouverte :

```yaml
type: tile
entity: light.bed_light
tap_action:
  action: fire-dom-event
  uix:
    action: toast
    data:
      message: "Bed Light"
      supportingText: "The light can be controlled from this notification."
      duration: 10000
      dismissable: true
      bottomOffset: 550
      action:
        icon: mdi:lightbulb
        text: Toggle bed light
        keepOpen: true
        tap_action:
          action: perform-action
          perform_action: light.toggle
          target:
            entity_id: light.bed_light
```

::: info À partir de 9.2.0
`supportingText` affiche un texte secondaire sous `message`, sous forme de chaîne ou d'objet `translationKey` avec `args` optionnel. `action.icon` et `secondary_action.icon` acceptent un nom d'icône ou chemin SVG. Un seul chemin avec viewBox `0 0 24 24` est accepté. Après deux secondes sans icône ou pour un format non pris en charge, le texte est utilisé, sinon le nom d'icône. Le texte associé à l'icône est son libellé accessible. `action.keepOpen` et `secondary_action.keepOpen` gardent la notification après l'action si `true` ; valeur initiale `false`.
:::

Affiche une notification temporaire (toast) de Home Assistant.

| Configuration | Paramètre | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `action: toast` | — | — | Affiche une notification temporaire Home Assistant avec les options de `data:`. |
| `data:` | — | — | Options de la notification. |
| | `id` | — | Identifiant de la notification. Réutilisez le même identifiant pour remplacer une notification existante. |
| | `message` | **OBLIGATOIRE** | Chaîne ou objet. Une chaîne n'est pas traduite. Pour utiliser une traduction Home Assistant, indiquez un objet avec `translationKey` et, éventuellement, `args`. |
| | `duration` | `4000` | Durée d'affichage en millisecondes. Toute valeur inférieure à 4 000 est ramenée à 4 000 (4 secondes). Utilisez `-1` pour un affichage permanent ; une nouvelle notification la remplacera. |
| | `dismissable` | `false` | Affiche une icône de fermeture qui permet à l'utilisateur de masquer immédiatement la notification. |
| | `bottomOffset` | `0` | Décalage vertical positif par rapport au bas de la fenêtre du navigateur. Les notifications apparaissent à `--ha-space-4` (16 px par défaut) au-dessus de la limite de la zone sûre. |
| | `action` | — | Si elle est définie, affiche un bouton qui exécute `action.tap_action` au clic. |
| | `action.primary` | — | Si la valeur est `true`, affiche le bouton `action` avec le style principal rempli. La variante du bouton est toujours `brand`. |
| | `supportingText` | — | Texte secondaire ou objet de traduction. |
| | `action.text` | Obligatoire sans `action.icon` | Texte ou traduction ; libellé accessible de l'icône. |
| | `action.icon` | Obligatoire sans `action.text` | Nom d'icône ou chemin SVG. |
| | `action.keepOpen` | `false` | Garder la notification après l'action. |
| | `action.tap_action` | **OBLIGATOIRE** | Configuration d'action Home Assistant. |
| | `secondary_action` | — | Si elle est définie, affiche à gauche du bouton `action` un bouton qui exécute `secondary_action.tap_action`. |
| | `secondary_action.primary` | — | Si la valeur est `true`, affiche le bouton `secondary_action` avec le style principal rempli. La variante du bouton est toujours `brand`. |
| | `secondary_action.text` | Obligatoire sans `secondary_action.icon` | Texte ou traduction de la seconde action. |
| | `secondary_action.icon` | Obligatoire sans `secondary_action.text` | Icône de la seconde action. |
| | `secondary_action.keepOpen` | `false` | Garder la notification après la seconde action. |
| | `secondary_action.tap_action` | **OBLIGATOIRE** | Configuration d'action Home Assistant. |

Exemple de notification avec une action dont le libellé est traduit :

```yaml
type: tile
entity: light.bed_light
tap_action:
  action: fire-dom-event
  uix:
    action: toast
    data:
      message: "Bed Light"
      duration: 10000
      dismissable: true
      bottomOffset: 550
      action:
        primary: true
        text:
          translationKey: ui.dialogs.more_info_control.light.toggle
        tap_action:
          action: perform-action
          perform_action: light.toggle
          target:
            entity_id: light.bed_light
      secondary_action:
        text: Custom
        tap_action:
          action: perform-action
          perform_action: light.toggle
          target:
            entity_id: light.ceiling_lights
```

![Exemple d'action de notification UIX](../assets/page-assets/extras/extra-toast-action.gif)

## `popover` — afficher un popover Home Assistant ancré {#popover}

::: info UIX 9.0.0
`timeout` nécessite Home Assistant **2026.11.0 ou ultérieur**.
:::

Affiche un popover adaptatif Home Assistant à côté de l'élément qui a déclenché l'action `ll-custom`. Il inclut le bouton de fermeture accessible standard de Home Assistant et se supprime après sa fermeture.

| Configuration | Paramètre | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `action: popover` | — | — | Affiche un popover adaptatif avec les options de `data:`. |
| `data:` | — | — | Options du popover. |
| | `target` | Source de l'action | `Element` DOM auquel ancrer le popover. `none` affiche un dialogue adaptatif centré sous le shadow root de Home Assistant. |
| | `title` | — | Définit `headerTitle`. |
| | `subtitle` | — | Définit `headerSubtitle`. |
| | `subtitle_position` | `below` | Définit `header-subtitle-position` : `above` ou `below`. |
| | `width` | `small` | Largeur : `small`, `large` ou `full`. |
| | `timeout` | `0` | Ferme automatiquement le popover après ce nombre de millisecondes depuis son ouverture. Omettre ce paramètre ou utiliser `0` désactive le délai. Entier de `0` à `2147483647`. |
| | `without_header` | `false` | Masque l'en-tête et son bouton de fermeture. <kbd>Échap</kbd> ferme toujours le popover sauf si `dismissible` vaut `false`. |
| | `dismissible` | `true` | Autorise le bouton de fermeture, <kbd>Échap</kbd> et le clic à l'extérieur. Avec `false`, un bouton de pied de page est obligatoire. `dismissable` est accepté comme alias. |
| | `content` | — | Contenu HTML ; incompatible avec `card`. |
| | `card` | — | Configuration d'une carte Home Assistant ; incompatible avec `content`. |
| | `style` | — | Objet plat associant des propriétés CSS à des chaînes ou nombres, appliqué directement à `ha-adaptive-popover`. |
| | `uix` | — | Configuration de style UIX appliquée comme `dialog` avec la classe `type-uix-popover`. |
| | `icons` | — | Liste de boutons à icône dans l'en-tête. Chaque entrée nécessite `icon`. |
| | `buttons` | — | Boutons de pied de page facultatifs. Au moins un est obligatoire avec `dismissible: false`. |
| | `buttons.primary` | — | Bouton à l'extrémité principale du pied de page ; valeurs par défaut : `variant: brand`, `appearance: accent`. |
| | `buttons.secondary` | — | Bouton avant le bouton principal ; valeurs par défaut : `variant: neutral`, `appearance: filled`. |

`buttons.primary` et `buttons.secondary` utilisent les paramètres du [spark Bouton de Forge](../forge/sparks/button), sauf les paramètres de placement. Ils acceptent `label`, `icon`, `start_icon`, `end_icon`, `entity`, `size`, `variant`, `appearance`, `tap_action`, `hold_action` et `double_tap_action`. Les positions suivent le sens d'écriture : le bouton principal est à droite de gauche à droite, et à gauche de droite à gauche. Un bouton avec une action ferme le popover après l'exécution de l'action ; un bouton sans action le ferme au clic.

Si la carte contient un [spark Formulaire de Forge](../forge/sparks/form), ses valeurs actuelles sont ajoutées aux données des actions des deux boutons de pied de page. Le formulaire peut alors omettre ses propres boutons d'envoi et d'effacement.

Avec `timeout: 20000`, le popover se ferme après 20 secondes. Chaque popover possède son propre minuteur, démarré à l’ouverture et annulé en cas de fermeture anticipée. Les interactions ne réinitialisent pas ce minuteur. Il ferme aussi le popover avec `dismissible: false`, sans exécuter les actions du pied de page ni soumettre de formulaire.

```yaml
type: button
name: Quick controls
tap_action:
  action: fire-dom-event
  uix:
    action: popover
    data:
      title: Bed light
      timeout: 20000
      card:
        type: tile
        entity: light.bed_light
```

Avec `target: none`, le même contenu apparaît dans un dialogue adaptatif centré. Une intégration ou un appelant personnalisé peut fournir un véritable élément DOM comme `target` pour choisir une autre ancre.

Chaque entrée `icons` utilise le bouton rond natif de Home Assistant et doit définir `icon`. `label` fournit son nom accessible. Elle accepte `entity`, `color`, `tap_action`, `hold_action` et `double_tap_action`. Les icônes d'en-tête ne ferment pas le popover ; elles conviennent aux paramètres ou à l'aide.

Utilisez `style` pour les propriétés directes du popover et `uix` pour styliser l'en-tête, le pied de page et les éléments internes avec la navigation DOM habituelle. Les données d'action sont accessibles aux modèles via `config`. Une carte créée avec `card` reçoit la classe `uix-popover-card`. `.uix-popover-card` permet de définir les propriétés CSS personnalisées sur l'hôte de la carte ; `".uix-popover-card $"` cible l'intérieur de son shadow root.

Cet exemple original affiche du contenu HTML lorsque le bouton est activé :

```yaml
type: button
show_icon: false
name: Popover
tap_action:
  action: fire-dom-event
  uix:
    action: popover
    data:
      title: Bed light
      subtitle: Quick controls
      subtitle_position: above
      width: small
      content: |
        <p>You can toggle the light using the primary action.</p>
        <p>You can navigate to config/dashboard with the cog icon.</p>
      style:
        "--ha-dialog-border-radius": 12px
      uix:
        style:
          "$": |
            .content-wrapper {
              --dialog-content-padding: 0 var(--ha-space-6) var(--ha-space-6);
            }
      icons:
        - icon: mdi:cog
          label: Settings
          tap_action:
            action: navigate
            navigation_path: /config/dashboard
      buttons:
        secondary:
          label: Cancel
        primary:
          label: Toggle
          entity: light.bed_light
          tap_action:
            action: toggle
```

![Popover avec contenu HTML](../assets/page-assets/extras/extra-popover-action.gif)

Remplacez `content` par `card` pour afficher une carte. Cet exemple original retire aussi la bordure et l'arrière-plan de la carte :

```yaml
type: button
show_icon: false
name: Popover
tap_action:
  action: fire-dom-event
  uix:
    action: popover
    data:
      title: Bed light
      subtitle: Quick controls
      subtitle_position: above
      width: small
      card:
        type: entities
        entities:
          - light.bed_light
      uix:
        style: |
          .uix-popover-card {
            --ha-card-border-width: 0px;
            --ha-card-background: none;
          }
```

![Popover avec carte Home Assistant](../assets/page-assets/extras/extra-popover-action-card.gif)

## `javascript` — exécuter du JavaScript dans la session du navigateur

Exécute du code JavaScript dans la session du navigateur. L'objet `hass` est disponible, ainsi qu'un objet facultatif `variables`.

::: warning
Cette action exécute du JavaScript arbitraire dans la session frontend Home Assistant actuelle. N'utilisez que du code et une configuration de confiance ; ce code peut accéder aux données disponibles dans la session du navigateur.

:::
| Configuration | Paramètre | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `action: javascript` | — | — | Exécute du JavaScript avec les options définies dans `data:`. |
| `data:` | — | — | Options JavaScript. |
| | `code` | **OBLIGATOIRE** | Code JavaScript à exécuter. |
| | `variables` | `{}` | Objet de variables facultatif. Chaque variable nommée est accessible en JavaScript avec `variables.<name>`. Les valeurs peuvent être de n'importe quel type. |

Exemple d'action JavaScript utilisant une variable et l'objet `hass` pour éteindre une lumière :

```yaml
type: tile
entity: light.bed_light
tap_action:
  action: fire-dom-event
  uix:
    action: javascript
    data:
      variables:
        entity_id: light.bed_light
      code: |
        console.log("UIX: Custom javascript action executed!");
        hass.callService("light", "turn_off", {}, { entity_id: variables.entity_id });
```

Lorsqu'un spark Formulaire de Forge déclenche l'action `javascript`, ses valeurs actuelles sont ajoutées à `data.variables`. Le code y accède avec `variables.<nom_du_champ>`.

## `locked_action` : action après validation d’un verrou {#locked_action}

`locked_action` exécute une action HA du frontend après validation d’un verrou du frontend ou sécurisé. Définissez un [verrou sécurisé](../forge/sparks/lock.md#define-secure-locks), puis référencez son identifiant :

```yaml
tap_action:
  action: fire-dom-event
  uix:
    action: locked_action
    data:
      secure_locks: household
      locked_action:
        action: toggle
```

`secure_locks` accepte un identifiant ou une liste ordonnée. Sinon, `locks` accepte des objets de verrous du frontend avec `permissive` facultatif. Ne combinez pas ces deux clés. `code_dialog` personnalise les libellés ; `entity` fournit la cible de l’action imbriquée. UIX ne lance l’action du frontend qu’après vérification. Les autorisations HA restent applicables ; ce verrou n’empêche pas les appels API autorisés par ailleurs.

### Substitutions des données d’action {#action-data-substitutions}

La `locked_action` du frontend et `unlocked_action` d’un verrou Forge/Broker remplacent les valeurs exactes `$uix.*` récursivement dans les mappings et listes de `data`. Les autres chaînes, noms d’actions, cibles et clés restent inchangés.

| Jeton | Valeur |
| --- | --- |
| `$uix.user` ou `$uix.user.name` | Nom de l’utilisateur HA actuel ou `null`. |
| `$uix.user.id` | Identifiant utilisateur ou `null`. |
| `$uix.user.is_admin` | L’utilisateur est-il administrateur ? |
| `$uix.retry` ou `$uix.retry.count` | `0` après un déverrouillage réussi. |
| `$uix.browser` ou `$uix.browser_id` | Identifiant Browser Mod, `CAST` ou `null`. |

Les actions de tentative et d’échec des verrous sécurisés utilisent plutôt les [modèles Home Assistant natifs](../forge/sparks/lock.md#retry-actions).
