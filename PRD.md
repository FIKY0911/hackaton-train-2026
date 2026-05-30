# SakuUsaha AI

> Catat usaha lewat chat, pahami bisnis lewat AI.

## Product Requirements Document (PRD)

---

# 1. Overview

## Background

Banyak pelaku UMKM masih melakukan pencatatan keuangan secara manual menggunakan buku catatan atau mengingat transaksi secara lisan. Akibatnya, data keuangan sering tidak lengkap, sulit dianalisis, dan tidak dapat digunakan sebagai dasar pengambilan keputusan bisnis.

Selain itu, sebagian besar pelaku UMKM mikro belum memahami istilah keuangan dan tidak memiliki alat untuk memprediksi kebutuhan stok sehingga sering mengalami kehabisan barang saat permintaan meningkat.

SakuUsaha AI hadir sebagai asisten bisnis berbasis AI yang memungkinkan pencatatan transaksi melalui percakapan serta memberikan insight bisnis yang mudah dipahami.

---

# 2. Vision

Menjadi asisten bisnis digital yang membantu UMKM mengelola keuangan dan inventaris semudah mengirim pesan chat.

---

# 3. Problem Statement

## Problem 1

Pelaku usaha sering lupa mencatat transaksi karena sibuk melayani pelanggan.

### Impact

* Data keuangan tidak lengkap
* Sulit mengetahui laba
* Sulit membuat laporan

---

## Problem 2

Pelaku UMKM tidak memahami laporan keuangan dan istilah akuntansi.

### Impact

* Sulit mengambil keputusan bisnis
* Tidak mengetahui kondisi usaha secara akurat

---

## Problem 3

UMKM sering mengalami kehabisan stok karena tidak memiliki sistem prediksi kebutuhan barang.

### Impact

* Kehilangan peluang penjualan
* Menurunkan kepuasan pelanggan

---

# 4. Target Users

## Primary Users

* Warung sembako
* Kedai kopi
* Toko kelontong
* UMKM makanan dan minuman
* UMKM fashion

## Secondary Users

* UMKM berkembang
* Pemilik toko dengan banyak produk
* Reseller dan distributor kecil

---

# 5. Goals

## Business Goals

* Membantu digitalisasi UMKM
* Mengurangi hambatan pencatatan transaksi
* Membantu pengambilan keputusan bisnis berbasis data

## User Goals

* Mencatat transaksi dalam kurang dari 10 detik
* Memahami kondisi bisnis tanpa pengetahuan akuntansi
* Menghindari kehabisan stok

---

# 6. Core Features

---

# Feature 1: Pencatatan Berbasis Percakapan

## Description

Pengguna dapat mencatat transaksi melalui Telegram atau WhatsApp menggunakan teks maupun voice note.

---

## User Story

Sebagai pemilik usaha,

Saya ingin mencatat transaksi melalui chat,

Agar saya tidak perlu membuka dashboard saat sedang melayani pelanggan.

---

## Example Flow

### Text Input

```text
jual kopi 3 gelas 45000
```

### System Response

```text
✅ Transaksi berhasil dicatat

Produk : Kopi
Jumlah : 3
Total : Rp45.000
```

---

### Voice Input

```text
Saya baru jual keripik 10 bungkus total seratus ribu
```

### AI Process

1. Speech-to-Text
2. Intent Recognition
3. Transaction Extraction
4. Database Storage

### System Response

```text
✅ Penjualan berhasil dicatat

Produk : Keripik
Jumlah : 10
Total : Rp100.000
```

---

## Acceptance Criteria

* Menerima pesan teks
* Menerima voice note
* AI mengenali transaksi
* Data tersimpan ke database
* Konfirmasi transaksi dikirim ke pengguna

---

# Feature 2: Penerjemah Data Finansial

## Description

AI menerjemahkan data transaksi menjadi insight bisnis yang mudah dipahami oleh pemilik usaha.

---

## Subfeature: Executive Summary Otomatis

### Description

Setiap pagi atau akhir bulan, AI membuat rangkuman kondisi bisnis berdasarkan data transaksi.

### Example Output

Pendapatan bulan ini meningkat sebesar 18% dibandingkan bulan lalu. Produk kopi menjadi penyumbang penjualan terbesar dengan kontribusi 42% dari total pendapatan.

Namun, biaya bahan baku meningkat sebesar 15%, sehingga margin keuntungan mengalami sedikit penurunan. Disarankan untuk mengevaluasi pemasok atau melakukan penyesuaian harga jual.

---

## User Story

Sebagai pemilik usaha,

Saya ingin mendapatkan ringkasan bisnis otomatis,

Agar saya tidak perlu membaca laporan yang rumit.

---

## Subfeature: Jargon-Free Explanations

### Description

AI menerjemahkan istilah keuangan menjadi bahasa sederhana.

### Example

#### Input

```text
Cash Flow Mismatch
```

#### Output

```text
Uang yang masuk lebih lambat dibanding uang yang harus Anda keluarkan.
```

---

#### Input

```text
Net Profit
```

#### Output

```text
Jumlah uang yang benar-benar menjadi keuntungan setelah semua biaya dibayar.
```

---

## Acceptance Criteria

* Ringkasan dibuat otomatis
* Bahasa mudah dipahami
* Maksimal 3 paragraf
* Tidak menggunakan istilah teknis berlebihan

---

# Feature 3: Peramal Stok Pintar

## Description

AI membantu pemilik usaha menghindari kehabisan stok dengan analisis historis penjualan dan tren permintaan.

---

## Subfeature: Demand Spike Alert

### Description

AI menganalisis:

* Riwayat penjualan
* Musim penjualan
* Hari besar nasional
* Pola pembelian pelanggan

### Example Output

```text
⚠ Prediksi Permintaan Tinggi

Produk:
Sirup

Periode:
7 Hari Menjelang Lebaran

Estimasi Kenaikan:
+45%
```

---

## User Story

Sebagai pemilik usaha,

Saya ingin mengetahui lonjakan permintaan sebelum terjadi,

Agar saya dapat menyiapkan stok lebih awal.

---

## Acceptance Criteria

* Mendeteksi tren kenaikan permintaan
* Menampilkan estimasi lonjakan
* Memberikan rekomendasi stok tambahan

---

## Subfeature: Auto Draft Purchase Order

### Description

Ketika stok berada di bawah batas aman, sistem membuat draft pemesanan ke supplier secara otomatis.

---

### Example

#### Current Stock

```text
Kopi Arabika
Stok: 5
Batas Aman: 10
```

#### Generated Purchase Order

```text
Halo Pak Budi,

Saya ingin melakukan pemesanan:

- Kopi Arabika 20 kg

Mohon informasi ketersediaan barang dan estimasi pengiriman.

Terima kasih.
```

---

## Acceptance Criteria

* Sistem mendeteksi stok minimum
* Sistem membuat draft PO otomatis
* Draft dapat disalin atau dikirim

---

# 7. MVP Scope

## Must Have

* Authentication
* Dashboard Keuangan
* Telegram Integration
* Chat-Based Transaction Recording
* AI Financial Summary
* Stock Alert
* Purchase Order Generator

---

## Nice To Have

* WhatsApp Integration
* Voice Note Recording
* Demand Forecasting
* Export PDF
* Export Excel

---

# 8. Technical Stack

## Frontend

* Next.js 15
* TypeScript
* Tailwind CSS
* Shadcn UI

## Backend

* Next.js Route Handlers
* Server Actions

## Database

* PostgreSQL
* Prisma ORM

## Authentication

* Auth.js (NextAuth)

## AI

* Gemini 2.5 Flash

## Messaging

* Telegram Bot API

## Deployment

* Vercel
* Neon PostgreSQL

---

# 9. System Architecture

```text
Telegram Bot
      │
      ▼
Next.js API Routes
      │
      ▼
Gemini AI
      │
      ▼
PostgreSQL + Prisma
      │
      ▼
Dashboard Next.js
```

---

# 10. Success Metrics

## User Adoption

* Minimal 10 transaksi per pengguna per hari

## Efficiency

* Waktu pencatatan < 10 detik

## AI Accuracy

* Akurasi ekstraksi transaksi ≥ 90%

## Inventory

* Semua stok kritis menghasilkan alert

## Reporting

* Executive Summary berhasil dibuat setiap hari

---

# 11. Value Proposition

SakuUsaha AI mengubah kebiasaan chat sehari-hari menjadi sistem pencatatan bisnis otomatis, kemudian menerjemahkan data keuangan yang kompleks menjadi insight yang mudah dipahami dan langsung dapat ditindaklanjuti oleh pelaku UMKM.
