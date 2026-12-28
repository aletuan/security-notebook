# Security Notebook V5.0.9 PoC — Modules 1–8

V5.0.9 fixes SVG viewport clipping and adds clearance below tight illustrations in both languages. Raster artwork is preserved.

V5.0.8 optimizes the bilingual 8.1 alert lab. The log list initializes near the viewport or on keyboard focus and updates on filter changes. Slider input updates only the alert and chart.

V5.0.7 migrates Modules 5 (Identity and access), 6 (Application security) and 7 (Infrastructure and cloud) from the original V4.71 into the bilingual V5 Astro project. All eight modules are now available in English and Vietnamese. The original English text, illustrations, code and terminal commands/output are retained; the existing Module 1–4 and 8 lesson files are unchanged. Original English illustrations are shared between languages, with overview SVG canvas padding and embedded-image margins adjusted to avoid clipping.

## Review offline

Open the standalone Security-Notebook-V5.0.9-preview.html in Chrome, Edge or Safari with JavaScript enabled. The course map and language switch work offline; illustrations are stored once for both languages. This single-file review bundle is larger than an individual web page.

## Build and run

Node 24 + npm:
    npm ci
    npm run build
    python3 offline.py
    python3 -m http.server 8085 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8085/. The static web build serves separate pages for each lesson and language. Use this build for performance measurements, not the offline review bundle. There are 104 localized routes plus the root. If the ZIP includes dist, no npm installation is needed just to serve the prebuilt pages.

## Source

- src/lessons/en and src/lessons/vi: matched lesson IDs, with English and Vietnamese lessons for all eight modules.
- src/catalog.ts: shared bilingual course map.
- public/art: original English illustrations, shared as SVG and WebP assets.
- src/labs and src/vi: bilingual Module 8 interactive labs.
- offline.py: creates the single-file preview.
- translation/: paired English and Vietnamese segment files for Modules 3–7. Code tokens are retained using placeholders. For Module 5–7, run python3 translate.py apply overview5 overview6 overview7 s51 s52 s53 s54 s61 s62 s63 s64 s71 s72 s73 s74 s75 (requires beautifulsoup4). Apply only selected lesson IDs to avoid modifying prior translations.
- migrate_57.py and verify-original-57.py: migration and comparison against the original V4.71 HTML (place it beside the project directory).
- verify.py: structure, code and asset parity across Modules 3–7.

## Verification

After building, run python3 verify.py; with the HTTP server running on port 8085, run node migration-test.mjs to check page/viewport combinations across all eight modules. Run node test-57.mjs and node migration-offline-test.mjs to verify offline navigation, language switching, image decoding, code parity, and Module 8 labs.

Run node test-81.mjs with the server on port 8085 and the offline file present to check all thresholds, filters and stable log rows in both languages. Chromium viewport checks are not a substitute for testing on a physical iPhone or Safari. Terminal command blocks have been preserved; Docker, Kubernetes and external network exercises have not been rerun. V5.0.8 is a migration branch version; the public V4 notebook is unchanged.
