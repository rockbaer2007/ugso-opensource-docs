---
title: "Distributeur MQTT : paramètres et exemple ioBroker"
description: "Distributeur MQTT 0.1.7 · export/import · destinations indépendantes · Keller 1.1.2"
---

# Distributeur MQTT 0.1.7 et exemple ioBroker 1.1.2

[DE](/projects/mqtt-distributor/) · [EN](/en/projects/mqtt-distributor/) · [FR](/fr/projects/mqtt-distributor/)

Ce script autonome fonctionne dans l’adaptateur JavaScript d’ioBroker, pas sur le distributeur MQTT. Il utilise **MQTT Broker/Client** (`mqtt.0`), les messages Zigbee2MQTT d’origine et les métadonnées `zigbee2mqtt-keller/bridge/devices`. L’adaptateur distinct `mqtt-client.0` et la découverte HA ne sont pas nécessaires. L’installateur du distributeur n’installe ni ne démarre cet exemple dans ioBroker.

Exemple pour le distributeur MQTT UGSo : séparation JSON, rôles, unités et voie de commande MQTT commune. Le script Keller autonome reste inchangé en 1.1.2 ; le broker/installateur est en 0.1.7.

[GitHub](https://github.com/rockbaer2007/ugso-mqtt-distributor/tree/main/examples/zigbee2mqtt-keller) · [JavaScript 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.js) · [ZIP 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.zip) · [Domain 1](https://opensource.ugso-software.de/fr/projects/mqtt-distributor/) · [Domain 2](https://ugso-opensource.net/fr/projects/mqtt-distributor/)

## Distributeur 0.1.7 : connexions indépendantes et paramètres

[Installateur et ZIP 0.1.7](https://github.com/rockbaer2007/ugso-mqtt-distributor/releases/tag/v0.1.7) · [Rapport de test](https://github.com/rockbaer2007/ugso-mqtt-distributor/blob/main/docs/TESTBERICHT.md)

Les modifications d’utilisateurs rechargent le fichier de mots de passe sans redémarrer le broker central. Une désactivation, une suppression ou un changement de mot de passe déconnecte uniquement les clients identifiés par les journaux d’authentification actuels et les connexions TCP. Si l’identification est incomplète ou si le noyau ne permet pas cette déconnexion, la modification est annulée. Chaque destination MQTT possède son propre service ; une modification ne concerne que cette destination. Seul un changement du port MQTT central redémarre le broker. L’installation de cette nouvelle architecture redémarre les services une fois.

L’option **Limiter le retour Zigbee aux commandes** protège les états actuels contre les anciens messages d’un broker destinataire. Pour les filtres de base complets comme `zigbee2mqtt/#`, `zigbee_garten/#` ou `z2m/#`, les états vont vers la destination ; seuls `/set`, `/get` et `/bridge/request/...` reviennent. Les noms d’appareils contenant des barres obliques sont pris en charge. Les autres plages de données restent bidirectionnelles. La configuration de découverte HA va uniquement vers la destination ; seul un nouveau message d’état de découverte non conservé peut revenir. Les commandes Zigbee conservées sont ignorées à la reconnexion ; envoyer les nouvelles commandes sans Retain.

Dans **Sauvegarde, export et import**, **Exporter les paramètres** télécharge un fichier JSON contenant les paramètres du serveur, les utilisateurs, les identifiants des destinations et les associations de découverte avec leurs ID. **Ce fichier contient des mots de passe de destination non chiffrés et des empreintes de mots de passe. Le conserver en lieu sûr et ne pas le publier.** Les mesures MQTT, la persistance du broker et les identifiants d’état internes sont exclus.

Pour importer, sélectionner le fichier, choisir **Vérifier l’import**, lire l’aperçu puis **Appliquer l’import**. Une sauvegarde est créée avant toute modification. Les mêmes noms d’utilisateurs et ID de destination/découverte sont mis à jour ; les autres entrées existantes sont conservées. L’IP locale et la limite réseau restent inchangées. Un ID d’installation de découverte différent est refusé si des valeurs existent déjà. Les mesures locales existantes sont préservées ; réimporter un export inchangé ne redémarre aucune connexion. Toute modification de configuration exige un nouvel aperçu. L’export ne remplace pas une sauvegarde complète du Pi. L’interface Web actuelle utilise des libellés de boutons en allemand.

0.1.7 corrige aussi la perte de messages conservés lorsque la file d’envoi Paho est pleine. Un tampon FIFO distinct réessaie l’envoi tandis que les callbacks réseau restent libres. Chaque sens est limité à 4096 messages et 16 MiB. En cas de surcharge, seul le service de destination concerné est reconstruit. Le nouveau test de charge transmet les 120 valeurs conservées malgré une file Paho de deux places et un seul paquet non acquitté à la fois. L’échec a d’abord été reproduit avec 0.1.6. Les tests Linux utilisent les paquets de la distribution et aussi Paho 2.1.0, comme Debian Trixie.

État des tests : tests locaux et Linux isolés réussis, notamment MQTT 5/3.1.1, filtrage du retour, redémarrage indépendant des destinations, déconnexion ciblée d’utilisateurs et import sans redémarrage. 0.1.7 est installé sur le Pi ; les 95 vérifications Python ainsi que l’export, l’aperçu et l’import inchangé ont réussi. Un utilisateur temporaire de test a été désactivé de façon ciblée, puis supprimé. Les six connexions TCP existantes et les deux destinations sont restées connectées ; les paramètres et ID des destinations sont inchangés. Après la mise à jour, les 532 entités HA vérifiées étaient à nouveau disponibles sans nouvelle annonce manuelle HA-online. Des changements automatiques dans HA et de nouveaux horodatages dans les quatre plages de données ioBroker ont été observés passivement. Les valeurs facultatives déjà inconnues n’ont pas reçu d’état artificiel. Il s’agit d’un contrôle court, pas d’un résultat de longue durée pour chaque capteur. Aucun appareil n’a été commandé ; aucune mesure privée n’est publiée.

## Mise en place

Sauvegarder le script existant, les définitions et les états. Conserver les paramètres CONFIG, les identifiants et la racine existants lors d’une mise à jour. Ne supprimer aucun point. Adapter `MQTT_INSTANCE`, `BASE_TOPIC` et `ROOT` ; valeurs par défaut : `mqtt.0`, `zigbee2mqtt-keller`, `0_userdata.0.zigbee2mqtt_keller`. Les objets sources doivent conserver le topic d’origine dans `native.topic`.

**Avant de démarrer, choisir `MODE: 'preview'` et `ENABLE_COMMANDS: false`. Le fichier inchangé contient les paramètres de fonctionnement `apply` / `true`.** L’aperçu ne fait que journaliser : aucune création d’objet et aucune commande. Ne lancer qu’une seule version du script. Après vérification, `apply` permet de créer et d’actualiser les points ; laisser les commandes désactivées tant que leur utilisation n’est pas voulue explicitement. Le script ne modifie ni les accès au broker ni les autorisations de l’adaptateur.

## Valeurs et commandes

Un point par propriété : `ROOT.devices.<appareil encodé>.values.<propriété>`. Les interrupteurs commandables sont `boolean` / `switch` ; ON/OFF devient true/false. Aucun point `.set.*` distinct. L’encodage des espaces, traits de soulignement et points évite les collisions ; le nom MQTT d’origine reste inchangé.

Seule une nouvelle écriture explicite et valide avec `ack=false` peut publier sur le topic d’origine suivi de `/set`, sans retain. Un rapport MQTT plus récent confirme avec `ack=true`. Sans confirmation après 30 secondes, une erreur de qualité est signalée ; aucune répétition automatique. Démarrage, réception et aperçu n’envoient aucune commande. Les anciennes écritures ne sont pas rejouées.

## Rôles, unités et conservation

Les `exposes` numériques Zigbee2MQTT fournissent les rôles et unités compatibles : puissance `value.power` / W ; énergie, y compris les totaux journaliers/mensuels, `value.energy` / kWh ; tension/courant `value.voltage` / V et `value.current` / A ; température `value.temperature` / °C ; humidité `value.humidity` / % ; batterie `value.battery` / % ; qualité de liaison `value` / lqi ; fréquence, pression et éclairement `value.frequency`, `value.pressure`, `value.brightness`, par exemple Hz, hPa, lx. Les autres unités prises en charge sont conservées sans conversion. Les limites numériques modifiables restent `level`.

Les métadonnées absentes ne sont pas devinées. Leur arrivée tardive complète les points génériques appartenant au script à partir du dernier rapport MQTT reçu. Avant toute adaptation d’une définition, l’objet et l’état précédents sont sauvegardés puis relus dans `ROOT_helper.backup`. Noms personnalisés, rôles significatifs, unités existantes, configuration supplémentaire et ACL sont conservés. Les objets étrangers sont refusés. Seul l’ancien format `mixed` précisément reconnu est réparé ; aucun changement de type inconnu n’est imposé. Les réparations exigent l’autorisation `setObject` déjà configurée dans l’adaptateur JavaScript ; le script ne l’active pas.

## Vérification du 27 décembre 2026

Vérifié avec l’adaptateur JavaScript ioBroker 10.8.0 et MQTT Broker/Client : 14 tests locaux réussis ; quatre points d’interrupteur correctement définis en `boolean` / `switch`. L’observation passive a confirmé de nouveaux rapports de trois sources et quatre valeurs cibles modifiées. Les 91 définitions finales, rôles, unités et identifiants sont restés inchangés. La réception réelle a également créé cinq points pour un nouveau capteur. Aucune commande pendant les tests. Il ne s’agit pas d’une garantie de longue durée pour chaque capteur ; aucune mesure privée n’est publiée.

Vérifications hors ligne :

```bash
node --check zigbee2mqtt-keller-json.js
node --test test.cjs
```
