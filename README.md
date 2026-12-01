# Portofolio Arman Hardiansyah

Website portofolio statis (HTML, CSS, JavaScript). Tidak perlu instalasi atau proses build.

## Menjalankan
Ekstrak ZIP, lalu buka `index.html` di browser. Font dimuat dari Google Fonts (perlu internet).

## Struktur
```
portofolio-arman/
├── index.html              Isi halaman (teks, proyek, kontak)
├── README.md
└── assets/
    ├── css/
    │   ├── base.css        Warna, tata letak, komponen utama
    │   ├── responsive.css  Penyesuaian ukuran layar
    │   ├── skill-tree.css  Peta skill, AH Core, tooltip, popup
    │   ├── route.css       Rute Karya di HP dan tablet
    │   └── contact.css     Bagian Join Party
    ├── data/
    │   ├── projects.js     Detail proyek
    │   ├── skills.js       Daftar skill dan cabangnya
    │   ├── levels.js       Level skill (1-4)
    │   └── icons.js        Lokasi ikon
    ├── js/
    │   ├── main.js         Proyek, filter, Cipher Lab, kontak, menu
    │   ├── skill-info.js   Tooltip dan popup skill
    │   ├── skill-map.js    Susunan peta skill
    │   └── skill-camera.js Geser, zoom, efek cembung
    └── icons/              Ikon skill dan lisensinya
```
Urutan file CSS dan JavaScript di `index.html` jangan diubah.

## Yang sering diubah
| Ingin mengubah | File |
|---|---|
| Teks, kartu proyek, kontak, Rute Karya | `index.html` |
| Isi jendela detail proyek | `assets/data/projects.js` |
| Level skill | `assets/data/levels.js` |
| Membuka skill (ubah 0 menjadi 1) | `assets/data/skills.js`, lalu tambahkan levelnya di `levels.js` |
| Ikon skill | `assets/icons/skills/` dan `assets/data/icons.js` |

- Angka pada panel Status Player di `index.html` ditulis manual. Perbarui jika jumlah proyek, skill, atau cabang berubah.
- Nama di tooltip AH Core ada di `assets/js/skill-map.js`.
- Skill baru juga memerlukan entri di `icons.js`.
- Posisi skill dihitung otomatis. Tidak ada koordinat yang perlu diisi: `skill-map.js` melebarkan jarak antar lapisan sampai tidak ada skill atau label yang saling menimpa, dan `skill-camera.js` menyesuaikan batas geser dan zoom dengan ukuran peta. Menambah skill atau cabang cukup lewat `skills.js`, `levels.js`, dan `icons.js`.

## Publikasi
Unggah seluruh isi folder ini ke hosting statis, dengan `index.html` di folder utama.

## Ikon
Sebagian ikon berasal dari Devicon dan Simple Icons (lisensi disertakan). Logo tetap milik pemilik mereknya masing-masing.
