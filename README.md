# Profil Pribadi Bayu Ramazandi

Situs pribadi interaktif dengan desain modern bertema "dark red tech aesthetic", dibuat untuk Bayu Ramazandi - mahasiswa Teknik Informatika dan Fullstack Developer Mobile App.

## Fitur Utama

- **Desain Modern**: Menggabungkan Bootstrap 5.3 dan TailwindCSS dengan animasi dinamis
- **Tema Gelap**: Gaya "dark red tech aesthetic" dengan warna dominan merah gelap
- **Elemen Interaktif**: 
  - Animasi partikel di halaman utama
  - Mini-game HTML5 "Code Runner"
  - Simulasi terminal proyek
  - Animasi skill bar
- **Responsif**: Sepenuhnya responsif untuk semua ukuran layar
- **PWA Ready**: Dapat diinstall sebagai aplikasi di perangkat mobile
- **Keyboard Shortcuts**: 
  - `G` untuk membuka halaman game
  - `H` untuk kembali ke halaman utama

## Struktur Proyek

```
profil-bayu/
├── index.html          # Halaman utama
├── profil.jpg          # Foto profil
├── manifest.json       # Konfigurasi PWA
├── service-worker.js   # Service worker untuk offline support
├── css/
│   └── custom.css      # CSS kustom
├── js/
│   └── main.js         # JavaScript utama
├── pages/
│   ├── about.html      # Halaman tentang
│   ├── projects.html   # Halaman proyek
│   └── game.html       # Halaman game terpisah
└── README.md           # Dokumentasi ini
```

## Teknologi yang Digunakan

- **HTML5** - Struktur dasar
- **CSS3** - Styling dan animasi
- **JavaScript** - Interaktivitas
- **Bootstrap 5.3** - Komponen dan grid system
- **TailwindCSS** - Utility-first CSS framework
- **Particles.js** - Animasi partikel latar belakang
- **AOS.js** - Animasi saat scroll
- **Font Awesome** - Ikon

## Cara Menjalankan

1. Clone repository ini
2. Buka file `index.html` di browser, atau
3. Gunakan Live Server extension di VS Code
4. Untuk fitur PWA penuh, host di server HTTPS

## Fitur Interaktif

### 1. Halaman Utama
- Hero section dengan animasi partikel
- Scroll indicator animasi
- Tombol CTA "Lihat Profil"

### 2. Tentang Saya
- Foto profil dengan efek hover
- Informasi pribadi dan akademik
- Progress bar skill dengan animasi

### 3. Keahlian (Tech Stack Zone)
- Grid kartu teknologi dengan ikon
- Efek tilt dan glow saat hover

### 4. Proyek Simulasi
- Terminal animasi yang menampilkan log palsu
- Simulasi deployment aplikasi

### 5. Game Interaktif
- Mini-game "Code Runner" bergaya retro
- Karakter berlari menghindari bug
- High score disimpan di localStorage
- Kontrol keyboard (tombol panah)

### 6. Kontak
- Form kontak dengan validasi
- Ikon media sosial
- Efek gelombang merah saat submit

## Kustomisasi

### Warna Tema
- Latar: `#0a0a0a` - `#111111` (hitam gelap)
- Aksen utama: `#b30000` - `#ff2b2b` (merah gelap)
- Teks utama: `#f0f0f0`
- Teks sekunder: `#999`

### Font
- **Body**: Poppins
- **Headline**: Orbitron

## Keyboard Shortcuts

- `G` - Buka halaman game
- `H` - Kembali ke halaman utama

## Lisensi

© 2025 Bayu Ramazandi. All Rights Reserved.

Dibuat dengan ❤️ menggunakan teknologi web modern.