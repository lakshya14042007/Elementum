# Elementum

A React + Tailwind + Framer Motion build of the Elementum studio landing page, based on the provided Figma design.

## Stack

- React 18 + Vite
- Tailwind CSS for styling
- Framer Motion for scroll reveals, hover states and the hand-drawn "thread" motif

## Structure

```
src/
  components/   reusable UI pieces (Navbar, Footer, Highlight, ArrowLink, ThreadLine, AvatarCluster)
  sections/     one file per page section (Hero, Philosophy, Approach, Offerings, Testimonial)
  data/         all copy and image URLs, kept out of the JSX
  hooks/        useReveal, a shared scroll-reveal animation preset
```

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or import the repository directly at vercel.com/new — Vercel auto-detects the Vite build (`npm run build`, output in `dist`).
