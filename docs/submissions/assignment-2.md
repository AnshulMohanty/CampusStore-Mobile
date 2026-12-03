# Assignment 2 submission — CampusStore

- Repo: https://github.com/AnshulMohanty/CampusStore-Mobile
- Tag: https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-2
- Commit: https://github.com/AnshulMohanty/CampusStore-Mobile/commit/assignment-2
- Screenshots:
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-2/docs/screenshots/a2-01-search-preview.png
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-2/docs/screenshots/a2-02-category-grid.png
- Demo (30–60 s): https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-2/docs/demo/assignment-2.mp4
- README change summary:
  - Search is now controlled with `useState` (`value` + `onChangeText`). A ✕ clear button shows only when there's text, and a "Searching for: …" preview shows only when `trim()` isn't empty. No filtering yet.
  - New `src/data/categories.ts`: `type Category = { id; name; image }` and 6 original campus categories.
  - New reusable `src/components/CategoryCard.tsx` with typed props (`category`, `onPress: (category: Category) => void`), a remote `Image` and an accessible `Pressable`.
  - Home renders the cards with `categories.map` and `key={category.id}` in a 3-column `flexWrap` grid. Tapping a card shows an Alert with that category's name.
  - All A1 layout is kept. LEARNINGS.md has the new A2 concept cards.
