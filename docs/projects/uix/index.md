---
title: Übersicht
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/index.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 29.12.2026, `master 519932d`, stabile Version **10.1.0**. Home Assistant ab **2026.12.0**.

# UI eXtension für Home Assistant

## Historische Sicherheitsmigration: 10.0.0 {#upgrade-10-0-0}

**Aktuelle stabile Version: UIX 10.1.0.** Die folgende Checkliste beschreibt Sicherheitsänderungen, die mit 10.0.0 eingeführt wurden. Beim Upgrade von älteren Versionen bleibt sie relevant.

Das [Sicherheitsrelease 10.0.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0) behebt die im [Sicherheitshinweis](https://github.com/Lint-Free-Technology/uix/security/advisories/GHSA-x6wc-cq9w-jrmq) beschriebenen Probleme. Vor dem Update:

1. Die Home-Assistant-Konfiguration vollständig sichern.
2. Foundry- und Broker-Verwaltung künftig mit einem HA-Administratorkonto ausführen. Normale Dashboard-Benutzer erhalten weiterhin die zur Anzeige benötigte Konfiguration.
3. Foundry-/Broker-YAML einschließlich Includes und gequoteter Tag-Ausdrücke auf `!secret` und `!env_var` prüfen. Diese Werte werden blockiert; nach dem Update HA-Reparaturmeldungen beachten. Dashboard-YAML von HA ist hiervon nicht betroffen.
4. Include-Pfade relativ zur jeweils einbindenden Datei prüfen. Sie müssen im registrierten Verzeichnis oder seinen Unterverzeichnissen bleiben; verborgene Pfade und `secrets.yaml` sind gesperrt.
5. Private Sperrcodes nach [`secure_locks`](./forge/sparks/lock#define-secure-locks) verschieben. Dort ist `!secret` erlaubt. Frontend-`locks` und [`!uix_param`](./forge/foundries#parameters-in-a-separate-file) halten Werte nicht geheim. Möglicherweise offengelegte Zugangsdaten prüfen und gegebenenfalls ändern.
6. Nach dem Update **Home Assistant neu starten**, geänderte UIX-Konfiguration neu laden und Dashboards/Sperren mit den vorgesehenen Administrator- und Nichtadministrator-Konten prüfen. Eine UIX-Sperre ersetzt keine HA-Berechtigungen.

Browser-Meldungen an das HA-Protokoll sind außerdem [begrenzt und bereinigt](./debugging/index). **Alert, relative Zeit, Medienquellen und Marketplace-Styling sind in der stabilen UIX 10.1.0 enthalten.**

::: warning Historischer Sicherheitshinweis: UIX 10.0.0
Bitte aktualisieren und vorher sichern. Lies die [Versionshinweise](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0) zu YAML-Sicherheit und sicheren Sperren. Die früheren Vorschaufunktionen relative Zeit und Alert gehören jetzt zur stabilen **10.1.0**.
:::

> **Unabhängige Übersetzung**
> Diese Dokumentation ist eine unabhängige deutsche Übersetzung und wird von UGSo Software gepflegt. Sie ist nicht die offizielle Dokumentation des UIX-Projekts. Maßgeblich bleibt die englische Originaldokumentation unter https://uix.lf.technology/.
>
> Basis ist GitHub-Release [`v10.1.0`](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.1.0), Revision [`eeed5e1`](https://github.com/Lint-Free-Technology/uix/commit/eeed5e18284c4211a6792414b0e6f76eb9475bcd). Benötigt **Home Assistant 2026.12.0 oder neuer**.
> Am 29.12.2026 mit allen **70** Quellseiten aus `master 519932d` abgeglichen. Die Quellen des stabilen Releases 10.1.0 sind identisch. Einzelheiten und Prüfgrenzen stehen im [Übersetzungsstatus](./translation-status).
>
> Vielen Dank an das UIX-Projekt für die durchdachte Umsetzung und die sehr gute englische Originaldokumentation, auf der diese deutsche Arbeitsfassung basiert.
>
> Die originale UIX-Dokumentation ist von [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix) und steht unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code des UIX-Projekts bleibt separat unter MIT lizenziert.


![UIX Logo](https://raw.githubusercontent.com/Lint-Free-Technology/uix/f9eb8fa571dbce6cd771c53ca11dcf2401c8a933/docs/source/assets/images/mixed.png)

## Was ist UI eXtension?

> **Für Card-mod-Nutzer**
> Wenn du von Card-mod wechselst, lies zuerst die [FAQ](./faq). Dort sind die wichtigsten Unterschiede, Migrationspunkte und typischen Stolperstellen zusammengefasst.
>
UI eXtension, kurz UIX, ist eine Home-Assistant-Integration für Anpassungen an der Oberfläche. Sie erweitert Karten, Zeilen, Badges, Dialoge und andere Frontend-Elemente mit CSS, Templates und zusätzlichen UI-Verhalten.

UIX besteht aus drei großen Bereichen:

- [UIX Styling](./using/index) für CSS-Anpassungen an Home-Assistant-Frontend-Elementen.
- [UIX Forge](./forge/index) für dynamisch erzeugte Elemente, wiederverwendbare Vorlagen und erweiterte Sparks.
- [UIX Broker](./broker/index) für deklarative Interaktionen: Browser-Events, Tastenkürzel und Home-Assistant-Events wählen ein Element aus, prüfen Regeln und führen Direktiven in ihrer Reihenfolge aus.

## Funktionen der UIX-9.x-Versionen

- [Eigene Seitenleisten-Verknüpfungen](./extras/custom-sidebar-panels) öffnen HA-Seiten und externe Webseiten. Die Desktop-Tab-Option unterscheidet sich je nach Version, Ziel und Client; die Anleitung beschreibt die aktuellen Einschränkungen und die Companion-App.
- Der [visuelle Forge-Editor](./forge/forge#visual-editor-cards-and-badges) bearbeitet Karten und Badges. `element_base` erhält die native Konfiguration mit ihren Templates.
- [Popover-Timeouts](./extras/uix-actions#popover) schließen eingeblendete Inhalte automatisch.

- [Form Spark](./forge/sparks/form) und [Popover-Aktion](./extras/uix-actions#popover) für Formulare und eingeblendete Inhalte.
- [Frame-Panels stylen](./extras/style-frame-panels) mit interner Frame-Laufzeit; diese experimentelle Option bleibt standardmäßig deaktiviert.
- [Theme-Schriften mit `uix-fonts`](./using/themes) und [Entitätsbilder in Kartenübersichten](./using/images), einschließlich der Anpassung an Home Assistant 2026.10.
- [Broker-Direktiven-Regeln](./broker/directives#direktiven-regeln) können Ergebnisse früherer JavaScript- oder Template-Direktiven verwenden.

Die [Installation über Marketplace](./quick-start) richtet UIX automatisch als Dienst ein. Bei der [Deinstallation](./faq) werden auch Foundries, Seitenleisten-Verknüpfungen und weitere Diensteinstellungen entfernt.

## Schnell loslegen

Der beste Einstieg ist der [Schnellstart](./quick-start). Dort findest du Installation, Einrichtung als Home-Assistant-Dienst und je ein erstes Beispiel für UIX Styling und UIX Forge.

## Wichtige Bereiche

- [UIX Styling verwenden](./using/index)
- [UIX Forge verwenden](./forge/index)
- [UIX Broker verwenden](./broker/index)
- [Konzepte verstehen](./concepts/index)
- [Debugging](./debugging/index)
- [FAQ](./faq)

> **Stand dieser deutschen Doku**
> Aktueller stabiler Quellenabgleich: 29.12.2026, UIX **10.1.0**, `master 519932d`. Frühere Prüfstände sind im Übersetzungsstatus historisch dokumentiert. Maßgeblich bleibt die englische Originaldokumentation.
