# Spec: Alcohol Store Website Design

## Overview

Build a responsive multi-page storefront website for alcoholic beverages using only HTML, CSS, JavaScript, and Bootstrap via CDN. The site will showcase products across three categories: `Ruou vang`, `Ruou manh`, and `Bia`. The experience should follow the visual direction in [DESIGN.md](/abs/path/not/available) by using a dark global frame, light content surfaces, green accent actions, strong typography, and clean bordered product cards.

All user-facing website content must be written in Vietnamese with proper diacritics.

## Goals

- Create a polished storefront suitable for a student web assignment.
- Provide clear navigation between `Trang chu`, `Gioi thieu`, and `Lien he`.
- Highlight promotional content with a homepage banner slider.
- Show products in a responsive CSS Grid layout.
- Allow users to filter products by category on the homepage.
- Let users click a product to open its detail page.
- Keep the implementation fully frontend-only and easy to understand.
- Ensure visible copy across the site uses Vietnamese with accents, not ASCII-only transliteration.

## Non-Goals

- No backend, authentication, cart, checkout, or payment flow.
- No admin dashboard or dynamic database loading.
- No server-side routing.
- No dependency on frontend frameworks beyond Bootstrap.

## Information Architecture

The site will include these pages:

- `index.html`: homepage with header, hero carousel, category filter, product grid, and footer
- `about.html`: brand introduction and store story
- `contact.html`: contact details and a static contact form
- `product-detail.html`: shared product detail template populated from query string and JavaScript data

## Visual Direction

The interface should adapt the design language from `DESIGN.md` to a beverage storefront:

- Header and footer use a black background with white text.
- Primary accent color is green for buttons, active filters, and small decorative details.
- Main content uses a white or very light background.
- Product cards use thin borders instead of heavy shadows.
- Corners should be only slightly rounded.
- Typography should feel bold, compact, and structured.
- The page should avoid soft pastel styling and instead feel modern, sharp, and premium.

## Header And Navigation

The header appears on all pages and includes:

- Store logo on the left
- Navigation links: `Trang chu`, `Gioi thieu`, `Lien he`
- Theme toggle button on the far-right edge of the header
- Responsive Bootstrap navbar behavior

Behavior:

- Desktop shows full navigation inline.
- Tablet and mobile collapse into a hamburger menu.
- Active page link is visually highlighted.
- The theme toggle remains visible at the outermost right of the header, separate from the navigation links.
- The theme toggle is icon-only and switches between sun/moon states.

## Theme Support

The site supports both light and dark themes.

Theme behavior:

- On first visit, theme defaults to the user's system preference via `prefers-color-scheme`.
- Users can manually switch theme using the icon button in the header.
- The selected theme is stored in `localStorage`.
- Stored user choice overrides system preference on later visits.
- Theme support must apply consistently across all pages.

Theme scope:

- Header
- Footer
- Main page background
- Product cards
- Filter buttons
- Form inputs
- Detail page layout
- Intro and information panels

Theme invariants:

- Brand green remains the primary accent color in both modes.
- Product images and banner images remain unchanged.
- Layout, responsive behavior, and typography do not change between themes.

## Homepage

### Hero Banner

The top banner uses Bootstrap Carousel with 3 slides:

- Slide 1: premium wine collection
- Slide 2: imported spirits
- Slide 3: craft and international beer

Each slide includes:

- large headline
- short descriptive text
- CTA button linking to the product section
- dark overlay for text readability

### Category Filter

Below the hero, a filter bar lets users switch between:

- `Tat ca`
- `Ruou vang`
- `Ruou manh`
- `Bia`

Behavior:

- Clicking a filter updates the visible products without reloading the page.
- The active filter uses the green accent style.
- The filter works entirely in client-side JavaScript.

### Search, Sort, And Favorites Toolbar

Above the product grid, the homepage includes a product tools bar with:

- a search input for product names
- a sort dropdown
- a favorites-only toggle or button

Behavior:

- Search filters products in real time by product name.
- Sort supports:
  - `Mac dinh`
  - `Ten A-Z`
  - `Gia tang dan`
  - `Gia giam dan`
- Favorites can be toggled on each product and stored in `localStorage`.
- Users can switch to a view that only shows favorited products.
- Search, category filter, favorites-only mode, and sorting must work together in one consistent pipeline.
- The recommended processing order is:
  - filter by category
  - filter by search keyword
  - filter by favorites when enabled
  - sort the resulting list

### Product Grid

The homepage product section displays around 9 to 12 sample products using CSS Grid.

Each product card includes:

- product image
- category label
- product name
- short description
- price
- favorite button / heart icon
- `Xem chi tiet` button

Behavior:

- Clicking the card or button opens `product-detail.html?id=<product-id>`.
- Clicking the heart button adds or removes the product from favorites without leaving the page.
- Grid layout responds by breakpoint:
  - desktop: 4 or 3 columns depending on width
  - tablet: 2 columns
  - mobile: 1 column

## About Page

The about page introduces the store with:

- short hero/banner section
- brand story
- quality commitment
- curated category highlights

The layout should use Bootstrap containers with custom spacing and sections that visually match the homepage.

## Contact Page

The contact page includes:

- page heading / intro
- contact information block
- business hours
- address block
- static contact form with fields such as name, email, subject, and message

Form behavior:

- Frontend-only validation for required fields
- No submission to a backend

## Product Detail Page

`product-detail.html` will be a reusable detail template.

Data source:

- Product data is stored in a shared JavaScript array or object inside `assets/js/products.js`.
- The selected product is found using the `id` query parameter.
- Product and banner images are loaded from the local `images/` folders already prepared in the project.
- All labels, headings, descriptions, and messages rendered from JavaScript must remain in Vietnamese with proper accents.

Displayed content:

- large product image
- product name
- category
- price
- short summary
- long description
- simple specifications such as origin, alcohol level, volume, and serving suggestion
- favorite button
- button to return to homepage products

Error handling:

- If `id` is missing or invalid, the page shows a friendly fallback message and a link back to the homepage.

## Data Model

Each product object should contain at least:

- `id`
- `name`
- `category`
- `price`
- `image`
- `shortDescription`
- `description`
- `origin`
- `alcohol`
- `volume`
- `serving`

## File Structure

Recommended structure:

```text
/
  index.html
  about.html
  contact.html
  product-detail.html
  DESIGN.md
  images/
    banner/
    ruouvang/
    ruoumanh/
    bia/
  assets/
    css/
      style.css
    js/
      products.js
      app.js
```

Image usage rules:

- Hero banner slides use files from `images/banner/`.
- Wine products use files from `images/ruouvang/`.
- Spirits products use files from `images/ruoumanh/`.
- Beer products use files from `images/bia/`.
- Relative image paths should work directly from the root HTML files, for example `images/ruouvang/ruouvang1.jpg`.

## Technical Approach

- Use Bootstrap CDN for navbar, grid support, carousel, buttons, and responsive utilities.
- Use custom CSS in `assets/css/style.css` to apply the visual identity from `DESIGN.md`.
- Use CSS Grid for the product listing area rather than relying only on Bootstrap columns.
- Use plain JavaScript for:
  - rendering product cards
  - filter interactions
  - search interactions
  - sorting interactions
  - favorite persistence with `localStorage`
  - loading a product on the detail page
  - simple form validation
- Save HTML files with UTF-8 encoding so Vietnamese text displays correctly.
- Implement light/dark themes by switching CSS variables through a `data-theme` attribute.
- Use JavaScript to read `localStorage`, detect `prefers-color-scheme`, and update the theme toggle icon.

## Responsive Requirements

The site must work cleanly across desktop, tablet, and mobile:

- navbar collapses on smaller screens
- banner text scales down appropriately
- product cards reflow without overflow
- footer stacks into fewer columns on small screens
- form fields remain easy to tap on mobile
- images scale proportionally without distortion
- the theme toggle remains accessible and visible on mobile header layouts

## Footer

The footer appears on all pages and includes:

- store logo
- short website/store description
- quick navigation links
- contact information
- copyright line

The footer should visually mirror the dark header and reinforce brand identity.

## Accessibility And UX

- Maintain readable text contrast against dark and light surfaces.
- Ensure buttons and filter tabs have clear hover/focus states.
- Keep touch targets reasonably large on mobile.
- Use semantic HTML elements where appropriate.
- Use alt text for images.
- Prefer local project images over remote image URLs so the assignment works offline.
- Ensure all visible copy and UI states use Vietnamese with proper accents consistently.

## Testing Plan

Before considering the work complete, verify:

- all navigation links work correctly
- carousel displays and controls work
- filter buttons show the correct product subsets
- search input filters product names correctly
- sort options reorder product cards correctly
- favorites persist after page reload
- favorites can be toggled from both homepage cards and product detail page
- favorites-only mode shows only saved products
- each product opens the correct detail page
- invalid detail IDs show fallback content
- contact form validation works in the browser
- layout remains usable at mobile, tablet, and desktop widths
- first-load theme follows system preference when no saved choice exists
- clicking the header theme button changes theme immediately
- reloading the page preserves the selected theme

## Risks And Mitigations

- Risk: Bootstrap defaults could overpower the intended visual style.
  - Mitigation: override colors, borders, spacing, and typography with custom CSS tokens.

- Risk: A shared detail page may fail when the product ID is invalid.
  - Mitigation: add explicit lookup fallback UI.

- Risk: Responsive layouts may break if card content lengths vary.
  - Mitigation: keep sample content lengths controlled and test across breakpoints.

## Scope Decision Summary

Approved decisions captured from the user:

- multi-page site, not a single-page layout
- pages include `index.html`, `about.html`, `contact.html`, and a shared `product-detail.html`
- product categories are `Ruou vang`, `Ruou manh`, and `Bia`
- images must be loaded from the local `images/banner`, `images/ruouvang`, `images/ruoumanh`, and `images/bia` folders already present in the project
- implementation uses HTML, CSS, JavaScript, and Bootstrap only
- all visible website content must be written in Vietnamese with proper diacritics
- website supports light/dark theme with an icon-only toggle at the far-right side of the header
- homepage supports search, sorting, and favorites with browser-side persistence
- responsive behavior is required on all screen sizes

## Self-Review

- No placeholder sections remain.
- The scope is suitable for a single frontend implementation pass.
- The shared detail-page approach is consistent with the chosen multi-page architecture.
- Filtering, navigation, and responsiveness are all explicitly covered.
