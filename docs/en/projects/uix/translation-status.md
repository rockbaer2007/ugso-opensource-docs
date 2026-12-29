---
title: Translation status
description: Scope of canonical UIX documentation updates reviewed in German, English and French.
---
# Translation status

## master · 29.12.2026 · 519932d · UIX 10.1.0

All **70 canonical pages** and the navigation in `docs/mkdocs.yml` were compared with `master 519932d`. The sources are identical to today’s [stable UIX 10.1.0 release](https://github.com/Lint-Free-Technology/uix/releases/tag/v10.1.0). Compared with the notified base `eec3155`, eleven source pages and navigation changed, including Alert, relative-time context, media sources, template formatting and lock overlays. Since our last reviewed snapshot `cd57527`, only `using/themes.md` adds `uix-marketplace`; the other 69 pages and all code examples are unchanged. DE/EN/FR, source notices, versions and footers are updated. Previously preview-only features are now stable; security and upgrade guidance is preserved. [Source audit](/projects/uix/source-audit-20261229-1010.json). Checks cover sources, examples, language links, navigation and build; no new HA runtime test or independent linguistic certification. The following dated sections are historical records.


## dev · 24.12.2026 · cd57527

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


[`cd57527`](https://github.com/Lint-Free-Technology/uix/commit/cd575278a135f228e2974b498233967023137d17) — Lock overlay: `--uix-lock-z-index` now defaults to `3` instead of `10`, keeping it below the HA header and sidebar within the same stacking context. Added guidance for overlapping card content and normalization of numeric-looking output in one-shot Broker/strategy templates. Four canonical pages differ from `923e897`: [Forge](./forge/forge), [Lock](./forge/sparks/lock), [Broker directives](./broker/directives) and [Templates](./using/templates). The other 66 pages and all code examples are unchanged. Development snapshot with package manifest 10.1.0-beta.8, not a guarantee of inclusion in a published beta tag. Stable baseline remains 10.0.0. No new HA runtime test.

## dev · 22.12.2026 · 923e897

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


[`923e897`](https://github.com/Lint-Free-Technology/uix/commit/923e897cad242be9d1500e4e6c157d3315e82c12) is incorporated in [Lock spark](./forge/sparks/lock) in DE/EN/FR: confirmation-template errors prevent completion and are reported in the browser console. The commit also fixes silently failing confirmations for non-administrators. Only this canonical documentation page differs from snapshot `dcf90fc`; the other 69 pages and all lock code examples are unchanged. Development snapshot, package manifest 10.1.0-beta.2, not a release guarantee; stable baseline 10.0.0. No new HA runtime test.

## dev · 20.12.2026 · 9153bd7 / dcf90fc

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Changes [`9153bd7`](https://github.com/Lint-Free-Technology/uix/commit/9153bd7a38e1b7b4004512a49448f18210ad25ee) and [`dcf90fc`](https://github.com/Lint-Free-Technology/uix/commit/dcf90fc342632ac19f14e44d6acc6f8450f13af4) are incorporated in [templates](./using/templates) and [themes](./using/themes#media-sources) in DE/EN/FR: theme macros and debug comments for media sources, immediate unsubscribe after the last consumer, and failed shared-subscription retries after five seconds with backoff up to one minute. The other 68 canonical pages are unchanged from the previous snapshot. Development snapshot, package manifest 10.1.0-beta.1; not a guarantee of inclusion in an already published beta tag. Stable baseline remains **10.0.0**. Sources and unchanged code examples reviewed; no new HA runtime test.

## 10.1.0-beta.1 · 18.12.2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Media sources from 10.1.0-beta.1: Changes `92154b2` and `188a8c0` were compared with [images](./using/images), [themes](./using/themes#media-sources) and [view backgrounds](./using/view-backgrounds) and incorporated in DE/EN/FR. Coverage includes URL/CSS variables, templates, refresh, failures and fallbacks, private media and background layers. The stable baseline remains **10.0.0**. Sources and examples were reviewed; no new HA runtime test.

## Release tag 10.0.0 rechecked · 16 December 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


All **69 Markdown pages** from immutable tag [`v10.0.0` / `25e1f32`](https://github.com/Lint-Free-Technology/uix/tree/v10.0.0/docs/source) are present. Compared with documented preview `a36e175`, **62 pages have identical content**; seven differ in availability notices, relative-time context or Alert links. The additional Alert page is preview-only. Source hashes were compared against Git with LF/CRLF normalization; assets are unchanged between these revisions.

Added an [upgrade checklist](./index#upgrade-10-0-0), explicit administrator requirements for Foundry/Broker management and security-advisory links. Corrected stale current-version notices in the quick start and information boxes. Migration covers blocked secret/environment values, include boundaries, public parameters, private locks, HA restart and checks with different user permissions. Security banners and preview separation remain. DE/FR are aligned; existing code examples are unchanged.

[Release comparison report](/projects/uix/source-audit-20261216-1000.json). Scope: source coverage, technical references, examples, language links, links and build. No new HA runtime test or independent linguistic certification. The following entries are historical reviews.

## Security release 10.0.0 and preview · 15 December 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Canonical notices `06260ef`, `1e55b01`, `4fd07ef` and `335a7cd` are incorporated. The stable baseline is **UIX 10.0.0**, `master 1e55b01`; separately labelled preview documentation is compared through **10.1.0-beta.0**, `dev a36e175`. Coverage includes **70** source pages: 69 stable pages and the new Alert preview page. Updates cover YAML security, `!uix_param`, `secure_locks`, backend retry handling and browser log limits. Relative-time contexts and Alert require the preview. All UIX pages include a localized security banner. English is synchronized and German/French have received an editorial review. This is a documentation review, not a Home Assistant runtime test.

## Stable UIX 9.2.0 · 2026-12-03

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Based on [UIX 9.2.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v9.2.0), released 2026-12-02, revision `2f85e9c`. **Home Assistant 2026.12.0 or later is required.** All 69 canonical pages, navigation, images and examples are unchanged from `ea3370d`; merge `8fe0b43` is also covered.

Current home pages, quick start, footer, provenance and metadata now identify the stable release. Former 9.2 beta availability notices have been normalized to stable availability. Toast additions belong to 9.2.0 according to the release; the previous 9.1.0-beta.3 notice was corrected editorially. Technical identifiers and code examples are preserved. [Source comparison](/projects/uix/source-audit-20261203-920.json). Dated sections below are historical reviews. No new HA runtime test.

## Canonical comparison: 6a2bad2 / 675a633

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Reviewed on **2026-11-27** through `dev` revision [6a2bad250e1a](https://github.com/Lint-Free-Technology/uix/commit/6a2bad250e1af75b058353a22371154df23474c8): **69** canonical pages. German now documents strategies, Configuration/Entities/Home Summary Sparks, inspectors, examples, navigation and five new images. All 30 code blocks in the three new Spark pages are unchanged. English is synchronized; French contains corresponding summaries and original examples. The subsequent beta notes identify availability in **9.2.0-beta.3**.

Also covered since the previous review: toast icon/supporting-text/keep-open options and the updated lock notification script using `$uix.*` substitutions. [Source comparison](/projects/uix/source-audit-20261127.json). Stable baseline remains **9.1.0**. This is a documentation review, not a new HA runtime test.

## Editorial content review

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Translations are also read against the recorded reference for meaning, prerequisites, defaults and limitations; discovered contradictions are corrected. “Content reviewed” applies only to the recorded text. Changing the reference or translation requires another review. See the current [per-page status](/en/documentation-status) and the [hash-bound assessments](/documentation-semantic-review.json).

Corrections to supplemental examples, including `dissolve_target`, and editorial corrections to English source prose are explicitly identified. The original canonical snapshot remains recorded separately. This is not independent linguistic certification or a new HA runtime test. Older reports below describe their historical scope.

## Canonical comparison and outstanding findings — 20 November 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


The stable version is now [UIX 9.1.0](https://github.com/Lint-Free-Technology/uix/releases/tag/v9.1.0), release revision `ca36726`. All **66** canonical pages were compared with [`dev fb36536`](https://github.com/Lint-Free-Technology/uix/commit/fb36536e5836d595637fbf3bc253d5fc0d3ed8d6), whose documentation is identical to the release. Since `3e330667`, **four pages changed and 62 remain unchanged**. Navigation, media and all code examples are unchanged.

- `26494fc0d752`: the badge update was already incorporated on 19 November and remains intact.
- `154de19563f4`: Lock Spark also blocks pointer interaction on the styled element border; DE/EN/FR now state this explicitly.
- `bfc0f051b174`: obsolete beta availability notes for contexts, desktop sidebar tabs and footer configuration were removed. These features are documented as part of the stable release.

The two outstanding English findings on the [documentation status page](/en/documentation-status) concerned version differences in `concepts/context.md` and `extras/custom-sidebar-panels.md`. Source references, availability and stable-version information were corrected in the actual content, rather than merely classifying the pages as reviewed. The status report is regenerated with current hashes and the actual outstanding count; its outdated fixed review date was corrected too.

[Source comparison of 20 November](/projects/uix/source-audit-20261120.json). Checks cover source coverage, technical identifiers, examples, media, language links, navigation and the build. They are not an independent linguistic certification or a Home Assistant runtime test. Older sections below record their historical state.

## Complete canonical comparison — 19 November 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


All **66** canonical Markdown pages were compared with [`dev 3e330667`](https://github.com/Lint-Free-Technology/uix/commit/3e330667ff27cedcbb84a1f4d370a35b809d2702). Since `df5f4d6`, **three pages changed and 63 are unchanged**. No pages were added or removed; canonical navigation and media are unchanged.

- `26494fc0d752`: badge lock overlays target the rendered `hui-badge` surface; default `left: 24px`, no vertical offset. Explicit `icon_position` replaces the entire default. The canonical example and table were added to DE/FR.
- `c2f284917609`: dialog/notification `params` are limited to **512 KiB**, omitting complete top-level values from largest to smallest. Smaller details such as `params.repository` survive when `params.marketplace` is omitted.
- The full comparison also caught `forge.bottom` and template support for `max_width`/`bottom`, available **from 9.1.0-beta.5** (`f905e7036d7d`, `c8cde9254807`). Defaults and the `calc(100vh - 100px)` example are synchronized.

The English mirror covers all 66 current source pages with unchanged code examples. DE/FR incorporate the actual updates while preserving editorial summaries and reviewed cache clarifications. The [source audit](/projects/uix/source-audit-20261119.json) records the comparison. **UIX 9.0.0 / HA 2026.11.0 minimum** remains the stable baseline; **9.1.0-beta.8** identifies the documented `dev` source snapshot, not a new stable release.

Checks cover source coverage, technical identifiers, examples, media, navigation and the documentation build. They do not certify sentence-by-sentence or independent linguistic equivalence and are not a Home Assistant runtime test.

## Canonical update · 2026-11-12

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Preview revision [df5f4d6](https://github.com/Lint-Free-Technology/uix/commit/df5f4d67ecbd36c37fca96f4bb2df5d0e14dc16c) removes element configuration defaults and states the minimum version for the desktop new-tab option.

## Review on 9 November 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


[UIX contexts](./concepts/context) covers inheritance, precedence of direct configuration, entity-name rules and debugging. The concepts and themes guides link to the new page. The review covers **67** canonical pages through **9.1.0-beta.2**.

[602a017](https://github.com/Lint-Free-Technology/uix/commit/602a017124bf52d370c800080065bf9d13783891) · [509b2c2](https://github.com/Lint-Free-Technology/uix/commit/509b2c2475ce6b574876a8353f88aedf87e7b2e3)

## Review on 8 November 2026: element configuration defaults

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


The notices [0c09117](https://github.com/Lint-Free-Technology/uix/commit/0c09117ef5af41c0eeb81831e13183bfb7f3d6a0) and [e28976f](https://github.com/Lint-Free-Technology/uix/commit/e28976f96db019e009c4c604e80c0885c1b3ea67) are incorporated. The complete archived `dev e28976f` tree contains **66** canonical Markdown pages. Compared with `e7b5bdd`, Element configuration defaults is new and the custom sidebar guide removes a preview notice. The other 64 pages and media are unchanged; the new navigation entry is included.

DE/FR include the complete new guide: UI/YAML configuration, Glance entities, compact entity strings and dot-separated object paths such as `group_config.name`. Existing values take precedence; array indexes and overlapping paths are not supported. All three YAML examples match the source. EN, navigation, overview and footer are updated. **UIX 9.0.0 / HA 2026.11.0 minimum** remains the stable baseline; the new documentation comes from **dev / 9.1.0-beta.1**. This is documentation verification, not a new HA runtime test.



## Review on 7 November 2026: desktop tabs in preview 9.1.0-beta.0

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Reviewed notifications: [1d53592](https://github.com/Lint-Free-Technology/uix/commit/1d53592b241ec8666b34d67056671bb37d1c2a1f) / [e7b5bdd](https://github.com/Lint-Free-Technology/uix/commit/e7b5bdd811a53960e9559c53a354c7855c537286). The complete archived `dev` source tree contains **65** canonical Markdown pages. Only [Custom sidebar panels](./extras/custom-sidebar-panels) changed in content since `f63ebbd`; 64 pages, navigation and media are unchanged. Content comparison accounts for different line endings.

**Open in new tab (desktop only)** applies to internal HA paths in desktop browsers. Companion navigates within the app; website URLs do not use this option. If the desktop browser blocks the new tab, the HA path opens in the current tab. This new behavior is explicitly documented **from 9.1.0-beta.0**. **9.0.0 / HA 2026.11.0 or later** remains the stable baseline; the preview is not presented as a stable release.

EN is synchronized with the changed source page; DE/FR and their overviews are updated. Unchanged English pages retain their still-valid older source notices. Source and translation manifests are updated. This is a documentation review, not a new HA runtime test.


## Review of 5 November 2026 against UIX 9.0.0

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


All **65** canonical source pages were compared with [`master f63ebbd`](https://github.com/Lint-Free-Technology/uix/commit/f63ebbdda5294fe0b9d31d89d4942496ebe55722). Since our recorded `e4a1caa` baseline, **eight pages changed** and 57 remained identical. `dev ef414d9` contains identical documentation, including navigation and media. Notifications `fa4a427`, `5c253f9`, `4768bff`, `f63ebbd` and `99293d1` are covered. No additional documentation differences were found on the current branches.

- **UIX 9.0.0** became stable on 4 November 2026 and requires **Home Assistant 2026.11.0 or later**. Current pages now identify the former preview features as stable.
- **Marketplace** installs UIX and adds its service. Manual setup has separate instructions. Marketplace removal also removes Foundries, custom sidebar panels and service settings.
- **Frame panels** now use `a0d7b954_tailscale` in the example. The former HACS styling example was removed from the current reference.
- **Contributions** distinguish `feat!:`/`BREAKING CHANGE: ...` for major releases from `feat(major):` for minor releases.
- **Forge, popover timeout and sidebar links** are stable 9.0.0 features. Landing pages, footers, metadata and the English source mirror are synchronized. The notified Forge animation was checked against the source.

The previous documentation and original sources were backed up. Verification covers source changes, translations, technical identifiers, code, media and links. This documentation review does not include a Home Assistant runtime test.

## Review of 2 November 2026: 9.0.0-beta.8 preview

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Notifications `f769f06`, `2782a71`, `1f69b99` and `e4a1caa` were reviewed through [canonical revision e4a1caa](https://github.com/Lint-Free-Technology/uix/commit/e4a1caa6437f88282cfe04d768d3c11df387fc42). Comparing all **65** source pages identified three changed pages and one relocated page. English is synchronized; German and French cover the changes.

- [Popover timeout](./extras/uix-actions#popover-show-an-anchored-home-assistant-popover), from **beta.7**: milliseconds, `0`–`2147483647`, individual timer unaffected by interaction, no footer actions or form submission on expiry.
- [Custom sidebar panels](./extras/custom-sidebar-panels), external targets and new tabs from **beta.8**: accepted URL schemes, return to the previous HA page, and current-tab fallback when blocked.
- Page/navigation moved to **Extras**; old routes remain as compatibility links. Landing pages, footers and review records updated. Reviewed cache clarification preserved.
- **Stable remains 8.4.0 / HA 2026.10.0 minimum**. New preview additions require **HA 2026.11.0b0 or later**. Historical feature versions remain unchanged.

Previous sources backed up. Source, identifier, code-example, build and link checks; no HA runtime test.

## Review of 31 October 2026: 65 source pages, 9.0.0-beta.6 preview

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


The notified revisions [`964f440`](https://github.com/Lint-Free-Technology/uix/commit/964f4402b6f263a5deac53327b825a85cb3e3e72), [`e6fb84d`](https://github.com/Lint-Free-Technology/uix/commit/e6fb84dd715ea4bac9a330357705897ea8d44690) and [`25aec39`](https://github.com/Lint-Free-Technology/uix/commit/25aec397f873e566c2ead0201d819595854405ab) were compared with the previous reviewed source. All **65** source paths are covered. English was synchronized; German and French cover the actual content changes.

- Complete translated [custom sidebar panels](./using/custom-sidebar-panels) page, available **from 9.0.0-beta.6**, including setup, administrator option, internal targets, stable URLs, editing/deleting, personal order and history behavior. Added to indexes and navigation.
- Forge migration explicitly names **Convert to visual editor** and moves only `element.type` to `element_base.type`.
- Upstream also removed the forced automation YAML-mode examples. DE/FR retain them only in a clearly historical collapsed section for existing links.
- Landing pages, footers, review records and `llms.txt` now agree. **Stable remains 8.4.0**, released 7 October 2026, revision `71b8ccd`, requiring **Home Assistant 2026.10.0**. **9.0.0-beta.6 / e6fb84d** identifies the separately reviewed documentation preview. Historical introduction versions and cache clarifications are preserved.

Backed up before editing. Source comparison, page coverage, technical identifiers, build and local links/language metadata are checked; unchanged pages were not retranslated and no Home Assistant runtime test was performed.

## Content review of 27 October 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


The remaining DE/EN/FR inventory findings have [individual assessments](/documentation-review.json). The canonical English preview is retained. Two contradictory cache paragraphs were corrected against the implementation: `clear-cache` preserves `localStorage` and the Browser Mod identity. The source/code record now explicitly documents these editorial corrections.

Eighteen French reference pages include 199 additional configurations from the German examples, with French headings and unchanged technical values. Missing theme, Foundry, DOM-path and browser-override explanations were added, and a remaining English theme paragraph was translated into French. Historical version annotations and different editorial structures are recorded as reviewed differences. Stable and preview documentation remain distinct. This review does not constitute a new Home Assistant runtime test.

## Translation content review — 26 October 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


All **64 canonical pages** were checked again against [English source `26e54e6`](https://github.com/Lint-Free-Technology/uix/tree/26e54e6d4973231a393933e6479ed1b03cc86cd3/docs/source). The `dev` source has not changed since the previous review; the original website still identifies **9.0.0-beta.2**. The stable baseline remains **8.4.0**.

- Corrected German section-background variables/configuration, the `custom:mod-card` fallback warning, template-debug marker and 20-second cache cooldown.
- Added full Badge and Broker Badge/Lock/Action Handler examples in DE/FR. Corrected the French Tooltip arrow-size theme fallback and added its theme-debugging context.
- Expanded German Foundry anchors/includes/secrets/merge and empty-billet examples, throttling, section/footer constraints, Background adapters, Map filtering, Event merging and embedded More-info. Corrected Lock/Overlay position defaults and Overlay border radius.
- The [page review record](/projects/uix/translation-review.json) preserves source and translation hashes. Page counterparts, table keys and the added examples were checked; build/link/media/language checks run separately. Copied technical examples and configuration identifiers retain their original spelling.

DE/FR remain editorial translations with some condensed sections. This is not independent translation certification or a Home Assistant runtime test. EN language navigation continues to open the original documentation in a separate tab.

## Full review — 22 October 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


All **64 canonical Markdown pages** were compared against frozen [English revision `26e54e6`](https://github.com/Lint-Free-Technology/uix/tree/26e54e6d4973231a393933e6479ed1b03cc86cd3/docs/source). Since the previous `e2e0701` preview review, only the Forge reference, Foundries and Forge overview changed; the other 61 source pages are unchanged. The stable release remains **8.4.0**; the reviewed preview is **9.0.0-beta.2**.

- **EN:** all 64 pages now contain the full original English content instead of placeholders. Admonitions, anchors, links and media are adapted for this site with CC BY 4.0 attribution. The [review manifest](/projects/uix/canonical-review.json) records source/output hashes; code blocks are compared with normalized outer indentation, trailing whitespace and line endings.
- **DE/FR:** added Broker Badge, Text content, Lock and Action handler; extended Forge type anchors, Foundry native bases and blank badges. French Tooltip gains missing options, scrolling and current CSS defaults.
- **DE:** corrected Foundry examples (`uix_foundries`, top-level `foundry`, `forge.billets`, Native type matching, Spark merging and macro `returns`) and Card-mod compatibility/migration FAQ through 4.2.1. Added browser event actions, cache retention, integration dependencies, state throttling, billet precedence and missing Spark CSS options.
- Every canonical page has DE/EN/FR counterparts. The legacy English `style-custom-panels` route links to `style-frame-panels`. Missing original media are included; language links, references and local images are checked.

This is a source/content/documentation review. DE/FR remain editorial translations rather than line-identical copies or independently certified translations. No HA system was accessed or changed. Stable metadata remains 8.4.0; preview version/revision are separate. The earlier targeted Forge review is preserved below as history.

## Forge review — 22 October 2026

> **Historical review.** Version references in this section describe the review date shown. Current stable version: **UIX 10.1.0**.


Canonical `dev` [change `1badf70befb9`](https://github.com/Lint-Free-Technology/uix/commit/1badf70befb9c9d3d7b06c0eced75af7d552aff1) adds the Forge visual editor availability note for **9.0.0-beta.2**. Our pages lacked the corresponding editor section. A source-reviewed summary now covers Native, Forge, Element, Foundry and Export in **DE/EN/FR**, including `element_base`/`element`, type anchors, null/disable semantics and YAML-only limits.

The English Forge page is no longer a placeholder for this section. The full canonical reference remains linked. This is not a complete retranslation of all UIX pages or all `dev` changes. Stable baseline, release metadata and footer remain unchanged; the previous broader preview review through 9.0.0-beta.0 is separate from this targeted Forge review. Documentation-only update, without HA installation or runtime testing.

Earlier review history remains on the [German status page](/projects/uix/translation-status) and [French status page](/fr/projects/uix/translation-status).
