---
title: Éditeur de templates HA
description: Modifier les templates graphiquement et enregistrer dans les fichiers template ou package inclus avec vérification.
---
# Éditeur de templates HA

Version actuelle : **0.1.159**. Projets et options conservés.

## Options supplémentaires du template depuis 0.1.159

**Options du template** ouvre un dialogue à sections repliables depuis la barre du
plan fonctionnel existant. Modifier les attributs nommés et typés : texte/Jinja,
nombre, booléen, objet, liste ou null. Ajouter, renommer ou supprimer les champs
imbriqués et ordonner les listes. Jinja reste du texte, sans exécution pendant l’édition.

Les capteurs binaires proposent des **délais d’activation/désactivation** séparés
(`delay_on`/`delay_off`) : secondes numériques, texte HH:MM:SS/Jinja ou objet de
durée contenant par exemple `seconds`. Les capteurs proposent **last_reset** et
la classe d’état. `last_reset` exige `state_class: total`, un état numérique et des
unités/classes adaptées. Aucun cumul remis à zéro ni statistique existante supprimée.

La colonne droite modifie **déclencheurs, conditions, actions, variables et variables
de déclencheur partagés**. Toutes les entités concernées du bloc sont listées.
Choisir un type, ajouter une entrée puis modifier ses champs/listes imbriqués.
Les changements communs affectent aussi les entités non ouvertes et exigent une
confirmation explicite avant l’aperçu des modifications.

Clés historiques singulières `trigger`/`condition`/`action` conservées ; nouvelles
sections au pluriel. Autres champs communs, préfixes unique-ID, identifiants et
définitions voisines conservés. Champs secret/include non réécrits. Un nouveau
template crée un nouveau bloc sans rejoindre silencieusement un bloc partagé.

Les variables de déclencheur utilisent des templates limités sans `states()` et
sont évaluées au chargement. Les variables communes sont résolues au chargement
pour les templates d’état, avant les actions pour les templates déclenchés. Les
actions peuvent fournir des variables au calcul des entités.

**Aucune action exécutée pendant l’édition.** Après enregistrement validé et
`template.reload`, HA active les déclencheurs/actions qui peuvent ensuite fonctionner.
L’aperçu évalue seulement l’état sans reproduire le contexte déclencheur/action.
**Blocs → code** remplace seulement `state` et éventuellement `availability`.

Brouillon et aperçu YAML complet restent disponibles. Écriture avec autorisation
actuelle, sauvegarde, aperçu exact, contrôle de version et validation HA avec
restauration en cas d’échec. Relire les autres projets du bloc après une modification commune.

[ZIP et rapport de test 0.1.159](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.159) · [Référence HA](https://www.home-assistant.io/integrations/template/).

**Test de 0.1.159 sur .193 / HA 2026.12.2 (16 décembre 2026) :** Les cinq sections
partagées ont été modifiées graphiquement, vérifiées, enregistrées et rechargées.
Les deux capteurs de test ont affiché 6.0 ; la condition a empêché une mise à jour à 0.
Attributs et `last_reset` corrects ; délais marche/arrêt confirmés à 3/4 secondes.
Commentaires et calcul voisin conservés. Les 361 tests locaux et vérifications du
conteneur ont réussi. Objets de test supprimés, autorisation d’écriture désactivée ;
86 projets, cinq dossiers et cinq fichiers YAML d’origine inchangés. Aucun redémarrage
du cœur nécessaire.

## Plateformes de capteurs natives depuis 0.1.158

**Nouvelle logique → Template HA** propose six plateformes natives `sensor:`,
avec des icônes distinctes dans l’arbre, l’onglet et l’éditeur :

| Plateforme | Propriétés modifiables |
|---|---|
| `integration` | Énergie depuis la puissance : source, arrondi, méthode et intervalle maximal ; unités pour les nouveaux capteurs |
| `derivative` | Taux de variation : source, arrondi, fenêtre temporelle et intervalle |
| `statistics` | Source, caractéristique, nombre/âge des mesures, précision et percentile |
| `filter` | Source et chaîne ordonnée ; paramètres, ajout, suppression et déplacement des filtres |
| `min_max` | Sources multiples, minimum/maximum/dernier/moyenne/médiane/étendue/somme et arrondi |
| `history_stats` | Source, états texte/liste, durée/proportion/nombre et exactement deux paramètres début/fin/durée |

La sélection des entités HA complète les identifiants manuels. Les durées acceptent
secondes, HH:MM:SS ou mappings YAML ; les modèles temporels restent du texte Jinja.
Les options avancées restent accessibles dans le YAML complet. Déplacer un filtre
conserve ses paramètres et l’ordre de la chaîne.

Détection dans les packages, listes de capteurs incluses directement et sections
`sensor:` de configuration.yaml. Ajouter aux listes existantes ou créer un package
avec une seule section `sensor:`. Les listes de templates ne sont pas des destinations
de plateformes. Plateformes inconnues et autres contenus conservés ; structures
flow/alias non modifiables sans risque refusées.

Noms, plateformes, identifiants, unités, classes et caractéristiques statistiques
existants sont protégés. Créer un nouveau capteur pour une autre mesure. Examiner
les changements de source/calcul : ils influencent les valeurs futures. Aucune
suppression de statistiques ni remise à zéro des cumuls.

L’enregistrement exige **Modifier les templates**, aperçu exact du fichier,
sauvegarde, contrôle de version et validation HA. Un échec restaure l’original.
Le rechargement vise la plateforme réelle, par exemple `integration.reload`, jamais
`sensor.reload`. Si l’action manque, l’éditeur demande une action manuelle ; un premier
chargement peut nécessiter un redémarrage Core planifié. Aucun redémarrage automatique
ni changement des autorisations runtime. History Stats dépend de la rétention Recorder.

**Vérifié sur .193 avec HA 2026.12.2 (16 décembre 2026) :** Six plateformes
ouvertes, modifiées et enregistrées avec validation HA réussie. Cinq plateformes
rechargées ; `integration.reload` est absent et l’éditeur demande correctement une
action manuelle. Le cumul de l’intégrale est conservé après redémarrage Core autorisé.
Sources virtuelles 100/200 W et 50 W : sommes 150/250 W, moyenne 150 W, filtre
133.333 W, dérivée positive et un intervalle d’état compté. Nouveau package puis
ajout d’un capteur dans la même section `sensor:` vérifiés ; sélection HA et DE/EN/FR
fonctionnels. Renommage existant refusé. Les 86 projets, cinq dossiers et cinq
fichiers YAML d’origine restent identiques. Autorisation d’écriture désactivée et
enregistrement bloqué. 288 tests Node et 58 tests Python locaux réussis, avec contrôle Docker en CI.

[ZIP et rapport de test 0.1.158](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.158).

## Assistants supplémentaires et corbeille des brouillons depuis 0.1.157

Outre les sept domaines précédents, `input_select`, `input_button`, `counter`,
`schedule` et les définitions classiques `group:` disposent d’icônes distinctes.
Options/membres : une entrée par ligne ; `on`, `off` et `0` restent des chaînes.
Les compteurs utilisent des entiers et conservent `restore`. Le planning propose
des plages par jour avec fin à `24:00` possible. Chevauchements et plages inversées
sont refusés ; couper les plages nocturnes entre deux jours. Les données supplémentaires
restent dans le YAML complet. Les boutons existants vides (`null` ou `{}`) sont
modifiables. Modifier ne déclenche aucun bouton et ne commande aucun membre.

`group:` désigne les groupes YAML classiques. Les groupes modernes `light:`/`sensor:`
avec `platform: group` restent inchangés, sans conversion.

Dans **Brouillons**, la corbeille supprime seulement le projet Studio après confirmation.
Le YAML HA reste intact ; aucune suppression de fichier depuis les lignes sources.
285 tests Node et 49 tests Python réussis localement.

**Vérifié sur .193 avec HA 2026.12.2, le 16 décembre 2026 :** Les cinq nouveaux
types ont été ouverts, modifiés et enregistrés avec validation HA réussie.
Nouveau package et ajout d’un autre assistant sans clé de domaine en double.
HA affichait sélection `off`, bouton non pressé `unknown` et planning `on` avec
données supplémentaires. Après une nouvelle sauvegarde complète et un redémarrage
Core autorisé, le compteur a confirmé `7 → 10 → 13 → 10` et remise à `7`.
Le groupe classique reste éteint avec un seul membre allumé et s’allume avec les
deux. `group.reload` conserve membres et état. Tous les assistants de test ont été retirés.
Conflits, plages superposées, DE/EN/FR et annulation/suppression d’un brouillon
de test après rechargement vérifiés. Les 86 projets, cinq dossiers et cinq fichiers
YAML d’origine sont identiques. Droit d’écriture désactivé à nouveau ;
Enregistrer dans HA reste désactivé après réouverture.

## Modèles et assistants depuis 0.1.155

L’arbre des packages affiche également `input_datetime`, `input_number`,
`input_boolean`, `input_text`, `timer`, `utility_meter` et les entités MQTT. Chaque
domaine dispose d’une icône distincte dans l’arbre, l’onglet et l’éditeur. Ouvrir une
définition existante ou choisir un assistant via **Nouvelle logique → Template HA**.
Les nouveaux assistants visent un package existant ou un nouveau fichier dans un
dossier inclus. Les listes de templates ne sont pas des destinations d’assistants.

Les assistants utilisent les propriétés et le YAML complet côte à côte. Les options
inconnues, disponibilités MQTT et modèles de valeur sont conservés. `initial` est
une valeur facultative au démarrage ; aucun ajout implicite pour les nouveaux
assistants. Les clés d’entité, identifiants uniques et types MQTT existants ne sont
pas renommés. Les vrais capteurs template conservent leur plan fonctionnel graphique.

**Enregistrer le brouillon** sauvegarde seulement le projet Studio. **Afficher le
code YAML** présente tout le fichier prévu en lecture seule. **Vérifier les modifications
→ Enregistrer dans HA** exige l’option existante **Modifier les templates**, une
sauvegarde, le contrôle de version et une configuration HA valide. Les autres
sections sont conservées. Chaque assistant recharge son domaine. `utility_meter`
nécessite un redémarrage HA planifié ; l’application ne redémarre jamais HA
automatiquement. Les droits runtime restent inchangés. Les entités UI/discovery
sans définition YAML ne figurent pas dans cet éditeur.

Si HA n’a jamais chargé un domaine d’assistants, son action de rechargement peut
manquer. L’éditeur confirme alors seulement l’enregistrement et la validation,
puis demande un rechargement ciblé ou un redémarrage HA planifié. Redémarrer
l’application ne charge pas ce domaine dans HA.

**Compteurs sous HA 2026.12.2 :** Aucune action `counter.reload` n’existe, même
après chargement du domaine. Les modifications YAML des compteurs exigent un
redémarrage Core planifié. Le message d’action manuelle de l’éditeur s’applique
donc aussi aux modifications suivantes. Les groupes classiques acceptent `group.reload`.

[Rapport complémentaire compteurs et groupes](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/master/ha_logic_studio_pro/RUNTIME-TESTREPORT-0.1.157.md)

**Vérification du 16 décembre 2026 :** 283 tests Node, 47 tests Python et contrôle
local dans le navigateur réussis. .197 a été consulté en lecture seule, sans
installation ni modification HA pour cette version. Le test .193 ci-dessous concerne 0.1.153.

À venir : groupes de plateforme modernes, autres types template et champs graphiques pour attributs, déclencheurs/actions et délais. Les
options existantes des capteurs/binaires restent accessibles dans le YAML complet.

[Mise à jour publiée avec ZIP et rapport](https://github.com/rockbaer2007/ugso-ha-mqtt-addons/releases/tag/ha-logic-studio-pro-v0.1.157)

## Templates graphiques depuis 0.1.153

Depuis **Logic Studio Pro 0.1.153**, **Créer une logique → Template HA** ouvre un
éditeur de capteurs et capteurs binaires. Il reprend la zone graphique, les
couleurs et les connexions typées du plan fonctionnel. HA évalue les templates ;
aucun projet Studio ne doit rester actif.

## Fichiers et arborescence

**Modèles et assistants → template.yaml** liste les templates du fichier.
**Modèles et assistants → Packages → fichier.yaml** les classe par package.
Icônes de dossiers, lignes compactes et petites icônes d’ouverture reprennent
le style des projets.

Chaque nouveau template demande sa destination : fichier template inclus,
package existant inclus ou nouveau YAML dans un dossier package inclus. Une
section `template:` manquante est ajoutée au package sans modifier les autres
sections. Les dossiers de projets ordinaires sont exclus. **Relire** actualise
l’arborescence.

Configuration habituelle :

```yaml
template: !include template.yaml
homeassistant:
  packages: !include_dir_named packages
```

Complétez les sections existantes sans les doubler. L’app ne modifie pas ces
inclusions silencieusement. `!include_dir_named` inclut les nouveaux fichiers
automatiquement. Les autres noms de fichiers, `!include_dir_merge_list` et les
templates directement dans `configuration.yaml` sont également détectés.

## Blocs

| Catégorie | Blocs | Fonction |
| --- | --- | --- |
| HA | STATE_IN, CONST | État/attribut d’entité et constante |
| Logique | AND, OR, XOR, NOT | Opérations logiques |
| Comparaison | GT, GE, LT, LE, EQ, NE | Comparaisons |
| Sélection | SEL, LIMIT | Choix conditionnel et limites |
| Arithmétique | ADD, SUB, MUL, DIV, MIN, MAX, ROUND | Calculs et arrondis |
| Conversion | TO_BOOL, TO_INT, TO_REAL, TO_STRING, CONCAT | Types et texte |
| Structure | COMMENT | Commentaires |
| Template | JINJA, TEMPLATE_OUT | Expression libre ; état et disponibilité |

27 blocs existants sont réutilisés et deux blocs spécifiques sont ajoutés.
Une moyenne utilise par exemple ADD et DIV. STATE_OUT, HA_READY, PROJECT_START,
temporisateurs, compteurs et actions d’appareils/MQTT sont exclus. Les calculs
historiques nécessitent des assistants ou intégrations HA adaptés.

Puissance simulée d’une pompe : **STATE_IN (BOOL) → SEL.G**, **SEL.IN0 = 0**,
**SEL.IN1 = 150**, **SEL.OUT → TEMPLATE_OUT.IN**. Choisissez **W**, **power** et
**measurement** pour le capteur. Pour une lampe UV, utilisez **16**.

## Modifier les templates existants

L’ouverture conserve le YAML/Jinja. Les expressions simples reconnues deviennent
également un graphe. Les templates complexes avec variables, boucles ou fonctions
personnalisées restent du code modifiable. **Blocs → code** remplace
explicitement `state`. Les contrôles de disponibilité existants sont conservés
par défaut ; la déduction automatique est optionnelle. Les attributs et autres
options restent modifiables dans le champ YAML. Les déclencheurs/actions communs
sont conservés.

## Enregistrer avec vérification

1. **Enregistrer le brouillon** sauvegarde uniquement le projet Studio.
2. **Vérifier les modifications** montre le fichier complet avant/après.
3. **Enregistrer dans HA et recharger** nécessite **Modifier les templates**,
   désactivé par défaut et distinct des droits de la runtime.
4. L’app contrôle la version, écrit atomiquement, valide la configuration HA et
   recharge les templates. Une validation échouée restaure l’original. Si seul
   le rechargement échoue, le fichier validé reste enregistré avec avertissement.

Sauvegarde avant lecture dans `/data/ha-template-backups` avec les noms relatifs
d’origine. Les modifications concurrentes ne sont pas écrasées. Les identifiants
uniques restent inchangés ; sans identifiant unique, le nom est aussi protégé.
Options inconnues, autres sections de packages et projets sont conservés. Les
structures YAML non sûres sont refusées.

## Taille de l’écran

La zone graphique remplit l’espace après l’en-tête, les onglets et le journal.
Palette et propriétés se replient automatiquement sur écran étroit et restent
accessibles. Zoom, organisation et ajustement de la vue sont disponibles.

<!-- template-live-result -->
**Vérifié sur .193 sous HA 2026.12.2 (16 décembre 2026) :** liste incluse sans enveloppe `template:`, package existant sans section, section existante étendue sans doublon et nouveau package avec une seule section. HA a confirmé 33.25, 41.25, 51.5 et 63.75 ainsi que la mise à jour automatique de 6.25 à 8.5. Conflits, relecture et DE/EN/FR vérifiés. Les 82 projets, cinq dossiers et options existants sont conservés ; quatre exemples ajoutés. Autorisation d’écriture désactivée après le test.


**Afficher le code YAML** ouvre le contenu complet prévu du fichier cible dans une fenêtre en lecture seule, avec les entrées existantes. Rien n’est enregistré dans HA. Une liste incluse ne reçoit pas de section `template:` ; les packages existants et nouveaux en contiennent exactement une. **Code → blocs** relit le template d’état de l’éditeur sous forme de blocs ; **Blocs → code** applique le graphe à l’éditeur. Ces actions ne modifient le fichier HA qu’après vérification et enregistrement séparés.
