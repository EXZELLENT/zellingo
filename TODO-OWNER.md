# TODO for the owner

Everything below is missing, assumed or waiting for you. Nothing on the pages was invented; where a fact was missing the copy stays general.

## Urgent before going public
- **Web3Forms access key.** Still the placeholder in `src/data/site.json` (`web3formsKey`). Both forms read only that field. While it is empty or still says PLACEHOLDER they do not send anything and tell the visitor so. Paste the real key there, and decide which inbox receives the messages. Do not put the key anywhere else.
- **zellingo.com is still locked.** The site is live at `https://zellingo.de` since 25 Dec 2026, and zellingo.app forwards there. zellingo.com does not load until the owner confirms the registrant email; then it can forward to zellingo.de.
- **Company details.** The Impressum on exzellentgruppe.de still has placeholders for legal form, address, representative, register, HRB, VAT ID and email (checked 2026-12-17 at `/impressum/` and `/en/legal-notice/`). The privacy pages point there and do not invent them. A lawyer has not reviewed the text; it is marked as a draft, same as the group notice.
- **Web3Forms contract details.** Provider, seat and the data-processing agreement are still `[folgt]` / `[to follow]` on the privacy pages, the same gap as on the group notice.

## Checked, no longer blocking the build
- **Legal URLs.** On 2026-12-17 these returned 200: `https://exzellentgruppe.de/impressum/`, `/datenschutz/`, `/en/legal-notice/`, `/en/privacy/`. Unslashed paths only 301 to those. `/en/impressum`, `/en/datenschutz`, `/privacy` and `/terms` returned 404, so the site does not link to them. The group privacy notice already names Web3Forms and says each company site has its own notice, so Zellingo’s notice is `/datenschutz/` and `/en/privacy/` and names Web3Forms as the form processor. Impressum stays on the group site, in the visitor’s language.

## Facts and copy to confirm or supply
- **Sprachwerk levels: A1 to C1 or A1 to C2?** The brief says A1 to C1, so every page says A1 to C1. The live site sprachwerk.exzellent.co says A1 to C2. If C2 is right, add it to `levels` in `src/data/labs.json` and `src/data/languages.json`.
- **Lab descriptions.** The one-line descriptions in `src/data/labs.json` are written from the brief only. Please check the wording, especially "ausgerichtet auf die telc-Prüfung" / "built around the telc exam".
- **Sprachwerk.** No prices, start dates, group sizes or results are shown. "Teilstufe / sub-level" is used without an example (such as A1.1): confirm the term.
- **Sprach Café.** Shown: free, 17:00 to 19:00, Berlin at Café Madame, Cottbus at Cosmix (from the brief). Two more things are taken from the live site sprachcafe.exzellent.co and not from the brief: that the café is for **German**, and that **every level is welcome** (Languages page, `src/data/languages.json`). Please confirm both. Still missing: weekdays or dates, street addresses, whether registration is needed. Also confirm the spelling "Sprach Café" (the live site writes both).
- **Lab addresses.** Buttons link to `sprachwerk.exzellent.co` and `sprachcafe.exzellent.co`. The Placement test page links to `sprachwerk.exzellent.co/placement` and the Play page to `sprachwerk.exzellent.co/spiele` (both answered on 2026-12-09). Change `url`, `urlLabel`, `placementUrl` and `gamesUrl` in `labs.json` when the labs move to `sprachwerk.zellingo.com` and `cafe.zellingo.com`.
- **The nine words** (`src/data/words.json`): Haus, house, घर (ghar), 家 (jiā), بيت (bayt), дім (dim), 집 (jip), ቤት (bet), ev. Please have native speakers confirm each word and its romanisation. After any change run `npm run fonts`.
- **The nine greetings** (`hello` in `src/data/words.json`): Hallo, Hello, नमस्ते, 你好, مرحبا, Привіт, 안녕, ሰላም, Merhaba. The raspberry Ö on the home page says them. Please have native speakers confirm them together with the nine words.
- **Future labs and languages.** On 26 Dec 2026 the owner chose 22 more languages. They are listed as planned, without courses or dates, on the Languages page (`src/data/world.json`). When one gets a real course, move it to `src/data/languages.json`.
- **First sentences in 19 languages** (`src/data/world.json`): written by an AI. A native speaker of each language should check the four sentences and how they are said.
- **Quechua, Aymara, Asháninka:** only the names are shown. Even the names (Runasimi, Aymar aru, Asháninka) need a native speaker. Then fill in `phrases`; say which kind of Quechua it is.
- **Welcome pages in 18 languages** (`src/data/welcome.json`, for example `/bn/`): translated by an AI, and each page says so. When a native speaker has checked one, set `checked` to `true` and the note goes.

- **Meetup dates** (`src/data/events.json`): empty until you confirm dates. The Dates pages `/termine/` and `/en/dates/` say so until then. Each entry needs the day, start, end, city and venue; the file explains the format. Sign-up buttons lead to the form on sprachcafe.exzellent.co, opened on that day.
- **Own identity.** Zellingo is a separate entity from Exzellent, so the shared group footer (`src/family/footer.json`) is no longer used here, and the search description no longer mentions Exzellent. The Impressum link and the operator named in the privacy notice are unchanged. The two Sprach Café journal posts still say "Sprach Café von Exzellent" / "Exzellent's Sprach Café", as the café site itself does: tell me if you want that changed.

## Content written by Claude that a teacher should read once
- **Placement test** (`src/data/placement.json`): 12 gap sentences, three each for A1, A2, B1 and B2. A level counts as reached with 2 of 3 right; the suggested starting level is the first level not reached. The sentences were written so that only one option is correct German, but no teacher has checked them, and the level labels are my judgement. The page says clearly that it is a quick orientation and not an official test.
- **Der/die/das game** (`src/data/nouns.json`): 45 nouns chosen because their gender does not vary (no Joghurt, Butter, Laptop and the like). English glosses are mine.
- **Journal** (`src/content/journal/`): two posts in German and English, "Der, die, das: drei Regeln, die fast immer stimmen" and "Dein erster Abend im Sprach Café: sechs Tipps". The café post uses only the facts from the brief; the tips are general advice, not a description of how your evenings run. No author is named and the dates are the days they were written (8 and 9 December 2026). Add a post by adding a Markdown file per language with the same `key`.
- **Teachers** (`src/data/teachers.json`): empty on purpose. The page says that teachers appear only with their consent. The file explains how to add someone; only entries with `"consent": true` are shown.
- **Contact page.** No email address, phone number or postal address is shown, because none was given for Zellingo. Add them if you want them public.

## Things only you can provide
- **Logo.** Added from the file you sent on 18 Dec 2026: header mark, browser icon (32 px) and home-screen icon (180 px).
- **Share image.** `public/og.png` (1200 × 630) shows the Zellingo name, the line "Jede Sprache ist ein Labor." and the four residents. It is used for both languages. Replace the file to change it.
- **Search Console.** After the domain is live, submit `https://zellingo.de/sitemap-index.xml`.

## Decisions I made that you may want to change
- German addresses: `/labore/`, `/sprachen/`, `/termine/`, `/einstufungstest/`, `/spielen/`, `/lehrkraefte/`, `/journal/`, `/kontakt/`. English: `/en/labs/`, `/en/languages/`, `/en/dates/`, `/en/placement-test/`, `/en/play/`, `/en/teachers/`, `/en/journal/`, `/en/contact/`.
- The site speaks to visitors with "du", like the Sprach Café site.
- The "Welches Labor? / Which lab?" chooser on the home page (idea from the Opus entry) replaced the earlier "Was hast du vor?" list. It has five sentences; two of them lead inside the site (placement test, wish form).
- **The residents.** Ä, Ö, Ü (their dots are eyes) and ß (with glasses) live in the house on the home page and in the page headings. They are drawn in code (`src/components/Char.astro`, `Scene.astro`), so there are no picture licences. Colours: at your request (22 Dec 2026) the site now uses the logo's own colours: aubergine `#270133`, gold `#F2B847`, raspberry `#EE306D`, with Exzellent's violet `#5B16D0` as an accent. Since 24 Dec 2026 the page background is white, the text is aubergine and gold is used for surfaces and lines. The header is a glass bar that shrinks on scroll, like the one on exzellent.co, with a link back to https://www.exzellent.co/ (also in the phone menu and the footer). They live in `src/styles/colors.css` and replace the violet and yellow named in BRIEF.md.
- **Movement.** Scenes play once and again on hover, always under five seconds. With reduced motion everything stands still.
- **Astra** on the home page uses the portrait from the EXZI Live page and is called a virtual tutor. Please confirm that wording.
- The placement test stores nothing. The game stores only the streak and best score, in the visitor's browser (`localStorage`), and says so.
- Fonts: the local workaround `src/styles/fonts.css` is gone. The pages now load the `@fontsource-variable` styles directly, which match the corrected names in `src/family/`. The Noto script subsets are unchanged.
- New dependency: `@astrojs/sitemap`. Dev-only as before: `subset-font` and six `@fontsource-variable/noto-*` packages for `npm run fonts`.

## Not verified
- Lighthouse scores (performance 90+ on mobile) were not measured.
- Checked only in headless Chrome at 375 and 1440 px wide, with and without reduced motion: no sideways scrolling, no console errors, no running animation under reduced motion, every internal link resolves under both `/` and `/zellingo/`. Not checked on real phones, Safari or Firefox.
- Screen-reader behaviour was built to the rules (labels, live regions, focus moves to the result) but not tested with a screen reader. Colour contrast was not measured with a tool.
- A real Web3Forms submission (needs the key).
- How the share image looks in WhatsApp, LinkedIn and others (needs the public address).
