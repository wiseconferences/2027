# WISE 2027 Website

Website of the 28th International Conference on Web Information Systems Engineering (WISE 2027),
1–5 November 2027, Hangzhou, China.

A plain static site (HTML + CSS + one small JavaScript file) hosted on GitHub Pages.
No build step: open `index.html` in a browser to preview.

## Structure

| File / folder | Purpose |
|---|---|
| `index.html` | Home |
| `call-for-papers.html` | Call for Papers |
| `committees.html` | Organising Committee |
| `menu.js` | Menu, footer, contact e-mail, countdown and **important dates**, shared by all pages |
| `style.css` | Shared styles (colours at the top) |
| `home.css` | Extra styles for the home page only |
| `images/`, `fonts/` | Banner photo, sharing image, favicon, Lato font (SIL OFL) |
| `sitemap.xml` | For search engines |
| `_config.yml` | GitHub Pages settings (keeps this README off the website) |

## Common updates

- **Important dates:** edit `SITE.dates` in `menu.js` — the ONLY place. They appear on Home
  (timeline and "Paper Submission" card) and Call for Papers.
- **Contact e-mail:** set `SITE.email` in `menu.js`. The footer shows a Contact column only when it is set.
- **Show or hide a page in the menu:** set `show: true` / `false` in `menu.js`.
- **News:** add a new `<li>` at the top of the News timeline in `index.html`.
- **Committee:** roles are listed in the order of the official committee list, one card per role. To add a member, add `<li><span class="name">Name</span><span class="aff">Affiliation, Country</span></li>` in `committees.html`.
- **Add a page:** copy `committees.html` (photo header + one content area), replace its `<title>`, `og:` tags,
  heading and content, then add one line to `MENU` in `menu.js` and one `<url>` to `sitemap.xml`.
- **After changing CSS/JS:** raise the `?v=` number in all `<link>`/`<script>` tags so browsers load the new version.
- **Sharing preview:** `images/og-image.jpg` (1200 × 630) is shown when the link is shared.
  The page titles and descriptions for sharing are the `og:` tags in each page's `<head>`.
- **Banner:** `images/banner.jpg` is "West Lake Panorama at Dusk" by Yinweichen
  ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:West_Lake_Panorama_at_Dusk.jpg)),
  licensed CC BY-SA 4.0. Keep the photo credit in the footer (`menu.js`)
  as long as this photo is used (the sharing image uses it too).

## Publishing

The site is published at **https://www.wise-conferences.org/2027/**: it is the `2027` repository of the
WISE GitHub account, and GitHub Pages serves it under the domain of that account's main site.
Do **not** add a `CNAME` file here: the domain is set in the main site's repository.
All links between pages are relative, so the site works in the `/2027/` folder; only the `og:`/canonical
tags, the JSON-LD on Home and `sitemap.xml` contain the full address.

Push to the branch set in Settings → Pages; the site updates within a few minutes.
