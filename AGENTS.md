# subhashjha.in — Project Guide for Claude

## ⚠️ Never push without explicit permission

**This rule overrides every other instruction in this file, including the numbered checklists below.**

- **Never run `git push` (or any command that pushes to a remote) unless the user has explicitly asked for it in the current request.**
- Phrases like "publish a new post", "add this post", "create an app", or "ship X" do **not** authorize a push. They authorize creating files and (at most) a local commit.
- The numbered "Commit and push" steps in the checklists below describe the *full* publishing flow for reference. They are **not** standing authorization to push. Stop after staging (or committing locally, if asked) and wait.
- If you are unsure whether a push is wanted, **ask first**. Default: don't push.
- The same rule applies to any other irreversible or remote-affecting action: force-pushes, tag pushes, branch deletions on the remote, deploys triggered manually, etc.

When the user is ready, they will say something explicit like "push it", "push to main", or "go ahead and push". Only then run the push command.

---

## Publishing a New Post

When the user asks to publish or add a new blog post, complete **all** of the following steps:

### 1. Create the post HTML file
Add the post content to `content/posts/{slug}.html` as an HTML fragment (no `<html>` or `<body>` tags — just the article body starting with `<div class="article-body">`).

#### Dark theme compatibility
The site supports light and dark themes. When writing post CSS (especially posts with custom `<style>` blocks), follow these rules:

- **Use CSS variables from the global theme** (`--ink`, `--ink-muted`, `--paper`, `--paper-warm`, `--paper-rule`, `--accent`) whenever possible. These auto-adapt to dark mode.
- **If you define custom scoped variables** (e.g. `--mypost-ink`, `--mypost-bg`), add corresponding dark-mode overrides in `src/app/globals.css` under the `[data-theme="dark"]` section.
- **Never use `--bg` or `--paper` as a text color** on dark/inverted cards. These variables get overridden to dark values in dark mode. If you need light text on a dark card, use a hardcoded light color like `#f0ebe0` or a dedicated variable (e.g. `--mypost-card-text`).
- **Avoid hardcoded `background: white` or `background: #fff`**. Use `var(--paper)` or `var(--paper-warm)` instead.
- **Test in both themes** before committing: toggle the theme via the nav button and visually verify text contrast, card backgrounds, code blocks, and inverted sections in dark mode.
#### Punctuation style — avoid em-dashes
When writing prose for posts, **do not default to em-dashes (`—`)**. They read as AI-generated and clutter the rhythm. Prefer, in this order:
- **Commas** for light pauses and asides (`The algorithm was weak, and you'd stop after ten minutes.`)
- **Parentheses** for genuine asides or clarifications (`The replacements (thinner, flatter) don't quite nourish.`)
- **Periods** — just split the sentence in two.
- **Conjunctions** (`and`, `but`, `so`, `because`) to connect clauses naturally.

Em-dashes are fine sparingly (roughly one per post, max) for a deliberate dramatic break. If a draft has more than one or two, rewrite them.

### 2. Update the manifest
Add a new entry to `content/posts/manifest.json`:
```json
{
  "slug": "your-post-slug",
  "title": "Post Title",
  "description": "One or two sentence summary shown on `/blog` and in the RSS feed.",
  "date": "YYYY-MM-DD",
  "readTime": "~X min read",
  "category": "Category Name",
  "tags": ["Tag Name"]
}
```
The manifest drives everything: the writing corner on the home page (latest 5), the `/blog` index, the RSS feed, and post page rendering.

#### Tags — always assign one (auto-classify if the user didn't say)
Tags power the tag-filter chips on `/blog` (`src/app/blog/page.tsx` reads `getAllTags()` and filters on `?tag=`). The tag vocabulary is a **fixed, closed set** — do not invent new tags. Pick the single best-fitting one. The chip display order is defined by `TAG_ORDER` in `src/lib/posts.ts`; keep this table in sync with it:

| Tag | Use for |
|-----|---------|
| `Algorithms & DS` | Data structures, algorithmic techniques, complexity, language/memory internals (e.g. copy-on-write, tries, C++ object layout). |
| `System Design` | Distributed systems, architecture, scaling, serving infrastructure, data/product modelling (e.g. autosuggest, annotation models). |
| `Deep Learning & Maths` | ML, neural nets, diffusion, probability, the math behind models. |
| `Work & Life` | Career, engineering culture, productivity, personal essays, industry commentary. |
| `Others` | Anything that doesn't clearly fit the above — tooling, macOS/Raycast, strategy, AI commentary, misc. |

Rules:
- **Every post gets exactly one tag** from this set. Use a single-element array (`"tags": ["Others"]`).
- **If the user provides a tag, use it** — but if it isn't one of the five above, map it to the closest one (or `Others`) rather than adding a new tag to the vocabulary.
- **If the user did NOT provide a tag, auto-assign one** by classifying the post's topic against the table above. When genuinely torn between two, prefer the more specific one; fall back to `Others` only when nothing else fits.
- To add a brand-new tag to the vocabulary (rare), the user must ask explicitly. Adding a new tag makes a new filter chip appear automatically — no code change needed.

### 3. Add any images
Place post images in `public/images/posts/`. Reference them in the HTML as `/images/posts/filename.png`.

#### OG / meta images — always compress before adding
When adding an `image` field to the manifest for social share previews, **always compress the image first**:
```bash
sips -s format jpeg -s formatOptions 85 -Z 1200 input.png --out output.jpg
```
- Target format: **JPEG**, quality **85**, max dimension **1200px**
- Target size: under **400 KB** (original photos are often 2–5 MB — always check with `ls -lh`)
- Use the `.jpg` extension in the manifest `image` field
- Delete the original uncompressed file after converting

### 4. Preview locally and let the user look — ALWAYS do this first
**Before committing or pushing anything, start the local dev server and hand the user the URL to review.** This is mandatory for every new post (and any post/manifest change). Do not skip it, and do not commit "to be efficient" before the user has had a chance to look.

```bash
npm run dev   # http://localhost:3000
```
- Start it in the background so the session stays interactive, and confirm it reached "Ready".
- Give the user the exact links to check: the home page (`http://localhost:3000/`) and the new post (`http://localhost:3000/blog/{slug}`).
- **Then stop and wait.** Let the user review in their browser and tell you it looks good (or request changes). Do not move on to commit/push on your own.
- Leave the server running while they review; only stop it (`lsof -ti:3000 | xargs kill`) when the user is done or asks you to.

### 5. Commit locally — do NOT push
Once the user has reviewed locally and is happy, stage and commit the new files locally:
```bash
git add content/posts/{slug}.html content/posts/manifest.json public/images/posts/{slug}-og.jpg
git commit -m "Add post: {title}"
```
**Stop here.** Do not push. Report the commit to the user and wait for explicit instruction to push.

### 6. Push (only when the user explicitly asks)
When, and only when, the user explicitly says to push, run:
```bash
git push git@github-personal:jhasubhash/subhashjha.in.git main
```

### 7. What happens automatically after push
- **Vercel** picks up the push and deploys the site

---

## Listing an App

The Apps corner on the home page (first 5) and the `/apps` page are driven by `content/apps.json`, in order. To add one, append an entry:
```json
{
  "name": "AppName",
  "tagline": "One short sentence.",
  "description": "Two sentences at most, shown on /apps.",
  "platforms": "Mac, iPhone",
  "stack": "Swift 6, SwiftUI",
  "url": "https://www.onesyntax.in/appname",
  "source": "https://github.com/... (optional)",
  "image": "/images/apps/appname.jpg (optional, 1381x861 JPEG)",
  "install": "brew install ... (optional)",
  "draft": true
}
```
`"draft": true` hides an app. Remove it to publish.

## Creating a New App

When the user asks to create an app or interactive demo, follow this structure:

### 1. Create the app folder
Add a self-contained folder under `public/apps/{app-name}/`:
```
public/apps/{app-name}/
  index.html   ← full HTML document (includes <html>, <head>, <body>)
  style.css    ← app styles (separate file, not inline)
  script.js    ← app logic (separate file, not inline)
```
Keep all assets relative (e.g. `<link rel="stylesheet" href="style.css">`). Do not reference `/apps/...` absolute paths inside the app — relative paths work for both direct access and iframe embedding.

### 2. Access URL
The app is accessible at `subhashjha.in/apps/{app-name}/` — no Next.js route needed, served as static files via the rewrite in `next.config.ts`.

### 3. Embedding in a blog post
To embed the app inside a post, import and use the `AppEmbed` component in the post's HTML or in the blog page. In an HTML post fragment, add:
```html
<!-- AppEmbed: app-name | Title of the app | height=500 -->
```
Or if wiring it directly in a TSX page:
```tsx
import AppEmbed from "@/components/AppEmbed";
<AppEmbed appName="app-name" title="Title" height={500} />
```

### 4. Commit locally — do NOT push
Stage and commit the new `public/apps/{app-name}/` folder (plus any post HTML changes) locally. **Stop there and wait for the user to explicitly ask for a push.** See the global "Never push without explicit permission" rule at the top of this file.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind v4 + custom CSS. `src/app/globals.css` holds the colour tokens and everything for blog posts; `src/app/site.css` holds the rest (nav, home, apps, writing index, about, footer). The palette comes from the portrait: crimson T-shirt, ink, cream, charcoal editor.
- **Dark theme**: Toggle via `data-theme="dark"` on `<html>`. Persisted in `localStorage`, respects `prefers-color-scheme`. Toggle component: `src/components/ThemeToggle.tsx`. Dark overrides in `globals.css` under `[data-theme="dark"]` selectors.
- **Fonts**: Archivo (site, with its width axis for wide headings), Fraunces (post titles), Inter (post body, loaded in `src/app/blog/[slug]/layout.tsx`), JetBrains Mono (code)
- **Comments**: Giscus (GitHub Discussions) — theme follows `document.documentElement.dataset.theme`
- **Newsletter**: None currently — RSS feed at `/feed.xml` is ready for a future newsletter service
- **RSS feed**: `/feed.xml` — dynamic Next.js route, auto-reflects manifest on every request
- **Deployment**: Vercel (auto-deploys on push to `main`)
- **Git remote**: `git@github-personal:jhasubhash/subhashjha.in.git` (uses `id_ed25519_personal` SSH key for `jhasubhash` GitHub account)

## Key Files

| File | Purpose |
|------|---------|
| `content/posts/manifest.json` | Source of truth for all posts |
| `content/posts/{slug}.html` | Post HTML content fragments |
| `public/images/posts/` | Post images |
| `src/lib/posts.ts` | Reads manifest and HTML files |
| `src/app/page.tsx` | Home page: portrait filter lab, work, agents, apps corner, writing corner |
| `src/app/blog/page.tsx` | All posts, with tag filter |
| `src/app/apps/page.tsx` | All apps |
| `content/apps.json` | Source of truth for the apps |
| `src/lib/profile.ts` | Work history, patents, skills and social links (home + About) |
| `src/components/FilterPortrait.tsx` | The live image filters on the home page portrait |
| `src/lib/kernel.ts` | Parser/compiler for the filter expression language |
| `src/app/blog/[slug]/page.tsx` | Individual post page |
| `src/app/feed.xml/route.ts` | RSS feed route |
| `src/components/ThemeToggle.tsx` | Dark/light theme toggle button |
| `src/components/GiscusComments.tsx` | Comments widget |
| `public/apps/{app-name}/` | Self-contained HTML/CSS/JS apps, served at `/apps/{app-name}/` |
| `src/components/AppEmbed.tsx` | Iframe embed component for apps inside blog posts |
| `next.config.ts` | Rewrite rule for clean `/apps/{name}` URLs |
