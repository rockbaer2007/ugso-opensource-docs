> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/a36e175ee1326afbc848e13cf061e0b82026da35/docs/source/debugging/index.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 15/12/2026. Base stable **10.0.0**, aperçu **10.1.0-beta.0** explicitement indiqué. Home Assistant **2026.12.0** minimum.

# Débogage

Si votre configuration UIX ne produit pas l’effet attendu, les rubriques suivantes vous aideront à rechercher la cause.

- [Débogage des cartes](./cards.md)
- [Débogage des modèles](./templates.md)
- [Vider le cache](./cache.md)

Les causes fréquentes sont le cache du navigateur, des ressources de l’interface non rechargées, des sélecteurs incorrects ou des éléments Home Assistant affichés avec retard.

Consultez aussi les [outils d'inspection du DOM](../concepts/dom.md#dom-inspection-helpers) pour `uix_tree()`, `uix_style_path()` / `uix_path()`, `uix_forge_path()`, `uix_broker_path()` et `uix_broker_absolute_path()`.


## Messages du navigateur dans le journal HA

Les messages UIX envoyés par le client identifient l’utilisateur authentifié. Chaque message est limité à 1 000 caractères, marqueur de troncature compris ; les caractères non imprimables deviennent des espaces. UIX journalise au plus 20 messages par fenêtre fixe de 60 secondes et par connexion WebSocket. Les suivants sont ignorés, avec au plus un avis de suppression par fenêtre. `window.uix_log` peut dépasser cette limite ; la console du navigateur reçoit toujours les messages. Des rafales sont possibles aux limites des fenêtres et une reconnexion ouvre une nouvelle fenêtre. Cette limite ne protège pas le WebSocket HA lui-même contre un afflux de trafic.
