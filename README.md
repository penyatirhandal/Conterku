# ConterKu

Aplikasi pencatat keuangan & hasil jual topup e-wallet/pulsa. Tampilan minimalis, data tersimpan lokal di perangkat, dan berjalan **100% offline** (Tailwind + font ikut dibundel).

Dibuat oleh **isac**.

Repo: [github.com/penyatirhandal/Conterku](https://github.com/penyatirhandal/Conterku)

## Arsitektur

- **Web app** (`www/index.html`) — satu halaman HTML dengan Tailwind CSS yang di-compile lokal.
- **Laporan PDF** — dibuat offline di perangkat memakai jsPDF + autoTable yang dibundel di `www/assets/vendor/`.
- **Capacitor 9** — membungkus web app menjadi aplikasi Android native.
- **GitHub Actions** — setiap push ke `main` otomatis membangun APK debug dan menerbitkannya sebagai GitHub Release.

```
www/                    Web app (index.html, logo, font, tailwind.css hasil build)
src/input.css           Sumber Tailwind + @font-face lokal
assets/                 Sumber gambar untuk generate icon & splash Android
android/                Project Android (Capacitor)
.github/workflows/      CI build APK
capacitor.config.ts     Konfigurasi Capacitor (appId, splash, status bar)
```

## Cara build & install di HP (tanpa PC)

1. Push perubahan ke branch `main` (atau jalankan workflow manual dari tab **Actions**).
2. Tunggu workflow **Build APK** selesai (± 3–8 menit).
3. Buka tab **Releases** di repo GitHub.
4. Unduh `ConterKu-debug.apk` dari release terbaru.
5. Buka file APK di HP → izinkan **Install unknown apps** untuk browser/file manager → install.

APK debug bisa dipasang berdampingan dengan versi lama? **Tidak** — update akan menimpa versi lama, dan data tetap aman selama app tidak di-uninstall.

## Menjalankan secara lokal (untuk pengembangan tampilan)

```bash
npm install
npm run build:css        # compile Tailwind ke www/assets/tailwind.css
npx serve www            # atau buka www/index.html langsung di browser
```

> Build APK lokal butuh JDK 21 + Android SDK. Cara termudah: biarkan GitHub Actions yang membangun.

## Perintah penting

| Perintah | Fungsi |
|---|---|
| `npm run build:css` | Compile Tailwind + font lokal |
| `npm run cap:sync` | Build CSS lalu sinkronkan web assets ke Android |
| `npm run android:build` | Build APK debug lokal (butuh JDK 21 + Android SDK) |
| `npm run assets:generate` | Regenerate icon & splash dari folder `assets/` |
| `npx cap open android` | Buka project di Android Studio |

## Mengganti logo / icon aplikasi

1. Siapkan gambar sumber (minimal 1024×1024 untuk icon, 2732×2732 untuk splash).
2. Ganti `assets/icon-only.png`, `assets/icon-foreground.png`, `assets/icon-background.png`, dan `assets/splash.png`.
3. Jalankan `npm run assets:generate`.
4. Commit `android/app/src/main/res/` lalu push.

Logo di dalam aplikasi memakai `www/assets/logo.png` dan bersifat tetap (tidak ada fitur unggah logo/profil pengguna).

## Laporan PDF

Buka tab **Pengaturan** (ikon gerigi di header HP atau menu *Pengaturan* di sidebar desktop):

- Pilih periode: **7 hari**, **30 hari**, **Bulan ini**, **Semua**, atau rentang tanggal sendiri.
- Ringkasan omzet, laba bersih, jumlah transaksi, dan kasbon langsung diperbarui.
- Atur opsi **Sertakan tabel transaksi** dan **Sertakan ringkasan dompet**.
- Tekan **Unduh laporan PDF**. Di browser file langsung terunduh; di APK file disimpan lewat share sheet Android.
- PDF memuat kepala laporan, ringkasan, tabel dompet, rincian transaksi dengan warna status, total, dan nomor halaman.
- Semua proses berjalan di perangkat tanpa koneksi internet.

## Data & backup

- Semua data disimpan di **localStorage** WebView perangkat.
- Gunakan **Export CSV** dan **Backup JSON** secara rutin. Di APK, file disimpan lewat share sheet Android (pilih Files/Drive/WhatsApp, dll).
- **Uninstall aplikasi = data hilang.** Backup dulu sebelum uninstall.
- Jangan mengubah `appId` (`id.canacreid.conterku`) setelah dipakai, karena akan dianggap aplikasi baru.

## Update versi

Edit `android/app/build.gradle`:

```gradle
versionCode 2      // naikkan setiap rilis
versionName "0.1.1"
```

Lalu push. Release akan otomatis dibuat dengan nama build terbaru.

## Troubleshooting

- **Workflow gagal di Gradle**: cek log step *Build debug APK*. Biasanya karena versi SDK/AGP berubah; jalankan `npx cap sync android` terbaru.
- **APK tidak bisa di-install**: pastikan mengizinkan install dari sumber tidak dikenal, dan uninstall versi dengan tanda tangan berbeda.
- **Tampilan tanpa style**: pastikan `www/assets/tailwind.css` ada (jalankan `npm run build:css`).
- **Font tidak muncul**: pastikan file `.woff2` ada di `www/assets/fonts/`.
