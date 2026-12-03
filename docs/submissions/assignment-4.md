# Assignment 4 submission — CampusStore

- Repo: https://github.com/AnshulMohanty/CampusStore-Mobile
- Tag: https://github.com/AnshulMohanty/CampusStore-Mobile/tree/assignment-4
- Commit: https://github.com/AnshulMohanty/CampusStore-Mobile/commit/assignment-4
- Screenshots:
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-4/docs/screenshots/a4-01-products.png
  - https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-4/docs/screenshots/a4-02-snacks-products.png
- Demo (30–60 s): https://github.com/AnshulMohanty/CampusStore-Mobile/blob/assignment-4/docs/demo/assignment-4.mp4
- README change summary:
  - New `src/data/products.ts`: `type Product = { id; categoryId; name; price: number; quantity; image }` and 14 campus products, each linked to a real category by `categoryId`.
  - New reusable `src/components/ProductCard.tsx` with typed props `product` and `onAdd: (product: Product) => void`. It shows the image, a 2-line name, the pack size, `₹` price and an ADD button.
  - The category screen now uses `products.filter(p => p.categoryId === id)` and renders ProductCards with ScrollView + `map` and stable keys.
  - ADD shows a product-specific "Cart coming soon" Alert. There's no cart state. Unknown category IDs still show "Category not found".
  - All A1–A3 features kept. LEARNINGS.md has the A4 notes.
