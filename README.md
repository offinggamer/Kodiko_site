# KODIKO.org

Production-ready marketing website for **KODIKO.org** — custom software development, AI automation, ERP integrations, and self-hosted business solutions.

## Features

- Trilingual support (English, Deutsch, Magyar) with instant switching
- Dark theme with glassmorphism and smooth animations
- Dynamic product catalog (add products via `script.js` only)
- Responsive mobile-first layout
- SEO-friendly semantic HTML
- Accessible navigation, forms, and modals

## Quick Start

No build step required. Open `index.html` in a browser, or serve locally:

```bash
# Python
python3 -m http.server 8080

# Node.js (npx)
npx serve .
```

Then visit `http://localhost:8080`.

## Project Structure

```
├── index.html      # Main page structure
├── style.css       # Styles and responsive layout
├── script.js       # i18n, products, modal, animations, form validation
└── assets/         # Product images (SVG)
```

## Adding Products

Edit the `products` array in `script.js`. Each product needs `id`, `category`, `image`, and `translations` for `en`, `de`, and `hu`. No HTML changes required.

## License

© KODIKO.org. All rights reserved.
