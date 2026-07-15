# MeowCare — Your Trusted Cat Care Companion 🐾

Repo ini punya dua bagian:

```
index.html      → Landing page (halaman utama, tema krem/hijau tua)
landing.css     → Styling landing page

app/index.html  → Aplikasi MeowCare (splash, login/daftar, home, dst.)
app/style.css   → Styling aplikasi (tema ungu/lavender)
app/script.js   → Logika navigasi & interaksi aplikasi
```

## Alur

Pengunjung mendarat di landing page (`index.html`). Tombol **"Masuk"**,
**"Mulai Sekarang, Gratis"**, dan **"Coba Sebagai Tamu"** mengarahkan ke
`app/index.html#auth`, yang langsung membuka layar **Login/Daftar** di
aplikasi (bukan splash screen), lengkap dengan tab switcher Masuk/Daftar
dan tombol "Coba Sebagai Tamu" di dalam aplikasi itu sendiri.

## Menjalankan secara lokal
```bash
python3 -m http.server 8000
```
Buka `http://localhost:8000` untuk landing page,
atau `http://localhost:8000/app/` untuk langsung ke aplikasi.

## Deploy ke GitHub Pages
1. Push seluruh isi folder ini (termasuk folder `app/`) ke branch `main`.
2. Di repo GitHub: **Settings → Pages → Source: Deploy from a branch**,
   branch **main**, folder **/(root)** → **Save**.
3. Situs aktif di `https://USERNAME.github.io/NAMA-REPO/`.

## Catatan
Ini prototipe front-end (HTML/CSS/JS murni, tanpa backend sungguhan).
Data akun, kucing, dan booking bersifat contoh (dummy) dan tidak
tersimpan permanen antar sesi.
