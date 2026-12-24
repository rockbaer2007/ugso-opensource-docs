---
title: Spark Lock
description: Verrous du frontend et verrous sécurisés gérés sur le backend pour les éléments Forge.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/cd575278a135f228e2974b498233967023137d17/docs/source/forge/sparks/lock.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 24/12/2026. Base stable **10.0.0**, aperçu **10.1.0-beta.8** explicitement indiqué. Home Assistant **2026.12.0** minimum.

# Spark Lock

Le spark `lock` recouvre un élément jusqu’à la validation d’un code PIN, d’une phrase secrète ou d’une confirmation. Les mêmes verrous sécurisés sont utilisés par la [directive Broker](../../broker/directives.md#lock) et [`locked_action`](../../extras/uix-actions.md#locked_action).

::: warning Verrou d’interface
Ce verrou ne remplace pas les autorisations Home Assistant. Une personne autorisée à lancer l’action depuis une autre interface ou API peut contourner la superposition.
:::

<a id="define-backend-locks"></a>
## Définir les verrous sécurisés {#define-secure-locks}

Définissez les verrous dans l’interface HA, dans des fichiers YAML enregistrés, ou dans les deux. Les noms d’utilisateurs et les codes restent sur le backend. Les définitions des verrous du frontend sont envoyées au navigateur. Les titres et textes de confirmation lui sont également transmis : aucun secret ni `!secret` n’y est autorisé.

### Configuration par l’interface

Ouvrez **Paramètres → Appareils et services → UI eXtension → Configurer → Manage UI secure locks** pour ajouter, modifier ou supprimer un verrou nommé. Saisissez son identifiant et sa configuration comme objet. Dans cet éditeur YAML, une référence de secret doit être entre guillemets : `code: "!secret household_lock_code"`.

### Fichiers de verrous sécurisés

Créez un fichier YAML avec un mapping racine `uix_locks`, puis enregistrez son chemin via **Manage secure lock files → Register a secure lock file**. Les chemins sont absolus ou relatifs au dossier de configuration HA. Ne placez jamais ces fichiers dans `www` et n’enregistrez pas un fichier Foundry ou Broker comme fichier de verrous. `!secret` est accepté pour les valeurs privées ; les autres tags, dont `!include`, ne sont pas pris en charge ici. UIX ne crée pas de fichier par défaut.

Les fichiers suivants remplacent les identifiants identiques des précédents ; les verrous de l’interface ont priorité. UIX recherche les modifications des fichiers à la résolution d’un verrou. Après modification, **Reload secure lock files** ou **Outils de développement → YAML → UIX Locks** actualisent les superpositions sans redémarrage de HA. Le bouton YAML signale aussi les fichiers absents ou invalides.

```yaml
uix_locks:
  household:
    code: !secret household_lock_code
    admins: true
    retry_delay: 2s
    max_retries: 3
    max_retries_delay: 30s
  guest:
    users: [Guest]
    code: !secret guest_lock_code
```

Dans `secrets.yaml`, mettez les codes numériques entre guillemets pour conserver les zéros initiaux. Le navigateur apprend seulement si le code sélectionné est entièrement numérique, afin de choisir le clavier adapté. `users` et `except` désignent les noms d’affichage HA. Chaque nom doit identifier exactement un utilisateur HA, y compris les comptes inactifs et système. Un nom absent ou ambigu bloque tout le monde, administrateurs compris, même avec `@allow`. Corrigez les références après un changement de nom et résolvez les doublons.

`admins: true` ajoute les administrateurs, exclus par défaut d’un verrou général. `active: false` indique une règle inactive correspondante. `active` accepte aussi un modèle HA booléen, exécuté sur le backend sans `config` Forge, élément ou variable DOM. `confirmation` accepte `true`, un texte ou un mapping avec `title` et `text`.

Les confirmations acceptent les modèles HA avec `user`, `browser`, `panel` et `hash`. Pour Forge, `config` contient la configuration Forge et `config.element` celle de l’élément. Pour Broker, `config` contient celle de la cible si disponible, sinon la directive ; pour `locked_action`, les données de l’action. Une erreur de modèle empêche la validation et est signalée dans la console du navigateur.

::: info Version de développement
Cet ajout décrit `dev` jusqu’à `923e897` (manifeste : 10.1.0-beta.2). Le commit corrige aussi les confirmations avec modèles qui échouaient silencieusement pour les non-administrateurs. Aucune garantie de présence dans un tag bêta déjà publié. La base stable reste 10.0.0 ; aucun nouveau test d’exécution HA.
:::

```yaml
confirmation:
  title: First Lock
  text: "{{ entity_name(config.element.entity) }}"
```

### Options des verrous sécurisés

| Clé | Défaut | Signification |
| --- | --- | --- |
| `code` ou `pin` | — | PIN ou phrase secrète ; guillemets pour conserver les zéros initiaux. |
| `users` | — | Noms d’affichage explicitement concernés. |
| `except` | — | Exceptions d’un verrou général sans `users`. |
| `admins` | `false` | Inclure aussi les administrateurs. |
| `active` | `true` | Booléen ou modèle du backend. |
| `confirmation` | — | `true`, texte ou mapping `title`/`text` ; visible dans le navigateur. |
| `retry_delay` | `0` | Délai après un code incorrect ; au moins une seconde effective. |
| `max_retries` | — | Seuil de tentatives avant délai prolongé et action d’échec. |
| `max_retries_delay` | `30s` | Durée du délai prolongé. |
| `retry_action` | — | Action du backend après chaque code incorrect. |
| `failed_action` | — | Action supplémentaire au seuil `max_retries`. |

## Utiliser un verrou {#use-a-lock}

```yaml
forge:
  sparks:
    - type: lock
      secure_locks: household
```

Une liste permet de référencer plusieurs règles. L’entrée réservée `@allow` est autorisée seulement en dernière position et permet l’accès aux utilisateurs sans verrou correspondant.

```yaml
secure_locks:
  - household
  - guest
  - "@allow"
```

UIX examine d’abord les verrous actifs. Une règle nommant explicitement l’utilisateur est plus précise qu’une règle générale ; à égalité, l’ordre de la liste tranche. Sans correspondance active, une règle inactive correspondante autorise l’accès. Sinon `@allow` l’autorise ; en son absence, les administrateurs contournent le verrou et les autres utilisateurs restent bloqués. Un identifiant absent ou dupliqué, `@allow` mal placé, une configuration invalide ou un backend indisponible laissent l’élément verrouillé.

Si un verrou ne peut pas être résolu, UIX demande aux administrateurs de vérifier la configuration et la connexion ; les autres utilisateurs sont invités à contacter leur administrateur. Un utilisateur normalement bloqué ne reçoit pas d’erreur de configuration.

## Choisir une cible avec `for` {#targeting-specific-elements-with-for}

`for` utilise la [navigation DOM](../../concepts/dom.md), dont `$` pour traverser les Shadow Roots. Cet exemple verrouille une ligne entière :

```yaml
type: entities
grid_options:
  columns: 6
entities:
  - type: custom:uix-forge
    forge:
      mold: row
      sparks:
        - type: lock
          for: $ hui-generic-entity-row
          secure_locks: household
    element:
      entity: light.bed_light
```

![Ligne verrouillée](../../assets/page-assets/forge/sparks/lock-for.gif)

::: warning Lignes d’entités
Les lignes d’une carte Entities utilisent `display: inline`. La superposition peut donc verrouiller la ligne entière, mais pas ses éléments internes.
:::

### Badges comme cibles

Pour `hui-badge`, notamment avec `mold: badge`, la superposition est attachée à la surface du badge. Le défaut est `left: 24px` sans décalage vertical. Un `icon_position` explicite remplace entièrement ce défaut ; conservez `left: 24px` si nécessaire lors de l’ajout d’un décalage vertical.

```yaml
type: custom:uix-forge
forge:
  mold: badge
  sparks:
    - type: lock
      icon_position:
        top: -10px
        left: 24px
      secure_locks: household
element:
  type: entity
  entity: sensor.backup_next_scheduled_automatic_backup
```

## Verrous du frontend {#frontend-locks}

Les anciens `locks` restent disponibles. Leurs codes et leur configuration sont visibles par les destinataires dans le navigateur. Utilisez `secure_locks` pour garder un code privé. Associer les deux clés est invalide et laisse l’élément verrouillé.

```yaml
forge:
  sparks:
    - type: lock
      locks:
        - code: "1234"
          admins: true
      permissive: true
```

Le frontend sélectionne la première entrée active correspondante, sinon la première inactive correspondante. Sans correspondance, `permissive: true` autorise l’accès ; les administrateurs contournent également le verrou par défaut. Compteurs et délais sont locaux au navigateur, et `retry_action`/`failed_action` sont des actions du frontend. Les verrous sécurisés utilisent `secure_locks`, `"@allow"` et un état/des actions sur le backend.

Sans `locks` ni `secure_locks`, la liste du frontend est vide : les administrateurs accèdent à l’élément, les autres seulement avec `permissive: true`. Un tag YAML bloqué dans `code` ou `pin` invalide le verrou. Remplacez la valeur ou migrez vers `secure_locks`. L’ancienne clé de préversion `backend_locks` doit devenir `secure_locks` ; elle n’est plus valide.

## Actions des tentatives incorrectes {#retry-actions}

`retry_delay` et `max_retries_delay` acceptent des millisecondes numériques ou des durées comme `2s` et `1m`. `max_retries` définit le seuil. Au moins une seconde est imposée après un code incorrect. L’état est partagé entre clients pour chaque utilisateur et verrou durant l’exécution de HA ; il est réinitialisé au redémarrage de HA.

`retry_action` s’exécute après chaque code incorrect, et `failed_action` s’ajoute au seuil. Ce sont des mappings d’actions de script HA exécutés sur le backend avec le contexte de l’utilisateur authentifié. Les modèles HA natifs reçoivent `user.id`, `user.name`, `user.is_admin`, `retry` et `browser_id`. L’identifiant du navigateur provient du client et ne doit pas servir à décider des autorisations.

```yaml
uix_locks:
  household:
    code: !secret household_lock_code
    max_retries: 3
    failed_action:
      action: persistent_notification.create
      data:
        title: UIX lock attempt
        message: "{{ user.name }} entered an incorrect code {{ retry }} times."
```

## Options du spark {#spark-options}

`action` choisit `tap`, `hold` ou `double_tap`. `duration` est la durée déverrouillée, de 3000 millisecondes par défaut. `code_dialog` accepte `title`, `submit_text`, `cancel_text`. L’icône se règle avec `icon_locked`, `icon_unlocked`, `icon_locked_color`, `icon_unlocked_color`, `icon_position` et `icon_size`. `unlocked_action` lance une action HA sur `entity`, ou `element_tap`, `element_hold`, `element_double_tap` déclenchent l’action correspondante de l’élément.

## Apparence de la superposition {#customizing-the-overlay-appearance}


La superposition de verrou utilise les propriétés CSS personnalisées suivantes. Définissez-les dans `uix.style` de l'élément Forge ou dans un thème pour personnaliser son apparence :

L’ordre de superposition par défaut maintient la superposition sous l’en-tête du dashboard et la barre latérale de Home Assistant lorsqu’ils partagent le même contexte d’empilement. Si du contenu de carte apparaît au-dessus, ajustez `--uix-lock-z-index` ou le contexte d’empilement de la carte. Une valeur plus élevée peut aussi placer la superposition au-dessus de l’en-tête.

| Variable CSS | Valeur par défaut | Description |
| --- | --- | --- |
| `--uix-lock-z-index` | `3` | Ordre de superposition. |
| `--uix-lock-display` | `block` | Valeur CSS `display` de la superposition. À ajuster si la position doit être adaptée à la cible. |
| `--uix-lock-opacity` | `0.5` | Opacité de la superposition, icône et arrière-plan compris. |
| `--uix-lock-background` | `transparent` | Arrière-plan lorsque l'élément est verrouillé. |
| `--uix-lock-background-unlocked` | `none` | Arrière-plan lorsque l'élément est déverrouillé. Par défaut, aucun arrière-plan n'est affiché afin que `--uix-lock-background` ne s'applique pas à cet état. |
| `--uix-lock-background-blocked` | `--uix-lock-background` | Arrière-plan lorsque le verrou bloque définitivement l'accès (aucun moyen de déverrouillage, sauf moule `row`). |
| `--uix-lock-border-radius` | `inherit` | Rayon de bordure de la superposition, hérité de la cible. |
| `--uix-lock-icon-size` | `24px` ; `12px` pour `ha-tile-icon` | Taille de l'icône de verrou. Remplace toute valeur `icon_size` définie dans la configuration du spark. |
| `--uix-lock-icon-background` | `none` | Arrière-plan de l'élément icône. Permet, par exemple, d'ajouter une pastille ou un cercle coloré. |
| `--uix-lock-icon-background-unlocked` | `--uix-lock-icon-background` | Arrière-plan de l'icône lorsque le verrou est ouvert. À défaut, utilise `--uix-lock-icon-background`. |
| `--uix-lock-icon-background-blocked` | `--uix-lock-icon-background` | Arrière-plan de l'icône lorsque l'accès est bloqué définitivement. À défaut, utilise `--uix-lock-icon-background`. |
| `--uix-lock-icon-border-radius` | `none` ; `50%` pour `ha-tile-icon` | Rayon de bordure de l'icône. Utilisez `50%` pour un cercle ou une grande valeur, par exemple `50px`, pour une pastille allongée. |
| `--uix-lock-icon-padding` | `0` ; `2px` lorsque la cible est `ha-tile-info` | Marge intérieure autour de l'icône, entre celle-ci et son arrière-plan. |
| `--uix-lock-icon-position` | `none` | Valeur CSS `translate` appliquée à l'icône, par exemple `30px 6px`. Utile pour la positionner uniquement en CSS lorsque `icon_position` n'est pas configuré. |
| `--uix-lock-icon-fade-duration` | `2s` | Durée du fondu de l'icône lors du déverrouillage ; utilisée uniquement si `icon_unlocked` n'est pas défini. |
| `--uix-lock-row-background` | `--uix-lock-background` | Arrière-plan de la superposition lorsque le moule Forge est `row`. |
| `--uix-lock-row-border-radius` | `--uix-lock-border-radius` | Rayon de bordure de la superposition lorsque le moule Forge est `row`. |
| `--uix-lock-row-outlined-blocked` | `none` | Valeur CSS `outline` de la superposition dans le moule `row` lorsque l'accès est bloqué définitivement. |
| `--uix-lock-cursor` | `pointer` | Curseur affiché sur la superposition dans tous les états. Les variables spécifiques ci-dessous peuvent le remplacer. |
| `--uix-lock-cursor-locked` | `--uix-lock-cursor` | Curseur affiché lorsque la superposition est verrouillée. |
| `--uix-lock-cursor-unlocked` | `--uix-lock-cursor` | Curseur affiché lorsque la superposition est déverrouillée. |
| `--uix-lock-cursor-blocked` | `--uix-lock-cursor` | Curseur affiché lorsque l'accès est bloqué définitivement. |



### Exemples de style

Ces exemples règlent les arrière-plans verrouillés/déverrouillés et la présentation sur une icône Tile. Créez d’abord le verrou référencé `household`.

```yaml
type: entities
grid_options:
  columns: 6
entities:
  - type: custom:uix-forge
    forge:
      mold: row
      sparks:
        - type: lock
          for: $ hui-generic-entity-row
          duration: 5s
          icon_unlocked: mdi:lock-open-variant-outline
          secure_locks: household
      uix:
        style: |
          :host {
            --uix-lock-background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24'%3E%3Cpath fill='red' fill-opacity='.18' d='M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z'/%3E%3C/svg%3E") 0 0/20px 20px repeat, rgba(200,0,0,0.08);
            --uix-lock-background-unlocked: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24'%3E%3Cpath fill='green' fill-opacity='.08' d='M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z'/%3E%3C/svg%3E") 0 0/20px 20px repeat, rgba(0,200,0,0.04);
            --uix-lock-opacity: 1;
            --uix-lock-border-radius: 8px;
          }
    element:
      entity: light.bed_light
```

![Style de la superposition](../../assets/page-assets/forge/sparks/lock-styling.gif)

```yaml
type: custom:uix-forge
forge:
  mold: card
  sparks:
    - type: lock
      for: hui-tile-card $ ha-tile-icon
      icon_unlocked: mdi:lock-open-outline
      duration: 5s
      secure_locks: household
  uix:
    style: |
      :host {
        --uix-lock-opacity: 1;
        --uix-lock-icon-color: white;
        --uix-lock-icon-background: red;
        --uix-lock-icon-background-unlocked: green;
      }
element:
  type: tile
  entity: light.bed_light
```

![Verrou sur l’icône Tile](../../assets/page-assets/forge/sparks/lock-styling-tile-badge.gif)
