---
title: Sparks
description: Comportements autonomes qui enrichissent un élément créé avec UIX Forge.
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/forge/sparks/index.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# Sparks

Depuis **9.2.0** : [Entities](./entities) filtre des listes ou collecte des IDs, [Configuration](./config) modifie les configurations, [Home Summary](./home-summary) filtre les compteurs Home. Entities et Configuration prennent aussi en charge les [stratégies](../forge#strategies).

Les sparks sont des comportements facultatifs que vous ajoutez à un élément créé avec [UIX Forge](../index.md), dans la liste `forge.sparks`. Chaque spark possède une clé `type` et ses propres options de configuration.

Sparks disponibles :

- :speech_balloon: [Info-bulle](./tooltip.md) — ajoute une info-bulle stylisée à un élément de l'élément créé.
- :material-button-cursor: [Bouton](button.md) — insère un élément interactif `ha-button` avant ou après un élément cible.
- :label: [Attribut](attribute.md) — ajoute, remplace ou supprime un attribut d'un élément cible.
- :zap: [Événement](event.md) — reçoit les événements DOM des actions `fire-dom-event` et expose leurs données sous forme de variables de modèle.
- :star: [Icône de tuile](tile-icon.md) — insère un élément `ha-tile-icon` avant ou après un élément cible.
- :shield: [Badge d'état](state-badge.md) — insère un élément `state-badge` avant ou après un élément cible.
- [Badge](./badge) — badge texte/icône avec couleurs du thème et placement facultatif.
- :material-grid: [Grille](grid.md) — applique une disposition CSS Grid à un conteneur.
- :mag: [Recherche](search.md) — recherche des éléments par sélecteur CSS et filtre textuel facultatif, puis modifie leurs classes, attributs ou contenu textuel.
- :material-map: [Carte](map.md) — conserve le niveau de zoom et le centre d'une carte lors des mises à jour d'état de Home Assistant.
- :material-lock: [Verrou](lock.md) — affiche une icône de verrouillage et bloque les interactions jusqu'à la saisie d'un code PIN, d'une phrase secrète ou à une confirmation.
- :material-information-outline: [Plus d'informations](more-info.md) — intègre les informations détaillées Home Assistant d'une entité.
- :material-star-four-points-outline: [Icône superposée](overlay-icon.md) — superpose une `ha-icon` ou une `ha-state-icon` à un élément.
- :material-image-outline: [Arrière-plan](background.md) — ajoute derrière un élément un arrière-plan coloré, une image, une vidéo ou un flux de caméra.
- :material-palette: [Thème](theme.md) — applique un thème frontend à l'élément ou à l'un de ses descendants.
- [Formulaire](./form) — formulaire Home Assistant avec actions facultatives d'envoi et d'effacement.


## Alert depuis UIX 10.1.0

- [Spark Alert](./alert) crée des cartes et badges d’alerte avec états, couleurs et animation facultative. Inclus dans la version stable **10.1.0**.

Les verrous acceptent les `locks` du frontend et les `secure_locks` privés ; voir [Spark Lock](./lock).
