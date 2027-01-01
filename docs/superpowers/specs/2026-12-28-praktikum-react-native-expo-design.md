# Praktikum React Native Expo — Design

Tanggal: 2026-12-28
Sumber instruksi: `Praktikum React Native Expo-updated (1).pdf` (47 halaman, Bagian 1–4).

## Intent dan Why

Menyelesaikan praktikum React Native Expo sesuai PDF: membangun aplikasi daftar
kartu destinasi (Masjid Nabawi) yang memiliki tab Home, Users, About, halaman
detail, data lokal JSON, dan integrasi API. Proyek yang ada masih template Expo
SDK 58 baru sehingga kode praktikum harus diadaptasi ke struktur proyek ini.

## Goals

- Menerapkan seluruh hasil akhir Bagian 1–4 PDF:
  - StyleSheet dan komponen dasar React Native.
  - `expo-image` untuk gambar lokal dan jaringan.
  - Komponen `Card` yang dapat dipakai ulang dengan props.
  - `FlatList` dengan data dari `assets/dataCard.json` (4 item, termasuk
    "Payung Senja").
  - Navigasi `Stack` root + `Tabs` bawah (Home, Users, About) dengan ikon
    FontAwesome, serta halaman detail `details/[id]`.
  - Halaman About menampilkan komponen `Profil` dengan foto `snappy.png`.
  - Halaman Users mengambil data dari `https://reqres.in/api/users?page=1`
    memakai axios melalui `ApiManager` dan `GetUsers`.
- Hasil akhir lolos `npx tsc --noEmit` dan `npx expo lint`.

## Non-Goals

- Tidak mempertahankan kode boilerplate template (Explore, AnimatedSplash,
  komponen themed bawaan, dsb.).
- Tidak membuat folder `example` dari `reset-project`.
- Tidak menambah fitur di luar PDF (pencarian, favorit, autentikasi, dsb.).

## Anti-Goals

- Jangan menyalin struktur lama `app/` dan `components/` di root karena
  bertentangan dengan struktur SDK 58 proyek ini dan `AGENTS.md`.
- Jangan memanggil `GetUsers()` langsung di body komponen tanpa `useEffect`
  karena menyebabkan loop render.

## Constraints

- Expo SDK 58, React Native 0.88, React 19, TypeScript strict.
- Routes di `src/app/`, kode non-route di `src/components/`, `src/api/`, dll.
- Alias `@/*` → `./src/*`, `@/assets/*` → `./assets/*`.
- Dependensi ditambah dengan `npx expo install` (bukan `npm install`).
- Aset gambar diunduh dari URL yang disebut PDF ke `assets/images/`.

## Approaches

1. **Adaptasi ke struktur SDK 58 (dipilih).** Routes di `src/app/(tabs)` dan
   `src/app/details/[id].tsx`, komponen di `src/components`, API di `src/api`,
   aset di `assets/`. Menghapus boilerplate template secara langsung, setara
   `reset-project` tanpa folder example.
2. Menyalin persis struktur PDF (`app/` dan `components/` di root). Ditolak
   karena melanggar `AGENTS.md` dan bercampur dengan template SDK 58.
3. Menjalankan `npm run reset-project` interaktif lalu menulis ulang. Ditolak
   karena interaktif dan menghapus `scripts/` serta berpotensi memindahkan
   file; penghapusan boilerplate manual lebih terkontrol.

## Design

- **Layout & navigasi**
  - `src/app/_layout.tsx`: `Stack` dengan screen `(tabs)` (headerShown: false)
    dan `details/[id]` (headerTitle "Detail", headerTransparent, headerTintColor
    putih).
  - `src/app/(tabs)/_layout.tsx`: `Tabs` dengan tab `index` (Home, ikon home),
    `users` (Users, ikon users), `about` (About, ikon info-circle), memakai
    `@expo/vector-icons/FontAwesome`.
- **Home**
  - `assets/dataCard.json` berisi `{ error, message, posts: [...] }` dengan 4
    kartu (id 1–4, gambar 08/02/09/03, judul dan keterangan sesuai PDF).
  - `src/app/(tabs)/index.tsx`: `FlatList` dari `require('@/assets/dataCard.json')`,
    merender `Card`.
- **Card**
  - `src/components/Card.tsx`: props `id, sumberGambar, judul, keterangan,
    clickable`; fallback gambar lokal `assets/images/08.jpeg`; bila
    `clickable` (default true) dibungkus `Pressable` yang memanggil
    `router.push({ pathname: '/details/[id]', params: { id } })`. Kartu di
    tab Users memakai `clickable={false}` agar tidak membuka detail Masjid
    yang tidak sesuai.
- **Detail**
  - `src/app/details/[id].tsx`: `useLocalSearchParams`, filter data JSON
    berdasarkan id, tampilan gambar penuh + panel teks sesuai styling PDF.
- **About**
  - `src/components/Profil.tsx`: foto lokal `assets/images/snappy.png`, nama
    "Snappy Professor", email, telepon; styling sesuai PDF.
- **Users & API**
  - `src/api/ApiManager.tsx`: axios instance `baseURL:
    'https://reqres.in/api'`, `responseType: 'json'`.
  - `src/api/GetUsers.tsx`: fungsi GET `/users?page=1` dengan tipe axios.
  - `src/app/(tabs)/users.tsx`: `useEffect` untuk memanggil `GetUsers`, state
    `data`, `FlatList` yang merender `Card` (`clickable={false}`) dengan
    `sumberGambar=avatar`, `judul=first_name`, `keterangan=last_name`.
  - Penanganan error/loading sederhana agar layar tidak crash bila API gagal.
- **Aset**
  - Unduh `08.jpeg` dan `snappy.png` dari `mirzayogy.github.io` ke
    `assets/images/`.

## Keputusan Builder

- Pemanggilan API di `useEffect` (bukan langsung di body komponen) untuk
  mencegah loop render; hasil tampilan sama dengan PDF.
- Menghapus semua file boilerplate template yang tidak lagi dipakai dan
  dependensi yang hanya dipakai boilerplate dibiarkan di `package.json` agar
  tidak merusak SDK; fokus pada kode aplikasi.
- Path route detail memakai `/details/[id]`.
