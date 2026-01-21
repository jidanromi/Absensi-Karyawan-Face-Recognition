# 🚀 Panduan Deploy ke Vercel

## 📋 Persiapan

### 1. Install Git (jika belum)
Download dari: https://git-scm.com/downloads

### 2. Buat Akun Vercel
- Kunjungi: https://vercel.com
- Sign up dengan GitHub (recommended) atau email

### 3. Install Vercel CLI (Opsional)
```bash
npm install -g vercel
```

---

## 🎯 Metode 1: Deploy via Vercel Dashboard (Termudah)

### Langkah 1: Upload ke GitHub

1. **Buat Repository GitHub**
   - Buka https://github.com/new
   - Nama repository: `absensi-face-recognition`
   - Set ke **Public** atau **Private**
   - Jangan centang "Initialize with README"
   - Klik **Create repository**

2. **Push Code ke GitHub**
   ```bash
   # Buka terminal di folder aplikasi
   cd "d:\Apk Sederhana Jidan\Aplikasi Absensi QR Code"
   
   # Initialize Git
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial commit - Face Recognition Attendance App"
   
   # Add remote (ganti USERNAME dengan username GitHub Anda)
   git remote add origin https://github.com/USERNAME/absensi-face-recognition.git
   
   # Push
   git branch -M main
   git push -u origin main
   ```

### Langkah 2: Deploy di Vercel

1. **Login ke Vercel**
   - Buka https://vercel.com/dashboard
   - Klik **"Add New..."** → **"Project"**

2. **Import Repository**
   - Pilih repository `absensi-face-recognition`
   - Klik **"Import"**

3. **Configure Project**
   - **Framework Preset**: Other (atau None)
   - **Root Directory**: `./` (default)
   - **Build Command**: (kosongkan)
   - **Output Directory**: (kosongkan)
   - Klik **"Deploy"**

4. **Tunggu Deploy Selesai** ⏳
   - Vercel akan otomatis build dan deploy
   - Biasanya selesai dalam 1-2 menit

5. **Aplikasi Live!** 🎉
   - Anda akan dapat URL seperti: `https://absensi-face-recognition.vercel.app`
   - Klik URL untuk membuka aplikasi

---

## 🎯 Metode 2: Deploy via Vercel CLI

```bash
# Buka terminal di folder aplikasi
cd "d:\Apk Sederhana Jidan\Aplikasi Absensi QR Code"

# Login ke Vercel
vercel login

# Deploy
vercel

# Ikuti prompt:
# - Set up and deploy? Yes
# - Which scope? (pilih akun Anda)
# - Link to existing project? No
# - Project name? absensi-face-recognition
# - Directory? ./
# - Override settings? No

# Deploy ke production
vercel --prod
```

---

## 🎯 Metode 3: Drag & Drop (Paling Mudah!)

1. **Compress Folder**
   - Zip semua file aplikasi
   - Atau langsung drag folder

2. **Upload ke Vercel**
   - Buka https://vercel.com/new
   - Drag & drop folder atau zip file
   - Tunggu upload selesai
   - Klik **"Deploy"**

3. **Selesai!**
   - Aplikasi langsung live

---

## ✅ Setelah Deploy

### 1. Test Aplikasi
- Buka URL yang diberikan Vercel
- Test login admin: `admin` / `admin123`
- Test akses kamera (harus izinkan)
- Test absensi dengan foto

### 2. Custom Domain (Opsional)
- Di Vercel Dashboard → Project Settings → Domains
- Tambahkan domain custom Anda
- Update DNS sesuai instruksi

### 3. Environment Variables (Jika Perlu)
- Di Vercel Dashboard → Project Settings → Environment Variables
- Tambahkan variable jika diperlukan

---

## 🔧 Update Aplikasi

### Via GitHub
```bash
# Edit file yang diperlukan
# Kemudian commit dan push

git add .
git commit -m "Update: deskripsi perubahan"
git push
```
**Vercel akan otomatis re-deploy!** 🚀

### Via Vercel CLI
```bash
vercel --prod
```

---

## ⚠️ Troubleshooting

### Kamera Tidak Berfungsi
✅ **Solusi**: Vercel otomatis pakai HTTPS, jadi kamera harusnya jalan
- Pastikan browser izinkan akses kamera
- Coba refresh halaman

### Data Hilang Setelah Refresh
✅ **Normal**: Data disimpan di LocalStorage browser
- Data tersimpan per device/browser
- Lakukan backup rutin dengan fitur "Backup Data"

### Build Failed
✅ **Cek**:
- Pastikan semua file ada
- Cek `vercel.json` sudah benar
- Lihat error log di Vercel dashboard

### Custom Domain Tidak Jalan
✅ **Cek**:
- DNS sudah update (bisa butuh 24-48 jam)
- SSL certificate sudah aktif
- Coba akses via HTTPS

---

## 📊 Monitoring

### Analytics
- Vercel Dashboard → Analytics
- Lihat visitor, performance, dll

### Logs
- Vercel Dashboard → Deployments → View Logs
- Debug jika ada error

---

## 💡 Tips

1. **Free Tier Limits**
   - 100GB Bandwidth/bulan
   - Unlimited deployments
   - Cukup untuk aplikasi internal

2. **Performance**
   - Vercel otomatis optimize
   - CDN global
   - Fast loading

3. **Security**
   - HTTPS otomatis
   - DDoS protection
   - Secure by default

4. **Backup**
   - Selalu backup data via fitur "Backup Data"
   - Download file JSON secara berkala

---

## 🎉 Selesai!

Aplikasi Anda sekarang sudah live di internet!

**URL Example**: `https://absensi-face-recognition.vercel.app`

Share URL ini ke karyawan untuk mulai absensi! 📸

---

## 📞 Support

Jika ada masalah:
1. Cek Vercel Documentation: https://vercel.com/docs
2. Cek Vercel Community: https://github.com/vercel/vercel/discussions
3. Contact support Vercel

---

**Happy Deploying!** 🚀
