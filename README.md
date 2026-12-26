# BloomCart — Floral & Gift Boutique

A responsive e-commerce storefront for a curated floral and gift boutique built with **HTML5**, **CSS Grid & Flexbox**, and **vanilla JavaScript**.

## Features

- **Sticky Navigation Bar**: Includes the **BloomCart** wordmark, live search input, quick links, and a shopping bag button with a live animated badge counter.
- **High-Resolution Product Cards**: Responsive 3-column CSS Grid (2-column tablet, 1-column mobile) displaying flower categories, photography, ratings, tabular prices, and quick **Add to Cart** controls.
- **Category Filtering & Live Search**: Filter arrangements across `Fresh Bouquets`, `Dried Stems`, `Potted Plants`, and `Gift Boxes`, or search instantly by keyword.
- **Slide-Over Shopping Cart Drawer**: Itemized list, quantity steppers (`−` / `+`), remove button, free delivery threshold progress note, live subtotal, and demo order confirmation.
- **Persistent Cart**: Saves bag items in `localStorage` across refreshes.

## Folder Structure

```text
bloomcart/
├── index.html          # Semantic storefront layout & cart drawer
├── style.css           # CSS Grid, Flexbox, responsive rules & palette
├── script.js           # Filtering, live search & cart state logic
├── images/             # High-resolution floral & gift photography
│   ├── hero.jpg
│   ├── roses-peonies.jpg
│   ├── dried-lavender.jpg
│   ├── orchid-ceramic.jpg
│   ├── sunflower-meadow.jpg
│   └── gift-hamper.jpg
└── README.md           # Project documentation
```

## Skills Learned

- **CSS Grid & Flexbox** (responsive product grid, sticky header alignment, split hero)
- **Responsive Design** (fluid breakpoints at `960px` and `640px`, uniform `4:3` image framing)
- **Product Cards** (consistent field order, hover elevation, tabular pricing, ratings)
- **Navigation** (sticky frosted header, integrated search, live cart badge)
- **UI Design** (warm boutique palette, editorial serif pairing, clean spacing)

## Run Locally or Deploy on GitHub Pages

1. Open `index.html` directly in any browser (ensure the `images/` folder stays next to it).
2. To host live on GitHub Pages, upload all files **including the `images/` folder** to a public repository and enable **Settings → Pages → Branch: `main` / `(root)` → Save**.
