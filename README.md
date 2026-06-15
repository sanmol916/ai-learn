# AI for Video Creators — Slide Deck

An interactive, browser-based slide presentation for teaching AI from beginner level
through to video content generation (text-to-image, image-to-video, and Higgsfield).

It is a static website — just HTML, CSS, and JavaScript, no build step required.

## Files

- `index.html` — all 25 slides
- `styles.css` — presentation theme and layout
- `script.js` — navigation, overview grid, keyboard/touch controls

## Run locally

Open `index.html` directly in a browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Controls

- `→` / `Space` — next slide
- `←` — previous slide
- `O` — slide overview grid
- `F` — fullscreen
- `Home` / `End` — jump to first / last slide
- Swipe or scroll also work

## Deploy for free

### Option A — GitHub Pages (recommended, this repo)

1. Push these files to the `main` branch (already done).
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)**, then **Save**.
5. Wait ~1 minute. Your site will be live at:
   `https://sanmol916.github.io/ai-learn/`

### Option B — Netlify

1. Go to https://app.netlify.com → **Add new site → Import an existing project**.
2. Connect GitHub and pick the `ai-learn` repo.
3. Leave build command empty and publish directory as `/` (it's a static site).
4. Deploy — you get a free `*.netlify.app` URL.

### Option C — Vercel

1. Go to https://vercel.com/new and import the `ai-learn` repo.
2. Framework preset: **Other** (no build step).
3. Deploy — you get a free `*.vercel.app` URL.

### Option D — Cloudflare Pages

1. Go to Cloudflare Pages → **Create a project** → connect the repo.
2. No build command; output directory `/`.
3. Deploy to a free `*.pages.dev` URL.
