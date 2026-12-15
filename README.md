# GasKita – Toko LPG Online (demo statis)

Situs e-commerce LPG berbasis HTML, CSS, dan JavaScript murni. Tanpa npm, tanpa build, tanpa backend.

## Struktur
```
index.html  admin.html  vercel.json  netlify.toml  .nojekyll
css/style.css
js/store.js   data (localStorage), pesanan, link WhatsApp
js/main.js    halaman publik, keranjang, checkout
js/admin.js   dashboard admin
js/motion.js  latar Three.js (opsional)
```

## Fitur
Katalog dinamis, keranjang, checkout dengan validasi, pesan via WhatsApp, stok berkurang saat pesanan dibuat, admin CRUD produk dan microblog, manajemen status pesanan, pengaturan toko, animasi ringan yang menghormati `prefers-reduced-motion`.

## Admin
Buka `admin.html`. Username `admin`, password `gaskita2026`.

> **Peringatan keamanan:** login ini hanya demonstrasi di sisi browser dan **tidak aman**. Untuk bisnis nyata, Anda memerlukan backend, database, autentikasi yang aman, dan pemrosesan pesanan di server.

## Menjalankan lokal
Buka `index.html` di browser, atau gunakan server statis: `python3 -m http.server 8000` lalu buka http://localhost:8000.

## Deploy
- **Vercel:** impor repo di vercel.com, Framework "Other", tanpa build command. `vercel.json` sudah tersedia.
- **Netlify:** New site from Git, publish directory `.`, tanpa build command. `netlify.toml` sudah tersedia.
- **GitHub Pages:** unggah ke repo, lalu Settings → Pages → Deploy from a branch → pilih branch `main` dan folder `/ (root)`. `.nojekyll` sudah tersedia dan semua path bersifat relatif.

## Keterbatasan localStorage
Data tersimpan hanya di browser yang sedang dipakai, tidak tersinkron antar perangkat, dan hilang jika data situs dihapus. Pesanan pelanggan hanya terlihat di browser tempat pesanan dibuat, jadi untuk operasional nyata gunakan backend.

## Mengatur WhatsApp dan harga
Masuk ke admin → **Pengaturan** untuk mengubah nomor WhatsApp (format `628xxxxxxxxxx`), nama, alamat, dan area layanan. Masuk ke **Produk** → Edit untuk harga, stok, dan deskripsi. Semua harga bawaan adalah harga demonstrasi.

## Catatan bisnis LPG
Penjualan LPG 3 Kg bersubsidi harus mematuhi ketentuan kelayakan dan distribusi. GasKita tidak mengklaim sebagai agen/distributor resmi. Pesanan, ongkir, dan pembayaran dikonfirmasi oleh toko, bukan otomatis.

## Catatan teknis
Latar animasi memakai Three.js (WebGL) dari CDN. Renderer WebGPU tidak dipakai agar tetap ringan; situs berjalan penuh tanpa WebGL.
