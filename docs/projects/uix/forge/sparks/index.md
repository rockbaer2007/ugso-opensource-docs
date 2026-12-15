---
title: Sparks
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/a36e175ee1326afbc848e13cf061e0b82026da35/docs/source/forge/sparks/index.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 15.12.2026. Stabile Basis **10.0.0**, Vorschau **10.1.0-beta.0** ausdrücklich gekennzeichnet. Home Assistant ab **2026.12.0**.

# UIX Forge Sparks

Sparks erweitern ein von UIX Forge erzeugtes Element um einzelne, gekapselte Verhaltensweisen. Sie werden in `forge.sparks` als Liste definiert. Entities und Configuration unterstützen ab 9.2.0 auch [Forge-Strategien](../forge#strategies).

## Verfügbare Sparks

- [Entities](./entities) – auto-entities-Filter für Listen, Abfragen und Templates, ab 9.2.0.
- [Configuration](./config) – Konfigurationen und Strategieausgaben ändern, ab 9.2.0.
- [Home Summary](./home-summary) – native Home-Zusammenfassungen filtern, ab 9.2.0.

- [Tooltip](./tooltip)
- [Button](./button)
- [Attribute](./attribute)
- [Event](./event)
- [Tile Icon](./tile-icon)
- [State Badge](./state-badge)
- [Badge](./badge) - Text-/Symbol-Badge mit Theme-Farben und optionaler Platzierung.
- [Grid](./grid)
- [Search](./search)
- [Map](./map)
- [Lock](./lock)
- [More-info](./more-info)
- [Overlay Icon](./overlay-icon)
- [Background](./background)
- [Theme](./theme)
- [Formular](./form) - Home-Assistant-Formular mit optionalen Absende- und Leeren-Aktionen.


## Vorschau 10.1.0-beta.0

- [Alert Spark](./alert) erzeugt Alarmkarten und Badges mit wählbaren Zuständen, Farben und optionalem Puls. Noch nicht in der stabilen 10.0.0 enthalten.

Sperren unterstützen Frontend-`locks` sowie private `secure_locks`; siehe [Lock Spark](./lock).
