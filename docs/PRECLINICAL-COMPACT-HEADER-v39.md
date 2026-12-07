# Preclinical Compact Header v39

## Changes
- Replaced the previous large Preclinical Endocrine hero with a compact header based on the supplied HTML/CSS reference.
- Retained DOKI as the actual image asset (`assets/doki/doki-main.png`, with an existing DOKI fallback), rather than using an emoji placeholder.
- Breadcrumb remains linked to Home and Preclinical Library.
- “Mulai Belajar” is a real anchor to `#unitNav`, the dynamically populated unit list.
- Renamed the unit navigation title to “Daftar Materi / Unit”.
- Removed the separate concept banner from the first screen to reduce visual height; Mind Map si DOKI remains accessible elsewhere in the DocuMeds navigation.

## Layout safety
- Added page-scoped selectors under `body.doki-material-page` and unique `preclinical-compact-*` class names.
- Did not add global reset rules, body overrides, generic `h1` styles, or generic `.wrap` styles.
- Clinical material pages retain their existing DOKI Hero Section.
- Mobile breakpoint stacks the CTA and keeps the DOKI strip readable.
