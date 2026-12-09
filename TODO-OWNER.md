# Open points for the owner (Zellingo, Opus 5.5 build)

Everything below is missing on purpose: the site never invents facts. Each item says where the placeholder lives.

## Content and facts
- **Logo / wordmark.** The header uses a typeset "Zellingo" with a dot. Replace if there is a real logo (`src/components/Header.astro`).
- **Sprachwerk prices, start dates, locations/online, group size.** Not shown. The Labs table says "siehe Labor / see lab" for cost and place (`src/data/labs.json`, `cost` is `null`).
- **Sprachwerk sub-levels.** We only state "40 hours per sub-level". How many sub-levels per level (A1.1, A1.2 …)? Then the Labs page can show the full ladder.
- **Weeks per sub-level.** The Labs page shows plain arithmetic: 40 h ÷ 4 h = 10 weeks, 40 h ÷ 6 h ≈ 7 weeks, marked "without holidays". Confirm or replace with the real calendar.
- **Sprach Café weekdays/dates.** Only the time (17:00–19:00), the venues and "free" are shown; dates link out to the Sprach Café site. Also confirm levels/languages if the Café is for more than German conversation.
- **Venue addresses** for Café Madame (Berlin) and Cosmix (Cottbus), if they should appear on zellingo.com.
- **Lab 03.** Shown honestly as "in Planung / being planned". Name the next lab when decided.
- **Rooms "im Bau / being built"** on the home page floor plan: Sprachen, Einstufungstest, Play, Lehrkräfte, Journal, Kontakt. They are not links yet.
- **Contact.** No email, phone or address is shown anywhere; Kontakt page is pending.
- **Teachers.** Only real, consented people later. Nothing shown now.
- **Social preview image (og:image)** for sharing.

## Technical
- **Web3Forms access key.** Placeholder `WEB3FORMS_ACCESS_KEY_PLACEHOLDER` in `src/lib/site.ts`. Until it is replaced, the "which language next?" form shows a friendly "being set up" message and sends nothing.
- **Privacy text for that form.** It links to exzellentgruppe.de/datenschutz; please make sure that page covers Web3Forms.
- **Impressum / Datenschutz company details** (representative, HRB, VAT ID) are still missing on exzellentgruppe.de (see `src/family/footer.json`).
- **Upstream fix for web-family:** `tokens/zellingo.css` names `"Bricolage Grotesque"` and `family.css` names `"Hanken Grotesk"`, but the `@fontsource-variable` packages register `"… Variable"`, so the tokens never matched and pages fell back to system fonts. This build registers the files under the token names in `src/styles/fonts.css` (no fork of the family files). Worth fixing in EXZELLENT/web-family too.
- **Custom domain:** when zellingo.com is connected, remove `PAGES_BASE` from `.github/workflows/deploy.yml` and add `public/CNAME`.
- **HTTPS:** make sure the custom domain gets a certificate (GitHub Pages "Enforce HTTPS").
- **Future lab hosts** (sprachwerk.zellingo.com, cafe.zellingo.com) are mentioned as "moving soon"; links still go to the exzellent.co subdomains. Update `url` in `src/data/labs.json` after the move.

## Language check
- The specimen words and notes (`src/data/words.json`) should be read once by a native speaker of each language: Hindi घर, Chinese 家, Arabic بيت, Russian дом, Greek σπίτι, Korean 집, Thai บ้าน.
