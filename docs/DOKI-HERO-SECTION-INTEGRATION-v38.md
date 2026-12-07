# DOKI Hero Section Integration — v38

Integrated the supplied DOKI hero design into all active standalone Clinical learning materials and the Preclinical Endocrine landing page. The styles are scoped under `body.doki-material-page` to prevent global typography/reset rules from affecting dashboard, catalog, Mind Map, or other modules.

## Components
- Breadcrumb and topic badges
- Material title and subtitle
- Two-column DOKI Says / Gampangnya Dulu insights (stacks on mobile)
- Completion and bookmark actions using existing `data-mark-complete` and `data-bookmark` handlers from `assets/js/materials.js`
- Live progress status using the existing `data-progress-status` hook
- Contextual link to the Diabetes Learning Map or Mind Map si DOKI collection

## Scope
- `materials/clinical/*.html` active pages
- `materials/preclinical/endokrinologi.html`
- `materials/_template/material-template.html` for future material authoring

## Compatibility
No clinical text, quiz bank, drug data, recall database, or DOKI image assets were replaced. Existing material scripts remain responsible for completion/bookmark persistence. The supplied `path-ke-gambar-doki.png` placeholder was replaced with existing local DOKI mascot assets.
