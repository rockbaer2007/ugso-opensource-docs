---
title: Widgets Énergie
description: 'Flux d''énergie, consommation, stockage sur batterie et tarifs : un ensemble de widgets externe pour Home Assistant.'
---

# Widgets Énergie {#energy-–-widgets}

**Depuis Studio 0.1.308 :** Le paquet Energy 0.1.1 existant reçoit facultativement les [statistiques HA natives et un à quatre tarifs fixes distincts](./editor#energy-statistics), y compris les sources archivées sans entité actuelle. Les deux groupes sont désactivés par défaut ; Recorder reste le mode initial. Respecter les limites des heures complètes, lacunes, prix fixes et tests locaux/réels.

**Energy 0.1.1** est un ensemble externe dédié, conçu pour **Grafik Visual Studio 0.1.255 ou une version ultérieure**. Il ne fait pas partie du pack « Industrial ». La sélection des entités et les valeurs en temps réel fonctionnent aussi bien dans l'éditeur qu'en mode exécution (runtime) ; la sélection de la période temporelle est gérée localement lors de l'exécution, sans écrire d'états dans Home Assistant.

## Projet original et origine {#originalprojekt-und-herkunft}

Ce projet s'inspire de [ioBroker.vis-2-widgets-energy](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy), créé par **bluefox / GermanBluefox et ses contributeurs**, et publié sous **licence MIT**. La [documentation originale](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy/tree/main/docs/de) décrit la version pour ioBroker. Version du code source vérifiée : [d0a53871](https://github.com/ioBroker/ioBroker.vis-2-widgets-energy/commit/d0a53871ea7e57c5100de2a1f2ef7b2ee82059c7), 7 octobre 2026.

« Energy » est une **adaptation autonome pour Home Assistant, réalisée par rockbaer2007** ; il ne s'agit ni d'un portage à l'identique, ni d'une publication officielle issue d'ioBroker. Le moteur de rendu, les icônes et l'intégration avec Home Assistant ont été entièrement redéveloppés ; le code source React/vis-2 ainsi que les images originales ne sont pas inclus. Les informations concernant la source et la licence figurent également dans la documentation du paquet.

## Images {#bilder}

Les images illustrent le mode exécution (runtime) avec des **données de test** ; il ne s'agit pas de mesures en temps réel.

![Flux d'énergie entre le réseau, la maison, le système photovoltaïque, la batterie de stockage et la borne de recharge](/images/grafik-visual-studio/energy-distribution.png)

| Batterie de stockage | Prix dynamique de l'électricité |
| --- | --- |
| ![Batterie avec état de charge, puissance et temps restant](/images/grafik-visual-studio/energy-battery.png) | ![Prix de l'électricité heure par heure, avec indication des heures les moins chères et les plus chères](/images/grafik-visual-studio/energy-price.png) |

## Installation {#installation}

1. Mettez à jour Studio vers la version **0.1.255 ou ultérieure** et rechargez la page avec **Ctrl+F5**.
2. Téléchargez [ugso.energy.wg](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/raw/master/ha_grafik_visual_studio/packages/energy/ugso.energy.wg).
3. Installez-le via **Paramètres → Packs de widgets → Local**. L'ensemble apparaîtra sous le nom **Energy** dans la palette de widgets.
4. Insérez le widget et sélectionnez les sources de mesure via **…** en utilisant le sélecteur d'entités de Home Assistant.

Le fichier contient huit widgets déclaratifs, des icônes SVG personnalisées pour la palette, ainsi qu'une licence et des instructions. Il ne contient aucun code exécutable. [Code source et instructions du pack](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/tree/master/ha_grafik_visual_studio/packages/energy).

## Les huit widgets {#die-acht-widgets}

| Widget | Fonction et sources de mesure |
| --- | --- |
| Flux d'énergie | Maison et réseau, plus **1 à 10 nœuds supplémentaires**. Pour chaque nœud : nom, couleur, entité de puissance, multiplicateur, inversion du sens du flux et, en option, une seconde valeur avec unité. Animation des flux désactivable. |
| Consommation d'énergie | Jusqu'à **six séries de données (enregistreurs)**, affichées sous forme de barres ou de lignes ; différences de compteurs ou somme de consommations individuelles ; par heure/jour/mois selon la période choisie. |
| Comparaison de consommation | Valeurs actuelles pour un maximum de **six appareils** ; affichage en barres, lignes ou graphiques circulaires ; paramètres personnalisables (tri, couleur, unité) pour chaque série. Les unités différentes ne sont pas combinées sur un même axe. |
| Sélection temporelle | Jour, semaine, mois ou année ; choix de la date ; navigation (précédent/aujourd'hui/suivant). Un sélecteur peut piloter plusieurs widgets d'historique sur une même page. |
| Autarcie et autoconsommation | Deux anneaux représentant la production, les échanges avec le réseau (import/export) et, en option, la consommation domestique. Si la source « maison » n'est pas définie, le bilan est calculé automatiquement. |
| Stockage sur batterie | État de charge, puissance, capacité, énergie stockée et estimation du temps restant avant charge complète ou décharge totale. Signe configurable pour la charge ; puissance exprimée en W ou kW. |
| Coûts de l'énergie | Consommation × prix d'achat + abonnement (par jour calendaire) − revenus de l'injection ; basé sur les compteurs actuels ou sur une période d'enregistrement. Devise paramétrable. |
| Prix dynamique de l'électricité | Données JSON issues d'un état ou d'un attribut ; affichage par barres horaires ; identification des heures actuelles, les moins chères et les plus chères, ainsi que la moyenne. Les prix négatifs sont pris en compte. |

## Unités et valeurs inconnues {#einheiten-und-unbekannte-werte}

**Les multiplicateurs doivent être configurés explicitement** : par exemple `0.001` pour Wh → kWh ou W → kW. Un capteur de puissance (W) ne se transforme pas automatiquement en compteur d'énergie (Wh). L'autarcie nécessite des données de même nature et exprimées dans la même unité : soit des puissances, soit des énergies se rapportant à la même période.

Réseau : valeur positive = prélèvement (achat), valeur négative = injection (vente). Si une source d'injection distincte est configurée, elle remplace la composante négative du réseau. Flux d'énergie : par défaut, les valeurs positives au niveau des nœuds correspondent à un flux vers la maison, et les valeurs négatives à un flux sortant ; pour les consommateurs ou les batteries dont le comptage est inversé, activez l'option **Inverser le sens du flux**.

En l'absence de source configurée ou valide, le symbole **—** s'affiche. Les valeurs inconnues ne sont pas remplacées par des estimations fictives. Si le dénominateur est égal à 0, les taux restent inconnus. La durée restante est une estimation basée sur la puissance actuelle et la capacité ; il ne s'agit pas d'une prévision générée par l'installation elle-même.

## Enregistreur (Recorder) et sélecteur de période {#recorder-und-zeitauswahl}

Pour afficher l'historique et les coûts passés, Home Assistant doit enregistrer les entités numériques via le composant **Recorder**. Dans le champ **ID du sélecteur de période**, saisissez l'identifiant (ID) du widget de sélection présent sur la même page (par ex. `widget-3`). Sans cette liaison, la période et la date propres au widget sont utilisées. Si le champ est laissé vide, la date actuelle est prise en compte.

**counter** calcule les différences entre les relevés de compteurs en se basant sur les états conservés par le « recorder ». Les états inconnus ou une réinitialisation du compteur créent une lacune ; les réinitialisations ne sont pas comptabilisées comme de la consommation. **sum** additionne les quantités consommées individuellement et ne convient pas aux compteurs cumulatifs. Les périodes en cours ne contiennent que les données déjà enregistrées ; les segments futurs restent inconnus. Un coût total ne s'affiche que si les données sont complètes et valides pour la partie déjà enregistrée.

Limites : **366 jours**, **six entités**, **20.000 états par ligne**. Si la réponse est trop volumineuse, elle est interrompue et un message d'avertissement est affiché. Les limites temporelles suivent le fuseau horaire local du navigateur. Certaines périodes anciennes peuvent être absentes en raison de la politique de conservation des données du « recorder ». Ces limites concernent le mode Recorder. Studio 0.1.308 ajoute facultativement les [statistiques HA natives](./editor#energy-statistics) (huit ID, variations horaires en kWh) ; aucun historique ioBroker ni intégration automatique de puissance. Les frais fixes s'appliquent à la période calendaire sélectionnée ; en mode « coûts en temps réel », les valeurs des compteurs doivent correspondre à cette période.

## Test avec de vrais compteurs {#real-meter-check-323}

Test le 22 décembre 2026 avec Studio 0.1.323 / HA 2026.12.3 sur Raspberry Pi après sauvegarde complète : deux compteurs MQTT réels fournissent chacun puissance, importation et injection ; deux aides de prix locales existent. Accès en lecture seule, aucun appareil commandé. Affichages et projet de test distinct conservés après enregistrement/rechargement. Les deux séries de consommation Recorder progressent automatiquement ; l’heure terminée des statistiques natives correspond aux différences des compteurs exportées indépendamment depuis HA. Les six capteurs indiquent « Aucun problème » ; diagnostic sans erreur isolée.

Deux tarifs séparés avec des ID de statistiques distincts et leurs propres prix fixes sont enregistrés et vérifiés. **Un affichage positif des coûts journaliers totaux reste à vérifier :** capteurs créés à midi, heures du matin absentes. Une couverture manquante reste inconnue, sans devenir zéro. Après minuit, attendre au moins une heure de statistiques terminée du nouveau jour, puis contrôler les deux coûts et leur somme. Les prix fixes du widget sont réglés séparément ; les aides de prix ne sont pas automatiquement utilisées comme séries de prix historiques. Aucun défaut applicatif reproductible, nouveau ZIP inutile. [Rapport DE/EN/FR](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_grafik_visual_studio/docs/meter-recorder-tariffs-20261222.md).

## Rapport de plusieurs heures sur Raspberry Pi {#multi-hour-check-323}

**Vérification du 22 décembre 2026 : Studio 0.1.323 / HA 2026.12.3.** Après une nouvelle sauvegarde complète, deux compteurs MQTT réels ont été observés dans une copie de test distincte pendant **2 heures et 8 secondes, avec 112 relevés horodatés**, sans rechargement manuel durant cette période. Projets et paramètres conservés ; aucun appareil commandé ni valeur statistique modifiée.

- Les deux séries de consommation Recorder ont progressé automatiquement. Deux changements d'heure sont également apparus dans les statistiques HA natives à long terme, sans requête manuelle d'état.
- Pour chaque compteur, deux intervalles horaires terminés correspondaient exactement aux données d'historique exportées indépendamment depuis HA. Les valeurs des heures terminées sont restées stables.
- Enregistrement, rechargement de l'exécution séparée et de tout le cadre de l'application, puis réouverture du projet de test réussis. Sources, trois widgets de test et affectations tarifaires fixes distinctes conservés ; les valeurs en direct ont continué à évoluer.
- Le diagnostic final ne signalait aucune erreur isolée ; les cinq services du projet étaient actifs. Un relevé DOM a capturé un redessin sans titres de graphique ; le contrôle suivant, environ cinq secondes plus tard, était complet. Aucun affichage vide persistant observé. Ces relevés ne constituent pas un enregistrement vidéo continu ; l'intervalle maximal était d'environ deux minutes.

**Les coûts journaliers restent une vérification distincte à effectuer.** Les heures du matin manquaient encore le jour de création ; coûts individuels et total sont donc correctement restés inconnus. Le contrôle ultérieur le même jour a confirmé cette lacune. Les comparaisons horaires ne valident pas une facture journalière complète. Reprendre uniquement à la demande de l'utilisateur après un changement de jour, avec une couverture complète depuis minuit et au moins une heure de statistiques terminée ; aucun suivi automatique programmé. Les prix fixes des widgets ne sont pas liés dynamiquement aux aides de prix.

Ce rapport public ne contient aucun relevé privé de compteur, valeur de consommation ou de prix, coût, identifiant secret ou export brut. Les preuves détaillées restent locales. Aucun défaut applicatif reproductible constaté pendant ce test ; aucune nouvelle version ni archive ZIP nécessaire.

## Coûts journaliers vérifiés après une coupure de courant {#daily-cost-outage-323}

**Contrôle du 23 décembre 2026 avec Studio 0.1.323 / HA 2026.12.3 sur Raspberry Pi, après une nouvelle sauvegarde complète.** Les coûts positifs distincts des deux tarifs et leur total ont désormais été vérifiés indépendamment pour la partie terminée de la journée en cours, **de minuit à 17 h**. L'affichage positif des coûts journaliers auparavant en attente est donc confirmé pour cette période ; cela ne valide pas une facture complète sur 24 heures.

- Les **17 intervalles horaires terminés par compteur d'importation (34 valeurs)** correspondent exactement aux données d'historique exportées indépendamment depuis HA. Les deux différences journalières d'injection sont également confirmées ; aucune remise à zéro observée. Affectations tarifaires fixes et coûts recalculés séparément et sous forme de total.
- La coupure apparaît sous forme d'états `unavailable` et `unknown`, suivis du retour des valeurs numériques. La durée réelle exacte de la coupure ne peut pas en être déduite. **Aucune disponibilité ininterrompue de Recorder affirmée :** le graphique de consommation Recorder omet l'heure concernée, tandis que les statistiques HA natives l'incluent. Son énergie et les différences journalières correspondent aux relevés cumulatifs aux limites temporelles. Cela confirme les quantités et coûts fixes de la période vérifiée, sans décrire la charge seconde par seconde pendant l'interruption. Aucune lacune comblée artificiellement ni valeur statistique modifiée.
- L'éditeur et l'exécution séparée affichent les mêmes résultats ; les valeurs terminées sont conservées après rechargement. Les valeurs Recorder en cours évoluent automatiquement, mais n'entrent dans le total natif des coûts qu'une fois l'heure terminée. Diagnostic sans erreur isolée ; cinq services du projet actifs.
- Projets, paramètres et sources tarifaires conservés. Aucune définition de projet modifiée ou enregistrée, aucun appareil commandé ni redémarrage déclenché. Filtres temporaires d'historique rétablis. Aucune nouvelle version ni archive ZIP nécessaire.

**Encore à vérifier :** comparer indépendamment une journée entièrement terminée après le prochain changement de jour ; ce test ne prouve ni une journée complète de 24 heures ni une disponibilité ininterrompue toute la journée. Aucun suivi automatique programmé. Les indications précédentes de coûts journaliers en attente décrivent la situation du 22 décembre ; elles sont résolues pour la période de la journée en cours désormais vérifiée.

Relevés privés de compteurs, valeurs de consommation, de prix et de coûts, heures précises de coupure, identifiants secrets et exports bruts restent locaux. Ce rapport publie uniquement le périmètre, le résultat et les limites du test.

## Données tarifaires {#preisdaten}

Les tableaux (arrays) contenus dans un état ou dans un attribut sélectionné sont pris en charge, y compris lorsqu'ils sont imbriqués dans `prices`, `today`, `data`, `values` ou `result`. Les champs temporels sont détectés à partir de `startsAt`, `start_timestamp`, `start`, `date` et `x` ; les champs tarifaires, à partir de `total`, `marketprice`, `price`, `value` et `y`. Il est possible de saisir d'autres noms. Les horodatages peuvent être au format ISO, en secondes ou en millisecondes. Un tableau de nombres correspond aux heures de la journée locale en cours.

Définir le facteur de prix par rapport à la source : **100** pour EUR/kWh → ct/kWh, **0.1** pour EUR/MWh → ct/kWh. Le filtre « uniquement à partir de maintenant », le nombre d'heures, les nombres d'heures avantageuses ou coûteuses et leurs couleurs sont configurables.

## Différences par rapport à l'original {#unterschiede-zum-original}

Les huit types de widgets s'inspirent de l'original ; les paramètres et la connectivité ont été adaptés pour Studio et Home Assistant. Cette première version propose une sélection locale de la période temporelle et utilise les états du « Recorder » (historique HA) ; elle ne prend pas en charge les OID ioBroker ni les instances d'historique, n'intègre pas l'ensemble des options de mise en page ou de graphique de vis-2, et ne permet pas l'écriture directe vers les appareils.
