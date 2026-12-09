# TODO for the owner

Everything below is missing, assumed or waiting for you. Nothing on the pages was invented; where a fact was missing the copy stays general.

## Urgent before going public
- **Legal links lead nowhere yet.** Footer, forms and the Contact page link to `https://exzellentgruppe.de/impressum` and `/datenschutz`. On 2026-12-09 that domain did not answer at all. The site has no legal pages of its own (as agreed), so those two pages must be live before zellingo.com is promoted. Company details (representative, HRB, VAT ID) are still missing there too.
- **Web3Forms access key.** Put it in `src/data/site.json` (`web3formsKey`). Until then **both forms** (the wish form on the Labs page and the Contact form) send nothing and say so to the visitor. Also decide which inbox receives the messages.
- **Privacy text for the forms.** The privacy page must name Web3Forms as processor before the forms go live.

## Facts and copy to confirm or supply
- **Sprachwerk levels: A1 to C1 or A1 to C2?** The brief says A1 to C1, so every page says A1 to C1. The live site sprachwerk.exzellent.co says A1 to C2. If C2 is right, add it to `levels` in `src/data/labs.json` and `src/data/languages.json`.
- **Lab descriptions.** The one-line descriptions in `src/data/labs.json` are written from the brief only. Please check the wording, especially "ausgerichtet auf die telc-Prüfung" / "built around the telc exam".
- **Sprachwerk.** No prices, start dates, group sizes or results are shown. "Teilstufe / sub-level" is used without an example (such as A1.1): confirm the term.
- **Sprach Café.** Shown: free, 17:00 to 19:00, Berlin at Café Madame, Cottbus at Cosmix (from the brief). Two more things are taken from the live site sprachcafe.exzellent.co and not from the brief: that the café is for **German**, and that **every level is welcome** (Languages page, `src/data/languages.json`). Please confirm both. Still missing: weekdays or dates, street addresses, whether registration is needed. Also confirm the spelling "Sprach Café" (the live site writes both).
- **Lab addresses.** Buttons link to `sprachwerk.exzellent.co` and `sprachcafe.exzellent.co`. The Placement test page links to `sprachwerk.exzellent.co/placement` and the Play page to `sprachwerk.exzellent.co/spiele` (both answered on 2026-12-09). Change `url`, `urlLabel`, `placementUrl` and `gamesUrl` in `labs.json` when the labs move to `sprachwerk.zellingo.com` and `cafe.zellingo.com`.
- **The eight words** (`src/data/words.json`): Haus, घर (ghar), 家 (jiā), بيت (bayt), дім (dim), 집 (jip), ቤት (bet), ev. Please have native speakers confirm each word and its romanisation. After any change run `npm run fonts`.
- **Future labs and languages.** `src/data/languages.json` has no planned offers, so the Languages page shows "nothing announced yet" and a wish link. Add an offer with `"status": "planned"` only once it is decided.

## Content written by Claude that a teacher should read once
- **Placement test** (`src/data/placement.json`): 12 gap sentences, three each for A1, A2, B1 and B2. A level counts as reached with 2 of 3 right; the suggested starting level is the first level not reached. The sentences were written so that only one option is correct German, but no teacher has checked them, and the level labels are my judgement. The page says clearly that it is a quick orientation and not an official test.
- **Der/die/das game** (`src/data/nouns.json`): 45 nouns chosen because their gender does not vary (no Joghurt, Butter, Laptop and the like). English glosses are mine.
- **Journal** (`src/content/journal/`): two posts in German and English, "Der, die, das: drei Regeln, die fast immer stimmen" and "Dein erster Abend im Sprach Café: sechs Tipps". The café post uses only the facts from the brief; the tips are general advice, not a description of how your evenings run. No author is named and the dates are the days they were written (8 and 9 December 2026). Add a post by adding a Markdown file per language with the same `key`.
- **Teachers** (`src/data/teachers.json`): empty on purpose. The page says that teachers appear only with their consent. The file explains how to add someone; only entries with `"consent": true` are shown.
- **Contact page.** No email address, phone number or postal address is shown, because none was given for Zellingo. Add them if you want them public.

## Things only you can provide
- **Logo.** There is no Zellingo logo file, so the header uses the name set in Bricolage Grotesque and the favicon is a simple yellow Z on violet.
- **Share image.** `public/og.png` (1200 × 630) is a designed placeholder: the yellow word "Haus" on violet with the German claim. It is used for both languages. Replace the file to change it.
- **Domain.** `astro.config.mjs` still points to `exzellent.github.io`. When zellingo.com is connected: set `site` to `https://zellingo.com`, remove `PAGES_BASE` from `.github/workflows/deploy.yml` and add `public/CNAME`. Canonical links, the sitemap and `robots.txt` all follow those two settings. Until then `robots.txt` has no effect, because search engines only read it at the root of a host and the site sits in `/zellingo/`.
- **Search Console.** After the domain is live, submit `https://zellingo.com/sitemap-index.xml`.

## Decisions I made that you may want to change
- German addresses: `/labore/`, `/sprachen/`, `/einstufungstest/`, `/spielen/`, `/lehrkraefte/`, `/journal/`, `/kontakt/`. English: `/en/labs/`, `/en/languages/`, `/en/placement-test/`, `/en/play/`, `/en/teachers/`, `/en/journal/`, `/en/contact/`.
- The site speaks to visitors with "du", like the Sprach Café site.
- The "Welches Labor? / Which lab?" chooser on the home page (idea from the Opus entry) replaced the earlier "Was hast du vor?" list. It has five sentences; two of them lead inside the site (placement test, wish form).
- The placement test stores nothing. The game stores only the streak and best score, in the visitor's browser (`localStorage`), and says so.
- Fonts: the local workaround `src/styles/fonts.css` is gone. The pages now load the `@fontsource-variable` styles directly, which match the corrected names in `src/family/`. The Noto script subsets are unchanged.
- New dependency: `@astrojs/sitemap`. Dev-only as before: `subset-font` and six `@fontsource-variable/noto-*` packages for `npm run fonts`.

## Not verified
- Lighthouse scores (performance 90+ on mobile) were not measured.
- Checked only in headless Chrome at 375 and 1440 px wide, with and without reduced motion: no sideways scrolling, no console errors, no running animation under reduced motion, every internal link resolves under both `/` and `/zellingo/`. Not checked on real phones, Safari or Firefox.
- Screen-reader behaviour was built to the rules (labels, live regions, focus moves to the result) but not tested with a screen reader. Colour contrast was not measured with a tool.
- A real Web3Forms submission (needs the key).
- How the share image looks in WhatsApp, LinkedIn and others (needs the public address).
