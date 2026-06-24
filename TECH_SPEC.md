# Procurement Vision Website Technical Spec

## Purpose

Build and maintain a mobile-friendly business website for Procurement Vision.

## Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router
- Lucide React icons
- Vercel hosting

## Hosting

- Live domain: https://procurementvision.com.au
- Vercel project: `edigital-s-projects/project-55fue`
- Production deploy command: `npx vercel --prod --yes`

## Core Pages

- `/` - Home
- `/about` - About
- `/services` - Services
- `/projects` - Projects
- `/news` - Blog list
- `/procure-to-pay-p2p` - Blog post
- `/contacts` - Contact
- `/search` - Search page

## Mobile Requirements

- No horizontal scrolling on phone screens.
- Header logo must be smaller on mobile and must not cover page content.
- Menu and search buttons must be easy to tap.
- Mobile tap targets should be about `44px` high/wide where practical.
- Text must stay readable without zooming.
- Long content must stack vertically on phones.
- Images must scale to screen width.
- Contact form inputs must be full-width on phones.
- Map height must be shorter on mobile.

## Current Mobile Checks

Verified at phone width:

- No horizontal overflow.
- Mobile logo is `78 x 78`.
- Mobile menu button is `44 x 44`.
- Home feature boxes stack cleanly.
- Menu default color is green/teal.
- Current page menu item is black.

## Key Source Files

- `src/components/Header.jsx` - logo, menu, mobile menu behavior
- `src/components/PageHero.jsx` - page title hero and breadcrumbs
- `src/components/Sidebar.jsx` - blog/sidebar search and links
- `src/components/Footer.jsx` - footer columns and links
- `src/pages/HomePage.jsx` - home skyline, feature boxes, reviews
- `src/pages/ServicesPage.jsx` - services content layout
- `src/pages/ProjectsPage.jsx` - project text layout
- `src/pages/ContactPage.jsx` - cards, form, map
- `src/pages/SearchPage.jsx` - search layout
- `src/pages/BlogPage.jsx` - blog list
- `src/pages/BlogPostPage.jsx` - blog detail pages
- `src/styles.css` - global styles and menu color behavior

## QA Checklist Before Each Deploy

1. Run `npm run build`.
2. Check desktop home page.
3. Check mobile home page.
4. Check mobile menu open/close.
5. Check Services, Projects, Contact, Blog, and Search on mobile.
6. Confirm no horizontal scrolling.
7. Confirm deploy with `npx vercel --prod --yes`.

## Known Note

Vercel may show a bundle-size warning after build. This is not blocking, but future improvement can split blog/search routes with lazy loading.
