---
title: RF MQTT Manager
description: Sonoff RF Bridge 433 / Tasmota · MQTT · Home Assistant · 0.1.7
---

# UGSo RF MQTT Manager

[DE](/projects/rf-mqtt-manager/) · [EN](/en/projects/rf-mqtt-manager/) · [FR](/fr/projects/rf-mqtt-manager/)

Intégration locale Home Assistant pour apprendre des codes radio provenant de
plusieurs sources MQTT. Version **0.1.7**, Home Assistant **2026.12 ou ultérieur**.
Réception uniquement.

**Testé avec une Sonoff RF Bridge 433 équipée du firmware Tasmota.**

[Version et ZIP](https://github.com/rockbaer2007/ha-rf-mqtt-manager/releases/latest) ·
[Documentation](https://opensource.ugso-software.de/fr/projects/rf-mqtt-manager/) ·
[Deuxième domaine](https://ugso-opensource.net/fr/projects/rf-mqtt-manager/)

## Fonctions

- Jusqu’à 20 sources MQTT indépendantes avec sujet, chemin du code et chemin facultatif de l’horodatage configurables. Exemple : `tele/rf_bridge/RESULT`, `RfReceived.Data`, `Time`.
- Ajouter les sources dans le panneau administrateur **RF MQTT Manager** du menu latéral. Chaque source possède sa propre entrée de configuration HA ; toutes utilisent la connexion MQTT existante de HA.
- Durée d’apprentissage par source : 1–600 secondes (60 par défaut). Le mode manuel fonctionne jusqu’à l’arrêt, au maximum 10 minutes ; le temps restant est affiché. Désactivé après redémarrage. Au maximum 100 messages en mémoire. Affectation explicite des codes ; plusieurs codes par appareil possibles.
- La source, le sujet concret et le code identifient la réception. Les codes identiques de sources différentes restent séparés par défaut ; les récepteurs supplémentaires doivent être sélectionnés explicitement.
- Trois entités natives par appareil de type bouton : capteur binaire d’impulsion, événement d’appui et image.
- Impulsion par défaut : 0,5 seconde après le dernier paquet correspondant. Chaque nouveau paquet relance le délai.
- Capteur binaire de mouvement séparé en option, avec `device_class: motion`. L’activer dans l’éditeur de l’appareil. Retour au repos après 10 secondes sans paquet correspondant, réglable de 0,5 à 3600 secondes. Les temporisations de mouvement et d’impulsion sont indépendantes.
- Anti-rebond des événements : 0,15 seconde de silence radio par défaut ; zéro produit un événement par paquet. Chaque paquet correspondant prolonge le mouvement, même lorsque l’anti-rebond regroupe les événements.
- Une nouvelle réception du même code avec le même horodatage de l’émetteur reste valide. L’heure de réception et l’anti-rebond déterminent les événements.
- Les messages MQTT conservés ne déclenchent pas les entités. Impulsion et mouvement démarrent au repos.
- Galerie partagée avec aperçus : PNG/JPEG/WebP, 2 Mo maximum par image. Une empreinte du contenu évite les doublons identiques octet par octet. Réutilisation des images ; suppression interdite tant qu’une image est affectée à un appareil.
- Entités image natives et authentifiées de HA ; aucun répertoire public de téléversement ni requête d’image externe.
- Les identifiants basés sur UUID sont conservés lors des modifications. Les entités MQTT et automatisations existantes ne sont pas modifiées.

## Captures d’écran

Ces captures ont été fournies pour publication et montrent l’interface allemande
de 0.1.7. Noms, sujets et codes radio appartiennent à la configuration illustrée ;
utiliser ses propres valeurs. Une source MQTT préparée ne prouve pas la réception radio.

### Sources MQTT

Quatre sources configurées avec des sujets distincts, chacune affichant une durée
d’apprentissage de 120 secondes, un démarrage manuel limité à 10 minutes et un arrêt.

[![Quatre sources MQTT avec durée d’apprentissage et démarrage manuel](/images/rf-mqtt-manager/mqtt-sources.png)](/images/rf-mqtt-manager/mqtt-sources.png)

### Vue des appareils

Détecteurs de mouvement et contacts de fenêtre/porte avec images, codes,
affectation ouvert/fermé et récepteurs supplémentaires explicitement sélectionnés.

[![Vue des détecteurs, contacts et récepteurs multiples](/images/rf-mqtt-manager/devices.png)](/images/rf-mqtt-manager/devices.png)

### Apprentissage et galerie d’images

Zone de sélection d’apprentissage avec reprise groupée (sans entrée reçue ici) et images réutilisables.
L’apprentissage est désactivé dans cette vue ; les images utilisées sont protégées
contre la suppression. Cliquer sur une image pour l’ouvrir en taille réelle.

[![Sélection d’apprentissage et galerie d’images partagée](/images/rf-mqtt-manager/learning-and-gallery.png)](/images/rf-mqtt-manager/learning-and-gallery.png)

## Installation et mises à jour

Sauvegarder Home Assistant. Télécharger le ZIP de la version et copier son dossier
`custom_components/ugso_rf_manager` vers `/config/custom_components/ugso_rf_manager`.
Le ZIP contient déjà le préfixe `custom_components` : extraire dans `/config`, sans
créer un second dossier `custom_components` imbriqué. Redémarrer HA Core une fois.

Dans **Paramètres → Appareils et services → Ajouter une intégration**, rechercher
**UGSo RF MQTT Manager**. Configurer la première source, puis les autres sources et
appareils dans le panneau latéral. L’intégration MQTT de HA doit fonctionner ; aucun
second courtier ni identifiant de connexion supplémentaire n’est nécessaire.

Autre possibilité : ajouter ce dépôt comme dépôt personnalisé dans HACS, catégorie
**Intégration**, puis le télécharger. La publication ne signifie pas une inclusion
dans le catalogue HACS par défaut.

Lors d’une mise à jour, remplacer uniquement le dossier du programme. Ne pas
supprimer puis recréer l’intégration, les appareils ou les entrées du registre HA :
les paramètres, UUID et identifiants d’entités sont ainsi conservés. Stocker les
sauvegardes en dehors de `custom_components`.

## Apprentissage et automatisations

Choisir une source, démarrer l’apprentissage et actionner l’émetteur radio. Créer
un appareil à partir du code reçu, puis choisir une image existante ou en importer
une. Pour un détecteur, activer le mouvement et régler le délai de retour au repos.

Utiliser le capteur d’impulsion pour un bref signal actif/inactif, l’événement natif
pour les appuis ou le capteur de mouvement dans les automatisations HA. Employer
l’identifiant réellement attribué par HA. Les automatisations existantes ne sont
pas réaffectées automatiquement. Aucune commande radio ou de pilotage n’est émise.

## Contacts ouvert/fermé depuis 0.1.4

1. Démarrer l’apprentissage sur la bonne source, puis ouvrir et fermer le contact.
2. Cocher les deux codes distincts. Les répétitions apparaissent une seule fois par
   source, sujet et code ; la sélection est conservée pendant l’actualisation automatique.
3. Choisir **Auswahl übernehmen** (reprendre la sélection), attribuer **Code für OFFEN**
   (ouvert) et **Code für GESCHLOSSEN** (fermé), un nom, le type porte/fenêtre et une image facultative de la galerie.
4. Vérifier les deux attributions avec l’émetteur, puis enregistrer.

Un code seul peut toujours créer un bouton. Les deux codes doivent appartenir à
la même source et au même sujet concret. L’ordre de réception ne détermine pas
leur sens : vérifier explicitement les codes d’ouverture et de fermeture.

Le contact possède un capteur binaire natif unique de `device_class` porte/fenêtre :
`on` signifie ouvert et `off` fermé. Aucun retour automatique au repos, ni entité
d’impulsion ou d’appui supplémentaire pour ce contact. Son entité image native
reste disponible comme fonction séparée. Avant la première réception, l’état est
inconnu. Au redémarrage normal, HA restaure le dernier état connu si l’attribution
des codes reste identique. Ce n’est pas une nouvelle lecture physique : les paquets
perdus et les changements pendant l’arrêt de HA ne sont pas détectés. Modifier
l’attribution ouvert/fermé remet l’état à inconnu jusqu’au prochain paquet.

Les appareils individuels existants peuvent conserver les mêmes codes. Ils ne sont
ni supprimés ni convertis ; leurs identifiants restent inchangés. Un second contact
utilisant des codes communs de la même source et du même sujet est refusé. Réaffecter
explicitement les automatisations si nécessaire.

## Réception par plusieurs sources depuis 0.1.5

Activer **Über mehrere Quellen empfangen** dans l’éditeur de l’appareil. Cocher
explicitement les sources supplémentaires et indiquer le **sujet concret de l’appareil**
pour chacune. Les codes doivent désigner le même émetteur physique. Cette option couvre
les boutons, détecteurs de mouvement et contacts ouvert/fermé, en conservant le nom,
l’UUID de l’appareil et les identifiants d’entités.

L’option est désactivée par défaut. Les nouvelles sources ne sont jamais ajoutées
automatiquement. La source principale possède toujours les entités HA et doit rester
chargée, même lorsqu’un récepteur supplémentaire fournit les paquets. Une source non
sélectionnée ou un autre sujet ne peut pas déclencher l’appareil.

La **fenêtre de dédoublonnage** est réglable par appareil de **0 à 10 secondes**.
Sans valeur enregistrée, le défaut reste 0,5 seconde ; 0 désactive le filtre.
Pour un retard de 1–1,8 seconde entre récepteurs, **2,5 secondes** est un point de départ utile.
Un code identique reçu par différents récepteurs sélectionnés dans cette fenêtre
est traité comme une réception en double. L’événement d’appui ne se
produit qu’une fois, même avec un anti-rebond d’événement nul. Les copies prolongent
uniquement les temporisations d’impulsion/mouvement encore actives. Une temporisation
terminée reste arrêtée : aucune seconde impulsion due à une copie tardive. Les contacts n’appliquent pas
ces copies : une copie d’ouverture retardée ne rouvre pas un contact déjà fermé dans ce délai.

Le délai utilise l’heure de réception, pas l’horodatage de l’émetteur à la seconde.
Les nouveaux appuis du même récepteur suivent l’anti-rebond habituel. Des appuis identiques
très rapides via des récepteurs alternés dans la fenêtre configurée peuvent être regroupés ; au-delà,
une copie tardive ne peut pas être distinguée avec certitude d’un nouvel appui. Désactiver
l’option retire uniquement les récepteurs supplémentaires, sans supprimer d’appareil ni d’entité.

## Limites et dépannage

Cette version traite les boutons, le mouvement facultatif et les contacts ouvert/fermé.
Les états de sabotage, le décodage des protocoles radio
et l’émission radio ne sont pas inclus. Un paquet perdu ne peut pas être reconstitué.
Des images recadrées ou compressées différemment peuvent avoir des empreintes
différentes malgré une apparence similaire.

Limites : 20 sources, 256 appareils, 30 images / environ 12 Mo d’images. Les appareils
et la galerie utilisent HA Store et font partie d’une sauvegarde de configuration.
En l’absence de réception, vérifier le sujet MQTT exact et le chemin JSON avec
l’écouteur MQTT de HA. Les messages conservés sont volontairement ignorés. Le
panneau nécessite un compte administrateur ; consulter les erreurs dans le journal HA.

## Validation et développement

0.1.7 : **65 tests Python et les tests Node du panneau** réussis. Les nouvelles
régressions vérifient qu’une copie retardée ne réactive pas une impulsion ou un
mouvement déjà terminé. Les temporisations encore actives restent prolongées.

0.1.6 : **62 tests Python et les tests Node du panneau** réussis. Une copie retardée
de 1,867 seconde a été filtrée avec une fenêtre de 2,5 secondes ; une copie d’ouverture
retardée a laissé le contact fermé. Arrêt automatique d’un apprentissage court et
mode manuel avec 600 secondes restantes puis arrêt vérifiés. La limite de 10 minutes
est aussi testée avec une horloge contrôlée. [Validation](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

0.1.5 : **53 tests Python et les tests Node du panneau** réussis. Deux sources MQTT
isolées ont été testées avec un même appareil : réception en double reconnue,
contact ouvert par le second récepteur et fermé par le premier. Sélection et état
conservés après rechargement. Les appareils existants restent séparés sans sélection explicite.
Aucune émission RF ; objets temporaires supprimés. [Validation](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

0.1.4 : **44 tests Python et des tests de régression du panneau** réussis. Vérification
native sur HA Core 2026.12.3 : cases à cocher, dialogue d’attribution, ouvert/fermé,
types porte/fenêtre, état initial inconnu et restauration lors du rechargement de la
source de test. Source et contact temporaires supprimés ensuite. Les 17 identifiants
existants et les données des appareils/images sont conservés. Une ancienne alerte de
connexion disparaît après une connexion API réussie. [Rapport de validation](https://github.com/rockbaer2007/ha-rf-mqtt-manager/blob/main/VALIDATION.md).

L’utilisateur a confirmé le test réel Sonoff/Tasmota. Des tests natifs sur HA Core
2026.12.3 ont aussi vérifié l’isolation des sources, les messages conservés, les
images et la stabilité des identifiants. Les tests MQTT synthétiques ont mesuré
environ 0,501 seconde par impulsion ; deux paquets espacés de 2,361 secondes ont
maintenu le mouvement pendant 12,362 secondes, jusqu’à 10,001 secondes après le
dernier paquet. Les objets temporaires ont été supprimés ; aucune commande émise.

35 tests locaux déterministes réussis. Les interfaces HA sont simulées dans les
tests unitaires ; les tests natifs complètent la vérification. Les codes, sujets,
photos et sauvegardes non explicitement autorisés pour publication ne sont pas publiés.

```sh
python -m pip install Pillow voluptuous
python -m unittest discover -s tests -v
node --check custom_components/ugso_rf_manager/panel.js
node tests/panel.test.cjs
python scripts/package.py
```

