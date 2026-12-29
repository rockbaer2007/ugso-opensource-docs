---
title: Sparks
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/forge/sparks/index.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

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


## Alert seit UIX 10.1.0

- [Alert Spark](./alert) erzeugt Alarmkarten und Badges mit wählbaren Zuständen, Farben und optionalem Puls. In der stabilen **10.1.0** enthalten.

Sperren unterstützen Frontend-`locks` sowie private `secure_locks`; siehe [Lock Spark](./lock).
