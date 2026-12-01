# Visual Learning v1 — Build Validation

Automated checks performed locally:
- All HTML files parse with Python HTMLParser.
- No duplicate HTML `id` attributes were found in the modified pages.
- Shared JavaScript passes `node --check`.
- YouTube URL parsing accepts standard 11-character video IDs and recognized YouTube/youtu.be URL patterns only.
- Image viewer uses native `<dialog>` when supported, with an accessible close button and backdrop close.
- Interactive diagram hotspots support click, Enter, and Space.
- Local references used by the new page resolve; the template intentionally contains a `[NAMA-FILE]` placeholder.

Manual browser review is still required after merging to the user's repository and publishing with GitHub Pages. Remote Wikimedia images and YouTube embeds require internet access and may be unavailable if the source/provider changes.
