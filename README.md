# DumbHacks

Landing page for DumbHacks, a 36-hour hackathon in Ho Chi Minh City for building stupid things no one needs.

It is a single `index.html` with no build step.

## Fonts

The page uses **Caslon Ionic** by Commercial Type (Light, Regular and Medium).

The font files are **not** in this repository. `fonts/` is listed in `.gitignore`, because font licenses do not allow posting the files publicly.

To preview the page locally, put these three files in `fonts/`:

- `CaslonIonic-Light-Trial.otf`
- `CaslonIonic-Regular-Trial.otf`
- `CaslonIonic-Medium-Trial.otf`

Before the site goes live, buy a Caslon Ionic **web license** from Commercial Type. Then replace the trial files with the licensed web fonts and update the `@font-face` paths in `index.html`. Without the font files, the page falls back to Georgia.

## Links to fill in

- **Apply** button: set its `href` to the application form URL.
- **About** link: currently points to `#about`, which doesn't exist yet.
