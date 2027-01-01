# Praktikum React Native Expo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the final application described by `Praktikum React Native Expo-updated (1).pdf`: tabbed destination cards with detail pages, profile tab, and API-backed users tab.

**Architecture:** Expo Router file routes under `src/app` (`Stack` root, `(tabs)` group, `details/[id]`), reusable components in `src/components`, axios API layer in `src/api`, local JSON/images in `assets/`. Adapted from the PDF's legacy root `app/` layout to this SDK 58 project's `src/` layout.

**Tech Stack:** Expo SDK 58, React Native 0.88, React 19, TypeScript strict, expo-router, expo-image, @expo/vector-icons/FontAwesome, axios.

**Spec:** `docs/superpowers/specs/2026-12-28-praktikum-react-native-expo-design.md`

## Global Constraints

- Routes only in `src/app/`; non-route code in `src/components/`, `src/api/`.
- Alias `@/*` → `./src/*`; `@/assets/*` → `./assets/*`.
- Add packages with `npx expo install`, never raw npm install.
- Exact PDF copy: 4 cards ("Luar Masjid Nabawi", "Senja Masjid Nabawi", "Masjid Nabawi Pagi", "Payung Senja"), profile "Snappy Professor" / "always@email.com" / "+62666777888", tab titles Home / Users / About.
- PDF image URLs: `08.jpeg`, `02.jpeg`, `09.jpeg`, `03.jpeg` under `https://mirzayogy.github.io/assets/image/`, profile `snappy.png`, API `https://reqres.in/api/users?page=1`.
- Must pass `npx tsc --noEmit` and `npx expo lint`.

## Review Focus

- Detail route receives string `id` while JSON `id` is number → compare with `Number(id)`; missing/invalid id must not crash (show fallback/no data gracefully).
- `Users` screen: API called once via `useEffect`, loading and error states render without crashing; response shape `result.data.data`.
- `Card` `sumberGambar` empty/undefined falls back to local `08.jpeg`; remote/local source must match `expo-image`.
- Android back navigation from detail to tabs; transparent header text/tint visible.
- Tab layout must register all three screens (`index`, `users`, `about`); no route pointing to deleted `explore`.

---

### Task 1: Clean boilerplate, install dependencies, add assets/data

**Files:**
- Delete: `src/app/explore.tsx`, `src/app/index.tsx`, `src/app/_layout.tsx`, `src/components/animated-icon.tsx`, `src/components/animated-icon.web.tsx`, `src/components/animated-icon.module.css`, `src/components/app-tabs.tsx`, `src/components/app-tabs.web.tsx`, `src/components/external-link.tsx`, `src/components/hint-row.tsx`, `src/components/themed-text.tsx`, `src/components/themed-view.tsx`, `src/components/web-badge.tsx`, `src/components/ui/collapsible.tsx`, `src/constants/theme.ts`, `src/hooks/use-color-scheme.ts`, `src/hooks/use-color-scheme.web.ts`, `src/hooks/use-theme.ts`, `src/global.css`
- Create: `assets/dataCard.json`, `assets/images/08.jpeg`, `assets/images/snappy.png`

**Interfaces:**
- Produces: `assets/dataCard.json` shape `{ error: boolean; message: string; posts: Array<{ id: number; sumberGambar: string; judul: string; keterangan: string }> }` with 4 posts.

- [ ] **Step 1: Delete template boilerplate** (remove files above; keep `scripts/`, `app.json`, existing unused template assets are harmless).
- [ ] **Step 2: Install dependencies**: `npx expo install @expo/vector-icons axios`; confirm both in `package.json`.
- [ ] **Step 3: Download images**:
  `Invoke-WebRequest https://mirzayogy.github.io/assets/image/08.jpeg -OutFile assets/images/08.jpeg`
  `Invoke-WebRequest https://mirzayogy.github.io/assets/image/snappy.png -OutFile assets/images/snappy.png`
- [ ] **Step 4: Create `assets/dataCard.json`** with the 4 posts from the PDF (id 1 → 08.jpeg "Luar Masjid Nabawi" / "Pemandangan hotel di luar Masjid Nabawi"; id 2 → 02.jpeg "Senja Masjid Nabawi" / "Masjid Nabawi ketika senja melanda"; id 3 → 09.jpeg "Masjid Nabawi Pagi" / "Pemandangan Masjid Nabawi di pagi hari"; id 4 → 03.jpeg "Payung Senja" / "Payung Masjid Nabawi yang sedang tertutup").

---

### Task 2: `Card`, Home screen with `FlatList`, and Detail screen

**Files:**
- Create: `src/components/Card.tsx`, `src/app/(tabs)/index.tsx`, `src/app/details/[id].tsx`

**Interfaces:**
- `Card` default export props `{ id: number; sumberGambar?: string; judul: string; keterangan: string; clickable?: boolean }`; when `clickable` (default true), Pressable navigates `router.push({ pathname: '/details/[id]', params: { id: String(id) } })`.
- Detail reads `useLocalSearchParams<{ id: string }>()`, filters `dataCard.posts` with `Number(id)`, renders image 100% width / 60% height and bottom white panel with title/description.

- [ ] **Step 1: Write `Card.tsx`** with `expo-image` `Image`, local fallback `require('@/assets/images/08.jpeg')`, PDF styles (`panel` bg `#25292e`, padding 16, radius 16, marginBottom 16, row, alignItems center; image 80x60 radius 10 marginEnd 24; textWhite 20 `#fff`; textWhiteKecil 12 `#fff`).
- [ ] **Step 2: Write Home `index.tsx`** using `FlatList` over `require('@/assets/dataCard.json').posts` and render each `Card` with item props.
- [ ] **Step 3: Write Detail `[id].tsx`** with PDF styles (`container`, `bottom` padding 24 bg `#fff` radius 24 absolute marginTop 330 width 100% height 100%, `image` 100% x 60%, `judul` 24 bold marginBottom 24, `keterangan` 16 marginBottom 24); guard when no matching post.
- [ ] **Step 4: Verify** with `npx tsc --noEmit` (will still fail until layouts exist if routes reference them; complete Task 3 then full verify).

---

### Task 3: Root Stack, Tabs layout, About + Profil screen

**Files:**
- Create: `src/app/_layout.tsx`, `src/app/(tabs)/_layout.tsx`, `src/app/(tabs)/about.tsx`, `src/components/Profil.tsx`

**Interfaces:**
- Root layout: `Stack` with `<Stack.Screen name="(tabs)" options={{ headerShown: false }} />` and `<Stack.Screen name="details/[id]" options={{ headerTitle: 'Detail', headerTransparent: true, headerTintColor: '#fff' }} />`.
- Tabs layout: `Tabs screenOptions={{ headerShadowVisible: false }}` with `index` (Home/home), `users` (Users/users), `about` (About/info-circle), FontAwesome size 18 color from tab.
- `Profil` component: local `snappy.png`, name "Snappy Professor", "always@email.com", "+62666777888", PDF styles (photo 50x50 radius 25 marginEnd 12; row, center, padding 6, height 72; bold text 18; text container space-around flex 1 height 100%).
- About screen: container flex 1 padding 16 bg `#fff`, renders `<Profil />`.

- [ ] **Step 1: Create root `_layout.tsx`** (also import `react-native-gesture-handler` not required; use expo-router Stack).
- [ ] **Step 2: Create `(tabs)/_layout.tsx`** with three tabs.
- [ ] **Step 3: Create `Profil.tsx` and `about.tsx`.**
- [ ] **Step 4: Verify** `npx tsc --noEmit`; fix any missing `users` route referenced by tabs.

---

### Task 4: API layer and Users screen

**Files:**
- Create: `src/api/ApiManager.tsx`, `src/api/GetUsers.tsx`, `src/app/(tabs)/users.tsx`

**Interfaces:**
- `ApiManager`: axios instance `baseURL: 'https://reqres.in/api'`, `responseType: 'json'`.
- `GetUsers(): Promise<AxiosResponse>` GET `/users?page=1` with `content-type: application/json` header; catches and logs errors similar to PDF.
- `Users`: `useState` data, `useEffect` calls `GetUsers()` once, sets `result?.data.data`, renders `FlatList` of `Card` (`clickable={false}`) with id, avatar, first_name, last_name; container padding 16; loading/error text fallback.

- [ ] **Step 1: Create `ApiManager.tsx`** (`axios.create(...)` default export).
- [ ] **Step 2: Create `GetUsers.tsx`** (export const `GetUsers`, typed `AxiosRequestConfig`/`AxiosResponse`).
- [ ] **Step 3: Create `users.tsx`** with `useEffect`, FlatList, Card props mapping.
- [ ] **Step 4: Final verification** `npx tsc --noEmit` and `npx expo lint`; fix all errors. Optionally start expo web and smoke-check bundle, then stop server.
