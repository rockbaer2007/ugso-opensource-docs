---
description: Wie UIX-Kontexte das Verhalten in bestimmten Bereichen der Home-Assistant-Oberfläche festlegen.
---

> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/concepts/context.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# UIX-Kontexte

UIX-Kontexte legen ein strukturiertes Verhalten für einen UIX-Host und alle Elemente darunter fest. So können Elemente auf ihren Platz in der Oberfläche reagieren, ohne jeweils eigene Auswahlregeln zu benötigen.

## Einen Kontext definieren

Theme-Bindungen verwenden `uix-<thing>-context-yaml` für ein beliebiges UIX-Ziel. Der Wert ist eine YAML-Liste mit Bindungen. `anchor` verwendet dieselbe [Host-/Element-Pfadauswahl](dom.md#host-element-pfad-auswahl) wie beim UIX-Styling. Ein Anker ohne nachfolgenden Elementpfad prüft den UIX-Host oder einen seiner Vorfahren und gilt für den UIX-Host selbst. Ein Pfad hinter dem Host-Filter wählt untergeordnete Hosts als Geltungsbereiche aus; ein abschließendes `$` wählt den Host des Shadow Roots. Für jeden ausgewählten Host gilt die erste passende Bindung. Der ausgewählte Host muss eine Eigenschaft `hass` annehmen können, damit UIX den Kontext übergeben kann.

Ein Element, das bereits `uix:` unterstützt, kann seinen Kontext direkt über `uix.context` definieren. Die direkte Konfiguration hat auf demselben Host Vorrang vor einer passenden Theme-Bindung.

Ein Kontext gilt auch unterhalb seines Hosts. Der Kontext einer Ansicht erreicht daher ihre Karten und Zeilen. Eine Karte oder Zeile kann für ihren eigenen Teilbaum einen spezifischeren Kontext definieren.

## Kontext für relative Zeit {#relative-time-context}

::: info Stabil seit 10.1.0
In der aktuellen stabilen **10.1.0** enthalten. **Historische Einführung:** **10.1.0-beta.0**.
:::

`relative_time` ändert die Darstellungsform relativer Zeitangaben. Dieses Ansichts-Theme fordert kurze statt standardmäßig langer Angaben für Karten, Zeilen und Badges an:

```yaml
my-uix-theme:
  uix-theme: my-uix-theme
  uix-view-context-yaml: |
    - anchor: "&hui-view"
      relative_time:
        rules:
          - when:
              request: default
            use: short
```

`when.request` akzeptiert `default`, `long`, `short`; `use` akzeptiert `long` oder `short`. `default` betrifft Zeitangaben ohne explizite Darstellungsform. `when` kann eine Liste sein; die erste passende Regel gilt. Ein spezifischer Kontext wird vor einem geerbten geprüft. Eine direkte `relative_time`-Definition ersetzt die Theme-Definition desselben Hosts. Explizite Kartenformate bleiben erhalten, solange keine Regel darauf passt. Dies gilt auch für relative `last_changed`/`last_updated`-Anzeigen, nicht für andere Zeitformate oder reine Datumsanzeigen. Die Einstellung gehört zu UIX, nicht zum HA-Browserprofil.

## Kontext für Entitätsnamen

`entity_name` bestimmt die Bestandteile automatisch erzeugter Entitätsnamen. Ein vom Benutzer gesetzter Anzeigename bleibt erhalten.

### Beispiel für das Energie-Dashboard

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

Das Beispiel ersetzt auf dem Energie-Dashboard die Bestandteile für übergeordnetes Gerät und Gerät durch den Entitätsnamen.

### Gruppenbeispiel für den More-Info-Dialog

Um Gerätenamen bei Gruppenmitgliedern im More-Info-Dialog auszublenden, filtere den Dialog anhand seines Registry-Eintrags und wähle seinen Info-Inhalt aus.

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

Der Anker beschränkt die Regel anhand des Registry-Eintrags des Dialogs auf Entitäten mit der Registry-Plattform `group`. Der Pfad wählt anschließend das Info-Element als Host des Geltungsbereichs aus. Haben Gruppenmitglieder denselben Entitätsnamen, kann Home Assistant ausschließlich den Gerätenamen anfordern. Deshalb ersetzt das Beispiel auch `[device]` durch `[entity]`. Das betrifft passende Namensanfragen im gesamten Info-Inhalt. Der Dialogtitel liegt außerhalb dieses Kontexts. Benutzerdefinierte Anzeigenamen bleiben erhalten.

### Beispiel für eine Ansicht

Eine Ansicht kann mit dem vorhandenen Ziel `view` wiederholte Gerätenamen in ihren Karten ausblenden. Eine Anfrage nach Geräte- und Entitätsnamen liefert dann nur den Entitätsnamen.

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

Eine Karte kann über `uix.context` eine spezifischere Ausnahme definieren, wenn eine Entität ihren Gerätenamen benötigt.

### Beispiel für eine Karte

Mit dem vorhandenen Ziel `card` kann eine Karte wiederholte Gerätenamen in ihren Zeilen ausblenden. Eine Anfrage nach Geräte- und Entitätsnamen liefert dann nur den Entitätsnamen. Hier passen nur Entitätskarten mit der UIX-Klasse `type-entities`.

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

### Direktes Beispiel für eine Karte

Einer Karte lässt sich ein Kontext direkt hinzufügen.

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

### Regeln

`when.request` ist entweder `default` oder die exakte Liste angefragter Namensbestandteile. `when` kann mehrere Anfragen als Liste bündeln, wenn sie dasselbe Ergebnis verwenden. `use` akzeptiert dieselbe Kurzform als Liste. Zulässig sind `floor`, `area`, `parent_device`, `device` und `entity`.

```yaml
entity_name:
  rules:
    - when:
        - request: default
        - request: [device, entity]
      use: [entity]
```

Das Beispiel verwendet den Entitätsnamen sowohl für eine Standardanfrage als auch für eine Anfrage nach Geräte- und Entitätsnamen.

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

Home Assistant trennt Namensbestandteile normalerweise durch Leerzeichen. Das Beispiel ergibt daher `Device - Entity`. Für eine genaue Kontrolle der Zeichensetzung lässt sich die Objektform mit einem expliziten Trennzeichen verwenden.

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

### Direkte Konfiguration

Ein Element, das bereits `uix:` unterstützt, kann einen Kontext für Entitätsnamen direkt definieren.

```yaml
uix:
  context:
    entity_name:
      rules:
        - when:
            request: default
          use: [entity]
```

## Fehlersuche

Wähle im Browser-Inspektor ein betroffenes Element aus und führe `uix_context($0)` in der Konsole aus. Die Ausgabe zeigt die geerbten Kontexte und bietet mit `format()` eine Funktion zum Prüfen einer konkreten Namensanfrage.

```js
uix_context($0).format("sensor.sun_next_dusk", [
  { type: "device" },
  { type: "entity" },
]);
```

Setze beim Einrichten `debug: true` im Kontext. Das Protokoll zeigt dann den angewendeten Kontext und den ersten Treffer für jede Regel für Entitätsnamen.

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
