# Assignment 5 submission — CampusStore

- Repo: https://github.com/AnshulMohanty/CampusStore-Mobile
- Tag: https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-5
- Commit: https://github.com/AnshulMohanty/CampusStore-Mobile/commit/assignment-5
- Screenshots:
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-5/docs/screenshots/a5-01-flatlist-grid.png
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-5/docs/screenshots/a5-02-empty-category.png
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-5/docs/screenshots/a5-03-not-found.png
- Demo (30–60 s): https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-5/docs/demo/assignment-5.mp4
- README change summary:
  - The category screen now uses a two-column `FlatList` (`data`, `renderItem`, `keyExtractor={item => item.id}`, `numColumns={2}`, `columnWrapperStyle`) with a `ListHeaderComponent` showing the category name and product count.
  - `ListEmptyComponent` handles a valid category with zero products (Campus Merch). An unknown id shows a different full-screen "Category not found" view with a Back to Home button.
  - ADD still shows only the product-specific Alert. Back, tabs, Home search and the category grid all still work. Safe-area edges are set per screen.
  - Polish: the Explore tab is now "About CampusStore", and unused template files were removed.
  - README now has the navigation flow, folder tree, TypeScript models, a test-scenario table and screenshots for every milestone.
