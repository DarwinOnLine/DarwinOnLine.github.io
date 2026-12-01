# Darwin On Line - Personal Blog

A multilingual static blog powered by [Quarkdown](https://github.com/DarwinOnLine/quarkdown) and GitHub Pages.

## Languages

- **French** (`/fr`) — default
- **English** (`/en`)
- Auto-detection based on browser language

## Project Structure

```
/
├── index.html              # Main HTML shell
├── 404.html                # 404 fallback (same Quarkdown init)
├── init.js                 # Quarkdown configuration & custom renderHome
├── styles.css              # Site-specific styles (linked after the theme, not @imported)
├── build-og.js             # OG meta pages generator
├── build-rss.js            # RSS feed generator
├── server.py               # Custom dev server with 404 support
├── hooks/
│   └── pre-commit          # Git hook (builds OG pages & RSS feeds)
├── home-en.md              # English home page
├── home-fr.md              # French home page
├── projects.js             # Side projects grid renderer (infinite scroll, batches of 9)
├── pages/                  # Static pages: CV, side projects ({slug}-{lang}.md)
├── projects/
│   └── index.json          # Side projects data (shared by both languages)
├── src/                    # Quarkdown engine (copied from Quarkdown repo)
├── themes/
│   ├── default.css         # Quarkdown default theme
│   └── highlight-github-dark.css  # highlight.js theme (vendored, not CDN)
├── posts/
│   ├── en/
│   │   ├── index.json      # English articles index
│   │   └── *.md            # English articles
│   └── fr/
│       ├── index.json      # French articles index
│       └── *.md            # French articles
└── assets/
    └── images/
```

## Adding a New Article

### 1. Create the Markdown file

- **English**: `posts/en/my-new-article.md`
- **French**: `posts/fr/mon-nouvel-article.md`

### 2. Add to index

Edit `posts/{lang}/index.json`:

```json
{
  "slug": "my-new-article",
  "title": "My New Article",
  "date": "2026-02-04",
  "description": "Short description",
  "tags": ["Tech"],
  "i18nSlugs": { "fr": "mon-nouvel-article" }
}
```

The `i18nSlugs` field maps each translated language to its corresponding slug.

## Adding a Side Project

The `/projects` page lists the entries of `projects/index.json`, newest first (sorted on `date`),
9 at a time: the next 9 load when the reader scrolls to the bottom of the grid.

1. Screenshot the project **in action** (a menu or loading screen makes a weak thumbnail), then
   convert it to an 800x500 WebP in `assets/images/projects/`. Any 16:10 capture works, e.g. with
   the Chromium that Playwright caches:

```bash
~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome --headless=new --hide-scrollbars \
  --window-size=1280,800 --virtual-time-budget=8000 --screenshot=shot.png https://my-project.vercel.app/
magick shot.png -resize 800x500 -quality 82 -define webp:method=6 assets/images/projects/my-project.webp
```

2. Add an entry to `projects/index.json`:

```json
{
  "slug": "my-project",
  "name": "My Project",
  "date": "2026-12",
  "url": "https://my-project.vercel.app",
  "image": "assets/images/projects/my-project.webp",
  "stack": ["React", "TypeScript"],
  "description": {
    "fr": "Texte français (espaces insécables   avant : ; ! ? et dans « »)",
    "en": "English text"
  }
}
```

Static pages skip Quarkdown's automatic French spacing (it only runs on posts), so write the
no-break spaces yourself in the `fr` text.

## Local Development

**Recommended:** Have [Node.js](https://nodejs.org/) installed.

```bash
# Start the dev server (default: port 8080)
npx http-server

# Or specify a custom port
npx http-server -p 3000
```

**Alternative (Python):** If you can't or don't want to install Node.js:

```bash
# Start the dev server (default: port 8000)
python3 server.py

# Or specify a custom port
python3 server.py 3000
```

## Git Hooks

Hooks are stored in `hooks/` and need to be enabled after cloning:

```bash
git config core.hooksPath hooks
```

The pre-commit hook automatically rebuilds OG pages and RSS feeds before each commit.

## OG Meta Pages

OG pages are rebuilt automatically on each commit via a pre-commit hook.

To rebuild manually:

```bash
node build-og.js
```

## RSS Feeds

RSS feeds are generated for each language:

- **French**: `/fr/feed.xml`
- **English**: `/en/feed.xml`

RSS feeds are rebuilt automatically on each commit via the pre-commit hook.

To rebuild manually:

```bash
node build-rss.js
```

## Analytics

Analytics are handled by Quarkdown's built-in provider-agnostic module. Page views are tracked automatically on every SPA route change.

Currently configured with **Umami** in `init.js`:

```javascript
analytics: {
    provider: 'umami',
    websiteId: 'c9b3d661-b931-412b-a358-cf555b2239ce',
},
```

### Switching Provider

Replace the `analytics` object in `init.js`. Examples:

```javascript
// Plausible
analytics: { provider: 'plausible', domain: 'darwinonline.github.io' },

// Fathom
analytics: { provider: 'fathom', siteId: 'YOUR_SITE_ID' },

// Google Analytics 4
analytics: { provider: 'gtag', measurementId: 'G-XXXXXXXXXX' },

// Custom
analytics: { provider: 'custom', trackPageView: (url) => { /* ... */ } },
```

See the [Quarkdown documentation](https://github.com/DarwinOnLine/quarkdown#analytics) for full details on supported providers.

## Customization

### Theme

Override CSS custom properties in `styles.css`:

```css
:root {
  --qd-accent: #ff3333;
  --qd-bg: #111;
  --qd-heading: #fff;
}
```

See `themes/default.css` for all available variables.

### Translations

Edit the `translations` object in `init.js`.

### Site-specific styles

`styles.css` holds the site-specific styles (home header, avatar, social links).
It is linked from `<head>` *after* `themes/default.css` rather than `@import`ing
it: a CSS `@import` is only discovered once the importing file has been parsed,
which serializes the requests instead of downloading them in parallel.

The same three stylesheets, the web-font `<link>`s and the `preconnect` hints
must stay in sync across four places, since they all describe the same page:
`index.html`, `404.html`, and the `stylesheets` / `preconnect` keys of
`build-og.js` (which generate the HTML actually served on deep URLs).

### Images

- **Inline images** (referenced from a post's Markdown) should be **WebP** —
  roughly 40-90% smaller than the equivalent JPEG/PNG.
- **OG images** (the `image` field in `posts/{lang}/index.json`) must stay
  **JPEG or PNG**: several social crawlers still handle WebP poorly. When the
  same picture is used both ways, keep the JPEG for OG and add a `.webp`
  sibling for the inline `<img>`.
- The OG image always needs that `.webp` sibling: the blog list shows it as the
  card background on hover (`--post-bg` in `_renderPostPreview`, styled in
  `styles.css`). It is only fetched on the first hover.
- Always set `width` and `height` on `<img>` so the browser can reserve the
  space before the file arrives.
- The first image of a post is the LCP candidate: leave it `loading="eager"`
  (Quarkdown also gives it `fetchpriority="high"`), everything else is
  lazy-loaded automatically.

```bash
# Convert one image (shrink-only above 1400px, quality 82)
magick in.jpg -resize '1400x1400>' -quality 82 -define webp:method=6 out.webp

# Animated GIF -> animated WebP (-coalesce rebuilds full frames from the deltas)
magick in.gif -coalesce -quality 60 -define webp:method=6 out.webp
```

## Deployment

1. Push to `main`
2. GitHub Pages serves from `main` / `root`
3. Live at `https://darwinonline.github.io`
