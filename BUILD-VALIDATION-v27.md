# Build Validation — DocuMeds v27

## Perubahan
- Referensi UI terbaru diadaptasi sebagai stylesheet bersama `assets/css/documeds-ui-refresh.css`.
- Dipasang pada dashboard, tiga halaman standalone, seluruh materi Clinical dan Preclinical yang aktif, rute materi lama/redirect, template materi, dan demo animasi.
- Tema visual meliputi Plus Jakarta Sans, palet emerald/sky/gold/coral/lavender, kartu, navigasi, form, tombol, tabel, progress bar, dan layout responsif.
- DOKI dipertahankan: aset pada `assets/doki/`, kode pada `assets/js/`, serta seluruh data aplikasi tetap identik dengan paket v26. Mood, animasi, sapaan, Memory Lab, DOKI 6-Lapis, Kamus DOKI, dan DOKI Random Challenge tidak dihapus.
- Nilai statistik, nama profil, dan teks dummy dari potongan mockup tidak disalin; dashboard tetap menggunakan data dinamis aplikasi.

## Hasil pemeriksaan otomatis
```json
{
  "active_html_pages_with_shared_refresh_stylesheet": 18,
  "shared_stylesheet_relative_paths": "all valid",
  "local_html_asset_references": "no missing local references found",
  "javascript_files_checked_with_node_check": 16,
  "json_files_parsed": 23,
  "doki_js_and_data_files_compared_against_v26": 53,
  "doki_js_and_data_files_changed": 0,
  "css_parsed_with_tinycss2": "no parse errors",
  "known_preexisting_static_duplicate_id_placeholders": {
    "page": "pages/exam-center.html",
    "ids": [
      "recallHint",
      "recallLabel",
      "recallText"
    ],
    "note": "These placeholders are inside #recallCard and are replaced by renderRecall() when the card renders. Present in v26; not introduced by v27."
  },
  "browser_visual_qa": "not completed: Chromium navigation to localhost and file URLs is blocked by ERR_BLOCKED_BY_ADMINISTRATOR"
}
```

## Batas pemeriksaan
- Browser Chromium headless menolak navigasi ke server lokal (`http://127.0.0.1`) maupun berkas lokal (`file://`) dengan `ERR_BLOCKED_BY_ADMINISTRATOR`; screenshot/browser end-to-end tidak dapat dilakukan dalam lingkungan ini.
- Perlu pemeriksaan visual langsung pada GitHub Pages di desktop dan ponsel, terutama header sticky, menu mobile, katalog obat, dan Exam Center yang tertanam.
