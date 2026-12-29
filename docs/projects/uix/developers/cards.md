---
description: Informationen für Entwickler eigener Custom Cards
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/developers/cards.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Entwickler - Custom Cards

UIX sollte grundsätzlich mit allen Custom Cards funktionieren.

::: tip Wo UIX ohne Zusatzcode funktioniert
- Die Custom Card wird direkt von Home Assistant geladen und ist kein untergeordnetes Element einer anderen Custom Card. UIX wendet die Anpassung dann über `<hui-card>` an.
- Die Custom Card enthält ein `<ha-card>` und speichert ihre Kartenkonfiguration in der Eigenschaft `config` oder `_config`. UIX wendet die Anpassung dann über `<ha-card>` an.
:::

::: warning Wo UIX ohne weiteren Code oder Styling durch die übergeordnete Karte nicht funktioniert
- Die Custom Card wird von einer anderen Custom Card geladen, die nicht die moderne `<hui-card>`-Methode nutzt, und zusätzlich trifft mindestens einer dieser Fälle zu:
  - Die Custom Card nutzt kein `<ha-card>`.
  - Die Custom Card nutzt zwar `<ha-card>`, speichert die Konfiguration aber nicht in `config` oder `_config`.

In diesem Fall kann UIX die `uix:`-Konfiguration für das Styling nicht finden und wendet sie nicht an.
:::

Wenn deine Custom Card in einen dieser Fälle fällt, kannst du UIX direkt mit `uix.applyToElement()` anwenden.

```js
customElements.whenDefined("uix-node").then((uix) => {
  uix.applyToElement(
    el, // Das Root-Element
    "type", // Bestimmt, welche Theme-Variablen gelten: uix-<type>, uix-<type>-yaml
    config, // Die UIX-Konfiguration, siehe unten
    variables, // Variablen für Jinja-Templates, vorzugsweise { config: <Elementkonfiguration> }
    shadow, // Styles im #shadow-root von el anwenden, Standard: true
    cls // Zusätzliche Klasse für das Element. Standard: undefined
  );
});
```

Die UIX-Konfiguration ist ein Objekt mit folgenden optionalen Eigenschaften:

- `style`: UIX-Style-Definition als String oder Objekt.
- `theme`: Home-Assistant-Theme, das nur auf diesen Teilbaum des Elements angewendet wird. `uix.theme` hat Vorrang vor dem geerbten oder aktuellen Theme.
- `class`: String oder Array von Klassen, die UIX auf das Element setzt.
- `debug`: Boolean für den Debug-Modus dieses Elements, Standard `false`.

Wenn `theme` gesetzt ist, wendet UIX die Home-Assistant-Frontend-Logik `applyThemesOnElement()` direkt auf das Zielelement an. Danach verarbeitet UIX die Theme-Styles und Makros.

## Beispiel

JavaScript einer Custom Card:

```js
const LitElement = customElements.get("ha-panel-lovelace")
  ? Object.getPrototypeOf(customElements.get("ha-panel-lovelace"))
  : Object.getPrototypeOf(customElements.get("hc-lovelace"));
const html = LitElement.prototype.html;

class MyAwesomeCard extends LitElement {
  setConfig(config) {
    this._config = config;
  }

  firstUpdated() {
    customElements
      .whenDefined("uix-node")
      .then((uix) =>
        uix.applyToElement(
          this,
          "card",
          this._config.uix,
          { config: this._config },
          true,
          "type-custom-my-awesome-card"
        )
      );
  }

  render() {
    return html`
      <div class="content">
        <h1>Das ist eine Custom Card</h1>
        <div class="my-class">
          Diese Karte dient zum Testen der UIX-Konfiguration für Custom Cards.
          Sie besitzt kein <b>ha-card</b>-Element, kann aber trotzdem UIX-Styles
          aus der Kartenkonfiguration oder aus dem Theme nutzen, wenn sie in
          anderen Custom Cards eingesetzt wird.
        </div>
      </div>
    `;
  }
}

customElements.define("my-awesome-card", MyAwesomeCard);
```

Dazu passende Dashboard-Konfiguration:

```yaml
type: custom:my-awesome-card
uix:
  style: |
    .content {
      padding: 0 20px 20px 20px;
    }
    h1 {
      color: red;
    }
```

Und dieses Theme:

```yaml
UIX Test:
  uix-theme: UIX Test
  uix-card: |
    b {
      color: orange;
    }
  dark:
```
