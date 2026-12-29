---
title: Übersetzungsstatus
description: Status der deutschen UIX-Dokumentation gegenüber der englischen Originaldokumentation.
---
# Übersetzungsstatus

## master · 29.12.2026 · 519932d · UIX 10.1.0

Alle **70 kanonischen Seiten** sowie die Navigation aus `docs/mkdocs.yml` wurden mit `master 519932d` abgeglichen. Die Quellen sind identisch mit dem heute veröffentlichten [stabilen UIX 10.1.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.1.0). Gegenüber der gemeldeten Basis `eec3155` sind elf Quellseiten und die Navigation geändert, darunter Alert, relative Zeit, Medienquellen, Template-Formatierung und Sperr-Overlay. Gegenüber unserem letzten geprüften Stand `cd57527` ergänzt ausschließlich `using/themes.md` den Schlüssel `uix-marketplace`; die übrigen 69 Seiten und alle Codebeispiele sind unverändert. DE/EN/FR, Quellenhinweise, Versionen und Footer sind aktualisiert. Die bisher als Vorschau gekennzeichneten Funktionen gehören jetzt zum stabilen Release; Sicherheits- und Upgrade-Hinweise bleiben erhalten. [Quellenvergleich](/projects/uix/source-audit-20261229-1010.json). Geprüft werden Quellen, Beispiele, Sprachverweise, Navigation und Build; keine neue HA-Laufzeitprüfung und keine unabhängige sprachliche Zertifizierung. Die folgenden datierten Abschnitte sind historische Prüfstände.


## dev · 24.12.2026 · cd57527

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


[`cd57527`](https://github.com/Lint-Free-Technology/uix/commit/cd575278a135f228e2974b498233967023137d17) — Sperr-Overlay: Standardwert von `--uix-lock-z-index` jetzt `3` statt `10`, damit es im selben Stapelkontext unter HA-Kopfzeile und Seitenleiste bleibt. Hinweise zur Anpassung bei überlagerndem Karteninhalt und zur Normalisierung zahlenähnlicher Ausgaben bei einmalig gerenderten Broker-/Strategie-Templates ergänzt. Gegenüber `923e897` sind vier kanonische Seiten geändert: [Forge](./forge/forge), [Lock](./forge/sparks/lock), [Broker-Direktiven](./broker/directives) und [Templates](./using/templates). Die übrigen 66 Seiten und sämtliche Codebeispiele bleiben unverändert. Entwicklungsstand mit Paketmanifest 10.1.0-beta.8, keine Zusage für einen veröffentlichten Beta-Tag. Stabile Basis weiterhin 10.0.0. Keine neue HA-Laufzeitprüfung.

## dev · 22.12.2026 · 923e897

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


[`923e897`](https://github.com/Lint-Free-Technology/uix/commit/923e897cad242be9d1500e4e6c157d3315e82c12) ist in [Lock Spark](./forge/sparks/lock) in DE/EN/FR übernommen: Fehler in Bestätigungs-Templates verhindern die Freigabe und werden in der Browserkonsole gemeldet. Der Commit behebt zudem still fehlschlagende Bestätigungen für Nicht-Administratoren. Gegenüber dem bisherigen Snapshot `dcf90fc` ist nur diese kanonische Dokumentationsseite geändert; 69 weitere Seiten und sämtliche Lock-Codebeispiele bleiben unverändert. Entwicklungsstand, Paketmanifest 10.1.0-beta.2, keine Release-Zusage; stabile Basis 10.0.0. Kein neuer HA-Laufzeittest.

## dev · 20.12.2026 · 9153bd7 / dcf90fc

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Änderungen [`9153bd7`](https://github.com/Lint-Free-Technology/uix/commit/9153bd7a38e1b7b4004512a49448f18210ad25ee) und [`dcf90fc`](https://github.com/Lint-Free-Technology/uix/commit/dcf90fc342632ac19f14e44d6acc6f8450f13af4) sind in [Templates](./using/templates) und [Themes](./using/themes#media-sources) in DE/EN/FR übernommen: Theme-Makros und Debug-Kommentar für Medienquellen, sofortiges Abmelden nach dem letzten Nutzer sowie Wiederholung fehlgeschlagener gemeinsamer Abonnements nach fünf Sekunden mit Wartezeit bis zu einer Minute. Alle übrigen 68 kanonischen Seiten sind gegenüber dem bisherigen Snapshot unverändert. Entwicklungsstand mit Paketmanifest 10.1.0-beta.1; keine Zusage für einen bereits veröffentlichten Beta-Tag. Stabile Basis weiterhin **10.0.0**. Quellen und unveränderte Codebeispiele geprüft; keine neue HA-Laufzeitprüfung.

## 10.1.0-beta.1 · 18.12.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Medienquellen ab 10.1.0-beta.1: Die Änderungen `92154b2` und `188a8c0` wurden mit den Seiten [Bilder](./using/images), [Themes](./using/themes#media-sources) und [Ansichtshintergründe](./using/view-backgrounds) abgeglichen und in DE/EN/FR ergänzt. Dokumentiert sind URL-/CSS-Variablen, Templates, Aktualisierung, Fehler- und Ersatzwerte, private Medien sowie Hintergrundebenen. Die stabile Basis bleibt **10.0.0**. Quellen und Beispiele wurden geprüft; keine neue HA-Laufzeitprüfung.

## Release-Tag 10.0.0 erneut geprüft · 16.12.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Alle **69 Markdown-Seiten** des unveränderlichen Tags [`v10.0.0` / `25e1f32`](https://github.com/Lint-Free-Technology/uix/tree/v10.0.0/docs/source) sind vorhanden. Gegenüber dem bereits dokumentierten Vorschau-Stand `a36e175` sind **62 Seiten inhaltlich identisch**; sieben unterscheiden sich durch Verfügbarkeitshinweise, relative Zeit oder die Alert-Verlinkung. Die zusätzliche Alert-Seite gehört nur zur Vorschau. Die Quellprüfsummen wurden unter Berücksichtigung von LF/CRLF gegen Git verglichen; Assets sind zwischen diesen Ständen unverändert.

Ergänzt wurden eine [Upgrade-Checkliste](./index#upgrade-10-0-0), ausdrückliche Administratorhinweise bei Foundries/Broker und Links zum Sicherheitshinweis. Veraltete aktuelle Versionsangaben im Schnellstart und in Infokästen sind korrigiert. Die Migration erklärt weiterhin blockierte Secret-/Umgebungswerte, Include-Grenzen, öffentliche Parameter, private Sperren, HA-Neustart und Prüfung mit unterschiedlichen Benutzerrechten. Sicherheitsbanner und Vorschau-Abgrenzung bleiben erhalten. EN/FR sind entsprechend ergänzt; bestehende Codebeispiele unverändert.

[Prüfprotokoll des Release-Abgleichs](/projects/uix/source-audit-20261216-1000.json). Geprüft wurden Quellenabdeckung, technische Referenzen, Beispiele, Sprachverweise, Links und Build. Keine neue HA-Laufzeitprüfung und keine unabhängige sprachliche Zertifizierung. Die folgenden Abschnitte sind historische Prüfstände.

## Sicherheitsrelease 10.0.0 und Vorschau · 15.12.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die kanonischen Meldungen `06260ef`, `1e55b01`, `4fd07ef` und `335a7cd` sind eingepflegt. Stabile Basis ist **UIX 10.0.0**, `master 1e55b01`; der getrennt gekennzeichnete Vorschau-Abgleich reicht bis **10.1.0-beta.0**, `dev a36e175`. Alle **70** Quellseiten sind erfasst: 69 stabile Seiten und die neue Alert-Vorschauseite. Änderungen betreffen insbesondere YAML-Sicherheit, `!uix_param`, `secure_locks`, Backend-Fehlversuche und Browser-Loggrenzen. Relative Zeit und Alert benötigen die Vorschau. Ein sprachabhängiger Sicherheitsbanner ist auf allen UIX-Seiten eingebaut. EN ist synchronisiert, DE/FR sind redaktionell geprüft. Dies ist ein Dokumentationsabgleich, kein HA-Laufzeittest.

## Stabiles Release UIX 9.2.0 · 03.12.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Basis ist [UIX 9.2.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v9.2.0), veröffentlicht am 02.12.2026, Revision `2f85e9c`. **Home Assistant ab 2026.12.0 erforderlich.** Alle 69 kanonischen Seiten sowie Navigation, Bilder und Beispiele sind gegenüber `ea3370d` unverändert; der Merge `8fe0b43` ist ebenfalls abgedeckt.

Aktuelle Startseiten, Schnellstart, Footer, Quellenangaben und Metadaten nennen jetzt das stabile Release. Frühere 9.2-Beta-Verfügbarkeitshinweise sind als stabile Funktionen ausgewiesen. Die Toast-Ergänzungen gehören laut Release zu 9.2.0; der bisherige Hinweis auf 9.1.0-beta.3 wurde redaktionell korrigiert. Technische Kennungen und Codebeispiele bleiben erhalten. [Quellenvergleich](/projects/uix/source-audit-20261203-920.json). Die folgenden datierten Abschnitte sind historische Prüfstände. Keine neue HA-Laufzeitprüfung.

## Abgleich 6a2bad2 / 675a633 – Strategien und neue Sparks

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Am **27.11.2026** wurden alle **69** kanonischen Seiten bis [`dev 6a2bad250e1a`](https://github.com/Lint-Free-Technology/uix/commit/6a2bad250e1af75b058353a22371154df23474c8) abgeglichen. Die Meldung [`675a6339204d`](https://github.com/Lint-Free-Technology/uix/commit/675a6339204d3791f29b3a9046cc9cd38d70dba7) ergänzt Configuration-, Entities- und Home-Summary-Spark, Strategie-Mold, DOM-Helfer, Foundry-/Template-Verweise und fünf Bilder. Die spätere Meldung kennzeichnet alle drei Sparks ausdrücklich **ab 9.2.0-beta.3**.

Deutsch enthält die vollständigen neuen Anleitungen einschließlich aller **30 unveränderten Codeblöcke** dieser drei Seiten, Tabellen, Standardwerte, Einschränkungen, Bilder und Navigation. Die englische Spiegelung ist synchronisiert; Französisch bietet entsprechende Zusammenfassungen mit Originalbeispielen. Strategie-Updates, die Unterscheidung von Dashboard- und Strategieeditor, Patch-Fehler sowie das getrennte Filtern von Home-Zusammenfassung und Zielseite sind erläutert.

Zusätzlich gegenüber dem vorherigen geprüften Stand berücksichtigt: Toast-Icons, `supportingText`/`keepOpen` und das aktualisierte Lock-Notify-Script mit exakten `$uix.*`-Ersetzungen. Die [Quellenprüfung](/projects/uix/source-audit-20261127.json) hält die Änderungen fest. Stabile Basis bleibt **9.1.0**; **9.2.0-beta.3** ist der dokumentierte Entwicklungsstand. Keine neue HA-Laufzeitprüfung.

## Ergänzung 9528baa – Sperraktionen und Laufzeitdaten

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Am 23.11.2026 wurden alle **66** kanonischen Seiten mit [`dev 9528baaee9ce`](https://github.com/Lint-Free-Technology/uix/commit/9528baaee9cedc2cfb862cda2d6391b8a1fc647c) verglichen: `broker/directives.md`, `extras/uix-actions.md` und `forge/sparks/lock.md` sind geändert, 63 Seiten unverändert. Deutsch und Französisch ersetzen die bisherigen Ereignisse durch normale HA-Aktionen `retry_action` / `failed_action`, einschließlich Ausführungsreihenfolge und Hinweis zur Migration. Die englische Spiegelung wurde aktualisiert. Dokumentiert sind rekursive, typbewahrende Ersetzungen mit exakten `$uix.*`-Werten und das vollständige Notify-Script-Beispiel; YAML und Jinja daraus bleiben unverändert. [Quellenvergleich](/projects/uix/source-audit-20261123-9528baa.json). Entwicklungsstand **9.2.0-beta.1**, stabile Basis **9.1.0**; keine neue HA-Laufzeitprüfung.

Die folgenden Abschnitte sind historische Prüfstände. Deren `retry_event` / `failed_event`-Beispiele beschreiben frühere Entwicklungsrevisionen und sind keine aktuelle Konfiguration.

## Ergänzung 105c514 – HA-Benachrichtigung bei Fehlversuchen

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Am 23.11.2026 mit [`dev 105c5145a158`](https://github.com/Lint-Free-Technology/uix/commit/105c5145a158e18be9934e1c7553633ed5c5f1fe) verglichen: Von 66 kanonischen Seiten ist nur `forge/sparks/lock.md` geändert, 65 sind unverändert. DE/EN/FR enthalten jetzt die vollständige Automation mit `persistent_notification.create`, den visuellen Ereignisauslöser und die HA-Referenzen. Das YAML samt Jinja wurde unverändert übernommen. Dokumentiert sind auch die Reihenfolge `retry_event` vor `failed_event`, die mögliche doppelte Benachrichtigung beim letzten Fehlversuch und die optionalen Browserdaten. [Quellenvergleich](/projects/uix/source-audit-20261123-105c514.json). Keine neue HA-Laufzeitprüfung; stabile Basis und Entwicklungsstand bleiben getrennt. Die folgenden Abschnitte dokumentieren frühere Abgleiche.

## Kanonischer Abgleich – 23. November 2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Alle 66 englischen Quellseiten wurden mit [`dev 6597c4def884`](https://github.com/Lint-Free-Technology/uix/commit/6597c4def884f1595a6c3ffcbd337b1579f3fd80) verglichen. Gegenüber `fb36536` sind ausschließlich `broker/directives.md`, `extras/uix-actions.md` und `forge/sparks/lock.md` geändert; 63 Seiten sind identisch. DE und FR übernehmen die beiden neuen Sperrereignisse: `retry_event` bei jedem falschen Code, zusätzlich `failed_event` beim Erreichen von `max_retries`. Dokumentiert sind `user`, `retry_count`, `browser` sowie das optionale `browser_id` und der Zählerstand beim Grenzwert. Das neue YAML-Beispiel wurde unverändert übernommen.

Die englischen Seiten werden aus dem festgehaltenen Original erzeugt; vorhandene ausdrücklich dokumentierte redaktionelle Korrekturen bleiben erhalten. Stabile Basis bleibt 9.1.0; die neue Funktion wird als Dokumentationsstand des Entwicklungszweigs beschrieben. Keine neue HA-Laufzeitprüfung. [Quellenvergleich](/projects/uix/source-audit-20261123.json). Die folgenden Abschnitte sind historische Prüfstände.

## Inhaltliche Prüfung der Sprachfassungen

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Seiten werden zusätzlich redaktionell gegen die festgehaltene Quelle gelesen: Bedeutung, Voraussetzungen, Standardwerte und Einschränkungen werden verglichen und gefundene Widersprüche korrigiert. „Inhaltlich geprüft“ gilt nur für die erfasste Textfassung; Änderungen an Quelle oder Übersetzung erfordern eine erneute Prüfung. Den aktuellen Stand je Seite zeigt die [Dokumentationsübersicht](/documentation-status), die Prüfsummen und Begründungen stehen im [Inhaltsprüfbericht](/documentation-semantic-review.json).

Korrigierte ergänzende Beispiele, etwa `dissolve_target`, und redaktionelle Berichtigungen der englischen Quelle werden ausdrücklich gekennzeichnet. Der kanonische Quellstand bleibt separat gespeichert. Das ist keine unabhängige sprachliche Zertifizierung und kein neuer HA-Laufzeittest. Frühere Prüfberichte unten beschreiben ihren damaligen Umfang.

## Kanonischer Abgleich und offene Prüfhinweise – 20. November 2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die stabile Version ist jetzt [UIX 9.1.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v9.1.0), Release-Revision `ca36726`. Alle **66** kanonischen Seiten wurden mit [`dev fb36536`](https://github.com/Lint-Free-Technology/uix/commit/fb36536e5836d595637fbf3bc253d5fc0d3ed8d6) verglichen; dessen Dokumentation entspricht vollständig dem Release. Seit `3e330667` sind **vier Seiten geändert und 62 unverändert**. Navigation, Medien und sämtliche Codebeispiele sind unverändert.

- `26494fc0d752`: Die Badge-Erweiterung war bereits am 19. November eingepflegt und bleibt erhalten.
- `154de19563f4`: Lock Spark blockiert Zeigerinteraktionen auch auf dem gestalteten Elementrahmen; DE/EN/FR wurden entsprechend ergänzt.
- `bfc0f051b174`: Veraltete Beta-Verfügbarkeitshinweise bei Kontexten, Desktop-Seitenleisten-Tabs und Footer-Konfiguration wurden entfernt. Diese Funktionen werden jetzt als Bestandteil der stabilen Version beschrieben.

Die zwei offenen EN-Prüfhinweise auf der [Dokumentationsstatus-Seite](/documentation-status) betrafen Versionsabweichungen bei `concepts/context.md` und `extras/custom-sidebar-panels.md`. Quellangaben, Verfügbarkeit und stabile Versionsbasis wurden inhaltlich angeglichen. Die Seiten wurden nicht bloß als „geprüft“ umklassifiziert. Der Statusbericht wird mit aktuellen Prüfsummen und dem tatsächlichen offenen Bestand neu erzeugt; sein veraltetes festes Prüfdatum wurde ebenfalls korrigiert.

[Quellvergleich vom 20. November](/projects/uix/source-audit-20261120.json). Die Prüfung umfasst Quellabdeckung, technische Bezeichner, Beispiele, Medien, Sprachverweise, Links und Build. Sie ist keine unabhängige sprachliche Zertifizierung und kein Home-Assistant-Laufzeittest. Ältere Abschnitte unten dokumentieren den damaligen Stand.

## Vollständiger Quellenabgleich vom 19.11.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Alle **66** kanonischen Markdown-Seiten wurden mit [`dev 3e330667`](https://github.com/Lint-Free-Technology/uix/commit/3e330667ff27cedcbb84a1f4d370a35b809d2702) verglichen. Gegenüber dem zuvor geprüften Stand `df5f4d6` sind **drei Seiten geändert, 63 unverändert**. Es gibt keine neuen oder entfernten Seiten; kanonische Navigation und Medien sind unverändert.

- **Lock Spark / Badges:** Die Sperrebene liegt auf der gerenderten `hui-badge`-Oberfläche. Standard ist `left: 24px` ohne vertikalen Versatz. Ein explizites `icon_position` ersetzt den Standard vollständig. Beispiel und Referenztabelle sind in DE/EN/FR ergänzt. Meldung: [`26494fc0d752`](https://github.com/Lint-Free-Technology/uix/commit/26494fc0d752f3c18fc6aa48d493556cdedf4151).
- **Dialog- und Benachrichtigungsparameter:** `params` ist auf **512 KiB** begrenzt. Vollständige Werte der obersten Ebene werden von groß nach klein entfernt; kleinere Angaben wie `params.repository` bleiben verfügbar, wenn `params.marketplace` entfällt. Meldung: [`c2f284917609`](https://github.com/Lint-Free-Technology/uix/commit/c2f2849176094cb12b6c2cdff1e6dc4170060289).
- **Zusätzlich gefundene Footer-Änderung:** `forge.bottom` steuert die Anfangsposition direkt; `max_width` und `bottom` unterstützen Templates **ab 9.1.0-beta.5**. Standardwerte und das Beispiel mit `calc(100vh - 100px)` sind übernommen. Zugehörige Meldungen: `f905e7036d7d` und `c8cde9254807`.

Der englische Spiegel enthält alle 66 aktuellen Quellseiten mit unveränderten Codebeispielen. Die DE/FR-Fassungen sind für die tatsächlichen Änderungen aktualisiert; bestehende redaktionelle Zusammenfassungen und geprüfte Cache-Klarstellungen bleiben erhalten. Die [Quellenprüfung](/projects/uix/source-audit-20261119.json) dokumentiert den Vergleich. **Stabile Basis bleibt UIX 9.0.0 / HA ab 2026.11.0**; **9.1.0-beta.8** bezeichnet den dokumentierten `dev`-Quellstand, keine neue stabile Freigabe.

Geprüft werden Quellenabdeckung, technische Kennungen, Beispiele, Medien, Navigation und der Dokumentationsbuild. Das ist keine wortgleiche Übersetzung oder unabhängige sprachliche Zertifizierung und kein neuer Home-Assistant-Laufzeittest.

## Kanonischer Abgleich · 2026-11-12

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Vorschau [df5f4d6](https://github.com/Lint-Free-Technology/uix/commit/df5f4d67ecbd36c37fca96f4bb2df5d0e14dc16c) entfernt die Element-Standardwerte und nennt die Mindestversion für die Desktop-Tab-Option.

## Abgleich vom 09.11.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die [UIX-Kontexte](./concepts/context) erklären Vererbung, Vorrang direkter Konfiguration, Namensregeln und Fehlersuche. Konzeptübersicht und Theme-Anleitung verlinken die neue Seite. Geprüft sind **67** kanonische Seiten bis **9.1.0-beta.2**.

[602a017](https://github.com/Lint-Free-Technology/uix/commit/602a017124bf52d370c800080065bf9d13783891) · [509b2c2](https://github.com/Lint-Free-Technology/uix/commit/509b2c2475ce6b574876a8353f88aedf87e7b2e3)

## Abgleich vom 08.11.2026: Element-Standardwerte

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Meldungen [0c09117](https://github.com/Lint-Free-Technology/uix/commit/0c09117ef5af41c0eeb81831e13183bfb7f3d6a0) und [e28976f](https://github.com/Lint-Free-Technology/uix/commit/e28976f96db019e009c4c604e80c0885c1b3ea67) sind eingepflegt. Der vollständige archivierte Quellbaum auf `dev e28976f` umfasst **66** kanonische Markdown-Seiten. Gegenüber `e7b5bdd` ist Standardwerte für Elementkonfigurationen neu; die Seitenleisten-Anleitung entfernt einen Vorschauhinweis. Die übrigen 64 Seiten und Medien sind unverändert; der neue Navigationseintrag ist übernommen.

DE/FR enthalten die vollständige neue Anleitung mit UI-/YAML-Konfiguration, Glance-Entitäten, kompakten Entitätsangaben und durch Punkte getrennten Objektpfaden wie `group_config.name`. Vorhandene Werte bleiben maßgeblich; Array-Indizes und überlappende Pfade sind nicht erlaubt. Alle drei YAML-Beispiele stimmen mit der Quelle überein. EN ist synchronisiert, Navigation, Startseite und Footer sind aktualisiert. **UIX 9.0.0 / HA ab 2026.11.0** bleibt die stabile Basis; die neue Dokumentation stammt aus **dev / 9.1.0-beta.1**. Dies ist eine Dokumentationsprüfung, kein neuer HA-Laufzeittest.



## Abgleich vom 07.11.2026: Desktop-Tabs in der Vorschau 9.1.0-beta.0

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Geprüfte Meldungen: [1d53592](https://github.com/Lint-Free-Technology/uix/commit/1d53592b241ec8666b34d67056671bb37d1c2a1f) / [e7b5bdd](https://github.com/Lint-Free-Technology/uix/commit/e7b5bdd811a53960e9559c53a354c7855c537286). Der vollständige archivierte Quellbaum auf `dev` umfasst **65** kanonische Markdown-Seiten. Gegenüber `f63ebbd` ist nur [Eigene Seitenleisten-Verknüpfungen](./extras/custom-sidebar-panels) inhaltlich geändert; 64 Seiten, Navigation und Medien sind unverändert. Unterschiedliche Zeilenenden wurden berücksichtigt.

**Open in new tab (desktop only)** betrifft interne HA-Pfade im Desktop-Browser. In der Companion-App wird innerhalb der App navigiert; externe Webseiten-URLs verwenden die Option nicht. Blockiert der Desktop-Browser den Tab, wird der HA-Pfad im aktuellen Tab geöffnet. Diese neue Beschreibung ist ausdrücklich **ab 9.1.0-beta.0** dokumentiert. **9.0.0 / HA ab 2026.11.0** bleibt die stabile Basis; die Vorschau wird nicht als stabile Freigabe ausgegeben.

EN ist mit der geänderten Originalseite synchronisiert, DE/FR und ihre Übersichten sind angepasst. Unveränderte englische Seiten behalten ihre weiterhin gültigen älteren Quellenhinweise. Quellen- und Übersetzungsmanifeste wurden aktualisiert. Dies ist ein Dokumentationsabgleich, kein neuer HA-Laufzeittest.


## Abgleich vom 05.11.2026 mit UIX 9.0.0

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Alle **65** kanonischen Quellseiten wurden mit [`master f63ebbd`](https://github.com/Lint-Free-Technology/uix/commit/f63ebbdda5294fe0b9d31d89d4942496ebe55722) verglichen. Seit unserem Stand `e4a1caa` sind **acht Seiten geändert**, 57 sind unverändert. Gegenprüfung von `dev ef414d9` ergab dieselbe Dokumentation, einschließlich Navigation und Medien. Die Meldungen `fa4a427`, `5c253f9`, `4768bff`, `f63ebbd` und `99293d1` sind damit abgedeckt. Weitere Dokumentationsabweichungen wurden auf den aktuellen Zweigen nicht gefunden.

- **UIX 9.0.0** ist seit 04.11.2026 stabil und benötigt **Home Assistant ab 2026.11.0**. Ehemalige Vorschauhinweise wurden auf den aktuellen Seiten berichtigt.
- **Marketplace** übernimmt Installation und Dienstanlage. Die manuelle Einrichtung ist separat beschrieben. Bei Marketplace-Deinstallation werden auch Foundries, Seitenleisten-Einträge und Diensteinstellungen entfernt.
- **Frame-Panels** verwenden im aktuellen Beispiel `a0d7b954_tailscale`. Das frühere HACS-Stylingbeispiel ist aus der aktuellen Referenz entfernt.
- **Beiträge** unterscheiden `feat!:`/`BREAKING CHANGE: ...` für Hauptversionen von `feat(major):` für Minor-Versionen.
- **Forge, Popover-Timeout und Seitenleisten** sind stabile 9.0.0-Funktionen. Startseiten, Footer, Metadaten und EN-Quellspiegel sind synchronisiert. Die gemeldete Forge-Animation wurde gegen die Quelle geprüft.

Das Original und der vorherige Doku-Stand wurden gesichert. Der Abgleich prüft Quellen, Übersetzungsänderungen, technische Kennungen, Code, Medien und Links. Eine HA-Laufzeitprüfung gehört nicht zu diesem Dokumentationsabgleich.

## Abgleich vom 02.11.2026: Vorschau 9.0.0-beta.8

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Meldungen zu `f769f06`, `2782a71`, `1f69b99` und `e4a1caa` wurden bis zur [kanonischen Revision e4a1caa](https://github.com/Lint-Free-Technology/uix/commit/e4a1caa6437f88282cfe04d768d3c11df387fc42) geprüft. Der Quellenvergleich aller **65** Seiten ergab drei geänderte Seiten und die Verschiebung einer Seite; EN ist synchronisiert, DE/FR sind entsprechend ergänzt.

- [Popover-Timeout](./extras/uix-actions#popover), ab **beta.7**: Millisekunden, Bereich `0`–`2147483647`, eigener Timer je Popover, keine Verlängerung durch Interaktion, keine Footer-Aktion/Formularübermittlung beim Ablauf.
- [Seitenleisten-Verknüpfungen](./extras/custom-sidebar-panels), externe Ziele und neue Tabs ab **beta.8**: erlaubte URL-Schemata, Rückkehr zur vorherigen HA-Seite und Ausweichverhalten bei Popup-Sperre.
- Seite und Navigation nach **Extras** verschoben; alte Adressen bleiben als Verweise erhalten. Startseiten, Footer und Prüfmanifeste aktualisiert. Cache-Klarstellung erhalten.
- **Stabil bleibt 8.4.0 / HA ab 2026.10.0**. Die neuen Vorschaufunktionen benötigen **HA ab 2026.11.0b0**. Historische Versionsangaben bleiben unverändert.

Vorherige Quellen gesichert. Quellen, technische Kennungen, Codebeispiele, Build und Links werden geprüft; dies ist kein HA-Laufzeittest.

## Abgleich vom 31.10.2026: 65 Quellseiten, Vorschau 9.0.0-beta.6

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die gemeldeten Revisionen [`964f440`](https://github.com/Lint-Free-Technology/uix/commit/964f4402b6f263a5deac53327b825a85cb3e3e72), [`e6fb84d`](https://github.com/Lint-Free-Technology/uix/commit/e6fb84dd715ea4bac9a330357705897ea8d44690) und [`25aec39`](https://github.com/Lint-Free-Technology/uix/commit/25aec397f873e566c2ead0201d819595854405ab) wurden gegen den zuvor geprüften Stand verglichen. Der vollständige neue Quellbaum umfasst **65** Markdown-Seiten; EN wurde synchronisiert, DE/FR wurden für die tatsächlichen Änderungen ergänzt.

- Neue vollständige Seite zu [eigenen Seitenleisten-Verknüpfungen](./using/custom-sidebar-panels), ausdrücklich **ab 9.0.0-beta.6**: Einrichtung, Admin-Option, interne Ziele, feste URL, Bearbeiten/Löschen, Benutzerreihenfolge und Browserverlauf.
- Neue Seite in Themenübersicht und Seitennavigation aufgenommen. Forge-Migration benennt die Aktion **Convert to visual editor**; ausschließlich `element.type` wird nach `element_base.type` verschoben.
- Das Original entfernt außerdem die Beispiele zum erzwungenen YAML-Modus im Automationseditor. DE/FR bewahren sie in einem deutlich als historisch markierten, eingeklappten Abschnitt für bestehende Links auf.
- Startseiten, Footer, Prüfmanifeste und `llms.txt` nennen den aktuellen Prüfstand. **Stabile Basis bleibt 8.4.0** (Release vom 07.10.2026, Revision `71b8ccd`), Mindestversion **Home Assistant 2026.10.0**. **9.0.0-beta.6** und Revision **e6fb84d** sind der getrennte Vorschau-Dokumentationsstand, kein neuer stabiler Release.
- Bereits geprüfte redaktionelle Cache-Korrekturen bleiben erhalten. Historische Abschnitte und Hinweise auf die Einführung einzelner Funktionen behalten ihre damaligen Versionsnummern.

Backup vor Änderungen vorhanden. Prüfung umfasst Quellenvergleich, vollständige Pfadabdeckung, technische Kennungen, Dokumentationsbuild und lokale Links/Sprachverweise; keine erneute Übersetzung unveränderter Seiten und kein HA-Laufzeittest.

## Inhaltsabgleich vom 27.10.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die verbliebenen Hinweise des vollständigen DE/EN/FR-Inventars sind [einzeln bewertet](/documentation-review.json). Die kanonische englische Vorschau bleibt erhalten. Zwei widersprüchliche Cache-Absätze wurden anhand der Implementierung berichtigt: `clear-cache` erhält `localStorage` und die Browser-Mod-Kennung. Die Prüfsummen der angepassten englischen Seiten sind mit dieser redaktionellen Korrektur fortgeschrieben; kanonische Quellen und Codebeispiele bleiben unverändert.

18 französische Referenzseiten enthalten zusammen 199 ergänzende Konfigurationen aus den deutschen Beispielen, mit französischen Überschriften und unveränderten technischen Werten. Fehlende Erläuterungen zu Themes, Foundries, DOM-Pfaden und Browser-Overrides wurden ergänzt; ein englischer Theme-Absatz ist jetzt französisch. Historische Versionsangaben und unterschiedlich gegliederte Zusammenfassungen sind als geprüfte Unterschiede erfasst. Stabile Basis und kanonische Vorschau werden weiterhin getrennt ausgewiesen. Dies ist eine Dokumentationsprüfung, kein neuer HA-Laufzeittest.

Diese Seite dokumentiert den aktuellen Abgleich der deutschen UIX-Dokumentation mit der englischen Originaldokumentation.

## Inhaltsprüfung vom 26.10.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Alle **64 kanonischen Seiten** wurden erneut gegen die englische Quelle [`26e54e6`](https://github.com/Lint-Free-Technology/uix/tree/26e54e6d4973231a393933e6479ed1b03cc86cd3/docs/source) geprüft. `dev` ist seit dem letzten Abgleich unverändert; die Originalwebsite nennt weiterhin **9.0.0-beta.2**. Stabile Basis bleibt **8.4.0**.

- **Korrigiert:** Die deutschen Abschnittshintergründe verwenden jetzt die dokumentierten Variablen für Farbe/Deckkraft und `background.uix` statt eines abweichenden Beispiels. Der seltene `custom:mod-card`-Ausweg, seine Warnung und der Template-Debug-Marker samt 20-Sekunden-Cachefrist sind ergänzt.
- **DE/FR ergänzt:** vollständige Badge-Beispiele und Broker-Direktiven für Badge, Lock und Action Handler. Französisch erhält den korrekten geerbten Standard der Tooltip-Pfeilgröße und den Theme-Debugging-Kontext.
- **DE vertieft:** YAML-Anker, Includes, Secrets, Merge-Ergebnisse und leere Billet-Slots in Foundries; außerdem Throttling, Section-/Footer-Molds, Background-Adapter, Map-Filter, Event-Zusammenführung und eingebettetes More-info. Lock-/Overlay-Positionen und der Overlay-Rahmenradius nennen die tatsächlichen Standardwerte.
- Die [Prüfübersicht](/projects/uix/translation-review.json) hält Quellen- und Übersetzungsstände pro Seite fest. Tabellen-Schlüssel, Gegenstücke und ergänzte Beispiele wurden geprüft; Build, Links, Medien und Sprachmetadaten werden separat mitgeprüft. Technische Schlüssel und übernommene Codebeispiele bleiben in Originalschreibweise.

DE/FR bleiben redaktionelle Übersetzungen mit teils kompakterem Aufbau. Der Abgleich ist keine unabhängige Übersetzungszertifizierung und kein Home-Assistant-Laufzeittest. Die EN-Sprachwahl öffnet weiterhin die Originalseite in einem neuen Tab.

## Gesamtprüfung vom 22.10.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Alle **64 kanonischen Markdown-Seiten** wurden gegen den eingefrorenen [englischen Stand `26e54e6`](https://github.com/Lint-Free-Technology/uix/tree/26e54e6d4973231a393933e6479ed1b03cc86cd3/docs/source) geprüft. Gegenüber dem letzten Vorschau-Abgleich `e2e0701` sind Forge-Referenz, Foundries und Forge-Übersicht geändert; die übrigen 61 Originalseiten sind unverändert. Die stabile Veröffentlichung bleibt **8.4.0**, die geprüfte Vorschau ist **9.0.0-beta.2**.

- **EN:** Alle 64 Seiten enthalten jetzt den englischen Originalinhalt statt Platzhaltern, mit angepassten Hinweiskästen, Abschnittsankern, Links, Medienpfaden und CC-BY-4.0-Quellenangabe. Original- und Ausgabedateien sind im [Prüfmanifest](/projects/uix/canonical-review.json) durch Hashes zugeordnet; Codeblöcke werden mit normalisierter äußerer Einrückung, entfernten Leerzeichen am Zeilenende und vereinheitlichten Zeilenenden verglichen.
- **DE/FR:** Ergänzt sind Broker-Badge, Text content, Lock und Action handler; die Forge-Vorschau umfasst nun auch Typanker, native Basis in Foundries und Blank Badges. Französisch erhält fehlende Tooltip-Optionen, Scrollverhalten und aktuelle CSS-Standardwerte.
- **DE:** Foundry-Beispiele korrigiert (`uix_foundries`, oberstes `foundry`, `forge.billets`, native Typregel, Spark-Merge und Makro-`returns`). FAQ zur Card-mod-Kompatibilität bis 4.2.1 und zur Migration berichtigt; Browser-Event-Action, Cache-Erhalt, Integrationsabhängigkeit, State-Throttling, Billet-Priorität und fehlende Spark-CSS-Optionen ergänzt.
- Alle kanonischen Seiten besitzen DE/EN/FR-Gegenstücke. Der alte englische Pfad `style-custom-panels` verweist auf `style-frame-panels`. Fehlende Originalmedien wurden ergänzt; Sprach-/Quellenverweise und lokale Bilder werden mitgeprüft.

Das ist ein Quellen-, Inhalts- und Dokumentationsabgleich; die DE/FR-Texte bleiben redaktionell übersetzte Fassungen, keine zeilenidentischen Kopien und keine unabhängig zertifizierte Übersetzung. Es wurden keine HA-Systeme aufgerufen oder verändert. Release-Metadaten bleiben 8.4.0; Vorschauversion und -revision werden separat geführt. Der zuvor veröffentlichte gezielte Forge-Abgleich bleibt unten als Historie erhalten.

## Forge-Abgleich vom 22.10.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die [kanonische Änderung `1badf70befb9`](https://github.com/Lint-Free-Technology/uix/commit/1badf70befb9c9d3d7b06c0eced75af7d552aff1) auf `dev` ergänzt den Verfügbarkeitshinweis für den visuellen Forge-Editor ab **9.0.0-beta.2**. Der dazugehörige Abschnitt fehlte bisher auf unseren Seiten. Eine mit der Quelle abgeglichene Zusammenfassung ist jetzt in **DE/EN/FR** verfügbar: Native, Forge, Element, Foundry und Export; außerdem `element_base`/`element`, Typanker, Null-/Deaktivierungssemantik und YAML-Grenzen.

Die englische Forge-Seite ist für diesen Abschnitt kein Platzhalter mehr. Die vollständige kanonische Referenz bleibt verlinkt. Dies ist keine vollständige Neuübersetzung aller UIX-Seiten oder aller `dev`-Änderungen. Stabile Basis, Release-Metadaten und Footer bleiben unverändert; der frühere umfassendere Vorschau-Abgleich bis 9.0.0-beta.0 ist vom neuen gezielten Forge-Abgleich getrennt. Reine Dokumentationsänderung ohne HA-Installation oder Laufzeittest.

## Abgleich vom 09.10.2026: stabile Basis 8.4.0, Vorschau 9.0.0-beta.0

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die kanonischen Meldungen zu `2db023d236c9`, `c800e607f23d`, `9b5858f57678` und `22f8d93f0131` wurden in Deutsch und Französisch abgeglichen. Der geprüfte `dev`-Stand ist [`e2e0701`](https://github.com/Lint-Free-Technology/uix/commit/e2e070193b3f77b251dcfe05104a4d791a8e9a03), Version **9.0.0-beta.0**. Das Original nennt weiterhin **8.4.0** als stabile Version auf `master`; Release-Link, Footer und stabile Metadaten behalten diesen Stand.

- Veraltete Beta-Hinweise in Broker-Direktiven, Popover-Aktion, Form Spark, App-Panels und Theme-Schriften entfernt.
- FAQ zur nicht unterdrückbaren Reload-Meldung und zum automatischen Neuladen nach 60 Sekunden ergänzt. Die neue Auslieferung der beim Home-Assistant-Start geladenen Version ist als Vorschau gekennzeichnet.
- Forge-Referenz, Foundries und Übersicht um die geschichtete Konfiguration ergänzt: `element_base`, Forge-Overlay `element`, lokale `element_disabled_paths`, Merge-Regeln, native Sichtbarkeit und Template-Kontexte. Verfügbarkeit ausdrücklich ab **9.0.0-beta.0**, nicht 8.4.0 oder 8.4.1.
- Die Originalanimation `forge-auto-entities.gif` aus `9b5858f57678` für DE/FR übernommen. Die stabile `source_revision` bleibt unverändert; Vorschauversion, Branch und Revision werden separat in den Metadaten erfasst.

## Stand: UIX 8.4.0

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


- Abgleich am **08.10.2026** gegen den stabilen Release [`v8.4.0`](https://github.com/Lint-Free-Technology/uix/releases/tag/v8.4.0) vom 07.10.2026, Revision [`71b8ccd`](https://github.com/Lint-Free-Technology/uix/commit/71b8ccd38202257c070ae9970a7aac12a68a6389).
- Benötigt **Home Assistant 2026.10.0 oder neuer**.
- `git diff c70d1275f1fb08514291feb4c9181a748408b798 v8.4.0 -- docs/source docs/mkdocs.yml` zeigt keine Änderungen. Der zuletzt abgeglichene kanonische Dokumentationsstand ist damit auch der Stand des stabilen Releases.
- Berücksichtigt sind Form Spark, Popover-Aktion, interne Frame-Laufzeit, `uix-fonts`, Entitätsbild-Overrides in Kartenübersichten und Broker-Ergebnisreferenzen. Die Frame-Option bleibt experimentell und standardmäßig aus.
- Die bislang fehlende [Badge-Spark-Referenz](./forge/sparks/badge) wurde ergänzt. Deutsch und Französisch haben nun Gegenstücke zu allen 64 kanonischen Markdown-Pfaden sowie eine eigene Statusseite. Die Badge-Seite ist eine kompakte Referenz mit vollständigen Options- und CSS-Tabellen; weitere Originalbeispiele sind verlinkt.
- Übersicht, Footer, Release-Link, JSON-Metadaten und `llms.txt` nennen 8.4.0. Versionshinweise auf einzelnen Seiten kennzeichnen die Einführung der Funktionen; frühere Prüfberichte unten sind historische Stände.
- In Französisch wurden 17 englische Kompatibilitäts-Anchors ergänzt und damit 36 bestehende Abschnittslinks repariert; französische Titel und Abschnittsadressen bleiben erhalten.
- Die Prüfung umfasst Quellenvergleich, Seitenabdeckung, Build, Links, Sprachverweise und kopierbare Beispiele. Sie ersetzt keine erneute Satz-für-Satz-Prüfung aller Altübersetzungen und keine Home-Assistant-Laufzeittests.

## Historischer Stand: UIX 8.3.1

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


- Alle 61 Markdown-Seiten des abgeglichenen englischen Stands haben deutsche Gegenstücke.
- Geprüft gegen den stabilen UIX-Release `8.3.1` vom 22.09.2026, Revision [`add5557`](https://github.com/Lint-Free-Technology/uix/commit/add5557c0ee13a98c9fe249bed06d215606f2507).
- Die Release-Korrekturen sind berücksichtigt: Die Map-Spark-Seite nennt den Fix für Home Assistant 2026.9.0; außerdem dokumentiert diese Statusseite den Kompatibilitätsfix für das Laden von Web Awesome auf älteren Geräten, einschließlich iOS 15.
- Die zuvor abgeglichenen Ergänzungen aus UIX `8.3.0-beta.8` sind nun Bestandteil der stabilen 8.3-Reihe; Hinweise auf Beta-Versionen bleiben dort erhalten, wo sie die Einführung einzelner Funktionen beschreiben.
- Frühere `8.2.0-beta`-Hinweise wurden mit dem stabilen Release `8.2.0` zusammengeführt.
- Die Seiten [Icons](./using/icons) und [Bilder](./using/images) wurden gezielt näher an die englische Originaldokumentation angeglichen, da diese Bereiche bei der externen Prüfung aufgefallen sind.
- Die Seite [Button Spark](./forge/sparks/button) enthält die mit UIX `8.2.0` veröffentlichte `outlined`-Darstellung.
- Lizenz- und Footer-Hinweise nennen die CC-BY-4.0-Lizenz der originalen UIX-Dokumentation.
- Die deutsche Fassung wird weiter mit dem englischen Original abgeglichen, sobald neue UIX-Änderungen im Original-Repository verfügbar sind.

## Broker-Abgleich vom 05.10.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Seiten [Directives](./broker/directives#direktiven-regeln) und [Rules](./broker/rules#kompakte-captured-data-form) wurden gezielt mit den kanonischen Änderungen [`105b8cd`](https://github.com/Lint-Free-Technology/uix/commit/105b8cd446ea082553be627530efe8a752d57dec) und [`04d8e14`](https://github.com/Lint-Free-Technology/uix/commit/04d8e14b006f24e795997c68191f9fde3652bd22) abgeglichen. Ergänzt sind Ergebnisreferenzen `@<directive-id>`, das unveränderte YAML-Beispiel und der Hinweis auf UIX `8.4.0-beta.9`. Diese Referenzen sind nur in Direktiven-Regeln verfügbar. Die entsprechenden französischen Seiten wurden ebenfalls aktualisiert; die stabile Basis bleibt UIX `8.3.1`.

## Aktualisierung vom 24.09.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Der Dokumentationsstand wurde gegen den stabilen UIX-Release `8.3.1` geprüft. Das Release nennt zwei Fehlerbehebungen: Die Map-Spark-Funktion wurde nach Änderungen an Home Assistant 2026.9.0 wiederhergestellt, und ein Ladeproblem von Web Awesome auf älteren Geräten (darunter iOS 15) wird umgangen. Diese Punkte sind Release-Änderungen; sie führen keine neue Konfigurationsoption ein.

## Abgleich vom 30.09.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die deutschen Seiten zu [Entitäten](./using/entities) und [Bildern](./using/images) wurden mit der kanonischen Dokumentationsrevision [`7d7c95a`](https://github.com/Lint-Free-Technology/uix/commit/7d7c95acb449c1222d8a338e3d9423f91ff0f2a2) abgeglichen. Ergänzt wurden die CSS-Parts für Map-Marker ab Home Assistant 2026.10.0 sowie `hui-map-overview` und der Hinweis auf Entity-spezifische Bildüberschreibungen. Die stabile Basis bleibt UIX `8.3.1`; der Footer weist zusätzlich auf die abgeglichenen Dokumentationsänderungen bis UIX `8.4.0-beta.3` hin.

## Aktualisierung vom 13.09.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


| Bereich | Abgeglichene Inhalte |
| --- | --- |
| Broker-Direktiven | `tooltip`, `for: previous`, `trigger`, `open`, Inline-Styles, Regeln und Anchors; bestehender `directive`-Templatekontext |
| Tooltip Spark | HA-Standardwerte, Textfarben-Fallback, manuelle Aktivierung, Hover über dem Inhalt, begrenzte Höhe und Scrollen, korrigiertes Styling-Beispiel |
| Regeln | `user`, `user_is_admin`, `hash`, `search`, `panel`, Property-Pfade und Grenzen von `block` |
| Actions | `locked_action`, Sperreinträge, Code-Dialog, Fehlversuche und Hinweis auf die Grenze des Frontend-Schutzes |
| DOM und Beispiele | Broker-Konsolenhelfer, Property-Existenz, vollständiges Sidebar-YAML einschließlich Button und Filter für Entity-Trigger |
| Bilder und Navigation | Entity-Badge mit `show_entity_picture`, Broker als dritter Bereich und Verweise auf experimentelle Extras |
| Veröffentlichung | Englische/deutsche Sprachverweise im HTML, Metadatenvertrag und Vorabversions-Kompatibilität beschrieben |
| Kopierbare Beispiele | Maskierte Jinja-Klammern auf 17 Seiten durch echte Template-Begrenzer ersetzt, einschließlich eines zusätzlich gefundenen verschachtelten Codeblocks; Inline-Code und defekte Abschnittslinks korrigiert |

## Abgleich vom 24.09.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die UIX-Änderungen bis zur englischen Revision [`8c6fb83`](https://github.com/Lint-Free-Technology/uix/commit/8c6fb830d75477b30f035323161bac8d41599a78) wurden für Deutsch und Französisch geprüft. Dabei wurden die Änderungen aus [`a43f3e2`](https://github.com/Lint-Free-Technology/uix/commit/a43f3e2bf03edb808c0ea8d83af426d06626181e) und [`8711f1e`](https://github.com/Lint-Free-Technology/uix/commit/8711f1eb4a2a479a2a43d748c0b26f94b040e87a) mitberücksichtigt.

| Bereich | Abgeglichene Inhalte |
| --- | --- |
| Extras | Die frühere Seite zum Styling von Custom Panels im iframe wurde durch [Frame-Panels stylen](./extras/style-frame-panels) ersetzt. Sie beschreibt die experimentelle, interne Laufzeit, die Aktivierung, unterstützte gleichursprüngliche Frames und die Framework-Kompatibilität. |
| UIX Styling | [Custom Panels](./using/custom-panels) unterscheidet nun zwischen direkt geladenen Panels, Panel-Frames und App-Frames. [App- und Ingress-Panels](./using/apps) dokumentiert die Theme-Schlüssel, Slug-Auflösung und den Geltungsbereich von `uix-app`. |
| Navigation und Medien | Deutsche Seitenleiste und Übersichtsseiten verweisen auf die neuen Seiten; das App-Panel-Beispielbild wurde auf den kanonischen Stand aktualisiert. |

Die App-Frame-Funktion ist laut Original ab UIX `3.4.0-beta.1` verfügbar. Die experimentelle Option für Frame-Panels ist standardmäßig deaktiviert. Die stabile Metadatenbasis der deutschen Übersetzung bleibt davon unberührt.

Die stabile Versionsangabe in `uix-docs.json` ist auf `8.3.1` / `add5557` aktualisiert.

Die Dokumentation wird mit VitePress gebaut. Die ergänzende Prüfung `python scripts/check-uix-docs.py` kontrolliert nach dem Build die gerenderten Codebeispiele, UIX-Linkziele und Sprachverweise. Home-Assistant-Laufzeittests sämtlicher Beispiele sind damit nicht abgedeckt.

## Redaktionelle Prüfung

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Änderungen aus den genannten Benachrichtigungen sind abgeglichen. Eine unabhängige Satz-für-Satz-Prüfung sämtlicher bestehender Langseiten bleibt davon getrennt; besonders umfangreich sind folgende Seiten:

| Bereich | Seiten |
| --- | --- |
| Konzepte | `concepts/application`, `concepts/dom` |
| Styling | `using/entities`, `using/templates`, `using/themes`, `using/view-backgrounds` |
| Forge | `forge/forge`, `forge/foundries` |
| Sparks | `background`, `button`, `event`, `grid`, `lock`, `map`, `more-info`, `overlay-icon`, `search`, `state-badge`, `tile-icon`, `tooltip` |
| Extras | `uix-actions`, `frontend-states-throttling`, `dialog-styling-delay` |

## Maßgebliche Quelle

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die englische Originaldokumentation bleibt die maßgebliche Quelle:

[https://uix.lf.technology/](https://uix.lf.technology/)

## Abgleich vom 08.10.2026

> **Historischer Prüfstand.** Die Versionsangaben dieses Abschnitts galten zum damaligen Prüfzeitpunkt. Aktuelle stabile Version: **UIX 10.1.0**.


Die Änderungen der englischen Dokumentation in Revision [`c70d1275f1fb`](https://github.com/Lint-Free-Technology/uix/commit/c70d1275f1fb08514291feb4c9181a748408b798), Branch `master`, wurden mit Deutsch und Französisch abgeglichen.

- Neuer [Form Spark](./forge/sparks/form) mit Schema, Markdown, Submit/Clear, Dichte, CSS-Variablen und Formularwerten in Aktionen.
- Neue [Popover-Aktion](./extras/uix-actions#popover), einschließlich Karten, Header-Icons, Footer-Buttons, Formularintegration und Originalbeispielen.
- Broker: synchrones `block`, Regel-Anchors, wiederverwendeter Panel-Zustand, Tooltip-Referenz `previous`, JavaScript-Promises und Styling-Lebenszyklus-Events korrigiert. Veraltete geplante Funktionen entfernt.
- Navigation, Forge-Übersichten und FAQ ergänzt; sechs neue oder geänderte Originalmedien übernommen.
- Die bereits vorhandenen Änderungen an Frame-/App-Panels wurden erneut verglichen. Ergänzt wurden die Änderungen an Entitätsbildern, Kartenmarkern und Theme-Schriften.

Dieser Abgleich betrifft die gemeldeten Dokumentationsänderungen. Die stabile Metadatenbasis bleibt `8.3.1`; er ersetzt keine vollständige Prüfung sämtlicher Seiten gegen eine spätere stabile Veröffentlichung. YAML-/JavaScript-Beispiele und Medien des neuen Form-Sparks und der Popover-Aktion stammen unverändert aus der englischen Quelle. Der Doku-Build und die Linkprüfung überprüfen die Veröffentlichung; sie führen keine Home-Assistant-Laufzeittests aus.
