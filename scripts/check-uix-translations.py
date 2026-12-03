"""Record/verify UIX source coverage and technical identifiers, not linguistic certification.

Write after a reviewed update: --write --source PATH/TO/ARCHIVED/docs/source
Verify recorded translation hashes and table identifiers: no arguments.
"""
from pathlib import Path
import argparse
import hashlib
import json
import re
from datetime import date

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
RECORD = DOCS / "public/projects/uix/translation-review.json"


def digest(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def table_keys(text):
    text = re.sub(r"(?ms)^```[^\n]*\n.*?^```", "", text)
    return sorted({key for line in text.splitlines() if line.startswith("|")
                   for key in re.findall(r"`([^`]+)`", line.split("|", 2)[1])})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--source", type=Path)
    parser.add_argument("--review-date", help="Review date for --write (YYYY-MM-DD)")
    args = parser.parse_args()
    canonical = json.loads((DOCS / "public/projects/uix/canonical-review.json").read_text(encoding="utf-8"))
    if args.write and not args.source:
        parser.error("--write requires the archived canonical --source tree")
    previous = None if args.write else json.loads(RECORD.read_text(encoding="utf-8"))
    if previous and previous["source_revision"] != canonical["revision"]:
        raise SystemExit("Translation review uses a different canonical revision")
    previous_pages = {p["path"]: p for p in previous["pages"]} if previous else {}
    result = []
    for entry in canonical["pages"]:
        path = entry["path"]
        english = (DOCS / "en/projects/uix" / path).read_text(encoding="utf-8")
        if digest(english) != entry["english_sha256"]:
            raise SystemExit(f"Unreviewed English adaptation: {path}")
        if args.source:
            source = args.source / path
            if hashlib.sha256(source.read_bytes()).hexdigest() != entry["sha256"]:
                raise SystemExit(f"Canonical source differs: {path}")
        item = {"path": path, "source_sha256": entry["sha256"], "table_identifiers": table_keys(english)}
        for locale, base in (("de", "projects/uix"), ("fr", "fr/projects/uix")):
            text = (DOCS / base / path).read_text(encoding="utf-8")
            if path == "concepts/context.md":
                examples = lambda value: re.findall(r"(?ms)^```[^\n]*\n(.*?)^```", value)
                if examples(text) != examples(english):
                    raise SystemExit(f"Context examples differ from canonical English: {locale}/{path}")
                if "&{.parentNode.host._entry.platform='group'} ha-more-info-info $" not in text or '`hass`' not in text:
                    raise SystemExit(f"Missing context host path or hass prerequisite: {locale}/{path}")
                if text.count('::: info\n') < 2 or text.count('9.2.0') < 2 or '9.2.0-beta.' in text:
                    raise SystemExit(f"Missing stable 9.2.0 availability notices: {locale}/{path}")
            if path == "broker/rules.md":
                # These canonical examples use indented code, not fenced blocks.
                # Guard keys and values independently of translated prose/hash approval.
                for pattern in (
                    r"(?m)^\s*rules:\n\s+- type: user_is_admin\s*$",
                    r"(?m)^\s*- type: user\n\s+match: wall-\*\n\s+- type: user_is_admin\n\s+match: false\s*$",
                ):
                    if not re.search(pattern, text):
                        raise SystemExit(f"Missing or translated user-rule YAML keys: {locale}/{path}")
                if re.search(r"(?m)^ {4,}- tapez", text):
                    raise SystemExit(f"Translated key in indented YAML example: {locale}/{path}")
            if path == "forge/sparks/background.md":
                # Supplemental translated examples must use the actual API forms.
                # Invalid older examples were preserved by the former parity check.
                blocks = re.findall(r"(?ms)^```[^\n]*\n(.*?)^```", text)
                for block in blocks:
                    if re.search(r"dissolve_target:\s*opacity\(", block) or re.search(r"(?m)^\s*- (?:background|box-shadow)\s*$", block):
                        raise SystemExit(f"Invalid dissolve_target example: {locale}/{path}")
                if "dissolve_target: opacity_50" not in text or "- background: none" not in text:
                    raise SystemExit(f"Missing corrected dissolve_target examples: {locale}/{path}")
            missing = [key for key in item["table_identifiers"] if key not in text]
            if missing:
                raise SystemExit(f"Missing {locale} technical identifiers in {path}: {missing}")
            item[locale + "_sha256"] = digest(text)
            item[locale + "_example_blocks"] = len(re.findall(r"(?ms)^```[^\n]*\n.*?^```", text))
            if previous and previous_pages.get(path, {}).get(locale + "_sha256") != item[locale + "_sha256"]:
                raise SystemExit(f"Translation changed since the recorded review: {locale}/{path}")
        result.append(item)
    if len(result) != 69:
        raise SystemExit("Expected the reviewed 69 canonical source pages")
    if args.write:
        RECORD.write_text(json.dumps({
            "reviewed_at": date.fromisoformat(args.review_date).isoformat() if args.review_date else date.today().isoformat(),
            "source_revision": canonical["revision"],
            "scope": "Editorial technical-reference review; page coverage, table identifiers, defaults and selected missing examples",
            "limitations": "Translations retain editorial summaries. Not sentence-by-sentence identity, independent linguistic certification or a Home Assistant runtime test.",
            "pages": result,
        }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"UIX translation check passed: {len(result)} DE/FR page pairs, source coverage, technical identifiers and recorded hashes.")


if __name__ == "__main__":
    main()
