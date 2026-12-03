# Ilyasse's First Birthday

A French-language birthday website celebrating Ilyasse's first birthday. This folder contains the built, static website, all 12 original photographs, and five new family photographs.

## Project contents

- `index.html` — page entry point and metadata
- `assets/` — bundled JavaScript, CSS, and web fonts
- `images/ilyasse/` — all 17 gallery photographs, including the original 12
- `og.png` and `favicon.svg` — sharing image and site icon
- `public/audio/` — instructions for an optional licensed MP3 lullaby

The floating music player is opt-in. It plays an original, gentle music-box
melody synthesized in the browser, with Play/Pause and Mute controls. No
recording, external service, or copyrighted commercial music is required.
If you prefer a properly licensed instrumental track, follow the instructions
in [`public/audio/README.txt`](./public/audio/README.txt) to add
`public/audio/baby-lullaby.mp3` and enable it in the player configuration.

This ZIP contains the production build, not the original framework source or a `package.json`. No project dependencies need to be installed to host it, and there is no npm build command. Serve the project root with a static web server; in VS Code, the Live Server extension is one option.

## Deploy with Vercel

The root `vercel.json` explicitly selects the repository root as the static
output directory. This is important because `public/` only contains optional
audio instructions; the website's `index.html`, assets, and photos are at the
repository root. Connect the repository to Vercel and deploy the `main`
branch without adding a build or install command.

## Deploy with GitHub Pages

1. Push the contents of this folder to the repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/(root)`.
4. Save the settings. GitHub Pages will publish the site at `https://taoufiqm600.github.io/ilyasse-birthday/` after its deployment finishes.

The page's `robots` metadata asks search engines not to index the family photos. The repository and any deployed site are still publicly accessible.

## Replacing a photograph

The original `photo-01.jpg` through `photo-12.jpg` are unchanged. The five
additional attachments are `photo-13.jpg` through `photo-15.jpg`,
`photo-16.png`, and `photo-17.jpg`. Keep these names and paths when replacing
or adding the photographs; the gallery and lightbox use them directly.
