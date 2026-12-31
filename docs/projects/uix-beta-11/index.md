---
title: UIX 11.0.0-beta.0 – Änderungen und Migration
description: Getrennte Beta-Ergänzung zur weiterhin aktuellen stabilen UIX-10.1.0-Anleitung.
---

# UIX 11.0.0-beta.0 – Beta-Ergänzung

::: warning Vorabversion, keine stabile Upgrade-Empfehlung
**Aktuelle stabile Version: UIX 10.1.0.** Die [stabile Anleitung](../uix/) bleibt erhalten. Diese getrennte Ergänzung beschreibt **UIX 11.0.0-beta.0**, insbesondere die Änderungen aus `b4b1d04` und `f59864e`. Die neuen UIX Tools und nativen Hidden-Entity-Felder erfordern **Home Assistant 2027.1.0 oder neuer**. Ihre Verfügbarkeit darf nicht auf die stabile 10.1.0-Anleitung mit HA ab 2026.12.0 übertragen werden.
:::

Dies ist eine versionierte Änderungs- und Migrationsreferenz, keine Kopie aller unveränderten Grundlagen. Die verlinkten stabilen Kapitel bleiben Grundlagenreferenzen für 10.1.0; die hier beschriebenen Ersetzungen gelten für die Beta. Diese Veröffentlichung verändert keine Home-Assistant-Installation und testet keine Geräte.

## Quellen und Sprachen

Abgleich: **31.12.2026**. Grundlage ist die Dokumentation im [Release 11.0.0-beta.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.0). Die betroffenen Dokumentationsdateien stimmen in diesem Tag mit `f59864e` überein. Die Manifest-Versionsnummer in den vorherigen Entwicklungscommits lautete noch 10.1.0; sie macht diese Änderungen nicht zu stabilen 10.1-Funktionen.

[DE](/projects/uix-beta-11/) · [EN](/en/projects/uix-beta-11/) · [FR](/fr/projects/uix-beta-11/) · [Quellen- und Beispielnachweis](/projects/uix-beta-11/source-review.json)

Inhalt nach der kanonischen englischen Dokumentation von [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), übersetzt und redaktionell zusammengefasst. Die eingefügten YAML-Beispiele stammen unverändert aus dem eingefrorenen Quellstand. Die technische Prüfung ist keine unabhängige sprachliche Zertifizierung oder Laufzeitprüfung.

## Überblick

Die Release-Anforderung lautet **Home Assistant 2027.1.0 dev/beta oder neuer** (`hacs.json`: `2027.1.0.dev0`). Die kanonische Dokumentation nennt für UIX Tools und die Hidden-Entity-Felder **2027.1.0 oder neuer**; die Beispiele hier verwenden diese dokumentierte Grenze. UIX 11 ist damit kein Update für ein unverändertes HA-2026.12-System.

| Bereich | Änderung in der Beta |
| --- | --- |
| UIX Tools | Neuer Zustandseditor für Administratoren, ab HA 2027.1.0. |
| Frontend-Zustandsdrosselung | Entfernt, einschließlich bisheriger Browser-APIs. |
| Home Summary Spark | Entfernt; native Hidden-Entity-Listen und Entities Spark verwenden. |
| Configuration / Entities / Foundries | Gemeinsame Filter und aktualisiertes Wartungsbeispiel. |
| Karten und Badges | UIX-Konfiguration bleibt beim visuellen Speichern erhalten; Skeleton-Wrapper werden berücksichtigt. |
| Namenskontext | Tile-Namensbestandteile werden ab HA 2027.1 einzeln formatiert. |
| Forge | Ladeplatzhalter, Badge-Vorschau, erneute Spark-Zielsuche und Footer-Layout. |
| Templates | Panelkontext wird bei globalem Theme-Wechsel und lokalisiertem Titel aktualisiert. |

Weitere im Beta-Release aufgeführte Korrekturen betreffen `hass`-Updates in App-Frames, lokale Themes unter HA 2027.1, doppelte Karten-Styles durch Skeleton-Overlays, sofort fehlschlagende Reload-Schaltflächen für Forge/Broker/Locks sowie die Entitätszustands-Abonnements von Tile-Icons im Broker. Der [vollständige Releasebericht](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.0) bleibt die Referenz für diese Fehlerkorrekturen.

## UIX Tools

UIX Tools ist ein neuer Bereich für Administratoren in der Home-Assistant-Seitenleiste, **keine separate Integration und kein Ersatz für die entfernte Zustandsdrosselung**. Er benötigt HA 2027.1.0 oder neuer.

Der Tab **States** übernimmt Layout und Arbeitsablauf des Home-Assistant-Frontends 20261125.7. Er zeigt aktuelle Entitätszustände und Attribute sowie optional Geräte- und Bereichsspalten. Filter durchsuchen Entität, Zustand, Gerät, Bereich oder Attribut. `*` steht für beliebig viele Zeichen; bei Attributen sucht `key: value` nach beiden Teilen.

Ein Klick auf die Entitäts-ID übernimmt sie in den Editor. Dort lassen sich Zustand und YAML-Attribute setzen, die ausgewählte Entität aktualisieren und ihre Historie öffnen. Zeilensymbole kopieren die ID oder öffnen weitere Informationen.

::: info Zustand setzen ist kein Gerätebefehl
Das Setzen eines Zustands verändert die Darstellung des Zustands in Home Assistant. Es kommuniziert nicht mit einem physischen Gerät. Es ist deshalb kein Test dafür, ob ein Gerät einen Steuerbefehl ausführt.
:::

Große Tabellen verwenden `uix-tools-virtualizer`. DOM-Selektoren, die bisher `lit-virtualizer` ansprechen, müssen für diese Tabelle den neuen Elementnamen verwenden.

## Migration: Zustandsdrosselung entfernt

Die UIX-Frontend-Zustandsdrosselung und ihre Integrationsoptionen sind in der Beta entfernt. Home Assistant verarbeitet Zustandsaktualisierungen über entitätsbezogene Abonnements; die bisherige UIX-View-Drosselung ist mit den aktuellen Frontend-Änderungen nicht mehr wirksam.

Gespeicherte Drosselungseinstellungen werden ignoriert; dafür ist keine Bereinigung nötig. Andere Performance-Einstellungen bleiben verfügbar. Entferne aus eigenen Browseraktionen, Dashboard-Schaltflächen und Skripten Aufrufe von `window.uixCoordinator.setThrottleOverride()` sowie Zugriffe auf `hassThrottleEnable` und `hassThrottleMs`. Diese APIs sind entfernt; insbesondere der Methodenaufruf kann JavaScript-Fehler verursachen.

Die [Drosselungsanleitung für 10.1.0](../uix/extras/frontend-states-throttling) bleibt eine stabile Versionsreferenz. Ihre Entfernung in der Beta bedeutet nicht, dass die Funktion rückwirkend in 10.1.0 entfernt wäre. Die Beta-Funktionsübersicht führt sie nicht mehr als verfügbare Funktion.

## Migration: Home Summary Spark ersetzt

Der bisherige `type: home-summary` **Spark** entfällt in der Beta. Die native Home-Assistant-Karte `type: home-summary` bleibt bestehen. Sie ist nicht mit dem entfernten Spark gleichzusetzen.

Ab **HA 2027.1.0** akzeptiert die native `home`-Strategie `maintenance_hidden_entities`, `climate_hidden_entities` und `light_hidden_entities`. Sie reicht die jeweilige Liste als `hidden_entities` an die passende Home-Summary-Karte weiter. Bei einer manuell konfigurierten nativen Home-Summary-Karte kann `hidden_entities` direkt gesetzt werden. Ältere Frontends ignorieren unbekannte Strategie-Schlüssel; dieses Beispiel setzt die neuen Optionen voraus.

Verwende einen **Entities Spark** je zu erzeugender Liste. Ein Spark mit `id` kann Abfrageergebnisse für einen Configuration Spark oder ein Forge-Template bereitstellen; mit `path` schreibt er sie zusätzlich in die Strategie. Ein Configuration Spark kann mit `$in_entities: <id>` auf einen benannten Entities Spark derselben Forge zugreifen. In Templates stehen dessen IDs über `uixForge.entities["<id>"]` zur Verfügung.

Eine Foundry hält den gemeinsamen Filter. Lokale Spark-Ergänzungen werden über denselben `type` und dieselbe `id` zusammengeführt. Jede Forge führt den Filter unabhängig aus; eine Foundry macht daraus kein gemeinsames Live-Abonnement aller Forges. Das [stabile Home-Summary-Spark-Kapitel](../uix/forge/sparks/home-summary) bleibt für 10.1.0 erhalten.

### Wartung auf Home und der geöffneten Unterseite filtern

1. Erstelle in HA das Label `excluded_from_maintenance` und weise es den auszuschließenden Entitäten zu. Lass die Wartungszusammenfassung in Home eingeschaltet.
2. Erstelle die Foundry `maintenance-exclusions` mit diesem unveränderten kanonischen Beispiel:

<<< @/public/projects/uix-beta-11/maintenance-exclusions.yaml

3. Verwende das folgende Dashboard-YAML. Passe `/filtered-home` in `navigation_path` an den tatsächlichen Dashboard-Pfad an; `/maintenance` bleibt die Unterseite. Bei einem neuen Home-Dashboard öffnest du dessen Rohkonfiguration und ersetzt die Dashboard-Konfiguration durch dieses Beispiel; sichere vorher die bisherige YAML. Es wird hier nichts automatisch eingespielt.

<<< @/public/projects/uix-beta-11/filtered-home.yaml

Der Entities Spark füllt `maintenance_hidden_entities`. Die Home-Strategie reicht diese Liste an die native Wartungszusammenfassung weiter. Der Configuration Spark hüllt deren Karten im Hauptlayout und in der Seitenleiste ein, um die Tap-Aktion zur gefilterten Wartungs-Unteransicht umzuleiten. Deren Maintenance-Strategie entfernt erzeugte Karten, deren `entity` dem Foundry-Filter entspricht. `subview: true` blendet die Unterseite aus der Tab-Leiste aus.

**Das eigenständige integrierte Maintenance-Panel bleibt ungefiltert.** Für Lights oder Climate kann der Entities Spark stattdessen `light_hidden_entities` beziehungsweise `climate_hidden_entities` befüllen. Diese Listen konfigurieren Home-Summary-Karten, nicht die eigenständigen Panels.

### Abfrage inspizieren

Für eine Strategie erhält `uix_entities_inspect` die Forge-Strategie als JavaScript-Objekt, beginnend bei `type: custom:uix-forge` innerhalb von `strategy:`. Das aktualisierte Beispiel verwendet `element: { type: "home" }` und die Foundry `maintenance-exclusions`. Eine Spark-`id` beziehungsweise `spark_id` als zweites Argument wählt den gewünschten Entities Spark; alternativ ist ein Index ab `0` möglich. Das Ergebnis steht in `window.uix_inspect.entities.ids`.

## Karten, Namenskontext und Forge

### Visuelle Bearbeitung und DOM

UIX hält `uix`- und `card_mod`-Konfiguration von der nativen Editorvalidierung für Karten und Badges fern und erhält sie beim Speichern visueller Änderungen. Neuere HA-Versionen können zwischen `hui-card` und die eigentliche Karte einen `ha-skeleton-overlay` einfügen. `:host` und die UIX-Klasse beziehen sich weiterhin auf das Ziel, beispielsweise `tile` oder `button-card`, nicht automatisch auf diesen zusätzlichen Wrapper.

Die Pfade lauten damit schematisch `hui-card → ha-skeleton-overlay → tile → shadowRoot → ha-card`. Bei `button-card` liegt zwischen dessen Shadow Root und `ha-card` außerdem ein `div`. Bei `streamline-card` folgen auf dessen Shadow Root noch die geladene Karte und deren Shadow Root. Für Custom Cards mit abweichender Struktur bleibt die zusätzliche Anwendung auf `ha-card` relevant; bestehende Selektoren müssen zum tatsächlichen DOM passen.

### Tile-Namen ab Home Assistant 2027.1

Namenskontext wird abhängig vom Host über eine begrenzte `hass`-Eigenschaft oder den HA-Formatterkontext geliefert. Es ist nicht mehr pauschal erforderlich, dass jeder ausgewählte Host eine `hass`-Eigenschaft annimmt. Theme-Bindings verwenden weiterhin `uix-<thing>-context-yaml`; direktes `uix.context` hat am selben Host Vorrang.

Tile-Karten verwenden ab HA 2027.1 Entitätsinhalte für Primär- und Sekundärzeile. Beim Standardnamen greift `request: default`; ein wörtlicher eigener Name bleibt unverändert. Explizit ausgewählte Teile wie Gerät und Entität werden getrennt formatiert: `request: [device, entity]` trifft nicht beide sichtbaren Teile gemeinsam. Das gilt auch, wenn HA eine vorhandene mehrteilige `name`-Konfiguration beim Laden in Inhaltsteile umwandelt.

Dieses kanonische Beispiel trifft nur die Geräte-Teil-Anfrage:

<<< @/public/projects/uix-beta-11/entity-name.yaml

Der Entitätsteil wird weiterhin separat formatiert. HA kann identische Geräte-/Entitätsergebnisse unterdrücken. Zusätzliche Bestandteile oder Texte in Ersetzungen können Wörter wiederholen. UIX wendet die erste passende Regel genau einmal je Anfrage an und verarbeitet die Ersetzung nicht erneut mit weiteren Regeln.

### Ladeanzeige und Footer

Auf HA-Versionen mit Skeleton-Ladeanzeige verwendet Forge bei Karten- oder Badge-Platzierung den HA-Platzhalter, während Templates laden, wenn `forge.hidden` fehlt oder `false` ist. Dazu gehören die Formen `badge_as_card`, `row_as_card`, `card_as_badge` und `row_as_badge`. Danach übernimmt das eingebettete Element seine eigene Ladeanzeige.

Bei Karten berücksichtigt der Platzhalter verfügbare `forge.grid_options`; ungelöste Optionen verwenden vorübergehend einen Standard. Lädt die eingebettete Karte oder das Badge später fertig, versucht Forge Spark-Ziele erneut zu finden, wenn HA den Wrapper neu aufbaut. Badge-Forges folgen auch mit Skeleton dem Vorschauzustand von HA. Bei `mold: footer` hinterlässt das umgebende Lade-Overlay nach dem Laden keine zusätzliche Layoutbox.

### Panelkontext in Templates

`panel.theme` bleibt das direkt an der Dashboard-Ansicht gesetzte Theme oder `None`. `panel.globalTheme` bezeichnet das global angewendete HA-Theme. UIX aktualisiert den Panelkontext jetzt auch bei einem globalen Theme-Wechsel oder einer geänderten Übersetzung des Paneltitels. Das effektiv von UIX verwendete Theme ist weiterhin kein zusätzlicher Eintrag im `panel`-Wörterbuch.

## Versionswechsel und Veröffentlichungsumfang

Vor einem Beta-Update HA-Konfiguration und Dashboard-YAML sichern. Eigene Drosselungsaktionen und Home-Summary-Sparks erfassen und anhand dieser Migration anpassen. Die neuen HA-Felder nicht auf einem älteren Frontend als wirksam voraussetzen. Eine Aktualisierung auf Beta ist eine eigene Entscheidung; diese Dokumentation führt sie nicht aus.

Die Beta-Navigation ersetzt den entfernten Home-Summary-Spark-Verweis durch diese Migration und ergänzt UIX Tools. Die stabile Navigation behält die alten, dort gültigen Kapitel. Alle 14 betroffenen Quellseiten und die Navigationsänderung sind im [Quellennachweis](/projects/uix-beta-11/source-review.json) zugeordnet. Unveränderte Grundbegriffe sind in der [stabilen Referenz](../uix/) nachzulesen; Versionsentfernungen und neue Voraussetzungen richten sich für die Beta nach dieser Seite.
