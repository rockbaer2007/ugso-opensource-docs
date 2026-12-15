---
title: Debugging
---
> Übersetzt und redaktionell geprüft anhand der [englischen UIX-Dokumentation](https://github.com/Lint-Free-Technology/uix/blob/a36e175ee1326afbc848e13cf061e0b82026da35/docs/source/debugging/index.md) von Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Abgleich: 15.12.2026. Stabile Basis **10.0.0**, Vorschau **10.1.0-beta.0** ausdrücklich gekennzeichnet. Home Assistant ab **2026.12.0**.

# Debugging

Wenn UIX-Konfiguration nicht wie erwartet wirkt, helfen diese Bereiche:

- [Karten debuggen](./cards)
- [Templates debuggen](./templates)
- [Cache-Probleme beheben](./cache)

Typische Ursachen sind Browsercache, nicht neu geladene Frontend-Ressourcen, falsche Selektoren oder Home-Assistant-Elemente, die erst verzögert gerendert werden.

Siehe außerdem die [DOM-Inspektionshelfer](../concepts/dom#dom-inspektionshelfer) für `uix_tree()`, `uix_style_path()` / `uix_path()`, `uix_forge_path()`, `uix_broker_path()` und `uix_broker_absolute_path()` in der Browser-Konsole.


## Browser-Meldungen im HA-Protokoll

Vom Client übertragene UIX-Meldungen nennen den authentifizierten Benutzer. Jede Meldung ist auf 1.000 Zeichen einschließlich eines eventuellen Kürzungsmarkers begrenzt; nicht druckbare Zeichen werden durch Leerzeichen ersetzt. Je WebSocket-Verbindung protokolliert UIX höchstens 20 Meldungen pro festem 60-Sekunden-Zeitfenster. Weitere Meldungen werden verworfen, mit höchstens einem Unterdrückungshinweis pro Fenster. `window.uix_log` kann dieses Limit überschreiten; die Browserkonsole erhält die Meldungen weiterhin. An Fenstergrenzen sind Spitzen möglich, eine neue Verbindung beginnt ein neues Fenster. Das Limit schützt nicht vor einer Überflutung des HA-WebSockets selbst.
