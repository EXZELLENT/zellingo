# TODO for the owner (Fable 5.2 build)

Everything below is missing or assumed. Nothing here was invented on the pages; where a fact was missing the copy stays general.

## Facts and copy to confirm or supply
- **Lab descriptions.** The one-line descriptions of Sprachwerk and Sprach Café in `src/data/labs.json` are written from the brief only. Please check the wording, especially "ausgerichtet auf die telc-Prüfung" / "built around the telc exam".
- **Sprachwerk.** No prices, start dates, group sizes or results are shown. Add them to `labs.json` if you want them on the hub. "Teilstufe / sub-level" is used without an example (such as A1.1): confirm the term you use.
- **Sprach Café.** Only "free, 17:00 to 19:00, Berlin at Café Madame, Cottbus at Cosmix" is shown. Missing: weekdays or dates, street addresses, which languages are spoken, whether registration is needed. Also confirm the spelling "Sprach Café" (the live site writes "Sprachcafé").
- **Lab addresses.** The buttons link to `sprachwerk.exzellent.co` and `sprachcafe.exzellent.co`. Change `url` and `urlLabel` in `labs.json` when the labs move to `sprachwerk.zellingo.com` and `cafe.zellingo.com`.
- **The eight words** (`src/data/words.json`): Haus, घर (ghar), 家 (jiā), بيت (bayt), дім (dim), 집 (jip), ቤት (bet), ev. Please have native speakers confirm each word and its romanisation, and decide whether these are the languages you want to show. After any change run `npm run fonts` to rebuild the script fonts.
- **"Coming rooms" on the home page** (Languages, Placement test, Play, Teachers, Journal, Contact) come from the page list in the brief. The short descriptions next to them are placeholders. No dates are promised.
- **Future labs.** The page only says that more languages and formats will follow. Tell us which ones may be named.

## Things only you can provide
- **Web3Forms access key.** Put it in `src/data/site.json` (`web3formsKey`). Until then the wish form on the Labs page sends nothing and says so to the visitor. Also decide which inbox receives the wishes.
- **Privacy text for the form.** The form links to `exzellentgruppe.de/datenschutz`. That page must mention Web3Forms as processor before the form goes live.
- **Impressum and Datenschutz.** The footer links to `exzellentgruppe.de/impressum` and `/datenschutz` as the family footer defines. Company details (representative, HRB, VAT ID) are still missing there.
- **Logo.** There is no Zellingo logo file, so the header uses the name set in Bricolage Grotesque, and the favicon is a simple yellow Z on violet. Replace both when a logo exists.
- **Share image.** No Open Graph image is set.
- **Domain.** `astro.config.mjs` still points to `exzellent.github.io`. Set `site` to `https://zellingo.com` and add `public/CNAME` when the domain is connected.

## Decisions I made that you may want to change
- German URL for the Labs page is `/labore/`, English is `/en/labs/`.
- The site speaks to visitors with "du", like the Sprach Café site.
- New dev dependencies: `subset-font` and six `@fontsource-variable/noto-*` packages. They are only used by `npm run fonts`; the site ships eight small font files (about 28 KB in total) cut down to the characters on the page.
- The brand CSS asks for the fonts "Bricolage Grotesque" and "Hanken Grotesk", but the @fontsource packages register them as "... Variable", so the starter was showing system fonts. `src/styles/fonts.css` now registers the files under the names the family tokens expect. The same problem probably exists in the other family sites.

## Not verified
- Lighthouse scores (performance 90+ on mobile) were not measured.
- Checked only in headless Chrome at 375, 768, 1366 and 1440 px wide, with and without reduced motion. Not checked on real phones, Safari or Firefox.
- Screen-reader behaviour was built to the rules (plain text for readers, letters hidden) but not tested with a screen reader.
