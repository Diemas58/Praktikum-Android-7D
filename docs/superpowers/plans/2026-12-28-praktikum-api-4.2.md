# Praktikum React Native Expo + API 4.2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the Bagian 3–4 module 4.2: PHP native and Laravel REST APIs plus Expo login/menu/user CRUD screens adapted to this project.

**Architecture:** Backend PHP native at `C:\xampp\htdocs\api_prodi` and Laravel 13 at `C:\laragon\www\api-prodi-laravel`; frontend routes under `src/app`, axios API helpers under `src/api`, token in module memory. App uses `ApiLocal` pointing to the LAN IP.

**Tech Stack:** Expo SDK 58, React Native 0.88, React 19, TypeScript strict, expo-router, axios, PHP 8.2 (native), Laravel 13 + Sanctum on portable PHP 8.3, MariaDB 10.4 (XAMPP).

**Spec:** `docs/superpowers/specs/2026-12-28-praktikum-api-4.2-design.md`

## Global Constraints

- Routes only in `src/app/`; API helpers in `src/api/`.
- Alias `@/*` → `./src/*`; `@/assets/*` → `./assets/*`.
- Do not modify existing reqres `GetUsers`/tab Users behavior.
- Exact copy from PDF: tab `Login`; menu Prodi/User/Kosong/Logout; messages in `PesanError`; default credentials `admin@kampus.ac.id` / `password123`.
- PHP native base URL used by app: `http://172.20.10.9/api_prodi/api`.
- Must pass `npx tsc --noEmit`, `npx expo lint`, web export, and endpoint tests for both backends.

## Review Focus

- Token from login stored before navigation; 401 from API yields "Sesi login berakhir, silakan login kembali".
- Invalid login / network failure show correct messages; form validation blocks empty fields before request.
- CRUD operations refresh list on focus after returning from form; deleting self returns "Tidak bisa menghapus akun sendiri.".
- Password update with empty password keeps old password usable; non-empty password updates hash.
- PHP `.htaccess` forwards Authorization header; CORS preflight works; unknown methods/endpoints return JSON 405/404.

---

### Task 1: Frontend API helpers and screens

**Files:**
- Create: `src/api/ApiLocal.tsx`, `Login.tsx`, `Token.tsx`, `GetUsersNew.tsx`, `AddUser.tsx`, `UpdateUser.tsx`, `DeleteUser.tsx`, `PesanError.tsx`
- Create: `src/app/(tabs)/login.tsx`, `src/app/menu.tsx`, `src/app/user.tsx`, `src/app/user-form.tsx`
- Modify: `src/app/(tabs)/_layout.tsx`, `src/app/_layout.tsx`

- [x] **Step 1:** Add axios instance `ApiLocal` with LAN base URL and API helper functions matching PDF signatures.
- [x] **Step 2:** Add Login tab screen with default credentials, validation, `setToken`, `router.replace('/menu')`, and error handling.
- [x] **Step 3:** Add 2x2 Menu screen with Prodi/Kosong alerts, User push, Logout clearing token and replacing to `/login`.
- [x] **Step 4:** Add User list with `useFocusEffect(ambilData)`, Tambah/Ubah/Hapus actions; add `user-form` add/edit screen with `PesanError`.
- [x] **Step 5:** Register tab and Stack screens; regenerate typed routes; verify typecheck/lint.

### Task 2: PHP Native API

**Files:**
- Create under `C:\xampp\htdocs\api_prodi`: `database.sql`, `.htaccess`, `index.php`, `config/config.php`, `config/database.php`, `helpers/response.php`, `helpers/auth.php`, `controllers/AuthController.php`, `controllers/ProdiController.php`, `controllers/UserController.php`

- [x] **Step 1:** Write all PHP files from Bagian 3.1 adapted only in formatting.
- [x] **Step 2:** Start MySQL, import `database.sql` into `db_praktikum_api`, verify seed rows.
- [x] **Step 3:** Start Apache and test prodi public CRUD, login/me, users CRUD with Bearer token, and all 401/403/404/405/409/422 cases.

### Task 3: Laravel 13 + Sanctum API

**Files:**
- Create Laravel project at `C:\laragon\www\api-prodi-laravel` using portable PHP 8.3.
- Modify `.env`, users migration, `Prodi` migration, seeder, factory, models, Form Requests, controllers, `routes/api.php`, middleware, `bootstrap/app.php` per Bagian 3.2.

- [x] **Step 1:** Configure PHP 8.3 extensions and install Laravel 13 via Composer.
- [x] **Step 2:** Configure DB `db_praktikum_laravel`, install Sanctum API, write application files.
- [x] **Step 3:** Run `migrate:fresh --seed`, start `artisan serve --host=0.0.0.0`, and test prodi/users/auth/logout scenarios including 401 after logout.

### Task 4: Final verification and documentation

- [x] **Step 1:** Run `npx tsc --noEmit`, `npx expo lint`, and `npx expo export --platform web`; remove generated `dist` after check.
- [x] **Step 2:** Update README/design/plan with run instructions for both backends and change base URL note.

## Hasil Verifikasi

- Frontend: `npx tsc --noEmit` lulus, `npx expo lint` lulus, `npx expo export --platform web` lulus
  (`exportExit=0`, folder `dist` dihapus setelah pemeriksaan).
- PHP native (`http://172.20.10.9/api_prodi/api`): 25 skenario lulus (CRUD prodi, login/me,
  CRUD users, password kosong tetap memakai hash lama, ganti password, 401/403/404/405/409/422).
  Hash seed di `database.sql` terverifikasi `password_verify('password123', ...) === true`.
- Laravel 13 + Sanctum (`http://127.0.0.1:8000/api`): 21/21 skenario Bagian 3.2 lulus; data ganda
  mengembalikan 422, password kosong tetap berlaku, logout membuat token lama 401, `PATCH /api/login`
  mengembalikan 405, field `password` tidak pernah muncul di JSON.
- CORS preflight `OPTIONS` untuk kedua backend mengembalikan 204 dengan header yang sesuai.
- Data seed akhir: prodi TI/SI/MI dan satu akun `admin@kampus.ac.id`; data uji sudah dibersihkan.
