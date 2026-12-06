# Mind Map si DOKI — Navigation and visual integration v33

## Navigation changes
- The dashboard Library shelf marks map entry origin with `from=clinical-library` or `from=preclinical-library`.
- The Mind Map hub adds `from=mind-map-hub` to map-card routes.
- Clinical and Preclinical material links identify their origin, while the new `data-smart-back` controls use same-origin browser history to restore the previous page and scroll position.
- Fallback hrefs remain available when a map is opened directly or browser history is unavailable.
- The shared sidebar now always labels the catalog entry `Mind Map si DOKI` and links to `pages/mind-map-library.html`; the inconsistent `Peta Diabetes` label is removed.
- Breadcrumbs use a single consistent hierarchy: Beranda → Mind Map si DOKI → current map title.

## Visual changes
- `diabetes-gestational-doki.webp` is displayed in the Gestational Diabetes Clinical page and on the DMG map node.
- `diabetes-special-types-gdm-mody-lada-doki.webp` is displayed in the MODY/LADA Clinical page and on the Specific Diabetes Types map node.
- Both are also available in the Mind Map visual gallery.
- Article displays are collapsed by default and can be expanded; images open at full size.

## Medical context notes
The GDM infographic presents a one-step 75 g OGTT threshold set; students should distinguish it from other local/two-step screening strategies described in the complete article. The combined DMG/MODY/LADA visual is a summary, not a standalone diagnostic or treatment rule. Detailed classification and therapy remain in the Clinical materials.
