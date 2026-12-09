# CARFUME — GitHub Pages

Website toko parfum Carfume dengan tema lilac, pink, dan white. Paket ini mempertahankan empat varian lama dan menambahkan dua belas varian baru, sehingga katalog berisi 16 varian.

## File utama
- `index.html` — struktur halaman dan metadata favicon.
- `style.css` — desain responsif.
- `script.js` — katalog 16 produk, pencarian, filter, sorting, Quick View, keranjang, checkout WhatsApp, dan auto-scroll.
- `favicon.svg` — ikon favicon Carfume.

## Fitur
- Katalog 16 varian (4 lama + 12 baru).
- Search berdasarkan nama parfum, notes, kategori, dan deskripsi.
- Filter Floral, Sweet, Fresh, dan Woody.
- Sort harga termurah/termahal serta nama A–Z.
- Quick View untuk detail aroma dan harga.
- Keranjang belanja dengan tombol tambah/kurang jumlah, hapus produk, dan total.
- Checkout via WhatsApp.
- Floating WhatsApp: `085150933867` dengan template `halo kakak aku mau pesen dong.....`.
- Auto-scroll mulai setelah 2 detik tanpa aktivitas; berhenti saat ada interaksi, lalu aktif lagi setelah 2 detik idle.
- Responsive untuk desktop, tablet, dan HP.
- Favicon Carfume.

## Catatan katalog
Harga merupakan **harga contoh** yang dapat diedit di bagian `const products` pada `script.js`. Deskripsi aroma adalah copy contoh dan bisa disesuaikan dengan parfum sebenarnya.

Foto katalog menggunakan foto referensi stok dari Pexels dan dimuat melalui URL gambar Pexels. Foto tersebut bukan foto produk asli Carfume. Sebelum website dipakai sebagai katalog penjualan final, ganti URL `image` pada data produk dengan foto botol/kemasan produk Carfume sendiri.

Kredit foto referensi Pexels (berdasarkan halaman foto):
- Valeria Boltneva — https://www.pexels.com/photo/pink-perfume-bottle-on-cloth-with-floral-theme-9957569/
- Xiomara Espinola Baca — https://www.pexels.com/photo/perfume-and-fruit-16569792/
- Madalina Enache — https://www.pexels.com/photo/a-bottle-of-perfume-on-a-white-surface-27357173/
- Bolarinwa Olasunkanmi — https://www.pexels.com/photo/product-photography-of-perfume-bottle-11705153/
- Denise Cusack — https://www.pexels.com/photo/elegant-perfume-bottle-with-pink-lilies-35432547/
- kaboompics — https://www.pexels.com/photo/perfume-bottle-on-the-sand-8361524/
- Alesia Kozik — https://www.pexels.com/photo/perfume-bottle-on-a-white-surface-surrounded-by-dried-flowers-7796498/
- Khulood Abdulghani — https://www.pexels.com/photo/perfume-bottle-on-the-dresser-11482469/
- Pegah Sharifi — https://www.pexels.com/photo/clear-glass-bottle-with-perfume-12538232/
- George Sistonen — https://www.pexels.com/photo/a-close-up-shot-of-a-perfume-bottle-7247803/
- Suhas Hanjar — https://www.pexels.com/photo/minimalist-perfume-bottle-product-photography-30970926/
- Daria Liudnaya — https://www.pexels.com/photo/a-close-up-shot-of-a-bottle-of-perfume-8167961/

## Cara deploy ke GitHub Pages
1. Extract ZIP.
2. Upload semua file di dalam folder ini ke root repository GitHub (jangan upload folder luar yang membungkus file).
3. Pastikan `index.html`, `style.css`, `script.js`, dan `favicon.svg` berada pada level yang sama.
4. Buka **Settings → Pages**.
5. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
6. Setelah deploy selesai, buka website dan lakukan hard refresh dengan `Ctrl + F5`.

## Mengganti foto produk
Edit properti `image` di setiap objek pada array `products` di `script.js`. Gunakan path lokal seperti `images/rose-cloud.jpg` dan upload folder `images` bersama file lainnya, atau gunakan URL gambar HTTPS milikmu.
