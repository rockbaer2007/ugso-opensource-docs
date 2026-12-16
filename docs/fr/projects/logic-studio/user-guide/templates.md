---
title: Éditeur de templates HA
description: Modifier les templates graphiquement et enregistrer dans les fichiers template ou package inclus avec vérification.
---
# Éditeur de templates HA

Depuis **Logic Studio Pro 0.1.153**, **Créer une logique → Template HA** ouvre un
éditeur de capteurs et capteurs binaires. Il reprend la zone graphique, les
couleurs et les connexions typées du plan fonctionnel. HA évalue les templates ;
aucun projet Studio ne doit rester actif.

## Fichiers et arborescence

**Templates HA → template.yaml** liste les templates du fichier.
**Templates HA → Packages → fichier.yaml** les classe par package.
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
