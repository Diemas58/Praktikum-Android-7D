# Praktikum React Native Expo + API 4.2 — Design

Tanggal: 2026-12-28
Sumber instruksi: `Modul Praktikum React Native dengan Expo dan API-4.2.pdf` (79 halaman, Bagian 1–4).
Lanjutan dari proyek praktikum sebelumnya (`docs/superpowers/specs/2026-12-28-praktikum-react-native-expo-design.md`).

## Intent dan Why

Menyelesaikan Bagian 3 dan 4 modul 4.2: menyediakan REST API (PHP native PDO dan Laravel 13 + Sanctum)
serta menghubungkannya ke aplikasi Expo yang sudah ada. Pengguna dapat login, membuka Menu Utama 2x2,
melihat daftar user dari API lokal, lalu menambah, mengubah, dan menghapus user dengan token Bearer.

## Goals

- Backend PHP native PDO (`api_prodi`) sesuai Bagian 3.1: login, me, CRUD prodi publik, CRUD users
  dengan Bearer token HMAC, validasi, error 401/403/404/405/409/422, database `db_praktikum_api`.
- Backend Laravel 13 + Sanctum (`api-prodi-laravel`) sesuai Bagian 3.2: migration, seeder, model,
  Form Request, API Resource Controller, route `api.php`, middleware `ForceJsonResponse`, format error
  JSON seragam, database `db_praktikum_laravel`, endpoint logout.
- Frontend Bagian 4 di struktur proyek SDK 58: `src/api/*` untuk klien API lokal, tab Login, halaman
  `/menu`, `/user`, `/user-form`, token disimpan di memori, `PesanError` untuk pesan error server.

## Non-Goals

- Tidak membuat halaman Prodi atau fitur "Kosong" (tetap menampilkan Alert "Halaman ini belum tersedia"
  sesuai PDF).
- Tidak mengubah `GetUsers`/tab Users (reqres.in) yang sudah ada.
- Tidak menambah penyimpanan token persisten (AsyncStorage) di luar PDF.

## Anti-Goals

- Jangan menaruh file API di root proyek (`api/`) karena struktur proyek ini memakai `src/api/`.
- Jangan memakai `localhost` di `ApiLocal` karena tidak dapat diakses dari HP fisik.
- Jangan memakai password hash contoh yang tidak terverifikasi; seed harus dapat login dengan
  `admin@kampus.ac.id` / `password123`.

## Constraints

- Expo SDK 58, TypeScript strict, alias `@/*` → `./src/*`.
- XAMPP PHP 8.2.12 + MariaDB 10.4 untuk PHP native; Apache XAMPP melayani `C:\xampp\htdocs\api_prodi`.
- Laravel 13 membutuhkan PHP ≥ 8.3; dipakai PHP portabel 8.3 di `C:\laragon\bin\php` tanpa mengubah
  instalasi XAMPP.
- Alamat LAN komputer saat implementasi: `172.20.10.9`.
- Verifikasi: `npx tsc --noEmit`, `npx expo lint`, `npx expo export --platform web`, dan uji endpoint
  PHP native + Laravel.

## Approaches

1. **Frontend + kedua backend (dipilih).** PHP native di `C:\xampp\htdocs\api_prodi`, Laravel 13 di
   `C:\laragon\www\api-prodi-laravel` dengan PHP portabel 8.3. Semua isi modul dikerjakan; lingkungan
   XAMPP yang ada tidak diubah.
2. Hanya PHP native, Laravel dilewati karena PHP 8.2 tidak memenuhi syarat. Ditolak karena modul
   secara eksplisit mencakup Laravel 13 + Sanctum dan masih dapat dijalankan dengan PHP portabel.
3. Upgrade PHP XAMPP di tempat ke 8.3+. Ditolak karena berisiko memengaruhi proyek lain di XAMPP dan
   mengubah konfigurasi global pengguna.

## Design

- **API klien (`src/api/`)**: `ApiLocal.tsx` (`baseURL` default `http://172.20.10.9/api_prodi/api`),
  `Login.tsx`, `Token.tsx`, `GetUsersNew.tsx`, `AddUser.tsx`, `UpdateUser.tsx`, `DeleteUser.tsx`,
  `PesanError.tsx`.
- **Navigasi**: tab `login` ditambahkan sebelum `about`; root Stack mendaftarkan `menu`, `user`,
  `user-form` di samping `(tabs)` dan `details/[id]`.
- **Login**: default `admin@kampus.ac.id` / `password123`; `setToken(result.data.token)` lalu
  `router.replace('/menu')`; 401/422 → "Email atau password salah"; error lain → masalah koneksi.
- **Menu Utama**: empat tombol 2x2 (Prodi, User, Kosong, Logout); User `router.push('/user')`;
  Logout `setToken('')` + `router.replace('/login')`.
- **User**: `useFocusEffect(ambilData)` dengan `useCallback`; tombol Tambah User, Ubah (kirim id/nama/
  email ke form), Hapus dengan konfirmasi Alert.
- **User Form**: satu form untuk tambah/ubah; password wajib saat tambah, opsional saat ubah;
  validasi lokal lalu `AddUser`/`UpdateUser`; error server lewat `PesanError`.
- **PHP native**: file sesuai struktur PDF di `C:\xampp\htdocs\api_prodi`; database diimpor dari
  `database.sql`; password seed diverifikasi dapat login.
- **Laravel**: proyek dibuat via Composer dengan PHP 8.3, `install:api` untuk Sanctum, file sesuai PDF,
  `migrate:fresh --seed`, `.env` database `db_praktikum_laravel`, `expiration` Sanctum 60 menit.
- **Base URL**: `ApiLocal` memakai alamat LAN Apache native. Untuk Laravel, ubah base URL ke
  `http://172.20.10.9:8000/api` (atau sesuaikan IP).

## Keputusan Builder

- Menggunakan `isAxiosError` dan tipe eksplisit di halaman login untuk memenuhi TypeScript strict.
- Menambahkan komentar lokasi IP di `ApiLocal` agar mudah disesuaikan saat IP berubah.
- Token tetap di memori sesuai PDF; logout native hanya menghapus token di aplikasi.
