# Web Douglas's Friend

https://douglasfriend.netlify.app/

## Mengedit isi web

1. Buka https://douglasfriend.netlify.app/admin/ lalu klik **Sign In with GitHub**.
2. Pilih bagian yang mau diubah (Karya, Harga, FAQ, Kontak, dan lainnya).
3. Ubah isinya, lalu klik **Save**. Web biasanya ter-update dalam beberapa menit.

Video baru: kompres dulu, usahakan di bawah 20 MB. Isi juga cover, durasi, dan link Instagram.

Kalau web tidak berubah, buka tab Deploys di Netlify. Isi yang salah (misalnya cover belum ada) tertulis di log, dan web lama tetap tayang.

## Mengubah tampilan

Edit `src/template.html`. Jangan ubah tulisan di dalam `{{ }}`. Cek di komputer dengan `node build.mjs`, hasilnya ada di folder `dist`.
