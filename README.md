# Anamika Nayak — Portfolio

A responsive, single-page portfolio with a photographic coffee introduction, an animated spill reveal, selected projects, product approach, tool stack, certifications, and direct contact links.

## Open it

Open `dist/index.html` in a current browser. No installation, API key, backend, or build step is required.

For a local HTTP preview, run this from the project folder:

```sh
python3 -m http.server 8080 --directory dist
```

Then open `http://localhost:8080`. The complete page can be deployed by uploading the contents of `dist/` to any static host. Nothing has been deployed for you.

## Files

- `dist/index.html` — semantic page content and native accessible dialogs.
- `dist/styles.css` — responsive layout, design tokens, typography, and motion.
- `dist/script.js` — coffee states, liquid animation, session memory, and focus handling.
- `dist/assets/anamika-nayak.webp` — optimized portrait used by the page.
- `dist/assets/anamika-nayak.png` — untouched supplied portrait.
- `dist/assets/coffee-cup.webp` — optimized transparent photographic coffee asset.
- `dist/assets/coffee-cup.png` — original generated coffee asset.
- `dist/assets/favicon.svg` — site monogram.
- `ASSETS.md` — asset provenance and optional external resources.

## Edit it

Edit text and links in `dist/index.html`. Colors, spacing, and typography are centralized at the beginning of `dist/styles.css`. Coffee timing and the canvas liquid animation are in `dist/script.js`.

There is no form submission or tracking. The Hire me and email links open the visitor’s mail application. The site stores one session-only flag, `anamika-portfolio-coffee-v1`, so the introduction is shown once per browser-tab session. Use “One more coffee?” in the footer to replay it. Browser storage restrictions do not prevent the site from working.

## Accessibility and motion

Native buttons support Enter and Space; native dialogs handle modal focus trapping. Escape and Skip intro dismiss the introduction at any stage. Focus is restored on dismissal. Both the intro and follow-up message have accessible names. All core actions are available without hover. Reduced-motion preferences bypass the animated spill, remove steam and entrance animations, and disable smooth scrolling.

The page uses a fluid grid and mobile breakpoints, with no required JavaScript libraries. The main content remains accessible when JavaScript is disabled; the introduction simply does not open.

## Case challenges and client work

The nine “View case study” links open an in-page PDF.js 5.6.205 canvas viewer with Previous/Next, keyboard arrows, fit, zoom, and fullscreen controls. PDF.js and its worker are bundled locally and load on first use. The original PDFs are rendered directly. The three PowerPoint presentations have separate PDF exports for browser display, retaining the slide layouts, typography and imagery. Original PPTX/PDF files are untouched and included. PowerPoint animations are not played by the PDF viewer. Case studies that have a working prototype (PhonePe, LinkedIn, Groww & Zerodha) show a “Try the prototype” link in the viewer toolbar; it is driven by `data-prototype-url` on the card’s “View case study” link. In the standalone `index.html` the three newest PDFs are not embedded; the viewer loads them from `dist/assets/case-studies/` on first click.

Document bytes are loaded by local scripts so the viewer also works when `dist/index.html` is opened directly from disk. No document service, upload, API key, or backend is required. The standalone preview HTML embeds the page assets, documents and viewer in one file.

Eight supplied client logos remain in their aligned white grid. No other portfolio layout, text, project cards, coffee interaction, experience or contact details were changed by the viewer update.

## Inside My Insights (blog section)

Routes: `/insights` (index), `/insights/<slug>` (one page per post), `/insights/rss.xml`, `/sitemap.xml` and `/robots.txt`. Posts are written in Markdown and turned into plain static HTML on your own computer. Vercel never builds anything: it serves the generated files exactly as it serves the rest of the site.

### Folders

- `inside-my-insights/posts/` holds one Markdown file per post, named `NN-slug.md`. This is the only place post text is edited.
- `inside-my-insights/build.mjs`, `lib.mjs` and `templates.mjs` are the generator (markdown-it, with a short allow-list of Markdown features).
- `inside-my-insights/check.mjs` is the checker.
- `inside-my-insights/more-from-me.json` holds the notes and videos shown below the posts on `/insights`.
- `inside-my-insights/IMAGE_TODO.md` is a generated list of each post's hero and supporting image briefs, and of the infographics in use.
- `insights/img/` holds one infographic PNG per post that has one (posts 11 to 20). Each is shown once, after the post's introduction, with its alt text. The checker fails on a file there that no post uses.
- `insights/insights.css` is the hand-written stylesheet for the section. It reuses the colours, fonts and type scale of `dist/styles.css`, and the checker fails on any colour or font that is not already there, and on any type size outside a short named list for long-form reading.
- Everything else in `insights/`, plus `sitemap.xml` and `robots.txt` at the root, is generated. Do not edit it by hand.

### Work on it

Needs Node.js (built with v24). From the project folder:

```sh
cd inside-my-insights
npm install            # once; installs markdown-it only, and node_modules is not committed
npm run build          # regenerates the pages, sitemap.xml, robots.txt, rss.xml and IMAGE_TODO.md
npm run check          # structure, text matches the Markdown, SEO tags, JSON-LD, links, brand rules
npm run check:strict   # the same, but a link to a post that does not exist is an error
node check.mjs --external   # also tries every external link and reports its status (never an error)
```

Commit the generated files together with the Markdown. `npm run check` fails when the committed HTML is out of date.

### Add a post

1. Copy a file in `inside-my-insights/posts/`, rename it `NN-slug.md`, then edit the front matter and the text. Front matter is `key: value` lines between two `---` lines, and every value is JSON (strings in double quotes, lists in square brackets). Required keys: `title`, `seoTitle`, `description`, `slug`, `order`, `author`, `primaryKeyword`, `keywords`, `searchIntent`, `schema`, `related` (exactly three slugs). Optional keys: `date` and `updated` (give both, or leave both out and the post shows no date anywhere: cards, byline, structured data, RSS, sitemap), `heroImageBrief` and `supportingImageBrief`, `note`, a short line shown at the end of the byline (posts 11 to 20 use it for how money was converted), and `infographic` with `infographicAlt` (give both): the name of a PNG in `insights/img/` and its alt text. The alt text must describe everything the image shows, because screen readers read only that. Keep each PNG under 300 KB.
2. Body: `##` for sections, `###` for FAQ questions under `## FAQ`, and a `## Sources` section. Supported Markdown is paragraphs, bullet and numbered lists, one kind of table, quotes (shown as a callout), bold, italic and links that start with `https://` or are `/insights/<slug>`. Anything else stops the build and names the file and line.
3. Run `npm run build` and `npm run check`, then commit.

### Vercel

- Do not add a `package.json`, `vercel.json` or `public/` folder at the repository root. The site is deployed with no framework and no build step, and the root is the output folder, so any of those would change how Vercel builds it. The generator's `package.json` sits inside `inside-my-insights/`, which Vercel ignores.
- `/insights` and `/insights/<slug>` work because Vercel serves `folder/index.html` for both `/folder` and `/folder/`. The pages therefore use root-absolute links such as `/dist/styles.css` and `/insights/insights.css`.
- Canonical URLs, the sitemap and the feed use the production domain set as `SITE` in `inside-my-insights/lib.mjs` (currently `https://anamikanayak.vercel.app`). Change it there and rebuild when a custom domain is added.
- This repository is public and the site is served from its root, so `inside-my-insights/posts/*.md` and `IMAGE_TODO.md` can be read by anyone who knows the address.

## Content provenance and verification limits

Career details, dates, email, and social links come from the supplied résumé. The Aha! certificate and selected-project links come from the supplied brief. Project cover designs are original editorial typography, not screenshots of the applications. No project performance results or unverified feature claims were added.

The requested project destinations were preserved exactly. Their live availability could not be verified in the build environment. In particular, the supplied Pipeline ScoreE URL uses `nayakanimikn-dot`, while the other repositories and résumé use `nayakanamikn-dot`; the provided project URL was retained rather than silently guessing a replacement.

JavaScript syntax, local asset references, unique IDs, and internal navigation targets were checked. Real-device and browser automation tests were not run. The standalone preview HTML uses the same page with documents and viewer assets embedded; it is not a deployment.

## Fonts and logo assets

Google Fonts provides DM Sans and Instrument Serif. The page has system-font fallbacks. The expanded tool stack contains 42 tools in six groups. Brand logos are bundled locally in `dist/assets/logos/`, with provenance in `sources.json`. The portrait, coffee, favicon, source, and interaction are local and require no external service.

SQL is a language rather than a single branded product, so it uses a plain text label. Brand marks for the other tools are included locally.

