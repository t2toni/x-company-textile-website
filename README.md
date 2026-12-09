# X Company — Textile & Melange Yarn Website

A responsive React + TypeScript + Vite web application showcasing a multi-page textile and melange yarn catalog, manufacturing process walkthrough, investor disclosure structure, and interactive quote/inquiry workflows using sanitized placeholder company data.

## Overview

This project provides a complete frontend showcase for **X Company**, preserving responsive desktop and mobile layouts, interactive carousels, filtering, and modal workflows while replacing all real-world identifying details with generic placeholder information (`X Company`, `Owner 1`, `Owner 2`, `abcd@gmail.com`, `+91 00000 00000`, `Company Address, India`, `https://example.com`).

## Features

- **Responsive Multi-Page Navigation**: Sticky header, dropdown menus, mobile drawer toggle, and footer navigation across 25+ routes.
- **Interactive Hero & Partner Carousels**: Autoplaying hero slider with manual prev/next controls and pause-on-hover, plus a responsive partner/fancy-shade slider.
- **Melange Yarn Product Categories**: 8 dedicated product category pages (`Cotton`, `Viscose`, `Polyester`, `Slub`, `Neps`, `Fancy`, `Grindle`, and `Cut Thread`) with **Request To Call Back** and **Send Enquiry** modals.
- **741-Shade Catalog & Detail Views**: Filterable shade gallery by blend, color group, and keyword search, with individual shade detail pages and a validated **Get A Quote** modal.
- **Manufacturing Process & About Sections**: Multi-stage process pages (`Preparatory`, `Processing Stage`, `Finishing Stage`), company brief, leadership messages (**Owner 1** & **Owner 2**), highlights, and quality standards.
- **Investor Disclosures & Document Viewer**: Nested accordion tree with live year filtering and a placeholder document preview route (`/flip`).
- **Contact Page**: Interactive contact form with submission confirmation modal and neutral location placeholder.

## Technologies

- **Framework**: React 19 + TypeScript
- **Routing**: React Router (`react-router-dom` v7)
- **Build Tooling**: Vite 8
- **Linting**: `oxlint`
- **Styling & Icons**: Bootstrap 5, custom CSS, Rubik webfonts, FontAwesome, Flaticon

## Project Structure

```text
├── docs/screenshots/        # Application screenshots for documentation
├── public/
│   ├── assets/              # Local CSS, webfonts, and unbranded images
│   ├── admin/uploads/       # Shade detail thumbnails & fancy-shade images
│   ├── shades/small/        # 741 shade card thumbnails
│   └── favicon.ico          # Neutral X Company favicon
├── src/
│   ├── components/          # Layout, Breadcrumb, HeroSlider, PartnerSlider
│   ├── data/                # Products, shades, fancy slider, and placeholder disclosure JSON
│   ├── pages/               # Home, About, Process, Products, Shades, Investors, Contact, etc.
│   ├── styles/custom.css    # Page-level styles, modal helpers, and neutral logo styles
│   ├── App.tsx              # Application routes
│   └── main.tsx             # Entry point
├── index.html               # HTML shell with placeholder SEO & JSON-LD metadata
└── package.json
```

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run linter
npm run lint

# 4. Type-check and build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

## Screenshots

### Home Page (Desktop)
![X Company Home Page](docs/screenshots/home-desktop.png)

### Shades Catalog (Desktop)
![X Company Shades Catalog](docs/screenshots/shades-catalog.png)

### Products Page (Desktop)
![X Company Products Page](docs/screenshots/products-desktop.png)

### About Page (Desktop)
![X Company About Page](docs/screenshots/about-desktop.png)

### Contact Page (Desktop)
![X Company Contact Page](docs/screenshots/contact-desktop.png)

### Home Page (Mobile — 390×844)
<img src="docs/screenshots/home-mobile.png" alt="X Company Mobile Home Page" width="320" />

