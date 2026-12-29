====================================================================
PDF PRO POKJAWAS CILEGON — PAKET DEPLOY ONLINE + INSTALL PWA (v2.4.1)
Instansi: Pokjawas Madrasah Kota Cilegon
====================================================================

PEMBARUAN TOMBOL INSTALL APP (v2.4.1):
- Tombol "Install App" kini selalu tampil permanen di samping kiri tombol
  "Bantuan" pada pojok kanan atas bilah navigasi, baik di layar HP maupun
  laptop/PC, pada halaman Beranda dan seluruh 12 alat PDF.
- Tampilan tombol dirancang responsif (tidak saling bertumpuk di layar HP
  kecil) dengan aksen emas agar mudah dikenali.
- Saat tombol "Install App" diklik:
  * Jika browser mendukung prompt instalasi otomatis (Chrome/Edge Android
    & Laptop), dialog instalasi aplikasi langsung muncul.
  * Jika browser belum memicu prompt otomatis (misalnya Safari iPhone/iPad,
    Firefox, atau browser bawaan WhatsApp), jendela panduan langkah cepat
    instalasi otomatis tampil sesuai jenis perangkat.
  * Tombol otomatis disembunyikan apabila aplikasi sudah dibuka langsung
    dari ikon aplikasi terinstal (mode standalone).
- Hash keamanan CSP SHA-256 pada <head> sudah diperbarui otomatis agar
  seluruh 7 skrip berjalan aman tanpa diblokir browser.
- Service Worker diperbarui ke pdf-pro-pokjawas-v2.4.1 (dan penanda ?v=241)
  agar pembaruan di Cloudflare Pages/GitHub Pages langsung aktif.

CARA DEPLOY KE GITHUB + CLOUDFLARE PAGES:
1. Ekstrak seluruh isi file ZIP ini ke satu folder.
2. Unggah SEMUA file dan folder hasil ekstrak (index.html, manifest.webmanifest,
   sw.js, _headers, logo-pokjawas.png, favicon.ico, semua *.png, dan folder
   icons/) langsung ke halaman depan (root) branch main repositori GitHub.
   (Jangan membungkusnya di dalam subfolder baru.)
3. Pastikan proyek Cloudflare Pages terhubung ke GitHub dan deploy terbaru
   berstatus Success. Jika menggunakan Direct Upload, unggah langsung
   seluruh folder hasil ekstrak ke Cloudflare Pages.

VERIFIKASI PEMBARUAN:
1. Buka https://[alamat-web-anda]/sw.js?cek=241 dan pastikan baris kedua
   sudah tertulis: const CACHE_NAME = 'pdf-pro-pokjawas-v2.4.1';
2. Muat ulang halaman utama aplikasi di browser HP maupun laptop; tulisan
   "Install App" kini langsung terlihat di samping kiri "Bantuan" di pojok
   kanan atas.
