---
title: DOM
description: Home-Assistant-DOM prüfen und UIX-Selektoren sicher finden.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/concepts/dom.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# DOM-Navigation

## Strategie- und Entitätsinspektoren ab 9.2.0

### `uix_dashboard_inspect()` – Dashboard untersuchen {#uix_dashboard_inspect-current-dashboard-helper}

Öffne Home oder ein Lovelace-Dashboard und führe `uix_dashboard_inspect()` in der DevTools-Konsole aus. `window.uix_inspect.dashboard` enthält `rawConfig` (gespeichert), `generatedConfig` (dargestellt) und gegebenenfalls `strategy` (oberste Strategie). Warte bei einem noch ladenden Panel und wiederhole den Befehl. Auf Home kannst du dessen `type: home`-Einstellungen als Forge-`element` verwenden.

```js
uix_dashboard_inspect();
window.uix_inspect.dashboard.strategy;
```

```js
await uix_strategy_inspect("dashboard", window.uix_inspect.dashboard.strategy);
window.uix_inspect.strategy.paths("home-overview");
await uix_strategy_inspect(
  "view",
  window.uix_inspect.strategy.config.views.find(
    (view) => view.strategy?.type === "home-overview",
  ).strategy,
);
window.uix_inspect.strategy.paths("favorites");
```

Strategien einzelner Ansichten oder Sections findest du in `window.uix_inspect.dashboard.rawConfig.views`. Übergebe den betreffenden `strategy`-Eintrag mit seinem Bereich an den nächsten Helfer. Siehe [vollständiger Rundgang](../forge/sparks/config#inspect-generated-strategies).

### `uix_strategy_inspect(scope, element)` – Strategieausgabe {#uix_strategy_inspectscope-element-strategy-config-helper}

Übergebe `"dashboard"`, `"view"` oder `"section"` sowie die für Forge-`element` vorgesehenen Einstellungen. Ausgabe: `window.uix_inspect.strategy.config`. `paths(term)` durchsucht Pfade und Werte, `get(path)` liest einen Wert, `test(patches)` probiert Patches auf einer Kopie. Für `$in_entities` als zweites `test`-Argument ein Mapping aus Spark-Namen und ID-Listen übergeben. Siehe [Patch-Test](../forge/sparks/config#test-a-patch).

```js
await uix_strategy_inspect("view", { type: "home-overview" });
window.uix_inspect.strategy.paths("home-summary");
window.uix_inspect.strategy.test([{ op: "merge", path: "", value: { title: "Overview" } }]);
```

### `uix_entities_inspect(forge, spark?)` – Entities Spark {#uix_entities_inspectforge-spark-entities-spark-helper}

Wähle `<uix-forge>` in DevTools und verwende `await uix_entities_inspect($0)`. Für Strategien deren Forge-Einstellungen als JavaScript-Objekt übergeben. Bei mehreren Entities Sparks eine Spark-ID oder Listenposition ab null angeben. Der Bericht steht unter `window.uix_inspect.entities`. Siehe [Liste untersuchen](../forge/sparks/entities#inspect-a-list).

Home Assistant nutzt intensiv [Shadow DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_shadow_DOM). Dadurch lassen sich Komponenten wie `<ha-card>` oder `<ha-icon>` gut wiederverwenden. Für CSS-Styling bedeutet es aber, dass Elemente in einem `#shadow-root` nicht einfach von außen gestylt werden können.

Wenn du Karten im Element-Inspector des Browsers untersuchst, siehst du oft Einträge wie `#shadow-root (open)`. Elemente darin erben nicht automatisch Styles aus dem äußeren DOM.

Um Elemente innerhalb eines `#shadow-root` zu stylen, muss `style:` als Dictionary geschrieben werden, nicht nur als String. Jeder Dictionary-Schlüssel wählt ein oder mehrere Elemente über eine angepasste `querySelector()`-Suche aus. Der Wert wird dann in diese Elemente injiziert.

::: tip
Die angepasste `querySelector()`-Funktion ersetzt ein Dollarzeichen `$` durch einen `#shadow-root` im Selektor.
:::

Der Prozess ist rekursiv. Der Wert eines Eintrags kann also wieder ein Dictionary sein. Ein Schlüssel `.` wählt das aktuelle Element.

::: details Beispiel: Markdown-Karte

Ziel: Alle Überschriften dritter Ebene `###` in einer Markdown-Karte violett färben und den Kartenhintergrund ändern.

```yaml
type: markdown
content: |-
  # Example
  ## A teal markdown card where h3 tags are purple
  ### Like this
```

Das `<ha-card>`-Element ist die Basis. Von dort muss ein Shadow Root innerhalb von `<ha-markdown>` durchquert werden. Der Selektor ist:

```yaml
ha-markdown $:
```

Für den Hintergrund soll direkt auf das Basiselement geschrieben werden:

```yaml
.:
```

Das vollständige UIX-Styling:

```yaml
uix:
  style:
    ha-markdown $: |
      h3 {
        color: purple;
      }
    .: |
      ha-card {
        background: teal;
      }
```

![DOM navigation](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/page-assets/concepts/concepts-markdown.png)

:::

Eine Selektorkette sucht Schritt für Schritt nach Elementen, getrennt durch Leerzeichen oder `$`. Für jeden Zwischenschritt wird nur der erste Treffer gewählt. Beim letzten Selektor einer Dictionary-Ebene werden dagegen **alle** passenden Elemente gewählt.

Ketten, die mit `$` enden, sind ein Komfortfall: Sie wählen die Shadow Roots aller passenden Elemente.

::: details Verkettungsbeispiel

Dieser Pfad wählt `div`-Elemente im ersten Marker einer Map-Karte:

```yaml
ha-map $ ha-entity-marker $ div: |
```

Dieser Pfad wählt `div`-Elemente in allen Map-Markern, weil die Suche bei `ha-entity-marker $` aufgeteilt wird:

```yaml
ha-map $ ha-entity-marker $:
  div: |
```

:::

::: warning Lade-Reihenfolge
Home Assistant optimiert die Lade-Reihenfolge stark. Es ist nicht garantiert, dass zum Zeitpunkt der UIX-Suche alle Elemente bereits existieren. Wenn etwas nur manchmal funktioniert, teile die Kette in mehrere Ebenen auf:

```yaml
ha-map $:
  ha-entity-marker $:
    div: |
```

So kann UIX später ab dem stabileren Zwischenpunkt erneut suchen.
:::

## Express Search Selector `$$`

Für tief verschachtelte Elemente, vor allem Card Features und More-info Controls, wäre ein vollständiger Pfad durch alle Shadow Roots sehr lang. Der Express-Search-Selektor `$$` ist eine Kurzform für eine rekursive, Shadow-DOM-durchdringende Suche durch alle Nachfahren des aktuellen Kontexts.

```text
A $$ B $
```

entspricht sinngemäß:

```text
A $ <zwischen-1> $ <zwischen-2> $ ... B $
```

Die Zwischenstationen werden automatisch gefunden.

::: tip
`$$` ist ein Selektor für die Pfadmitte. Er muss zwischen zwei Selektorschritten stehen und darf nicht am Anfang eines Pfads stehen.
:::

::: details Card Features: vorher und nachher

Ausführlicher Pfad:

```yaml
uix:
  style:
    hui-card-features $:
      hui-card-feature $:
        hui-humidifier-toggle-card-feature $:
          ha-control-select $: |
            .container {
              opacity: 0.8;
            }
```

Mit `$$`:

```yaml
uix:
  style:
    "hui-card-features $$ ha-control-select $": |
      .container {
        opacity: 0.8;
      }
```

:::

::: details Mehrere Card-Feature-Typen

```yaml
uix:
  style:
    "hui-card-features $$ ha-control-number-buttons $": |
      #input::before {
        background: red;
      }
    "hui-card-features $$ ha-control-select-menu $": |
      .select-anchor {
        --control-select-menu-background-color: red !important;
      }
      .select-anchor:hover {
        --control-select-menu-background-color: purple !important;
      }
```

:::

::: warning Performance
Da `$$` das gesamte Shadow-DOM-Teilbaumgebiet durchsucht, ist es langsamer als ein expliziter Pfad. Für performancekritische Fälle ist ein genauer Pfad besser.
:::

::: warning Lade-Reihenfolge und Retries
Das Retry-Verhalten durch Aufteilen von Ketten gilt pro Dictionary-Eintrag. Bei `$$` wird die gesamte Tiefensuche als Einheit wiederholt. Wenn das Ziel sehr spät lädt, ist ein explizit aufgeteilter Pfad stabiler:

```yaml
uix:
  style:
    hui-card-features $:
      "hui-card-feature $$ ha-control-select $": |
        .container { opacity: 0.8; }
```
:::

## Host/Element-Pfad-Auswahl

Ein Pfad kann mit einem `&`-Host/Element als erstem Schritt beginnen. Dieser Schritt filtert das ursprüngliche Element, auf das UIX angewendet wird, bevor Traversal stattfindet.

- Ist das Start-Element ein **ShadowRoot**, wird gegen den **Host** dieses Shadow Roots geprüft.
- Ist das Start-Element ein normales **Element**, wird gegen dieses Element geprüft.

Das wird vor allem in Themes genutzt, um Pfade nur dann anzuwenden, wenn Host oder Element eine bestimmte Klasse, ID, ein Attribut oder eine Property besitzen.

Die Prüfung erfolgt direkt gegen Parent-/Host-Properties, nicht über die CSS-Selector-Engine. Unterstützt werden:

| Token | Prüfung |
| --- | --- |
| `tagname` | `element.localName === 'tagname'` |
| `.classname` | `element.classList.contains('classname')` |
| `#id` | `element.id === 'id'` |
| `[attr]` | `element.hasAttribute('attr')` |
| `[attr=val]` | exakter Attributwert |
| `[attr^=val]` | Wert beginnt mit |
| `[attr$=val]` | Wert endet mit |
| `[attr*=val]` | Wert enthält |
| `[attr~=val]` | Whitespace-getrenntes Wort |
| `[attr\|=val]` | Wert ist gleich oder beginnt als `-`-Subtag |
| `{.prop}` | `element.prop` ist nicht `null` oder `undefined` |
| `{!.prop}` | Der Property-Pfad existiert nicht. |
| `{.prop=val}` | `String(element.prop) === val` |
| `{.prop=undefined}` | Die Property existiert und ihr Wert ist strikt `undefined`. |
| `{.prop^=val}` | String-Wert beginnt mit `val` |
| `{.prop$=val}` | String-Wert endet mit `val` |
| `{.prop*=val}` | String-Wert enthält `val` |
| `{.prop~=val}` | Whitespace-getrenntes Wort im String-Wert |
| `{.prop\|=val}` | Wert ist gleich oder beginnt als `-`-Subtag |

Tokens können kombiniert werden, zum Beispiel `&ha-dialog.my-class[data-type="video"]`. Alle Tokens müssen passen. Leerzeichen außerhalb von Attributklammern und Property-Klammern teilen den Pfad und sind in einem `&`-Selektor nicht unterstützt. Leerzeichen und `$` innerhalb von `[...]` und `{...}` gelten als normale Zeichen.

Property-Selektoren navigieren echte JavaScript-Properties über dot-separierte Pfade mit optionalem Chaining, zum Beispiel `{.notification.notification_id='1234567'}`. Ganze Zahlen werden bei Arrays als Indizes behandelt, etwa `{.items.0.name}`.

Auch benannte Array-Properties funktionieren, da Arrays JavaScript-Objekte sind. Werte können ohne Anführungszeichen, einfach oder doppelt in Anführungszeichen geschrieben werden. Der unquotierte Wert `undefined` prüft den tatsächlichen JavaScript-Wert; `'undefined'` oder `"undefined"` prüfen den gleichnamigen String. `{!.prop}` passt nur auf fehlende Pfade, nicht auf vorhandene Properties mit `undefined` oder `null`.

Klassenbasierte Selektoren können zur Lesbarkeit geklammert werden: `&(.my-class)` entspricht `&.my-class`.

::: details Dialog stylen

Nur den Inhalt eines Dialogs vom Typ `type-hui-dialog-web-browser-play-media` stylen:

```yaml
uix-dialog-yaml: |
  "&(.type-hui-dialog-web-browser-play-media) $ ha-dialog-header $": |
    section.header-content {
      display: none;
    }
```

:::

::: details Badge stylen

```yaml
uix-badge-yaml: |
  .: |
    :host(.type-power-total) {
      --ha-card-border-width: 3px;
      --ha-card-border-color: red;
    }
  "&.type-power-total ha-badge $": |
    .badge {
      border-style: double !important;
    }
```

:::

::: details Attribut-Selektoren mit `$=` und Punkten

```yaml
uix-entity-marker-yaml: |
  "&[entity-id$='dev']": |
    :host {
      --uix-image: /local/media/person_grey.png;
    }
    div.marker {
      border-color: red !important;
      border-width: 5px;
    }
```

```yaml
uix-entity-marker-yaml: |
  "&[entity-id='person.dev']": |
    :host {
      --uix-image: /local/media/person_grey.png;
    }
    div.marker {
      border-color: red !important;
      border-width: 5px;
    }
```

:::

::: details Property-Selektoren `{.prop}`

```yaml
uix:
  style:
    "&{.notification}":
      ".": |
        ha-card { opacity: 0.5; }

    "&{.notification.notification_id='1234567'}":
      ".": |
        ha-card { border: 2px solid red; }

    "&{.type^=light}":
      ".": |
        ha-card { background: yellow; }

    "&{.items.0.name='foo'}":
      ".": |
        ha-card { background: teal; }
```

Alle Operatoren wie bei Attribut-Selektoren werden unterstützt: `=`, `~=`, `^=`, `$=`, `*=`, `|=`.

:::

## DOM-Inspektionshelfer

UIX liefert Browser-Konsolenhelfer mit, um gültige Style-Pfade, Forge-Spark-Pfade und die UIX-Hierarchie zur Laufzeit zu verstehen. Öffne die DevTools, wähle ein Element im **Elements**-Panel aus, sodass es `$0` ist, und rufe einen der Helfer auf.

### `uix_tree($0)`: allgemeiner Helfer

Zeigt alles, was UIX über den Bereich um das ausgewählte Element weiß.

| Bereich | Inhalt |
| --- | --- |
| **Closest UIX Parent** | Nächstes übergeordnetes Element mit nicht-kindlichem `uix-node`, inklusive Template-Variablen und UIX-Typ. |
| **Active UIX Children** | Pfade, die aktuell als Kinder des UIX-Parents gestylt werden, inklusive aufgelöster DOM-Elemente. |
| **Available YAML Selectors** | Alle erreichbaren YAML-Style-Schlüssel innerhalb des Shadow-DOM-Teilbaums des UIX-Parents. |

```js
uix_tree($0)
```

### `uix_style_path($0)`: spezifischer Style-Helfer

Zeigt den genauen UIX-Pfad zum ausgewählten Element und erzeugt ein YAML-Grundgerüst.

| Bereich | Inhalt |
| --- | --- |
| **Closest UIX Parent** | Wie bei `uix_tree`. |
| **UIX Path to Target** | Exakter Pfad mit `$` für Shadow-Root-Wechsel vom UIX-Parent zu `$0`. |
| **CSS Target** | Tagname, ID, Klassen und vorgeschlagener CSS-Selektor. |
| **Boilerplate UIX YAML** | Einfügbares Karten-YAML, wenn der Typ direkt über `uix:` gestylt werden kann. |
| **Boilerplate Theme YAML** | Einfügbares Theme-YAML; bei Theme-only-Typen ist dies das einzige Grundgerüst. |

```js
uix_style_path($0)
```

`uix_path($0)` ist ein Kurz-Alias für `uix_style_path($0)`.

<a id="uix_forge_path0-forge-helper"></a>
### `uix_forge_path($0)`: Forge-Helfer

Zeigt den Pfad vom nächsten `uix-forge`-Element zum ausgewählten Element. Der Pfad kann als Wert für `for`, `before` oder `after` in einer Forge-Spark-Konfiguration genutzt werden.

| Bereich | Inhalt |
| --- | --- |
| **Closest UIX Forge Parent** | Nächstes übergeordnetes `uix-forge`-Element. |
| **Forge Path to Target** | Selektorpfad mit `$` für Shadow-Root-Wechsel vom erzeugten Element zu `$0`. |
| **Boilerplate Spark YAML** | Einfügbares Spark-YAML mit dem gefundenen Pfad. |

```js
uix_forge_path($0)
```

::: warning
Wenn du ein Spark-Element desselben Typs hinzufügst, zum Beispiel ein Tile-Icon **before** `ha-tile-icon`, achte besonders auf die Dokumentation dieses Sparks. Der Pfad muss spezifisch genug sein, damit UIX bei Updates nicht das Spark-Element selbst auswählt.
:::

### `uix_broker_path($0)`: Helfer für Direktiven-Anchors

Löse zuerst eine Broker-Interaktion aus und wähle im Browser-Inspector ein Element innerhalb ihres aufgelösten Interaction Anchors aus:

```javascript
uix_broker_path($0)
```

Der Helfer findet den spezifischsten kürzlich verwendeten Interaction Anchor, der `$0` enthält, und gibt einen vollständigen UIX-Baumpfad relativ dazu aus. Dieser Pfad kann beispielsweise als `anchor` einer `property`- oder `event`-Direktive verwendet werden. Bei überlappenden Interaktionen lässt sich der beabsichtigte Anchor explizit als zweites Argument angeben:

```javascript
uix_broker_path($0, $1)
```

### `uix_broker_absolute_path($0)`: Helfer für Interaction Anchors

Wähle das Zielelement im **Elements**-Bereich des Browser-Inspectors aus:

```javascript
uix_broker_absolute_path($0)
```

Der Helfer zeigt einen absoluten UIX-Baumpfad ab `document` mit dem Präfix `&` an und gibt ihn zurück. Er kann direkt als Interaction Anchor verwendet werden:

```yaml
anchor: "&home-assistant $ hui-dialog-create-card"
```

## Tipps für stabile DOM-Pfade

- Beginne mit dem nächsten stabilen Home-Assistant-Element, nicht mit tiefen zufälligen Klassen.
- Nutze `$`, wenn du bewusst in einen Shadow Root wechselst.
- Vermeide automatisch erzeugte Klassen oder IDs, wenn sie sich bei Updates ändern können.
- Prüfe Custom Cards nach Updates erneut, wenn interne Markup-Strukturen geändert wurden.
- Nutze `uix_forge_path($0)` für Spark-Ziele, weil Spark-Pfade vom Forge-Element aus gedacht sind.

## Unterschied zwischen Style-Pfad und Forge-Pfad

| Helfer | Gedacht für | Ergebnis |
| --- | --- | --- |
| `uix_style_path($0)` | normales UIX-Styling | YAML-Grundgerüst für `uix:` oder Theme-Variablen |
| `uix_forge_path($0)` | Spark-Konfiguration | Pfad für `for`, `before` oder `after` |
| `uix_tree($0)` | Übersicht und Fehlersuche | Eltern, Kinder und verfügbare Selektoren |

Ein Style-Pfad und ein Forge-Pfad können ähnlich aussehen, starten aber in unterschiedlichen Kontexten. Verwende deshalb immer den Helfer, der zur geplanten Konfiguration passt.

## Wenn ein Selektor nichts findet

1. Prüfe, ob das Element erst später gerendert wird.
2. Prüfe, ob ein Shadow Root mit `$` übersprungen werden muss.
3. Prüfe, ob der Pfad vom richtigen UIX-Parent startet.
4. Teste eine einfache sichtbare Regel wie `outline`.
5. Erzeuge den Pfad erneut mit dem passenden Browser-Helfer.

```yaml
uix:
  style:
    "hui-tile-card $ ha-tile-icon":
      ".": |
        outline: 2px solid red;
```

Wenn diese Regel wirkt, ist der Pfad korrekt und du kannst das eigentliche Styling einsetzen.
