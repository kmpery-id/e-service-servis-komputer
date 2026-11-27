<h1 align="center">🔧 E-Service: Sistem Manajemen Servis Komputer</h1>
<p align="center">
  Sistem informasi berbasis web untuk mengelola servis perangkat komputer,<br>
  dari barang diterima, diagnosis teknisi, persetujuan pelanggan, hingga perangkat diambil.<br>
  <i>Project Capstone · Universitas Dipa Makassar</i>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind">
  <img src="https://img.shields.io/badge/Fastify-000000?style=flat-square&logo=fastify&logoColor=white" alt="Fastify">
  <img src="https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite">
</p>

> 🔒 Source code bersifat **private**. Repo ini adalah etalase project: deskripsi, fitur, dan tangkapan layar.

<p align="center">
  <a href="https://kmpery-id.github.io/e-service-servis-komputer/"><img src="https://img.shields.io/badge/▶_Coba_Demo-Langsung_di_Browser-2ea44f?style=for-the-badge" alt="Coba Demo"></a>
</p>

> 💡 **Demo berjalan sepenuhnya di browser**: logika backend asli dijalankan dengan SQLite (WebAssembly), tanpa server.
> Klik **Masuk Admin** atau **Masuk Teknisi** di bawah layar, atau login manual dengan `admin` / `admin12345` dan `teknisi1` / `teknisi12345`.
> Coba juga halaman pelanggan: [lacak servis SRV-2026-0002](https://kmpery-id.github.io/e-service-servis-komputer/tracking/SRV-2026-0002) dengan nomor HP `081234500002`.
> Data contoh tersimpan di browser Anda dan bisa dikembalikan lewat tombol *Reset*.

![Dashboard](screenshots/dashboard.png)

## Latar Belakang

Tempat servis komputer sering mencatat perangkat masuk di buku. Pelanggan harus menelepon berkali-kali untuk menanyakan progres, dan admin sulit memantau pekerjaan teknisi. E-Service merapikan seluruh alur itu dalam satu sistem.

## Fitur Utama

- **Tiket servis**: pencatatan pelanggan, perangkat, keluhan, kelengkapan, dan **foto kondisi awal**.
- **Peran pengguna**: Admin Service dan Teknisi, masing-masing dengan dashboard sendiri.
- **Alur kerja lengkap**: diagnosis teknisi → review admin → persetujuan pelanggan → proses → siap diambil.
- **Lacak servis untuk pelanggan**: pelanggan cukup memasukkan kode tiket dan nomor HP untuk melihat progres dari HP.
- **Persetujuan biaya online** dan **penilaian pelayanan** dari pelanggan.
- **Pembayaran**: DP dan pelunasan (tunai, transfer, QRIS), tanda terima, dan invoice.
- **Integrasi WhatsApp**: pesan pemberitahuan ke pelanggan siap kirim.
- **Laporan**: rekap servis, kinerja per teknisi, dan pendapatan jasa, plus export CSV dan cetak.

## Tangkapan Layar

| Daftar Tiket Servis | Detail Tiket |
|---|---|
| ![Daftar tiket](screenshots/services.png) | ![Detail tiket](screenshots/detail.png) |

| Laporan | Lacak Servis (HP Pelanggan) |
|---|---|
| ![Laporan](screenshots/reports.png) | <img src="screenshots/mobile-tracking.png" width="260" alt="Lacak servis"> |

<sub>Nama usaha, pelanggan, dan seluruh data pada tangkapan layar adalah data contoh.</sub>

## Teknologi

| Bagian | Teknologi |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Fastify, Zod, bcrypt (autentikasi sesi) |
| Database | SQLite (better-sqlite3) |
| Lainnya | Upload foto, QR code, integrasi tautan WhatsApp |

---

<p align="center">Dibuat oleh <a href="https://github.com/kmpery-id">Km Pery Permana</a> · Makassar</p>
