"""Import safe, browser-rendered Blockly catalog data from the released Studio app.

No Home Assistant connection, browser control or app execution occurs here.
Run with the JSON downloaded from the local documentation export tool.
"""
import argparse
from collections import Counter
import hashlib
import html
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SOURCE_COMMIT = '80dd763b7dc83efac404fa31e775f5aa544b04de'
ASSETS = 'images/logic-studio/block-catalog/0.1.149'
MESSAGES = {
 'de': {
  'title': 'Bausteinübersicht',
  'intro': 'Alle **234 Blocks-JS- und 193 Blocks-A-Bausteine** aus Logic Studio Pro **0.1.149**, nach Kategorie als Tabelle mit Bild und Funktionsbeschreibung. Auf das Bild klicken, um es in Originalgröße zu öffnen.',
  'note': 'Die Bilder zeigen sichere Beispieldaten aus den tatsächlichen App-Definitionen. Es werden hier keine HA-Entitäten gelesen oder Aktionen ausgeführt. Namen, Eingänge und Zweige sind im Bild beschriftet. Das Zahnrad am Baustein dient zur Anpassung. Import-/Kompatibilitätsblöcke sind gesondert gruppiert; ihre HA-Zuordnungen vorher prüfen. CallMeBot benötigt die entsprechende Einrichtung.',
  'difference': '**Wert von Entität** wandelt on/off in wahr/falsch um. **Zustand von Entität** liefert den unveränderten Text on/off. Die Übersicht erweitert keine Runtime-Freigaben.',
  'columns': ['Baustein / ID', 'Bild', 'Funktion'],
  'gear': 'Zahnrad: Eingänge oder Zweige anpassen.',
  'shapes': {'value':'Liefert einen Wert.', 'statement':'Anweisung im Ablauf.', 'root':'Oberster Baustein / Auslöser.'},
  'source': 'Bildquelle: mitgelieferte Blockly-Definitionen der App, lokal mit sicheren Beispieldaten gerendert. Blockly und die beteiligten Bibliotheken behalten ihre jeweiligen Urheber- und Lizenzhinweise.',
  'links': '[Bedienung der App-Übersicht](./user-guide/blocks-js#bausteinuebersicht) · [Quellcode und Lizenzhinweise]',
 },
 'en': {
  'title': 'Block catalog',
  'intro': 'All **234 Blocks JS and 193 Blocks A blocks** from Logic Studio Pro **0.1.149**, grouped by category in tables with images and function descriptions. Click an image to open its original size.',
  'note': 'Images show safe example data from the actual app definitions. No HA entities are read or actions executed here. Names, inputs and branches are labelled in the image. Use the block’s gear to configure it. Import/compatibility blocks are grouped separately; review their HA mappings before use. CallMeBot requires its corresponding setup.',
  'difference': '**Value of entity** converts on/off to true/false. **State of entity** returns unchanged on/off text. The reference grants no runtime permissions.',
  'columns': ['Block / ID', 'Image', 'Function'],
  'gear': 'Gear: configure inputs or branches.',
  'shapes': {'value':'Provides a value.', 'statement':'Statement in a sequence.', 'root':'Top-level block / trigger.'},
  'source': 'Image source: bundled Blockly definitions, rendered locally with safe example data. Blockly and the included libraries retain their respective copyright and license notices.',
  'links': '[Using the in-app catalog](./user-guide/blocks-js#bausteinuebersicht) · [Source and license notices]',
 },
 'fr': {
  'title': 'Catalogue des blocs',
  'intro': 'Tous les **234 blocs Blocks JS et 193 blocs Blocks A** de Logic Studio Pro **0.1.149**, regroupés par catégorie dans des tableaux avec image et fonction. Cliquer sur une image pour l’ouvrir à sa taille originale.',
  'note': 'Les images montrent des exemples sans données privées issus des définitions réelles de l’app. Aucune entité HA lue ni action exécutée ici. Noms, entrées et branches sont indiqués dans l’image. L’engrenage permet de configurer le bloc. Les blocs d’import/compatibilité sont regroupés séparément ; vérifier leurs correspondances HA avant utilisation. CallMeBot nécessite sa configuration.',
  'difference': '**Valeur de l’entité** convertit on/off en vrai/faux. **État de l’entité** renvoie le texte on/off inchangé. Le catalogue n’accorde aucune autorisation au moteur.',
  'columns': ['Bloc / identifiant', 'Image', 'Fonction'],
  'gear': 'Engrenage : configurer entrées ou branches.',
  'shapes': {'value':'Fournit une valeur.', 'statement':'Instruction dans une séquence.', 'root':'Bloc principal / déclencheur.'},
  'source': 'Source des images : définitions Blockly fournies avec l’app, rendues localement avec des exemples sans données privées. Blockly et les bibliothèques conservent leurs mentions de droits d’auteur et de licence.',
  'links': '[Utiliser le catalogue dans l’app](./user-guide/blocks-js#bausteinuebersicht) · [Source et licences]',
 },
}


def safe_svg(raw):
    root = ET.fromstring(raw)
    assert root.tag == '{http://www.w3.org/2000/svg}svg'
    for node in root.iter():
        assert node.tag.split('}')[-1] not in {'script', 'foreignObject'}
        for key, value in node.attrib.items():
            assert not key.lower().startswith('on')
            if key.split('}')[-1] == 'href':
                assert value.startswith(('#', 'data:image/png;base64,'))
            assert not re.search(r'(?:javascript:|https?://)', value, re.I)
    # Unused workspace grid definitions contain random IDs; omit them for stable assets.
    defs = root.find('{http://www.w3.org/2000/svg}defs')
    if defs is not None and not re.search(r'url\(', raw):
        root.remove(defs)
    ET.register_namespace('', 'http://www.w3.org/2000/svg')
    ET.register_namespace('xlink', 'http://www.w3.org/1999/xlink')
    return ET.tostring(root, encoding='unicode') + '\n'


def cell(value):
    # Jinja examples in HA tooltips must remain text rather than Vue interpolation.
    return html.escape(value).replace('|', '&#124;').replace('`', '&#96;').replace('{', '&#123;').replace('}', '&#125;').replace('\n', '<br>')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('export', type=Path)
    args = parser.parse_args()
    data = json.loads(args.export.read_text(encoding='utf-8'))
    rows = data['entries']
    assert data['version'] == '0.1.149'
    assert Counter((r['locale'], r['mode']) for r in rows) == {
        (locale, mode): count for locale in MESSAGES for mode, count in [('js', 234), ('yaml', 193)]}
    assert len({(r['locale'], r['mode'], r['type']) for r in rows}) == 1281
    manifest = {'version': data['version'], 'source_commit': SOURCE_COMMIT, 'entries': []}
    prior = ROOT / 'docs/public/images/logic-studio/block-catalog/0.1.148/manifest.json'
    previous = {(e['locale'], e['mode'], e['type']): e for e in json.loads(prior.read_text(encoding='utf-8'))['entries']} if prior.exists() else {}
    for locale, messages in MESSAGES.items():
        page = ['---', 'title: ' + messages['title'], 'aside: false', 'pageClass: logic-block-catalog', '---',
                '# ' + messages['title'], '', messages['intro'], '', messages['note'], '', messages['difference'], '',
                messages['source'], '', messages['links'] + '(https://github.com/rockbaer2007/ugso-ha-mqtt-addons/blob/' + SOURCE_COMMIT + '/ha_logic_studio_pro/web/vendor/pro-blocks.js.LEGAL.txt)', '']
        for mode, name in [('js', 'Blocks JS'), ('yaml', 'Blocks A')]:
            page += ['## ' + name, '']
            category = None
            for row in [r for r in rows if r['locale'] == locale and r['mode'] == mode]:
                assert re.fullmatch(r'[a-zA-Z0-9_]+', row['type'])
                if category != row['category']:
                    category = row['category']
                    page += ['### ' + cell(category), '', '| ' + ' | '.join(messages['columns']) + ' |', '| --- | --- | --- |']
                # Native and JS functions share type IDs but have different shapes/themes.
                relative = ASSETS + '/' + locale + '/' + mode + '/' + row['type'] + '.svg'
                image = ROOT / 'docs/public' / relative
                image.parent.mkdir(parents=True, exist_ok=True)
                svg = safe_svg(row['image']['svg'])
                path = '/' + relative
                digest = hashlib.sha256(svg.encode()).hexdigest()
                old = previous.get((locale, mode, row['type']))
                if old and old['sha256'] == digest:
                    path = old['image']
                    assert hashlib.sha256((ROOT / 'docs/public' / path.lstrip('/')).read_bytes()).hexdigest() == digest
                else:
                    image.write_bytes(svg.encode('utf-8'))
                picture = f'<a href="{path}" target="_blank" rel="noopener"><img src="{path}" alt="{cell(row["label"])}" loading="lazy" width="{row["image"]["width"]}" height="{row["image"]["height"]}"></a>'
                hint = messages['shapes'][row['shape']] + (' ' + messages['gear'] if row['hasMutator'] else '')
                page += ['| **' + cell(row['label']) + '**<br><code>' + row['type'] + '</code> | ' + picture + ' | ' + cell(row['description']) + '<br><small>' + cell(hint) + '</small> |']
                manifest['entries'].append({key: row[key] for key in ['locale','mode','type','category','label','description']}
                                          | {'image': path, 'sha256': hashlib.sha256(svg.encode()).hexdigest()})
            page.append('')
        destination = ROOT / 'docs' / ('' if locale == 'de' else locale) / 'projects/logic-studio/block-catalog.md'
        destination.write_text('\n'.join(page) + '\n', encoding='utf-8')
    target = ROOT / 'docs/public' / ASSETS / 'manifest.json'
    for entry in manifest['entries']:
        assert hashlib.sha256((ROOT / 'docs/public' / entry['image'].lstrip('/')).read_bytes()).hexdigest() == entry['sha256'], ('Image collision', entry['locale'], entry['mode'], entry['type'])
    target.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('Imported 1281 images and descriptions into three categorized catalog pages.')


if __name__ == '__main__':
    main()
