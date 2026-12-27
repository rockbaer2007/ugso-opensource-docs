---
title: "Distributeur MQTT : script Keller pour ioBroker"
description: "Zigbee2MQTT · ioBroker · Keller 1.1.2 · MQTT"
---

# Zigbee2MQTT Keller – exemple ioBroker 1.1.2

[DE](/projects/mqtt-distributor/) · [EN](/en/projects/mqtt-distributor/) · [FR](/fr/projects/mqtt-distributor/)

Ce script autonome fonctionne dans l’adaptateur JavaScript d’ioBroker, pas sur le distributeur MQTT. Il utilise **MQTT Broker/Client** (`mqtt.0`), les messages Zigbee2MQTT d’origine et les métadonnées `zigbee2mqtt-keller/bridge/devices`. L’adaptateur distinct `mqtt-client.0` et la découverte HA ne sont pas nécessaires. L’installateur du distributeur n’installe ni ne démarre cet exemple dans ioBroker.

Exemple pour le distributeur MQTT UGSo : séparation JSON, rôles, unités et voie de commande MQTT commune. Script autonome 1.1.2 ; broker/installateur toujours en 0.1.5.

[GitHub](https://github.com/rockbaer2007/ugso-mqtt-distributor/tree/main/examples/zigbee2mqtt-keller) · [JavaScript 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.js) · [ZIP 1.1.2](/downloads/mqtt-distributor/zigbee2mqtt-keller-1.1.2.zip) · [Domain 1](https://opensource.ugso-software.de/fr/projects/mqtt-distributor/) · [Domain 2](https://ugso-opensource.net/fr/projects/mqtt-distributor/)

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

