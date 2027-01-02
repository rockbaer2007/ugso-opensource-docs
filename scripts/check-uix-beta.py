"""Freeze/verify the separate UIX beta supplement without changing stable docs.

Write reviewed source records: --write --source-repo PATH/TO/uix
Verify sources, examples and built links: --built
"""
import argparse
import hashlib
import importlib.util
import json
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'docs/public/projects/uix-beta-11'
RECORD = PUBLIC / 'source-review.json'
VERSION = '11.0.0-beta.3'
TAG = 'v' + VERSION
REVISION = '0380f8449ca153a50e9de77d17dbb1277c058c2b'
LOCK_PAGES = ('docs/source/broker/directives.md', 'docs/source/forge/forge.md', 'docs/source/forge/sparks/lock.md')
STABLE = 'e4534ac1'
PREFIXES = ('projects/uix-beta-11', 'en/projects/uix-beta-11', 'fr/projects/uix-beta-11')


def digest(value):
    return hashlib.sha256(value).hexdigest()


def git(repo, *args):
    return subprocess.check_output(['git', '-C', str(repo), *args])


def stable_hash():
    value = hashlib.sha256()
    for prefix in ('projects/uix', 'en/projects/uix', 'fr/projects/uix', 'public/projects/uix'):
        for path in sorted((ROOT / 'docs' / prefix).rglob('*'), key=lambda item: item.relative_to(ROOT / 'docs').as_posix()):
            if path.is_file():
                value.update(path.relative_to(ROOT / 'docs').as_posix().encode())
                value.update(path.read_bytes().replace(b'\r\n', b'\n'))
    return value.hexdigest()


def write(repo):
    # Refuse to record accidental edits to the published stable source tree.
    subprocess.run(['git', '-C', str(ROOT), 'diff', '--exit-code', STABLE, '--',
                    'docs/projects/uix', 'docs/en/projects/uix', 'docs/fr/projects/uix',
                    'docs/public/projects/uix'], check=True, stdout=subprocess.DEVNULL)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    revision = git(repo, 'rev-parse', TAG + '^{commit}').decode().strip()
    assert revision == REVISION, 'The beta.3 tag no longer matches the reviewed release.'
    previous_delta = git(repo, 'diff', '--name-only', 'v11.0.0-beta.2', TAG, '--', 'docs/source', 'docs/mkdocs.yml').decode().splitlines()
    assert not previous_delta, 'Review new canonical page/navigation changes before publishing.'
    delta = git(repo, 'diff', '--name-only', 'v11.0.0-beta.0', TAG, '--', 'docs/source').decode().splitlines()
    assert delta == list(LOCK_PAGES)
    changed = git(repo, 'diff', '--name-status', '519932d1', TAG, '--', 'docs/source').decode().splitlines()
    pages = []
    for line in changed:
        status, path = line.split('\t')
        ref = '519932d1' if status == 'D' else TAG
        raw = git(repo, 'show', f'{ref}:{path}')
        pages.append({'path': path, 'change': status, 'source_ref': ref, 'sha256': digest(raw)})
    assert len(pages) == 16
    blocks = lambda text: re.findall(r'(?ms)^```yaml\n(.*?)^```', text)
    config = git(repo, 'show', f'{TAG}:docs/source/forge/sparks/config.md').decode()
    context = git(repo, 'show', f'{TAG}:docs/source/concepts/context.md').decode()
    locks = git(repo, 'show', f'{TAG}:docs/source/forge/sparks/lock.md').decode()
    examples = {}
    for name, source, needle, text in [
        ('maintenance-exclusions.yaml', 'forge/sparks/config.md', '# Foundry: maintenance-exclusions', config),
        ('filtered-home.yaml', 'forge/sparks/config.md', 'title: Filtered Home\n', config),
        ('entity-name.yaml', 'concepts/context.md', 'request: [device]\n', context),
        ('secure-locks.yaml', 'forge/sparks/lock.md', '  conditional:\n', locks),
    ]:
        matches = [block for block in blocks(text) if needle in block
                   and (name != 'entity-name.yaml' or block.startswith('entity_name:\n'))]
        assert len(matches) == 1, (name, len(matches))
        raw = (matches[0].strip('\n') + '\n').encode()
        (PUBLIC / name).write_bytes(raw)
        examples[name] = {'canonical_page': source, 'sha256': digest(raw)}
    record = {
        'version': VERSION, 'channel': 'prerelease', 'reviewed_at': '2027-01-02',
        'source_tag': TAG, 'source_revision': revision,
        'notification_revisions': ['b4b1d04d0fb81ff668153801249ef374d7e80159', 'f59864e10e800548faaa9aaa68133032239d0753',
                                   '5ba507e3b97cbbf3638af24ffad78a7f941328f1', '29cfe67c82c354a765982797fe088b929e70cf05'],
        'previous_supplement': '11.0.0-beta.2',
        'changed_since_previous': previous_delta,
        'changed_since_beta0': delta,
        'runtime_fix_revision': '7032a97548a781f529c988bc0f2e290dbfad905a',
        'runtime_sources': [
            {'path': path, 'source_ref': TAG, 'sha256': digest(git(repo, 'show', f'{TAG}:{path}'))}
            for path in ('src/helpers/hass.ts', 'src/ll-custom-actions.ts')
        ],
        'release_notes': [
            {'tag': tag, 'source': 'CHANGELOG.md', 'sha256': digest(git(repo, 'show', f'{tag}:CHANGELOG.md')),
             'url': 'https://github.com/Lint-Free-Technology/uix/releases/tag/' + tag}
            for tag in ('v11.0.0-beta.1', 'v11.0.0-beta.2', TAG)
        ],
        'stable_version': '10.1.0', 'stable_source_guard': stable_hash(),
        'integration_minimum_home_assistant_version': json.loads(git(repo, 'show', f'{TAG}:hacs.json'))['homeassistant'],
        'minimum_ha_for_tools_and_hidden_entities': '2027.1.0',
        'scope': 'Localized changes/migration supplement, not a complete duplicate of unchanged stable documentation or a runtime test.',
        'pages': pages,
        'navigation': {'path': 'docs/mkdocs.yml', 'sha256': digest(git(repo, 'show', f'{TAG}:docs/mkdocs.yml'))},
        'examples': examples,
        'locales': {prefix: digest((ROOT / 'docs' / prefix / 'index.md').read_bytes().replace(b'\r\n', b'\n')) for prefix in PREFIXES},
    }
    RECORD.write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    # Explicit --write records the reviewed beta pages in the existing ledgers;
    # all unrelated assessments and source hashes remain untouched.
    for name in ('documentation-content-review.json', 'documentation-semantic-review.json'):
        path = ROOT / 'docs/public' / name
        ledger = json.loads(path.read_text(encoding='utf-8'))
        found = [page for page in ledger['pages'] if page['source'] == PREFIXES[0] + '/index.md']
        assert {page['target'] for page in found} == {prefix + '/index.md' for prefix in PREFIXES[1:]}
        for page in found:
            for kind in ('source', 'target'):
                page[kind + '_sha256'] = digest((ROOT / 'docs' / page[kind]).read_bytes().replace(b'\r\n', b'\n'))
            page['reviewed_at'] = '2027-01-02'
            note = ('Reviewed beta.3 at 0380f84 and runtime fix 7032a97: state subscriptions apply only to custom popover cards; '
                'closing stops them, direct removal stops them at the next update, and a failing card does not block other consumers. '
                'Older plain-state HA handling retained. No canonical page/navigation change from beta.2; all four examples and the entire '
                'stable 10.1.0 tree preserved. Upstream regression tests and test HA version distinguished from local runtime evidence.')
            if note not in page.get('revalidation_note', ''):
                page['revalidation_note'] = (page.get('revalidation_note', '') + ' ' + note).strip()
        path.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


class Built(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.links, self.text = [], []
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        if tag == 'link':
            self.links.append(dict(attrs))

    def handle_data(self, data):
        self.text.append(data)


def verify(built):
    record = json.loads(RECORD.read_text(encoding='utf-8'))
    assert record['version'] == VERSION and record['channel'] == 'prerelease'
    assert record['source_tag'] == TAG and record['source_revision'] == REVISION
    assert record['previous_supplement'] == '11.0.0-beta.2' and record['changed_since_previous'] == []
    assert record['changed_since_beta0'] == list(LOCK_PAGES)
    assert record['runtime_fix_revision'] == '7032a97548a781f529c988bc0f2e290dbfad905a'
    assert {source['path'] for source in record['runtime_sources']} == {'src/helpers/hass.ts', 'src/ll-custom-actions.ts'}
    assert len(record['pages']) == 16
    assert record['stable_version'] == '10.1.0'
    assert record['integration_minimum_home_assistant_version'] == '2027.1.0.dev0'
    assert stable_hash() == record['stable_source_guard'], 'Stable UIX content changed; review preservation before publishing.'
    if built:
        published = ROOT / 'docs/.vitepress/dist/projects/uix-beta-11/source-review.json'
        assert json.loads(published.read_text(encoding='utf-8')) == record, 'Build contains stale beta source metadata.'
    for name, example in record['examples'].items():
        raw = (PUBLIC / name).read_bytes().replace(b'\r\n', b'\n')
        assert digest(raw) == example['sha256'], (name, 'canonical example changed')
        assert b'- type: home-summary' not in raw
    common = ['2027.1.0', '2027.1.0.dev0', '2026.12.0', 'b4b1d04', 'f59864e', 'uix-tools-virtualizer',
              'setThrottleOverride()', 'hassThrottleEnable', 'hassThrottleMs',
              'maintenance_hidden_entities', 'climate_hidden_entities', 'light_hidden_entities',
              'hidden_entities', 'ha-skeleton-overlay', 'request: [device, entity]',
              'panel.globalTheme', 'card_mod', 'forge.grid_options', 'CC BY 4.0',
              '5ba507e', '29cfe67', '0380f84', '7032a97', 'popover', 'type: custom:…', 'hass.states', '2027.1.0b0',
              'uix_locks', 'secure_locks: conditional',
              'uix-broker-ready', 'debug: true', 'ha-list-item-button',
              'startup lock detached; retrying anchor', 'startup lock recovered',
              'startup lock recovery skipped', 'startup lock recovery incomplete']
    for prefix, stable_title in zip(PREFIXES, ['Aktuelle stabile Version: UIX 10.1.0',
                                             'Current stable version: UIX 10.1.0',
                                             'Version stable actuelle : UIX 10.1.0']):
        path = ROOT / 'docs' / prefix / 'index.md'
        raw = path.read_bytes().replace(b'\r\n', b'\n')
        assert digest(raw) == record['locales'][prefix], (prefix, 'supplement needs review')
        text = raw.decode()
        assert stable_title in text and 'UIX ' + VERSION in text
        assert all(token in text for token in common), prefix
        assert text.count('<<< @/public/projects/uix-beta-11/') == 4, prefix
        if built:
            page = Built(ROOT / 'docs/.vitepress/dist' / prefix / 'index.html')
            visible = ''.join(page.text)
            assert stable_title in visible and '2027.1.0.dev0' in visible
            assert 'path: /maintenance_hidden_entities' in visible and 'request: [device]' in visible
            assert "is_state('input_boolean.test_boolean', 'on')" in visible
            assert 'startup lock recovery incomplete' in visible and 'UIX ' + VERSION in visible
            assert '7032a97' in visible and 'hass.states' in visible
            canonical = 'https://opensource.ugso-software.de/' + prefix + '/'
            assert any(item.get('rel') == 'canonical' and item.get('href') == canonical for item in page.links)
            for language, target in zip(('de', 'en', 'fr'), PREFIXES):
                assert any(item.get('hreflang') == language and item.get('href') == 'https://opensource.ugso-software.de/' + target + '/' for item in page.links)
    for path in ('docs/.vitepress/config.mts', 'docs/.vitepress/navigation.ts'):
        text = (ROOT / path).read_text(encoding='utf-8')
        assert VERSION + ' – Beta' in text and '11.0.0-beta.2 – Beta' not in text
    if built:
        spec = importlib.util.spec_from_file_location('content_review', ROOT / 'scripts/check-content-review.py')
        checker = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(checker)
        checker.check_built_links([{'target': prefix + '/index.md'} for prefix in PREFIXES])
    print('UIX beta check passed: DE/EN/FR supplement, frozen examples, version boundaries and unchanged stable content' + ('; rendered examples and links verified.' if built else '.'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--source-repo', type=Path)
    parser.add_argument('--built', action='store_true')
    args = parser.parse_args()
    if args.write:
        if not args.source_repo:
            parser.error('--write requires --source-repo')
        write(args.source_repo)
    verify(args.built)
