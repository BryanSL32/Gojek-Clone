# Gojek-Clone
Aplikasi tiruan (*clone*) antarmuka beranda **Gojek** sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini menampilkan lima bagian UI utama yang telah dipecah ke dalam komponen-komponen terpisah agar kode lebih rapi, modular, dan mudah dikembangkan.

## Identitas Pembuat
- Nama : Bryan Stevenson Leonardo
- Nim : 253303620006
- Program Studi : Sistem Informasi

## Fitur Utama
- **Header (`Header.js`):** Menampilkan sapaan pengguna (`Selamat Pagi, Bryan!`), lokasi (`Medan`), serta ikon avatar profil dengan latar belakang hijau khas (`#00b894`) dan sudut bawah membulat.
- **Layanan Populer (`ServiceGrid.js`):** Menampilkan grid 2x2 layanan utama (`Go-Ride`, `Go-Food`, `Go-Send`, dan `Go-Play`) dengan tombol interaktif menggunakan `Pressable` (efek *opacity* saat ditekan).
- **Promo Menarik (`PromoBanner.js`):** Menampilkan daftar banner promo dalam bentuk *horizontal carousel* (`ScrollView horizontal`) dengan warna kartu yang berbeda-beda.
- **Restoran Terdekat (`MerchantsSection.js`):** Menampilkan daftar kartu merchant/restoran secara horizontal lengkap dengan nama, rating, dan jarak.
- **Navigasi Bawah (`BottomNavigation.js`):** Menampilkan *fixed bottom navigation bar* dengan 4 menu (`Home`, `Activity`, `Inbox`, dan `Account`) beserta indikator tab aktif.

## Teknologi yang Digunakan
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- JavaScript

## Struktur Folder
```text
Gojek-Clone1/
├── .expo/
├── assets/
├── components/
│   ├── BottomNavigation.js
│   ├── Header.js
│   ├── MerchantsSection.js
│   ├── PromoBanner.js
│   └── ServiceGrid.js
├── node_modules/
├── .gitignore
├── AGENTS.md
├── App.js
├── app.json
├── index.js
├── LICENSE
├── package-lock.json
├── package.json
└── README.md
```

## Cara Menjalankan Proyek

1. **Clone repositori ini**
   ```bash
   git clone [https://github.com/BryanSL32/Gojek-Clone.git]
   ```

2. **Masuk ke direktori proyek**
   ```bash
   cd Gojek-Clone
   ```

3. **Instal dependensi**
   ```bash
   npm install
   ```

4. **Jalankan server Expo**
   ```bash
   npx expo start
   ```

5. **Buka aplikasi**
   - Pindai kode QR menggunakan aplikasi **Expo Go** di perangkat Android atau iOS.
   - Atau tekan `a` untuk membuka di emulator Android, `i` untuk simulator iOS, dan `w` untuk menjalankan di browser web.

## Screenshot dari Handphone
<img width="280" alt="tp7" src="https://github.com/user-attachments/assets/1f641469-1cd7-4961-9004-6b26b02d9827" />

