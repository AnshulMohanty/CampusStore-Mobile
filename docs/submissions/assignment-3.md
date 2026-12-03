# Assignment 3 submission — CampusStore

- Repo: https://github.com/AnshulMohanty/CampusStore-Mobile
- Tag: https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-3
- Commit: https://github.com/AnshulMohanty/CampusStore-Mobile/commit/assignment-3
- Screenshots:
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-3/docs/screenshots/a3-01-category-detail.png
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-3/docs/screenshots/a3-02-not-found.png
- Demo (30–60 s): https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-3/docs/demo/assignment-3.mp4
- README change summary:
  - Root `src/app/_layout.tsx` is now a `Stack` whose first screen is the `(tabs)` group. `src/app/(tabs)/_layout.tsx` keeps the native tabs, and Home and Explore moved into `(tabs)/`.
  - New dynamic route `src/app/category/[id].tsx`: one screen for every category, reading `id` with `useLocalSearchParams` and looking it up with `categories.find`.
  - Home's category tap now calls `router.push({ pathname: '/category/[id]', params: { id } })` instead of an Alert.
  - Header title is `category?.name ?? 'Category'`. `/category/999` shows "Category not found" without crashing, and Back returns to Home.
  - All A1/A2 features kept. LEARNINGS.md has the A3 navigation notes.
