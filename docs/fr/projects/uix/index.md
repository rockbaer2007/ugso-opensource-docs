---
title: À propos
---
# UI eXtension pour Home Assistant

## Passer à 10.0.0 {#upgrade-10-0-0}

La [version de sécurité 10.0.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0) corrige les problèmes décrits dans l’[avis de sécurité](https://github.com/Lint-Free-Technology/uix/security/advisories/GHSA-x6wc-cq9w-jrmq). Avant la mise à jour :

1. Sauvegarder complètement la configuration Home Assistant.
2. Utiliser un compte administrateur HA pour gérer les Foundries et le Broker. Les utilisateurs ordinaires reçoivent toujours la configuration nécessaire à leurs tableaux de bord.
3. Vérifier `!secret` et `!env_var` dans le YAML Foundry/Broker, les inclusions et les expressions de tags entre guillemets. Ces valeurs sont bloquées ; consulter les réparations HA après la mise à jour. Le YAML des tableaux de bord HA n’est pas concerné.
4. Vérifier les chemins relatifs au fichier contenant chaque inclusion. Ils doivent rester dans le dossier enregistré ou ses sous-dossiers ; les chemins cachés et `secrets.yaml` sont bloqués.
5. Déplacer les codes privés vers [`secure_locks`](./forge/sparks/lock#define-secure-locks), où `!secret` est permis. Les `locks` frontend et [`!uix_param`](./forge/foundries#parameters-in-a-separate-file) ne rendent pas les valeurs privées. Vérifier et, si nécessaire, remplacer les identifiants potentiellement divulgués.
6. **Redémarrer Home Assistant**, recharger la configuration UIX modifiée, puis contrôler tableaux de bord et verrous avec les comptes administrateur et non administrateur prévus. Un verrou UIX ne remplace pas les autorisations HA.

Les messages du navigateur vers le journal HA sont aussi [limités et nettoyés](./debugging/index). **Alert et le temps relatif restent des fonctions d’aperçu à partir de 10.1.0-beta.0**, pas de la version stable 10.0.0.

::: warning Mise à jour de sécurité UIX 10.0.0
Effectuez une sauvegarde et consultez les [notes de version](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0) sur la sécurité YAML et les verrous sécurisés. Le temps relatif et Alert sont disponibles à partir de **10.1.0-beta.0** seulement.
:::

> Cette traduction française est maintenue par UGSo Software. La documentation anglaise reste la référence. La base est la version stable [`UIX 10.0.0`](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0), révision [`25e1f32`](https://github.com/Lint-Free-Technology/uix/commit/25e1f32be29c729b7cccba23b3de83df09834adc). **Home Assistant 2026.12.0 ou ultérieur est requis.**

![light-logo-icon](./assets/images/mixed.png)

## Qu'est-ce que UI eXtension ?

::: note Utilisateurs de Card-mod
    Si vous migrez depuis Card-mod, consultez la [FAQ](./faq), qui répond à la plupart des questions. Pour toute autre question, utilisez les [discussions GitHub](https://github.com/Lint-Free-Technology/uix/discussions).

:::
Avec un ensemble de fonctions qui dépasse les cartes et les tableaux de bord, UI eXtension (UIX) a été créé pour étendre les possibilités du CSS personnalisé dans l'interface Home Assistant. UIX s'inscrit dans la continuité de [card-mod](https://github.com/thomasloven/lovelace-card-mod), créé par [@thomasloven](https://github.com/thomasloven).

UI eXtension comprend [UIX Styling](./using/index.md), [UIX Forge](./forge/index.md) et [UIX Broker](./broker/index.md). [UIX Styling](./using/index.md) permet d'appliquer du CSS à presque tous les éléments de l'interface Home Assistant. [UIX Forge](./forge/index.md) permet de créer des éléments Home Assistant (cartes, badges, lignes, etc.) avec des modèles pour toute leur configuration et des extensions avancées grâce aux [Sparks UIX Forge](./forge/sparks/index.md). UIX Broker transforme les événements du navigateur, les raccourcis clavier et les événements du bus Home Assistant en interactions déclaratives. Une interaction sélectionne un élément, vérifie des règles optionnelles, puis exécute ses directives dans l'ordre configuré.

## Fonctions des versions UIX 9.x

- Les [raccourcis personnalisés de barre latérale](./extras/custom-sidebar-panels) ouvrent des pages Home Assistant et des sites externes. L’option d’onglet de bureau dépend de la version, de la destination et du client ; le guide détaille les restrictions actuelles et le comportement de Companion.
- L’[éditeur visuel Forge](./forge/forge#visual-editor-cards-and-badges) prend en charge les cartes et les badges. `element_base` conserve la configuration native et ses modèles.
- Les [délais des popovers](./extras/uix-actions#popover) ferment automatiquement le contenu affiché.

- [Spark Formulaire](./forge/sparks/form) et [action Popover](./extras/uix-actions#popover) pour les formulaires et les contenus superposés.
- [Style des panneaux intégrés dans un frame](./extras/style-frame-panels) avec un runtime interne ; cette option expérimentale reste désactivée par défaut.
- [Polices de thème avec `uix-fonts`](./using/themes) et [images d'entité dans les aperçus de carte](./using/images), avec adaptation à Home Assistant 2026.10.
- Les [règles de directive Broker](./broker/directives#regles-de-la-directive) peuvent utiliser les résultats de directives JavaScript ou template précédentes.

L’[installation via le Marketplace](./quick-start) ajoute automatiquement UIX comme service. La [désinstallation](./faq) supprime aussi les Foundries, les raccourcis de barre latérale et les autres réglages du service.

## 🚀 Démarrage rapide

Consultez le [Démarrage rapide](./quick-start.md) pour l'installation et un premier exemple de UIX Styling et UIX Forge.

## ➡️ Continuer

- [Utiliser UIX Styling](./using/index.md)
- [Utiliser UIX Forge](./forge/index.md)
- [FAQ](./faq)
