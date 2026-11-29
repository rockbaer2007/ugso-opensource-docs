---
title: Bibliothèque d’icônes ATLAS
description: Rechercher des jeux d’icônes Home Assistant, les parcourir et copier leurs noms.
---
# Bibliothèque d’icônes ATLAS

La Bibliothèque d’icônes ATLAS est un plugin autonome qui permet de rechercher et de parcourir des jeux d’icônes. Les icônes sont affichées dans une grille de 20 colonnes au maximum ; pour les grands jeux, l’interface ne rend que la partie visible. Cliquez sur une icône pour copier son nom complet, par exemple `mdi:home` ou `atlas:home`.

Le catalogue MDI est inclus dans le plugin et le champ source l’identifie comme une source intégrée, et non comme un chemin de fichier Home Assistant. Par défaut, les icônes SVG utilisent la couleur d’accent et l’interface suit le thème clair ou sombre du navigateur.

## Charger des jeux d’icônes

Depuis la version 0.1.9, les changements de taille de la grille sont regroupés pour éviter une rétroaction ResizeObserver observée dans WebKit. L’affichage incomplet dans une VM Ventura avec Safari 16.6 n’est pas encore confirmé comme corrigé. Les jeux d’icônes enregistrés sont conservés.

Le paquet du plugin inclut le catalogue MDI. Les collections Icon Studio et les jeux d’icônes statiques Home Assistant compatibles peuvent être importés depuis l’ordinateur sous forme de fichiers JavaScript ou chargés depuis `/config/www/` avec File Studio. Le scanner parcourt également les sous-dossiers, notamment `/config/www/community/` (accessible dans Home Assistant sous `/local/community/`). Il recherche les jeux d’icônes JavaScript compatibles lorsque le nom du fichier ou d’un dossier contient « icon », puis regroupe ceux qui utilisent le même préfixe. Il prend notamment en charge Hue, Selfh.st, BHA, Yandex, Custom Icons, KNX, Thermal Comfort et Custom Brand Icons. Les fichiers JavaScript sont analysés comme des données et ne sont jamais exécutés. Les collections importées sont enregistrées localement dans le navigateur.

Certains anciens jeux d’icônes Home Assistant exposent leurs noms via `window.customIcons` et peuvent être affichés ainsi. La nouvelle interface `window.customIconsets` ne fournit pas de mécanisme général pour lister tous les noms d’un jeu quelconque. Ces jeux ne peuvent être affichés que s’ils fournissent également une liste de noms lisible.

File Studio doit autoriser l’accès à `/config/www/`. Le plugin n’a pas besoin d’un jeton Home Assistant pour cet accès.

## Installation et code source

Ajoutez ce dépôt externe dans le gestionnaire de plugins ATLAS :

```text
https://raw.githubusercontent.com/rockbaer2007/atlas-icon-library-plugin/main/repository.json
```

ATLAS 0.1.248 ou une version ultérieure est requis, car cette version corrige l’installation des paquets externes.

Consultez le [dépôt GitHub](https://github.com/rockbaer2007/atlas-icon-library-plugin) pour le code source et les instructions de développement.

## Interface commune des plugins

Terminal 0.1.11, File Studio 0.1.53, Bibliothèque d’icônes 0.1.10 et Icon Studio 0.1.18 partagent une interface compacte en pleine largeur : choix Auto/Clair/Sombre, Plugin Hub et DE/EN/FR à droite. Les réglages existants sont conservés. File Studio permet de masquer séparément l’arborescence et la liste des fichiers ; une limite de largeur explicitement enregistrée reste respectée.

La bibliothèque recherche par défaut dans tous les jeux HA disponibles : MDI, collections enregistrées, fichiers statiques compatibles dans les chemins `/config/www/` autorisés et adaptateurs HA accessibles fournissant une liste de noms. Jeu, recherche et source sont côte à côte sur grand écran. Les jeux sans liste ou inaccessibles depuis cette fenêtre ne peuvent pas être découverts automatiquement. Un clic copie le code complet. Une méthode de secours est prévue en HTTP local ; si le navigateur bloque les deux méthodes, le code sélectionné peut être copié manuellement.

## Confirmation de copie à partir de 0.1.11

Après un clic réussi, seul le code copié, par exemple `mdi:pool`, apparaît en gras et en jaune doré. Le thème clair utilise une teinte ambre plus sombre pour le contraste. Le reste du message et la méthode de copie de secours sont conservés.
