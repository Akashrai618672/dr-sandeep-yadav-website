# Tech stack (current prototype)

| Layer | Technology | File |
|---|---|---|
| Structure | HTML5 (semantic, SEO meta tags) | `index.html` |
| Styling | CSS3: custom properties, Grid, Flexbox, keyframes, media queries | `css/style.css` |
| Booking form | Vanilla JavaScript (validation, no-Sunday rule, WhatsApp message) | `js/booking.js` |
| Blog content | JavaScript data array | `js/blog-data.js` |
| Blog UI | Vanilla JavaScript (cards, reader modal) | `js/blog.js` |
| Animations | IntersectionObserver, requestAnimationFrame counters | `js/animations.js` |
| Fonts | Google Fonts: Playfair Display, Inter | `index.html` |
| Icons | Inline SVG | `index.html` |
| Images | JPG doctor photo, SVG favicon | `assets/images/` |
| Integrations | WhatsApp (wa.me), tel: links | `js/booking.js`, `index.html` |

## Planned production stack
Next.js + Tailwind CSS, Node.js + Express + Prisma, PostgreSQL, Redis, SMS/WhatsApp provider. See `BACKEND_PLAN.md`.
