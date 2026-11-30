# 📒 LEARNINGS — my CampusStore revision notes

One file to revise the whole course. Every concept I used in the app has a **concept card**: a one-liner, a picture, the real code from my project, the viva-style explanation, a common mistake and a quick self-test.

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

## 🎤 Viva answers (simple words, filled in as I go)

| # | Question | My answer |
|---|----------|-----------|
| Q1 | Why use `Text` instead of raw text inside `View`? | React Native has no browser. Every component becomes a native view, and only the native text view can draw characters (font, size, colour). Raw text inside a `View` has nowhere to be drawn, so React Native throws an error. Wrapping it in `<Text>` makes it render and lets me style it. |
| Q2 | Why is the search input "controlled"? | *(Assignment 2)* |
| Q3 | Why typed `Category[]` and `Product[]`? | *(Assignment 2/4)* |
| Q4 | Why does `product.categoryId` refer to `category.id`? | *(Assignment 4)* |
| Q5 | What happens with an unknown category ID? | *(Assignment 3)* |
| Q6 | Why is `router.push` inside a press callback? | *(Assignment 3)* |
| Q7 | Why `find` for the category but `filter` for products? | *(Assignment 3/4)* |
| Q8 | What does `renderItem` receive and what does `keyExtractor` return? | *(Assignment 5)* |
| Q9 | When is FlatList better than ScrollView + map? | *(Assignment 5)* |
| Q10 | Why is ADD only an Alert? | *(Assignment 4)* |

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
