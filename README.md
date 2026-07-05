# BadAssLighting

Marketing website for **BadAssLighting** — halo-designed LED light racks built for side-by-sides.

Static site: plain HTML, CSS, and JavaScript. No build step, no dependencies (Google Fonts loaded from CDN).

---

## Quick start

Double-click any of these in the project folder:

| File | What it does |
|------|--------------|
| `open-in-vscode.bat` | Opens this whole project in VS Code |
| `start-site.bat` | Opens the site in your default browser (quick look) |
| `serve.bat` | Runs a local server at `http://localhost:5500` (recommended preview) |

**Best experience:** in VS Code, install the recommended **Live Server** extension
(VS Code will prompt you), then right-click `index.html` → **Open with Live Server**.
It auto-reloads the page every time you save.

---

## Project structure

```
BadAssLighting/
├── index.html            # The whole single-page site
├── css/
│   └── styles.css        # All styling (dark/aggressive theme)
├── js/
│   └── main.js           # Nav menu, contact form, scroll animations
├── assets/               # Images (placeholder SVGs — swap these out)
│   ├── logo.svg
│   ├── favicon.svg
│   ├── hero.svg
│   └── gallery-1..4.svg
├── .vscode/              # VS Code recommendations/settings
├── open-in-vscode.bat
├── start-site.bat
├── serve.bat
└── README.md
```

---

## What to customize

Everything you need to change is marked with `TODO` in the code. Search the project
for `TODO` to jump straight to each spot.

### 1. Your email address (contact form)
The contact form opens the visitor's email app addressed to you.
Change the address in **two** places:
- `js/main.js` → `var CONTACT_EMAIL = "sales@badasslighting.com";`
- `index.html` → the `mailto:` and `tel:` links in the **Contact** section.

### 2. Text / copy
Open `index.html` and edit the headings and paragraphs directly. Main spots:
- **Hero** headline + tagline
- **Product** feature cards
- **Specs** table values (currently placeholder numbers)
- **Contact** info + social links

### 3. Images
Replace the placeholder SVGs in `assets/` with your real photos. Keep the same
file names (or update the `src="..."` paths in `index.html`):
- `logo.svg` → your logo (PNG/SVG both fine — if PNG, rename the reference)
- `hero.svg` → big hero background photo (a rig with the rack lit up works great)
- `gallery-1.svg` … `gallery-4.svg` → gallery photos

> Tip: for the hero, a wide landscape image (~1600×900) looks best.

### 4. Colors / branding
All colors live at the top of `css/styles.css` in the `:root` block:
```css
--accent:   #ff9500;   /* amber */
--accent-2: #ff5e00;   /* hot orange */
```
Change those two values to recolor the whole site.

---

## Deploy it (free options)

**Netlify (drag & drop — easiest):**
1. Go to https://app.netlify.com/drop
2. Drag the whole `BadAssLighting` folder onto the page.
3. Done — you get a live URL. Add a custom domain later in site settings.

**GitHub Pages:**
1. Create a repo and push this folder (git is already configured on your machine).
2. Repo **Settings → Pages** → Source: `main` branch, `/root`.
3. Your site publishes at `https://<username>.github.io/<repo>/`.

---

## Notes
- Fully responsive (phone, tablet, desktop) with a mobile hamburger menu.
- Respects "reduced motion" accessibility settings.
- No tracking, no cookies, no backend.
