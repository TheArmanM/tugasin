# TUGASIN

Website satu halaman untuk TUGASIN, jasa tugas di Purwokerto.

Live di https://tugasinpurwokerto.my.id

Isinya daftar layanan, cara order, FAQ, dan form order yang langsung menyusun pesan ke WhatsApp admin. Layanannya ada empat: tugas akhir dan akademik, olah data, coding dan sistem, sama paket kampus.

## Struktur

Sengaja dibuat statis tanpa build step, biar gampang dirawat:

- `index.html` — halaman utamanya, CSS dan JS masih di file yang sama
- `logo.png` — logo lingkaran, dipakai juga buat preview link
- `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` — ikon tab browser dan HP
- `robots.txt`, `sitemap.xml` — buat Google

## Deploy

Push ke `main`, Vercel langsung deploy. Domain utamanya `tugasinpurwokerto.my.id`, alamat `www` dan `vercel.app` redirect ke situ.

## Catatan

- Nomor WhatsApp admin dan link saluran ada di `index.html`, cari `wa.me` dan `whatsapp.com/channel`.
- Harga dan testimoni belum ditampilkan karena datanya belum final.
- Kalau ganti logo, favicon dan `logo.png` ikut diganti sekalian.
