# Ilyasse's First Birthday

A French-language birthday website celebrating Ilyasse's first birthday. This folder contains the built, static website and its original 12 photographs.

## Project contents

- `index.html` — page entry point and metadata
- `assets/` — bundled JavaScript, CSS, and web fonts
- `images/ilyasse/` — the 12 gallery photographs (`photo-01.jpg` through `photo-12.jpg`)
- `og.png` and `favicon.svg` — sharing image and site icon

This ZIP contains the production build, not the original framework source or a `package.json`. No project dependencies need to be installed to host it, and there is no npm build command. Serve the project root with a static web server; in VS Code, the Live Server extension is one option.

## Deploy with GitHub Pages

1. Push the contents of this folder to the repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/(root)`.
4. Save the settings. GitHub Pages will publish the site at `https://taoufiqm600.github.io/ilyasse-birthday/` after its deployment finishes.

The page's `robots` metadata asks search engines not to index the family photos. The repository and any deployed site are still publicly accessible.

## Replacing a photograph

Replace a JPG in `images/ilyasse/` while keeping its exact lowercase filename (`photo-01.jpg` … `photo-12.jpg`). The gallery references these paths directly.
