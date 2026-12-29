====================================================================
PDF PRO POKJAWAS CILEGON — PAKET DEPLOY ONLINE + INSTALL PWA
Instansi: Pokjawas Madrasah
====================================================================

ISI PAKET:
1. index.html               -> Aplikasi utama versi Online + PWA (CSP ketat SHA-256)
2. manifest.webmanifest     -> Konfigurasi PWA (Install ke Desktop / Android / iOS)
3. sw.js                    -> Service Worker (dukungan Install PWA & cache offline)
4. _headers                 -> Header keamanan & cache khusus Cloudflare Pages
5. icons/icon-192.png       -> Ikon aplikasi 192x192 (Logo Pokjawas Madrasah)
6. icons/icon-512.png       -> Ikon aplikasi 512x512 (Logo Pokjawas Madrasah)
7. icons/icon-512-maskable.png -> Ikon maskable 512x512 untuk launcher Android

CARA DEPLOY KE GITHUB + CLOUDFLARE PAGES:
1. Buat repositori baru di GitHub (contoh: pdf-pro-pokjawas-cilegon).
2. Ekstrak file ZIP ini, lalu unggah SEMUA isi folder (index.html, manifest.webmanifest,
   sw.js, _headers, dan folder icons/) ke root branch main repositori GitHub.
3. Masuk ke Dashboard Cloudflare -> Workers & Pages -> Create -> Pages -> Connect to Git.
4. Pilih repositori tersebut dengan pengaturan:
   - Framework preset      : None
   - Build command         : (kosongkan)
   - Build output directory: /
5. Klik "Save and Deploy". Tunggu beberapa detik hingga alamat *.pages.dev aktif.

CARA INSTALL PWA:
- Komputer (Chrome/Edge): Klik tombol "Install App" di header kanan atas atau ikon
  Install di ujung kanan bilah alamat.
- Android (Chrome)      : Ketuk tombol "Install App" atau menu titik tiga (⋮) ->
  "Tambahkan ke layar utama / Install aplikasi".
- iPhone/iPad (Safari)  : Ketuk tombol Bagikan (Share) -> "Tambahkan ke Layar Utama".

KEAMANAN & PRIVASI:
- 100% pemrosesan PDF dilakukan langsung di perangkat pengguna (client-side).
- Nol pengiriman dokumen ke server, nol pelacak, nol panggilan domain eksternal.
- Dilindungi Content Security Policy (CSP) berbasis hash SHA-256 dan security headers.
