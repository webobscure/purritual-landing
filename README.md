# PURRITUAL — game landing page

A small, static presentation site for the independent Godot game PURRITUAL.
It lives separately from the game code. The illustrated key art and emblem are
original SVG concept artwork, not screenshots of gameplay. The page has an
English/Russian switch and is usable in English without JavaScript.

## Preview

No build step, dependency installation, backend, or environment variables.

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. To preview at a GitHub Pages project subpath, serve
the parent directory and open `/purritual-site/`. All local asset paths are
relative and work both at a root domain and a project subpath.

## Publish on GitHub Pages

In the **separate landing-page repository**, choose Settings → Pages → Build and
deployment → Deploy from a branch → the default branch and `/ (root)`.
The `.nojekyll` marker allows static files to be served without processing.
A public repository on GitHub Free supports GitHub Pages; a private repo may
require an eligible paid plan. Do not change the game repository's visibility.
The public game repository and its Actions runs are linked directly; artifact
downloads require a GitHub sign-in, and development artifacts may expire.

Make the landing page public only when you intend to reveal the game's name,
description, and concept artwork. There is no tracker, signup, telemetry,
backend, embedded media, or external runtime dependency. Language preference
is saved only in the visitor's local browser storage.

## Source and assets

- `index.html`: content, accessible landmarks, metadata, actual game mechanics.
- `styles.css`: responsive visual design, keyboard focus and reduced-motion support.
- `site.js`: English/Russian content and accessible language toggle.
- `assets/mark.svg`, `assets/ritual-clearing.svg`: original vector emblem and concept illustration.
- `assets/cormorant-regular.woff`, `assets/cormorant-bold.woff`: Latin/Cyrillic subsets of Cormorant Garamond, under SIL Open Font License 1.1; see `assets/OFL.txt`.

Update the build information and controls if the game changes. Do not copy
private game assets, credentials, or internal project notes into this repo.
