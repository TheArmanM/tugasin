# TUGASIN

Website satu halaman untuk TUGASIN, jasa tugas di Purwokerto.

Live di https://tugasinpurwokerto.my.id

Isinya daftar layanan, cara order, FAQ, dan form order yang langsung menyusun pesan ke WhatsApp admin. Layanannya ada empat: tugas akhir dan akademik, olah data, coding dan sistem, sama paket kampus.

## Jalanin lokal

```bash
npm install
npm run dev
```

## Struktur

- `app/page.js` — halaman utamanya
- `app/layout.js` — metadata, SEO, dan structured data
- `app/globals.css` — semua styling
- `lib/data.js` — data layanan, FAQ, dan teks marquee. Ganti isi di sini, tampilan ikut berubah
- `public/` — logo, favicon, robots.txt, sitemap.xml

## Deploy

Push ke `main`, Vercel langsung build dan deploy. Domain utamanya `tugasinpurwokerto.my.id`, alamat `www` dan `vercel.app` redirect ke situ.

## Catatan

- Nomor WhatsApp admin dan link saluran ada di `app/page.js`, cari `wa.me` dan `whatsapp.com/channel`.
- Harga dan testimoni belum ditampilkan karena datanya belum final.
- Kalau ganti logo, favicon di `public/` ikut diganti sekalian.
