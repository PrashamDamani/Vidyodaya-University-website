# Vidyodaya University — Website

A complete, static, 22-page university website. No build step, no server required.

Live Demo Link: https://prashamdamani.github.io/Vidyodaya-University-website/ 

## How to view it
Open `index.html` in any browser — double-click it, or drag it into a browser
window. Every page links to every other page with plain relative paths, so it
also works perfectly if you upload the whole folder as-is to any static host
(Netlify, GitHub Pages, Vercel, an S3 bucket, or a plain Apache/Nginx server).

## What's inside
- `index.html` + 21 other pages — Home, About, Academics (hub + Undergraduate
  + Graduate detail pages), Admissions, Faculty, Campus Life, Hostels, Events,
  Experiential Learning, Gallery, Research, Testimonials, Alumni, Careers,
  Contact, FAQs, Student Portal, Staff Portal, Ask Vidyodaya (chatbot), 404.
- `assets/css/style.css` — the entire design system (one file, no framework).
- `assets/js/main.js` — all interactivity (nav, dropdowns, carousels, gallery
  filter + lightbox, accordions, tabs, form validation, careers search/filter/
  pagination, chatbot, scroll reveals, counters).
- `assets/img/` — every photo and graphic the site uses.

## Features (not just decoration)
- Responsive nav with dropdown menus (desktop hover/click + mobile slide-out)
- Hero image carousel + testimonial slider
- Filterable, lightboxed photo gallery
- Tabbed hostel directory and graduate admission tracks
- Searchable, filterable, paginated careers board
- Validated contact form + newsletter signup (client-side demo)
- Demo login flow for the student/staff portals
- A small rule-based chat assistant (widget on every page + a full page)
- FAQ search + accordions
- Scroll-triggered animations and animated counters

## Notes for whoever deploys this
- Forms, logins and the chatbot are front-end demos — wire them to a real
  backend (or a form service like Formspree/Netlify Forms) before going live.
- Fonts load from Google Fonts by CDN link in each page's `<head>`; swap for
  self-hosted fonts if you need to work fully offline.
- The map on the Contact page embeds OpenStreetMap; swap the iframe `src` for
  your preferred maps provider if you have one.
- All branding (name "Vidyodaya University", logo, colours) is original to
  this build, so there's nothing to swap out for trademark reasons before you
  publish it.

Made with ❤ by Prasham Damani
