====================================================================
PDF PRO POKJAWAS CILEGON — PAKET DEPLOY ONLINE + INSTALL PWA (v2.4.0)
Instansi: Pokjawas Madrasah Kota Cilegon
====================================================================

PEMBARUAN LOGO & PERFORMA (v2.4.0):
- Seluruh ikon aplikasi terinstal (PWA), favicon, dan Apple Touch Icon dibuat
  ulang dari logo Pokjawas Nasional resolusi tinggi (1024x971) yang dipusatkan
  secara presisi di atas latar putih bersih (#FFFFFF) agar tampil tajam dan
  kontras di layar utama HP Android, iPhone, maupun Laptop.
- Ikon maskable (icon-192-maskable.png & icon-512-maskable.png) diberi ruang
  aman (safe zone 72%) sehingga bingkai hijau logo tidak terpotong oleh bentuk
  ikon bulat/kotak di HP Android.
- Seluruh 13 logo Pokjawas di dalam halaman web (beranda, 12 alat PDF, dan
  bilah navigasi atas) diganti menggunakan file ./logo-pokjawas.png terbaru
  sehingga lebih tajam dan menghemat ukuran index.html sekitar 1,78 MB.
- Seluruh 7 hash keamanan CSP SHA-256 tetap utuh tanpa perubahan pada skrip.
- Service Worker diperbarui ke pdf-pro-pokjawas-v2.4.0 dengan penanda
  versi ?v=240 dan aturan Cache-Control baru di _headers agar pembaruan
  di Cloudflare Pages langsung aktif tanpa tertahan cache lama.

CARA DEPLOY KE GITHUB + CLOUDFLARE PAGES:
1. Ekstrak seluruh isi file ZIP ini ke satu folder.
2. Unggah SEMUA file dan folder hasil ekstrak (index.html, manifest.webmanifest,
   sw.js, _headers, logo-pokjawas.png, favicon.ico, semua *.png, dan folder
   icons/) langsung ke halaman depan (root) branch main repositori GitHub.
   (Jangan membungkusnya di dalam subfolder baru.)
3. Pastikan proyek Cloudflare Pages terhubung ke GitHub dan deploy terbaru
   berstatus Success. Jika proyek Cloudflare dibuat dengan Direct Upload,
   unggah langsung seluruh folder hasil ekstrak ke Cloudflare Pages.

VERIFIKASI & INSTALL ULANG DI HP ANDROID:
1. Hapus aplikasi PDF Pokjawas versi lama lewat Pengaturan HP -> Aplikasi.
2. Buka https://[alamat-web-anda]/sw.js?cek=240 di Chrome dan pastikan
   baris kedua sudah tertulis: const CACHE_NAME = 'pdf-pro-pokjawas-v2.4.0';
3. Buka alamat utama web di Google Chrome biasa (bukan mode Samaran dan bukan
   browser bawaan WhatsApp).
4. Ketuk ikon pengaturan/gembok di samping alamat web -> hapus Cookie dan data
   situs -> tutup paksa Chrome -> buka ulang alamat web -> ketuk tombol
   Install App atau menu titik tiga -> Tambahkan ke layar utama -> Instal.
