# KatarDIY Mobile App 🛠️

**KatarDIY** adalah aplikasi mobile platform tutorial bertukang dan kerajinan tangan yang dirancang khusus untuk komunitas Karang Taruna. Aplikasi ini memungkinkan pengguna untuk belajar berbagai keterampilan DIY (Do It Yourself) langsung dari perangkat mobile mereka.

## ✨ Fitur Utama
- **Autentikasi Aman:** Sistem Login dan Register yang terintegrasi dengan backend.
- **Katalog Tutorial:** Daftar materi belajar bertukang dengan kategori seperti Woodworking, Metalworking, dan lainnya.
- **Panduan Detail:** Langkah-demi-langkah (step-by-step) pengerjaan proyek DIY.
- **Integrasi Video:** Akses langsung ke video tutorial eksternal untuk pemahaman yang lebih baik.
- **Tema Premium:** Desain bertema workshop kayu (Woodworking) yang estetik dan modern.

## 🚀 Teknologi yang Digunakan
- **Framework:** React Native dengan Expo SDK 54.
- **Navigasi:** React Navigation (Native Stack).
- **State & Storage:** Context API & Expo Secure Store (untuk token JWT).
- **HTTP Client:** Axios.
- **Fonts:** Google Fonts (Outfit & Playfair Display).

## 🛠️ Cara Menjalankan
1. Pastikan Node.js sudah terinstall.
2. Clone repositori ini.
3. Masuk ke direktori proyek:
   ```bash
   cd mobile-toko-online
   ```
4. Install dependencies:
   ```bash
   npm install
   ```
5. Jalankan aplikasi:
   ```bash
   npx expo start
   ```
6. Scan QR Code menggunakan aplikasi **Expo Go** (Android) atau kamera (iOS).

## ⚙️ Konfigurasi API
Untuk menghubungkan aplikasi mobile dengan backend yang berjalan secara lokal:
1. Cari file `src/services/api.js`.
2. Ubah variabel `LOCAL_IP` menjadi alamat IP lokal komputer/laptop kamu (misal: `192.168.1.5`).
3. Pastikan backend Node.js kamu juga sedang dalam keadaan berjalan.

---
Dikembangkan untuk tugas akhir Binus - Rekayasa Perangkat Lunak.
