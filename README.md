# 🎒 CampusStore — Campus Essentials Browser (React Native + Expo)

Browse stationery, snacks, study gear, bottles and room essentials around campus. Browsing only — no checkout.

![Demo](docs/demo/assignment-1-preview.gif)

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your phone, or press `i` (iOS Simulator), `a` (Android emulator) or `w` (web).

**Tech:** Expo SDK 58 · React Native · TypeScript · Expo Router · `StyleSheet` only (no UI libraries).

## Milestones

| Tag | What changed | Demo | Screens |
|-----|--------------|------|---------|
| [assignment-1](https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-1) | Static CampusStore home: header, location row, search box, "Shop by Category" section | [video](docs/demo/assignment-1.mp4) | [1](docs/screenshots/a1-01-home.png) · [2](docs/screenshots/a1-02-search-typing.png) · [3](docs/screenshots/a1-03-small-phone.png) |

---

## Assignment 1 — Foundation: CampusStore Home

**Concepts:** Expo · `View` · `Text` · `SafeAreaView` · `StyleSheet` · Flexbox · `ScrollView` · `TextInput`

**What I built** (mapped to the spec requirements)

1. The Expo app opens on a phone/emulator and shows the **CampusStore Home** screen (`src/app/index.tsx`).
2. **Header** (navy) with the app name `CAMPUSSTORE`, the tagline *"Ready for your next class"*, a 🎒 profile circle, and a location row *"📍 North Campus · Hostel Block C"*. The top row and the location row both use `flexDirection: 'row'`.
3. **Search box**: a `TextInput` with the placeholder *"Search notebooks, snacks, bottles…"* next to a 🔍 icon. It is **uncontrolled** for now (no state yet).
4. **ScrollView** with a **"Shop by Category"** title, a short intro text and a store-timings info card. No category cards yet; they come in Assignment 2.
5. All styles live in one `StyleSheet.create` block: padding, alignment, white-on-navy contrast, a light screen background and a font-size hierarchy (28 / 20 / 15 / 13).
6. The screen sits inside `SafeAreaView` (from `react-native-safe-area-context`), and every piece of text is inside a `<Text>`. There is no raw text inside a `View`.

**How to test**

1. Run `npx expo start` and open the app. Home loads with no red screen.
2. Check that the header shows the brand, tagline, 🎒 badge and location.
3. Tap the search box and type `notebook`. The keyboard opens and the text appears.
4. Scroll the content area. "Shop by Category", the intro text and the info card are visible.
5. On a small phone (iPhone SE size), all text is still readable and nothing hides under the notch.

**Screenshots**

<img src="docs/screenshots/a1-01-home.png" width="250" alt="CampusStore home screen" /> <img src="docs/screenshots/a1-02-search-typing.png" width="250" alt="Typing in the search box" /> <img src="docs/screenshots/a1-03-small-phone.png" width="250" alt="Home on a small phone (iPhone SE size)" />

**Change summary**

- `src/app/index.tsx`: replaced the Expo welcome screen with the CampusStore `HomeScreen` (header, location, search, ScrollView section).
- `app.json` / `package.json`: renamed the app to **CampusStore** (`slug: campusstore-mobile`, `scheme: campusstore`).
- `src/components/app-tabs.web.tsx`, `src/hooks/use-color-scheme.web.ts`: one-line fixes to the SDK 58 template so that `npx tsc --noEmit` and `npx expo lint` pass.
- `src/components/app-tabs.web.tsx` (web only): the template's floating "Expo Starter" pill covered my header in the browser, so I replaced it with a simple bottom tab bar (Home / Explore), like the phone's tab bar. iOS/Android still use `NativeTabs` from `app-tabs.tsx`.
- `README.md`, `LEARNINGS.md`, `docs/`: project docs, revision notes, screenshots, demo video and the submission sheet.

## About the screenshots and demo videos

They are real captures of the running app: the Expo **web** build in an iPhone-sized browser window (iPhone 13, and iPhone SE for the small-phone check), driven by a Playwright script and edited into a short video with Remotion. The iOS Simulator wasn't installed on my machine. One difference on web: React Native's `Alert.alert` does nothing in a browser, so pop-up alerts only appear on a phone or simulator.

## Checks

```bash
npx tsc --noEmit   # TypeScript: 0 errors
npx expo lint      # ESLint: 0 problems
```
