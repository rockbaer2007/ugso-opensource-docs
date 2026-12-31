import { defineConfig, type HeadConfig } from 'vitepress'
import { atlasLocaleTargets } from './atlas-locales'
import { reorganizeNavigation } from './navigation'
import { markEditorLifecycle } from './project-lifecycle'

const siteBaseUrl = 'https://opensource.ugso-software.de'

function canonicalHref(relativePath = 'index.md') {
  const cleanPath = relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')

  const pagePath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`
  return new URL(pagePath, siteBaseUrl).href
}

const sourceNavDe = [
  { text: 'Startseite', link: '/' },
  { text: 'EEP', items: [
    { text: 'Übersicht', link: '/eep/' },
    { text: 'INI Edit Translate 2026', link: '/eep/ini-edit-translate-2026/' },
    { text: 'Projektduplicator 2026', link: '/eep/projektduplicator-2026/' }
  ] },
  {
    text: 'Sammlung',
    items: [
      { text: 'Übersicht', link: '/sammlung/' },
      { text: 'HA Empfehlungen', link: '/sammlung/ha-empfehlungen' },
      { text: 'HA Cards', link: '/sammlung/ha-cards' },
      { text: 'HA Dashboard', link: '/sammlung/ha-dashboard' },
      { text: 'Dashboard Layout Card V2', link: '/sammlung/dashboard-layout-card-v2/' },
      { text: 'HA Integrationen', link: '/sammlung/ha-integrationen' },
      { text: 'HA Blueprints', link: '/sammlung/ha-blueprints' },
      { text: 'HA Tools', link: '/sammlung/ha-tools' },
      { text: 'HA Apps', link: '/sammlung/ha-apps' },
      { text: 'HACS Dokus', link: '/sammlung/hacs-dokus' },
      { text: 'Weitere Beispiele', link: '/sammlung/weitere-beispiele' },
      { text: 'UIX Doku (separat)', link: '/projects/uix/' }
    ]
  },
  {
    text: 'Blog',
    items: [
      { text: 'Blog-Übersicht', link: '/blog/' },
      { text: 'Code-Snippets', link: '/blog/snippets/' },
      { text: 'Blockly / JavaScript (ioBroker)', link: '/blog/snippets/iobroker-blockly' },
      { text: 'Neuer Beitrag', link: '/blog/beitragsvorlage' }
    ]
  },
  { text: 'ATLAS', link: '/projects/atlas/' },
  { text: 'ATLAS Plugins', link: '/projects/atlas-plugins/' },
  { text: 'UGSo HA Apps', link: '/projects-mqtt/' },
  { text: 'Logic Studio', link: '/projects/logic-studio/' },
        { text: 'Grafik Visual Studio', link: '/projects/grafik-visual-studio/' },
  { text: 'Paketkatalog', link: 'https://visualstudio.ugso-software.de/?lang=de' },
  { text: 'UGSo Software', link: 'https://www.ugso-software.de/' },
  { text: 'GitHub', link: 'https://github.com/rockbaer2007' }
]

const sourceNavEn = [
  { text: 'Home', link: '/en/' },
  { text: 'EEP', items: [
    { text: 'Overview', link: '/en/eep/' },
    { text: 'INI Edit Translate 2026', link: '/en/eep/ini-edit-translate-2026/' },
    { text: 'Projektduplicator 2026', link: '/en/eep/projektduplicator-2026/' }
  ] },
  {
    text: 'Collection',
    items: [
      { text: 'Overview', link: '/en/collection/' },
      { text: 'HA Recommendations', link: '/en/collection/ha-recommendations' },
      { text: 'HA Cards', link: '/en/collection/ha-cards' },
      { text: 'HA Dashboard', link: '/en/collection/ha-dashboard' },
      { text: 'Dashboard Layout Card V2', link: '/en/collection/dashboard-layout-card-v2/' },
      { text: 'HA Integrations', link: '/en/collection/ha-integrations' },
      { text: 'HA Blueprints', link: '/en/collection/ha-blueprints' },
      { text: 'HA Tools', link: '/en/collection/ha-tools' },
      { text: 'HA Apps', link: '/en/collection/ha-apps' },
      { text: 'HACS Docs', link: '/en/collection/hacs-docs' },
      { text: 'Interesting Examples', link: '/en/collection/interesting-examples' },
      { text: 'UIX Docs (separate)', link: 'https://uix.lf.technology/', target: '_blank', rel: 'noopener noreferrer' }
    ]
  },
  {
    text: 'Blog',
    items: [
      { text: 'Blog Overview', link: '/en/blog/' },
      { text: 'Code Snippets', link: '/en/blog/snippets/' },
      { text: 'Blockly / JavaScript (ioBroker)', link: '/en/blog/snippets/iobroker-blockly' },
      { text: 'New Post Template', link: '/en/blog/post-template' }
    ]
  },
  { text: 'ATLAS', link: '/en/projects/atlas/' },
  { text: 'ATLAS Plugins', link: '/en/projects/atlas-plugins/' },
  { text: 'UGSo HA Apps', link: '/en/projects-mqtt/' },
  { text: 'Logic Studio', link: '/en/projects/logic-studio/' },
        { text: 'Grafik Visual Studio', link: '/en/projects/grafik-visual-studio/' },
  { text: 'Package catalog', link: 'https://visualstudio.ugso-software.de/?lang=en' },
  { text: 'UGSo Software', link: 'https://www.ugso-software.de/' },
  { text: 'GitHub', link: 'https://github.com/rockbaer2007' }
]


const sourceNavFr = [
  { text: 'Accueil', link: '/fr/' },
  { text: 'EEP', items: [
    { text: 'Vue d’ensemble', link: '/fr/eep/' },
    { text: 'INI Edit Translate 2026', link: '/fr/eep/ini-edit-translate-2026/' },
    { text: 'Projektduplicator 2026', link: '/fr/eep/projektduplicator-2026/' }
  ] },
  {
    text: 'Collection',
    items: [
      { text: 'Vue d’ensemble', link: '/fr/collection/' },
      { text: 'Recommandations HA', link: '/fr/collection/ha-recommendations' },
      { text: 'HA Cards', link: '/fr/collection/ha-cards' },
      { text: 'HA Dashboard', link: '/fr/collection/ha-dashboard' },
      { text: 'Dashboard Layout Card V2', link: '/fr/collection/dashboard-layout-card-v2/' },
      { text: 'Intégrations HA', link: '/fr/collection/ha-integrations' },
      { text: 'HA Blueprints', link: '/fr/collection/ha-blueprints' },
      { text: 'HA Tools', link: '/fr/collection/ha-tools' },
      { text: 'HA Apps', link: '/fr/collection/ha-apps' },
      { text: 'Docs HACS', link: '/fr/collection/hacs-docs' },
      { text: 'Exemples intéressants', link: '/fr/collection/interesting-examples' },
      { text: 'UIX Docs', link: '/fr/projects/uix/' }
    ]
  },
  {
    text: 'Blog',
    items: [
      { text: 'Vue d’ensemble', link: '/fr/blog/' },
      { text: 'Extraits de code', link: '/fr/blog/snippets/' },
      { text: 'Blockly / JavaScript (ioBroker)', link: '/fr/blog/snippets/iobroker-blockly' },
      { text: 'Modèle d’article', link: '/fr/blog/post-template' }
    ]
  },
  { text: 'ATLAS', link: '/fr/projects/atlas/' },
  { text: 'ATLAS Plugins', link: '/fr/projects/atlas-plugins/' },
  { text: 'Projets MQTT', link: '/fr/projects-mqtt/' },
  { text: 'Catalogue de paquets', link: 'https://visualstudio.ugso-software.de/?lang=fr' },
  { text: 'GitHub', link: 'https://github.com/rockbaer2007' }
]

const sidebarDe = {
  '/projects/mqtt-distributor/': [{text:'MQTT-Verteiler',items:[{text:'Keller-Skript 1.1.2 für ioBroker',link:'/projects/mqtt-distributor/'}]}],
  '/projects/rf-mqtt-manager/': [{text:'RF MQTT Manager',items:[{text:'Installation, Bedienung und Prüfung',link:'/projects/rf-mqtt-manager/'}]}],
  '/projects/3d-printer-card/': [{text:'3D Printer Card',items:[{text:'Installation und Profile',link:'/projects/3d-printer-card/'}]}],
  '/projects/mariadb-hygiene-manager/': [{text:'UGSo MariaDB Hygiene Manager',items:[{text:'Original, Einrichtung und Prüfstand',link:'/projects/mariadb-hygiene-manager/'},{text:'UGSo HA Apps',link:'/projects-mqtt/'}]}],
  '/projects/festtags-card-editor/': [{text:'Festtags-Card-Editor',items:[{text:'Einrichtung und Chrome-Test',link:'/projects/festtags-card-editor/'},{text:'UGSo HA Apps',link:'/projects-mqtt/'}]}],
  '/projects/usb-extender/': [{ text: 'USB Extender', items: [
    { text: 'Überblick und Bilder', link: '/projects/usb-extender/' },
    { text: 'Geräte und Unterstützung', link: '/projects/usb-extender/#hardware' },
    { text: 'Installation', link: '/projects/usb-extender/#installation' },
    { text: 'Einrichten und Anlernen', link: '/projects/usb-extender/#setup' },
    { text: 'Topics und Funktionen', link: '/projects/usb-extender/#topics' },
    { text: 'Home Assistant und ioBroker', link: '/projects/usb-extender/#integration' },
    { text: 'Stream Deck und ähnliche Geräte', link: '/projects/usb-extender/#stream-deck' },
    { text: 'Betrieb und Sicherung', link: '/projects/usb-extender/#operation' },
    { text: 'Praxistest', link: '/projects/usb-extender/#tests' },
    { text: 'Hardware testen und Rückmeldung', link: '/projects/usb-extender/#feedback' }
  ] }],
  '/projects/logic-studio/': [{ text: 'Logic Studio', items: [
    { text: 'Installation und Testbericht', link: '/projects/logic-studio/' },
    { text: 'Bausteinübersicht', link: '/projects/logic-studio/block-catalog' },
    { text: 'Bedienungsanleitung', link: '/projects/logic-studio/user-guide', collapsed: false, items: [
      { text: 'Funktionsplan', link: '/projects/logic-studio/user-guide/function-plan' },
      { text: 'HA-Template-Editor', link: '/projects/logic-studio/user-guide/templates' },
      { text: 'Rules', link: '/projects/logic-studio/user-guide/rules' },
      { text: 'Blocks A', link: '/projects/logic-studio/user-guide/blocks-a' },
      { text: 'Blocks JS', link: '/projects/logic-studio/user-guide/blocks-js' },
      { text: 'JavaScript', link: '/projects/logic-studio/user-guide/javascript' },
      { text: 'TypeScript', link: '/projects/logic-studio/user-guide/typescript' },
      { text: 'HA-YAML', link: '/projects/logic-studio/user-guide/ha-yaml' },
      { text: 'Fehler melden und mitarbeiten', link: '/projects/logic-studio/user-guide/feedback' },
    ] },
    { text: 'UGSo HA Apps', link: '/projects-mqtt/' },
  ] }],
  '/eep/': [{ text: 'EEP', items: [
    { text: 'Übersicht', link: '/eep/' },
    { text: 'INI Edit Translate 2026', link: '/eep/ini-edit-translate-2026/' },
    { text: 'Projektduplicator 2026', link: '/eep/projektduplicator-2026/' }
  ] }],
  '/projects/sidebar-colors/': [{text:'Seitenleistenfarben',items:[{text:'Installation und Farbauswahl',link:'/projects/sidebar-colors/'},{text:'UGSo HA Apps',link:'/projects-mqtt/'}]}],
  '/projects/sidebar-manager/': [{text:'Sidebar Manager',items:[{text:'Installation und Bedienung',link:'/projects/sidebar-manager/'},{text:'UGSo HA Apps',link:'/projects-mqtt/'}]}],
  '/projects/automation-status-card/': [{text:'Automation Status Card',items:[{text:'Installation und Bedienung',link:'/projects/automation-status-card/'},{text:'UGSo HA Apps',link:'/projects-mqtt/'}]}],
  '/projects/dashboard-user-manager/': [{text:'Dashboard-Benutzerverwaltung',items:[{text:'Einrichtung und Bedienung',link:'/projects/dashboard-user-manager/'},{text:'UGSo HA Apps',link:'/projects-mqtt/'}]}],
  '/projects/mqtt-client/': [{ text: 'MQTT-Client', items: [{ text: 'Einrichtung und Neuerungen', link: '/projects/mqtt-client/' }, { text: 'UGSo HA Apps', link: '/projects-mqtt/' }] }],
  '/projects/callmebot/': [{ text: 'CallMeBot Whatsapp', items: [{ text: 'Einrichtung und Blockly', link: '/projects/callmebot/' }, { text: 'Blocks for HA', link: '/projects/blocks-for-ha/' }, { text: 'UGSo HA Apps', link: '/projects-mqtt/' }] }],
  '/projects/callmebot-signal/': [{ text: 'CallMeBot Signal', items: [{ text: 'Einrichtung und Blockly', link: '/projects/callmebot-signal/' }, { text: 'Blocks for HA', link: '/projects/blocks-for-ha/' }, { text: 'UGSo HA Apps', link: '/projects-mqtt/' }] }],
  '/projects/blocks-for-ha/': [{ text: 'UGSo HA Apps', items: [
    { text: 'Übersicht', link: '/projects-mqtt/' },
    { text: 'Blocks for HA', link: '/projects/blocks-for-ha/' },
    { text: 'Liste der Blocks', link: '/projects/blocks-for-ha/blocks' },
    { text: 'HA erweitert und Jinja', link: '/projects/blocks-for-ha/advanced' },
    { text: 'Systemwerte und Templates', link: '/projects/blocks-for-ha/system-template' },
    { text: 'Datum und Zeit', link: '/projects/blocks-for-ha/time' },
    { text: 'Konvertierung', link: '/projects/blocks-for-ha/conversion' },
    { text: 'Timeouts, Objekt und Logik', link: '/projects/blocks-for-ha/flow' },
    { text: 'Mathematik, Text, Listen und Schleifen', link: '/projects/blocks-for-ha/collections' },
    { text: 'Blockly-Abgleich, Farben und Funktionen', link: '/projects/blocks-for-ha/blockly-audit' },
    { text: 'Themes und Zoom', link: '/projects/blocks-for-ha/themes' },
    { text: 'Entitäten aus Home Assistant', link: '/projects/blocks-for-ha/entities' },
    { text: 'Eigene Blocks und Templates', link: '/projects/blocks-for-ha/custom-blocks' },
    { text: 'Benutzerdefinierte Blockpakete', link: '/projects/blocks-for-ha/catalog/' },
    { text: 'Grafik Visual Studio', link: '/projects/grafik-visual-studio/' }
  ] }],
  '/projects/grafik-visual-studio/': [{
    text: 'Grafik Visual Studio', collapsed: false, items: [
      { text: 'Überblick', link: '/projects/grafik-visual-studio/' },
      { text: 'Editor und Tastenkombinationen', link: '/projects/grafik-visual-studio/editor' },
      { text: 'Widget-Übersicht', link: '/projects/grafik-visual-studio/widgets' },
      { text: 'Material Design', link: '/projects/grafik-visual-studio/materialdesign' },
      { text: 'Interaktive Widgets', link: '/projects/grafik-visual-studio/interaktiv' },
      { text: 'Sprachen, HA-Quellen und Climate', link: '/projects/grafik-visual-studio/ha-quellen-climate' },
      { text: 'Geräte und Tablet', link: '/projects/grafik-visual-studio/devices-tablet' },
      { text: 'Palette und Runtime', link: '/projects/grafik-visual-studio/palette-runtime' },
      { text: 'Basic-Widgets', link: '/projects/grafik-visual-studio/basic' },
      { text: 'UGSo Industrie', link: '/projects/grafik-visual-studio/industrial' },
      { text: 'UGSo Energy', link: '/projects/grafik-visual-studio/energy' },
      { text: 'UGSo Printer', link: '/projects/grafik-visual-studio/printer' },
      { text: 'UGSo Solar', link: '/projects/grafik-visual-studio/solar' },
      { text: 'UGSo Calendar +', link: '/projects/grafik-visual-studio/calendar-plus' },
      { text: 'Zeichnen: Überblick', link: '/projects/grafik-visual-studio/zeichnen' },
      { text: 'SVG-Line', link: '/projects/grafik-visual-studio/svg-line' },
      { text: 'SVG LineBox', link: '/projects/grafik-visual-studio/svg-linebox' },
      { text: 'SVG LineBox Math', link: '/projects/grafik-visual-studio/svg-linebox-math' },
      { text: 'Datenfluss: Werte und Konverter', link: '/projects/grafik-visual-studio/datenfluss' },
      { text: 'Widget-Paket-Schnittstelle', link: '/projects/grafik-visual-studio/widget-pakete' },
      { text: 'Tool-Paket-Schnittstelle', link: '/projects/grafik-visual-studio/tool-pakete' },
      { text: 'Packer für Pakete', link: '/projects/grafik-visual-studio/packer' }
    ]
  }, {
    items: [{ text: 'Bildergalerie', link: '/projects/grafik-visual-studio/bildergalerie' }]
  }],
  '/sammlung/flex-table-card/': [
    {
      text: 'flex-table-card',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/sammlung/flex-table-card/' },
        { text: 'Installation', link: '/sammlung/flex-table-card/installation' },
        { text: 'Grundlagen', link: '/sammlung/flex-table-card/grundlagen' },
        { text: 'Datenquellen', link: '/sammlung/flex-table-card/datenquellen' },
        { text: 'Sortierung', link: '/sammlung/flex-table-card/sortierung' },
        { text: 'Formatierung', link: '/sammlung/flex-table-card/formatierung' },
        { text: 'CSS', link: '/sammlung/flex-table-card/css' },
        { text: 'Header und Footer', link: '/sammlung/flex-table-card/header-footer' },
        { text: 'Externe Daten', link: '/sammlung/flex-table-card/externe-daten' },
        { text: 'Aktionen', link: '/sammlung/flex-table-card/aktionen' },
        { text: 'Paketlisten-Beispiel', link: '/sammlung/flex-table-card/paketliste' },
        { text: 'Beispiele aus Forum', link: '/sammlung/flex-table-card/beispiele-aus-forum' },
        { text: 'Referenz', link: '/sammlung/flex-table-card/referenz' }
      ]
    }
  ],

  '/sammlung/calendar-card-pro/': [
    {
      text: 'Calendar Card Pro',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/sammlung/calendar-card-pro/' },
        { text: 'Installation', link: '/sammlung/calendar-card-pro/installation' },
        { text: 'Nutzung', link: '/sammlung/calendar-card-pro/nutzung' },
        { text: 'Features', link: '/sammlung/calendar-card-pro/features' },
        { text: 'Konfiguration', link: '/sammlung/calendar-card-pro/konfiguration' },
        { text: 'Beispiele', link: '/sammlung/calendar-card-pro/beispiele' },
        { text: 'Entwicklung', link: '/sammlung/calendar-card-pro/entwicklung' },
        { text: 'Lizenz & Stand', link: '/sammlung/calendar-card-pro/lizenz-und-stand' }
      ]
    }
  ],

  '/sammlung/mushroom/': [
    {
      text: 'Mushroom',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/sammlung/mushroom/' },
        { text: 'Installation', link: '/sammlung/mushroom/installation' },
        { text: 'Nutzung', link: '/sammlung/mushroom/nutzung' },
        { text: 'Karten', link: '/sammlung/mushroom/karten' },
        { text: 'Beispiele', link: '/sammlung/mushroom/beispiele' },
        { text: 'Entwicklung', link: '/sammlung/mushroom/entwicklung' },
        { text: 'Fehlersuche', link: '/sammlung/mushroom/fehlersuche' },
        { text: 'Lizenz & Stand', link: '/sammlung/mushroom/lizenz-und-stand' }
      ]
    }
  ],

  '/sammlung/zendure-ha/': [
    {
      text: 'Zendure HA',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/sammlung/zendure-ha/' },
        { text: 'Installation', link: '/sammlung/zendure-ha/installation' },
        { text: 'Lokales MQTT', link: '/sammlung/zendure-ha/lokales-mqtt' },
        { text: 'Fuse Group', link: '/sammlung/zendure-ha/fuse-group' },
        { text: 'Zendure Manager', link: '/sammlung/zendure-ha/manager' },
        { text: 'Entitäten', link: '/sammlung/zendure-ha/entitaeten' },
        { text: 'Fehlersuche', link: '/sammlung/zendure-ha/fehlersuche' }
      ]
    }
  ],

  '/sammlung/ha-automation-exporter/': [
    {
      text: 'HA Tools',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/sammlung/ha-tools' },
        { text: 'Automation Exporter', link: '/sammlung/ha-automation-exporter/' }
      ]
    }
  ],

  '/sammlung/dashboard-layout-card-v2/': [
    {
      text: 'Dashboard Layout Card V2',
      items: [
        { text: 'Übersicht', link: '/sammlung/dashboard-layout-card-v2/' }
      ]
    }
  ],

  '/sammlung/': [
    {
      text: 'Sammlung',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/sammlung/' },
        { text: 'HA Empfehlungen', link: '/sammlung/ha-empfehlungen' },
        { text: 'HA Cards', link: '/sammlung/ha-cards' },
        { text: 'HA Dashboard', link: '/sammlung/ha-dashboard' },
        { text: 'Dashboard Layout Card V2', link: '/sammlung/dashboard-layout-card-v2/' },
        { text: 'HA Integrationen', link: '/sammlung/ha-integrationen' },
        { text: 'HA Blueprints', link: '/sammlung/ha-blueprints' },
        { text: 'HA Tools', link: '/sammlung/ha-tools' },
        { text: 'HA Apps', link: '/sammlung/ha-apps' },
        { text: 'HACS Dokus', link: '/sammlung/hacs-dokus' },
        { text: 'Weitere Beispiele', link: '/sammlung/weitere-beispiele' }
      ]
    }
  ],

  '/projects-diverse/': [
    {
      text: 'Diverse Projekte',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects-diverse/' },
        { text: 'Ultimate Timer', link: '/projects/ultimate-timer/' }
      ]
    }
  ],

  '/projects-mqtt/': [
    {
      text: 'UGSo HA Apps',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects-mqtt/' },
        { text: 'Festtags-Card-Editor', link: '/projects/festtags-card-editor/' },
        { text: 'UGSo MariaDB Hygiene Manager', link: '/projects/mariadb-hygiene-manager/' },
        { text: 'Dashboard-Benutzerverwaltung', link: '/projects/dashboard-user-manager/' },
        { text: 'Seitenleistenfarben', link: '/projects/sidebar-colors/' },
        { text: 'Sidebar Manager', link: '/projects/sidebar-manager/' },
        { text: 'Automation Status Card', link: '/projects/automation-status-card/' },
        { text: 'MQTT-Client', link: '/projects/mqtt-client/' },
        { text: 'Blocks for HA', link: '/projects/blocks-for-ha/' },
        { text: 'Logic Studio', link: '/projects/logic-studio/' },
        { text: 'Grafik Visual Studio', link: '/projects/grafik-visual-studio/' },
        { text: 'CallMeBot Whatsapp', link: '/projects/callmebot/' },
        { text: 'CallMeBot Signal', link: '/projects/callmebot-signal/' },
        { text: 'FRITZ!Box to MQTT', link: '/projects/fritzbox-to-mqtt/' },
        { text: 'Heizöl to MQTT', link: '/projects/heizoel-to-mqtt/' },
        { text: 'Parcel to MQTT', link: '/projects/parcel-to-mqtt/' }
      ]
    }
  ],

  '/blog/': [
    {
      text: 'Blog',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/blog/' },
        { text: 'Code-Snippets', link: '/blog/snippets/' },
        { text: 'Beitragsvorlage', link: '/blog/beitragsvorlage' }
      ]
    },
    {
      text: 'Beiträge',
      collapsed: false,
      items: [
        { text: 'HADash v0.9.4 Preview', link: '/blog/posts/hadash-preview' },
        { text: 'ATLAS Runtime Foundation', link: '/blog/posts/atlas-runtime-foundation' }
      ]
    },
    {
      text: 'Code-Beispiele',
      collapsed: false,
      items: [
        { text: 'Home Assistant YAML', link: '/blog/snippets/home-assistant-yaml' },
        { text: 'JavaScript', link: '/blog/snippets/javascript' },
        { text: 'Blockly / JavaScript (ioBroker)', link: '/blog/snippets/iobroker-blockly' },
        { text: 'Lovelace & Bubble-Card', link: '/blog/snippets/lovelace' }
      ]
    }
  ],

  '/projects/hadash/': [
    {
      text: 'HADash',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/hadash/' },
        { text: 'Erste Schritte', link: '/projects/hadash/erste-schritte' },
        { text: 'Dashboard einlesen', link: '/projects/hadash/dashboard-einlesen' },
        { text: 'Ansicht exportieren', link: '/projects/hadash/ansicht-exportieren' },
        { text: 'Backups und JSON', link: '/projects/hadash/backups-und-json' },
        { text: 'Portable Nutzung', link: '/projects/hadash/portable-nutzung' }
      ]
    }
  ],

  '/projects/ultimate-timer/': [
    {
      text: 'Ultimate Timer',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/ultimate-timer/' },
        { text: 'Installation', link: '/projects/ultimate-timer/installation' },
        { text: 'Konfiguration', link: '/projects/ultimate-timer/konfiguration' },
        { text: 'Funktionsweise', link: '/projects/ultimate-timer/funktionsweise' },
        { text: 'Beispiele', link: '/projects/ultimate-timer/beispiele' }
      ]
    }
  ],

  '/projects/fritzbox-to-mqtt/': [
    {
      text: 'FRITZ!Box to MQTT',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/fritzbox-to-mqtt/' },
        { text: 'Installation', link: '/projects/fritzbox-to-mqtt/installation' },
        { text: 'Konfiguration', link: '/projects/fritzbox-to-mqtt/konfiguration' },
        { text: 'Entitäten', link: '/projects/fritzbox-to-mqtt/entitaeten' },
        { text: 'Fehlersuche', link: '/projects/fritzbox-to-mqtt/fehlersuche' }
      ]
    }
  ],

  '/projects/heizoel-to-mqtt/': [
    {
      text: 'Heizöl to MQTT',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/heizoel-to-mqtt/' },
        { text: 'Installation', link: '/projects/heizoel-to-mqtt/installation' },
        { text: 'Konfiguration', link: '/projects/heizoel-to-mqtt/konfiguration' },
        { text: 'Entitäten', link: '/projects/heizoel-to-mqtt/entitaeten' }
      ]
    }
  ],

  '/projects/atlas/': [
    {
      text: 'ATLAS',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/atlas/' },
        { text: 'Architektur', link: '/projects/atlas/uebersicht' },
        { text: 'Entwicklungsstand', link: '/projects/atlas/entwicklungsstand' },
        { text: 'Home Assistant', link: '/projects/atlas/homeassistant' },
        { text: 'Linux/systemd', link: '/projects/atlas/linux' },
          { text: 'HA-Frontend / HACS', link: '/projects/atlas/frontend' },
        { text: 'Card Editor', link: '/projects/atlas/card-editor' },
        { text: 'Plugin-Dokumentation', link: '/projects/atlas/plugins' }
      ]
    }
  ],

  '/projects/atlas-plugins/': [
    {
      text: 'ATLAS Plugins',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/atlas-plugins/' },
        { text: 'Geprüfte Plugins', link: '/projects/atlas-plugins/gepruefte-plugins' },
        { text: 'Repository-Format', link: '/projects/atlas-plugins/repository-format' },
        { text: 'Plugin-Vorlage', link: '/projects/atlas-plugins/plugin-template' },
        { text: 'Plugin-Entwicklung', link: '/projects/atlas-plugins/developers/' },
        { text: 'Home Assistant Card Editor', link: '/projects/atlas-plugins/homeassistant-card-editor' },
        { text: 'ATLAS File Studio', link: '/projects/atlas-plugins/file-studio' },
        { text: 'ATLAS Icon Studio', link: '/projects/atlas-plugins/icon-studio' },
        { text: 'ATLAS Icon Bibliothek', link: '/projects/atlas-plugins/icon-library' },
        { text: 'ATLAS Terminal', link: '/projects/atlas-plugins/terminal' },
        { text: 'Automation Extractor', link: '/projects/atlas-plugins/automation-extractor' },
        { text: 'Demo-Repository', link: '/projects/atlas-plugins/demo-repository' }
      ]
    }
  ],
  '/projects/atlas-plugins/developers/': [
    {
      text: 'Plugin-Entwicklung',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/atlas-plugins/developers/' },
        { text: 'Manifest und Fähigkeiten', link: '/projects/atlas-plugins/developers/manifest' },
        { text: 'Runtime und Lebenszyklus', link: '/projects/atlas-plugins/developers/runtime' },
        { text: 'Bauen und veröffentlichen', link: '/projects/atlas-plugins/developers/publishing' },
        { text: 'Versionen und Kompatibilität', link: '/projects/atlas-plugins/developers/compatibility' },
        { text: 'Plugin-Vorlage', link: '/projects/atlas-plugins/plugin-template' },
        { text: 'Repository-Format', link: '/projects/atlas-plugins/repository-format' }
      ]
    }
  ],

  '/projects/uix/': [
    {
      text: 'UIX Deutsch',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/uix/' },
        { text: 'Schnellstart', link: '/projects/uix/quick-start' },
        { text: 'FAQ', link: '/projects/uix/faq' },
        { text: 'Übersetzungsstatus', link: '/projects/uix/translation-status' },
        { text: 'Dokumentationslizenz', link: '/projects/uix/license' },
        { text: 'Mitwirken', link: '/projects/uix/contributing' }
      ]
    },
    {
      text: 'UIX Styling',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/uix/using/' },
        { text: 'Karten', link: '/projects/uix/using/cards' },
        { text: 'Entitäten', link: '/projects/uix/using/entities' },
        { text: 'Icons', link: '/projects/uix/using/icons' },
        { text: 'Bilder', link: '/projects/uix/using/images' },
        { text: 'Abschnitte', link: '/projects/uix/using/section-backgrounds' },
        { text: 'Ansichten', link: '/projects/uix/using/view-backgrounds' },
        { text: 'Custom Panels', link: '/projects/uix/using/custom-panels' },
        { text: 'App- und Ingress-Panels', link: '/projects/uix/using/apps' },
        { text: 'Templates', link: '/projects/uix/using/templates' },
        { text: 'Themes', link: '/projects/uix/using/themes' },
        { text: 'Weitere Optionen', link: '/projects/uix/using/other' }
      ]
    },
    {
      text: 'UIX Broker',
      collapsed: true,
      items: [
        { text: 'Übersicht', link: '/projects/uix/broker/' },
        { text: 'Broker', link: '/projects/uix/broker/broker' },
        { text: 'Realms', link: '/projects/uix/broker/realms' },
        { text: 'Interaction Anchors', link: '/projects/uix/broker/interaction-anchors' },
        { text: 'Rules', link: '/projects/uix/broker/rules' },
        { text: 'Directives', link: '/projects/uix/broker/directives' },
        { text: 'Examples', link: '/projects/uix/broker/examples' }
      ]
    },
    {
      text: 'UIX Forge',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/uix/forge/' },
        { text: 'Forge-Referenz', link: '/projects/uix/forge/forge' },
        { text: 'Foundries', link: '/projects/uix/forge/foundries' },
        { text: 'Sparks', link: '/projects/uix/forge/sparks/' },
        { text: 'Configuration', link: '/projects/uix/forge/sparks/config' },
        { text: 'Entities', link: '/projects/uix/forge/sparks/entities' },
        { text: 'Home Summary', link: '/projects/uix/forge/sparks/home-summary' },
        { text: 'Alert (10.1.0-beta.0)', link: '/projects/uix/forge/sparks/alert' },
        { text: 'Tooltip', link: '/projects/uix/forge/sparks/tooltip' },
        { text: 'Button', link: '/projects/uix/forge/sparks/button' },
        { text: 'Attribute', link: '/projects/uix/forge/sparks/attribute' },
        { text: 'Event', link: '/projects/uix/forge/sparks/event' },
        { text: 'Grid', link: '/projects/uix/forge/sparks/grid' },
        { text: 'Map', link: '/projects/uix/forge/sparks/map' },
        { text: 'Lock', link: '/projects/uix/forge/sparks/lock' },
        { text: 'More-info', link: '/projects/uix/forge/sparks/more-info' },
        { text: 'Formular', link: '/projects/uix/forge/sparks/form' },
        { text: 'Overlay Icon', link: '/projects/uix/forge/sparks/overlay-icon' },
        { text: 'Background', link: '/projects/uix/forge/sparks/background' },
        { text: 'Theme', link: '/projects/uix/forge/sparks/theme' },
        { text: 'Tile Icon', link: '/projects/uix/forge/sparks/tile-icon' },
        { text: 'State Badge', link: '/projects/uix/forge/sparks/state-badge' },
        { text: 'Badge', link: '/projects/uix/forge/sparks/badge' },
        { text: 'Search', link: '/projects/uix/forge/sparks/search' }
      ]
    },
    {
      text: 'Konzepte & Hilfe',
      collapsed: false,
      items: [
        { text: 'Konzepte', link: '/projects/uix/concepts/' },
        { text: 'DOM-Konzept', link: '/projects/uix/concepts/dom' },
        { text: 'Anwendung', link: '/projects/uix/concepts/application' },
        { text: 'UIX-Kontexte', link: '/projects/uix/concepts/context' },
        { text: 'Debugging', link: '/projects/uix/debugging/' },
        { text: 'Karten debuggen', link: '/projects/uix/debugging/cards' },
        { text: 'Templates debuggen', link: '/projects/uix/debugging/templates' },
        { text: 'Cache-Probleme', link: '/projects/uix/debugging/cache' }
      ]
    },
    {
      text: 'Extras & Entwickler',
      collapsed: true,
      items: [
        { text: 'Extras', link: '/projects/uix/extras/' },
        { text: 'UIX Actions', link: '/projects/uix/extras/uix-actions' },
        { text: 'Seitenleisten-Verknüpfungen', link: '/projects/uix/extras/custom-sidebar-panels' },
        { text: 'Frontend State Throttling', link: '/projects/uix/extras/frontend-states-throttling' },
        { text: 'Dialog Styling Delay', link: '/projects/uix/extras/dialog-styling-delay' },
        { text: 'Hash-Template-Variablen', link: '/projects/uix/extras/hash-template-variable-updates' },
        { text: 'Icon-Styling deaktivieren', link: '/projects/uix/extras/disable-icon-styling' },
        { text: 'Entity-Picture-Override', link: '/projects/uix/extras/disable-entity-picture-image-override' },
        { text: 'Always patch ha-card', link: '/projects/uix/extras/always-patch-ha-card' },
        { text: 'Frame-Panels stylen', link: '/projects/uix/extras/style-frame-panels' },
        { text: 'Entwickler', link: '/projects/uix/developers/' },
        { text: 'Karten entwickeln', link: '/projects/uix/developers/cards' },
        { text: 'Themes entwickeln', link: '/projects/uix/developers/themes' }
      ]
    }
  ],

  '/projects/': [
    {
      text: 'C# Projekte',
      collapsed: false,
      items: [
        { text: 'Übersicht', link: '/projects/' },
        { text: 'HADash', link: '/projects/hadash/' }
      ]
    }
  ]
}

const sidebarEn = {
  '/en/projects/mqtt-distributor/': [{text:'MQTT Distributor',items:[{text:'Keller script 1.1.2 for ioBroker',link:'/en/projects/mqtt-distributor/'}]}],
  '/en/projects/rf-mqtt-manager/': [{text:'RF MQTT Manager',items:[{text:'Installation, use and validation',link:'/en/projects/rf-mqtt-manager/'}]}],
  '/en/projects/3d-printer-card/': [{text:'3D Printer Card',items:[{text:'Installation and profiles',link:'/en/projects/3d-printer-card/'}]}],
  '/en/projects/mariadb-hygiene-manager/': [{text:'UGSo MariaDB Hygiene Manager',items:[{text:'Original, setup and verification',link:'/en/projects/mariadb-hygiene-manager/'},{text:'UGSo HA Apps',link:'/en/projects-mqtt/'}]}],
  '/en/projects/festtags-card-editor/': [{text:'Festtags-Card-Editor',items:[{text:'Setup and Chrome test',link:'/en/projects/festtags-card-editor/'},{text:'UGSo HA Apps',link:'/en/projects-mqtt/'}]}],
  '/en/projects/usb-extender/': [{ text: 'USB Extender', items: [
    { text: 'Overview and screenshots', link: '/en/projects/usb-extender/' },
    { text: 'Devices and support', link: '/en/projects/usb-extender/#hardware' },
    { text: 'Installation', link: '/en/projects/usb-extender/#installation' },
    { text: 'Setup and learning', link: '/en/projects/usb-extender/#setup' },
    { text: 'Topics and functions', link: '/en/projects/usb-extender/#topics' },
    { text: 'Home Assistant and ioBroker', link: '/en/projects/usb-extender/#integration' },
    { text: 'Stream Deck and similar devices', link: '/en/projects/usb-extender/#stream-deck' },
    { text: 'Operation and backups', link: '/en/projects/usb-extender/#operation' },
    { text: 'Practical test', link: '/en/projects/usb-extender/#tests' },
    { text: 'Hardware testing and feedback', link: '/en/projects/usb-extender/#feedback' }
  ] }],
  '/en/projects/logic-studio/': [{ text: 'Logic Studio', items: [
    { text: 'Installation and test report', link: '/en/projects/logic-studio/' },
    { text: 'Block catalog', link: '/en/projects/logic-studio/block-catalog' },
    { text: 'User guide', link: '/en/projects/logic-studio/user-guide', collapsed: false, items: [
      { text: 'Function plan', link: '/en/projects/logic-studio/user-guide/function-plan' },
      { text: 'HA template editor', link: '/en/projects/logic-studio/user-guide/templates' },
      { text: 'Rules', link: '/en/projects/logic-studio/user-guide/rules' },
      { text: 'Blocks A', link: '/en/projects/logic-studio/user-guide/blocks-a' },
      { text: 'Blocks JS', link: '/en/projects/logic-studio/user-guide/blocks-js' },
      { text: 'JavaScript', link: '/en/projects/logic-studio/user-guide/javascript' },
      { text: 'TypeScript', link: '/en/projects/logic-studio/user-guide/typescript' },
      { text: 'HA-YAML', link: '/en/projects/logic-studio/user-guide/ha-yaml' },
      { text: 'Report issues and contribute', link: '/en/projects/logic-studio/user-guide/feedback' },
    ] },
    { text: 'UGSo HA Apps', link: '/en/projects-mqtt/' },
  ] }],
  '/en/eep/': [{ text: 'EEP', items: [
    { text: 'Overview', link: '/en/eep/' },
    { text: 'INI Edit Translate 2026', link: '/en/eep/ini-edit-translate-2026/' },
    { text: 'Projektduplicator 2026', link: '/en/eep/projektduplicator-2026/' }
  ] }],
  '/en/projects/sidebar-colors/': [{text:'Sidebar Colors',items:[{text:'Installation and colors',link:'/en/projects/sidebar-colors/'},{text:'UGSo HA Apps',link:'/en/projects-mqtt/'}]}],
  '/en/projects/sidebar-manager/': [{text:'Sidebar Manager',items:[{text:'Installation and use',link:'/en/projects/sidebar-manager/'},{text:'UGSo HA Apps',link:'/en/projects-mqtt/'}]}],
  '/en/projects/automation-status-card/': [{text:'Automation Status Card',items:[{text:'Installation and use',link:'/en/projects/automation-status-card/'},{text:'UGSo HA Apps',link:'/en/projects-mqtt/'}]}],
  '/en/projects/dashboard-user-manager/': [{text:'Dashboard User Manager',items:[{text:'Setup and usage',link:'/en/projects/dashboard-user-manager/'},{text:'UGSo HA Apps',link:'/en/projects-mqtt/'}]}],
  '/en/projects/mqtt-client/': [{ text: 'MQTT-Client', items: [{ text: 'Setup and updates', link: '/en/projects/mqtt-client/' }, { text: 'UGSo HA Apps', link: '/en/projects-mqtt/' }] }],
  '/en/projects/callmebot/': [{ text: 'CallMeBot Whatsapp', items: [{ text: 'Setup and Blockly', link: '/en/projects/callmebot/' }, { text: 'Blocks for HA', link: '/en/projects/blocks-for-ha/' }, { text: 'UGSo HA Apps', link: '/en/projects-mqtt/' }] }],
  '/en/projects/callmebot-signal/': [{ text: 'CallMeBot Signal', items: [{ text: 'Setup and Blockly', link: '/en/projects/callmebot-signal/' }, { text: 'Blocks for HA', link: '/en/projects/blocks-for-ha/' }, { text: 'UGSo HA Apps', link: '/en/projects-mqtt/' }] }],
  '/en/projects/blocks-for-ha/': [{ text: 'UGSo HA Apps', items: [
    { text: 'Overview', link: '/en/projects-mqtt/' },
    { text: 'Blocks for HA', link: '/en/projects/blocks-for-ha/' },
    { text: 'Block catalog', link: '/en/projects/blocks-for-ha/blocks' },
    { text: 'Extended HA and Jinja', link: '/en/projects/blocks-for-ha/advanced' },
    { text: 'System values and Templates', link: '/en/projects/blocks-for-ha/system-template' },
    { text: 'Date and time', link: '/en/projects/blocks-for-ha/time' },
    { text: 'Conversion', link: '/en/projects/blocks-for-ha/conversion' },
    { text: 'Timeouts, objects and logic', link: '/en/projects/blocks-for-ha/flow' },
    { text: 'Math, text, lists and loops', link: '/en/projects/blocks-for-ha/collections' },
    { text: 'Blockly comparison, colours and functions', link: '/en/projects/blocks-for-ha/blockly-audit' },
    { text: 'Themes and zoom', link: '/en/projects/blocks-for-ha/themes' },
    { text: 'Home Assistant entities', link: '/en/projects/blocks-for-ha/entities' },
    { text: 'Custom blocks and templates', link: '/en/projects/blocks-for-ha/custom-blocks' },
    { text: 'Custom block packages', link: '/en/projects/blocks-for-ha/catalog/' },
    { text: 'Grafik Visual Studio', link: '/en/projects/grafik-visual-studio/' }
  ] }],
  '/en/projects/grafik-visual-studio/': [{
    text: 'Grafik Visual Studio', collapsed: false, items: [
      { text: 'Overview', link: '/en/projects/grafik-visual-studio/' },
      { text: 'Editor and keyboard shortcuts', link: '/en/projects/grafik-visual-studio/editor' },
      { text: 'Widget catalog', link: '/en/projects/grafik-visual-studio/widgets' },
      { text: 'Material Design', link: '/en/projects/grafik-visual-studio/materialdesign' },
      { text: 'Interactive widgets', link: '/en/projects/grafik-visual-studio/interaktiv' },
      { text: 'Languages, HA sources and Climate', link: '/en/projects/grafik-visual-studio/ha-quellen-climate' },
      { text: 'Devices and tablets', link: '/en/projects/grafik-visual-studio/devices-tablet' },
      { text: 'Palette and runtime', link: '/en/projects/grafik-visual-studio/palette-runtime' },
      { text: 'Basic widgets', link: '/en/projects/grafik-visual-studio/basic' },
      { text: 'UGSo Industrial', link: '/en/projects/grafik-visual-studio/industrial' },
      { text: 'UGSo Energy', link: '/en/projects/grafik-visual-studio/energy' },
      { text: 'UGSo Printer', link: '/en/projects/grafik-visual-studio/printer' },
      { text: 'UGSo Solar', link: '/en/projects/grafik-visual-studio/solar' },
      { text: 'UGSo Calendar +', link: '/en/projects/grafik-visual-studio/calendar-plus' },
      { text: 'Drawing: overview', link: '/en/projects/grafik-visual-studio/zeichnen' },
      { text: 'SVG-Line', link: '/en/projects/grafik-visual-studio/svg-line' },
      { text: 'SVG LineBox', link: '/en/projects/grafik-visual-studio/svg-linebox' },
      { text: 'SVG LineBox Math', link: '/en/projects/grafik-visual-studio/svg-linebox-math' },
      { text: 'Data flow: values and converters', link: '/en/projects/grafik-visual-studio/datenfluss' },
      { text: 'Widget package interface', link: '/en/projects/grafik-visual-studio/widget-packages' },
      { text: 'Tool package interface', link: '/en/projects/grafik-visual-studio/tool-packages' },
      { text: 'Package packer', link: '/en/projects/grafik-visual-studio/packer' }
    ]
  }, {
    items: [{ text: 'Image gallery', link: '/en/projects/grafik-visual-studio/bildergalerie' }]
  }],
  '/en/collection/flex-table-card/': [
    {
      text: 'flex-table-card',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/collection/flex-table-card/' }
      ]
    }
  ],

  '/en/collection/calendar-card-pro/': [
    {
      text: 'Calendar Card Pro',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/collection/calendar-card-pro/' }
      ]
    }
  ],

  '/en/collection/mushroom/': [
    {
      text: 'Mushroom',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/collection/mushroom/' }
      ]
    }
  ],

  '/en/collection/zendure-ha/': [
    {
      text: 'Zendure HA',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/collection/zendure-ha/' }
      ]
    }
  ],

  '/en/collection/dashboard-layout-card-v2/': [
    {
      text: 'Dashboard Layout Card V2',
      items: [
        { text: 'Overview', link: '/en/collection/dashboard-layout-card-v2/' }
      ]
    }
  ],

  '/en/collection/': [
    {
      text: 'Collection',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/collection/' },
        { text: 'HA Recommendations', link: '/en/collection/ha-recommendations' },
        { text: 'HA Cards', link: '/en/collection/ha-cards' },
        { text: 'HA Dashboard', link: '/en/collection/ha-dashboard' },
        { text: 'Dashboard Layout Card V2', link: '/en/collection/dashboard-layout-card-v2/' },
        { text: 'HA Integrations', link: '/en/collection/ha-integrations' },
        { text: 'HA Blueprints', link: '/en/collection/ha-blueprints' },
        { text: 'HA Tools', link: '/en/collection/ha-tools' },
        { text: 'HA Apps', link: '/en/collection/ha-apps' },
        { text: 'HACS Docs', link: '/en/collection/hacs-docs' },
        { text: 'Interesting Examples', link: '/en/collection/interesting-examples' }
      ]
    }
  ],

  '/en/projects-diverse/': [
    {
      text: 'Misc Projects',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects-diverse/' },
        { text: 'Ultimate Timer', link: '/en/projects/ultimate-timer/' }
      ]
    }
  ],

  '/en/projects-mqtt/': [
    {
      text: 'UGSo HA Apps',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects-mqtt/' },
        { text: 'Festtags-Card-Editor', link: '/en/projects/festtags-card-editor/' },
        { text: 'UGSo MariaDB Hygiene Manager', link: '/en/projects/mariadb-hygiene-manager/' },
        { text: 'Dashboard User Manager', link: '/en/projects/dashboard-user-manager/' },
        { text: 'Sidebar Colors', link: '/en/projects/sidebar-colors/' },
        { text: 'Sidebar Manager', link: '/en/projects/sidebar-manager/' },
        { text: 'Automation Status Card', link: '/en/projects/automation-status-card/' },
        { text: 'MQTT-Client', link: '/en/projects/mqtt-client/' },
        { text: 'Blocks for HA', link: '/en/projects/blocks-for-ha/' },
        { text: 'Logic Studio', link: '/en/projects/logic-studio/' },
        { text: 'Grafik Visual Studio', link: '/en/projects/grafik-visual-studio/' },
        { text: 'CallMeBot Whatsapp', link: '/en/projects/callmebot/' },
        { text: 'CallMeBot Signal', link: '/en/projects/callmebot-signal/' },
        { text: 'FRITZ!Box to MQTT', link: '/en/projects/fritzbox-to-mqtt/' },
        { text: 'Heizöl to MQTT', link: '/en/projects/heizoel-to-mqtt/' },
        { text: 'Parcel to MQTT', link: '/en/projects/parcel-to-mqtt/' }
      ]
    }
  ],

  '/en/blog/': [
    {
      text: 'Blog',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/blog/' },
        { text: 'Code Snippets', link: '/en/blog/snippets/' },
        { text: 'Post Template', link: '/en/blog/post-template' }
      ]
    },
    {
      text: 'Posts',
      collapsed: false,
      items: [
        { text: 'HADash v0.9.4 Preview', link: '/en/blog/posts/hadash-preview' },
        { text: 'ATLAS Runtime Foundation', link: '/en/blog/posts/atlas-runtime-foundation' }
      ]
    },
    {
      text: 'Code Examples',
      collapsed: false,
      items: [
        { text: 'Home Assistant YAML', link: '/en/blog/snippets/home-assistant-yaml' },
        { text: 'JavaScript', link: '/en/blog/snippets/javascript' },
        { text: 'Blockly / JavaScript (ioBroker)', link: '/en/blog/snippets/iobroker-blockly' },
        { text: 'Lovelace & Bubble Card', link: '/en/blog/snippets/lovelace' }
      ]
    }
  ],

  '/en/projects/hadash/': [
    {
      text: 'HADash',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/hadash/' },
        { text: 'Getting Started', link: '/en/projects/hadash/getting-started' },
        { text: 'Import Dashboard', link: '/en/projects/hadash/import-dashboard' },
        { text: 'Export View', link: '/en/projects/hadash/export-view' },
        { text: 'Backups and JSON', link: '/en/projects/hadash/backups-and-json' },
        { text: 'Portable Usage', link: '/en/projects/hadash/portable-usage' }
      ]
    }
  ],

  '/en/projects/ultimate-timer/': [
    {
      text: 'Ultimate Timer',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/ultimate-timer/' },
        { text: 'Installation', link: '/en/projects/ultimate-timer/installation' },
        { text: 'Configuration', link: '/en/projects/ultimate-timer/configuration' },
        { text: 'How It Works', link: '/en/projects/ultimate-timer/how-it-works' },
        { text: 'Examples', link: '/en/projects/ultimate-timer/examples' }
      ]
    }
  ],

  '/en/projects/fritzbox-to-mqtt/': [
    {
      text: 'FRITZ!Box to MQTT',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/fritzbox-to-mqtt/' },
        { text: 'Installation', link: '/en/projects/fritzbox-to-mqtt/installation' },
        { text: 'Configuration', link: '/en/projects/fritzbox-to-mqtt/configuration' },
        { text: 'Entities', link: '/en/projects/fritzbox-to-mqtt/entities' },
        { text: 'Troubleshooting', link: '/en/projects/fritzbox-to-mqtt/troubleshooting' }
      ]
    }
  ],

  '/en/projects/heizoel-to-mqtt/': [
    {
      text: 'Heizöl to MQTT',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/heizoel-to-mqtt/' },
        { text: 'Installation', link: '/en/projects/heizoel-to-mqtt/installation' },
        { text: 'Configuration', link: '/en/projects/heizoel-to-mqtt/configuration' },
        { text: 'Entities', link: '/en/projects/heizoel-to-mqtt/entities' }
      ]
    }
  ],

  '/en/projects/atlas/': [
    {
      text: 'ATLAS',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/atlas/' },
        { text: 'Architecture', link: '/en/projects/atlas/overview' },
        { text: 'Development Status', link: '/en/projects/atlas/development-status' },
        { text: 'Home Assistant', link: '/en/projects/atlas/homeassistant' },
        { text: 'Linux/systemd', link: '/en/projects/atlas/linux' },
          { text: 'HA frontend / HACS', link: '/en/projects/atlas/frontend' },
        { text: 'Card Editor', link: '/en/projects/atlas/card-editor' },
        { text: 'Plugin Documentation', link: '/en/projects/atlas/plugins' }
      ]
    }
  ],

  '/en/projects/atlas-plugins/': [
    {
      text: 'ATLAS Plugins',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/atlas-plugins/' },
        { text: 'Verified Plugins', link: '/en/projects/atlas-plugins/verified-plugins' },
        { text: 'Repository Format', link: '/en/projects/atlas-plugins/repository-format' },
        { text: 'Plugin Template', link: '/en/projects/atlas-plugins/plugin-template' },
        { text: 'Plugin Development', link: '/en/projects/atlas-plugins/developers/' },
        { text: 'Home Assistant Card Editor', link: '/en/projects/atlas-plugins/homeassistant-card-editor' },
        { text: 'ATLAS File Studio', link: '/en/projects/atlas-plugins/file-studio' },
        { text: 'ATLAS Icon Studio', link: '/en/projects/atlas-plugins/icon-studio' },
        { text: 'ATLAS Icon Library', link: '/en/projects/atlas-plugins/icon-library' },
        { text: 'ATLAS Terminal', link: '/en/projects/atlas-plugins/terminal' },
        { text: 'Automation Extractor', link: '/en/projects/atlas-plugins/automation-extractor' },
        { text: 'Demo Repository', link: '/en/projects/atlas-plugins/demo-repository' }
      ]
    }
  ],
  '/en/projects/atlas-plugins/developers/': [
    {
      text: 'Plugin Development',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/atlas-plugins/developers/' },
        { text: 'Manifest and Capabilities', link: '/en/projects/atlas-plugins/developers/manifest' },
        { text: 'Runtime and Lifecycle', link: '/en/projects/atlas-plugins/developers/runtime' },
        { text: 'Build and Publish', link: '/en/projects/atlas-plugins/developers/publishing' },
        { text: 'Versions and Compatibility', link: '/en/projects/atlas-plugins/developers/compatibility' },
        { text: 'Plugin Template', link: '/en/projects/atlas-plugins/plugin-template' },
        { text: 'Repository Format', link: '/en/projects/atlas-plugins/repository-format' }
      ]
    }
  ],

  '/en/projects/': [
    {
      text: 'C# Projects',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/en/projects/' },
        { text: 'HADash', link: '/en/projects/hadash/' }
      ]
    }
  ]
}

const sidebarFr = {
  '/fr/projects/mqtt-distributor/': [{text:'Distributeur MQTT',items:[{text:'Script Keller 1.1.2 pour ioBroker',link:'/fr/projects/mqtt-distributor/'}]}],
  '/fr/projects/rf-mqtt-manager/': [{text:'RF MQTT Manager',items:[{text:'Installation, utilisation et validation',link:'/fr/projects/rf-mqtt-manager/'}]}],
  '/fr/projects/3d-printer-card/': [{text:'3D Printer Card',items:[{text:'Installation et profils',link:'/fr/projects/3d-printer-card/'}]}],
  '/fr/projects/mariadb-hygiene-manager/': [{text:'UGSo MariaDB Hygiene Manager',items:[{text:'Original, configuration et vérifications',link:'/fr/projects/mariadb-hygiene-manager/'},{text:'UGSo HA Apps',link:'/fr/projects-mqtt/'}]}],
  '/fr/projects/festtags-card-editor/': [{text:'Festtags-Card-Editor',items:[{text:'Installation et test Chrome',link:'/fr/projects/festtags-card-editor/'},{text:'UGSo HA Apps',link:'/fr/projects-mqtt/'}]}],
  '/fr/projects/usb-extender/': [{ text: 'USB Extender', items: [
    { text: 'Présentation et captures', link: '/fr/projects/usb-extender/' },
    { text: 'Appareils et compatibilité', link: '/fr/projects/usb-extender/#hardware' },
    { text: 'Installation', link: '/fr/projects/usb-extender/#installation' },
    { text: 'Configuration et apprentissage', link: '/fr/projects/usb-extender/#setup' },
    { text: 'Topics et fonctions', link: '/fr/projects/usb-extender/#topics' },
    { text: 'Home Assistant et ioBroker', link: '/fr/projects/usb-extender/#integration' },
    { text: 'Stream Deck et appareils similaires', link: '/fr/projects/usb-extender/#stream-deck' },
    { text: 'Exploitation et sauvegardes', link: '/fr/projects/usb-extender/#operation' },
    { text: 'Test pratique', link: '/fr/projects/usb-extender/#tests' },
    { text: 'Tests matériels et retours', link: '/fr/projects/usb-extender/#feedback' }
  ] }],
  '/fr/projects/logic-studio/': [{ text: 'Logic Studio', items: [
    { text: 'Installation et rapport de test', link: '/fr/projects/logic-studio/' },
    { text: 'Catalogue des blocs', link: '/fr/projects/logic-studio/block-catalog' },
    { text: 'Guide d’utilisation', link: '/fr/projects/logic-studio/user-guide', collapsed: false, items: [
      { text: 'Plan fonctionnel', link: '/fr/projects/logic-studio/user-guide/function-plan' },
      { text: 'Éditeur de templates HA', link: '/fr/projects/logic-studio/user-guide/templates' },
      { text: 'Rules', link: '/fr/projects/logic-studio/user-guide/rules' },
      { text: 'Blocks A', link: '/fr/projects/logic-studio/user-guide/blocks-a' },
      { text: 'Blocks JS', link: '/fr/projects/logic-studio/user-guide/blocks-js' },
      { text: 'JavaScript', link: '/fr/projects/logic-studio/user-guide/javascript' },
      { text: 'TypeScript', link: '/fr/projects/logic-studio/user-guide/typescript' },
      { text: 'HA-YAML', link: '/fr/projects/logic-studio/user-guide/ha-yaml' },
      { text: 'Signaler un problème et contribuer', link: '/fr/projects/logic-studio/user-guide/feedback' },
    ] },
    { text: 'UGSo HA Apps', link: '/fr/projects-mqtt/' },
  ] }],
  '/fr/eep/': [{ text: 'EEP', items: [
    { text: 'Vue d’ensemble', link: '/fr/eep/' },
    { text: 'INI Edit Translate 2026', link: '/fr/eep/ini-edit-translate-2026/' },
    { text: 'Projektduplicator 2026', link: '/fr/eep/projektduplicator-2026/' }
  ] }],
  '/fr/projects/sidebar-colors/': [{text:'Couleurs du menu latéral',items:[{text:'Installation et couleurs',link:'/fr/projects/sidebar-colors/'},{text:'UGSo HA Apps',link:'/fr/projects-mqtt/'}]}],
  '/fr/projects/sidebar-manager/': [{text:'Sidebar Manager',items:[{text:'Installation et utilisation',link:'/fr/projects/sidebar-manager/'},{text:'UGSo HA Apps',link:'/fr/projects-mqtt/'}]}],
  '/fr/projects/automation-status-card/': [{text:'Automation Status Card',items:[{text:'Installation et utilisation',link:'/fr/projects/automation-status-card/'},{text:'UGSo HA Apps',link:'/fr/projects-mqtt/'}]}],
  '/fr/projects/dashboard-user-manager/': [{text:'Utilisateurs des tableaux de bord',items:[{text:'Installation et utilisation',link:'/fr/projects/dashboard-user-manager/'},{text:'UGSo HA Apps',link:'/fr/projects-mqtt/'}]}],
  '/fr/projects-mqtt/': [{ text: 'UGSo HA Apps', items: [
    { text: 'Vue d’ensemble', link: '/fr/projects-mqtt/' },
    { text: 'Festtags-Card-Editor', link: '/fr/projects/festtags-card-editor/' },
    { text: 'UGSo MariaDB Hygiene Manager', link: '/fr/projects/mariadb-hygiene-manager/' },
    { text: 'Logic Studio', link: '/fr/projects/logic-studio/' },
    { text: 'Utilisateurs des tableaux de bord', link: '/fr/projects/dashboard-user-manager/' },
    { text: 'Couleurs du menu latéral', link: '/fr/projects/sidebar-colors/' },
    { text: 'Sidebar Manager', link: '/fr/projects/sidebar-manager/' },
    { text: 'Automation Status Card', link: '/fr/projects/automation-status-card/' },
    { text: 'MQTT-Client', link: '/fr/projects/mqtt-client/' },
    { text: 'Blocks for HA', link: '/fr/projects/blocks-for-ha/' },
    { text: 'Grafik Visual Studio', link: '/fr/projects/grafik-visual-studio/' },
    { text: 'CallMeBot Whatsapp', link: '/fr/projects/callmebot/' },
    { text: 'CallMeBot Signal', link: '/fr/projects/callmebot-signal/' },
    { text: 'FRITZ!Box to MQTT', link: '/fr/projects/fritzbox-to-mqtt/' },
    { text: 'Heizöl to MQTT', link: '/fr/projects/heizoel-to-mqtt/' },
    { text: 'Parcel to MQTT', link: '/fr/projects/parcel-to-mqtt/' }
  ] }],
  '/fr/projects/grafik-visual-studio/': [{ text: 'Grafik Visual Studio', collapsed: false, items: [
    { text: 'Vue d’ensemble', link: '/fr/projects/grafik-visual-studio/' },
    { text: 'Éditeur et raccourcis clavier', link: '/fr/projects/grafik-visual-studio/editor' },
    { text: 'Catalogue des widgets', link: '/fr/projects/grafik-visual-studio/widgets' },
    { text: 'Widgets Material Design', link: '/fr/projects/grafik-visual-studio/materialdesign' },
    { text: 'Widgets interactifs', link: '/fr/projects/grafik-visual-studio/interaktiv' },
    { text: 'Langues, sources HA et Climate', link: '/fr/projects/grafik-visual-studio/ha-quellen-climate' },
    { text: 'Appareils et tablette', link: '/fr/projects/grafik-visual-studio/devices-tablet' },
    { text: 'Palette et exécution', link: '/fr/projects/grafik-visual-studio/palette-runtime' },
    { text: 'Widgets Basic', link: '/fr/projects/grafik-visual-studio/basic' },
    { text: 'UGSo Industrial', link: '/fr/projects/grafik-visual-studio/industrial' },
    { text: 'UGSo Energy', link: '/fr/projects/grafik-visual-studio/energy' },
    { text: 'UGSo Printer', link: '/fr/projects/grafik-visual-studio/printer' },
    { text: 'UGSo Solar', link: '/fr/projects/grafik-visual-studio/solar' },
    { text: 'UGSo Calendar +', link: '/fr/projects/grafik-visual-studio/calendar-plus' },
    { text: 'Dessin : vue d’ensemble', link: '/fr/projects/grafik-visual-studio/zeichnen' },
    { text: 'SVG-Line', link: '/fr/projects/grafik-visual-studio/svg-line' },
    { text: 'SVG LineBox', link: '/fr/projects/grafik-visual-studio/svg-linebox' },
    { text: 'SVG LineBox Math', link: '/fr/projects/grafik-visual-studio/svg-linebox-math' },
    { text: 'Flux de données : valeurs et convertisseurs', link: '/fr/projects/grafik-visual-studio/datenfluss' },
    { text: 'Interface des paquets de widgets', link: '/fr/projects/grafik-visual-studio/widget-packages' },
    { text: 'Interface des paquets d’outils', link: '/fr/projects/grafik-visual-studio/tool-packages' },
    { text: 'Création de paquets', link: '/fr/projects/grafik-visual-studio/packer' },
    { text: 'Galerie d’images', link: '/fr/projects/grafik-visual-studio/bildergalerie' }
  ] }],
  '/fr/projects/callmebot/': [{ text: 'CallMeBot Whatsapp', items: [{ text: 'Configuration et Blockly', link: '/fr/projects/callmebot/' }, { text: 'Blocks for HA', link: '/fr/projects/blocks-for-ha/' }, { text: 'UGSo HA Apps', link: '/fr/projects-mqtt/' }] }],
  '/fr/projects/callmebot-signal/': [{ text: 'CallMeBot Signal', items: [{ text: 'Configuration et Blockly', link: '/fr/projects/callmebot-signal/' }, { text: 'Blocks for HA', link: '/fr/projects/blocks-for-ha/' }, { text: 'UGSo HA Apps', link: '/fr/projects-mqtt/' }] }],
  '/fr/projects/blocks-for-ha/': [{ text: 'Blocks for HA', items: [
    { text: 'Vue d’ensemble', link: '/fr/projects/blocks-for-ha/' },
    { text: 'Catalogue des blocs', link: '/fr/projects/blocks-for-ha/blocks' },
    { text: 'HA avancé et Jinja', link: '/fr/projects/blocks-for-ha/advanced' },
    { text: 'Valeurs système et Templates', link: '/fr/projects/blocks-for-ha/system-template' },
    { text: 'Date et heure', link: '/fr/projects/blocks-for-ha/time' },
    { text: 'Conversion', link: '/fr/projects/blocks-for-ha/conversion' },
    { text: 'Délais, objets et logique', link: '/fr/projects/blocks-for-ha/flow' },
    { text: 'Mathématiques, textes, listes et boucles', link: '/fr/projects/blocks-for-ha/collections' },
    { text: 'Comparaison, couleurs et fonctions', link: '/fr/projects/blocks-for-ha/blockly-audit' },
    { text: 'Thèmes et zoom', link: '/fr/projects/blocks-for-ha/themes' },
    { text: 'Entités Home Assistant', link: '/fr/projects/blocks-for-ha/entities' },
    { text: 'Blocs et modèles personnalisés', link: '/fr/projects/blocks-for-ha/custom-blocks' },
    { text: 'Paquets personnalisés', link: '/fr/projects/blocks-for-ha/catalog/' }
  ] }],
  '/fr/collection/dashboard-layout-card-v2/': [
    { text: 'Dashboard Layout Card V2', items: [{ text: 'Vue d’ensemble', link: '/fr/collection/dashboard-layout-card-v2/' }] }
  ],
  '/fr/collection/': [
    {
      text: 'Collection',
      collapsed: false,
      items: [
        { text: 'Vue d’ensemble', link: '/fr/collection/' },
        { text: 'Recommandations HA', link: '/fr/collection/ha-recommendations' },
        { text: 'HA Cards', link: '/fr/collection/ha-cards' },
        { text: 'HA Dashboard', link: '/fr/collection/ha-dashboard' },
        { text: 'Dashboard Layout Card V2', link: '/fr/collection/dashboard-layout-card-v2/' },
        { text: 'Intégrations HA', link: '/fr/collection/ha-integrations' },
        { text: 'HA Blueprints', link: '/fr/collection/ha-blueprints' },
        { text: 'HA Tools', link: '/fr/collection/ha-tools' },
        { text: 'HA Apps', link: '/fr/collection/ha-apps' },
        { text: 'Docs HACS', link: '/fr/collection/hacs-docs' },
        { text: 'Exemples intéressants', link: '/fr/collection/interesting-examples' }
      ]
    }
  ],
  '/fr/blog/': [
    {
      text: 'Blog',
      collapsed: false,
      items: [
        { text: 'Vue d’ensemble', link: '/fr/blog/' },
        { text: 'Modèle d’article', link: '/fr/blog/post-template' },
        { text: 'Extraits de code', link: '/fr/blog/snippets/' },
        { text: 'Blockly', link: '/fr/blog/snippets/blockly' },
        { text: 'Home Assistant YAML', link: '/fr/blog/snippets/home-assistant-yaml' },
        { text: 'ioBroker Blockly', link: '/fr/blog/snippets/iobroker-blockly' },
        { text: 'JavaScript', link: '/fr/blog/snippets/javascript' },
        { text: 'Lovelace', link: '/fr/blog/snippets/lovelace' }
      ]
    }
  ],
  '/fr/projects/atlas-plugins/': [
    {
      text: 'ATLAS Plugins',
      collapsed: false,
      items: [
        { text: 'Vue d’ensemble', link: '/fr/projects/atlas-plugins/' },
        { text: 'Plugins vérifiés', link: '/fr/projects/atlas-plugins/verified-plugins' },
        { text: 'Format du dépôt', link: '/fr/projects/atlas-plugins/repository-format' },
        { text: 'Modèle de plugin', link: '/fr/projects/atlas-plugins/plugin-template' },
        { text: 'Développement de plugins', link: '/fr/projects/atlas-plugins/developers/' },
        { text: 'Home Assistant Card Editor', link: '/fr/projects/atlas-plugins/homeassistant-card-editor' },
        { text: 'ATLAS File Studio', link: '/fr/projects/atlas-plugins/file-studio' },
        { text: 'ATLAS Icon Studio', link: '/fr/projects/atlas-plugins/icon-studio' },
        { text: 'Bibliothèque d’icônes ATLAS', link: '/fr/projects/atlas-plugins/icon-library' },
        { text: 'ATLAS Terminal', link: '/fr/projects/atlas-plugins/terminal' },
        { text: 'Automation Extractor', link: '/fr/projects/atlas-plugins/automation-extractor' },
        { text: 'Dépôt de démonstration', link: '/fr/projects/atlas-plugins/demo-repository' }
      ]
    }
  ],
  '/fr/projects/atlas-plugins/developers/': [
    {
      text: 'Développement de plugins',
      collapsed: false,
      items: [
        { text: 'Vue d’ensemble', link: '/fr/projects/atlas-plugins/developers/' },
        { text: 'Manifeste et capacités', link: '/fr/projects/atlas-plugins/developers/manifest' },
        { text: 'Runtime et cycle de vie', link: '/fr/projects/atlas-plugins/developers/runtime' },
        { text: 'Construire et publier', link: '/fr/projects/atlas-plugins/developers/publishing' },
        { text: 'Versions et compatibilité', link: '/fr/projects/atlas-plugins/developers/compatibility' },
        { text: 'Modèle de plugin', link: '/fr/projects/atlas-plugins/plugin-template' },
        { text: 'Format du dépôt', link: '/fr/projects/atlas-plugins/repository-format' }
      ]
    }
  ],
  '/fr/projects/atlas/': [
    {
      text: 'ATLAS',
      collapsed: false,
      items: [
        { text: 'Vue d’ensemble', link: '/fr/projects/atlas/' },
        { text: 'Architecture', link: '/fr/projects/atlas/overview' },
        { text: 'État du développement', link: '/fr/projects/atlas/development-status' },
        { text: 'Home Assistant', link: '/fr/projects/atlas/homeassistant' },
        { text: 'Linux/systemd', link: '/fr/projects/atlas/linux' },
          { text: 'Frontend HA / HACS', link: '/fr/projects/atlas/frontend' },
        { text: 'Card Editor', link: '/fr/projects/atlas/card-editor' },
        { text: 'Documentation des plugins', link: '/fr/projects/atlas/plugins' }
      ]
    }
  ],
  '/fr/projects/fritzbox-to-mqtt/': [
    { text: 'FRITZ!Box to MQTT', collapsed: false, items: [
      { text: 'Vue d’ensemble', link: '/fr/projects/fritzbox-to-mqtt/' },
      { text: 'Installation', link: '/fr/projects/fritzbox-to-mqtt/installation' },
      { text: 'Configuration', link: '/fr/projects/fritzbox-to-mqtt/configuration' },
      { text: 'Entités', link: '/fr/projects/fritzbox-to-mqtt/entities' },
      { text: 'Exemples', link: '/fr/projects/fritzbox-to-mqtt/examples' },
      { text: 'Dépannage', link: '/fr/projects/fritzbox-to-mqtt/troubleshooting' }
    ] }
  ],
  '/fr/projects/hadash/': [
    { text: 'HADash', collapsed: false, items: [
      { text: 'Vue d’ensemble', link: '/fr/projects/hadash/' },
      { text: 'Premiers pas', link: '/fr/projects/hadash/getting-started' },
      { text: 'Importer un dashboard', link: '/fr/projects/hadash/import-dashboard' },
      { text: 'Exporter une vue', link: '/fr/projects/hadash/export-view' },
      { text: 'Sauvegardes et JSON', link: '/fr/projects/hadash/backups-and-json' },
      { text: 'Utilisation portable', link: '/fr/projects/hadash/portable-usage' }
    ] }
  ],
    '/fr/projects/uix/': [
      { text: 'UIX', collapsed: false, items: [
        { text: 'Vue d’ensemble', link: '/fr/projects/uix/' },
        { text: 'Démarrage rapide', link: '/fr/projects/uix/quick-start' },
        { text: 'FAQ', link: '/fr/projects/uix/faq' },
        { text: 'État de traduction', link: '/fr/projects/uix/translation-status' },
        { text: 'Licence', link: '/fr/projects/uix/license' },
        { text: 'Contribuer', link: '/fr/projects/uix/contributing' }
      ] },
      { text: 'UIX Styling', collapsed: true, items: [
        { text: 'Vue d’ensemble', link: '/fr/projects/uix/using/' },
        { text: 'Cartes', link: '/fr/projects/uix/using/cards' },
        { text: 'Entités', link: '/fr/projects/uix/using/entities' },
        { text: 'Icônes', link: '/fr/projects/uix/using/icons' },
        { text: 'Images', link: '/fr/projects/uix/using/images' },
        { text: 'Sections', link: '/fr/projects/uix/using/section-backgrounds' },
        { text: 'Vues', link: '/fr/projects/uix/using/view-backgrounds' },
        { text: 'Panneaux personnalisés', link: '/fr/projects/uix/using/custom-panels' },
        { text: 'Panneaux d’applications et d’Ingress', link: '/fr/projects/uix/using/apps' },
        { text: 'Modèles', link: '/fr/projects/uix/using/templates' },
        { text: 'Thèmes', link: '/fr/projects/uix/using/themes' },
        { text: 'Autres options', link: '/fr/projects/uix/using/other' }
      ] },
      { text: 'UIX Broker', collapsed: true, items: [
          { text: 'Vue d’ensemble', link: '/fr/projects/uix/broker/' },
          { text: 'Broker', link: '/fr/projects/uix/broker/broker' },
          { text: 'Domaines', link: '/fr/projects/uix/broker/realms' },
          { text: 'Ancres d’interaction', link: '/fr/projects/uix/broker/interaction-anchors' },
          { text: 'Règles', link: '/fr/projects/uix/broker/rules' },
          { text: 'Directives', link: '/fr/projects/uix/broker/directives' },
          { text: 'Exemples', link: '/fr/projects/uix/broker/examples' }
      ] },
      { text: 'UIX Forge', collapsed: true, items: [
        { text: 'Vue d’ensemble', link: '/fr/projects/uix/forge/' },
        { text: 'Référence Forge', link: '/fr/projects/uix/forge/forge' },
        { text: 'Fonderies', link: '/fr/projects/uix/forge/foundries' },
        { text: 'Sparks', link: '/fr/projects/uix/forge/sparks/' },
        { text: 'Configuration', link: '/fr/projects/uix/forge/sparks/config' },
        { text: 'Entities', link: '/fr/projects/uix/forge/sparks/entities' },
        { text: 'Home Summary', link: '/fr/projects/uix/forge/sparks/home-summary' },
        { text: 'Alert (10.1.0-beta.0)', link: '/fr/projects/uix/forge/sparks/alert' },
        { text: 'Info-bulle', link: '/fr/projects/uix/forge/sparks/tooltip' },
        { text: 'Bouton', link: '/fr/projects/uix/forge/sparks/button' },
        { text: 'Attribut', link: '/fr/projects/uix/forge/sparks/attribute' },
        { text: 'Événement', link: '/fr/projects/uix/forge/sparks/event' },
        { text: 'Grille', link: '/fr/projects/uix/forge/sparks/grid' },
        { text: 'Carte', link: '/fr/projects/uix/forge/sparks/map' },
        { text: 'Verrou', link: '/fr/projects/uix/forge/sparks/lock' },
        { text: 'Plus d’informations', link: '/fr/projects/uix/forge/sparks/more-info' },
        { text: 'Formulaire', link: '/fr/projects/uix/forge/sparks/form' },
        { text: 'Icône superposée', link: '/fr/projects/uix/forge/sparks/overlay-icon' },
        { text: 'Arrière-plan', link: '/fr/projects/uix/forge/sparks/background' },
        { text: 'Thème', link: '/fr/projects/uix/forge/sparks/theme' },
        { text: 'Icône de tuile', link: '/fr/projects/uix/forge/sparks/tile-icon' },
        { text: 'Badge d’état', link: '/fr/projects/uix/forge/sparks/state-badge' },
        { text: 'Badge', link: '/fr/projects/uix/forge/sparks/badge' },
        { text: 'Recherche', link: '/fr/projects/uix/forge/sparks/search' }
      ] },
      { text: 'Concepts et aide', collapsed: true, items: [
        { text: 'Concepts', link: '/fr/projects/uix/concepts/' },
        { text: 'DOM', link: '/fr/projects/uix/concepts/dom' },
        { text: 'Application', link: '/fr/projects/uix/concepts/application' },
        { text: 'Contextes UIX', link: '/fr/projects/uix/concepts/context' },
        { text: 'Débogage', link: '/fr/projects/uix/debugging/' },
        { text: 'Déboguer les cartes', link: '/fr/projects/uix/debugging/cards' },
        { text: 'Déboguer les modèles', link: '/fr/projects/uix/debugging/templates' },
        { text: 'Problèmes de cache', link: '/fr/projects/uix/debugging/cache' }
      ] },
      { text: 'Extras et développement', collapsed: true, items: [
        { text: 'Extras', link: '/fr/projects/uix/extras/' },
        { text: 'Actions UIX', link: '/fr/projects/uix/extras/uix-actions' },
        { text: 'Raccourcis de barre latérale', link: '/fr/projects/uix/extras/custom-sidebar-panels' },
        { text: 'Limitation des états frontend', link: '/fr/projects/uix/extras/frontend-states-throttling' },
        { text: 'Délai de style des boîtes de dialogue', link: '/fr/projects/uix/extras/dialog-styling-delay' },
        { text: 'Variables de modèle de hachage', link: '/fr/projects/uix/extras/hash-template-variable-updates' },
        { text: 'Désactiver le style des icônes', link: '/fr/projects/uix/extras/disable-icon-styling' },
        { text: 'Remplacement de l’image d’entité', link: '/fr/projects/uix/extras/disable-entity-picture-image-override' },
        { text: 'Toujours corriger ha-card', link: '/fr/projects/uix/extras/always-patch-ha-card' },
        { text: 'Styliser les panneaux intégrés dans un frame', link: '/fr/projects/uix/extras/style-frame-panels' },
        { text: 'Développeurs', link: '/fr/projects/uix/developers/' },
        { text: 'Développer des cartes', link: '/fr/projects/uix/developers/cards' },
        { text: 'Développer des thèmes', link: '/fr/projects/uix/developers/themes' }
      ] }
    ],
  '/fr/projects/ultimate-timer/': [
    { text: 'Ultimate Timer', collapsed: false, items: [
      { text: 'Vue d’ensemble', link: '/fr/projects/ultimate-timer/' },
      { text: 'Installation', link: '/fr/projects/ultimate-timer/installation' },
      { text: 'Configuration', link: '/fr/projects/ultimate-timer/configuration' },
      { text: 'Fonctionnement', link: '/fr/projects/ultimate-timer/how-it-works' },
      { text: 'Exemples', link: '/fr/projects/ultimate-timer/examples' }
    ] }
  ],
  '/fr/projects/': [
    {
      text: 'Projets',
      collapsed: false,
      items: [
        { text: 'Vue d’ensemble', link: '/fr/projects/' },
        { text: 'HADash', link: '/fr/projects/hadash/' },
        { text: 'Ultimate Timer', link: '/fr/projects/ultimate-timer/' },
        { text: 'FRITZ!Box to MQTT', link: '/fr/projects/fritzbox-to-mqtt/' },
        { text: 'Heizöl to MQTT', link: '/fr/projects/heizoel-to-mqtt/' },
        { text: 'Parcel to MQTT', link: '/fr/projects/parcel-to-mqtt/' }
      ]
    }
  ]
}

for (const [locale, sidebar] of [['de', sidebarDe], ['en', sidebarEn], ['fr', sidebarFr]] as const) {
  const prefix = locale === 'de' ? '' : `/${locale}`
  const versions = {
    text: 'UIX',
    items: [
      { text: { de: '10.1.0 – aktuell stabil', en: '10.1.0 – current stable', fr: '10.1.0 – stable actuelle' }[locale], link: `${prefix}/projects/uix/` },
      { text: '11.0.0-beta.0 – Beta', link: `${prefix}/projects/uix-beta-11/` }
    ]
  }
  const targets = sidebar as Record<string, typeof versions[]>
  if (targets[`${prefix}/projects/uix/`]) targets[`${prefix}/projects/uix/`].unshift(versions)
  else targets[`${prefix}/projects/uix/`] = [versions]
  targets[`${prefix}/projects/uix-beta-11/`] = [versions]
}

markEditorLifecycle('de', sidebarDe)
markEditorLifecycle('en', sidebarEn)
markEditorLifecycle('fr', sidebarFr)

const navDe = reorganizeNavigation('de', sourceNavDe, sidebarDe)
const navEn = reorganizeNavigation('en', sourceNavEn, sidebarEn)
const navFr = reorganizeNavigation('fr', sourceNavFr, sidebarFr)

export default defineConfig({
  lang: 'de-DE',
  title: 'UGSo Open Source',
  titleTemplate: ':title | UGSo Open Source',
  description:
    'Open-Source-Projekte, Code-Snippets und Blog von UGSo Software rund um Home Assistant, ioBroker Blockly, ESPHome, ATLAS und Lovelace.',

  base: '/',
  cleanUrls: true,
  lastUpdated: true,

  // VitePress normally copies the current slug into other locales. ATLAS has
  // three established translated German slugs; fix the static links as well
  // as the client-side language menu without renaming public routes.
  transformHtml(code) {
    return code.replace(/href="([^"]+)"/g, (original, href: string) => {
      if (!href.startsWith('/')) return original
      const targets = atlasLocaleTargets(href)
      if (!targets) return original
      const locale = href.startsWith('/en/') ? 'EN' : href.startsWith('/fr/') ? 'FR' : 'DE'
      const target = targets[locale]
      return href.split('#', 1)[0] === target ? original : 'href="' + target + '"'
    })
  },

  markdown: {
    lineNumbers: true,
    config(md) {
      const render = md.renderer.rules
      render.table_open = () => '<div class="ugso-table-scroll" tabindex="0"><table>'
      render.table_close = () => '</table></div>\n'
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#f4f5f7' }],
    ['meta', { name: 'application-name', content: 'UGSo Open Source' }]
  ],

  transformHead({ pageData }) {
    const links: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonicalHref(pageData.relativePath) }]
    ]
    if (/^(?:(en|fr)\/)?projects\/uix-beta-11\//.test(pageData.relativePath)) {
      for (const language of ['de', 'en', 'fr']) {
        links.push(['link', { rel: 'alternate', hreflang: language,
          href: canonicalHref(`${language === 'de' ? '' : language + '/'}projects/uix-beta-11/index.md`) }])
      }
    }
    const uixPage = pageData.relativePath.match(/^(?:(en|fr)\/)?projects\/uix\/(.*)$/)
    if (uixPage) {
      const relativeSource = uixPage[2] === 'extras/style-custom-panels.md' ? 'extras/style-frame-panels.md'
        : uixPage[2] === 'using/custom-sidebar-panels.md' ? 'extras/custom-sidebar-panels.md' : uixPage[2]
      // The status page belongs to the translation rather than the English source.
      if (relativeSource !== 'translation-status.md') {
        const englishPath = relativeSource.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/')
        links.push(
          ['link', { rel: 'alternate', hreflang: 'en', href: new URL(englishPath, 'https://uix.lf.technology/').href }],
          ['link', { rel: 'alternate', hreflang: 'de', href: canonicalHref(`projects/uix/${relativeSource}`) }],
          ['link', { rel: 'alternate', hreflang: 'fr', href: canonicalHref(`fr/projects/uix/${relativeSource}`) }]
        )
      }
    }
    return links
  },

  themeConfig: {
    logo: '/ugso-klein.png',
    siteTitle: 'UGSo Open Source',

    nav: navDe,

    sidebar: sidebarDe,


    search: {
      provider: 'local',
      options: {
        locales: {
          root: { translations: {
            button: { buttonText: 'Suchen', buttonAriaLabel: 'Dokumentation durchsuchen' },
            modal: {
              displayDetails: 'Details anzeigen', resetButtonTitle: 'Suche zurücksetzen',
              backButtonTitle: 'Zurück', noResultsText: 'Keine Ergebnisse für',
              footer: { selectText: 'Auswählen', selectKeyAriaLabel: 'Eingabetaste',
                navigateText: 'Navigieren', navigateUpKeyAriaLabel: 'Pfeil nach oben',
                navigateDownKeyAriaLabel: 'Pfeil nach unten', closeText: 'Schließen',
                closeKeyAriaLabel: 'Escape' }
            }
          } },
          fr: { translations: {
            button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher dans la documentation' },
            modal: {
              displayDetails: 'Afficher les détails', resetButtonTitle: 'Réinitialiser la recherche',
              backButtonTitle: 'Retour', noResultsText: 'Aucun résultat pour',
              footer: { selectText: 'Sélectionner', selectKeyAriaLabel: 'Entrée',
                navigateText: 'Naviguer', navigateUpKeyAriaLabel: 'Flèche vers le haut',
                navigateDownKeyAriaLabel: 'Flèche vers le bas', closeText: 'Fermer',
                closeKeyAriaLabel: 'Échap' }
            }
          } }
        }
      }
    },

    footer: {
      message:
        '<a href="/impressum/">Impressum</a>',
      copyright: '© 2026 UGSo Software'
    },

    outline: false,

    lastUpdated: {
      text: 'Zuletzt aktualisiert'
    },

    docFooter: {
      prev: 'Vorheriger Beitrag',
      next: 'Nächster Beitrag'
    }
  },

  locales: {
    root: {
      label: 'DE',
      lang: 'de-DE',
      themeConfig: {
        nav: navDe,
        sidebar: sidebarDe,
        langMenuLabel: 'Sprache wechseln',
        skipToContentLabel: 'Zum Inhalt springen',
        darkModeSwitchLabel: 'Darstellung',
        lightModeSwitchTitle: 'Helles Design verwenden',
        darkModeSwitchTitle: 'Dunkles Design verwenden',
        sidebarMenuLabel: 'Menü',
        returnToTopLabel: 'Nach oben'
      }
    },
    en: {
      label: 'EN',
      lang: 'en-US',
      title: 'UGSo Open Source',
      description:
        'Open-source projects, code snippets and documentation by UGSo Software for Home Assistant, ESPHome, ATLAS and Lovelace.',
      themeConfig: {
        nav: navEn,
        sidebar: sidebarEn,
        langMenuLabel: 'Change language',
        skipToContentLabel: 'Skip to content',
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Return to top',
        outline: false,
        lastUpdated: {
          text: 'Last updated'
        },
        docFooter: {
          prev: 'Previous page',
          next: 'Next page'
        }
      }
    },
    fr: {
      label: 'FR',
      lang: 'fr-FR',
      title: 'UGSo Open Source',
      description:
        'Projets open source, extraits de code et documentation UGSo Software pour Home Assistant, ESPHome, ATLAS et Lovelace.',
      themeConfig: {
        nav: navFr,
        sidebar: sidebarFr,
        langMenuLabel: 'Changer de langue',
        skipToContentLabel: 'Aller au contenu',
        darkModeSwitchLabel: 'Apparence',
        lightModeSwitchTitle: 'Utiliser le thème clair',
        darkModeSwitchTitle: 'Utiliser le thème sombre',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Retour en haut',
        outline: false,
        lastUpdated: {
          text: 'Dernière mise à jour'
        },
        docFooter: {
          prev: 'Page précédente',
          next: 'Page suivante'
        }
      }
    }
  }
})
