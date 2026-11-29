---
title: ATLAS Icon Studio
description: Gérer, importer, supprimer et enregistrer des jeux d’icônes Home Assistant avec ATLAS Icon Studio.
---
# ATLAS Icon Studio

ATLAS Icon Studio est un plugin installé séparément pour créer et gérer des jeux d’icônes Home Assistant avec le préfixe `atlas:`. La version 0.1.15 prend en charge les grandes collections sans limite fixe du nombre d’icônes ; la liste affiche 24 éléments à la fois.

## Gestion des icônes

Version actuelle du plugin : **0.1.20**.

La collection est dans IndexedDB local au navigateur. Les anciennes données
sont reprises ; exporter en JSON avant de changer de navigateur ou d’adresse.

## Dessin et aperçu d’images

Une zone séparée crée des SVG en couleur avec formes, dessin libre et texte,
ordre des calques et dix étapes d’annulation/rétablissement au maximum.
Enregistrer sous exporte SVG, PNG ou WebP, avec fond transparent en option.
Les images matricielles peuvent être affichées et vectorisées en option, mais
ne deviennent pas directement des icônes `atlas:` ; le jeu HA nécessite des
chemins SVG. File Studio transmet les images prises en charge à Icon Studio sur
le même serveur ATLAS. Les téléchargements ne sont pas copiés automatiquement dans HA.

## Modifier la collection

Sélectionnez une icône dans la collection et utilisez **Supprimer l’icône**. Icon Studio sélectionne ensuite automatiquement la prochaine icône supprimable. Vous pouvez ainsi en supprimer plusieurs à la suite sans devoir en sélectionner une après chaque suppression. L’icône de référence `atlas:home` est protégée et ne peut pas être supprimée. La collection conserve toujours au moins une icône.

La recherche, la navigation au clavier et l’export portent sur toute la collection, même si seule une petite partie est affichée. Les collections peuvent être sauvegardées et restaurées au format JSON ; les conflits de noms peuvent être remplacés, ignorés ou renommés automatiquement.

## Home Assistant

Les jeux d’icônes peuvent être exportés localement sous `atlas-iconset.js` ou lus directement depuis `/config/www/atlas-iconset.js` avec File Studio. Lors de l’enregistrement, vous pouvez remplacer le fichier existant ; File Studio crée d’abord une sauvegarde. Icon Studio peut aussi créer un nouveau fichier numéroté et afficher son chemin de ressource `/local/...` à enregistrer dans Home Assistant. L’accès direct nécessite que `/config/www` soit autorisé dans File Studio.

Consultez le [README du plugin](https://github.com/rockbaer2007/atlas-icon-studio-plugin#readme) pour les détails d’installation, de formats et de chemins.

## Restauration sécurisée du plugin

Sauvegarder la collection en JSON, exporter le jeu d’icônes et enregistrer
séparément les dessins en SVG. Dans **Administration → Gestionnaire de plugins →
Icon Studio → Restaurer**, choisir une sauvegarde et vérifier version/compatibilité.
L’action d’application sauvegarde aussi le plugin actuel. Annuler le conserve.

::: info Vérification isolée du 16/10/2026
Avec ATLAS 0.1.312 : **0.1.16 → 0.1.17**, puis **0.1.17 → 0.1.16 → 0.1.17
sauvegardée**, redémarrage compris. Les douze fichiers correspondent aux paquets.
Une collection de 131 icônes et un dessin avec deux textes sont conservés dans
le même profil et à la même origine. Les nouveaux exports JSON, JavaScript et
SVG sont identiques octet par octet. Création de texte, duplication et annulation
fonctionnent. Fichiers de test, jeu existant, projet, autre plugin, corbeille et
historique sont conservés. Dépôts, données serveur et exports du navigateur ont
été sauvegardés avant les changements. **Pi 5 et Proxmox n’ont été ni interrogés
ni modifiés pendant cet essai isolé.** Les migrations de format restent distinctes.
:::

::: info Vérification sur Pi 5 et Proxmox le 16/10/2026
Après sauvegardes HA locales, copies de fichiers sur PC et exports du navigateur,
l’administration a validé **0.1.16 → 0.1.17 → 0.1.16 d’origine → 0.1.17**.
Les douze fichiers du paquet correspondent ; paramètres, fichiers existants,
six plugins actifs, projet, corbeille et historique sont conservés. ATLAS 0.1.312
et HA 2026.10.1 ne nécessitent aucun redémarrage. Les deux systèmes terminent
avec Icon Studio 0.1.17. Si un aperçu de mise à jour périmé est refusé après une
restauration, recharger l’administration puis sélectionner à nouveau la mise à jour.
Accès direct et HA Ingress vérifiés sur chaque hôte : trois icônes de référence
et un brouillon vide par contexte. Le JSON de collection reste identique octet
par octet et le brouillon est inchangé après rechargement. Création de texte et
annulation fonctionnent. Les grandes collections et dessins remplis ont été
vérifiés dans l’essai isolé.
:::

Restaurer le paquet ne restaure pas les données supprimées du navigateur.
IndexedDB et le brouillon local dépendent du profil et de l’origine (protocole,
hôte et port). Une sauvegarde HA/serveur ne contient pas ces données. Depuis
0.1.20, le JSON inclut graphiques et brouillons ; le JavaScript contient seulement
les icônes monochromes à chemins. L’historique d’annulation n’est pas inclus.
Formes et nom du fichier courant persistent localement ; outils, recherche et
historique d’annulation/rétablissement appartiennent à la session.

## Interface commune des plugins

Terminal 0.1.11, File Studio 0.1.53, Bibliothèque d’icônes 0.1.10 et Icon Studio 0.1.18 partagent une interface compacte en pleine largeur : choix Auto/Clair/Sombre, Plugin Hub et DE/EN/FR à droite. Les réglages existants sont conservés. File Studio permet de masquer séparément l’arborescence et la liste des fichiers ; une limite de largeur explicitement enregistrée reste respectée.

La bibliothèque recherche par défaut dans tous les jeux HA disponibles : MDI, collections enregistrées, fichiers statiques compatibles dans les chemins `/config/www/` autorisés et adaptateurs HA accessibles fournissant une liste de noms. Jeu, recherche et source sont côte à côte sur grand écran. Les jeux sans liste ou inaccessibles depuis cette fenêtre ne peuvent pas être découverts automatiquement. Un clic copie le code complet. Une méthode de secours est prévue en HTTP local ; si le navigateur bloque les deux méthodes, le code sélectionné peut être copié manuellement.

## Grille de points et alignement à partir de 0.1.19

La grille de points et l’alignement sur la grille peuvent être activés séparément. L’espacement peut être de 4, 8, 16, 32 ou 64 unités SVG. Le dessin et le déplacement respectent cet alignement ; les rectangles et ellipses disposent de quatre poignées, les lignes de deux poignées d’extrémité.

La surface de dessin propose 1× et 2×, soit 512×512 ou 1024×1024 pixels à un zoom de 100 %. Le zoom supplémentaire reste disponible. Les coordonnées SVG et l’export restent à 512×512 ; la grille et les poignées ne sont pas exportées. La surface défile si l’écran est trop petit.

L’affichage de la grille, l’alignement, l’espacement, la taille et le zoom sont enregistrés séparément des dessins et collections dans le navigateur. Les données existantes sont conservées. Dessin, déplacement, redimensionnement, affichage 2× et restauration des options après rechargement ont été vérifiés sur `.193` ; le dessin de test a été annulé.

## Échanges entre collection et dessin à partir de 0.1.20

**Ouvrir dans l’éditeur de dessin** charge l’entrée sélectionnée dans la zone inférieure. Le dessin ouvert est d’abord conservé dans **Brouillons enregistrés**. **Ajouter à la collection** demande un nom libre ; **Appliquer les modifications** met à jour l’entrée chargée. **Nouvelle icône** dans la zone de dessin démarre un brouillon et conserve le précédent. Sélection, miniature et aperçu sont immédiatement actualisés.

La collection distingue les icônes monochromes à chemins `atlas:` et les **graphiques SVG** en couleur. Les graphiques conservent couleurs et contours et s’utilisent comme fichiers SVG ; le chemin `/local/atlas-icons/svg/NAME.svg` suppose d’y copier le fichier exporté. Transformer une icône existante en graphique demande une confirmation explicite ; la référence `home` reste protégée. L’export du jeu HA et l’enregistrement du fichier JavaScript incluent uniquement les icônes monochromes et demandent confirmation avant d’exclure les graphiques d’une collection mixte.

L’import SVG accepte chemins et courbes, groupes simples, rectangles, cercles, ellipses, lignes, polylignes, polygones et transformations numériques. Les primitives externes deviennent des chemins déplaçables ; il ne s’agit pas d’un éditeur général de nœuds. Couleurs et contours sont conservés. CSS complexe, dégradés, filtres, rectangles arrondis et texte externe avec transformation arbitraire sont refusés avec une explication ; convertir ce texte en chemins si nécessaire. Aucun code SVG importé n’est exécuté.

Les SVG exportés par l’éditeur incluent des données de formes validées et modifiables. Leur réimport conserve rectangles, ellipses, lignes, dessin libre et texte natifs avec leurs propriétés. **Sauvegarder la collection** crée un JSON de schéma 2 avec icônes, graphiques, brouillon courant et brouillons enregistrés. Le schéma 1 reste lisible. Les brouillons importés rejoignent la liste sans remplacer automatiquement le dessin courant. L’historique d’annulation reste propre à la session. Les données du navigateur dépendent du profil, protocole, hôte et port ; une sauvegarde HA seule ne les contient pas.

Sélection/aperçu, ouverture, ajout, changement de couleur, application, rechargement, import réel de fichier SVG et restauration JSON complète ont été vérifiés sur `.193`. Les quatre icônes initiales sont inchangées et le dessin initial a été restauré exactement. Les exemples `ugso-exchange-test` et `ugso-svg-import-test` restent disponibles. Une sauvegarde complète et des sauvegardes locales du code et de la collection ont été réalisées avant l’essai.

## Retour utilisateur en production du 29 novembre 2026

Après installation de la mise à jour, l’utilisateur signale un essai pratique jusqu’ici réussi sur son système de production : tout semble fonctionner correctement. Ce retour complète les vérifications fonctionnelles documentées sur `.193`.
