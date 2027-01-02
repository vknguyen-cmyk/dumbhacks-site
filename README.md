# DumbHacks

Website for DumbHacks, a free 24-hour hackathon in Ho Chi Minh City for building stupid things no one needs. Built with [Astro](https://astro.build), in Vietnamese (`/`, the default) and English (`/en/`). Old `/vi/` links redirect to `/`.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/ locally
```

`dist/` is plain static files, so it can be hosted anywhere (Vercel, Netlify, GitHub Pages).

## Deploy

The site is hosted on GitHub Pages at https://dumbhacks.org. Every push to `main` builds it and publishes `dist/` (see `.github/workflows/deploy.yml`). Repo **Settings > Pages**: Source is **GitHub Actions**, custom domain is `dumbhacks.org`. `public/CNAME` keeps the domain in each build.

Write root-relative paths with `withBase()` from `src/i18n/t.ts`, for example `src={withBase('/logo.svg')}`, so they keep working if the site is ever served under a subpath.

## Where to edit things

| What | File |
| --- | --- |
| **Registration form link** (every Apply button), email, social links | `src/config.ts` |
| Open or close applications (greys out every Apply button) | `applicationsOpen` in `src/config.ts` |
| Event start (countdown) | `eventStart` in `src/config.ts`, and the written date in `hero.eventStart` in both JSON files |
| "Applications closed" message | `hero.applicationsClosed` in both JSON files |
| All text, English | `src/i18n/en.json` |
| All text, Vietnamese | `src/i18n/vi.json` |
| Scroll story (the "Why DumbHacks?" part) | `story.beats` in both JSON files |
| Sponsor logos | `sponsors` list at the top of `src/components/Sponsors.astro`, logo files in `public/sponsors/` |
| Colours, fonts, borders | `src/styles/global.css` |
| Real domain (for share links) | `site` in `astro.config.mjs` |

Both JSON files have the same keys. Change one, change the other.

### The scroll story

Each beat in `story.beats` is one screen: a big `word` and a short `text`. While the reader scrolls through the section the screen stays still and the beats replace each other, with the background cycling black, white, yellow, blue. Add or remove beats freely; the section's length follows the number of beats. The last beat always ends with an Apply button. Readers who turn on "reduce motion" get the beats as a plain list.

## Still to fill in

Everything marked TBA / "Sẽ công bố" or "Placeholder" / "Nội dung tạm":

- Devpost link (the rules mention Devpost)
- TikTok link (`socials` in `src/config.ts`)
- TRIVITEC's website link, if the logo should link somewhere (`src/components/Sponsors.astro`)

## Design

Colours: yellow `#FFF100`, blue `#1A9CFF`, black `#000000`, white `#FFFFFF`, gray `#D9D9D9`.

Fonts: **Bungee** for headings (capitals only, chosen to match the blocky logo) and **Chakra Petch** for body text, both self-hosted from the `@fontsource` packages with their Vietnamese character sets, and both under the SIL Open Font License.

The logo is `public/dh.svg`; `public/logo.svg` is the same drawing cropped to the lettering, which the site uses.
