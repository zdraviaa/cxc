# Jordan Ellis — UX Portfolio

A bold, color-blocked UX portfolio site. Static HTML/CSS/JS — no build step, no dependencies.

## Structure
```
index.html            Home page (hero, marquee, work grid, about, contact)
work/index.html        All-projects page
work/aurora.html        Project detail pages
work/fieldnote.html
work/loopback.html
work/halo.html
css/style.css          All styles + design tokens (colors/fonts at the top)
js/main.js              Custom cursor + nav scroll-spy/progress
assets/                 Put real images here
```

## Customize
- **Your name/copy:** search each HTML file for "Jordan Ellis" and the placeholder paragraph text, replace with your own.
- **Colors:** edit the `:root` variables at the top of `css/style.css` (`--ink`, `--paper`, `--indigo`, `--lime`, `--coral`, `--sun`).
- **Real project images:** each project page has an inline `style="background-image:linear-gradient(...)"` placeholder on the hero and process panels — replace with `url('../assets/your-image.jpg')`. Same for the tile covers on the home and all-work pages.
- **Adding a 5th project:** copy one of the `work/*.html` files, update its content, then add a matching tile link in `index.html`'s work grid and in `work/index.html`.

## Run locally
No build tools needed. Open `index.html` directly, or serve it:
```
python3 -m http.server 8000
```
then visit `http://localhost:8000`.
