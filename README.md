# Aplikasi Absensi Face Recognition

Aplikasi absensi karyawan berbasis web menggunakan teknologi **Face Recognition** dengan deteksi lokasi dan waktu otomatis.

## 🚀 Fitur Utama

### Untuk Karyawan
- 📸 **Face Recognition** - Absensi dengan foto wajah
- 🤖 **Deteksi Wajah Otomatis** - Menggunakan AI untuk mendeteksi wajah
- 📍 **Deteksi Lokasi Otomatis** - Mencatat lokasi saat absensi
- ⏰ **Pencatatan Waktu Real-time** - Tanggal dan jam otomatis

### Untuk Admin
- 👥 **Manajemen Karyawan** - Tambah, lihat, dan hapus data karyawan
- 📊 **Dashboard Statistik** - Lihat ringkasan absensi
- 📋 **Riwayat Absensi** - Lihat semua data absensi dengan filter tanggal
- 🖼️ **Galeri Foto** - Lihat foto referensi dan foto absensi karyawan
- 📥 **Export Excel** - Download data absensi dalam format Excel
- 💾 **Backup Data** - Download backup data dalam format JSON

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur aplikasi
- **CSS3** - Styling dengan design modern dan animasi
- **JavaScript (Vanilla)** - Logika aplikasi
- **LocalStorage** - Penyimpanan data lokal (tanpa database)
- **TensorFlow.js** - Machine learning framework
- **BlazeFace** - Model deteksi wajah dari Google
- **MediaDevices API** - Akses kamera
- **SheetJS (XLSX)** - Library untuk export Excel
- **Geolocation API** - Deteksi lokasi
- **OpenStreetMap Nominatim** - Reverse geocoding

## 📦 Cara Menggunakan

### 1. Instalasi
Tidak perlu instalasi! Cukup buka file `index.html` di browser modern (Chrome, Firefox, Edge, Safari).

**PENTING:** Aplikasi ini memerlukan **HTTPS** atau **localhost** untuk mengakses kamera. Jika membuka dari file lokal, gunakan local server.

### 2. Login Admin
**Kredensial Default:**
- Username: `admin`
- Password: `admin123`

### 3. Menambah Karyawan
1. Login sebagai admin
2. Klik tab "Daftar Karyawan"
3. Klik tombol "Tambah Karyawan"
4. Isi form dan upload foto referensi (opsional)
5. Simpan

### 4. Absensi Karyawan
1. Di halaman login, pilih tab "Karyawan"
2. Klik "Mulai Absensi"
3. Izinkan akses kamera
4. Posisikan wajah di depan kamera
5. Klik "Ambil Foto"
6. Pilih nama karyawan dari dropdown
7. Klik "Konfirmasi Absensi"
8. ✅ Absensi tercatat otomatis dengan foto!

### 5. Melihat Galeri Foto
1. Login sebagai admin
2. Klik tab "Galeri Foto"
3. Pilih karyawan dari dropdown
4. Lihat foto referensi dan semua foto absensi

### 6. Export Data
1. Login admin → Tab "Riwayat Absensi"
2. Klik "Export Excel" untuk download .xlsx
3. Atau "Backup Data" untuk download .json

## 📱 Fitur Penyimpanan Data

Data disimpan menggunakan **LocalStorage** browser, yang berarti:
- ✅ Tidak perlu database server
- ✅ Data tersimpan di browser lokal
- ✅ Akses cepat tanpa koneksi internet (kecuali untuk reverse geocoding)
- ⚠️ Data akan hilang jika cache browser dibersihkan
- 💡 **Solusi**: Lakukan backup data secara berkala dengan fitur "Backup Data"

## 🎨 Desain

Aplikasi ini menggunakan desain modern dengan:
- **Gradient colors** - Warna gradasi yang menarik
- **Glassmorphism** - Efek kaca transparan
- **Smooth animations** - Animasi halus dan responsif
- **Responsive layout** - Tampilan optimal di semua perangkat
- **Dark theme** - Tema gelap yang elegan

## 📊 Struktur Data

### Employee (Karyawan)
```json
{
  "id": "EMP001",
  "name": "Ahmad Fauzi",
  "position": "Manager IT",
  "email": "ahmad.fauzi@company.com",
  "phone": "081234567890",
  "photo": "data:image/jpeg;base64,..."
}
```

### Attendance (Absensi)
```json
{
  "employeeId": "EMP001",
  "employeeName": "Ahmad Fauzi",
  "date": "21 Januari 2026",
  "time": "08:30:15",
  "timestamp": "2026-01-21T01:30:15.000Z",
  "location": "Jakarta Pusat, DKI Jakarta",
  "coordinates": "-6.208763, 106.845599",
  "photo": "data:image/jpeg;base64,..."
}
```

## 🔒 Keamanan & Privacy

- Login admin dengan username dan password
- Data tersimpan lokal di browser pengguna
- Foto disimpan dalam format base64 di LocalStorage
- Tidak ada transmisi data ke server eksternal (kecuali untuk geocoding)
- Akses kamera hanya saat diperlukan

## 🌐 Browser Support

Aplikasi ini mendukung browser modern dengan dukungan WebRTC:
- ✅ Google Chrome (Recommended)
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Safari (macOS/iOS)
- ⚠️ Internet Explorer (Tidak didukung)

## 📝 Catatan Penting

1. **Izin Kamera**: Aplikasi memerlukan izin akses kamera untuk face recognition
2. **Izin Lokasi**: Aplikasi memerlukan izin akses lokasi untuk mencatat posisi absensi
3. **HTTPS Required**: Untuk production, aplikasi harus dijalankan di HTTPS (kamera memerlukan secure context)
4. **LocalStorage Limit**: Browser memiliki limit ~5-10MB untuk LocalStorage. Jika menyimpan banyak foto, pertimbangkan untuk backup dan clear data lama
5. **Backup Rutin**: Lakukan backup data secara berkala untuk menghindari kehilangan data

## 🎯 Tips Penggunaan

1. **Pencahayaan yang Baik** - Pastikan wajah terlihat jelas dengan pencahayaan cukup
2. **Posisi Wajah** - Hadapkan wajah langsung ke kamera
3. **Jarak Optimal** - Jarak 30-50 cm dari kamera untuk hasil terbaik
4. **Foto Referensi** - Upload foto referensi karyawan untuk memudahkan identifikasi
5. **Backup Berkala** - Export data setiap minggu/bulan untuk keamanan

## 🆘 Troubleshooting

### Kamera tidak berfungsi
- Pastikan browser memiliki izin akses kamera
- Gunakan HTTPS atau localhost (bukan file://)
- Coba refresh halaman
- Periksa apakah kamera tidak digunakan aplikasi lain

### Face detection tidak berfungsi
- Pastikan koneksi internet aktif (untuk load model)
- Tunggu hingga model selesai loading
- Pastikan wajah terlihat jelas di kamera
- Coba dengan pencahayaan lebih baik

### Lokasi tidak terdeteksi
- Pastikan browser memiliki izin akses lokasi
- Aktifkan GPS/Location Services di device
- Coba refresh halaman

### Data hilang
- Restore dari file backup JSON
- Jangan clear browser cache tanpa backup terlebih dahulu

### LocalStorage penuh
- Export dan hapus data absensi lama
- Lakukan backup terlebih dahulu
- Pertimbangkan untuk tidak menyimpan foto jika storage terbatas

## 🔄 Cara Menjalankan dengan Local Server

### Menggunakan Python (Recommended)
```bash
# Buka terminal di folder aplikasi
python -m http.server 8080

# Atau gunakan file start.bat yang sudah disediakan
```

### Menggunakan Node.js
```bash
npx http-server -p 8080
```

### Menggunakan PHP
```bash
php -S localhost:8080
```

Kemudian buka browser dan akses: `http://localhost:8080`

## 📄 Lisensi

Aplikasi ini dibuat untuk keperluan internal PT. Jidan.

## 👨‍💻 Developer

Dibuat dengan ❤️ menggunakan Vanilla JavaScript + TensorFlow.js

---

**Version:** 2.0.0 (Face Recognition)  
**Last Updated:** 21 Januari 2026

## 🆕 Changelog

### Version 2.0.0 (21 Jan 2026)
- ✨ Migrasi dari QR Code ke Face Recognition
- 🤖 Integrasi TensorFlow.js dan BlazeFace
- 📸 Fitur capture foto dengan kamera
- 🖼️ Galeri foto karyawan
- 📊 Penyimpanan foto absensi
- 🎨 UI/UX improvements

### Version 1.0.0
- 🔲 QR Code scanning (deprecated)
