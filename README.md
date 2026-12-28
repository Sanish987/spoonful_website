# Spoonful — Recipe Finder & Smart Shopping List

A playful, cookbook-style recipe site with a searchable recipe box, category/time/diet filters, a servings-scaling recipe dialog, saved recipes and a persistent shopping-list drawer. Built with vanilla HTML, CSS and JavaScript — no build step and no image files.

## Files

```
03-spoonful/
├── index.html   → hero (with hand-built SVG pasta bowl), recipe grid container, notes, dialog & drawer
├── style.css    → warm butter/tomato/basil design system + responsive layout
├── script.js    → 10 recipes, filtering, scaling, saved recipes, shopping list
└── README.md    → this file
```

## How to run

Double-click `index.html` in any modern browser. Saved recipes and your shopping list persist in `localStorage` (`spoonful-saved-v1` and `spoonful-list-v1`).

## Features

- **Recipe search** — hero search and recipe-box search stay in sync; matches titles, ingredients, tags, categories and more
- **Smart filters** — category tabs with counts, time filter, diet filter and a "Saved" toggle
- **10 complete recipes** — each with ingredients, method steps and a chef's tip
- **Servings scaler** — `−` / `+` recalculates every ingredient quantity live and formats fractions nicely (¼, ½, 1½ …)
- **Ingredient checklist** — tick items off while you cook
- **Recipe dialog** — illustrated side panel, stats, tags, method and save toggle
- **Saved recipes** — heart any recipe; persists between visits; filter to see only saved recipes
- **Shopping list drawer** — add all ingredients for the chosen servings, check items off, add your own items, remove or clear items, copy the list to your clipboard; everything persists
- **Surprise me** — opens a random recipe from the recipe box or the "Tonight's dinner" band
- **Responsive + accessible** — mobile menu, focus-visible outlines, skip link, ARIA states, focus-trapped drawer, reduced-motion support
- **Empty states** with one-click filter reset

## Customising

- **Recipes** live in the `RECIPES` array near the top of `script.js`. Each ingredient is either `{ qty, unit, name }` (scales with servings) or `{ text: "..." }` (fixed wording such as "to taste").
- **Categories** are listed in the `CATEGORIES` array in `script.js`; add a matching entry to the recipe data.
- **Colours and fonts** are CSS custom properties in `:root` at the top of `style.css`.
- **Artwork** is generated in JS from each recipe's `emoji`, `bg`, `accent` and `pattern` (`dots`, `stripes`, `checks`, `waves`).

## Browser support

Chrome, Edge, Firefox and Safari (current versions). Uses `<dialog>`, CSS grid, `IntersectionObserver`, `localStorage`, Clipboard API with a fallback, and inline SVG.

> Fonts load from Google Fonts when online; the site falls back to Trebuchet MS / system fonts offline.
