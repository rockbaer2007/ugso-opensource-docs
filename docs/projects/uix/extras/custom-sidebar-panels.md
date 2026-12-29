---
title: Eigene Seitenleisten-Verknüpfungen
description: UIX-Verknüpfungen zu Home-Assistant-Seiten und externen Webseiten erstellen.
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/extras/custom-sidebar-panels.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# Eigene Seitenleisten-Verknüpfungen

::: info Seit UIX 9.1.0
Interne und externe Seitenleisten-Verknüpfungen sowie die Desktop-Option für einen neuen Tab sind seit **9.1.0** verfügbar. Die aktuelle Doku-Basis **UIX 9.2.0** benötigt **Home Assistant 2026.12.0 oder neuer**.
:::

UIX kann eigene Einträge in der Home-Assistant-Seitenleiste hinzufügen, die eine andere Home-Assistant-Seite oder eine Webseite öffnen. Das erleichtert den Zugriff auf häufig verwendete Seiten unter „Einstellungen“ und auf zugehörige Webdienste.

Öffne **Einstellungen → Geräte & Dienste → UI eXtension → Konfigurieren** und wähle **Manage custom sidebar panels**. Wähle das Icon und gib Titel und Ziel ein.

Aktiviere **Admin required**, um den Eintrag auf Administratorkonten zu beschränken.

Als Ziel sind Home-Assistant-Pfade mit führendem `/`, etwa `/config/dashboard`, oder absolute `http`- und `https`-URLs erlaubt. Andere URL-Schemata werden nicht akzeptiert.

Mit **Open in new tab (desktop only)** öffnet sich ein interner Home-Assistant-Pfad in einem neuen Tab des Desktop-Browsers. Der bisherige Home-Assistant-Tab kehrt zur zuvor angezeigten Seite zurück. In der Companion-App navigiert UIX stattdessen innerhalb der App zum HA-Pfad. Für externe Webseiten-URLs wird diese Option nicht verwendet; Webseiten können nicht innerhalb der Companion-App geöffnet werden.

::: info Neuer Tab und Popup-Sperre
Ob ein interner HA-Pfad in einem neuen Tab geöffnet werden darf, entscheidet die Popup-Sperre des Desktop-Browsers. UIX versucht dies bei Auswahl des Seitenleisteneintrags, kann es aber nicht garantieren. Bei einer Blockierung wird der HA-Pfad im aktuellen Tab geöffnet.
:::

Jeder Eintrag erhält eine feste interne URL, die UIX verwaltet. Titel, Icon und Ziel lassen sich deshalb ändern, ohne den Eintrag neu anzulegen. Löschen entfernt ihn sofort aus der Seitenleiste.

::: tip Reihenfolge der Seitenleiste
Jeder Benutzer kann Einträge über sein Profil [sortieren und ausblenden](https://www.home-assistant.io/dashboards/dashboards/#reorganizing-items-in-the-sidebar).
:::

::: info Weiterleitung
Ein eigenes Panel ist eine Weiterleitung, keine zweite Kopie der Zielseite und kein iframe. Bei internen Zielen ersetzt UIX die Panel-URL durch das konfigurierte Ziel. Dadurch entsteht im Browserverlauf kein zusätzlicher Weiterleitungsschritt.
:::

Quelle: [englische UIX-Originaldokumentation](https://uix.lf.technology/extras/custom-sidebar-panels/), Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Quellenabgleich vom 03.12.2026: [`v9.2.0 / 2f85e9c`](https://github.com/Lint-Free-Technology/uix/blob/2f85e9c9f5ac42670e165243270cc1e0aa0fd19c/docs/source/extras/custom-sidebar-panels.md). Die Einführung in 9.1.0 bleibt als Versionsgeschichte erhalten.
