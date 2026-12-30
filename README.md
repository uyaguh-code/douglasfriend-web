# Web Douglas's Friend

https://douglasfriend.netlify.app/

## Mengedit isi web

Login ke GitHub dulu, lalu klik bagian yang mau diubah:

- [Bagian atas](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/hero.json)
- [Karya / video](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/karya.json)
- [Layanan](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/layanan.json)
- [Alur kerja](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/alur.json)
- [Harga](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/harga.json)
- [Software](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/software.json)
- [FAQ](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/faq.json)
- [Kontak](https://github.com/uyaguh-code/douglasfriend-web/edit/main/content/kontak.json)

1. Ubah tulisan di dalam tanda kutip `"..."` sebelah kanan. Jangan hapus tanda kutip, koma, atau kurung.
2. Klik **Commit changes**, lalu **Commit changes** sekali lagi. Web biasanya ter-update dalam beberapa menit.

Video dan gambar baru: upload di [folder media](https://github.com/uyaguh-code/douglasfriend-web/upload/main/public/media) (maksimal 25 MB per file), lalu tulis nama filenya di bagian Karya, contoh `/media/video-baru.mp4`.

Kalau web tidak berubah, kemungkinan ada tanda kutip atau koma yang terhapus, atau file belum di-upload. Web lama tetap tayang sampai diperbaiki.

## Mengubah tampilan

Edit `src/template.html`. Jangan ubah tulisan di dalam `{{ }}`. Cek di komputer dengan `node build.mjs`, hasilnya ada di folder `dist`.
