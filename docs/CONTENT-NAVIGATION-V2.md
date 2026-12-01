# Documeds Visual Learning v2 — Content & Navigation Notes

- Media is inserted at the matching section index in the Endocrine curriculum.
- Anatomy and histology images are separate from original explanatory SVG diagrams.
- Each image includes an Indonesian learning cue and source/licence reference.
- Videos are grouped under matching subtopics, with language label and creator/channel.
- The Video Learning gallery is an index; the actual video player appears in the relevant learning subsection.
- Back buttons prefer same-origin history. Endocrine page state is synchronized to URL parameters: `unit`, `layer`, and `tab`.
- If returning through history is unavailable, same-tab fallback uses sessionStorage to restore the prior URL and scroll position.
- Histology Guide is linked, not re-hosted.
- YouTube embeds are click-to-load and use youtube-nocookie.com. External owner controls embed availability.

## Known limitations
- Not every subsection has an external video; video is only added where a relevant, credible item was found.
- Most curated video lectures are in English. The two identified Indonesian resources are explicitly labeled.
- Some image labels are English; a short Indonesian guide is provided next to the image.
- External media depends on network availability and provider settings.


## Navigasi kembali
- Tombol “Kembali ke halaman sebelumnya” menggunakan same-origin browser history terlebih dahulu agar konteks halaman, tab, unit, dan scroll dapat dipulihkan.
- Jika tidak ada entri history yang sesuai, sistem menggunakan tujuan internal satu-tab yang disimpan sementara di sessionStorage; fallback terakhir menuju Library.
- Pemilihan unit/layer/tab/topik pada modul Endokrin disinkronkan ke query URL (`unit`, `layer`, `tab`, `topic`) sehingga state dapat dipulihkan melalui history.


## Visual placement map
| Unit | Visuals appear after | Main visual content | Video placement |
|---|---|---|---|
| U01 | Organ overview / communication | Whole-body endocrine organ map; Indonesian legend | Introductory system overview |
| U02 | Hypothalamus–pituitary anatomy and posterior pituitary | Pituitary anatomy, pars distalis H&E, virtual slide | Pituitary overview and posterior pituitary connection |
| U03 | Thyroid anatomy/histology and hormone synthesis | Anterior anatomy, follicle/colloid micrograph, T3/T4 synthesis scheme | Thyroid overview, then synthesis video |
| U04 | Parathyroid anatomy/histology and calcium regulation | Chief/oxyphil H&E, PTH-calcium scheme, virtual slide | No external video added in this build |
| U05 | Adrenal cortex/medulla and hormone physiology | Zone diagram, adrenal H&E, virtual slide | Cortisol and catecholamine videos in their own subtopics |
| U06 | Pancreatic islets, insulin secretion, glucagon | Low-power pancreas histology, insulin secretion and fasting diagrams | Insulin and glucagon function videos |
| U07 | HPG axis and ovulation | HPG diagram | Ovulation video |
| U08 | Pineal and secondary endocrine organs | Pineal/circadian and secondary-organ diagrams | Pineal video |
| U09 | Endocrine development/integration | Embryology and integration diagrams | No external video added in this build |

The map intentionally does not force a video into every unit. If no relevant video was curated, the unit shows its images/diagrams and trusted reading references instead.
