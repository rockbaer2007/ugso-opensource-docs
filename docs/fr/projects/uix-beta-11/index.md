---
title: UIX 11.0.0-beta.3 – changements et migration
description: Complément bêta séparé, avec conservation du guide UIX 10.1.0, version stable actuelle.
---

# UIX 11.0.0-beta.3 – complément bêta

::: warning Préversion, pas une recommandation de mise à jour stable
**Version stable actuelle : UIX 10.1.0.** Le [guide stable](../uix/) reste disponible. Ce complément séparé décrit **UIX 11.0.0-beta.3**, avec les changements précédents de `b4b1d04` et `f59864e` et les ajouts sur les verrous de `5ba507e` et `29cfe67`. Les nouveaux UIX Tools et champs natifs d’entités masquées exigent **Home Assistant 2027.1.0 ou ultérieur**. Leur disponibilité ne doit pas être attribuée au guide stable 10.1.0, prévu pour HA à partir de 2026.12.0.
:::

Il s’agit d’une référence versionnée des changements et de la migration, pas d’une copie de tous les principes inchangés. Les liens vers les chapitres stables restent des références pour 10.1.0 ; les remplacements décrits ici concernent la bêta. Cette publication ne modifie aucune installation Home Assistant et ne teste aucun appareil.

## Sources et langues

Vérification du **2 janvier 2027**, à partir de la [version 11.0.0-beta.3](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.3), figée sur `0380f84`. Les pages canoniques sont inchangées depuis beta.2 ; l’ajout est la correction des popovers de `7032a97`. Les ajouts sur les verrous de `5ba507e` et `29cfe67`, les migrations et les exemples existants sont conservés. Le manifeste de l’intégration indiquait encore 10.1.0 dans les anciens commits de développement ; cela ne rend pas ces changements stables dans 10.1. Cette page se limite explicitement à beta.3 et ne suit pas automatiquement la branche `dev` actuelle.

[DE](/projects/uix-beta-11/) · [EN](/en/projects/uix-beta-11/) · [FR](/fr/projects/uix-beta-11/) · [Relevé des sources et exemples](/projects/uix-beta-11/source-review.json)

Traduction et synthèse éditoriale de la documentation anglaise canonique de [Lint-Free-Technology/uix](https://github.com/Lint-Free-Technology/uix), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Les exemples YAML inclus sont inchangés par rapport à la source figée. La vérification technique ne constitue pas une certification linguistique indépendante ni un test en fonctionnement.

## Vue d’ensemble

La version exige **Home Assistant 2027.1.0 dev/bêta ou ultérieur** (`hacs.json` : `2027.1.0.dev0`). La documentation canonique indique **2027.1.0 ou ultérieur** pour UIX Tools et les champs d’entités masquées ; les exemples suivent cette limite documentée. UIX 11 n’est donc pas une mise à jour pour une installation HA 2026.12 inchangée.

| Domaine | Changement dans la bêta |
| --- | --- |
| UIX Tools | Nouvel éditeur d’états pour administrateurs, à partir de HA 2027.1.0. |
| Limitation des états frontend | Supprimée, avec ses anciennes API de navigateur. |
| Home Summary Spark | Supprimé ; utiliser les listes natives d’entités masquées et un Entities Spark. |
| Configuration / Entities / Foundries | Filtres partagés et exemple Maintenance actualisé. |
| Cartes et badges | Conservation de la configuration UIX lors des sauvegardes visuelles ; prise en compte des wrappers skeleton. |
| Contexte des noms | Parties des noms de tuiles formatées séparément à partir de HA 2027.1. |
| Forge | Espaces de chargement, aperçu des badges, nouvelles recherches des cibles Spark et disposition du footer. |
| Modèles | Actualisation du contexte du panneau lors d’un changement de thème global ou de titre localisé. |
| Verrous sécurisés | Réception des changements backend de `active` et nouvelles tentatives d’abonnement. |
| Broker / Sidebar | Récupération limitée des cibles de démarrage remplacées pour `uix-broker-ready` ; nouveaux messages de diagnostic. |
| Popovers | Les cartes personnalisées continuent à recevoir les états actuels des entités sous HA 2027.1. |

Les corrections déjà annoncées pour beta.0 concernent les mises à jour `hass` dans les frames d’applications, les thèmes locaux sous HA 2027.1, les styles de carte appliqués deux fois avec les overlays skeleton, les boutons de rechargement Forge/Broker/Locks échouant immédiatement et les abonnements des icônes de tuiles Broker aux états des entités. Les [notes historiques de beta.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.0) restent la référence pour ces corrections antérieures.

## Ajout de beta.3 : cartes personnalisées actualisées dans les popovers

[Beta.3](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.3) corrige les états obsolètes affichés par les cartes personnalisées dans un `popover` UIX sous HA 2027.1 avec [7032a97](https://github.com/Lint-Free-Technology/uix/commit/7032a97548a781f529c988bc0f2e290dbfad905a). L’objet racine `hass` n’y change plus à chaque modification d’état d’entité. UIX fournit donc aussi les valeurs actuelles aux cartes concernées par un abonnement aux états.

L’abonnement supplémentaire concerne uniquement les cartes avec `type: custom:…` ; les cartes natives utilisent leur propre contexte frontend. Il se termine à la fermeture du popover. Si une carte est retirée directement, il se termine à la mise à jour d’état suivante. Une carte personnalisée défaillante ne bloque pas les mises à jour des autres cartes. Les anciennes versions HA ayant une propriété `hass.states` ordinaire continuent à utiliser le mécanisme existant.

Aucune nouvelle option YAML ni modification de la version HA minimale n’est nécessaire. Les migrations et les quatre exemples YAML canoniques restent inchangés. Les tests de régression ajoutés au projet original et le passage de sa version de test à HA 2027.1.0b0 ne sont pas des tests HA en fonctionnement réalisés pour cette publication.

## Ajouts de beta.1 et beta.2

[Beta.1](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.1) corrige une erreur de console et des états vides lorsque le contexte du nom d’entité s’applique à une carte Entities. [Beta.2](https://github.com/Lint-Free-Technology/uix/releases/tag/v11.0.0-beta.2) permet à la vue Map de réenregistrer ses callbacks d’images après une déconnexion et corrige les verrous sécurisés et les cibles de la barre latérale. La migration des tests de régression Node vers des tests Home Assistant concerne les tests du projet original ; elle ne constitue pas un test HA effectué pour cette publication.

### `active` : booléen frontend ou modèle backend sécurisé

Pour les `locks` frontend en ligne, `active` doit être un booléen. **Seule la valeur booléenne `false` désactive une entrée.** Une chaîne de modèle n’y est pas évaluée et est considérée comme active. Pour un verrou dépendant d’un modèle, définir une politique sécurisée sous `uix_locks` et la référencer avec `secure_locks` ; ne pas combiner `locks` et `secure_locks` sur le même verrou.

Cet exemple canonique complet définit notamment `conditional`. Le référencer depuis une Forge ou une directive de verrou Broker avec `secure_locks: conditional` :

<<< @/public/projects/uix-beta-11/secure-locks.yaml

Le modèle HA s’exécute sur le backend sans accès aux variables Forge `config`, d’élément ou DOM. Lors des changements d’état HA, le backend réévalue le modèle et informe les overlays connectés si la décision d’accès change. Un overlay temporairement déverrouillé applique la nouvelle décision après la fin de son intervalle de déverrouillage. Le Lock Spark de Forge reçoit également ces changements de politique.

Si l’overlay ne peut pas s’abonner aux mises à jour, il reste bloqué pendant les nouvelles tentatives de UIX. Après le rétablissement de l’abonnement, UIX vérifie la politique actuelle et actualise l’overlay. Cette protection de l’interface ne remplace toujours pas les permissions HA ; Home Assistant contrôle l’autorisation des actions sous-jacentes.

### Broker : cibles de démarrage remplacées et diagnostic

Pour un verrou appliqué par `uix-broker-ready` avec un `anchor` explicite dans la directive, Broker recherche brièvement l’ancre à nouveau si sa cible est remplacée, par exemple à la fin du chargement de la barre latérale. Cela concerne uniquement les verrous **sans règles de directive et sans `for`**. Les autres directives de la même interaction ne sont pas exécutées à nouveau.

Avec `debug: true` sur l’interaction, `startup lock detached; retrying anchor` et `startup lock recovered` indiquent le début et la réussite de la récupération. `startup lock recovery skipped` et `startup lock recovery incomplete` signifient qu’aucun overlay n’a été attaché par cette récupération.

Pour une cible `ha-list-item-button`, UIX rend l’overflow visible pendant la présence du verrou, afin qu’une icône décalée puisse dépasser la ligne. Après le retrait du dernier verrou, UIX rétablit les anciens réglages inline d’overflow, sauf si une autre personnalisation les a modifiés entre-temps.

Sources du tag beta.2 figé : [directives Broker](https://github.com/Lint-Free-Technology/uix/blob/v11.0.0-beta.2/docs/source/broker/directives.md), [Forge](https://github.com/Lint-Free-Technology/uix/blob/v11.0.0-beta.2/docs/source/forge/forge.md), [Lock Spark](https://github.com/Lint-Free-Technology/uix/blob/v11.0.0-beta.2/docs/source/forge/sparks/lock.md).

## UIX Tools

UIX Tools est une nouvelle interface pour administrateurs dans la barre latérale de Home Assistant, **pas une intégration séparée ni un remplacement de la limitation des états supprimée**. HA 2027.1.0 ou ultérieur est nécessaire.

L’onglet **States** conserve la disposition et le fonctionnement du frontend Home Assistant 20261125.7. Il affiche les états et attributs actuels, avec des colonnes facultatives pour l’appareil et la zone. Les filtres recherchent une entité, un état, un appareil, une zone ou un attribut. `*` correspond à un nombre quelconque de caractères ; `key: value` recherche les deux parties d’un attribut.

La sélection d’un identifiant d’entité remplit l’éditeur. Celui-ci permet de définir l’état et les attributs YAML, d’actualiser l’entité sélectionnée et d’ouvrir son historique. Les icônes de ligne copient l’identifiant ou ouvrent davantage d’informations.

::: info Définir un état n’est pas commander un appareil
Définir un état modifie sa représentation dans Home Assistant. Cela ne communique pas avec un appareil physique et ne vérifie donc pas qu’un appareil exécute une commande.
:::

Les grandes tables utilisent `uix-tools-virtualizer`. Pour cette table, les sélecteurs DOM visant `lit-virtualizer` doivent utiliser le nouveau nom d’élément.

## Migration : limitation des états supprimée

La limitation des états frontend de UIX et ses options d’intégration sont supprimées dans la bêta. Home Assistant traite les mises à jour par abonnements individuels aux entités ; l’ancienne limitation des vues UIX n’est plus efficace avec les changements actuels du frontend.

Les paramètres de limitation enregistrés sont ignorés et ne nécessitent aucun nettoyage. Les autres paramètres de performance restent disponibles. Supprimez de vos actions de navigateur, boutons de tableau de bord et scripts les appels à `window.uixCoordinator.setThrottleOverride()` ainsi que les lectures de `hassThrottleEnable` ou `hassThrottleMs`. Ces API sont supprimées ; l’appel à la méthode peut notamment provoquer des erreurs JavaScript.

Le [guide de limitation pour 10.1.0](../uix/extras/frontend-states-throttling) reste une référence stable. Une suppression dans la bêta ne supprime pas rétroactivement cette fonction de 10.1.0. Le tableau des fonctions de la bêta ne la présente plus comme disponible.

## Migration : remplacement du Home Summary Spark

L’ancien **Spark** `type: home-summary` est supprimé dans la bêta. La carte native Home Assistant `type: home-summary` reste disponible. Elle ne doit pas être confondue avec le Spark supprimé.

À partir de **HA 2027.1.0**, la stratégie native `home` accepte `maintenance_hidden_entities`, `climate_hidden_entities` et `light_hidden_entities`. Chaque liste est transmise à la carte Home Summary correspondante comme `hidden_entities`. Une carte Home Summary native configurée manuellement peut définir directement `hidden_entities`. Les anciens frontends ignorent les clés de stratégie inconnues ; l’exemple suivant nécessite les nouvelles options.

Utilisez un **Entities Spark** par liste à produire. Un Spark avec un `id` peut fournir le résultat d’une requête à un Configuration Spark ou à un modèle Forge ; l’ajout de `path` écrit aussi ce résultat dans la stratégie. Un Configuration Spark peut utiliser `$in_entities: <id>` avec un Entities Spark nommé de la même Forge. Les modèles accèdent à ses identifiants par `uixForge.entities["<id>"]`.

Une Foundry stocke le filtre partagé. Les ajouts locaux aux Sparks sont fusionnés lorsque `type` et `id` correspondent. Chaque Forge exécute le filtre indépendamment ; une Foundry ne crée pas un abonnement actif unique partagé entre toutes les Forges. Le [chapitre stable Home Summary Spark](../uix/forge/sparks/home-summary) reste disponible pour 10.1.0.

### Filtrer Maintenance sur Home et sur la sous-page ouverte

1. Créez dans HA le label `excluded_from_maintenance` et affectez-le aux entités à masquer. Gardez le résumé Maintenance activé dans Home.
2. Créez la Foundry `maintenance-exclusions` avec cet exemple canonique inchangé :

<<< @/public/projects/uix-beta-11/maintenance-exclusions.yaml

3. Utilisez le YAML de tableau de bord suivant. Remplacez `/filtered-home` dans `navigation_path` par le chemin réel du tableau de bord ; conservez `/maintenance` pour la sous-page. Pour un nouveau tableau de bord Home, ouvrez sa configuration brute et remplacez sa configuration par cet exemple, après avoir sauvegardé le YAML existant. Rien n’est installé automatiquement ici.

<<< @/public/projects/uix-beta-11/filtered-home.yaml

L’Entities Spark remplit `maintenance_hidden_entities`. La stratégie Home transmet cette liste à son résumé Maintenance natif. Le Configuration Spark enveloppe les cartes de résumé dans la disposition principale et la barre latérale pour rediriger leur action de toucher vers la sous-vue Maintenance filtrée. La stratégie Maintenance de cette sous-vue supprime les cartes produites dont `entity` correspond au filtre de la Foundry. `subview: true` masque la sous-vue dans la barre d’onglets.

**Le panneau Maintenance intégré et autonome reste non filtré.** Pour Lights ou Climate, un Entities Spark peut remplir `light_hidden_entities` ou `climate_hidden_entities` à la place. Ces listes configurent les cartes Home Summary, pas les panneaux autonomes.

### Inspecter une requête

Pour une stratégie, transmettez à `uix_entities_inspect` la stratégie Forge sous forme d’objet JavaScript, à partir de `type: custom:uix-forge` dans `strategy:`. L’exemple actualisé utilise `element: { type: "home" }` et la Foundry `maintenance-exclusions`. Le deuxième argument, `id` ou `spark_id` d’un Spark, sélectionne l’Entities Spark souhaité ; un index à partir de `0` est aussi accepté. Le résultat est disponible dans `window.uix_inspect.entities.ids`.

## Cartes, contexte des noms et Forge

### Édition visuelle et DOM

UIX écarte les configurations `uix` et `card_mod` de la validation de l’éditeur natif des cartes et badges, et les conserve lors de l’enregistrement des changements visuels. Les nouvelles versions de HA peuvent insérer `ha-skeleton-overlay` entre `hui-card` et la carte réelle. `:host` et la classe UIX continuent de désigner la cible, par exemple `tile` ou `button-card`, et non automatiquement ce wrapper supplémentaire.

Le chemin schématique est `hui-card → ha-skeleton-overlay → tile → shadowRoot → ha-card`. Pour `button-card`, un `div` se trouve aussi entre sa racine Shadow DOM et `ha-card`. Pour `streamline-card`, la carte chargée et sa racine Shadow DOM suivent sa propre racine. L’application supplémentaire sur `ha-card` reste pertinente pour les cartes personnalisées à structure non standard ; les sélecteurs doivent correspondre au DOM réel.

### Noms des tuiles à partir de Home Assistant 2027.1

Le contexte des noms est transmis par une propriété `hass` limitée au périmètre ou par le contexte du formateur HA, selon l’hôte. Il n’est plus systématiquement nécessaire que tout hôte sélectionné accepte une propriété `hass`. Les liaisons de thème utilisent toujours `uix-<thing>-context-yaml` ; `uix.context` direct est prioritaire sur le même hôte.

À partir de HA 2027.1, les tuiles utilisent le contenu d’entité pour leurs lignes principale et secondaire. Le nom par défaut correspond à `request: default` ; un nom personnalisé littéral reste inchangé. Les parties appareil et entité explicitement choisies sont formatées séparément : `request: [device, entity]` ne correspond pas aux deux parties visibles ensemble. Cela vaut aussi lorsque HA convertit au chargement une configuration `name` existante en plusieurs parties de contenu.

Cet exemple canonique ne correspond qu’à la requête de la partie appareil :

<<< @/public/projects/uix-beta-11/entity-name.yaml

La partie entité reste formatée séparément. HA peut supprimer les résultats appareil/entité identiques. Des parties ou textes supplémentaires dans les remplacements peuvent répéter des mots. UIX applique la première règle correspondante exactement une fois par requête et ne soumet pas le remplacement à d’autres règles.

### Affichage du chargement et footer

Sur les versions HA avec chargement skeleton, Forge utilise l’espace réservé HA pendant le chargement des modèles dans les emplacements carte ou badge, si `forge.hidden` est absent ou `false`. Cela inclut `badge_as_card`, `row_as_card`, `card_as_badge` et `row_as_badge`. L’élément enveloppé gère ensuite son propre affichage de chargement.

Pour les cartes, l’espace réservé utilise les `forge.grid_options` disponibles ; les options non résolues utilisent temporairement une valeur par défaut. Si une carte ou un badge termine son chargement plus tard, Forge recherche à nouveau les cibles Spark lorsque HA reconstruit le wrapper. Les Forges de badge suivent l’état d’aperçu HA, même avec un skeleton. Avec `mold: footer`, l’overlay de chargement englobant ne laisse aucune boîte de disposition supplémentaire après le chargement.

### Contexte du panneau dans les modèles

`panel.theme` reste le thème défini directement sur la vue du tableau de bord, ou `None`. `panel.globalTheme` est le thème HA appliqué globalement. UIX actualise maintenant aussi le contexte du panneau lorsque le thème global change ou que la traduction du titre du panneau change. Le thème réellement utilisé par UIX n’est toujours pas une entrée supplémentaire du dictionnaire `panel`.

## Changement de version et portée de la publication

Avant une mise à jour bêta, sauvegardez la configuration HA et le YAML des tableaux de bord. Recensez vos actions de limitation et Home Summary Sparks, puis adaptez-les avec cette migration. Ne supposez pas que les nouveaux champs HA fonctionnent sur un ancien frontend. Le choix d’une mise à jour bêta reste une action séparée ; cette documentation ne l’exécute pas.

La navigation bêta remplace le lien du Home Summary Spark supprimé par cette migration et ajoute UIX Tools. La navigation stable conserve les chapitres valides pour cette version. Les 16 pages sources concernées et la modification de navigation figurent dans le [relevé des sources](/projects/uix-beta-11/source-review.json). Il indique aussi les trois chapitres sur les verrous modifiés depuis beta.0, les corrections des versions beta.1/beta.2/beta.3 et les relevés du code source de la correction des popovers. Les principes inchangés restent dans la [référence stable](../uix/) ; les suppressions et nouvelles exigences de la bêta sont décrites ici.
