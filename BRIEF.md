# zellingo.com: build brief

Zellingo is the home for every language lab of Exzellent (part of Exzellent Gruppe). The first two labs are **Sprachwerk** (telc-focused German courses A1 to C1, today at sprachwerk.exzellent.co, later sprachwerk.zellingo.com) and **Sprach Café** (free language café meetups in Berlin and Cottbus, today at sprachcafe.exzellent.co, later cafe.zellingo.com). More languages and formats will be added as labs. The hub gets people to the right lab within two clicks.

**Temperament:** warm, playful, human, curious. Violet #5B16D0 with signal yellow #FFD447 (yellow only on violet), off-white ground. Display face Bricolage Grotesque, text Hanken Grotesk. Motion bouncy and letter-level. Same violet family as the existing Sprachwerk and Sprach Café sites: look at https://sprachcafe.exzellent.co and https://sprachwerk.exzellent.co.

**Signature moment:** one word changing script as you scroll (Haus → घर → 家 → بيت …), the idea that every language is a lab. Use correct words and fonts for every script you show (Devanagari, Arabic, CJK need fallbacks that actually render).

**Pages (full site, later):** Home · Labs (from labs.json) · Languages (filter by language and level) · Placement test · Play (word-game taster) · Teachers (real, consented only) · Journal · Kontakt.

**For the bake-off build:** Home + **Labs** page.

**Facts you may use:** Sprachwerk cohorts are 40 hours per sub-level; weekday track 4 h/week, weekend intensive 6 h/week. Sprach Café: free, 17:00–19:00; Berlin at Café Madame, Cottbus at Cosmix. Nothing else about prices, numbers of learners or results: leave those to the owner.

## Bake-off rules (both models build from this same brief)
- Two sessions build this site at the same time: Fable 5.2 on branch `design/fable`, Opus 5.5 on `design/opus`. Work only on your own branch, never on main. The owner compares the two home pages and picks one; the winner then finishes the whole site.
- Deliver for the comparison: the **home page** and **one inner page** (named below), each in German (`/`) and English (`/en/`), fully designed, responsive (375 px to 1440 px), with the signature moment working.
- Shared base: `src/family/` (tokens, footer) comes from EXZELLENT/web-family. Use its tokens; do not fork the grid, spacing or footer. Brand colours and the display face are already set in the brand CSS.
- Hosting is GitHub Pages (static). Dynamic = data files in `src/data/*.json`, client-side islands, public APIs, forms via Web3Forms (key comes later: leave a clearly marked placeholder). Links must use `import.meta.env.BASE_URL`.
- Never invent facts: no made-up numbers, partners, customers, missions, testimonials, team members or legal details. Where content is missing, write honest placeholder copy and list it in `TODO-OWNER.md`.
- Original work only: no templates, no stock "team laughing" photos. No pill labels over headings, no rows of identical cards, no marquees, no gradient blobs. Self-hosted fonts only.
- Accessibility WCAG 2.2 AA; everything animated stops under prefers-reduced-motion; Lighthouse performance 90+ on mobile.
- When done: commit and push your branch, open a draft PR into main titled "Bake-off: <model> design", and put screenshots of both pages (mobile + desktop) and how to preview (`npm install && npm run dev`) in the PR description.
- Full spec: https://claude.ai/artifact/1rQBk8wyij4QMfCviStxtp
