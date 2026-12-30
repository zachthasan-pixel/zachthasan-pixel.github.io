# Dr. Zahir Hasan author website

Source of https://drzahirhasan.com. Plain HTML on GitHub Pages. This repo is public and every file in it can be opened on the live site, so keep private notes out.

## Before you push

- A push to `main` goes live. Do changes on a branch and open a pull request.
- A nightly job (`.github/workflows/sync-catalog.yml`, 03:17 Tokyo time) copies the catalogue, rebuilds the pages and commits to `main`. Pull before starting work.

## Commands

    node scripts/build-site.mjs      # rebuild pages; no install needed
    python3 scripts/make-thumbs.py   # small covers; needs Pillow

After a rebuild with no other changes, only `sitemap.xml` should differ. Anything else means a generated page was edited by hand.

## Generated pages: change the script, not the HTML

`scripts/build-site.mjs` overwrites all of these:

- `index.html`, `about.html`, `contact.html`, `404.html`, `sitemap.xml`
- `fiction.html`, `childrens-books.html`, `political-science.html`, `education.html`
- everything in `books/`, the built pages in `series/`, and the pages in `arcade/`

## Edited by hand

- `apps.html`, `whispering-realms.html`, `elk-kingdom.html`: only the header and footer are refreshed by the script
- the game folders: `lootgoblin/`, `magneticchaos/`, `earthfall/`, `cinch/`, `lineburst/` and others
- `arcade/games.json`: the list the arcade pages are built from
- `css/site.css`: main stylesheet. `css/styles.css` is older and still used by some pages and games

## Do not

- Edit `catalog/catalog.json` here. It is replaced every night. Change it in `maple-and-pine-website`.
- Remove `CNAME` (the domain) or `google5e74cb54edff08bf.html` (Google site verification).
