# Martin Tägtström — Portfolio

Static portfolio site. Plain HTML, CSS and JS, no build step.

## Structure

- `index.html` — intro, work, toolbox teaser, references, contact
- `about.html` — bio, pillars, experience
- `toolbox.html` — methods and tools
- `work/*.html` — one page per case study
- `assets/css/style.css` — design tokens and layout
- `assets/js/main.js` — mobile menu, image lightbox, scroll reveal
- `assets/img/<project>/NN.jpg` — case study images (1920×1080)

## Run locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Images

Each slide is exported from Figma at 2x and saved twice:
`assets/img/<project>/NN.jpg` (1920×1080) and `NN@2x.jpg` (3840×2160).
Browsers pick the right size via `srcset`; the lightbox opens the @2x file.
To update a slide, replace both files with the same names.
If an image is not 16:9, update its `width` and `height` attributes in the HTML.

## Password

Every page shows a password screen until the visitor enters the password
(stored in the browser after that). Share a direct link that skips the screen:
`https://<your-site>/?key=martin-design`

To change the password, replace `HASH` in `assets/js/gate.js` with the output of:

```bash
printf '%s' 'new-password' | shasum -a 256
```

This only keeps casual visitors out. Anyone who knows the image URLs or reads
the page source can still see the content. Search engines are asked not to
index the site (`robots.txt` and a `noindex` tag).

## Publish on GitHub Pages

1. Create a repository on GitHub and push this folder to the `main` branch.
2. In the repository: Settings → Pages → Source: "Deploy from a branch",
   Branch: `main`, folder `/ (root)`.
3. The site is served at `https://<username>.github.io/<repo>/`
   (or at `https://<username>.github.io/` if the repo is named `<username>.github.io`).

All links are relative, so the site works on either URL.
