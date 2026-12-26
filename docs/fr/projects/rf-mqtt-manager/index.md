---
title: RF MQTT Manager
description: Sonoff RF Bridge 433 / Tasmota · MQTT · Home Assistant · 0.1.3
---

# UGSo RF MQTT Manager

[DE](/projects/rf-mqtt-manager/) · [EN](/en/projects/rf-mqtt-manager/) · [FR](/fr/projects/rf-mqtt-manager/)

Intégration locale Home Assistant pour apprendre des codes radio provenant de
plusieurs sources MQTT. Version **0.1.3**, Home Assistant **2026.12 ou ultérieur**.
Réception uniquement.

**Testé avec une Sonoff RF Bridge 433 équipée du firmware Tasmota.**

[Version et ZIP](https://github.com/rockbaer2007/ha-rf-mqtt-manager/releases/latest) ·
[Documentation](https://opensource.ugso-software.de/fr/projects/rf-mqtt-manager/) ·
[Deuxième domaine](https://ugso-opensource.net/fr/projects/rf-mqtt-manager/)

## Fonctions

- Jusqu’à 20 sources MQTT indépendantes avec sujet, chemin du code et chemin facultatif de l’horodatage configurables. Exemple : `tele/rf_bridge/RESULT`, `RfReceived.Data`, `Time`.
- Ajouter les sources dans le panneau administrateur **RF MQTT Manager** du menu latéral. Chaque source possède sa propre entrée de configuration HA ; toutes utilisent la connexion MQTT existante de HA.
- Apprentissage pendant 60 secondes ; au maximum 100 messages récents conservés temporairement en mémoire. Affectation explicite des codes à un appareil ; plusieurs codes peuvent correspondre au même appareil.
- La source, le sujet concret et le code identifient la réception. Des codes identiques provenant de sources différentes restent séparés.
- Trois entités natives par appareil : capteur binaire d’impulsion, événement d’appui et image.
- Impulsion par défaut : 0,5 seconde après le dernier paquet correspondant. Chaque nouveau paquet relance le délai.
- Capteur binaire de mouvement séparé en option, avec `device_class: motion`. L’activer dans l’éditeur de l’appareil. Retour au repos après 10 secondes sans paquet correspondant, réglable de 0,5 à 3600 secondes. Les temporisations de mouvement et d’impulsion sont indépendantes.
- Anti-rebond des événements : 0,15 seconde de silence radio par défaut ; zéro produit un événement par paquet. Chaque paquet correspondant prolonge le mouvement, même lorsque l’anti-rebond regroupe les événements.
- Une nouvelle réception du même code avec le même horodatage de l’émetteur reste valide. L’heure de réception et l’anti-rebond déterminent les événements.
- Les messages MQTT conservés ne déclenchent pas les entités. Impulsion et mouvement démarrent au repos.
- Galerie partagée avec aperçus : PNG/JPEG/WebP, 2 Mo maximum par image. Une empreinte du contenu évite les doublons identiques octet par octet. Réutilisation des images ; suppression interdite tant qu’une image est affectée à un appareil.
- Entités image natives et authentifiées de HA ; aucun répertoire public de téléversement ni requête d’image externe.
- Les identifiants basés sur UUID sont conservés lors des modifications. Les entités MQTT et automatisations existantes ne sont pas modifiées.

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

## Limites et dépannage

La version 0.1.3 traite les boutons et le mouvement facultatif. Les contacts de
fenêtre à état persistant, les états de sabotage, le décodage des protocoles radio
et l’émission radio ne sont pas inclus. Un paquet perdu ne peut pas être reconstitué.
Des images recadrées ou compressées différemment peuvent avoir des empreintes
différentes malgré une apparence similaire.

Limites : 20 sources, 256 appareils, 30 images / environ 12 Mo d’images. Les appareils
et la galerie utilisent HA Store et font partie d’une sauvegarde de configuration.
En l’absence de réception, vérifier le sujet MQTT exact et le chemin JSON avec
l’écouteur MQTT de HA. Les messages conservés sont volontairement ignorés. Le
panneau nécessite un compte administrateur ; consulter les erreurs dans le journal HA.

## Validation et développement

L’utilisateur a confirmé le test réel Sonoff/Tasmota. Des tests natifs sur HA Core
2026.12.3 ont aussi vérifié l’isolation des sources, les messages conservés, les
images et la stabilité des identifiants. Les tests MQTT synthétiques ont mesuré
environ 0,501 seconde par impulsion ; deux paquets espacés de 2,361 secondes ont
maintenu le mouvement pendant 12,362 secondes, jusqu’à 10,001 secondes après le
dernier paquet. Les objets temporaires ont été supprimés ; aucune commande émise.

35 tests locaux déterministes réussis. Les interfaces HA sont simulées dans les
tests unitaires ; les tests natifs complètent la vérification. Codes, sujets,
photos et sauvegardes privés ne sont pas publiés.

```sh
python -m pip install Pillow voluptuous
python -m unittest discover -s tests -v
node --check custom_components/ugso_rf_manager/panel.js
python scripts/package.py
```

