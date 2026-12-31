"""Verify archived legacy editors while keeping Logic Studio Pro current.

--write --app-repo PATH records reviewed lifecycle-only changes and ledger hashes.
--built checks every rendered editor page and the public navigation.
--live checks DE/EN/FR landing/catalog pages on both publication domains.
"""
import argparse
import concurrent.futures
import hashlib
import importlib.util
import json
import re
import subprocess
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'docs'
RECORD = DOCS / 'public/editor-lifecycle.json'
PREFIXES = ('', 'en/', 'fr/')
CURRENT = ('HA Logic Studio Pro bleibt aktuell', 'HA Logic Studio Pro remains current', 'HA Logic Studio Pro reste actuel')
ARCHIVE = ('Blocks for HA – Archiv / deprecated', 'Blocks for HA – archived / deprecated', 'Blocks for HA – archivé / deprecated')
LEGACY = 'ugso-logic-studio-archive'
PRO = 'ha-logic-studio-pro'
PATHS = {prefix + page for prefix in PREFIXES for page in ('projects/logic-studio/index.md', 'projects/blocks-for-ha/index.md', 'projects-mqtt/index.md')}
PATHS |= {'sammlung/ha-apps.md', 'en/collection/ha-apps.md', 'fr/collection/ha-apps.md'}


def sha(text):
    return hashlib.sha256(text.encode()).hexdigest()


def read(path):
    return (DOCS / path).read_text(encoding='utf-8')


def write(app_repo):
    import yaml  # Required only when recording the reviewed app snapshot.
    baseline = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
    proof = {}
    for path in sorted(PATHS):
        before = subprocess.check_output(['git', 'show', f'{baseline}:docs/{path}'], cwd=ROOT).decode()
        after = read(path)
        fences = lambda text: re.findall(r'(?ms)^```[^\n]*\n(.*?)^```', text)
        assert fences(before) == fences(after), (path, 'existing code example changed')
        images = lambda text: re.findall(r'(?:src="|!\[[^\]]*\]\()([^"\s)]+)', text)
        assert images(before) == images(after), (path, 'existing image changed')
        proof[path] = {'before_sha256': sha(before), 'after_sha256': sha(after), 'code_examples_unchanged': True, 'images_unchanged': True}
        if path.endswith('projects/logic-studio/index.md'):
            section = lambda text: re.split(r'(?m)^## HA Logic Studio Pro[^\n]*\n', text, maxsplit=1)[1]
            assert section(before) == section(after), (path, 'Pro documentation changed')
            proof[path]['pro_section_preserved_at_archive'] = sha(section(after))
    apps = {}
    for folder in ('logic_studio', 'blocks_for_ha', 'ha_logic_studio_pro'):
        config = yaml.safe_load((app_repo / folder / 'config.yaml').read_text(encoding='utf-8'))
        package = json.loads((app_repo / folder / 'package.json').read_text(encoding='utf-8'))
        apps[folder] = {'name': config['name'], 'stage': config['stage'], 'app_version_at_archive': config['version'], 'editor_version_at_archive': package['version'], 'slug': config['slug']}
    assert apps['logic_studio']['stage'] == apps['blocks_for_ha']['stage'] == 'deprecated'
    assert apps['ha_logic_studio_pro']['stage'] == 'stable'
    record = {'reviewed_at': '2026-12-31', 'documentation_baseline': baseline,
              'app_repository': 'https://github.com/rockbaer2007/ugso-ha-mqtt-addons',
              'app_revision': subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=app_repo, text=True).strip(),
              'scope': 'Lifecycle labels only. Existing code examples, images and Pro section preserved at this publication; no HA installation or runtime test.',
              'apps': apps, 'preservation_at_archive': proof}
    RECORD.write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    note = ' Lifecycle review 2026-12-31: original UGSo Logic Studio and Blocks for HA archived/deprecated; status-package and editor versions distinguished; Pro explicitly current. Original technical examples and Pro section preserved.'
    for name in ('documentation-review.json', 'documentation-content-review.json', 'documentation-semantic-review.json'):
        path = DOCS / 'public' / name
        data = json.loads(path.read_text(encoding='utf-8'))
        def update(item):
            if isinstance(item, dict):
                affected = False
                for key in ('source', 'target'):
                    if item.get(key) in PATHS and key + '_sha256' in item:
                        item[key + '_sha256'] = sha(read(item[key]))
                        affected = True
                if affected:
                    item['reviewed_at'] = '2026-12-31'
                    for key in ('assessment', 'reason'):
                        if isinstance(item.get(key), str) and note.strip() not in item[key]:
                            item[key] += note
                for value in item.values():
                    update(value)
            elif isinstance(item, list):
                for value in item:
                    update(value)
        update(data)
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


class Page(HTMLParser):
    def __init__(self, value):
        super().__init__(convert_charrefs=True)
        self.banners, self.text = [], []
        self.current = None
        self.feed(value)

    def handle_starttag(self, tag, attributes):
        attributes = dict(attributes)
        if tag == 'aside' and 'project-lifecycle-banner' in attributes.get('class', '').split():
            self.current = {'attributes': attributes, 'text': ''}
            self.banners.append(self.current)

    def handle_endtag(self, tag):
        if tag == 'aside':
            self.current = None

    def handle_data(self, value):
        self.text.append(value)
        if self.current is not None:
            self.current['text'] += value


def check_page(value, project, language):
    page = Page(value)
    assert len(page.banners) == 1, (project, 'lifecycle banner missing or duplicated')
    banner = page.banners[0]
    if project == 'blocks-for-ha':
        assert banner['attributes']['data-status'] == 'archived'
        assert ARCHIVE[language] in banner['text']
        assert all(version in banner['text'] for version in ('0.1.67', '0.1.66'))
    else:
        assert banner['attributes']['data-status'] == 'pro-current-legacy-archived'
        assert CURRENT[language] in banner['text']
        assert all(version in banner['text'] for version in ('0.1.13', '0.1.12'))
    return page


def verify(built):
    data = json.loads(RECORD.read_text(encoding='utf-8'))
    assert data['apps']['logic_studio']['stage'] == data['apps']['blocks_for_ha']['stage'] == 'deprecated'
    assert data['apps']['ha_logic_studio_pro']['stage'] == 'stable'
    for language, prefix in enumerate(PREFIXES):
        logic = read(prefix + 'projects/logic-studio/index.md')
        assert CURRENT[language] in logic and '{#' + LEGACY + '}' in logic and '{#' + PRO + '}' in logic
        assert 'stage: deprecated' in logic
        blocks = read(prefix + 'projects/blocks-for-ha/index.md')
        assert 'stage: deprecated' in blocks and '0.1.67' in blocks and '0.1.66' in blocks
        for path in (prefix + 'projects-mqtt/index.md', prefix + ('collection/ha-apps.md' if prefix else 'sammlung/ha-apps.md')):
            rows = read(path).splitlines()
            pro = next(row for row in rows if row.startswith('| [HA Logic Studio Pro]'))
            legacy = next(row for row in rows if '[UGSo Logic Studio (' in row)
            block = next(row for row in rows if '[Blocks for HA (' in row)
            assert 'deprecated' not in pro and not re.search(r'archiv', pro, re.I)
            assert 'deprecated' in legacy and 'deprecated' in block
            assert '#' + LEGACY in legacy
    if not built:
        print('Lifecycle sources verified: two legacy editors archived; Pro current in DE/EN/FR.')
        return
    checked = 0
    for language, prefix in enumerate(PREFIXES):
        for project in ('blocks-for-ha', 'logic-studio'):
            for path in sorted((DOCS / prefix / 'projects' / project).rglob('*.md')):
                html = DOCS / '.vitepress/dist' / path.relative_to(DOCS).with_suffix('.html')
                check_page(html.read_text(encoding='utf-8'), project, language)
                checked += 1
    spec = importlib.util.spec_from_file_location('navigation_check', ROOT / 'scripts/check-navigation.py')
    navigation = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(navigation)
    for locale, config in navigation.data['locales'].items():
        prefix = '' if locale == 'root' else locale + '/'
        apps = config['themeConfig']['nav'][2]['items'][1]['items']
        pro = next(item for item in apps if item.get('link') == '/' + prefix + 'projects/logic-studio/')
        legacy = next(item for item in apps if item.get('link', '').endswith('#' + LEGACY))
        blocks = next(item for item in apps if item.get('link') == '/' + prefix + 'projects/blocks-for-ha/')
        assert 'Pro' in pro['text'] and not re.search('archiv', pro['text'], re.I)
        assert all(re.search('archiv', item['text'], re.I) for item in (legacy, blocks))
    assert not Page((DOCS / '.vitepress/dist/projects/uix/index.html').read_text(encoding='utf-8')).banners
    print(f'Lifecycle build verified: {checked} editor pages, all locale menus; no archive label on Pro or unrelated UIX pages.')


def live():
    revision = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
    def get(url):
        request = urllib.request.Request(url + '?publication=' + revision, headers={'Cache-Control': 'no-cache', 'User-Agent': 'UGSo documentation publication check'})
        with urllib.request.urlopen(request, timeout=25) as response:
            assert response.status == 200
            return response.read().decode('utf-8')
    def task(item):
        domain, prefix, language, route = item
        url = domain + '/' + prefix + route
        value = get(url)
        if '/projects/' in url:
            check_page(value, route.split('/')[1], language)
        else:
            text = ''.join(Page(value).text)
            assert 'deprecated' in text and 'UGSo Logic Studio' in text and 'HA Logic Studio Pro' in text
        return url
    domains = ('https://opensource.ugso-software.de', 'https://ugso-opensource.net')
    jobs = [(domain, prefix, language, route) for domain in domains for language, prefix in enumerate(PREFIXES)
            for route in ('projects/logic-studio/', 'projects/logic-studio/user-guide', 'projects/blocks-for-ha/', 'projects/blocks-for-ha/advanced', 'projects-mqtt/', 'collection/ha-apps' if prefix else 'sammlung/ha-apps')]
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for url in pool.map(task, jobs):
            print('OK', url, flush=True)
    assert json.loads(get(domains[1] + '/deployment.json'))['revision'] == revision
    print('Both domains verified: archive/current distinction in all locales and exact mirror revision.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--app-repo', type=Path)
    parser.add_argument('--built', action='store_true')
    parser.add_argument('--live', action='store_true')
    args = parser.parse_args()
    if args.write:
        if not args.app_repo:
            parser.error('--write requires --app-repo')
        write(args.app_repo)
    verify(args.built)
    if args.live:
        live()
