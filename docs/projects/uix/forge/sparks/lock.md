---
title: Lock Spark
description: Frontend-Sperren und sichere, auf dem Backend verwaltete Sperren für Forge-Elemente.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/cd575278a135f228e2974b498233967023137d17/docs/source/forge/sparks/lock.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 24.12.2026. Stabile Basis **10.0.0**, Vorschau **10.1.0-beta.8** ausdrücklich gekennzeichnet. Home Assistant ab **2026.12.0**.

# Lock Spark

Der `lock`-Spark überlagert ein Element bis zur erfolgreichen PIN-, Passphrase- oder Bestätigungsabfrage. Dieselben sicheren Sperren verwenden die [Broker-Direktive](../../broker/directives.md#lock) und [`locked_action`](../../extras/uix-actions.md#locked_action).

::: warning Bediensperre
Die Sperre ersetzt keine Home-Assistant-Berechtigung. Wer eine Aktion über eine andere Oberfläche oder API ausführen darf, kann die Überlagerung umgehen.
:::

<a id="define-backend-locks"></a>
## Sichere Sperren definieren {#define-secure-locks}

Sichere Sperren werden in der HA-Oberfläche, in registrierten YAML-Dateien oder kombiniert definiert. Benutzernamen und Codes bleiben auf dem Backend. Frontend-Sperren werden dagegen an den Browser übertragen. Titel und Texte einer Bestätigung erreichen ebenfalls den Browser: Dort sind Geheimnisse und `!secret` nicht erlaubt.

### Sichere Sperren über die Oberfläche

Öffne **Einstellungen → Geräte & Dienste → UI eXtension → Konfigurieren → Manage UI secure locks**. Füge eine eindeutige ID mit ihrer Konfiguration als Objekt hinzu oder bearbeite/lösche vorhandene Sperren. Eine Secret-Referenz im UI-YAML-Editor wird gequotet: `code: "!secret household_lock_code"`.

### Sichere Sperrdateien

Lege eine YAML-Datei mit `uix_locks` als oberstem Mapping an und registriere sie über **Manage secure lock files → Register a secure lock file**. Pfade sind absolut oder relativ zum HA-Konfigurationsverzeichnis. Lege Sperrdateien niemals unter `www` ab und registriere keine Foundry-/Broker-Datei als Sperrdatei. Für private Werte ist `!secret` erlaubt; andere Tags einschließlich `!include` sind hier nicht unterstützt. UIX erstellt keine Standard-Sperrdatei.

Später registrierte Dateien überschreiben gleichnamige Einträge früherer Dateien; UI-Sperren haben Vorrang. Beim Auflösen einer Sperre prüft UIX die Dateien auf Änderungen. Nach einer Bearbeitung laden **Reload secure lock files** oder **Entwicklerwerkzeuge → YAML → UIX Locks** vorhandene Überlagerungen ohne HA-Neustart neu. Der YAML-Knopf meldet auch ungültige oder fehlende Dateien.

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

Quote numerische Codes in `secrets.yaml`, um führende Nullen zu erhalten. Der Browser erfährt lediglich, ob der gewählte Code ausschließlich Ziffern enthält, damit HA die passende Eingabe anzeigen kann. `users` und `except` beziehen sich auf HA-Anzeigenamen. Jeder Name muss genau einen HA-Benutzer bezeichnen, einschließlich inaktiver und Systembenutzer. Fehlende oder mehrdeutige Namen sperren alle Benutzer einschließlich Administratoren, auch mit `@allow`. Nach Umbenennungen Einträge anpassen und doppelte Anzeigenamen auflösen.

`admins: true` bezieht Administratoren zusätzlich ein; allgemeine Sperren schließen sie sonst aus. `active: false` kennzeichnet einen passenden inaktiven Eintrag. `active` darf auch ein HA-Template mit booleschem Ergebnis sein. Es läuft auf dem Backend ohne Forge-`config`, Element- oder DOM-Variablen. `confirmation` akzeptiert `true`, Text oder ein Mapping mit `title` und `text`.

Bestätigungstexte unterstützen HA-Templates mit `user`, `browser`, `panel` und `hash`. Bei Forge enthält `config` die Forge-Konfiguration und `config.element` das erzeugte Element. Bei Broker ist `config` die Zielkonfiguration, sofern verfügbar, sonst die Direktive; bei `locked_action` sind es die Aktionsdaten. Ein Template-Fehler verhindert die erfolgreiche Abfrage und wird in der Browserkonsole gemeldet.

::: info Entwicklungsstand
Diese Ergänzung beschreibt `dev` bis `923e897` (Paketmanifest: 10.1.0-beta.2). Der Commit behebt auch still fehlschlagende Bestätigungs-Templates für Nicht-Administratoren. Daraus folgt keine Zusage für einen bereits veröffentlichten Beta-Tag. Die stabile Basis bleibt 10.0.0; keine neue HA-Laufzeitprüfung.
:::

```yaml
confirmation:
  title: First Lock
  text: "{{ entity_name(config.element.entity) }}"
```

### Optionen sicherer Sperren

| Schlüssel | Standard | Bedeutung |
| --- | --- | --- |
| `code` oder `pin` | — | PIN/Passphrase; numerische Werte für führende Nullen quoten. |
| `users` | — | Explizit zugeordnete Anzeigenamen. |
| `except` | — | Ausnahmen einer allgemeinen Sperre ohne `users`. |
| `admins` | `false` | Administratoren zusätzlich einbeziehen. |
| `active` | `true` | Boolean oder Backend-Template. |
| `confirmation` | — | `true`, Text oder Mapping mit `title` und `text`; im Browser sichtbar. |
| `retry_delay` | `0` | Wartezeit nach falschen Codes; effektiv mindestens eine Sekunde. |
| `max_retries` | — | Fehlversuche bis zur verlängerten Sperre und Fehleraktion. |
| `max_retries_delay` | `30s` | Verlängerte Sperrdauer. |
| `retry_action` | — | Backend-Aktion nach jedem falschen Code. |
| `failed_action` | — | Zusätzliche Backend-Aktion bei `max_retries`. |

## Sperre verwenden {#use-a-lock}

```yaml
forge:
  sparks:
    - type: lock
      secure_locks: household
```

Mehrere Richtlinien werden als Liste referenziert. Der reservierte Eintrag `@allow` darf ausschließlich am Ende stehen und erlaubt als Ausweichregel Benutzern ohne passende Sperre den Zugriff.

```yaml
secure_locks:
  - household
  - guest
  - "@allow"
```

Zuerst werden aktive Sperren betrachtet. Eine explizite Benutzerzuordnung ist spezifischer als eine allgemeine Sperre; bei Gleichstand entscheidet die Listenreihenfolge. Ohne aktiven Treffer erlaubt ein passender inaktiver Eintrag den Zugriff. Fehlt auch dieser, erlaubt `@allow` den Zugriff; sonst umgehen Administratoren die Sperre und andere Benutzer bleiben gesperrt. Fehlende/doppelte IDs, falsche Position von `@allow`, ungültige Konfiguration oder ein nicht verfügbares Backend lassen das Element gesperrt.

Bei einer nicht auflösbaren Sperre weist UIX Administratoren auf Konfiguration und Verbindung hin; andere Benutzer sollen ihren Administrator kontaktieren. Eine regulär gesperrte Person erhält keinen Konfigurationsfehler.

## Ziel mit `for` wählen {#targeting-specific-elements-with-for}

`for` verwendet die [DOM-Pfadauswahl](../../concepts/dom.md), einschließlich `$` für Shadow Roots. Dieses Beispiel sperrt eine ganze Entitätszeile:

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

![Gesperrte Entitätszeile](../../assets/page-assets/forge/sparks/lock-for.gif)

::: warning Entitätszeilen
Zeilen einer Entities Card verwenden `display: inline`. Die Überlagerung kann deshalb nur die gesamte Zeile sperren, keine tieferen Unterelemente.
:::

### Badges als Ziel

Bei `hui-badge`, auch mit `mold: badge`, liegt die Überlagerung auf dem gerenderten Badge. Standard ist `left: 24px` ohne vertikalen Versatz. Ein eigenes `icon_position` ersetzt diese Vorgabe vollständig; für zusätzlichen Höhenversatz also bei Bedarf `left: 24px` mit angeben.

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

## Frontend-Sperren {#frontend-locks}

Die bisherigen `locks` bleiben unterstützt. Ihre Konfiguration und Codes sind für Empfänger im Browser sichtbar. Verwende `secure_locks`, wenn der Code privat bleiben muss. Beide Schlüssel zusammen sind ungültig und lassen das Element gesperrt.

```yaml
forge:
  sparks:
    - type: lock
      locks:
        - code: "1234"
          admins: true
      permissive: true
```

Frontend-Sperren wählen den ersten passenden aktiven Eintrag, sonst den ersten passenden inaktiven Eintrag. Ohne Treffer erlaubt `permissive: true` den Zugriff; Administratoren umgehen die Sperre standardmäßig ebenfalls. Fehlversuche und Wartezeiten sind lokal im Browser; `retry_action` und `failed_action` sind Frontend-Aktionen. Sichere Sperren verwenden dagegen `secure_locks`, `"@allow"` und Backend-Zustand/-Aktionen.

Ohne `locks` und `secure_locks` gilt die leere Frontend-Liste: Administratoren dürfen zugreifen; andere Benutzer nur mit `permissive: true`. Ein blockierter YAML-Tag in `code` oder `pin` macht die Sperre ungültig. Ersetze den Wert oder migriere auf `secure_locks`. Der frühere Vorschau-Schlüssel `backend_locks` muss in `secure_locks` umbenannt werden; er ist nicht mehr gültig.

## Aktionen bei Fehlversuchen {#retry-actions}

`retry_delay` und `max_retries_delay` akzeptieren Millisekunden als Zahl oder Zeitangaben wie `2s` und `1m`. `max_retries` legt die Fehlversuchsgrenze fest. Nach falschen Eingaben gilt mindestens eine Sekunde Pause. Der Zustand wird während der HA-Laufzeit je Benutzer und Sperre über alle Clients geteilt und beim HA-Neustart zurückgesetzt.

`retry_action` läuft nach jedem falschen Code, `failed_action` zusätzlich beim Grenzwert. Es sind HA-Script-Aktionsmappings, die auf dem Backend im Kontext des authentifizierten Benutzers laufen. Native HA-Templates erhalten `user.id`, `user.name`, `user.is_admin`, `retry` und `browser_id`. Die Browser-ID stammt vom Client und darf keine Berechtigungsentscheidung bestimmen.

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

## Spark-Optionen {#spark-options}

`action` wählt `tap`, `hold` oder `double_tap`. `duration` ist die entsperrte Zeit, standardmäßig 3000 Millisekunden. `code_dialog` nimmt `title`, `submit_text`, `cancel_text` an. Das Icon steuern `icon_locked`, `icon_unlocked`, `icon_locked_color`, `icon_unlocked_color`, `icon_position` und `icon_size`. `unlocked_action` führt eine normale HA-Aktion gegen `entity` aus oder löst mit `element_tap`, `element_hold` bzw. `element_double_tap` die entsprechende Aktion der Elementkonfiguration aus.

## Overlay anpassen {#customizing-the-overlay-appearance}


Die Standard-Stapelreihenfolge hält das Overlay unter der Dashboard-Kopfzeile und der Seitenleiste von Home Assistant, sofern sie denselben Stapelkontext teilen. Erscheint Karteninhalt über dem Overlay, passe `--uix-lock-z-index` oder den Stapelkontext der Karte an. Ein höherer Wert kann das Overlay auch über die Kopfzeile legen.

| CSS-Variable | Standard | Beschreibung |
| --- | --- | --- |
| `--uix-lock-z-index` | `3` | Stapelreihenfolge des Overlays. |
| `--uix-lock-display` | `block` | CSS-Display des Overlays. |
| `--uix-lock-opacity` | `0.5` | Deckkraft von Icon und Hintergrund zusammen. |
| `--uix-lock-background` | `transparent` | Hintergrundfarbe im gesperrten Zustand. |
| `--uix-lock-background-unlocked` | `none` | Hintergrundfarbe im entsperrten Zustand. |
| `--uix-lock-background-blocked` | `--uix-lock-background` | Hintergrund, wenn dauerhaft blockiert ist. |
| `--uix-lock-border-radius` | `inherit` | Rundung des Overlays. |
| `--uix-lock-icon-size` | `24px`, bei `ha-tile-icon` `12px` | Größe des Schlossicons. |
| `--uix-lock-icon-background` | `none` | Hintergrund des Iconelements. |
| `--uix-lock-icon-background-unlocked` | `--uix-lock-icon-background` | Icon-Hintergrund im entsperrten Zustand; fällt auf den allgemeinen Wert zurück. |
| `--uix-lock-icon-background-blocked` | `--uix-lock-icon-background` | Icon-Hintergrund bei dauerhafter Blockierung; fällt auf den allgemeinen Wert zurück. |
| `--uix-lock-icon-border-radius` | `none`, bei `ha-tile-icon` `50%` | Rundung des Iconelements. |
| `--uix-lock-icon-padding` | `0`, bei `ha-tile-info` `2px` | Innenabstand um das Icon. |
| `--uix-lock-icon-position` | `none` | CSS-`translate`, z. B. `30px 6px`. |
| `--uix-lock-icon-fade-duration` | `2s` | Dauer des Ausblendens, wenn kein `icon_unlocked` gesetzt ist. |
| `--uix-lock-row-background` | `--uix-lock-background` | Hintergrund bei `row`-Mold. |
| `--uix-lock-row-border-radius` | `--uix-lock-border-radius` | Rundung bei `row`-Mold. |
| `--uix-lock-row-outlined-blocked` | `none` | Outline bei dauerhaft blockiertem Row-Mold. |
| `--uix-lock-cursor` | `pointer` | Cursor im Overlay. |
| `--uix-lock-cursor-locked` | `--uix-lock-cursor` | Cursor im gesperrten Zustand. |
| `--uix-lock-cursor-unlocked` | `--uix-lock-cursor` | Cursor im entsperrten Zustand. |
| `--uix-lock-cursor-blocked` | `--uix-lock-cursor` | Cursor bei dauerhaft blockiertem Zustand. |



### Styling-Beispiele

Die folgenden Beispiele setzen gesperrte/entsperrte Hintergründe und gestalten eine Sperre am Tile-Icon. Die referenzierte Sperre `household` muss vorher angelegt sein.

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

![Overlay-Styling](../../assets/page-assets/forge/sparks/lock-styling.gif)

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

![Sperre am Tile-Icon](../../assets/page-assets/forge/sparks/lock-styling-tile-badge.gif)
