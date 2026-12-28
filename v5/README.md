# Security Notebook V5.0.6 PoC — Modules 1, 2, 3, 4 and 8

V5.0.6 completes the Vietnamese migration of Modules 3 and 4 from the V5.0.5 English baseline (original V4.71). Both languages contain the full lesson, including overview, explanations, Investigator, Engineer, reasoning questions and transitions. The original English lessons, illustrations (with overview 3–4 SVG canvas padding corrected), terminal commands/output, and Modules 1, 2 and 8 are retained. Images intentionally retain their original English labels. Modules 5–7 remain pending.

## Review offline

Open Security-Notebook-V5.0.6-preview.html in Chrome, Edge or Safari with JavaScript enabled. The course map and language switch work offline; illustrations are stored once for both languages.

## Build and run

Node 24 + npm:
    npm ci
    npm run build
    python3 offline.py
    python3 -m http.server 8085 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8085/. The web build serves separate pages for each lesson and language. This is the version to use for performance measurements; the offline preview is a review bundle. There are 72 localized routes plus the root.

## Source

- src/lessons/en and src/lessons/vi: matched lesson IDs, with complete English and Vietnamese lessons for the migrated modules.
- src/catalog.ts: shared bilingual course map.
- public/art: shared original English illustrations, SVG and WebP.
- src/labs and src/vi: original bilingual Module 8 labs.
- offline.py: creates the single-file preview.
- translation/: paired English and Vietnamese segment files for Modules 3–4. Code tokens are retained using placeholders. Run python3 translate.py apply (requires beautifulsoup4) to regenerate the Vietnamese MDX.
- verify.py: source parity and built page validation.

## Verification

After building, run python3 verify.py; with the HTTP server running on port 8085, run node test-layout-34.mjs for the 72 Module 3–4 language/viewport combinations. Run node migration-offline-test.mjs and node test-34.mjs to verify navigation, language switching, and Module 8 labs. The broader migration-test.mjs is retained for regression testing of all migrated modules.

No new Lighthouse performance score is claimed. Chromium checks are not equivalent to testing on a physical iPhone or Safari. V5 remains a review branch, not a replacement for the current public V4 notebook.
