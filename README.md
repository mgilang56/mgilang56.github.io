# Portofolio Muhammad Gilang Martiansyah Muharram

Website portofolio bilingual (Bahasa Indonesia dan English) untuk Sarjana Sains Data (S.Si.D.) dari Institut Teknologi Sumatera (ITERA). Dibangun menggunakan HTML, CSS, dan JavaScript ES Modules tanpa framework atau proses build.

## Revisi pada paket ini

### Profil dan status akademik

- Foto profil formal mengenakan jas dan dasi digunakan pada pojok kiri atas; keterangan di bawah nama disederhanakan menjadi **PORTFOLIO**.
- Penanda gelar menggunakan **S.Si.D.**, bukan **DS**.
- Tombol khusus **Lihat Status Kelulusan** pada hero dihapus sesuai revisi terbaru. Badge gelar **S.Si.D.** pada foto profil tetap terhubung ke halaman PDDikti, dan pratinjau ijazah tetap tersedia pada bagian pendidikan.
- Periode studi diperbarui menjadi **2021–2026**. Tanggal kelulusan pada ijazah tercantum **25 September 2026**.
- Logo inisial pada footer dihapus sesuai anotasi revisi.

### Pengalaman asisten praktikum Komputasi Statistik

- Jabatan bahasa Inggris: **Computational Statistics Practicum Assistant**.
- Periode: **September–Desember 2024 (4 bulan)**, Semester Gasal TA 2024/2025.
- Materi pendampingan: regresi linear dan logistik, uji hipotesis (uji-t dan Chi-Square), analisis deret waktu, visualisasi dengan ggplot2 dan base R plotting, serta penggunaan tidyverse dan dplyr.
- Tugas pendampingan: membantu coding, debugging, dan interpretasi hasil analisis statistik.
- Sertifikat pada bagian kredensial telah diganti dengan file asli yang diberikan dan ditampilkan sebagai **Komputasi Statistik · Semester Gasal 2024/2025**.

### Proyek skripsi BERTopic

Kartu proyek menggunakan diagram metodologi yang diberikan, dengan alur:

1. Embedding — Sentence-BERT (all-MiniLM-L6-v2)
2. Reduksi dimensi — UMAP
3. Klasterisasi — HDBSCAN
4. Tokenisasi — CountVectorizer
5. Pembobotan — c-TF-IDF

Konten proyek ditulis berdasarkan skripsi *Penerapan Model BERTopic untuk Identifikasi Topik dan Analisis Tren Penelitian HIV pada Literatur Ilmiah*. Ringkasan hasil yang ditampilkan:

- 8.394 abstrak artikel ilmiah dari PubMed, periode 2015–2025.
- 13 topik utama dan satu kelompok noise/outlier.
- Coherence Cv agregat: **0,8041**.
- Embedding all-MiniLM-L6-v2: sekitar **45,5 detik** untuk seluruh korpus.
- Dua topik dominan: virologi molekuler HIV dan mekanisme seluler (2.287 dokumen; 27,25%), serta pencegahan HIV, PrEP, perilaku seksual, dan layanan kesehatan (2.283 dokumen; 27,20%).
- Tren publikasi ditulis sebagai pola pada korpus penelitian, bukan sebagai ukuran langsung epidemiologi HIV global.

Skripsi lengkap tersedia pada `assets/documents/bertopic_Final.pdf`. Kartu dan detail proyek juga menyediakan tautan ke folder Google Drive:

https://drive.google.com/drive/folders/1KmAsx649GnGBWn68pJMQtaIk3NwZshwE?usp=sharing

### Proyek klasifikasi suara nyamuk / Mosquid

Konten proyek diselaraskan dengan artikel *Klasifikasi Suara Nyamuk Berbasis CNN (Convolutional Neural Network) untuk Inovasi Pengendalian Hama dan Penyakit* serta tampilan aplikasi Streamlit.

- Dataset awal Proyek Abuzz: 1.285 rekaman dari 23 spesies; penelitian berfokus pada *Aedes aegypti*, *Anopheles stephensi*, dan *Culex pipiens*.
- Fitur audio: MFCC dan Mel-Spectrogram.
- CNN: lima blok konvolusi, filter 32/64/128/256/512, kernel 3×3, MaxPooling 2×2, regularisasi L2 0,01, dan dropout 0,3–0,45.
- Pelatihan: 100 epoch, batch size 32, dengan early stopping.
- Hasil: akurasi keseluruhan 98%; F1-score per kelas berada pada kisaran 0,98–0,99.
- Aplikasi Mosquid mendukung unggah audio, prediksi spesies, dan visualisasi Mel-spectrogram.
- Surat penerimaan artikel mencantumkan Prosiding Seminar Nasional Sains dan Teknologi (SainTek) Seri III, Vol. 2 No. 1 (2025), Article ID 167.

Artikel lengkap tersedia pada `assets/documents/KlasifikasiSuaraNyamuk.pdf`. Tautan pendukung:

- Aplikasi Mosquid: https://mosquid1.streamlit.app
- Folder Google Drive: https://drive.google.com/drive/folders/1oRRMU7lVhWxKyTWd8Hgb6lTCYpWoh4cw?usp=sharing

### Revisi lain

- Pada detail proyek dokumentasi sampling lingkungan, bagian **03 / Temuan & Bukti**, **04 / Dampak & Pembelajaran**, dan **Profil Teknis** disembunyikan sesuai anotasi.
- Tautan PDF skripsi dan artikel ditambahkan pada kartu proyek serta panel detail proyek.
- Tautan folder Google Drive ditambahkan di detail masing-masing proyek.
- Kanal LinkedIn, Instagram, WhatsApp, dan email tetap berupa tautan aktif pada beranda dan bagian kontak. Empat kartu Institusi & Komunitas juga menjadi tautan langsung ke Instagram resmi ITERA, SysLab, HMSD, dan Sains Data ITERA.
- Navigasi cepat vertikal di sisi kiri dihapus sesuai revisi terbaru.

## Fitur website

- Bahasa Indonesia dan English.
- Tema terang dan gelap.
- Foto profil formal di navigasi dan foto wisuda pada hero.
- Badge gelar S.Si.D. pada foto profil terhubung ke verifikasi resmi PDDikti; tombol khusus status kelulusan di hero telah dihapus. Pratinjau ijazah tetap dapat dibuka dari bagian pendidikan.
- Profil akademik, pengalaman, keahlian, perangkat lunak, proyek, kredensial, dan kontak.
- Detail studi kasus interaktif, daftar 13 topik BERTopic, metrik penelitian, dan tautan dokumen.
- Pratinjau aplikasi Mosquid dan tautan demo langsung.
- Filter sertifikat serta lightbox untuk pratinjau dokumen.
- Formulir kontak menyiapkan draft Gmail; formulir tidak mengirim data ke server.

## Menjalankan website secara lokal

Tidak memerlukan instalasi framework atau proses build. Dari folder proyek, jalankan:

```bash
python -m http.server 8000
```

Kemudian buka `http://localhost:8000` di browser. Gunakan server lokal karena website memuat JavaScript melalui ES Modules.

## Struktur proyek

```text
.
├── index.html
├── styles.css
├── README.md
├── START-HERE.txt
├── js/
│   ├── app.js
│   ├── data.js
│   └── i18n.js
└── assets/
    ├── asset-manifest.json
    ├── documents/
    │   ├── bertopic_Final.pdf
    │   └── KlasifikasiSuaraNyamuk.pdf
    └── images/
```

## Mengubah konten

- `js/data.js`: profil kontak, pengalaman, keterampilan, proyek, hasil penelitian, daftar topik, tautan dokumen, kredensial, dan aset.
- `js/i18n.js`: teks antarmuka serta terjemahan Bahasa Indonesia/English.
- `js/app.js`: rendering, bahasa/tema, filter proyek dan sertifikat, detail proyek, lightbox, dan formulir kontak.
- `styles.css`: warna, tipografi, layout, komponen, dan breakpoint responsif.
- `index.html`: struktur halaman, navigasi utama, dan tombol CV.
- `assets/asset-manifest.json`: daftar aset visual dan dokumen.

## Tautan CV

Tombol **Unduh CV / Download CV** membuka folder Google Drive berikut. Pengunjung dapat memilih CV bahasa Inggris atau Indonesia di dalam folder:

https://drive.google.com/drive/folders/1JvG92G1gFrJHlizM8OxCpV8oD4dopiXm?usp=sharing

## Kontak

- Email: `mgilangmartiansyah@gmail.com`
- WhatsApp: `+62 851-5772-5574`
- LinkedIn: https://www.linkedin.com/in/mgilang-mm/
- Instagram: https://www.instagram.com/mgilangmartiansyahm/

## Pemeriksaan sebelum publikasi

Jalankan pemeriksaan sintaks berikut dari folder proyek:

```bash
node --check js/data.js
node --check js/app.js
node --check js/i18n.js
```

Pastikan folder `assets/documents/` dan `assets/images/` ikut terunggah ke hosting agar tautan PDF dan gambar tidak putus.
