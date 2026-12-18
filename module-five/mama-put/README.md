# MamaPut — Arewa Cuisine (Landing Page)

A modern restaurant landing page and ordering storefront celebrating the authentic flavours, hospitality, and culinary heritage of Northern Nigeria (Arewa Cuisine). Built with React and Vite using modular CSS.

## Features

- **Header & Navigation**: Brand header with section links, reservation CTA, and a live order counter badge.
- **Hero Section**: Brand introduction, culinary highlights, and a featured signature dish showcase.
- **Popular Dishes Menu**: Responsive grid of six traditional Arewa dishes with interactive **Add to Cart** buttons.
- **About Section**: Brand story, restaurant photography, heritage badge, and sourcing values.
- **Experience Section**: Three core value cards highlighting freshness, authentic flavours, and hospitality.
- **Contact Section**: Sanctuary locations, concierge phone line, service hours, and private feast booking actions.
- **Footer**: 4-column layout with brand mission, quick links, operating hours, contact info, and legal links.
- **Responsive Design**: Scoped CSS Modules with mobile/tablet layouts and custom typography.

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** (development server and production bundler)
- **CSS Modules** (component-scoped styling alongside global tokens in `src/index.css`)
- **ESLint 10** (with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`)

## Project Structure

```text
mama-put/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── assets/                         # Hero, restaurant, and meal photography
    └── components/
        ├── Header.jsx                  # Top bar, navigation, and live order counter
        ├── Header.module.css
        ├── Hero.jsx                    # Hero banner and signature dish frame
        ├── Hero.module.css
        ├── StatsContainer.jsx          # Culinary highlights list
        ├── StatsContainer.module.css
        ├── Stat.jsx                    # Individual stat item
        ├── Stat.module.css
        ├── MenuSection.jsx             # Popular dishes catalog and grid
        ├── MenuSection.module.css
        ├── MealCard.jsx                # Dish card with price, badge, and Add to Cart action
        ├── MealCard.module.css
        ├── AboutSection.jsx            # Brand story, restaurant image, and values highlights
        ├── AboutSection.module.css
        ├── ExperienceSection.jsx       # "The MamaPut Experience" three-card values grid
        ├── ExperienceSection.module.css
        ├── ContactSection.jsx          # Sanctuary locations, concierge line, hours, and feast CTA
        ├── ContactSection.module.css
        ├── Footer.jsx                  # Brand info, links, hours, location, and legal bar
        └── Footer.module.css
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### Installation

```bash
npm install
```

### Available Scripts

| Command           | Description                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Starts the local Vite development server with HMR. |
| `npm run build`   | Builds the production bundle into `dist/`.         |
| `npm run preview` | Previews the production build locally.             |
| `npm run lint`    | Runs ESLint across the project.                    |
