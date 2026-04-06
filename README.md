# testPelions

> A production-ready vanilla HTML · CSS · JavaScript boilerplate — zero framework dependencies, maximum developer experience.

[![License: MIT](https://img.shields.io/badge/License-MIT-indigo.svg)](LICENSE)
[![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://prettier.io)

---

## ✨ Features

| Feature | Detail |
|---|---|
| **Zero dependencies** | Runs directly in modern browsers via ES modules — no bundler required |
| **CSS design tokens** | Full token system: colours, spacing, typography, shadows, transitions |
| **Dark mode** | Automatic `prefers-color-scheme` support built into the token layer |
| **Responsive** | Mobile-first layouts using CSS Grid & Flexbox |
| **Accessible** | Skip links, ARIA roles, keyboard navigation, focus management |
| **Component library** | Buttons, Cards, Badges, Toasts, Feature Grid, Counter |
| **JS module architecture** | ES module-based `App` class with pluggable feature modules |
| **Linting & formatting** | ESLint (flat config, v9) + Prettier pre-configured |
| **Editor integration** | VS Code settings, recommended extensions, EditorConfig |

---

## 📁 Project Structure

```
testPelions/
├── index.html                  # Application entry point
├── package.json                # Project metadata & npm scripts
├── eslint.config.js            # ESLint flat config (v9)
├── .prettierrc                 # Prettier formatting rules
├── .editorconfig               # Cross-editor formatting
├── .gitignore
│
├── src/
│   ├── main.js                 # JS entry — instantiates App
│   ├── app.js                  # Root App class (bootstraps modules)
│   │
│   ├── modules/
│   │   ├── navigation.js       # Mobile menu, active links, sticky header
│   │   ├── counter.js          # Interactive counter component
│   │   ├── featureGrid.js      # Data-driven feature card renderer
│   │   ├── toast.js            # Toast notification system
│   │   └── footer.js           # Footer year injection
│   │
│   ├── utils/
│   │   ├── logger.js           # Toggleable debug logger
│   │   ├── dom.js              # DOM helpers (qs, delegate, trapFocus…)
│   │   └── helpers.js          # Pure utilities (debounce, clamp, uid…)
│   │
│   └── styles/
│       ├── base.css            # Tokens, reset, typography
│       ├── layout.css          # Header, hero, sections, footer
│       ├── components.css      # Buttons, cards, toasts, counter…
│       └── utilities.css       # Single-purpose utility classes
│
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/
    └── fonts/
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 (only needed for dev tooling — the app itself has no runtime dependencies)
- A modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

### Quick start (no install needed)

The project uses native ES modules — just open `index.html` in a browser. For the best experience, serve it over HTTP to avoid CORS restrictions on `file://`:

```bash
# Using Python (built-in)
python3 -m http.server 3000

# Using Node's npx (no install required)
npx serve . --listen 3000
```

Then open **http://localhost:3000**.

### Full dev setup

```bash
# 1. Install dev tooling (ESLint, Prettier, browser-sync)
npm install

# 2. Start dev server with live reload
npm run dev

# 3. Lint source files
npm run lint

# 4. Auto-fix lint issues
npm run lint:fix

# 5. Format all files with Prettier
npm run format

# 6. Run all checks (lint + format)
npm run validate
```

---

## 🛠️ Development Guide

### Adding a new module

1. Create `src/modules/myFeature.js`:

```js
// src/modules/myFeature.js
import { logger } from '../utils/logger.js';

export function initMyFeature() {
  // your code here
  logger.info('myFeature initialised');
}
```

2. Register it in `src/app.js`:

```js
import { initMyFeature } from './modules/myFeature.js';

// inside _bootstrap():
initMyFeature();
```

### Using the toast system

```js
import { toast } from './modules/toast.js';

toast.success('Saved successfully!');
toast.error('Something went wrong.', { duration: 6000 });
toast.warning('Low disk space.');
toast.info('New version available.');
```

### Enabling debug logging

```js
// src/main.js
const app = new App({ debug: true });
```

### CSS conventions

- All design values live in `:root` custom properties in `base.css`.
- Component styles go in `components.css`.
- Page-level layout goes in `layout.css`.
- Avoid inline styles; use utility classes from `utilities.css` sparingly.

---

## 🌐 Browser Support

| Browser | Version |
|---|---|
| Chrome  | 90+ |
| Firefox | 88+ |
| Safari  | 14+ |
| Edge    | 90+ |

Features used: ES Modules, CSS Custom Properties, CSS Grid, IntersectionObserver, `color-mix()`.

---

## 📜 License

[MIT](LICENSE) © testPelions
