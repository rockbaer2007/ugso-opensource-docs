"""Check migration examples, preview boundaries and the rendered security notice."""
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
count = 0
for locale, prefix, title in [
    ('de', 'projects/uix', 'UIX-Sicherheitsupdate'),
    ('en', 'en/projects/uix', 'UIX security update'),
    ('fr', 'fr/projects/uix', 'Mise à jour de sécurité UIX'),
]:
    for path in ['forge/sparks/lock.md', 'forge/sparks/alert.md']:
        text = (DOCS / prefix / path).read_text(encoding='utf-8')
        assert sync.code_hashes(text) == entries[path]['code_sha256'], (locale, path, 'canonical example changed')
    for path in ['forge/foundries.md', 'broker/broker.md']:
        text = (DOCS / prefix / path).read_text(encoding='utf-8')
        for block in re.findall(r'(?ms)^```[^\n]*\n(.*?)^```', text):
            assert '!secret' not in block and '!env_var' not in block, (locale, path, 'obsolete private-value example')
        assert '!uix_param' in text and '!env_var' in text, (locale, path, 'missing migration guidance')
    for path in ['concepts/context.md', 'forge/sparks/alert.md']:
        assert '10.1.0-beta.0' in (DOCS / prefix / path).read_text(encoding='utf-8'), (locale, path, 'preview version missing')
    for page in (DOCS / '.vitepress/dist' / prefix).rglob('*.html'):
        html = page.read_text(encoding='utf-8')
        banner = re.search(r'<aside[^>]*class="uix-security-banner".*?</aside>', html, re.S)
        assert banner and title in banner[0] and release in banner[0], (locale, page, 'localized security banner missing')
        count += 1
for path in ['index.html', 'en/index.html', 'fr/index.html']:
    html = (DOCS / '.vitepress/dist' / path).read_text(encoding='utf-8')
    assert '<aside class="uix-security-banner"' not in html, ('banner outside UIX', path)
print(f'UIX security review passed: canonical lock/alert examples, public YAML, preview notices and {count} localized built banners.')
