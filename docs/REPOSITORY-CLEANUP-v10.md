# Repository Cleanup v10

Tiga berkas snapshot lama di root dihapus dari paket aktif karena tidak dirujuk oleh halaman atau kode saat ini:

- `index-backup-sebelum-watermark.html`
- `index-dashboard-v1.html`
- `index-lama.html`

`index.html` tetap menjadi entry point GitHub Pages. Penghapusan ini hanya membersihkan branch aktif; versi sebelumnya tetap dapat ditelusuri melalui riwayat commit GitHub. Jangan menghapus `.nojekyll` atau folder `.git` ketika memasang ZIP pembaruan.
