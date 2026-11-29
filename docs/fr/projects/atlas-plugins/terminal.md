---
title: ATLAS Terminal
description: Terminal web ATLAS avec couleurs ANSI, SSH facultatif, thèmes Oh My Posh et police Nerd Font servie par le serveur.
---
# ATLAS Terminal

**HA 2026.11, 05/11/2026 :** l’interface de Terminal 0.1.10 a été chargée sur le [système de test ARM (Pi 5)](/fr/collection/test-systems#testsystem-arm). L’utilisateur confirme ensuite : **ATLAS Terminal fonctionne.** Cette confirmation utilisateur complète le test du terminal initialement incomplet. Toutes les cibles SSH et tous les thèmes Oh My Posh n’ont pas été vérifiés séparément.

[Périmètre, résultats et problèmes ouverts](/fr/collection/ha-2026-11-compatibility).

ATLAS Terminal est un dépôt de plugin indépendant qui fournit un terminal web authentifié. Il propose les couleurs ANSI, une taille de police réglable, des thèmes Oh My Posh sélectionnables et une connexion SSH facultative vers une cible configurée côté serveur.

L’interface est disponible en allemand, en anglais et en français. Le choix de langue est enregistré dans le navigateur et peut être transmis dans l’URL avec le paramètre `language`.

## Dépôt et installation

- GitHub : [rockbaer2007/atlas-terminal-plugin](https://github.com/rockbaer2007/atlas-terminal-plugin)
- Page d'installation : [Ajouter ATLAS Terminal](https://rockbaer2007.github.io/atlas-terminal-plugin/install.html)
- Manifeste du dépôt : [repository.json](https://raw.githubusercontent.com/rockbaer2007/atlas-terminal-plugin/main/repository.json)
- Version du plugin : `0.1.10`

Dans l'Administration ATLAS, ouvrez **Plugins → Ajouter un dépôt**, choisissez **Plugin** et saisissez l'URL du manifeste. Vérifiez le dépôt, puis installez le paquet du plugin. L'hôte ATLAS doit fournir un backend Terminal compatible.

## Fonctionnalités

- terminal web avec couleurs ANSI
- taille de police réglable localement
- thèmes Oh My Posh sélectionnables pour les sessions Bash locales
- la police Nerd Font Meslo LGM est servie par Home Assistant ; aucune installation locale n'est nécessaire sur les clients
- cible SSH facultative avec hôte, utilisateur, clé et fichier `known_hosts` configurés côté serveur
- vérification de la clé d'hôte maintenue ; le navigateur ne peut pas choisir une cible SSH arbitraire
- interface versionnée séparément dans le dépôt du plugin
- paramètres du jeton repliables : ils se ferment à la connexion et se rouvrent après la déconnexion ou la fin de la session
- les sessions shell locales démarrent à la racine du système de fichiers `/` dans le conteneur ATLAS, au lieu de `/app` ; en SSH, le répertoire par défaut du serveur distant est conservé

## Installer la Nerd Font

Placez `MesloLGMNerdFontMono-Regular.ttf` et `MesloLGMNerdFontMono-Bold.ttf` dans `/config/www/fonts/` ou directement dans `/config/www/`. Home Assistant les sert sous `/local/fonts/` ou `/local/`, et le terminal charge les fichiers de police depuis ces chemins.

## Prérequis et sécurité

Le dépôt contient l'interface du plugin, mais **ce n'est ni un serveur SSH autonome ni un module complémentaire Home Assistant**. L'hôte ATLAS fournit le shell ainsi que les fonctions Supervisor et WebSocket. Depuis le plugin `0.1.10`, catalogue, paquet et manifeste déclarent l’App/runtime `>=0.1.215 <0.2.0`, l’hôte `administration-local` et Home Assistant `>=2026.8`. L’ancienne valeur `>=0.2.0-alpha.79` désignait le framework et était incorrecte dans `compatibility.atlas`. App et framework ont des identités de version distinctes.

Les descripteurs Terminal partagés existants peuvent conserver l’ancienne exigence. Sauvegardez d’abord HA et l’état partagé, puis corrigez uniquement l’erreur identifiée en vérifiant la révision actuelle. Conservez les activations, les autres exigences et toutes les autres entrées. Actualiser le dépôt ne modifie pas l’état enregistré. Les sauvegardes de restauration conservent leurs exigences ; ne les réécrivez pas sans vérification et ne contournez pas les contrôles de compatibilité. La correction ne migre ni jetons ni données du plugin. La police Meslo nécessite l’App/Add-on `0.1.214` ; le répertoire racine et les paramètres repliables du jeton nécessitent `0.1.215` ou ultérieure.

Le terminal est désactivé par défaut. Activez-le uniquement après avoir configuré sur l'hôte ATLAS un jeton d'accès aléatoire et robuste d'au moins 32 caractères sûrs pour les URL. Le shell local s'exécute avec les droits du processus ATLAS. En mode App/Add-on Home Assistant, les permissions Supervisor peuvent également autoriser des commandes `ha` d'administration. Considérez donc l'accès au terminal comme un accès administratif.

Le jeton reste dans le stockage local du navigateur et est transmis lors de la connexion via le sous-protocole WebSocket, jamais dans une URL. Les paramètres du jeton se replient à la connexion et se rouvrent après la déconnexion ou la fin de la session. Ils restent ouverts au premier chargement si aucun jeton n'est enregistré. Les scripts du même site peuvent accéder à ce stockage. Utilisez le terminal uniquement dans un profil de navigateur de confiance.

## État et licence

Le plugin est indiqué comme **expérimental**, car il nécessite un backend ATLAS compatible. Il est distribué sous licence [MIT](https://github.com/rockbaer2007/atlas-terminal-plugin/blob/main/LICENSE).

## Invite Linux standard à partir d’ATLAS App 0.1.337

Sans thème Oh My Posh sélectionné, une session locale affiche l’utilisateur réel, le nom court du conteneur ATLAS et le répertoire courant, par exemple `root@container:/opt#`. Root utilise `#`, les autres utilisateurs `$` ; le répertoire personnel apparaît sous la forme `~`. Bash actualise le chemin après un changement de répertoire. Le libellé fixe « atlas » disparaît.

Cette modification concerne l’hôte ATLAS : mettre l’App à jour vers **0.1.337** ; une mise à jour du seul plugin Terminal ne suffit pas. Le plugin reste en version **0.1.11**, l’intégration Runtime en **0.1.307**. Les jetons enregistrés, la taille de police et les autres réglages sont conservés. Les thèmes Oh My Posh sélectionnés et les systèmes SSH distants conservent leur propre invite. Le nom d’hôte désigne le conteneur ; les montages et permissions du système de fichiers ne sont pas étendus.

**Test réel le 29/11/2026 sur .193, HA 2026.11.3 (port 80)** : après vérification d’une sauvegarde complète (314,63 Mo), la mise à jour normale du paquet a installé l’App **0.1.337**. Le terminal du navigateur a affiché `root@a5967f93-atlas:/#` ; `id`, `hostname` et `pwd` ont confirmé les valeurs. Après `cd /config`, l’invite indiquait `/config#`, puis de nouveau `/#`. Un redémarrage supplémentaire de l’App et une reconnexion ont également réussi. Les réglages existants, DE/Auto, la cible locale, le thème Standard et la police de 14 px ont été conservés.

## Interface commune des plugins

Terminal 0.1.11, File Studio 0.1.53, Bibliothèque d’icônes 0.1.10 et Icon Studio 0.1.18 partagent une interface compacte en pleine largeur : choix Auto/Clair/Sombre, Plugin Hub et DE/EN/FR à droite. Les réglages existants sont conservés. File Studio permet de masquer séparément l’arborescence et la liste des fichiers ; une limite de largeur explicitement enregistrée reste respectée.

La bibliothèque recherche par défaut dans tous les jeux HA disponibles : MDI, collections enregistrées, fichiers statiques compatibles dans les chemins `/config/www/` autorisés et adaptateurs HA accessibles fournissant une liste de noms. Jeu, recherche et source sont côte à côte sur grand écran. Les jeux sans liste ou inaccessibles depuis cette fenêtre ne peuvent pas être découverts automatiquement. Un clic copie le code complet. Une méthode de secours est prévue en HTTP local ; si le navigateur bloque les deux méthodes, le code sélectionné peut être copié manuellement.
