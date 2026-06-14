# Sunrise & Crumb Bakery — Demo Site

A visually engaging demo website for a fictional bakery, built with **Vite + React + TypeScript** and showcasing **3D animations** via **react-three-fiber**.

> All data (bakery name, products, prices, testimonials, contact info) is fictional and used for demonstration purposes only.

## Tech Stack

- **Vite** + **React 18** + **TypeScript**
- **react-three-fiber** + **@react-three/drei** (Three.js)
- **Tailwind CSS** for styling
- **Framer Motion** for UI transitions
- **react-router-dom** for routing

## Pages

- `/` — Homepage with 3D hero, featured product viewers, about, testimonials
- `/menu` — Filterable product grid with 3D modal viewer
- `/gallery` — Image masonry + inline 3D loops
- `/contact` — Address, hours, embedded map, animated 3D pin

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/   # Navbar, Footer, ProductCard, TestimonialCard, etc.
  pages/        # Home, Menu, Gallery, Contact
  three/        # 3D scene components (procedural geometry)
  data/         # Products, testimonials, bakery info
  App.tsx
  main.tsx
  index.css
```

## Performance & Accessibility

- Routes are code-split via `React.lazy`
- 3D canvases use `dpr={[1, 1.5]}` and `frameloop="demand"` where possible
- Honors `prefers-reduced-motion` (disables auto-rotate and heavy animations)
- Mobile-responsive across sm/md/lg breakpoints
