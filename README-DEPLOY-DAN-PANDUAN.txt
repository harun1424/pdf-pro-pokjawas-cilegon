====================================================================
PDF PRO POKJAWAS CILEGON — PAKET DEPLOY ONLINE + INSTALL PWA (v2.4.2)
Instansi: Pokjawas Madrasah Kota Cilegon
====================================================================

PERBAIKAN INSTALL LANGSUNG DI HP (v2.4.2):
- Penangkap event instalasi (beforeinstallprompt) dan pendaftaran
  Service Worker kini dipindahkan ke posisi paling awal di <head>,
  sebelum library PDF (2 MB) diproses.
- Perbaikan ini mengatasi masalah di HP di mana browser sudah memicu
  event instalasi lebih dulu saat halaman masih memuat skrip besar,
  sehingga tombol "Install App" sebelumnya terlewat dan menampilkan
  petunjuk manual.
- Seluruh 8 hash keamanan CSP SHA-256 pada <head> terverifikasi cocok.
- Versi Service Worker dan ikon diperbarui ke pdf-pro-pokjawas-v2.4.2
  (?v=242) agar pembaruan langsung aktif tanpa tertahan cache lama.

CATATAN PENTING AGAR POPUP INSTALL LANGSUNG MUNCUL DI HP ANDROID:
1. Pastikan aplikasi PDF Pokjawas versi lama SUDAH DIHAPUS terlebih
   dahulu (Pengaturan HP -> Aplikasi -> PDF Pokjawas -> Hapus/Uninstall).
   Chrome Android tidak akan memunculkan dialog install otomatis jika
   aplikasi yang sama terdeteksi sudah terpasang.
2. Buka alamat web langsung di Google Chrome biasa (bukan browser bawaan
   WhatsApp dan bukan mode Samaran/Incognito).
3. Muat ulang halaman sekali setelah deploy selesai, lalu ketuk tombol
   "Install App" di samping kiri "Bantuan".
4. Khusus iPhone/iPad (iOS): sistem Apple Safari memang tidak menyediakan
   dialog install satu ketuk dari tombol web, sehingga tombol akan tetap
   menampilkan panduan "Bagikan -> Tambahkan ke Layar Utama".

CARA DEPLOY KE GITHUB + CLOUDFLARE PAGES:
1. Ekstrak seluruh isi file ZIP ini ke satu folder.
2. Unggah SEMUA file dan folder hasil ekstrak (index.html,
   manifest.webmanifest, sw.js, _headers, logo-pokjawas.png,
   favicon.ico, semua *.png, dan folder icons/) langsung ke root branch
   main repositori GitHub atau Direct Upload Cloudflare Pages.
3. Cek https://[alamat-web-anda]/sw.js?cek=242 dan pastikan baris kedua
   tertulis: const CACHE_NAME = 'pdf-pro-pokjawas-v2.4.2';
