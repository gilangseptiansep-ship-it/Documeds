# Build Validation — Recovery v3

- JavaScript syntax checked with Node.js `--check`.
- Dashboard loaded in headless Chromium via DOM injection after the patch.
- Verified the clock/date, Daily Dose, DOKI mood label, DOKI mood image source, and DOKI mood-board image source initialize.
- Verified there are no uncaught page errors during initial page setup in the test harness.
- Asset path existence checked against the bundled DOKI asset files.
