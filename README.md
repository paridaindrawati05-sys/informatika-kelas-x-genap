# E-Modul Informatika Kelas X, Semester Genap

Situs e-modul statis (HTML, CSS, JavaScript) untuk Informatika Kelas X Fase E, SMA Negeri 2 Tanjung Raja.
Tidak memerlukan server, database, atau proses build, sehingga langsung bisa dipasang di GitHub Pages.

## 1. Isi folder

```
emodul-informatika/
├── index.html          Beranda (hero, kartu lanjutkan belajar, jalur belajar)
├── materi.html         Daftar 16 pertemuan + pencarian + filter
├── belajar.html        Penampil: membuka satu materi/asesmen di dalam bingkai
├── asesmen.html        Daftar 5 asesmen (status Segera hadir / Tersedia)
├── panduan.html        Panduan siswa
├── sumber.html         Pustaka: sumber belajar (buku, portal, bacaan per pertemuan)
├── tentang.html        Pustaka: pengampu, alokasi waktu, capaian pembelajaran
├── 404.html            Halaman galat (dipakai otomatis oleh GitHub Pages)
├── .nojekyll           Memberi tahu GitHub Pages agar tidak memproses dengan Jekyll
├── assets/
│   ├── css/style.css   Seluruh tema (terang dan gelap)
│   └── js/
│       ├── data.js     <-- DATA: materi, unit, asesmen, tautan (satu-satunya berkas yang sering Anda ubah)
│       ├── theme.js    Tema terang/gelap
│       ├── core.js     Ikon, header, menu, footer, penyimpanan progres
│       ├── path.js     Penggambar "jalur belajar"
│       └── pages/      Skrip khusus tiap halaman
├── materi/             16 berkas HTML materi Anda (nama asli dipertahankan)
└── asesmen/            Tempat berkas asesmen (contoh-asesmen.html hanya contoh)
```

Menu situs: **Beranda**, **Kelas** (Materi, Asesmen), **Panduan**, **Pustaka** (Sumber Belajar, Tentang).

## 2. Cara mengunggah ke GitHub Pages (tanpa instal apa pun)

1. Buat akun di <https://github.com> (jika belum punya), lalu masuk.
2. Klik tanda **+** di pojok kanan atas, pilih **New repository**.
3. Isi **Repository name**, misalnya `emodul-informatika-x`. Pilih **Public** (GitHub Pages gratis hanya untuk repositori publik). Klik **Create repository**.
4. Di halaman repositori yang masih kosong, klik tautan **uploading an existing file**.
5. Ekstrak berkas ZIP ini di komputer. Buka foldernya, lalu **pilih semua isinya** (index.html, folder assets, folder materi, dan seterusnya) dan seret ke halaman GitHub.
   Seret **isinya**, bukan folder induknya. `index.html` harus berada di tingkat paling atas repositori.
   Pastikan berkas tersembunyi `.nojekyll` ikut terunggah. Jika tidak terlihat di komputer Anda, tidak masalah: situs tetap berjalan karena tidak memakai fitur Jekyll.
6. Tunggu semua berkas selesai terunggah, tulis catatan seperti `Unggah e-modul`, lalu klik **Commit changes**.
7. Buka **Settings > Pages**. Pada **Build and deployment**, ubah **Source** menjadi **Deploy from a branch**. Pilih branch **main** dan folder **/ (root)**, lalu klik **Save**.
8. Tunggu 1 sampai 3 menit lalu muat ulang halaman Settings > Pages. Alamat situs akan tampil di bagian atas:

   `https://NAMA-PENGGUNA.github.io/emodul-informatika-x/`

9. Bagikan alamat itu kepada siswa (bisa dijadikan tautan atau kode QR).

> Batas unggah lewat browser adalah 100 berkas sekali seret. Proyek ini sekitar 40 berkas, jadi cukup satu kali unggah.
> Jika kelak berkasnya bertambah banyak, unggah dalam beberapa tahap.

### Alternatif: lewat Git di terminal

```bash
cd emodul-informatika
git init
git add .
git commit -m "Unggah e-modul"
git branch -M main
git remote add origin https://github.com/NAMA-PENGGUNA/emodul-informatika-x.git
git push -u origin main
```

Setelah itu lanjutkan dari langkah 7 di atas.

## 3. Cara memperbarui

| Keperluan | Yang dilakukan |
|---|---|
| Mengganti isi materi | Unggah berkas HTML baru dengan **nama yang sama** ke folder `materi/` (GitHub: buka folder > **Add file > Upload files**). Pilih **Commit changes**. |
| Mengganti judul, tujuan, atau indikator | Ubah teks pada bagian `materi` di `assets/js/data.js` (klik berkas > ikon pensil). |
| Menambah asesmen | Lihat bagian 4. |
| Menambah pertemuan baru | Taruh berkasnya di `materi/`, lalu salin satu blok di dalam larik `materi` pada `data.js`, ubah `tm`, `judul`, `berkas`, dan teksnya. Atur `unit` agar pertemuan masuk kelompok yang tepat; posisi asesmen diatur lewat `setelah` pada bagian `asesmen`. |
| Mengganti nama sekolah atau guru | Ubah bagian `situs` di `data.js`. |

Perubahan biasanya tampil di situs dalam 1 sampai 2 menit. Jika masih terlihat versi lama, tekan **Ctrl + F5** (atau muat ulang paksa di HP).

## 4. Menambahkan asesmen kapan saja

Lima asesmen sudah terdaftar sesuai ATP dengan status **segera** (tombol nonaktif, tertulis Segera hadir).
Untuk mengaktifkan salah satunya:

**Cara A. Halaman HTML buatan sendiri**
1. Taruh berkasnya di folder `asesmen/`, misalnya `asesmen/formatif-1.html`.
2. Buka `assets/js/data.js`, cari blok `"id": "af1"`, lalu ubah dua baris ini:
   ```js
   "status": "tersedia",
   "berkas": "asesmen/formatif-1.html",
   ```

**Cara B. Tautan Google Formulir atau situs lain**
```js
"status": "tersedia",
"tautan": "https://forms.gle/xxxxxxxx",
```

Kode asesmen: `af1` (Formatif 1), `ats` (Tengah Semester), `af2` (Formatif 2), `af3` (Formatif 3), `sas` (Sumatif).
Cakupan materi tiap asesmen (`cakupan`) saya tentukan dari posisinya pada ATP. Silakan sesuaikan bila berbeda.

## 5. Mencoba di komputer sebelum diunggah

Klik ganda `index.html` sudah cukup untuk melihat tampilannya. Agar perilakunya sama persis dengan GitHub Pages
(misalnya sinkronisasi tema ke dalam materi), jalankan server lokal:

```bash
python3 -m http.server 8000
```
lalu buka <http://localhost:8000>.

## 6. Jika ada masalah

| Gejala | Penyebab dan solusi |
|---|---|
| Situs menampilkan 404 | `index.html` belum berada di tingkat paling atas repositori, atau Pages belum diaktifkan (langkah 7). |
| Tampilan polos tanpa gaya | Folder `assets` tidak ikut terunggah, atau terunggah di dalam folder lain. |
| Materi tertentu kosong | Nama berkas di `materi/` tidak sama dengan yang tertulis pada `berkas` di `data.js`. GitHub Pages membedakan huruf besar dan kecil. |
| Tanda selesai siswa hilang | Progres disimpan di browser tiap perangkat. Hilang jika data browser dihapus atau berganti perangkat. Ini normal dan sudah dijelaskan di halaman Panduan. |

## 7. Catatan teknis

- Progres belajar dan tema disimpan di `localStorage` browser siswa. Tidak ada data yang dikirim ke server.
- Tema terang atau gelap di situs diteruskan ke dalam materi saat dibuka lewat halaman Belajar.
- Semua ikon digambar sebagai SVG di dalam kode, tanpa pustaka luar. Font memakai Calibri bila tersedia di perangkat.
- Tautan buku dan bacaan di halaman Sumber Belajar disalin dari berkas materi Anda dan tidak diuji ulang. Periksa sebelum dibagikan ke siswa.

---

Disusun untuk **Parida Indrawati, S.Pd.**
Guru Biologi dan Informatika
SMA Negeri 2 Tanjung Raja
