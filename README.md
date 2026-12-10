# Tasks.AI | pre-launch site

The pre-launch site for **Tasks.AI**. *Teach once. Automate forever.*

## Stack

Static site on **GitHub Pages** at the custom domain `tasks.ai`. `index.html` is a single hand-written page (Claude Design export "Draft 2 Website", with the SEO head added): hash-routed sections (`#home`, `#pricing`, `#company`, `#access`), and two real pages, `governance.html` and `sovereignty.html`, so they can be indexed, plain CSS and JavaScript, icons from `assets/icons.js` (the 36 icons the pages use, from lucide 0.460.0, ISC license; no third-party script is loaded). Fonts come from Google Fonts. `privacy.html` is the privacy policy in force, the only legal page on the site (the footer links to it); it is the older Design Components page and still uses `support.js`. Terms, refunds and subprocessors drafts from Draft 2 were left out until they are reviewed.

## Structure

```
index.html       the whole site (sections by address fragment)
privacy.html     the privacy policy in force      (Claude Design export + injected SEO head)
404.html         unknown address: noindex, sent to "/"
support.js       Design Components runtime, used by privacy.html only (generated; do not edit)
assets/          favicon.png, logo_full.png, logo_mark.png, og-cover-adoption.png, lucide.min.js
robots.txt  sitemap.xml  llms.txt  CNAME  .nojekyll   Pages + crawler essentials
```

Earlier versions are tags: `v0.4.1` (live, three-audience v5 landing), `v0.4.2` (same plus the Your Tasks.ai plan privacy update). Roll back with `git checkout v0.4.2`.

## Unknown addresses

GitHub Pages cannot send a 301. An address that does not exist is answered by `404.html` (status 404, `noindex`), which redirects to `/` at once, with a meta refresh as a fallback. Search engines therefore drop those addresses instead of treating them as moved.

## Hosting

Served by GitHub Pages from this org-root repo, on the custom domain **https://tasks.ai** (`CNAME`). The host appears in the canonical and Open Graph URLs of `index.html`, in `robots.txt`, `sitemap.xml`, `llms.txt` and the 404 page.

## Updating the content

Edit `index.html` directly. It was exported from the Claude Design file "Draft 2 Website" with the SEO head (title, description, canonical, Open Graph, Twitter, JSON-LD) added by hand; a re-export needs that head and the local `assets/lucide.min.js` script tag re-applied.

## Cache

GitHub Pages tells browsers to keep every file for 10 minutes, so a phone can show a new page with an old style sheet. The pages therefore load `assets/site.css`, `assets/icons.js` and `assets/site.js` with a version in the address (`?v=20261210d`): change that date in all four pages whenever one of those three files changes.

## Calls to action

"Book a demo" opens a form that builds a `mailto:contact@tasks.ai` message; nothing is stored. "Sign in" links to `https://app.tasks.ai`. The earlier lead form and its Google Apps Script backend are gone; `google-apps-script.gs` stays local and unpublished.

---
© 2026 Tasks.AI | All rights reserved.
