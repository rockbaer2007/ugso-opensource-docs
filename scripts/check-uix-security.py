"""Check stable release coverage, migration examples and rendered security notices."""
from pathlib import Path
import importlib.util
import json
import re

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'docs'
spec = importlib.util.spec_from_file_location('uix_sync', ROOT / 'scripts/sync-uix-english.py')
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)
manifest = json.loads((DOCS / 'public/projects/uix/canonical-review.json').read_text(encoding='utf-8'))
entries = {p['path']: p for p in manifest['pages']}
release = 'https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0'
metadata = json.loads((DOCS / 'public/projects/uix/uix-docs.json').read_text(encoding='utf-8'))
audit = json.loads((DOCS / 'public' / metadata['stable_review_report'].lstrip('/')).read_text(encoding='utf-8'))
assert audit['release_revision'] == metadata['source_revision'] == metadata['stable_review_revision']
assert metadata['stable_version'] == metadata['docs_version'] == '10.1.0'
assert metadata['stable_review_pages'] == len(audit['pages']) == 70
assert {row['path'] for row in audit['pages']} == set(entries)
assert audit['release_docs_identical_normalized_lf'] is True
assert audit['revision'] == manifest['revision'] == metadata['documentation_revision']
assert all(row['canonical_export_sha256'] == entries[row['path']]['sha256'] for row in audit['pages'])
assert audit['fenced_examples_preserved_in_all_210_locale_pages'] is True
count = 0
for locale, prefix, title in [
    ('de', 'projects/uix', 'Aktuelle stabile Version: UIX 10.1.0'),
    ('en', 'en/projects/uix', 'Current stable version: UIX 10.1.0'),
    ('fr', 'fr/projects/uix', 'Version stable actuelle : UIX 10.1.0'),
]:
    home = (DOCS / prefix / 'index.md').read_text(encoding='utf-8')
    assert '{#upgrade-10-0-0}' in home and 'GHSA-x6wc-cq9w-jrmq' in home, (locale, 'release checklist missing')
    assert all(value in home for value in ['!secret', '!env_var', 'secure_locks', '!uix_param', 'secrets.yaml']), (locale, 'migration option missing')
    quick = (DOCS / prefix / 'quick-start.md').read_text(encoding='utf-8')
    assert metadata['stable_version'] in quick and '#upgrade-10-0-0' in quick, (locale, 'quick start not current')
    admin_title = {'de': 'Administratorrechte ab 10.0.0', 'en': 'Administrator access from 10.0.0', 'fr': 'Droits administrateur depuis 10.0.0'}[locale]
    for path in ['forge/foundries.md', 'broker/broker.md']:
        assert admin_title in (DOCS / prefix / path).read_text(encoding='utf-8'), (locale, path, 'management rights missing')
    for path in ['forge/sparks/lock.md', 'forge/sparks/alert.md']:
        text = (DOCS / prefix / path).read_text(encoding='utf-8')
        assert sync.code_hashes(text) == entries[path]['code_sha256'], (locale, path, 'canonical example changed')
    for path in ['forge/foundries.md', 'broker/broker.md']:
        text = (DOCS / prefix / path).read_text(encoding='utf-8')
        for block in re.findall(r'(?ms)^```[^\n]*\n(.*?)^```', text):
            assert '!secret' not in block and '!env_var' not in block, (locale, path, 'obsolete private-value example')
        assert '!uix_param' in text and '!env_var' in text, (locale, path, 'missing migration guidance')
    for path in ['concepts/context.md', 'forge/sparks/alert.md']:
        text = (DOCS / prefix / path).read_text(encoding='utf-8')
        assert metadata['stable_version'] in text and '10.1.0-beta.0' in text, (locale, path, 'stable availability or introduction version missing')
    for page in (DOCS / '.vitepress/dist' / prefix).rglob('*.html'):
        html = page.read_text(encoding='utf-8')
        banner = re.search(r'<aside[^>]*class="uix-security-banner".*?</aside>', html, re.S)
        assert banner and title in banner[0] and release in banner[0], (locale, page, 'localized security banner missing')
        count += 1
for path in ['index.html', 'en/index.html', 'fr/index.html']:
    html = (DOCS / '.vitepress/dist' / path).read_text(encoding='utf-8')
    assert '<aside class="uix-security-banner"' not in html, ('banner outside UIX', path)
print(f'UIX security review passed: all 70 stable sources, canonical lock/alert examples, public YAML, availability notices and {count} localized built banners.')
