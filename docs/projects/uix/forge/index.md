---
title: UIX Forge
description: Überblick über UIX Forge, Molds, Foundries und Sparks.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/a36e175ee1326afbc848e13cf061e0b82026da35/docs/source/forge/index.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 15.12.2026. Stabile Basis **10.0.0**, Vorschau **10.1.0-beta.0** ausdrücklich gekennzeichnet. Home Assistant ab **2026.12.0**.

# UIX Forge

UIX Forge erzeugt Home-Assistant-Elemente dynamisch. Du definierst eine `forge`-Konfiguration, ein Ziel-`element` und optional zusätzliche `sparks`, die Verhalten oder Darstellung erweitern.

Unterstützt werden die Molds `card`, `badge`, `row`, `picture-element`, `section`, `footer` und `card-feature` sowie ab **9.2.0** [Dashboard-, Ansichts- und Section-Strategien](./forge#strategies). Cross-Context-Molds erlauben, ein Element in einem anderen Kontext zu verwenden, zum Beispiel eine Karte als Zeile in einer Entities-Karte. Die geschichtete Konfiguration gilt für alle Molds.

Ab **UIX 9.0.0-beta.0** ermöglicht die [geschichtete Konfiguration](./forge#layered-configuration), native Templates des eingebetteten Elements unverändert zu erhalten und darüber eine separate Forge-Konfiguration zu legen. Sie gilt für alle Molds und benötigt keinen visuellen Editor.

Für die vollständige Konfigurationsreferenz siehe [Forge-Referenz](./forge).

UIX **9.0.0** enthält den [visuellen Editor für Karten und Badges](./forge#visual-editor-cards-and-badges). Für unverändert durchzureichende native Einstellungen und Templates steht `element_base`; nur von Forge geänderte Werte gehören nach `element`. Das gilt weiterhin für jeden Mold. Foundry-`element_base` ist editorerhaltener Quelltext: über den Export-Reiter erzeugen und bei späterem Bearbeiten erhalten. Die genaue Typanker-Regel steht unter [Foundries](./foundries#foundry-typ-mit-dem-nativen-editor-verwenden).

## Foundries

Eine **Foundry** ist eine wiederverwendbare UIX-Forge-Konfiguration. Damit kannst du `forge`, `element` und `uix` einmal definieren und an vielen Stellen wiederverwenden. Ab UIX 9.0.0-beta.0 können Foundries auch `element_base` bereitstellen; eine aufgelöste Basis aktiviert die geschichtete Konfiguration. `element_disabled_paths` bleibt ausschließlich lokal an der jeweiligen Forge-Instanz.

Mehr dazu: [Foundries](./foundries)

## Sparks

Sparks sind optionale Bausteine in `forge.sparks`. Jeder Spark hat einen `type` und eigene Optionen.

Verfügbare Sparks:

- [Entities](./sparks/entities) – Entitätslisten filtern oder IDs für Patches und Templates sammeln, ab 9.2.0.
- [Configuration](./sparks/config) – Konfigurationen einschließlich Strategieausgaben ändern, ab 9.2.0.
- [Home Summary](./sparks/home-summary) – gezählte Entitäten nativer Home-Zusammenfassungen auswählen, ab 9.2.0.

- :speech_balloon: [Tooltip](./sparks/tooltip) - Tooltip an ein Element hängen.
- :material-button-cursor: [Button](./sparks/button) - Button mit Aktionen einfügen.
- [Badge](./sparks/badge) - Text- oder Icon-Badge ergänzen.
- [More-info](./sparks/more-info) - Home-Assistant-Entitätsdetails einbetten.
- :label: [Attribute](./sparks/attribute) - Attribute hinzufügen, ersetzen oder entfernen.
- :zap: [Event](./sparks/event) - DOM-Events aufnehmen und als Template-Variablen nutzen.
- :star: [Tile Icon](./sparks/tile-icon) - `ha-tile-icon` ergänzen.
- :shield: [State Badge](./sparks/state-badge) - Status-Badge einfügen.
- :material-grid: [Grid](./sparks/grid) - CSS Grid auf Container anwenden.
- :mag: [Search](./sparks/search) - Elemente per CSS-Selektor suchen und verändern.
- :material-map: [Map](./sparks/map) - Kartenansicht bewahren sowie Touren, Verlaufsregler und Entity-Filter mit konfigurierbaren Positionen ergänzen.
- :material-lock: [Lock](./sparks/lock) - Interaktion per Sperre schützen.
- :material-star-four-points-outline: [Overlay Icon](./sparks/overlay-icon) - Icon über ein Element legen.
- :material-image-outline: [Background](./sparks/background) - Hintergrundfarbe, Bild, Video oder Kamera einfügen.
- :material-palette: [Theme](./sparks/theme) - Theme auf ein Element anwenden.
- [Formular](./sparks/form) - Home-Assistant-Formular mit optionalen Absende- und Leeren-Aktionen.


## Vorschau 10.1.0-beta.0

- [Alert Spark](./sparks/alert) erzeugt Alarmkarten und Badges mit wählbaren Zuständen, Farben und optionalem Puls. Noch nicht in der stabilen 10.0.0 enthalten.

Sperren unterstützen Frontend-`locks` sowie private `secure_locks`; siehe [Lock Spark](./sparks/lock).
