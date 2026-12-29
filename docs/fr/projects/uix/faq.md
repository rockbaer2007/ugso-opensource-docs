---
description: Réponses aux questions fréquentes sur UI eXtension.
hide:
  - toc
  - navigation
---
> Traduction et révision éditoriale de la [documentation anglaise UIX](https://github.com/Lint-Free-Technology/uix/blob/519932d1c0d7f90a870f90e78cd2e4c42b28b921/docs/source/faq.md) de Lint-Free-Technology/uix, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vérification : 29/12/2026, `master 519932d`, version stable **10.1.0**. Home Assistant **2026.12.0** minimum.

# FAQ

## Comment migrer au mieux depuis Card-mod ?

- Désinstallez Card-mod.
- Si vous utilisez `extra_module_url` pour charger la ressource Card-mod, supprimez cette entrée et redémarrez Home Assistant.
- Suivez ensuite le [guide de démarrage rapide de UI eXtension](./quick-start.md).

::: tip "Ajouter UI eXtension comme service"
UI eXtension est une intégration à ajouter comme service. Le Marketplace effectue cette étape automatiquement. En cas de problème, vérifiez la présence du service dans **Paramètres → Appareils et services**. Après une installation manuelle, ajoutez-le vous-même.

:::
::: details UI Lovelace Minimalist peut charger la ressource Card-mod
Si UI Lovelace Minimalist est installé, il peut charger la ressource Card-mod. En raison de l'ordre de chargement des intégrations, UI eXtension ne peut pas détecter ce conflit. Pour continuer à utiliser UI Lovelace Minimalist avec UI eXtension, désactivez l'option `Include custom card resources it's depending on` dans sa configuration, puis chargez les cartes personnalisées nécessaires avec le Marketplace ou manuellement.

![UI Minimalist custom card option](./assets/page-assets/faq/ui-minimalist-option.png)

:::
## UI eXtension peut-il remplacer Card-mod directement ?

Oui. UI eXtension remplace directement Card-mod jusqu'à la version 4.2.1 et prend en charge les configurations de cartes et de thèmes Card-mod. Il est conseillé d'adopter `uix:` dans les cartes et `uix-<thing>(-yaml)` dans les thèmes, mais ce changement n'est pas obligatoire.

## UI eXtension est-il simplement Card-mod avec une documentation différente ?

Non. Le code de UI eXtension a évolué pour faire de UIX le domaine et la clé de configuration principaux. Les clés Card-mod restent prises en charge, mais `uix:` est prioritaire.

::: details Différences entre UI eXtension et Card-mod
- La clé de configuration des cartes est `uix:`.
- La clé des thèmes est `uix-theme:`.
- Les clés de thème `thing` sont `uix-<thing>(-yaml):`.
- Le nœud HTML de UI eXtension est `<uix-node>` ; ses propriétés se rapportent toutes à `uix`.
- Vous pouvez utiliser `{# uix.debug #}` pour déboguer les modèles.
- Tous les messages de débogage de la console commencent par `UIX`.

:::
## Existe-t-il une liste des différences entre Card-mod et UI eXtension ?

Oui, consultez le tableau ci-dessous.

<!-- markdownlint-disable MD033 -->
| Fonctionnalité | Card-mod | UIX |
| --- | :---: | :---: |
| Charge correctement les variables de thème `...-yaml` | ❌<br>Depuis 2026.8.0 | Oui |
| Gère correctement la variable de thème `...-more-info(-yaml)` | ❌<br>Depuis 2026.3.0 | Oui |
| Adapte correctement les dialogues pour la variable de thème `...-dialog(-yaml)` | ❌<br>Depuis 2026.3.0 | Oui |
| [Outils d'inspection du DOM](./concepts/dom.md#outils-d-inspection-du-dom) | Non | Oui |
| [Sélection de chemin hôte/élément](./concepts/dom.md#selection-de-chemin-hote-element) | Non | Oui |
| [Sélecteur de recherche rapide](./concepts/dom.md#selecteur-de-recherche-rapide) | Non | Oui |
| [Forge](./forge/index.md) (élément Lovelace personnalisé) | Non | Oui |
| [Fonderies](./forge/foundries.md) (configurations Forge réutilisables) | Non | Oui |
| [Macros](./using/templates.md#macros) (modèles Jinja réutilisables) | Non | Oui |
| [Sparks](./forge/sparks/index.md) (comportements autonomes ajoutés aux éléments Forge) | Non | Oui |
| [Broker](./broker/) pour les interactions déclaratives du frontend | Non | Oui |
| [Limitation des mises à jour d'état du frontend](./extras/frontend-states-throttling.md) (facultative) | Non | Oui |
| [Délai d'application des styles aux dialogues](./extras/dialog-styling-delay.md) (facultatif) | Non | Oui |
| [Arrière-plans des vues du tableau de bord](./using/view-backgrounds.md) | Non | Oui |
| [Arrière-plans des sections](./using/section-backgrounds.md) | Non | Oui |
| [Arrière-plans des vues](./using/view-backgrounds.md) | Non | Oui |
| [Style des icônes — remplacement par entité](./using/icons.md#definir-une-surcharge-pour-une-entite) | Non | Oui |
| [Style des images d'entité](./using/images.md) | Non | Oui |
| [Style des panneaux personnalisés](./using/custom-panels), y compris dans des iFrames | Non | Oui |
| [Style des panneaux d'applications et d'Ingress](./using/apps), y compris dans des iFrames | Non | Oui |
| Fenêtre contextuelle pour recharger ou vider le cache | Non | Oui |
| Documentation détaillée avec exemples visuels | Limitée | Oui |
| Mod-card | Oui | Oui |
| Styles CSS dans les thèmes | Oui | Oui |
| Service/action de rechargement ou d'effacement du cache | Oui | Oui |
| Fournit des variables (par exemple l'utilisateur actuel) | Oui | Oui |
| Styles CSS | Oui | Oui |
| URL de ressource | Oui | S.O. |

## UI eXtension rencontre-t-il des problèmes d'URL de ressource ?

Non. En tant qu'intégration, UI eXtension gère directement ses URL de ressources. Aucune intervention n'est nécessaire pour garantir son bon fonctionnement. UI eXtension ajoute dynamiquement sa ressource frontend `uix.js` comme module supplémentaire et ajoute également une ressource de tableau de bord si vous utilisez CAST. À chaque chargement de l'intégration, UI eXtension ajoute automatiquement sa version à ces ressources.

## Faut-il vider manuellement le cache des navigateurs et des applications mobiles après une mise à jour de UI eXtension ?

Non. Lorsque UI eXtension détecte qu'un rechargement est nécessaire pour vider les caches, un message temporaire s'affiche avec le bouton `Reload Now`. La page se recharge automatiquement après 60 secondes.

::: note
Le code de rechargement automatique est inclus depuis la version 8.1.0, mais il ne sera disponible qu'après votre prochaine mise à jour. Lors de l'installation de la version 8.1.0, l'appareil utilise encore le code de la version 8.0.1, qui ne comporte pas cette fonction.

:::
## Peut-on désactiver le message de rechargement ?

Non. Le message garantit que le code JavaScript UIX du frontend correspond à la version de l'intégration. Il apparaît lorsque UIX a changé et que Home Assistant a redémarré, mais que le navigateur utilise encore un bundle UIX en cache d'une autre version.

La page se recharge automatiquement après 60 secondes, afin que les kiosques sans surveillance actualisent aussi leur frontend.

::: info Comportement introduit avec UIX 9.0.0
UIX continue à servir la version chargée au démarrage jusqu’au prochain redémarrage de Home Assistant. Après une mise à jour, redémarrez Home Assistant lorsque vous souhaitez activer la nouvelle version. L’ancienne demande de redémarrage immédiat adressée aux administrateurs en raison d’un frontend mis à jour trop tôt disparaît. Ce comportement fait partie de UIX 9.0.0.
:::

## Comment désinstaller UI eXtension ?

### Marketplace

Ouvrez [UIX dans le Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Lint-Free-Technology&repository=uix&category=integration), puis choisissez **Désinstaller** dans le menu à trois points. Le Marketplace supprime le service et les fichiers de l’intégration.

::: warning Suppression de la configuration du service
La désinstallation supprime aussi les Foundries, les panneaux personnalisés de la barre latérale et les autres réglages du service. Les configurations YAML des tableaux de bord et des thèmes sont conservées, mais cessent de fonctionner sans UIX.
:::

### Installation manuelle

Supprimez d’abord l’entrée du service dans **Appareils et services**, puis le dossier `uix` dans `custom_components`.
