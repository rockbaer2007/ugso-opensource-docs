---
title: État de la traduction
description: État de la documentation UIX française.
---
# État de la traduction

## master · 29.12.2026 · 519932d · UIX 10.1.0

Les **70 pages canoniques** et la navigation de `docs/mkdocs.yml` ont été comparées à `master 519932d`. Les sources sont identiques à celles de la [version stable UIX 10.1.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.1.0), publiée aujourd’hui. Par rapport à la base signalée `eec3155`, onze pages et la navigation changent : Alert, temps relatif, sources multimédias, formatage des modèles et superposition des verrous. Depuis notre dernier instantané vérifié `cd57527`, seul `using/themes.md` ajoute `uix-marketplace` ; les 69 autres pages et tous les exemples de code restent identiques. DE/EN/FR, références, versions et pieds de page sont actualisés. Les anciennes fonctions d’aperçu sont désormais stables ; les conseils de sécurité et de mise à jour sont conservés. [Comparaison des sources](/projects/uix/source-audit-20261229-1010.json). Vérifications des sources, exemples, liens de langues, navigation et compilation ; aucun nouveau test d’exécution HA ni certification linguistique indépendante. Les sections datées suivantes sont historiques.


## dev · 24.12.2026 · cd57527

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


[`cd57527`](https://github.com/Lint-Free-Technology/uix/commit/cd575278a135f228e2974b498233967023137d17) — Superposition de verrou : `--uix-lock-z-index` vaut désormais `3` au lieu de `10` afin de rester sous l’en-tête HA et la barre latérale dans le même contexte d’empilement. Ajout des conseils pour le contenu de carte superposé et la normalisation des sorties numériques des modèles Broker/stratégie rendus une seule fois. Quatre pages canoniques diffèrent de `923e897` : [Forge](./forge/forge), [Lock](./forge/sparks/lock), [directives Broker](./broker/directives) et [modèles](./using/templates). Les 66 autres pages et tous les exemples de code restent inchangés. Instantané de développement avec manifeste 10.1.0-beta.8, sans garantie de présence dans un tag bêta publié. Base stable toujours 10.0.0. Aucun nouveau test d’exécution HA.

## dev · 22.12.2026 · 923e897

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


[`923e897`](https://github.com/Lint-Free-Technology/uix/commit/923e897cad242be9d1500e4e6c157d3315e82c12) est intégré au [spark Lock](./forge/sparks/lock) en DE/EN/FR : les erreurs de modèles de confirmation bloquent la validation et sont signalées dans la console du navigateur. Le commit corrige aussi les confirmations qui échouaient silencieusement pour les non-administrateurs. Seule cette page canonique diffère de `dcf90fc` ; les 69 autres pages et tous les exemples de code Lock restent inchangés. Instantané de développement, manifeste 10.1.0-beta.2, sans garantie de publication ; base stable 10.0.0. Aucun nouveau test d’exécution HA.

## dev · 20.12.2026 · 9153bd7 / dcf90fc

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les changements [`9153bd7`](https://github.com/Lint-Free-Technology/uix/commit/9153bd7a38e1b7b4004512a49448f18210ad25ee) et [`dcf90fc`](https://github.com/Lint-Free-Technology/uix/commit/dcf90fc342632ac19f14e44d6acc6f8450f13af4) sont intégrés aux [modèles](./using/templates) et [thèmes](./using/themes#media-sources) en DE/EN/FR : macros et débogage des sources multimédias, désabonnement immédiat après le dernier consommateur et nouvelles tentatives des abonnements partagés après cinq secondes, avec délai croissant jusqu’à une minute. Les 68 autres pages canoniques restent inchangées. Instantané de développement, manifeste 10.1.0-beta.1, sans garantie de présence dans un tag bêta déjà publié. Base stable **10.0.0** conservée. Sources et exemples inchangés vérifiés ; aucun nouveau test d’exécution HA.

## 10.1.0-beta.1 · 18.12.2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Sources multimédias à partir de 10.1.0-beta.1 : les modifications `92154b2` et `188a8c0` ont été comparées aux pages [images](./using/images), [thèmes](./using/themes#media-sources) et [arrière-plans](./using/view-backgrounds), puis intégrées en DE/EN/FR. Variables URL/CSS, modèles, actualisation, erreurs et replis, médias privés et couches d’arrière-plan sont documentés. La base stable reste **10.0.0**. Sources et exemples vérifiés ; aucun nouveau test d’exécution HA.

## Tag 10.0.0 revérifié · 16/12/2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les **69 pages Markdown** du tag immuable [`v10.0.0` / `25e1f32`](https://github.com/Lint-Free-Technology/uix/tree/v10.0.0/docs/source) sont présentes. Par rapport à l’aperçu documenté `a36e175`, **62 pages ont un contenu identique** ; sept diffèrent par les indications de disponibilité, le temps relatif ou les liens Alert. La page Alert supplémentaire reste un aperçu. Les empreintes sources ont été comparées à Git en tenant compte de LF/CRLF ; les médias sont inchangés entre ces révisions.

Ajout d’une [liste de migration](./index#upgrade-10-0-0), des droits administrateur explicites pour gérer Foundries/Broker et des liens vers l’avis de sécurité. Correction des anciennes versions présentées comme actuelles dans le démarrage rapide et les encadrés. La migration couvre les valeurs secrètes/d’environnement bloquées, les limites d’inclusion, les paramètres publics, les verrous privés, le redémarrage HA et les contrôles avec différents droits utilisateur. Bandeaux de sécurité et distinction des aperçus conservés. DE/EN sont alignés ; exemples de code existants inchangés.

[Rapport du contrôle de version](/projects/uix/source-audit-20261216-1000.json). Portée : couverture des sources, références techniques, exemples, liens de langues, liens et compilation. Aucun nouveau test d’exécution HA ni certification linguistique indépendante. Les entrées suivantes sont historiques.

## Version de sécurité 10.0.0 et aperçu · 15/12/2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les notifications canoniques `06260ef`, `1e55b01`, `4fd07ef` et `335a7cd` sont intégrées. La base stable est **UIX 10.0.0**, `master 1e55b01` ; l’aperçu distinct est comparé jusqu’à **10.1.0-beta.0**, `dev a36e175`. Les **70** pages sources sont couvertes : 69 pages stables et la nouvelle page Alert. Les changements concernent la sécurité YAML, `!uix_param`, `secure_locks`, les tentatives sur le backend et les limites des journaux du navigateur. Le temps relatif et Alert nécessitent l’aperçu. Toutes les pages UIX affichent un bandeau de sécurité localisé. EN est synchronisé et DE/FR ont fait l’objet d’une révision éditoriale. Il ne s’agit pas d’un test d’exécution Home Assistant.

## Version stable UIX 9.2.0 · 3 décembre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Base : [UIX 9.2.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v9.2.0), publiée le 02/12/2026, révision `2f85e9c`. **Home Assistant 2026.12.0 minimum.** Les 69 pages canoniques, la navigation, les images et les exemples sont identiques à `ea3370d` ; le merge `8fe0b43` est également couvert.

Accueil, démarrage rapide, pied de page, provenance et métadonnées indiquent la version stable. Les mentions bêta de 9.2 sont actualisées. Les ajouts toast appartiennent à 9.2.0 selon la publication ; la mention 9.1.0-beta.3 a été corrigée. Identifiants techniques et exemples conservés. [Comparaison](/projects/uix/source-audit-20261203-920.json). Les sections datées suivantes sont historiques. Aucun nouveau test HA.

## Comparaison 6a2bad2 / 675a633

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Le **27.11.2026**, comparaison des **69** pages canoniques jusqu'à [6a2bad250e1a](https://github.com/Lint-Free-Technology/uix/commit/6a2bad250e1af75b058353a22371154df23474c8). Nouvelles pages : [Configuration](./forge/sparks/config), [Entities](./forge/sparks/entities), [Home Summary](./forge/sparks/home-summary), disponibles à partir de **9.2.0-beta.3**, avec stratégies, inspecteurs, navigation et cinq images. L'allemand propose les guides complets ; le français des synthèses avec les 30 blocs de code originaux inchangés. L'anglais est synchronisé.

Les ajouts Toast (`supportingText`, icônes, `keepOpen`) et le script de notification Lock avec `$uix.*` sont également pris en compte. [Comparaison des sources](/projects/uix/source-audit-20261127.json). Base stable **9.1.0** ; pas de nouvel essai d'exécution HA.

## Complément 9528baa — actions de verrou et données d’exécution

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Le 23 novembre 2026, les **66** pages canoniques ont été comparées à [`dev 9528baaee9ce`](https://github.com/Lint-Free-Technology/uix/commit/9528baaee9cedc2cfb862cda2d6391b8a1fc647c) : `broker/directives.md`, `extras/uix-actions.md` et `forge/sparks/lock.md` changent ; 63 pages sont identiques. Les traductions allemande et française remplacent les événements par les actions HA classiques `retry_action` / `failed_action`, avec ordre d’exécution et indication de migration. Le miroir anglais est actualisé. Les substitutions récursives à type conservé avec valeurs exactes `$uix.*` et l’exemple complet de script Notify sont documentés ; le YAML et Jinja de cet exemple restent inchangés. [Comparaison des sources](/projects/uix/source-audit-20261123-9528baa.json). Développement **9.2.0-beta.1**, base stable **9.1.0** ; aucun nouveau test d’exécution HA.

Les sections suivantes sont historiques. Leurs exemples `retry_event` / `failed_event` décrivent d’anciennes révisions de développement, pas la configuration actuelle.

## Complément 105c514 — notification HA des tentatives incorrectes

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Comparaison du 23 novembre 2026 avec [`dev 105c5145a158`](https://github.com/Lint-Free-Technology/uix/commit/105c5145a158e18be9934e1c7553633ed5c5f1fe) : seule `forge/sparks/lock.md` change parmi les 66 pages canoniques ; 65 sont identiques. DE/EN/FR contiennent l’automatisation complète avec `persistent_notification.create`, le déclencheur visuel et les références HA. Le YAML et Jinja restent identiques à la source. L’ordre `retry_event` puis `failed_event`, le risque d’alerte double au dernier essai et les données facultatives du navigateur sont expliqués. [Comparaison des sources](/projects/uix/source-audit-20261123-105c514.json). Aucun nouveau test d’exécution HA ; base stable et branche de développement restent distinguées. Les sections suivantes décrivent les comparaisons précédentes.

## Comparaison canonique — 23 novembre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les 66 pages anglaises ont été comparées à [`dev 6597c4def884`](https://github.com/Lint-Free-Technology/uix/commit/6597c4def884f1595a6c3ffcbd337b1579f3fd80). Depuis `fb36536`, seuls `broker/directives.md`, `extras/uix-actions.md` et `forge/sparks/lock.md` changent ; 63 pages sont identiques. DE et FR intègrent les deux événements : `retry_event` après chaque code incorrect, puis aussi `failed_event` au seuil `max_retries`. Les données `user`, `retry_count`, `browser`, l’identifiant facultatif `browser_id` et le compteur au seuil sont documentés. Le nouvel exemple YAML est conservé sans modification.

Les pages anglaises sont produites depuis la source figée, en conservant les corrections rédactionnelles explicitement documentées. La base stable reste 9.1.0 ; cet ajout décrit la branche de développement. Aucun nouveau test d’exécution HA. [Comparaison des sources](/projects/uix/source-audit-20261123.json). Les sections suivantes sont historiques.

## Vérification rédactionnelle du contenu

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les traductions sont aussi lues face à la référence enregistrée : sens, prérequis, valeurs par défaut et limites sont comparés ; les contradictions trouvées sont corrigées. « Contenu vérifié » ne vaut que pour le texte enregistré. Modifier la référence ou la traduction exige une nouvelle vérification. Consultez le [statut actuel par page](/fr/documentation-status) et les [évaluations avec empreintes](/documentation-semantic-review.json).

Les corrections des exemples complémentaires, notamment `dissolve_target`, et les rectifications rédactionnelles de la source anglaise sont signalées explicitement. La source canonique originale reste enregistrée séparément. Il ne s'agit ni d'une certification linguistique indépendante ni d'un nouveau test d'exécution HA. Les rapports anciens ci-dessous décrivent leur portée historique.

## Comparaison canonique et points ouverts — 20 novembre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


La version stable est désormais [UIX 9.1.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v9.1.0), révision publiée `ca36726`. Les **66** pages canoniques ont été comparées à [`dev fb36536`](https://github.com/Lint-Free-Technology/uix/commit/fb36536e5836d595637fbf3bc253d5fc0d3ed8d6), dont la documentation est identique à celle de la version publiée. Depuis `3e330667`, **quatre pages ont changé et 62 sont inchangées**. Navigation, médias et exemples de code sont inchangés.

- `26494fc0d752` : la mise à jour des badges était déjà intégrée le 19 novembre et reste conservée.
- `154de19563f4` : le spark Lock bloque aussi les interactions du pointeur sur la bordure stylisée ; ce comportement est précisé en DE/EN/FR.
- `bfc0f051b174` : les anciennes mentions bêta des contextes, des onglets de barre latérale et du pied de page sont supprimées. Ces fonctions sont présentées dans la version stable.

Les deux points anglais ouverts sur la [page d’état documentaire](/fr/documentation-status) concernaient des différences de versions dans `concepts/context.md` et `extras/custom-sidebar-panels.md`. Les références aux sources, la disponibilité et la version stable ont été corrigées dans le contenu, sans simplement déclarer les pages vérifiées. Le rapport est régénéré avec les empreintes actuelles et le nombre réel de points ouverts ; sa date de revue fixe et périmée a également été corrigée.

[Comparaison des sources du 20 novembre](/projects/uix/source-audit-20261120.json). Les contrôles couvrent les sources, les identifiants techniques, les exemples, les médias, les liens linguistiques, la navigation et la compilation. Il ne s’agit ni d’une certification linguistique indépendante ni d’un test d’exécution Home Assistant. Les sections plus anciennes ci-dessous décrivent leur état historique.

## Comparaison complète des sources — 19 novembre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les **66** pages Markdown canoniques ont été comparées à [`dev 3e330667`](https://github.com/Lint-Free-Technology/uix/commit/3e330667ff27cedcbb84a1f4d370a35b809d2702). Depuis `df5f4d6`, **trois pages ont changé et 63 sont inchangées**. Aucune page n'a été ajoutée ou supprimée ; la navigation et les médias canoniques sont inchangés.

- `26494fc0d752` : le verrou est attaché à la surface rendue de `hui-badge`. Valeur par défaut : `left: 24px`, sans décalage vertical. Un `icon_position` explicite remplace entièrement ce réglage. L'exemple canonique et le tableau sont intégrés en DE/FR.
- `c2f284917609` : les paramètres `params` des boîtes de dialogue et notifications sont limités à **512 KiB**. Les valeurs complètes du premier niveau sont retirées de la plus grande à la plus petite ; `params.repository` peut rester disponible lorsque `params.marketplace` est omis.
- La comparaison a aussi détecté `forge.bottom` et les modèles dans `max_width`/`bottom`, disponibles **depuis 9.1.0-beta.5** (`f905e7036d7d`, `c8cde9254807`). Les valeurs par défaut et l'exemple `calc(100vh - 100px)` sont synchronisés.

Le miroir anglais couvre les 66 pages sources actuelles avec leurs exemples de code inchangés. Les mises à jour DE/FR préservent les résumés rédactionnels et les clarifications du cache déjà vérifiées. Le [rapport des sources](/projects/uix/source-audit-20261119.json) consigne la comparaison. **UIX 9.0.0 / HA 2026.11.0 minimum** reste la base stable ; **9.1.0-beta.8** identifie l'instantané documentaire `dev`, et non une nouvelle version stable.

Les vérifications portent sur les sources, identifiants techniques, exemples, médias, navigation et génération du site. Elles ne constituent ni une certification linguistique indépendante ou une identité phrase par phrase, ni un test d'exécution Home Assistant.

## Mise à jour canonique · 2026-11-12

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


La révision [df5f4d6](https://github.com/Lint-Free-Technology/uix/commit/df5f4d67ecbd36c37fca96f4bb2df5d0e14dc16c) retire les valeurs par défaut des éléments et précise la version minimale pour l’ouverture dans un nouvel onglet sur ordinateur.

## Revue du 9 novembre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les [contextes UIX](./concepts/context) expliquent l’héritage, la priorité de la configuration directe, les règles de nom d’entité et le débogage. Les guides sur les concepts et les thèmes renvoient vers cette page. La revue couvre **67** pages canoniques jusqu’à **9.1.0-beta.2**.

[602a017](https://github.com/Lint-Free-Technology/uix/commit/602a017124bf52d370c800080065bf9d13783891) · [509b2c2](https://github.com/Lint-Free-Technology/uix/commit/509b2c2475ce6b574876a8353f88aedf87e7b2e3)

## Revue du 8 novembre 2026 : valeurs par défaut des éléments

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les notifications [0c09117](https://github.com/Lint-Free-Technology/uix/commit/0c09117ef5af41c0eeb81831e13183bfb7f3d6a0) et [e28976f](https://github.com/Lint-Free-Technology/uix/commit/e28976f96db019e009c4c604e80c0885c1b3ea67) sont intégrées. L’arbre complet archivé `dev e28976f` comprend **66** pages Markdown canoniques. Depuis `e7b5bdd`, Valeurs par défaut de configuration des éléments est nouvelle et le guide des raccourcis de barre latérale supprime un avis d’aperçu. Les 64 autres pages et les médias sont inchangés ; la nouvelle entrée de navigation est ajoutée.

DE/FR comprennent le guide complet : configuration par formulaire ou YAML, entités Glance, chaînes d’entité compactes et chemins d’objet séparés par des points comme `group_config.name`. Les valeurs existantes sont prioritaires ; les indices de tableau et chemins se chevauchant ne sont pas pris en charge. Les trois exemples YAML correspondent à la source. EN, navigation, vue d’ensemble et pied de page sont actualisés. **UIX 9.0.0 / HA 2026.11.0 minimum** reste la base stable ; la nouvelle documentation provient de **dev / 9.1.0-beta.1**. Il s’agit d’une revue documentaire, pas d’un nouveau test d’exécution HA.



## Revue du 7 novembre 2026 : onglets de bureau dans l’aperçu 9.1.0-beta.0

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Notifications vérifiées : [1d53592](https://github.com/Lint-Free-Technology/uix/commit/1d53592b241ec8666b34d67056671bb37d1c2a1f) / [e7b5bdd](https://github.com/Lint-Free-Technology/uix/commit/e7b5bdd811a53960e9559c53a354c7855c537286). L’arbre source complet archivé de `dev` comprend **65** pages Markdown canoniques. Seule [Raccourcis personnalisés de barre latérale](./extras/custom-sidebar-panels) a changé de contenu depuis `f63ebbd` ; 64 pages, la navigation et les médias sont inchangés. La comparaison tient compte des différences de fins de ligne.

**Open in new tab (desktop only)** concerne les chemins HA internes dans un navigateur de bureau. Companion conserve la navigation interne ; les URL de sites web n’utilisent pas cette option. Si le navigateur bloque le nouvel onglet, le chemin HA s’ouvre dans l’onglet courant. Ce comportement est explicitement documenté **à partir de 9.1.0-beta.0**. **9.0.0 / HA 2026.11.0 minimum** reste la base stable ; l’aperçu n’est pas présenté comme une version stable.

EN est synchronisé avec la page source modifiée ; DE/FR et leurs vues d’ensemble sont actualisées. Les pages anglaises inchangées conservent leurs anciennes références toujours valides. Les relevés des sources et traductions sont actualisés. Il s’agit d’une revue documentaire, pas d’un nouveau test d’exécution HA.


## Vérification du 5 novembre 2026 avec UIX 9.0.0

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les **65** pages sources canoniques ont été comparées à [`master f63ebbd`](https://github.com/Lint-Free-Technology/uix/commit/f63ebbdda5294fe0b9d31d89d4942496ebe55722). Depuis notre référence `e4a1caa`, **huit pages ont changé** et 57 sont identiques. `dev ef414d9` contient la même documentation, y compris la navigation et les médias. Les notifications `fa4a427`, `5c253f9`, `4768bff`, `f63ebbd` et `99293d1` sont couvertes. Aucune autre différence documentaire n’a été trouvée sur les branches actuelles.

- **UIX 9.0.0** est stable depuis le 4 novembre 2026 et nécessite **Home Assistant 2026.11.0 ou ultérieur**. Les anciennes fonctions d’aperçu sont désormais présentées comme stables.
- Le **Marketplace** installe UIX et ajoute son service. L’installation manuelle dispose d’instructions distinctes. La désinstallation via Marketplace supprime aussi les Foundries, les panneaux personnalisés de barre latérale et les réglages du service.
- Les **panneaux intégrés dans un frame** utilisent désormais `a0d7b954_tailscale` comme exemple. L’ancien exemple de style HACS a été retiré de la référence actuelle.
- Les **contributions** distinguent `feat!:`/`BREAKING CHANGE: ...` pour les versions majeures de `feat(major):` pour les versions mineures.
- **Forge, délai des popovers et raccourcis de barre latérale** font partie de la version stable 9.0.0. Les accueils, pieds de page, métadonnées et pages anglaises sont synchronisés. L’animation Forge signalée a été comparée à la source.

La documentation précédente et les sources originales ont été sauvegardées. La vérification couvre les changements, les traductions, les identifiants techniques, le code, les médias et les liens. Elle ne comprend pas de test d’exécution dans Home Assistant.

## Revue du 2 novembre 2026 : aperçu 9.0.0-beta.8

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les notifications `f769f06`, `2782a71`, `1f69b99` et `e4a1caa` ont été vérifiées jusqu’à la [révision canonique e4a1caa](https://github.com/Lint-Free-Technology/uix/commit/e4a1caa6437f88282cfe04d768d3c11df387fc42). La comparaison des **65** pages a identifié trois pages modifiées et une page déplacée. EN est synchronisé ; DE/FR couvrent les changements.

- [Délai des popovers](./extras/uix-actions#popover), depuis **beta.7** : millisecondes, plage `0`–`2147483647`, minuteur individuel non réinitialisé par les interactions, aucune action du pied de page ni soumission de formulaire à l’expiration.
- [Raccourcis de barre latérale](./extras/custom-sidebar-panels), destinations externes et nouveaux onglets depuis **beta.8** : schémas d’URL autorisés, retour à la page HA précédente et repli en cas de blocage du nouvel onglet.
- Page et navigation déplacées dans **Extras** ; anciennes adresses conservées comme renvois. Accueils, pieds de page et relevés de vérification actualisés. Clarification du cache conservée.
- **Base stable : 8.4.0 / HA 2026.10.0 minimum**. Les nouveaux ajouts d’aperçu nécessitent **HA 2026.11.0b0 ou ultérieur**. Les versions historiques sont conservées.

Sources précédentes sauvegardées. Vérification des sources, identifiants, exemples de code, compilation et liens ; aucun test d’exécution HA.

## Revue du 31 octobre 2026 : 65 pages sources, aperçu 9.0.0-beta.6

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les révisions signalées [`964f440`](https://github.com/Lint-Free-Technology/uix/commit/964f4402b6f263a5deac53327b825a85cb3e3e72), [`e6fb84d`](https://github.com/Lint-Free-Technology/uix/commit/e6fb84dd715ea4bac9a330357705897ea8d44690) et [`25aec39`](https://github.com/Lint-Free-Technology/uix/commit/25aec397f873e566c2ead0201d819595854405ab) ont été comparées au précédent état vérifié. Le nouvel arbre source comprend **65** pages Markdown ; EN a été synchronisé et DE/FR ont été complétées pour les changements effectifs.

- Nouvelle page complète sur les [raccourcis de barre latérale](./using/custom-sidebar-panels), disponibles **à partir de 9.0.0-beta.6** : configuration, option administrateur, destinations internes, URL stable, modification/suppression, ordre individuel et historique du navigateur.
- Liens ajoutés à l’index et à la navigation. La migration Forge nomme **Convert to visual editor** et ne déplace que `element.type` vers `element_base.type`.
- La source a aussi retiré les exemples imposant le mode YAML dans l’éditeur d’automatisations. DE/FR les conservent dans une section repliée clairement historique pour préserver les anciens liens.
- Accueils, pied de page, relevés de vérification et `llms.txt` indiquent le nouvel état. **Base stable inchangée : 8.4.0**, publiée le 7 octobre 2026, révision `71b8ccd`, **Home Assistant 2026.10.0 minimum**. **9.0.0-beta.6 / e6fb84d** désigne séparément l’aperçu documentaire, pas une nouvelle version stable.
- Les corrections rédactionnelles du cache restent conservées. Les sections historiques et versions d’introduction gardent leurs anciens numéros.

Sauvegarde effectuée avant modification. Vérification des sources, de la couverture des chemins, des identifiants techniques, de la compilation et des liens/langues ; pas de nouvelle traduction des pages inchangées ni de test d’exécution Home Assistant.

## Revue du contenu du 27 octobre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les points restants de l’inventaire DE/EN/FR ont reçu une [évaluation individuelle](/documentation-review.json). L’aperçu anglais canonique est conservé. Deux paragraphes contradictoires sur le cache ont été corrigés d’après l’implémentation : `clear-cache` conserve `localStorage` et l’identifiant Browser Mod. Le relevé des sources et du code indique explicitement ces corrections rédactionnelles.

Dix-huit pages françaises contiennent 199 configurations complémentaires issues des exemples allemands, avec des titres français et des valeurs techniques inchangées. Les explications manquantes sur les thèmes, Foundries, chemins DOM et surcharges par navigateur ont été ajoutées ; un paragraphe de thème encore anglais a été traduit. Les versions historiques et structures rédactionnelles différentes sont classées comme différences examinées. Base stable et aperçu canonique restent distincts. Cette revue documentaire n’est pas un nouveau test d’exécution Home Assistant.

Cette documentation française est maintenue à partir de la documentation UIX canonique en anglais. Les pages principales, le démarrage rapide et les aperçus de UIX Styling, Forge, Broker et Extras sont déjà disponibles en français. La section complète **UIX Broker** est également disponible en français.

## Vérification du contenu du 26 octobre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les **64 pages canoniques** ont été vérifiées à nouveau avec la [source anglaise `26e54e6`](https://github.com/Lint-Free-Technology/uix/tree/26e54e6d4973231a393933e6479ed1b03cc86cd3/docs/source). La branche `dev` n’a pas changé depuis la revue précédente ; le site original indique toujours **9.0.0-beta.2**. La base stable reste **8.4.0**.

- **Corrections DE :** variables et configuration des arrière-plans de sections, avertissement `custom:mod-card`, marqueur de débogage des modèles et délai de conservation de 20 secondes.
- **Compléments DE/FR :** exemples complets du spark Badge et des directives Broker Badge, Lock et Action Handler. En français, correction de la taille de flèche Tooltip héritée du thème et ajout du contexte de débogage du thème.
- **Compléments DE :** ancres YAML, includes, secrets, résultats de fusion et billets vides dans les Foundries ; limitation des états, sections/footers, adaptateurs Background, filtre Map, fusion des événements et More-info intégré. Les positions Lock/Overlay et le rayon de bordure Overlay indiquent les valeurs exactes.
- Le [relevé de vérification](/projects/uix/translation-review.json) enregistre les sources et les traductions page par page. Les clés de tableaux, les pages correspondantes et les exemples ajoutés ont été vérifiés. Le build contrôle aussi les liens, médias et métadonnées linguistiques. Les identifiants et les exemples techniques repris gardent leur écriture originale.

DE/FR restent des traductions rédactionnelles, parfois plus compactes. Cette vérification n’est ni une certification indépendante ni un test d’exécution Home Assistant. Le lien de langue EN continue d’ouvrir la documentation originale dans un nouvel onglet.

## Revue complète du 22 octobre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les **64 pages Markdown canoniques** ont été comparées à la [révision anglaise figée `26e54e6`](https://github.com/Lint-Free-Technology/uix/tree/26e54e6d4973231a393933e6479ed1b03cc86cd3/docs/source). Depuis `e2e0701`, seules la référence Forge, les Foundries et l’aperçu Forge ont changé ; les 61 autres sources sont identiques. La version stable reste **8.4.0** ; l’aperçu vérifié est **9.0.0-beta.2**.

- **EN :** les 64 pages reprennent désormais tout le contenu anglais original plutôt que des espaces réservés. Encadrés, ancres, liens et médias sont adaptés au site, avec attribution CC BY 4.0. Le [manifeste](/projects/uix/canonical-review.json) conserve les empreintes des sources et sorties ; les blocs de code sont comparés après normalisation de l’indentation externe, des espaces en fin de ligne et des fins de ligne.
- **DE/FR :** ajout des directives Broker Badge, Text content, Lock et Action handler, des ancrages de type Forge, de la base native des Foundries et des badges vides. La version française reçoit les options Tooltip manquantes, le défilement et les valeurs CSS actuelles.
- **DE :** correction des exemples Foundry (`uix_foundries`, `foundry` racine, `forge.billets`, type natif, fusion des Sparks, macro `returns`) et de la FAQ Card-mod jusqu’à 4.2.1. Compléments sur événement navigateur, cache, dépendances, limitation des états, priorité des billets et options CSS des Sparks.
- Chaque page canonique possède un équivalent DE/EN/FR. L’ancien chemin anglais `style-custom-panels` renvoie vers `style-frame-panels`. Médias originaux manquants ajoutés ; liens de langue, références et images locales sont vérifiés.

Cette revue porte sur les sources, le contenu et la documentation. Les traductions DE/FR restent des adaptations rédactionnelles, sans identité ligne par ligne ni certification indépendante. Aucun système HA n’a été appelé ou modifié. Métadonnées stables maintenues en 8.4.0 ; version et révision d’aperçu restent séparées. La comparaison Forge ciblée publiée auparavant est conservée ci-dessous comme historique.

## Comparaison Forge du 22 octobre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


La [modification canonique `1badf70befb9`](https://github.com/Lint-Free-Technology/uix/commit/1badf70befb9c9d3d7b06c0eced75af7d552aff1) sur `dev` ajoute la disponibilité de l’éditeur visuel Forge dès **9.0.0-beta.2**. La section correspondante manquait sur nos pages. Un résumé comparé à la source est désormais disponible en **DE/EN/FR** : Native, Forge, Element, Foundry et Export, ainsi que `element_base`/`element`, ancrages de type, null/désactivation et limites YAML.

La page Forge anglaise n’est plus un emplacement réservé pour cette section. La référence canonique complète reste liée. Il ne s’agit pas d’une nouvelle traduction intégrale de toutes les pages UIX ni de tous les changements de `dev`. Base stable, métadonnées et pied de page restent inchangés ; la comparaison générale antérieure jusqu’à 9.0.0-beta.0 est distincte de cette comparaison ciblée. Modification documentaire sans installation HA ni test d’exécution.

## Comparaison du 9 octobre 2026 : base stable 8.4.0, aperçu 9.0.0-beta.0

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les notifications canoniques `2db023d236c9`, `c800e607f23d`, `9b5858f57678` et `22f8d93f0131` ont été comparées aux pages allemandes et françaises. La branche `dev` vérifiée est [`e2e0701`](https://github.com/Lint-Free-Technology/uix/commit/e2e070193b3f77b251dcfe05104a4d791a8e9a03), version **9.0.0-beta.0**. La version stable de l'original sur `master` reste **8.4.0** ; les liens de publication, le pied de page et les métadonnées stables restent associés à cette version.

- Suppression des anciennes mentions bêta pour les règles de directive, l'action Popover, le formulaire, les panneaux d'applications et les polices des thèmes.
- FAQ sur le message de rechargement obligatoire et le rechargement automatique après 60 secondes. La nouvelle conservation des fichiers frontend chargés au démarrage de Home Assistant est présentée comme un aperçu.
- Référence Forge, fonderies et aperçu : `element_base`, surcouche `element`, `element_disabled_paths` locaux, fusion, visibilité native et contextes des modèles. Disponibilité explicitement à partir de **9.0.0-beta.0**, pas de 8.4.0 ni de 8.4.1.
- Animation originale `forge-auto-entities.gif` de `9b5858f57678` synchronisée pour DE/FR. La `source_revision` stable reste inchangée ; la version, la branche et la révision d'aperçu sont enregistrées séparément.

## Version actuelle : UIX 8.4.0

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


- Comparaison le **8 octobre 2026** avec la version stable [`v8.4.0`](https://github.com/Lint-Free-Technology/uix/releases/tag/v8.4.0) du 7 octobre 2026, révision [`71b8ccd`](https://github.com/Lint-Free-Technology/uix/commit/71b8ccd38202257c070ae9970a7aac12a68a6389).
- **Home Assistant 2026.10.0 ou ultérieur est requis.**
- Aucun changement de `docs/source` ni de `docs/mkdocs.yml` entre la révision déjà vérifiée `c70d1275f1fb08514291feb4c9181a748408b798` et `v8.4.0`.
- Formulaire, Popover, runtime interne des frames, `uix-fonts`, images d'entité dans les aperçus de carte et références aux résultats Broker sont couverts. L'option des frames reste expérimentale et désactivée par défaut.
- La [référence Badge](./forge/sparks/badge), auparavant absente, est ajoutée. Les versions française et allemande couvrent désormais les 64 chemins Markdown canoniques, avec une page de statut supplémentaire. La page Badge est une référence compacte avec les tableaux complets des options et variables CSS ; les autres exemples originaux sont liés.
- Vue d'ensemble, pied de page, lien de publication, métadonnées JSON allemandes et `llms.txt` sont actualisés. Les mentions bêta historiques indiquent les versions d'introduction ; les rapports datés ci-dessous décrivent les vérifications précédentes.
- Ajout de 17 ancres compatibles avec les liens anglais existants : 36 liens internes vers des sections françaises sont rétablis sans modifier leurs titres ni leurs ancres françaises.
- Vérification des sources, de la couverture, de la construction, des liens, des langues et des exemples copiables ; sans nouvelle révision phrase par phrase de toutes les traductions antérieures ni tests d'exécution Home Assistant.

## Référence canonique

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


La [documentation UIX anglaise](https://uix.lf.technology/) reste la référence pour la syntaxe, le comportement lié à une version et les nouveaux changements. Certaines pages détaillées peuvent encore nécessiter une vérification éditoriale.

## Vérification du 24 septembre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


La traduction française a été vérifiée avec la version stable UIX `8.3.1` du 22 septembre 2026, révision [`add5557`](https://github.com/Lint-Free-Technology/uix/commit/add5557c0ee13a98c9fe249bed06d215606f2507). Cette vérification inclut également les révisions documentaires [`a43f3e2`](https://github.com/Lint-Free-Technology/uix/commit/a43f3e2bf03edb808c0ea8d83af426d06626181e), [`8711f1e`](https://github.com/Lint-Free-Technology/uix/commit/8711f1eb4a2a479a2a43d748c0b26f94b040e87a) et [`8c6fb83`](https://github.com/Lint-Free-Technology/uix/commit/8c6fb830d75477b30f035323161bac8d41599a78).

La version 8.3.1 corrige deux problèmes : le Map spark fonctionne de nouveau après les changements de carte de Home Assistant 2026.9.0, et le chargement de Web Awesome est contourné sur les appareils anciens, notamment sous iOS 15. Ces corrections de publication n'ajoutent pas de nouvelle option de configuration.

- La page Extras consacrée au style des panneaux personnalisés dans une iframe a été remplacée par [Styliser les panneaux intégrés dans un frame](./extras/style-frame-panels.md), qui décrit l'option expérimentale, son activation, les frames prises en charge et la compatibilité des frameworks.
- [Panneaux personnalisés](./using/custom-panels.md) distingue désormais les panneaux chargés directement des frames de panneaux et d'applications.
- La nouvelle page [Panneaux d'applications et d'Ingress](./using/apps.md) documente les clés de thème, la résolution des slugs et la portée de `uix-app`.
- La navigation française et les pages d'aperçu ont été mises à jour, ainsi que l'image d'exemple des panneaux d'applications.

Selon la documentation canonique, le style des frames d'applications de même origine est disponible à partir de UIX `3.4.0-beta.1`. L'option expérimentale de style des frames est désactivée par défaut.

## Mise à jour du 30 septembre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les pages françaises sur les [entités](./using/entities) et les [images](./using/images) ont été comparées à la révision documentaire canonique [`7d7c95a`](https://github.com/Lint-Free-Technology/uix/commit/7d7c95acb449c1222d8a338e3d9423f91ff0f2a2). Les parts CSS pour les marqueurs de carte depuis Home Assistant 2026.10.0, `hui-map-overview` et la restriction aux surcharges propres à une entité ont été ajoutées. La base stable reste UIX `8.3.1` ; le pied de page indique également les changements documentaires vérifiés jusqu’à UIX `8.4.0-beta.3`.

## Mise à jour de Broker du 5 octobre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les pages [Directives](./broker/directives#regles-de-la-directive) et [Règles](./broker/rules#formulaire-compact-de-donnees-capturees) ont été comparées aux changements de référence [`105b8cd`](https://github.com/Lint-Free-Technology/uix/commit/105b8cd446ea082553be627530efe8a752d57dec) et [`04d8e14`](https://github.com/Lint-Free-Technology/uix/commit/04d8e14b006f24e795997c68191f9fde3652bd22). Les références aux résultats `@<directive-id>`, l’exemple YAML inchangé et la disponibilité à partir de UIX `8.4.0-beta.9` ont été ajoutés. Ces références sont réservées aux règles de directive. Les pages allemandes correspondantes ont également été mises à jour ; la base stable reste UIX `8.3.1`.

## Prochaine étape

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


La documentation française sera révisée au fil des prochaines modifications de la documentation canonique.

## Vérification du 8 octobre 2026

> **Vérification historique.** Les versions citées dans cette section correspondent à la date de vérification indiquée. Version stable actuelle : **UIX 10.1.0**.


Les changements de la documentation anglaise à la révision [`c70d1275f1fb`](https://github.com/Lint-Free-Technology/uix/commit/c70d1275f1fb08514291feb4c9181a748408b798), branche `master`, ont été comparés aux versions allemande et française.

- Nouveau [spark Formulaire](./forge/sparks/form) : schéma, Markdown, envoi/effacement, densité, variables CSS et valeurs du formulaire dans les actions.
- Nouvelle [action Popover](./extras/uix-actions#popover) : cartes, icônes d'en-tête, boutons de pied de page, intégration des formulaires et exemples originaux.
- Broker : `block` synchrone, ancres des règles, réutilisation de l'état du panneau, référence `previous` des info-bulles, Promises JavaScript et événements du cycle de vie des styles. Suppression des fonctionnalités futures obsolètes.
- Navigation, aperçus de Forge et FAQ complétés ; six médias originaux nouveaux ou modifiés repris.
- Les changements déjà présents concernant les panneaux intégrés et d'applications ont été comparés à nouveau. Les changements des images d'entité, des marqueurs de carte et des polices des thèmes ont été ajoutés.

Cette vérification porte sur les changements documentaires signalés. La base stable des métadonnées reste `8.3.1` ; elle ne constitue pas une révision complète de toutes les pages pour une publication stable ultérieure. Les exemples YAML/JavaScript et les médias du nouveau formulaire et du popover proviennent sans modification de la source anglaise. La construction et la vérification des liens contrôlent la publication, sans tests d'exécution dans Home Assistant.
