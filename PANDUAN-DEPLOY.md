# Panduan Deploy Website TUGASIN ke GitHub + Vercel

Keputusan sementara: pakai domain Vercel dulu (`nama-project.vercel.app`), belum membeli domain sendiri. Website ini statis satu halaman, tidak perlu VPS dan tidak mengganggu server CreatorFlow.

## Isi paket

- `index.html` — website TUGASIN, logo dan favicon sudah tertanam di dalam file (283 KB).
- `robots.txt` — mengizinkan mesin pencari membaca halaman utama.
- `PANDUAN-DEPLOY.md` — panduan ini.

`index.html` dan `robots.txt` harus berada di root repository, bukan di dalam folder pembungkus.

## 1. Buat repository GitHub

1. Login GitHub sebagai TheArmanM.
2. Buat repository publik baru bernama `tugasin`.
3. Upload `index.html` dan `robots.txt` ke root repository.
   - `PANDUAN-DEPLOY.md` boleh ikut diupload sebagai dokumentasi.

## 2. Import ke Vercel

1. Login Vercel, pilih **Add New → Project**.
2. Import repository `TheArmanM/tugasin`.
3. Isi pengaturan:
   - **Project Name:** `tugasin` bila tersedia. Nama project ini yang menjadi alamat `tugasin.vercel.app`. Bila sudah dipakai orang lain, Vercel akan menolak/menambah akhiran; pilihan cadangan: `tugasinaja`, `jasatugasin`, `tugasin24`.
   - **Framework Preset:** Other
   - **Root Directory:** `./`
   - **Build Command:** kosongkan / matikan override
   - **Output Directory:** kosongkan / matikan override
4. Klik **Deploy**.
5. Setelah selesai, Vercel menampilkan alamat produksi berbentuk `https://nama-project.vercel.app/`. Alamat itulah yang dibagikan ke pelanggan untuk sementara. HTTPS sudah otomatis dari Vercel.

## 3. Cek akhir sebelum dibagikan

- Buka alamat `https://nama-project.vercel.app/` di HP dan desktop.
- Logo tampil, 4 menu layanan benar: Tugas Akhir & Akademik, Olah Data, Jasa Coding & Sistem, Paket Kampus.
- Status Buka 24 jam dan Estimasi fleksibel / sesuai deadline tampil.
- Klik tombol order: membuka chat WhatsApp admin +62 895-6223-62595.
- Isi form order lalu kirim: pesan WhatsApp terisi otomatis sesuai isian.
- Klik tombol saluran WhatsApp: membuka saluran, bukan chat admin.
- Buka `https://nama-project.vercel.app/robots.txt`: isinya mengizinkan semua crawler.
- Tidak ada teks terpotong atau geser horizontal di HP.

## Mengubah website nanti

Edit `index.html` di repository GitHub, commit ke branch `main`. Vercel akan deploy ulang otomatis ke alamat yang sama.

## Nanti bila mau domain sendiri (.my.id)

Tidak perlu mengubah isi website. Langkahnya:

1. Beli domain .my.id di IDCloudHost (promo yang dicek 28 Desember 2026: Rp1.000 tahun pertama sampai 31 Desember 2026, perpanjangan Rp30.000/tahun; periksa harga final di checkout).
2. Di Vercel: project TUGASIN → **Settings → Domains** → tambahkan domain tersebut. Vercel akan menampilkan record DNS yang harus dipasang.
3. Pasang record itu di panel DNS IDCloudHost persis seperti ditampilkan Vercel, tunggu statusnya Valid, HTTPS terbit otomatis.
4. Setelah domain final aktif, tambahkan `sitemap.xml` dan canonical memakai domain final, lalu daftarkan ke Google Search Console.
