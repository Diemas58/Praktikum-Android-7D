# Praktikum React Native dengan Expo dan API

Aplikasi praktikum React Native (Expo SDK 58) yang mengerjakan modul
`Praktikum React Native Expo-updated (1).pdf` dan `Modul Praktikum React Native dengan Expo dan API-4.2.pdf`.

## Fitur

- Tab **Home**: daftar kartu Masjid Nabawi dari `assets/dataCard.json` dan halaman detail `/details/[id]`.
- Tab **Users**: daftar user dari reqres.in melalui `src/api/GetUsers.tsx`.
- Tab **About**: profil Snappy Professor.
- Tab **Login**: login ke REST API lokal, menyimpan token di memori, lalu membuka **Menu Utama**.
- **Menu Utama** (2x2): Prodi, User, Kosong, Logout.
- Halaman **User** (`/user`) dan form **Tambah/Ubah User** (`/user-form`) dengan CRUD ke API lokal.
- Backend PHP native PDO di `C:\xampp\htdocs\api_prodi`.
- Backend Laravel 13 + Sanctum di `C:\laragon\www\api-prodi-laravel`.

Akun default: `admin@kampus.ac.id` / `password123`.

## Menjalankan aplikasi

```bash
npx expo start
```

Alamat API diatur di `src/api/ApiLocal.tsx`. Nilai default:

```ts
baseURL: 'http://172.20.10.9/api_prodi/api'
```

Ganti `172.20.10.9` dengan alamat IP komputer yang menjalankan API (cek dengan `ipconfig`).
Jangan memakai `localhost` saat aplikasi dibuka di HP fisik karena alamat itu menunjuk ke HP.
HP dan komputer harus berada di jaringan Wi-Fi yang sama.

Jika memakai backend Laravel, ubah `baseURL` menjadi:

```ts
baseURL: 'http://172.20.10.9:8000/api'
```

## Backend 1: PHP native + PDO (XAMPP)

File berada di `C:\xampp\htdocs\api_prodi` dengan database `db_praktikum_api`.

1. Jalankan **Apache** dan **MySQL** dari XAMPP.
2. Database sudah dibuat dari `database.sql` (atau impor ulang lewat phpMyAdmin).
3. Uji: buka `http://localhost/api_prodi/api/prodi`.

Menjalankan tanpa Apache juga bisa dari folder `api_prodi`:

```bash
php -S 0.0.0.0:8000 index.php
```

## Backend 2: Laravel 13 + Sanctum

Proyek berada di `C:\laragon\www\api-prodi-laravel` dengan database `db_praktikum_laravel`.
Laravel 13 membutuhkan PHP 8.3 atau lebih baru; XAMPP saat ini memakai PHP 8.2, sehingga
disiapkan PHP portabel 8.3 di `C:\laragon\bin\php\php-8.3.38-Win32-vs16-x64`.

Jalankan MySQL XAMPP, lalu dari folder proyek Laravel:

```powershell
cd C:\laragon\www\api-prodi-laravel
C:\laragon\bin\php\php-8.3.38-Win32-vs16-x64\php.exe artisan migrate:fresh --seed
C:\laragon\bin\php\php-8.3.38-Win32-vs16-x64\php.exe artisan serve --host=0.0.0.0 --port=8000
```

Uji: `http://localhost:8000/api/prodi`.

## Pemeriksaan proyek

```bash
npx tsc --noEmit
npx expo lint
npx expo export --platform web
```

Dokumentasi desain dan rencana ada di `docs/superpowers/specs/` dan `docs/superpowers/plans/`.
