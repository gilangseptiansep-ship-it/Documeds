# Build Validation

Validasi terbaru: [`docs/BUILD-VALIDATION-v10.md`](docs/BUILD-VALIDATION-v10.md).

Untuk pemeriksaan manual sebelum publikasi, ikuti `docs/ASSESSMENT-VALIDATION.md` dan smoke test pada dokumen build validation. Jalankan aplikasi melalui server lokal atau GitHub Pages, bukan `file://`.


## v12 UX additions
- Static HTML parsing and local path checks are run on the packaged files.
- Deep Learn accordion conversion retains section IDs for in-page navigation; the helper opens a target disclosure when an internal anchor is used.
- Remote image references retain source links and licensing notes; local fallback SVGs are bundled.
- Automated visual browser verification at 390 px was not available in this build environment. Perform the manual mobile checklist in `docs/MOBILE-AND-DEEP-LEARN-UX-v12.md` after GitHub Pages deployment.
