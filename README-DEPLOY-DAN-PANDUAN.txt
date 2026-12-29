====================================================================
PDF PRO POKJAWAS CILEGON — PAKET DEPLOY ONLINE + INSTALL PWA (v2.3.2)
Instansi: Pokjawas Madrasah
====================================================================

PERBAIKAN LOGO PWA (LAPTOP & HP):
- Semua ikon PNG telah diratakan ke format RGB solid (tanpa tepi semi-transparan).
- Ditambahkan ikon lengkap langsung di folder root: favicon.ico (16/32/48),
  icon-48.png, apple-touch-icon.png (180x180), icon-192.png, icon-512.png,
  icon-192-maskable.png, dan icon-512-maskable.png (salinan folder icons/ tetap ada).
- Tag <link> di index.html diperbarui menunjuk langsung ke file ikon PNG/ICO
  (menggantikan favicon base64 berukuran besar) tanpa mengubah hash CSP SHA-256.
- Service Worker diperbarui ke v2.3.2 dengan validasi Content-Type agar halaman HTML
  tidak pernah tersimpan ke cache sebagai ikon.
- Path relatif (./) dipertahankan agar kompatibel di Cloudflare Pages (root domain)
  maupun GitHub Pages (subfolder).

CARA DEPLOY ULANG KE GITHUB + CLOUDFLARE PAGES:
1. Ekstrak seluruh isi file ZIP ini.
2. Unggah SEMUA file dan folder (index.html, manifest.webmanifest, sw.js, _headers,
   favicon.ico, *.png, dan folder icons/) ke root branch main repositori GitHub.
3. Tunggu proses deploy Cloudflare Pages / GitHub Pages selesai.

LANGKAH PENTING SEBELUM INSTALL ULANG (AGAR CACHE LAMA HILANG):
1. Uninstall aplikasi PDF Pro Pokjawas versi lama dari Laptop dan HP terlebih dahulu.
2. Buka alamat website di browser, lalu muat ulang paksa (Ctrl+Shift+R di laptop,
   atau bersihkan data situs untuk domain tersebut di pengaturan browser HP).
3. Verifikasi ikon aktif dengan membuka https://<domain-anda>/icon-192.png di browser
   (harus tampil logo, bukan halaman aplikasi / 404).
4. Pasang ulang aplikasi melalui tombol "Install App" atau menu browser:
   - Laptop (Chrome/Edge) : Klik "Install App" atau ikon Install di bilah alamat.
   - Android (Chrome)     : Ketuk "Install App" atau menu (⋮) -> Install aplikasi.
   - iPhone/iPad (Safari) : Ketuk Bagikan (Share) -> Tambahkan ke Layar Utama.
