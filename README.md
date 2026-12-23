# @himsisfo/ui

Komponen React 19 untuk situs utama dan Redaksi. Setiap aplikasi memasok fungsi link, asset, dan active dari siteLinks. PageShell menerima contacts dari aplikasi. Paket tidak mengimpor data kampus.

- src/components berisi Button, LinkButton, Card, Field, Badge dan Container. Gunakan variant primary, outline, light, ice, navy atau ghost, serta size sm, md atau lg.
- src/layout menyimpan menu, Header, Footer dan PageShell. Prop site.menu dapat mengganti daftar navigasi bawaan.
- src/styles/theme.css menyimpan warna, skala dan tema gelap. Gunakan kelas lengkap dengan awalan tw: agar Tailwind CLI mendeteksi varian. Aturan komposisi, responsif dan interaksi lama tetap di base.css, pages.css dan site.css.
- src/runtime/app.js menangani interaksi tanpa hidrasi. prepare.mjs menyalinnya ke situs saat build.

## Pengujian dan rilis

1. Jalankan npm test. Pastikan kedua aplikasi memakai vite.resolve.noExternal untuk @himsisfo/ui dan memindai src paket melalui @source.
2. Naikkan versi dan perbarui CHANGELOG.md. Uji npm pack pada kedua aplikasi sebelum menandai rilis. Jangan sertakan kredensial, data mahasiswa atau keluaran build aplikasi.
3. Setelah pemeriksaan, buat tag vMAJOR.MINOR.PATCH pada commit rilis. Jangan menimpa tag. Push hanya setelah pemilik mengizinkan. Paket Git tidak memerlukan npm publish.
4. Setiap konsumen memilih tag GitHub eksplisit. Untuk pengembangan offline, jalankan npm pack --pack-destination PATH_VENDOR dari folder ini, lalu npm install ./vendor/himsisfo-ui-VERSION.tgz dari aplikasi.
5. Uji tema, menu, navigasi dari disk dan halaman bertingkat sebelum memperbarui konsumen lain. Kembalikan manifest dan lockfile jika perlu mundur.
