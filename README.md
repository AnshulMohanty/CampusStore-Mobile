# 🎒 CampusStore — Campus Essentials Browser (React Native + Expo)

Browse stationery, snacks, study gear, bottles and room essentials around campus. Browsing only — no checkout.

![Demo](docs/demo/assignment-5-preview.gif)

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
| [assignment-5](https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-5) | 2-column `FlatList` catalog with header count, `ListEmptyComponent` for an empty category, a different "Category not found" view with Back to Home, safe-area edges, About tab, template cleanup | [video](docs/demo/assignment-5.mp4) | [1](docs/screenshots/a5-01-flatlist-grid.png) · [2](docs/screenshots/a5-02-empty-category.png) · [3](docs/screenshots/a5-03-not-found.png) · [4](docs/screenshots/a5-04-small-phone.png) |
| [assignment-4](https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-4) | Typed `Product` data (14 items linked by `categoryId`), `products.filter` per category, reusable `ProductCard` with typed `onAdd`, ADD → product-specific Alert | [video](docs/demo/assignment-4.mp4) | [1](docs/screenshots/a4-01-products.png) · [2](docs/screenshots/a4-02-snacks-products.png) |
| [assignment-3](https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-3) | Root Stack + `(tabs)` layout, one dynamic `/category/[id]` screen, `router.push` with params, `find` + `?.`/`??` fallback, "Category not found" | [video](docs/demo/assignment-3.mp4) | [1](docs/screenshots/a3-01-category-detail.png) · [2](docs/screenshots/a3-02-not-found.png) |
| [assignment-2](https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-2) | Controlled search with ✕ and preview, typed `Category` data, reusable `CategoryCard`, 3-column grid, category Alert | [video](docs/demo/assignment-2.mp4) | [1](docs/screenshots/a2-01-search-preview.png) · [2](docs/screenshots/a2-02-category-grid.png) |
| [assignment-1](https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-1) | Static CampusStore home: header, location row, search box, "Shop by Category" section | [video](docs/demo/assignment-1.mp4) | [1](docs/screenshots/a1-01-home.png) · [2](docs/screenshots/a1-02-search-typing.png) · [3](docs/screenshots/a1-03-small-phone.png) |


## Navigation flow

```mermaid
flowchart TD
  R["Root Stack<br/>src/app/_layout.tsx<br/>anchor: (tabs)"] --> T["(tabs) group — tab bar<br/>src/app/(tabs)/_layout.tsx"]
  T --> H["Home  /<br/>(tabs)/index.tsx<br/>search · category grid"]
  T --> E["Explore  /explore<br/>(tabs)/explore.tsx<br/>About CampusStore"]
  H -- "tap CategoryCard → router.push('/category/[id]', { id })" --> C["Category  /category/[id]<br/>category/[id].tsx (Stack screen, header + back)"]
  C -- "find → undefined" --> NF["🧭 Category not found<br/>Back to Home → router.back()"]
  C -- "found, filter → 0 products" --> EM["📦 ListEmptyComponent"]
  C -- "found, filter → n products" --> FL["2-column FlatList of ProductCards"]
  FL -- "ADD → onAdd(product)" --> AL["Alert: Cart coming soon 🛒"]
  C -- "header Back" --> H
```

## Folder tree

```text
src/
  app/
    _layout.tsx            # root Stack (+ anchor so Back always reaches Home)
    (tabs)/
      _layout.tsx          # tab navigator (AppTabs)
      index.tsx            # Home: header, controlled search, category grid
      explore.tsx          # About CampusStore
    category/
      [id].tsx             # one dynamic screen for every category
  components/
    CategoryCard.tsx       # reusable category card (typed onPress)
    ProductCard.tsx        # reusable product card (typed onAdd)
    app-tabs.tsx           # native tabs (iOS/Android)
    app-tabs.web.tsx       # bottom tab bar for the web build
    animated-icon*.tsx     # template splash overlay
  data/
    categories.ts          # Category type + 6 categories
    products.ts            # Product type + 14 products
  constants/theme.ts       # template colours used by the native tab bar
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must equal a Category.id
  name: string;
  price: number;      // number in data; "₹" is added in the UI
  quantity: string;   // pack size, e.g. "200 pages"
  image: string;
};
```

**Relationship:** one `Category` has many `Product`s. `product.categoryId === category.id` links them, so the category screen uses `categories.find(...)` for the one category and `products.filter(...)` for all of its products. Category `'6'` (Campus Merch) intentionally has no products, to show the empty state.

| Category (`id`) | Products |
|---|---|
| Stationery (`1`) | Spiral Notebook A5 ₹60 · Gel Pen Pack ₹50 · Highlighter Set ₹80 |
| Snacks & Drinks (`2`) | Masala Peanuts ₹40 · Cold Coffee Can ₹45 · Oats Energy Bar ₹90 |
| Study Gear (`3`) | Scientific Calculator ₹650 · Wired Earphones ₹299 · Clip-on Study Lamp ₹449 |
| Bottles & Flasks (`4`) | Steel Water Bottle ₹399 · Insulated Coffee Flask ₹549 |
| Room Essentials (`5`) | Extension Board ₹349 · Laundry Bag ₹149 · Desk Organizer ₹199 |
| Campus Merch (`6`) | *(none yet: empty state)* |

## Test scenarios

| # | Scenario | Steps | Expected result |
|---|----------|-------|-----------------|
| 1 | Search preview | Type ` gel pens ` on Home | ✕ appears; "Searching for: gel pens" (trimmed) |
| 2 | Clear search | Tap ✕ | Input empties; ✕ and preview disappear |
| 3 | Whitespace only | Type spaces | ✕ shows, **no** preview |
| 4 | Category grid | Open Home | 6 cards from the array, 3 per row, each with image + name |
| 5 | Valid category | Tap **Stationery** | `/category/1`, header "Stationery", "3 products available", 2-column grid of exactly its 3 products, no tab bar |
| 6 | Odd product count | Stationery (3 items) | Third card stays half width |
| 7 | ADD alert | Tap ADD on Gel Pen Pack | Alert "Cart coming soon 🛒 — Gel Pen Pack (₹50) …" (phone/simulator) |
| 8 | Valid but empty | Tap **Campus Merch** | Header + 📦 "No products in Campus Merch yet" |
| 9 | Invalid id | Open `/category/999` | Different view: 🧭 "Category not found", header "Category", **Back to Home** button |
| 10 | Back | Header back arrow, or Back to Home | Returns to Home with the search and grid intact |
| 11 | Tabs | Tap Explore, then Home | Explore shows "About CampusStore"; Home is unchanged |
| 12 | Small phone | iPhone SE size | Header, grid and 2-column products stay readable |

Scenarios 1–11 pass in an automated browser run (Expo web, iPhone 13 size). It checks all 6 categories and all 14 ADD buttons; for the ADD alerts, the test script recorded the `Alert.alert` calls, because a browser can't show native alerts. I checked scenario 12 with iPhone SE–size screenshots (`a1-03`, `a5-04`).

## Screenshots (every milestone)

| A1 | A2 | A3 | A4 | A5 |
|---|---|---|---|---|
| <img src="docs/screenshots/a1-01-home.png" width="150" alt="A1 home" /> | <img src="docs/screenshots/a2-01-search-preview.png" width="150" alt="A2 search preview" /> | <img src="docs/screenshots/a3-01-category-detail.png" width="150" alt="A3 category detail" /> | <img src="docs/screenshots/a4-01-products.png" width="150" alt="A4 products" /> | <img src="docs/screenshots/a5-01-flatlist-grid.png" width="150" alt="A5 FlatList grid" /> |
| <img src="docs/screenshots/a1-02-search-typing.png" width="150" alt="A1 typing" /> | <img src="docs/screenshots/a2-02-category-grid.png" width="150" alt="A2 category grid" /> | <img src="docs/screenshots/a3-02-not-found.png" width="150" alt="A3 not found" /> | <img src="docs/screenshots/a4-02-snacks-products.png" width="150" alt="A4 snacks products" /> | <img src="docs/screenshots/a5-02-empty-category.png" width="150" alt="A5 empty category" /> |
| <img src="docs/screenshots/a1-03-small-phone.png" width="150" alt="A1 small phone" /> | | | | <img src="docs/screenshots/a5-03-not-found.png" width="150" alt="A5 not found" /> |

---

## Assignment 5 — Complete CampusStore Browsing Experience

**Concepts:** `FlatList` · `data` · `renderItem` · `keyExtractor` · `numColumns` · `columnWrapperStyle` · `ListHeaderComponent` · `ListEmptyComponent` · conditional rendering · safe-area edges · flex layouts

**What I built** (mapped to the spec requirements)

1. **FlatList**: the category screen's ScrollView + map is replaced by `<FlatList data={categoryProducts} renderItem={({ item }) => …} keyExtractor={(item) => item.id} numColumns={2} />`.
2. **Grid + header**: `columnWrapperStyle={{ gap: 12, marginBottom: 12 }}` gives consistent two-card rows. Each wrapper is `flex: 1` with `maxWidth: '48.5%'`, so the last card of an odd list doesn't stretch. `ListHeaderComponent` shows the category image, name and "N products available".
3. **Empty category**: `ListEmptyComponent` shows an amber dashed 📦 box: "No products in Campus Merch yet — New stock drops every Monday". Campus Merch (`'6'`) is a real category with zero products, kept for this test.
4. **Different not-found view**: an unknown id shows a full-screen 🧭 "Category not found", "We couldn't find category "999".", and a navy **Back to Home** button (`router.back()`). It has no list and no header card, so it looks clearly different from the empty state.
5. **ADD**: still only the product-specific Alert. There's no cart.
6. **Everything earlier still works**: header Back, tabs, Home search (✕ + preview + trim), the category grid and navigation. Home and Explore use `SafeAreaView edges={['top']}` (the tab bar owns the bottom); the category screen uses `edges={['bottom']}` (the Stack header owns the top).
7. **README**: navigation flow, folder tree, TypeScript models, test scenarios and screenshots (above).

**Polish (Class 1/2 tools only):** the Explore tab is now an **About CampusStore** screen (View, Text and ScrollView). Image boxes have a light background as a fallback while images load or if they fail. I removed unused template files (`external-link`, `hint-row`, `web-badge`, `ui/collapsible`, `themed-text`, `themed-view`, `use-theme`, `use-color-scheme`), so the app source sticks to Class 1/2 concepts.

**How to test**: see [Test scenarios](#test-scenarios). Scenarios 5–9 are the new A5 checks.

**Screenshots**

<img src="docs/screenshots/a5-01-flatlist-grid.png" width="200" alt="Two-column FlatList with header count" /> <img src="docs/screenshots/a5-02-empty-category.png" width="200" alt="Empty Campus Merch category" /> <img src="docs/screenshots/a5-03-not-found.png" width="200" alt="Category not found with Back to Home" /> <img src="docs/screenshots/a5-04-small-phone.png" width="200" alt="Two columns on an iPhone SE" />

**Change summary**

- `src/app/category/[id].tsx`: `FlatList` (`data`, `renderItem`, `keyExtractor`, `numColumns`, `columnWrapperStyle`, `ListHeaderComponent`, `ListEmptyComponent`) replaces ScrollView + map. There's a new distinct not-found view with Back to Home (`router.back()`).
- `src/app/(tabs)/index.tsx`: `SafeAreaView edges={['top']}`.
- `src/app/(tabs)/explore.tsx`: rewritten as the About CampusStore screen.
- Removed 9 unused template files.
- `README.md`: the final sections (navigation flow, folder tree, models, test scenarios, screenshots). `LEARNINGS.md`: A5 cards (FlatList anatomy, windowed rendering, three-state flowchart, `columnWrapperStyle`, safe-area edges, app concept map) and viva answers Q8–Q9.

---

## Assignment 4 — Product Data and Reusable Cards

**Concepts:** `Product` type · typed array `Product[]` · relationship via `categoryId` · `find` / `filter` · `Image` · `Pressable` · typed `onAdd` callback · component props

**What I built** (mapped to the spec requirements)

1. **Product model**: `src/data/products.ts` exports `type Product = { id: string; categoryId: string; name: string; price: number; quantity: string; image: string }`.
2. **Catalog**: **14 campus products**, with 2–3 in each of categories 1–5. Every `categoryId` matches a real `Category.id`. Campus Merch (`'6'`) has no products on purpose; it's the empty category for A5.
3. **Reusable card**: `src/components/ProductCard.tsx` accepts `product: Product` and `onAdd: (product: Product) => void`.
4. **Card content**: a square product image, the name (`numberOfLines={2}`), the pack size, the price as `₹{product.price}` and an amber **ADD** `Pressable` (`accessibilityLabel="Add <name>"`).
5. **Filtering**: the category screen uses `products.filter(product => product.categoryId === id)` and renders the matches in a `ScrollView` with `categoryProducts.map(...)`, `key={product.id}` and a 2-column `flexWrap` grid. The header card shows "N products available". FlatList comes in A5.
6. **ADD**: shows a product-specific Alert, *"Cart coming soon 🛒 — Gel Pen Pack (₹50) will be addable once the cart launches."* There's no cart state, no counters and no storage.
7. **Unknown category**: `/category/999` still shows "Category not found". A valid category with no products (Campus Merch) shows "No products yet in Campus Merch."

**How to test**

1. Open **Stationery**. You see exactly Spiral Notebook A5, Gel Pen Pack and Highlighter Set.
2. Tap **ADD** on Gel Pen Pack. The alert names *Gel Pen Pack (₹50)*. (Alerts show on a phone or simulator; `Alert.alert` does nothing in a web browser.)
3. Go Back and open **Snacks & Drinks**. You see only Masala Peanuts, Cold Coffee Can and Oats Energy Bar. ADD on Cold Coffee Can names *Cold Coffee Can (₹45)*.
4. Check every category: no product shows up under the wrong one. Campus Merch shows the "No products yet" message.
5. Open `/category/999`. It still shows "Category not found". Search, the grid, tabs and Back still work.

I checked steps 1–5 automatically in the browser for **all 6 categories and all 14 ADD buttons**. Because a browser can't show alerts, the test script recorded the `Alert.alert` calls instead, and each one had the right product name and price.

**Screenshots**

<img src="docs/screenshots/a4-01-products.png" width="250" alt="Stationery products in a two-column grid" /> <img src="docs/screenshots/a4-02-snacks-products.png" width="250" alt="Snacks and Drinks shows only its own products" />

**Change summary**

- `src/data/products.ts` (new): the `Product` type and 14 products linked to categories by `categoryId`. Price is a number.
- `src/components/ProductCard.tsx` (new): the reusable, typed, accessible product card with an `onAdd` callback.
- `src/app/category/[id].tsx`: the "products coming next" placeholder is replaced by a category header, `products.filter`, a ScrollView + `map` grid of ProductCards, `handleAdd` (Alert) and a "No products yet" message.
- `LEARNINGS.md`: A4 cards (ER diagram, filter vs find table, typed `onAdd` and the `onPress` trap, `import type`, why price is a number) and viva answers Q3, Q4, Q7, Q10.

---

## Assignment 3 — Category Navigation

**Concepts:** root `Stack` + `(tabs)` layout · Expo Router · `useRouter().push` · dynamic route `[id]` · `useLocalSearchParams` · `find` · optional chaining `?.` · nullish fallback `??` · conditional rendering

**What I built** (mapped to the spec requirements)

1. **Layouts**: `src/app/_layout.tsx` is now a root **Stack**. Its first screen is the `(tabs)` group (`headerShown: false`), and `src/app/(tabs)/_layout.tsx` renders the existing native tab navigator (`AppTabs`). Home and Explore were moved into `(tabs)/` with `git mv`, and both tabs still work.
2. **One dynamic screen**: `src/app/category/[id].tsx` handles every category. There's no screen file per category.
3. **Navigation**: Home calls `useRouter()` at the top level. `handleCategoryPress` (which replaced A2's Alert) runs `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
4. **Lookup**: the category screen reads `id` with `useLocalSearchParams<{ id: string }>()` and finds its category with `categories.find(item => item.id === id)`.
5. **Details + title**: the screen shows the category image, name, "Category ID: …" and a **"🛍️ Products coming next"** placeholder. The header title is `category?.name ?? 'Category'` via `<Stack.Screen options={…} />`.
6. **Invalid id**: `/category/999` shows **"🧭 Category not found"** with no crash. The header Back button returns to Home. `unstable_settings.anchor = '(tabs)'` keeps Home underneath even when a category URL is opened directly, so Back always works.

The Stack header uses the CampusStore navy with white text. The category screen uses `SafeAreaView edges={['bottom']}` because the header already covers the top.

**How to test**

1. Tap each of the 6 category cards. Each opens `/category/<id>` with the right header title, image, name and ID, and with **no tab bar**.
2. Tap the header Back button. You're back on Home with the search box and grid as before.
3. Switch Home ⇄ Explore with the tab bar.
4. Open `/category/999` (web: `http://localhost:8081/category/999`; simulator: `xcrun simctl openurl booted "exp://127.0.0.1:8081/--/category/999"`). It shows "Category not found" with the header title "Category", and Back returns Home.
5. A1/A2 still work: type in search, see the preview, tap ✕.

**Screenshots**

<img src="docs/screenshots/a3-01-category-detail.png" width="250" alt="Stationery category detail screen" /> <img src="docs/screenshots/a3-02-not-found.png" width="250" alt="Category not found for /category/999" />

**Change summary**

- `src/app/_layout.tsx`: rewritten as the root `Stack` with a navy header theme, the `(tabs)` screen and `unstable_settings.anchor`.
- `src/app/(tabs)/_layout.tsx` (new): renders `AppTabs`. `src/app/(tabs)/index.tsx` and `src/app/(tabs)/explore.tsx` were moved here with `git mv`.
- `src/app/(tabs)/index.tsx`: `useRouter` + `router.push` replace the A2 Alert.
- `src/app/category/[id].tsx` (new): the dynamic category screen with `find`, `?.`/`??`, found and not-found UIs.
- `LEARNINGS.md`: A3 cards (navigation tree, URL→file table, params flow, find/`?.`/`??` truth table, safe-area edges) and viva answers Q5–Q7.

---

## Assignment 2 — Interactive Home + Data-Driven Categories

**Concepts:** `useState` · controlled `TextInput` · conditional rendering · `Pressable` · `Image` · `Alert` · type aliases · typed arrays · props + callbacks · `map`

**What I built** (mapped to the spec requirements)

1. **Controlled search**: `const [searchQuery, setSearchQuery] = useState('')` drives the TextInput through `value` / `onChangeText`. A round **✕** button appears only when the input isn't empty, and tapping it calls `setSearchQuery('')`.
2. **Preview**: when `searchQuery.trim()` isn't empty, a line under the box shows **"Searching for: …"**. Nothing is filtered yet.
3. **Data model**: `src/data/categories.ts` exports `type Category = { id: string; name: string; image: string }` and `categories: Category[]` with **6 campus categories**: Stationery, Snacks & Drinks, Study Gear, Bottles & Flasks, Room Essentials and Campus Merch.
4. **Reusable card**: `src/components/CategoryCard.tsx` takes `category: Category` and a typed `onPress: (category: Category) => void`. It shows a square remote `Image` (with a light fallback background) and the name, inside an accessible `Pressable` (`accessibilityRole="button"`, label "Browse <name>").
5. **Data-driven grid**: Home renders `categories.map(...)` with `key={category.id}` into a **3-column grid** made with `flexDirection: 'row'` + `flexWrap: 'wrap'` (each wrapper is `33.33%` wide).
6. **Alert**: tapping a card shows `Alert.alert('Category selected', 'You picked <name>')` for that card. There's no navigation yet.

The A1 header, location row, search box, intro text and store-timings card are all still there. I only updated the last sentence of the intro from "Category cards are coming next" to "Tap a category to start browsing".

**How to test**

1. Type `gel pens`. A ✕ appears and the preview reads **Searching for: gel pens**.
2. Tap ✕. The input empties, and the ✕ and the preview both disappear.
3. Type only spaces. The ✕ shows but there's **no** preview (`trim()` is empty).
4. Six category cards show, each with an image and a name, in rows of three.
5. Tap **Stationery**: the alert says "You picked Stationery". Tap **Bottles & Flasks**: the alert says "You picked Bottles & Flasks". (Alerts appear on a phone or simulator; `Alert.alert` does nothing in a web browser.)

**Screenshots**

<img src="docs/screenshots/a2-01-search-preview.png" width="250" alt="Search with the clear button and Searching for preview" /> <img src="docs/screenshots/a2-02-category-grid.png" width="250" alt="Three-column category grid" />

**Change summary**

- `src/app/index.tsx`: added the `searchQuery` state, the controlled TextInput, the ✕ clear button, the "Searching for" preview, the category grid from `categories.map` and `handleCategoryPress` (Alert).
- `src/data/categories.ts` (new): the `Category` type and 6 categories with verified image URLs.
- `src/components/CategoryCard.tsx` (new): the reusable, typed, accessible card with an `onPress` callback.
- `LEARNINGS.md`: A2 concept cards (state flow and props/callback diagrams, `&&`, type aliases, map + keys, flexWrap maths), viva answers Q2–Q3 and new cheat-sheet rows.
- `docs/`: A2 screenshots, demo video and submission sheet.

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
