# 📒 LEARNINGS — my CampusStore revision notes

One file to revise the whole course. Every concept I used in the app has a **concept card**: a one-liner, a picture, the real code from my project, the viva-style explanation, a common mistake and a quick self-test.

> `file:line` references point to the code as it was at that assignment's git tag (`assignment-N`), because later assignments move and extend the same files.

## 🗺️ Concept map (everything learned so far)

```mermaid
mindmap
  root((CampusStore))
    A1 Foundation
      Expo + Expo Router
      View and Text
      SafeAreaView
      StyleSheet.create
      Flexbox
        flexDirection
        justifyContent
        alignItems
        flex 1
      ScrollView
      TextInput uncontrolled
    A2 Interactive Home
      useState
      Controlled TextInput
      Conditional rendering &&
      Type aliases + Category[]
      Props + typed callbacks
      Pressable, Image, Alert
      map + key
      flexWrap grid
    A3 Navigation
      Root Stack
      (tabs) route group
      Dynamic route [id]
      useRouter push
      useLocalSearchParams
      find
      ?. and ??
      SafeAreaView edges
    A4 Products
      Product type + Product[]
      categoryId relationship
      filter vs find
      ProductCard props
      typed onAdd callback
      import type
      ADD = Alert only
    A5 FlatList
      data + renderItem
      keyExtractor
      numColumns + columnWrapperStyle
      ListHeaderComponent
      ListEmptyComponent
      empty vs not-found
      router.back
      safe-area edges
```

**How the whole app fits together**

```mermaid
flowchart LR
  subgraph Data["src/data (typed mock arrays)"]
    C["categories: Category[]"]
    P["products: Product[]<br/>categoryId → category.id"]
  end
  subgraph Home["(tabs)/index.tsx"]
    S["searchQuery (useState)<br/>✕ + preview"]
    G["categories.map → CategoryCard"]
  end
  subgraph Cat["category/[id].tsx"]
    F["find category"]
    L["filter products → FlatList → ProductCard"]
    A["ADD → Alert"]
  end
  C --> G
  G -- "onPress → router.push /category/[id]" --> F
  C --> F
  P --> L
  L --> A
```

---

## A1 · Foundation: CampusStore Home

### A1 · View & Text

> **One-liner:** `View` is a box that groups and lays out things; `Text` is the only component allowed to show words.

**Picture it**

```text
<View>              ← a box (like a <div>), no words directly inside
  <Text>Hello</Text> ← words always live inside <Text>
</View>
```

**Code I wrote** (`src/app/index.tsx:22-31`)

```tsx
<View style={styles.topRow}>
  <View style={styles.brandContainer}>
    <Text style={styles.brand}>
      CAMPUSSTORE
    </Text>

    <Text style={styles.tagline}>
      Ready for your next class
    </Text>
  </View>
```

**Explain it like the viva:** On the web, a browser can draw text anywhere. In React Native there is no browser. Each component becomes a real native view, and only the native *text* view knows how to draw characters with fonts. That's why every string has to go inside `<Text>`. If I put `"Hello"` straight into a `View`, React Native throws *"Text strings must be rendered within a `<Text>` component"*.

**Common mistake:** writing `<View>North Campus</View>` or leaving a stray space or string between JSX tags inside a View.

**Quick self-test**

<details><summary>Is <code>&lt;View&gt;&lt;Text&gt;Hi&lt;/Text&gt;&lt;/View&gt;</code> valid? What about <code>&lt;View&gt;Hi&lt;/View&gt;</code>?</summary>

The first is valid. The second crashes on native because raw text is inside a View.
</details>

<details><summary>Why do I nest a View inside a View in the header?</summary>

The brand and tagline should stack *together* (a column), and that whole block should sit *beside* the 🎒 circle (a row). A nested View lets me group them.
</details>

---

### A1 · SafeAreaView

> **One-liner:** keeps my content out of the notch, status bar and home-indicator areas.

**Picture it**

```text
┌──────────────────────────┐
│ 9:41  ▄▄▄notch▄▄▄   📶 🔋 │ ← unsafe area (status bar / notch)
├──────────────────────────┤
│  SafeAreaView content    │ ← my header starts here
│  …                       │
├──────────────────────────┤
│        ───────           │ ← unsafe area (home indicator)
└──────────────────────────┘
```

**Code I wrote** (`src/app/index.tsx:17`)

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';
...
<SafeAreaView style={styles.container}>
```

**Explain it like the viva:** Modern phones have notches, rounded corners and gesture bars. `SafeAreaView` adds just enough padding so my header isn't hidden under the status bar or notch. I use the version from `react-native-safe-area-context` because it works the same on iOS, Android and web.

**Common mistake:** forgetting `flex: 1` on it, so the screen doesn't fill the phone. Another mistake is importing the old `SafeAreaView` from `react-native`.

**Quick self-test**

<details><summary>What would happen without SafeAreaView on an iPhone with a notch?</summary>

The "CAMPUSSTORE" label and the 🎒 circle would be drawn under the clock and notch.
</details>

---

### A1 · StyleSheet.create

> **One-liner:** styles are JavaScript objects with camelCase keys, all collected in one place at the bottom of the file.

**Code I wrote** (`src/app/index.tsx:123-127`)

```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
```

**Explain it like the viva:** CSS has `background-color: #F8FAFC;`. In React Native I write `backgroundColor: '#F8FAFC'` inside a JavaScript object. `StyleSheet.create` keeps all styles organized in one block, gives TypeScript autocomplete and error checking, and lets me reuse a style by name (`style={styles.container}`). Numbers like `padding: 20` are density-independent units, not `px`.

**My font-size hierarchy:** tagline 28 → section title 20 → body 15 → small text 13.

**Common mistake:** writing CSS syntax (`'background-color'`, `'20px'`), or putting big inline style objects everywhere so the code gets messy.

**Quick self-test**

<details><summary>How do I write <code>font-weight: bold; margin-top: 4px;</code> in React Native?</summary>

`{ fontWeight: 'bold', marginTop: 4 }`
</details>

---

### A1 · Flexbox (the layout engine)

> **One-liner:** `flexDirection` picks the **main axis**; `justifyContent` arranges children along it, and `alignItems` arranges them along the **cross axis**.

**Picture it: my header as boxes**

```text
header (View, navy, column — the default)
┌─────────────────────────────────────────────────────┐
│ topRow  flexDirection:'row'  justifyContent:'space-between'
│ ┌───────────────────────────────────────┐   ┌────┐  │
│ │ brandContainer  flex:1 (grows)        │   │ 🎒 │  │ ← alignItems:'center'
│ │   CAMPUSSTORE                         │   └────┘  │   (vertically centred)
│ │   Ready for your next class           │ profileIcon
│ └───────────────────────────────────────┘           │
│                                                     │
│ locationRow  flexDirection:'row'                    │
│ ┌──┐ ┌──────────────────────────────┐               │
│ │📍│ │ locationDetails  flex:1      │               │
│ └──┘ │   North Campus               │               │
│      │   Hostel Block C             │               │
│      └──────────────────────────────┘               │
└─────────────────────────────────────────────────────┘

row:     main axis ──────────►    cross axis ▼
column:  main axis ▼              cross axis ──────────►
```

**Code I wrote** (`src/app/index.tsx:137-145`)

```tsx
topRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},

brandContainer: {
  flex: 1,
},
```

**Explain it like the viva:**
- In React Native, the default `flexDirection` is **`column`** (top to bottom), unlike the web where it's `row`. For the top row I set `flexDirection: 'row'` so the brand text and the 🎒 circle sit side by side.
- `justifyContent: 'space-between'` pushes them to opposite ends of the main (horizontal) axis.
- `alignItems: 'center'` centres them on the cross (vertical) axis.
- `flex: 1` on `brandContainer` means "take all the leftover space". So a long tagline wraps onto a new line instead of pushing the 🎒 off screen.

**Common mistake:** expecting `justifyContent: 'center'` to centre things vertically in a row. In a row, the vertical axis is the *cross* axis, so you need `alignItems`.

**Quick self-test**

<details><summary>In a <code>flexDirection: 'row'</code> View, which prop centres children vertically?</summary>

`alignItems: 'center'` (vertical is the cross axis in a row).
</details>

<details><summary>Why does <code>flex: 1</code> on the SafeAreaView matter?</summary>

It makes the screen grow to fill the whole phone height, so the ScrollView below has space to fill.
</details>

---

### A1 · ScrollView

> **One-liner:** a container whose content can be taller than the screen and scrolls.

**Code I wrote** (`src/app/index.tsx:75-79`)

```tsx
<ScrollView
  style={styles.scrollView}
  contentContainerStyle={styles.scrollContent}
  showsVerticalScrollIndicator={false}
>
```

**Explain it like the viva:** A normal `View` doesn't scroll. Anything past the bottom of the screen is cut off. `ScrollView` lets the user scroll. I give it `flex: 1` (`styles.scrollView`) so it fills the space left under the header and search box. `contentContainerStyle` styles the *inner* content (padding), while `style` styles the scroll window itself. The header and search stay fixed, and only the section below scrolls.

**Common mistake:** putting padding in `style` instead of `contentContainerStyle`, or forgetting `flex: 1` so the ScrollView has no height.

**Quick self-test**

<details><summary>What's the difference between <code>style</code> and <code>contentContainerStyle</code>?</summary>

`style` is the outer scrolling window (size, background). `contentContainerStyle` wraps the inner content (padding, gap) that moves when you scroll.
</details>

---

### A1 · TextInput (uncontrolled)

> **One-liner:** a text field. "Uncontrolled" means the input remembers its own text and React doesn't track it yet.

**Code I wrote** (`src/app/index.tsx:65-70`)

```tsx
<TextInput
  style={styles.searchInput}
  placeholder="Search notebooks, snacks, bottles…"
  placeholderTextColor="#94A3B8"
  accessibilityLabel="Search CampusStore"
/>
```

**Explain it like the viva:** The user can type, but I haven't connected the input to state. There's no `value` and no `onChangeText`, so my code can't read or clear what they typed. That's fine for a static Assignment 1. In Assignment 2 I'll make it **controlled** with `useState`. The `placeholder` gives a hint about what to search, and `flex: 1` makes the field fill the row next to the 🔍 icon.

**Common mistake:** adding `value="..."` without `onChangeText`. The input then looks frozen, because React keeps resetting it.

**Quick self-test**

<details><summary>Can my A1 code show "Searching for: …" under the input? Why not?</summary>

No. The input is uncontrolled, so the component never gets the typed text. That needs state (Assignment 2).
</details>

---

## A2 · Interactive Home + Data-Driven Categories

### A2 · useState & re-rendering

> **One-liner:** state is a component's memory; calling the setter stores a new value and React re-renders the screen with it.

**Picture it**

```mermaid
flowchart LR
  K["User types 'g'"] --> O["onChangeText('g')"] --> S["setSearchQuery('g')"] --> R[HomeScreen re-renders] --> V["TextInput value = 'g'"]
```

**Code I wrote** (`src/app/index.tsx:21`)

```tsx
const [searchQuery, setSearchQuery] = useState('');
```

**Explain it like the viva:** `useState('')` gives me two things: the current value (`searchQuery`, starting as an empty string) and a function to change it (`setSearchQuery`). A normal variable would reset on every render and wouldn't redraw the screen. State survives re-renders, and every `setSearchQuery(...)` call makes React run `HomeScreen` again so the UI shows the new value.

**Common mistake:** changing state directly (`searchQuery = 'abc'`). React doesn't notice, so nothing re-renders. Always use the setter.

**Quick self-test**

<details><summary>What are the two items returned by <code>useState</code>?</summary>

The current value and the setter function: `[searchQuery, setSearchQuery]`.
</details>

<details><summary>Where must <code>useState</code> be called?</summary>

At the top level of the component, not inside an `if`, a loop or a click handler (the Rules of Hooks).
</details>

---

### A2 · Controlled vs uncontrolled TextInput

> **One-liner:** a *controlled* input shows whatever is in state (`value`) and reports every change back (`onChangeText`). React is the single source of truth.

**Picture it**

```text
A1 (uncontrolled)                 A2 (controlled)
┌────────────┐                    ┌────────────┐  value={searchQuery}   ┌──────────────┐
│ TextInput  │ keeps its own      │ TextInput  │ ◄───────────────────── │  searchQuery │
│ (own text) │ text; my code      │            │ ─────────────────────► │   (state)    │
└────────────┘ can't read it      └────────────┘  onChangeText=set…     └──────────────┘
```

**Code I wrote** (`src/app/index.tsx:85-86`)

```tsx
value={searchQuery}
onChangeText={setSearchQuery}
```

**Explain it like the viva:** In A1 the input remembered its own text and my code couldn't read or clear it. Now `value` comes from state and `onChangeText` updates state on every keystroke. Because the text lives in state, I can clear it (`setSearchQuery('')`) and show a preview from it. That's why it's called "controlled": React controls what the input shows.

**Common mistake:** `value={searchQuery}` without `onChangeText`. The input looks frozen, because every keystroke is replaced by the old state.

**Quick self-test**

<details><summary>How does the ✕ button empty the input?</summary>

`clearSearch` calls `setSearchQuery('')`. The state becomes empty, React re-renders, and the input's `value` is now `''`.
</details>

---

### A2 · Conditional rendering with `&&`

> **One-liner:** `{condition && <Thing />}` draws `<Thing />` only when the condition is true.

**Code I wrote** (`src/app/index.tsx:94`, `109-111`)

```tsx
{searchQuery.length > 0 && (
  <Pressable onPress={clearSearch} accessibilityLabel="Clear search">…✕…</Pressable>
)}

{searchQuery.trim().length > 0 && (
  <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
)}
```

**Explain it like the viva:** The ✕ appears as soon as there is any text (`length > 0`). The preview uses `trim()`, which removes spaces at both ends, so typing only spaces shows the ✕ but **no** preview. I don't filter the categories yet; the spec says preview only.

**Common mistake:** writing `{searchQuery.length && …}`. When the length is `0`, React Native tries to render the number `0` as raw text inside a View and crashes. Always make the left side a real boolean (`> 0`).

| Input typed | `length > 0` (✕) | `trim().length > 0` (preview) |
|---|---|---|
| `''` | ❌ | ❌ |
| `'   '` | ✅ | ❌ |
| `' gel pens '` | ✅ | ✅ shows `Searching for: gel pens` |

**Quick self-test**

<details><summary>Why does <code>"   "</code> show the ✕ but not the preview?</summary>

Its length is 3, so the ✕ condition is true. `trim()` turns it into `''` with length 0, so the preview condition is false.
</details>

---

### A2 · Type aliases & typed arrays

> **One-liner:** `type Category = {…}` describes the shape of one object; `Category[]` means "an array of those".

**Code I wrote** (`src/data/categories.ts:2-9`)

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [ … ];
```

**Explain it like the viva:** The type is a contract. If I forget `image` or write `id: 1` (a number), TypeScript underlines it before the app even runs. Every component that receives a `Category` gets autocomplete for `category.name`, `category.image` and so on. The `id` is a string because route params (A3) are strings.

**Common mistake:** thinking the type checks data at runtime. It only checks my source code while I develop.

**Quick self-test**

<details><summary>What does TypeScript say about <code>{ id: '7', name: 'Shoes' }</code> in <code>categories</code>?</summary>

Error: property `image` is missing in type `{ id: string; name: string }` but required in type `Category`.
</details>

---

### A2 · Props & callbacks (the reusable CategoryCard)

> **One-liner:** the parent passes data *down* as props; the child calls a callback prop to tell the parent *up* that something happened.

**Picture it**

```mermaid
flowchart LR
  H["HomeScreen (parent)"] -- "category + onPress" --> C["CategoryCard (child)"]
  C -- "tap → onPress(category)" --> F["handleCategoryPress(category)"]
  F --> A["Alert: You picked Stationery"]
```

**Code I wrote** (`src/components/CategoryCard.tsx:12-21`)

```tsx
type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable onPress={() => onPress(category)} accessibilityRole="button" …>
```

**Explain it like the viva:** The card doesn't decide what a tap does; it just reports "this category was tapped". `onPress: (category: Category) => void` is a typed callback: a function that takes a `Category` and returns nothing. In A2 the parent shows an Alert; in A3 the parent will navigate instead, and the card won't need to change at all. That's why the card is reusable.

**Common mistake:** `onPress={onPress(category)}`. That **calls** the function immediately while rendering (every card fires an alert on load). `() => onPress(category)` creates a function that runs **later**, when tapped.

**Quick self-test**

<details><summary>Why is the return type of <code>onPress</code> <code>void</code>?</summary>

The card doesn't use any value the parent returns. It only needs to tell the parent about the tap.
</details>

---

### A2 · Pressable, Image & Alert

> **One-liner:** `Pressable` makes anything tappable, `Image` shows a picture from a URL, and `Alert.alert` shows a native pop-up.

**Code I wrote** (`src/components/CategoryCard.tsx:27`, `src/app/index.tsx:28-30`)

```tsx
<Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" accessibilityLabel={category.name} />

const handleCategoryPress = (category: Category) => {
  Alert.alert('Category selected', `You picked ${category.name}`);
};
```

**Explain it like the viva:** `source={{ uri: … }}` has two sets of braces: the outer `{}` means "JavaScript expression in JSX" and the inner `{}` is an object with a `uri` key. A remote image has no size of its own, so I give it `width: '100%'` and `aspectRatio: 1` to make a square. Its light background colour is a simple fallback if the image fails to load. `accessibilityRole="button"` and `accessibilityLabel` let screen readers announce "Browse Stationery, button".

**Common mistake:** forgetting the image size, so the image renders 0×0 and is invisible. Also: `Alert.alert` does nothing on web, so test alerts on a phone or simulator.

---

### A2 · `map` and keys

> **One-liner:** `array.map(item => <JSX/>)` turns each data item into a component; each one needs a stable, unique `key`.

**Code I wrote** (`src/app/index.tsx:138-142`)

```tsx
{categories.map((category) => (
  <View key={category.id} style={styles.categoryWrapper}>
    <CategoryCard category={category} onPress={handleCategoryPress} />
  </View>
))}
```

**Explain it like the viva:** Instead of writing six cards by hand, I write one card and let `map` repeat it for each item in the array. Adding a seventh category only means adding one object to `categories.ts`. The `key` lets React tell items apart between renders. I use `category.id` because it never changes, unlike the array index.

**Common mistake:** `key={index}`. If items are reordered or removed, React mixes up which card is which.

---

### A2 · flexWrap grid maths

> **One-liner:** a row with `flexWrap: 'wrap'` moves children to a new line when they run out of space, so fixed-width children make a grid.

**Picture it**

```text
categoryGrid  flexDirection:'row'  flexWrap:'wrap'  marginHorizontal:-6
┌──────────────┬──────────────┬──────────────┐
│ 33.33%       │ 33.33%       │ 33.33%       │ ← 3 wrappers fill a row
│ ┌──────────┐ │ ┌──────────┐ │ ┌──────────┐ │   paddingHorizontal:6 on each
│ │Stationery│ │ │ Snacks & │ │ │Study Gear│ │   = 12px gap between cards
│ └──────────┘ │ └──────────┘ │ └──────────┘ │
├──────────────┼──────────────┼──────────────┤ ← 4th wrapper wraps to line 2 (rowGap:12)
│  Bottles &   │    Room      │   Campus     │
└──────────────┴──────────────┴──────────────┘
```

**Code I wrote** (`src/app/index.tsx:340-351`)

```tsx
categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, marginTop: 16, marginHorizontal: -6 },
categoryWrapper: { width: '33.33%', paddingHorizontal: 6 },
```

**Explain it like the viva:** Three wrappers of `33.33%` fill one row exactly; the fourth no longer fits and wraps. Each wrapper has 6px padding on both sides, so neighbouring cards are 12px apart. The grid's `marginHorizontal: -6` cancels the outer 6px so the first and last cards line up with the title above.

**Common mistake:** putting margin on the 33.33% item. Margin is added *outside* the width, so 3 × (33.33% + margin) > 100% and only two cards fit per row.

**Quick self-test**

<details><summary>How would I change the grid to 2 columns?</summary>

Set `categoryWrapper.width` to `'50%'`.
</details>

---

## A3 · Category Navigation

### A3 · Stack + Tabs (the navigation tree)

> **One-liner:** **Tabs** switch between top-level screens (Home ⇄ Explore); a **Stack** opens a screen *on top* (Category) and Back removes it.

**Picture it**

```mermaid
flowchart TD
  R["Root Stack<br/>src/app/_layout.tsx"] --> T["(tabs) group — headerShown: false<br/>src/app/(tabs)/_layout.tsx → AppTabs"]
  R --> C["category/[id]<br/>src/app/category/[id].tsx<br/>header + back button, no tab bar"]
  T --> H["index → Home  /"]
  T --> E["explore → Explore  /explore"]
```

**Code I wrote** (`src/app/_layout.tsx:11-29`)

```tsx
export const unstable_settings = {
  anchor: '(tabs)',
};
…
<Stack screenOptions={{ headerStyle: { backgroundColor: '#1E3A8A' }, headerTintColor: '#FFFFFF' }}>
  <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
</Stack>
```

**Explain it like the viva:** The root `_layout.tsx` is a Stack. Its first screen is the whole `(tabs)` group, so Home and Explore keep their tab bar. I hide the Stack header for the tabs (`headerShown: false`) because Home already has its own navy header. When I push `category/[id]`, it slides on top of the tabs: it gets the Stack's header with a title and back button, and no tab bar. `title: 'Home'` names the tabs screen, so the iOS back button reads "Home". `anchor: '(tabs)'` tells Expo Router to keep Home underneath even when a category is opened straight from a link (like `/category/999`), so Back always works.

**Common mistake:** hiding the header for *every* Stack screen (`screenOptions={{ headerShown: false }}`). The category screen then has no title and no back button.

**Quick self-test**

<details><summary>Why does the category screen have no tab bar?</summary>

It lives in the root Stack, *outside* the `(tabs)` group, so it's drawn on top of the tabs instead of inside them.
</details>

---

### A3 · URL → file mapping (Expo Router)

> **One-liner:** every file in `src/app/` is a screen and its path is the URL. `(group)` folders don't appear in the URL, and `[id]` matches any value.

| URL | File that renders | `id` |
|---|---|---|
| `/` | `src/app/(tabs)/index.tsx` | – |
| `/explore` | `src/app/(tabs)/explore.tsx` | – |
| `/category/1` | `src/app/category/[id].tsx` | `'1'` |
| `/category/4` | `src/app/category/[id].tsx` (same file!) | `'4'` |
| `/category/999` | `src/app/category/[id].tsx` | `'999'` → not found |

**Explain it like the viva:** I wrote **one** screen file for all categories. The square brackets make `id` a variable part of the URL. The parentheses in `(tabs)` only group files that share a layout; they are left out of the URL, so Home is `/`, not `/(tabs)`.

**Common mistake:** creating `stationery.tsx`, `snacks.tsx`, … one per category. Six copies of the same code, and a new category would need a new file.

---

### A3 · `router.push` and route params

> **One-liner:** `router.push(...)` opens a new screen on top of the Stack (Back returns); the `params` fill in the `[id]` part of the URL.

**Picture it**

```mermaid
flowchart LR
  T["Tap 'Study Gear' card"] --> P["router.push({ pathname: '/category/[id]', params: { id: '3' } })"]
  P --> U["URL /category/3"]
  U --> L["useLocalSearchParams() → { id: '3' }"]
  L --> F["categories.find(item => item.id === '3')"]
```

**Code I wrote** (`src/app/(tabs)/index.tsx:24`, `33-36`)

```tsx
const router = useRouter();
…
router.push({
  pathname: '/category/[id]',
  params: { id: category.id },
});
```

and in `src/app/category/[id].tsx:19`:

```tsx
const { id } = useLocalSearchParams<{ id: string }>();
```

**Explain it like the viva:** `useRouter` is a Hook, so I call it once at the top of `HomeScreen`, not inside the tap handler. `router.push` is called *inside* `handleCategoryPress` because navigation should happen only when the user taps, not while the screen is drawing. `push` adds to the history so Back works; `replace` would swap the current screen and Back would skip it. On the other side, `useLocalSearchParams<{ id: string }>()` reads `id` from the URL. It is always a **string** (`'3'`, not `3`), which is why my `Category.id` is a string too.

**Common mistake:** calling `useRouter()` inside the click handler (breaks the Rules of Hooks), or comparing `item.id === Number(id)` and getting no match.

**Quick self-test**

<details><summary>What is <code>id</code> at <code>/category/3</code>?</summary>

The string `'3'`.
</details>

<details><summary>What's the difference between <code>push</code> and <code>replace</code>?</summary>

`push` adds a screen on top (Back returns). `replace` swaps the current screen (Back goes to the one before it).
</details>

---

### A3 · `find`, `?.` and `??`

> **One-liner:** `find` returns the **first** matching item or `undefined`; `?.` reads a property safely; `??` supplies a fallback when the left side is `null`/`undefined`.

**Code I wrote** (`src/app/category/[id].tsx:22`, `29`, `31`)

```tsx
const category = categories.find((item) => item.id === id);

<Stack.Screen options={{ title: category?.name ?? 'Category' }} />

{category ? ( /* found UI */ ) : ( /* "Category not found" */ )}
```

**Truth table**

| URL | `category` | `category?.name` | `category?.name ?? 'Category'` | UI |
|---|---|---|---|---|
| `/category/1` | `{ id: '1', name: 'Stationery', … }` | `'Stationery'` | `'Stationery'` | found |
| `/category/999` | `undefined` | `undefined` (no crash) | `'Category'` | not found |

**Explain it like the viva:** For an unknown id, `find` gives `undefined`. Writing `category.name` would crash ("cannot read property 'name' of undefined"). `category?.name` stops early and gives `undefined` instead, and `?? 'Category'` turns that into a sensible header title. Then the ternary `category ? … : …` picks which UI to draw, so `/category/999` shows "Category not found" instead of crashing.

**Common mistake:** using `||` instead of `??`. `||` also replaces valid "falsy" values like `0` or `''`; `??` only replaces `null`/`undefined`.

**Quick self-test**

<details><summary>What does <code>categories.find(c =&gt; c.id === '999')</code> return?</summary>

`undefined`. `find` returns one item or `undefined`, never an array.
</details>

---

### A3 · Safe-area edges under a Stack header

> **One-liner:** `edges` chooses which sides SafeAreaView pads.

**Code I wrote** (`src/app/category/[id].tsx:26`)

```tsx
<SafeAreaView style={styles.container} edges={['bottom']}>
```

**Explain it like the viva:** The Stack header already sits below the status bar and notch, so padding the top again would leave an empty gap. I only protect the bottom (the home indicator).

---

## A4 · Product Data and Reusable Cards

### A4 · The Product model & the categoryId relationship

> **One-liner:** every product stores the `id` of the category it belongs to (`categoryId`), so one category has many products.

**Picture it**

```mermaid
erDiagram
  CATEGORY ||--o{ PRODUCT : "has (via categoryId)"
  CATEGORY {
    string id PK "'1'"
    string name "Stationery"
    string image
  }
  PRODUCT {
    string id PK "'p2'"
    string categoryId FK "'1' = category.id"
    string name "Gel Pen Pack"
    number price "50"
    string quantity "5 pens"
    string image
  }
```

**Code I wrote** (`src/data/products.ts:5-27`)

```ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'p2', categoryId: '1', name: 'Gel Pen Pack', price: 50, quantity: '5 pens', image: '…' },
  …
];
```

**Explain it like the viva:** I don't copy the category name into each product; I store a *reference*: `categoryId: '1'` means "this belongs to the category whose `id` is `'1'`" (Stationery). If I rename a category, no product changes. 14 products cover categories 1–5 (2–3 each). Category 6, Campus Merch, has none on purpose so I can test the empty state.

**Why `price` is a number:** I could sort, add or compare prices later (`price < 100`). The `₹` is presentation, so it's added only in the UI (`₹{product.price}`). A string like `'₹50'` would break maths and mix data with display. `quantity` is text because it's a pack size label ("200 pages", "Pack of 3"), not a cart count.

**Common mistake:** a typo in the field name (the class repo has `categoryID` vs `categoryId`), or a `categoryId` that doesn't match any category, so the product never shows up.

**Quick self-test**

<details><summary>Under which category does <code>{ categoryId: '4' }</code> appear?</summary>

Bottles & Flasks, because `categories.find(c => c.id === '4')` is Bottles & Flasks.
</details>

---

### A4 · `filter` vs `find`

> **One-liner:** `find` → the **first** match (one item or `undefined`); `filter` → **every** match (an array, possibly empty).

| Call | Input | Output |
|---|---|---|
| `categories.find(c => c.id === '1')` | 6 categories | `{ id: '1', name: 'Stationery', … }` |
| `categories.find(c => c.id === '999')` | 6 categories | `undefined` |
| `products.filter(p => p.categoryId === '1')` | 14 products | `[Spiral Notebook, Gel Pen Pack, Highlighter Set]` |
| `products.filter(p => p.categoryId === '6')` | 14 products | `[]` (Campus Merch is empty) |

**Code I wrote** (`src/app/category/[id].tsx:28`)

```tsx
const categoryProducts = products.filter((product) => product.categoryId === id);
```

**Explain it like the viva:** The screen shows exactly **one** category (so `find`) and **all** of its products (so `filter`). `filter` never changes the original `products` array; it returns a new one. An empty array is still a valid result, and I show "No products yet" for it.

---

### A4 · Reusable ProductCard with a typed `onAdd` callback

> **One-liner:** one component draws every product; it reports the ADD tap to the parent instead of deciding what ADD does.

**Picture it**

```mermaid
flowchart LR
  S["CategoryScreen<br/>categoryProducts.map(...)"] -- "product + onAdd={handleAdd}" --> P["ProductCard"]
  P -- "ADD tap → onAdd(product)" --> A["handleAdd(product)<br/>Alert: Gel Pen Pack (₹50)…"]
```

**Code I wrote** (`src/components/ProductCard.tsx:13-16`, `49`)

```tsx
type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};
…
<Pressable onPress={() => onAdd(product)} accessibilityRole="button" accessibilityLabel={`Add ${product.name}`}>
```

**Explain it like the viva:** `ProductCardProps` guarantees every card gets a full `Product` and a function that accepts a `Product`. The card has **no** business logic: it doesn't know about Alerts or carts. Today the parent shows an Alert; if a real cart arrives later, only the parent's `handleAdd` changes.

**The trap:** `onPress={onAdd(product)}` calls `onAdd` **while rendering**, so every card would fire an alert as soon as the screen opens. `onPress={() => onAdd(product)}` hands the Pressable a function to call **later**, on tap.

**Common mistake:** writing the product JSX by hand three times. If the design changes, three copies need fixing. With `map` + one card, there's one place.

---

### A4 · `import type`

> **One-liner:** `import type { Product }` imports only the TypeScript type; it disappears when the app is built.

**Code I wrote** (`src/components/ProductCard.tsx:11`)

```tsx
import type { Product } from '@/data/products';
```

**Explain it like the viva:** The card needs the *shape* `Product` for its props, but not the `products` array itself. `import type` makes that clear and makes sure no data is bundled just for a type. In `[id].tsx` I use `import { products, type Product }` because there I need both the array (a value) and the type.

---

### A4 · ADD is only an Alert

**Code I wrote** (`src/app/category/[id].tsx:31-36`)

```tsx
const handleAdd = (product: Product) => {
  Alert.alert(
    'Cart coming soon 🛒',
    `${product.name} (₹${product.price}) will be addable once the cart launches.`
  );
};
```

**Explain it like the viva:** A real cart needs shared state across screens (Context or Redux), quantities and persistence (AsyncStorage). None of that is in Class 1/2, so the spec says ADD only shows a product-specific placeholder alert. The message uses the tapped product's name and price, which proves the right product reached the callback.

---

## A5 · Complete Browsing Experience (FlatList)

### A5 · FlatList anatomy

> **One-liner:** FlatList takes an array (`data`) and a function that draws one item (`renderItem`), and handles the scrolling, the grid, the header and the empty case for me.

**Picture it**

```text
FlatList  contentContainerStyle={ padding:16, flexGrow:1 }
┌──────────────────────────────────────────┐
│ ListHeaderComponent                      │ ← scrolls with the list
│ [img] Stationery · 3 products available  │
├──────────────────────────────────────────┤
│ row (columnWrapperStyle: gap 12)         │ ← numColumns={2}
│ ┌────────────────┐  ┌────────────────┐   │
│ │ renderItem     │  │ renderItem     │   │   item p1, item p2
│ │ ProductCard p1 │  │ ProductCard p2 │   │   key = keyExtractor(item) = 'p1', 'p2'
│ └────────────────┘  └────────────────┘   │
│ ┌────────────────┐                       │ ← odd count: maxWidth keeps it half width
│ │ ProductCard p3 │                       │
│ └────────────────┘                       │
└──────────────────────────────────────────┘
data = [] → ListEmptyComponent is drawn instead of the rows (📦 "No products in … yet")
```

**Code I wrote** (`src/app/category/[id].tsx:51-89`)

```tsx
<FlatList
  data={categoryProducts}
  keyExtractor={(item) => item.id}
  numColumns={2}
  columnWrapperStyle={styles.row}
  contentContainerStyle={styles.listContent}
  ListHeaderComponent={<View style={styles.listHeader}>…{categoryProducts.length} products available…</View>}
  renderItem={({ item }) => (
    <View style={styles.productWrapper}>
      <ProductCard product={item} onAdd={handleAdd} />
    </View>
  )}
  ListEmptyComponent={<View style={styles.emptyBox}>…No products in {category.name} yet…</View>}
/>
```

**Explain it like the viva:**
- `data`: the array to show (my filtered `categoryProducts`).
- `renderItem`: called once per item. It receives an object like `{ item, index }`; I destructure `{ item }` because I only need the product.
- `keyExtractor`: returns a stable, unique **string** key for each item (`item.id`), like `key` in `map`.
- `numColumns={2}`: puts two items in each row.
- `ListHeaderComponent`: drawn above the first row and scrolls with the list.
- `ListEmptyComponent`: drawn only when `data` is an empty array.

**Common mistake:** `renderItem={(item) => <ProductCard product={item} …/>}`. `item` here is the *wrapper object* `{ item, index, … }`, not the product. Destructure: `({ item })`.

**Quick self-test**

<details><summary>What does <code>renderItem</code> receive? What does <code>keyExtractor</code> return?</summary>

`renderItem` receives an object with `item` (one Product), `index` and more. `keyExtractor` receives the item and returns its unique string key (`'p1'`).
</details>

---

### A5 · Windowed rendering: FlatList vs ScrollView + map

> **One-liner:** ScrollView + map draws **every** item up front; FlatList draws only the items near the screen and recycles as you scroll.

**Picture it**

```text
ScrollView + map (A4)                 FlatList (A5)
┌─────────┐  all 1000 cards           ┌─────────┐  only a "window" of cards
│ card 1  │  rendered at once,        │ card 1  │  around the screen exists;
│ card 2  │  even off-screen          │ card 2  │  cards far away are not drawn
│ …       │  → slow start, more       │ card 3  │  → fast start, less memory
│ card 999│    memory                 └─────────┘
│ card1000│                              ▲ more are drawn as you scroll
└─────────┘
```

**Explain it like the viva:** With 14 products both work. But a real catalog could have thousands; ScrollView + map would build all of them before showing anything. FlatList's windowed rendering keeps the app fast. It also gives me `numColumns`, a header and an empty state for free.

**When is ScrollView + map fine?** Short, fixed lists like my 6 category cards on Home, mixed with other content (header text, info card).

---

### A5 · Three states of the category screen

> **One-liner:** an unknown id and an empty category are different situations, so they get different UIs.

**Picture it**

```mermaid
flowchart TD
  I["id from useLocalSearchParams"] --> F{"categories.find(...)"}
  F -- undefined --> N["🧭 Category not found<br/>'We couldn't find category &quot;999&quot;'<br/>[Back to Home] → router.back()"]
  F -- found --> P["products.filter(...)"]
  P -- "length 0" --> E["FlatList → ListEmptyComponent<br/>📦 No products in Campus Merch yet"]
  P -- "length n" --> G["FlatList → 2-column grid<br/>header: n products available"]
```

| Situation | Example | What I show |
|---|---|---|
| Valid category with products | `/category/1` | header + 2-column grid of 3 cards |
| Valid category, 0 products | `/category/6` (Campus Merch) | header + amber dashed 📦 box *inside* the list |
| Invalid id | `/category/999` | full-screen 🧭 "Category not found" + navy **Back to Home** button, no list |

**Explain it like the viva:** "Not found" means the user followed a bad link: there's no category, so there's no header and no list, just a way back. "Empty" means the category is real but has no stock yet: I keep the header (name and "0 products available") and explain when stock arrives. Showing the same message for both would hide a broken link.

---

### A5 · `columnWrapperStyle` and the odd-count pitfall

**Code I wrote** (`src/app/category/[id].tsx:151-160`)

```tsx
row: { gap: 12, marginBottom: 12 },
productWrapper: { flex: 1, maxWidth: '48.5%' },
```

**Explain it like the viva:** With `numColumns={2}`, FlatList wraps each pair of items in a row View; `columnWrapperStyle` styles that row (a 12px gap between the two cards and 12px below each row). Each wrapper has `flex: 1`, so two cards share the row equally. When a category has an odd number of products, the last row has one card, and `flex: 1` would stretch it to full width. `maxWidth: '48.5%'` stops that, so it stays the same size as the others.

---

### A5 · Safe-area edges across the app

| Screen | `edges` | Why |
|---|---|---|
| Home `(tabs)/index.tsx` | `['top']` | the tab bar already sits above the home indicator |
| About `(tabs)/explore.tsx` | `['top']` | same as Home |
| Category `category/[id].tsx` | `['bottom']` | the Stack header already handles the status bar/notch |

---

### A5 · `router.back()` from the not-found view

**Code I wrote** (`src/app/category/[id].tsx:26`, `122`)

```tsx
const router = useRouter();
…
<Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back to Home">
```

**Explain it like the viva:** `router.back()` pops the current screen off the Stack, the same as the header back arrow. Because the root layout sets `unstable_settings.anchor = '(tabs)'`, Home is always underneath, even when `/category/999` was opened directly from a link.

---

## 🎤 Viva answers (simple words, filled in as I go)

| # | Question | My answer |
|---|----------|-----------|
| Q1 | Why use `Text` instead of raw text inside `View`? | React Native has no browser. Every component becomes a native view, and only the native text view can draw characters (font, size, colour). Raw text inside a `View` has nowhere to be drawn, so React Native throws an error. Wrapping it in `<Text>` makes it render and lets me style it. |
| Q2 | Why is the search input "controlled"? | Its text lives in React state. `value={searchQuery}` makes the input show the state, and `onChangeText={setSearchQuery}` updates the state on every keystroke. React is the single source of truth, so my code can read the text (for the preview) and clear it (✕ → `setSearchQuery('')`). |
| Q3 | Why typed `Category[]` and `Product[]`? | The type is a contract for every item's shape. TypeScript catches a missing `image`, a number `id` or a string `price` while I'm coding, gives autocomplete, and guarantees that `CategoryCard` and `ProductCard` always get the fields they display (`name`, `image`, `price`, `quantity`). Untyped objects would only fail at runtime, on the phone. |
| Q4 | Why does `product.categoryId` refer to `category.id`? | It's the link between the two arrays. A product doesn't copy its category; it stores the category's `id`. Then `products.filter(p => p.categoryId === id)` finds every product for the open category. If a `categoryId` didn't match a real `category.id`, that product would never appear anywhere. |
| Q5 | What happens with an unknown category ID? | The `[id]` screen still opens (it matches any id), but `categories.find` returns `undefined`. I never read `category.name` directly: the title uses `category?.name ?? 'Category'`, and a ternary shows the "Category not found" view instead of the details. So `/category/999` shows a friendly message, and Back still returns Home. No crash. |
| Q6 | Why is `router.push` inside a press callback? | Navigation must happen only when the user taps. Inside the callback, `router.push` runs on the tap. If I called it directly in the component body, it would run on every render and navigate immediately. (The `useRouter()` Hook itself is called once at the top level, as Hooks must be.) |
| Q7 | Why `find` for the category but `filter` for products? | I need exactly **one** category for the screen, so `find` (first match or `undefined`). A category has **many** products, so `filter` (an array of every match, possibly empty, like Campus Merch). |
| Q8 | What does `renderItem` receive and what does `keyExtractor` return? | `renderItem` receives an object with the current `item` (one Product) plus `index` and more, so I write `({ item }) => <ProductCard product={item} … />`. `keyExtractor` receives an item and returns its unique, stable **string** key, `item.id` (`'p1'`), which React uses to track each card. |
| Q9 | When is FlatList better than ScrollView + map? | For long or growing lists. FlatList only renders the items near the screen (windowed rendering) and recycles them while scrolling, so it starts fast and uses less memory. It also has `numColumns`, header and empty components built in. ScrollView + map renders everything at once, which is fine for short fixed lists like my 6 categories. |
| Q10 | Why is ADD only an Alert? | A real cart needs shared state across screens (Context/Redux), quantity management and persistence (AsyncStorage). Those aren't part of Class 1/2, and the spec says not to invent a cart. So ADD only shows a product-specific Alert, which still proves the typed `onAdd(product)` callback delivers the right product. |

**Extra A5 questions to be ready for**
- *Explain one FlatList prop in depth.* `ListEmptyComponent`: FlatList draws it only when `data` is `[]`. For Campus Merch (a real category with no products) it shows 📦 "No products in Campus Merch yet" under the header, which is different from the full-screen "Category not found" for a bad id.
- *Why are "Category not found" and "No products" separate states?* One is a broken link (no category at all), the other is a real but empty shelf. Users need to know which one happened.
- *Why `maxWidth: '48.5%'`?* So the single card in the last row of an odd-length list doesn't stretch to full width.

**Extra A4 questions to be ready for**
- *Explain the typed `onAdd` callback.* `onAdd: (product: Product) => void` means ProductCard must be given a function that takes a `Product`. On tap it calls `onAdd(product)` with its own product; the parent's `handleAdd` shows the alert.
- *Why is price a number but quantity text?* Price is used for maths and the `₹` is display only; quantity is a label like "Pack of 3".
- *What does `ProductCardProps` guarantee?* Every card receives a complete `Product` and an `onAdd` function with the right signature, or TypeScript shows an error.

**Extra A3 questions to be ready for**
- *Explain the `[id]` route.* `src/app/category/[id].tsx` is one screen for every category. The brackets make `id` a URL variable: `/category/3` renders this file with `id = '3'`, which I read with `useLocalSearchParams`.
- *Why doesn't `(tabs)` appear in the URL?* Parentheses make a route *group*: it shares a layout (the tab bar) but is left out of the path.
- *Stack vs Tabs?* Tabs switch between sibling top-level screens; a Stack piles screens on top of each other with a Back button.

**Extra A2 questions to be ready for**
- *Explain one useState binding.* `const [searchQuery, setSearchQuery] = useState('')`: `searchQuery` is the current text, `setSearchQuery` stores new text and re-renders. The TextInput reads `value={searchQuery}` and writes with `onChangeText={setSearchQuery}`.
- *Explain one typed callback.* `onPress: (category: Category) => void` in `CategoryCardProps`: the card must receive a function that takes a `Category`. The card calls `onPress(category)` when tapped and the parent decides what happens.
- *Why `() => onPress(category)` and not `onPress(category)`?* The arrow creates a function to run later on tap. Without it, the function runs immediately during render.

**Extra A1 questions to be ready for**
- *What does `flexDirection: 'row'` do?* It puts children side by side instead of stacked (React Native's default is column).
- *Why `flex: 1`?* The element grows to fill the leftover space in its parent.
- *What does SafeAreaView protect against?* The notch, status bar and home indicator.
- *Why `StyleSheet.create`?* All styles live in one organized, typed, reusable place instead of messy inline objects.

---

## 🔁 Revise again

*(Things I found tricky during the teach-back go here.)*

---

## 📋 Cheat sheet

| Prop / method | What it does | Example from my app |
|---|---|---|
| `flexDirection` | Main axis: `'column'` (default) or `'row'` | `topRow`, `locationRow`, `searchContainer` |
| `justifyContent` | Arranges children along the **main** axis | `'space-between'` in `topRow` |
| `alignItems` | Aligns children on the **cross** axis | `'center'` in `topRow` |
| `flex: 1` | Grow to fill leftover space | `container`, `brandContainer`, `searchInput`, `scrollView` |
| `padding` / `paddingHorizontal` | Space *inside* a box | `header: { paddingHorizontal: 20 }` |
| `margin` / `marginTop` | Space *outside* a box | `locationRow: { marginTop: 18 }` |
| `borderRadius` | Rounded corners (½ the size = circle) | `profileIcon: { width: 48, height: 48, borderRadius: 24 }` |
| `letterSpacing` | Space between letters | `brand: { letterSpacing: 2 }` |
| `contentContainerStyle` | Styles the inner content of a ScrollView | `scrollContent` padding |
| `placeholder` | Hint text in an empty TextInput | `"Search notebooks, snacks, bottles…"` |
| `accessibilityLabel` | What a screen reader announces | `"Search CampusStore"` |
| `useState(initial)` | Component memory; returns `[value, setter]` | `const [searchQuery, setSearchQuery] = useState('')` |
| `value` + `onChangeText` | Makes a TextInput controlled | `value={searchQuery}` `onChangeText={setSearchQuery}` |
| `cond && <X/>` | Render `X` only when `cond` is true | ✕ button, "Searching for" preview |
| `trim()` | Removes spaces at both ends of a string | `searchQuery.trim().length > 0` |
| `Pressable` `onPress` | Makes something tappable | `onPress={() => onPress(category)}` |
| `accessibilityRole` | Tells screen readers what it is | `"button"` on every Pressable |
| `Image source={{ uri }}` | Shows a remote image (needs a size) | `width: '100%', aspectRatio: 1` |
| `aspectRatio` | Height follows width (1 = square) | category and product images |
| `numberOfLines` | Cuts text after N lines with "…" | category name `numberOfLines={2}` |
| `flexWrap: 'wrap'` | Children wrap onto new lines → grid | `categoryGrid` |
| `rowGap` | Space between wrapped lines | `rowGap: 12` |
| `Alert.alert(title, msg)` | Native pop-up (no-op on web) | `'Category selected'` |
| `array.map` + `key` | One component per item, stable identity | `key={category.id}` |
| `router.push({ pathname, params })` | Open a screen on top (Back returns) | `'/category/[id]'`, `{ id: category.id }` |
| `useLocalSearchParams<{ id: string }>()` | Read URL params (always strings) | `const { id } = …` |
| `<Stack.Screen options={{ title }} />` | Set this screen's header title | `category?.name ?? 'Category'` |
| `headerShown: false` | Hide the Stack header for a screen | the `(tabs)` group |
| `unstable_settings.anchor` | Keep a route (Home) under deep-linked screens | `anchor: '(tabs)'` |
| `array.find(fn)` | First match or `undefined` | `categories.find(item => item.id === id)` |
| `a?.b` | Read `b` only if `a` exists | `category?.name` |
| `a ?? b` | `b` when `a` is `null`/`undefined` | `?? 'Category'` |
| `edges={['bottom']}` | Pad only some safe-area sides | category screen |
| `array.filter(fn)` | Every match, as a new array (maybe `[]`) | `products.filter(p => p.categoryId === id)` |
| `import type { X }` | Import only a TypeScript type | `import type { Product }` |
| `` `₹${price}` `` | Template string: data + display text | ADD alert message |
| `width: '50%'` wrappers | 2-column flexWrap grid | `productWrapper` (A4) |
| `FlatList data` | The array to render | `data={categoryProducts}` |
| `renderItem={({ item }) => …}` | Draws one item (destructure `item`) | `<ProductCard product={item} … />` |
| `keyExtractor` | Stable string key per item | `(item) => item.id` |
| `numColumns` | Items per row (grid) | `numColumns={2}` |
| `columnWrapperStyle` | Style of each row when `numColumns > 1` | `{ gap: 12, marginBottom: 12 }` |
| `ListHeaderComponent` | JSX above the list, scrolls with it | category name + count |
| `ListEmptyComponent` | JSX shown when `data` is empty | 📦 Campus Merch |
| `contentContainerStyle` + `flexGrow: 1` | Padding; let content fill the screen | `listContent` |
| `maxWidth: '48.5%'` | Stop the last odd card stretching | `productWrapper` |
| `router.back()` | Pop the current screen | "Back to Home" button |
