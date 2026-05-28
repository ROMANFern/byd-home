# BYD Home

Australia's direct property marketplace. Sellers list their property for a one-time fee with no agent commission. Buyers browse listings and contact sellers directly for a flat $49.95 contact fee.

## Tech Stack

- **React 19** + **Vite** — frontend framework and build tool
- **Tailwind CSS v4** — utility-first styling via the Vite plugin
- **React Router v6** — client-side routing
- **Lucide React** — icon library

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Project Structure

```
src/
  components/    # Reusable UI components (Header, Footer, SearchBar, PropertyCard, …)
  pages/         # One file per route
  data/          # Static data — properties.js (listings) and content.js (copy, FAQs)
```

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, commission calculator, featured listings, testimonials |
| `/properties` | Listings search with filters and sort |
| `/property/:id` | Property detail with image gallery and contact modal |
| `/sell` | Seller landing page |
| `/how-it-works` | Step-by-step guide for buyers and sellers |
| `/pricing` | Listing packages and add-on services |
| `/about` | Company background |
| `/contact` | Contact form |
| `/faq` | Searchable FAQ (sellers / buyers / general) |
| `/resources` | Guides and articles |
| `/terms` | Terms of Service |
| `/privacy` | Privacy Policy |
| `/trust` | Trust & Safety |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
