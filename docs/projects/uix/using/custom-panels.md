---
title: Custom Panels
description: Custom Panels mit UIX stylen.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/using/custom-panels.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Custom Panels stylen

::: info Experimentelles Styling von Frame-Panels
Direkt geladene Custom Panels kann UIX ohne zusätzliche Einstellung stylen. Das Styling innerhalb von Custom-Panel-Frames und App-Frames ist experimentell und muss aktiviert werden. Siehe [Extras – Frame-Panels stylen](../extras/style-frame-panels).
:::

UIX stylt direkt geladene Custom Panels unmittelbar. Für Custom Panels, die in einem iframe geladen werden, kann UIX außerdem eine interne Laufzeit in den Frame einfügen. Diese experimentelle Laufzeit wird mit App-Frames geteilt und ist unabhängig davon, welcher Paneltyp sie aufruft.

::: info So funktioniert iframe-Styling
1. Custom Panels im iframe werden durch die interne UIX-Frame-Laufzeit gestylt, die der Patch für `ha-panel-custom` einfügt. Dieselbe Laufzeit wird auch für App-Frames verwendet und ist nicht an einen bestimmten Paneltyp gebunden.
2. Wenn UIX erkennt, dass kein Theme angewendet wurde, wird UIX Styling mit dem aktuell geladenen Home-Assistant-Frontend-Theme angewendet. Manche Custom Panels wenden das Theme selbst an. Dann erbt UIX Styling dieses Theme.
3. Home-Assistant-Custom-Panels werden mit einer Konfiguration inklusive `name:` definiert. UIX nutzt diesen Namen für die Theme-Variable, mit der iframe-Custom-Panels gestylt werden.
:::

## Beispiele

### Direkt geladene Custom Panels stylen

Nutze die direkte Custom-Theme-Variable `uix-panel-custom(-yaml)`.

Beispiel für das gezielte Styling des Browser-Mod-Panels:

```yaml
UIX Test:

  uix-theme: UIX Test

  uix-panel-custom-yaml: |
    browser-mod-browser-panel $: |
      browser-mod-browser-settings-card {
        --card-background-color: red;
        --primary-text-color: white;
        --secondary-text-color: whitesmoke;
        --ha-color-form-background: darkorange;
      }
```

Beispiel für das Styling aller direkt geladenen Custom Panels:

```yaml
UIX Test:

  uix-theme: UIX Test

  uix-panel-custom: |
    ha-panel-custom > * {
      --card-background-color: red;
      --primary-text-color: white;
      --secondary-text-color: whitesmoke;
      --ha-color-form-background: darkorange;
    }
```

Das Ergebnis ist beim Browser-Mod-Browser-Panel in beiden Beispielen gleich.

![Browser Mod browser panel styling](https://raw.githubusercontent.com/Lint-Free-Technology/uix/aae59986fc7f0475f27c7662a6a2ee7af310672b/docs/source/assets/page-assets/using/custom-panel-browser-mod.png)

::: info
Die DOM-Struktur von Custom Panels verwendet nicht immer Shadow Roots oder Home-Assistant-Elemente. Prüfe deshalb das Custom Panel mit den Browser-Entwicklertools, um sinnvolle Styling-Ziele zu finden.
:::

### Custom Panels im iframe stylen

Nutze die Theme-Variable `uix-<name>(-yaml)`, wobei `name` der Name des [Home-Assistant-Custom-Panels](https://www.home-assistant.io/integrations/panel_custom/) ist. Wenn du den Namen nicht kennst, kannst du im Browser-Inspector nachsehen, welches erste Element im DOM des iframe liegt. Das Tag dieses Elements ist der Custom-Panel-Name.


::: warning Theme-Updates
Theme-Updates für das aktuell ausgewählte Theme werden angewendet, während ein Custom Panel angezeigt wird. Wenn du aber das Theme des Nutzers wechselst, der das Custom Panel gerade sieht, muss das Panel neu geladen werden.
:::
