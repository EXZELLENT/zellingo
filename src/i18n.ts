// Copy and routes for both languages. Facts about the labs live in src/data/labs.json.
export type Lang = 'de' | 'en';
export type Page = 'home' | 'labs' | 'languages' | 'dates' | 'test' | 'play' | 'teachers' | 'journal' | 'contact' | 'privacy';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const routes: Record<Page, Record<Lang, string>> = {
  home: { de: '/', en: '/en/' },
  labs: { de: '/labore/', en: '/en/labs/' },
  languages: { de: '/sprachen/', en: '/en/languages/' },
  dates: { de: '/termine/', en: '/en/dates/' },
  test: { de: '/einstufungstest/', en: '/en/placement-test/' },
  play: { de: '/spielen/', en: '/en/play/' },
  teachers: { de: '/lehrkraefte/', en: '/en/teachers/' },
  journal: { de: '/journal/', en: '/en/journal/' },
  contact: { de: '/kontakt/', en: '/en/contact/' },
  privacy: { de: '/datenschutz/', en: '/en/privacy/' },
};
/** Pages in the order of the header navigation. */
/** The way back to Exzellent, in the header, the phone menu and the footer. */
export const exzellent = 'https://www.exzellent.co/';
export const navPages = ['labs', 'languages', 'dates', 'test', 'play', 'teachers', 'journal', 'contact'] as const;
export const href = (page: Page, lang: Lang, hash = '') => base + routes[page][lang] + hash;
/** A journal post lives under the journal index of its language. */
export const postHref = (lang: Lang, slug: string) => `${base}${routes.journal[lang]}${slug}/`;
/**
 * Legal pages on exzellentgruppe.de, checked on 2026-12-17.
 * The canonical addresses end with a slash (the unslashed paths only redirect).
 * English is /en/legal-notice/ and /en/privacy/. /en/impressum, /en/datenschutz,
 * /privacy and /terms answer 404, so they are not used.
 * There is no terms page.
 * Impressum stays on the group site. Datenschutz for this site is the local privacy page:
 * the group notice describes exzellentgruppe.de and says each company site has its own.
 */
export const groupLegal = {
  de: { impressum: 'https://exzellentgruppe.de/impressum/', privacy: 'https://exzellentgruppe.de/datenschutz/' },
  en: { impressum: 'https://exzellentgruppe.de/en/legal-notice/', privacy: 'https://exzellentgruppe.de/en/privacy/' },
} as const;
export const legal = (lang: Lang) => ({
  impressum: groupLegal[lang].impressum,
  privacy: href('privacy', lang),
  groupPrivacy: groupLegal[lang].privacy,
});
export const asset = (path: string) => `${base}/${path.replace(/^\//, '')}`;

export const copy = {
  de: {
    skip: 'Zum Inhalt springen',
    footer: { tongues: 'Zellingo in weiteren Sprachen', line: 'Jede Sprache ist ein Labor.', nav: 'Seiten von Zellingo', legal: 'Rechtliches', impressum: 'Impressum', privacy: 'Datenschutz' },
    nav: { toExzellent: 'Zu Exzellent', label: 'Hauptnavigation', home: 'Zellingo, zur Startseite', menu: 'Menü', other: 'English', otherLabel: 'English: switch language',
      labs: 'Labore', languages: 'Sprachen', dates: 'Termine', test: 'Einstufungstest', play: 'Spielen', teachers: 'Lehrkräfte', journal: 'Journal', contact: 'Kontakt' },
    form: {
      notReady: 'Dieses Formular ist noch nicht freigeschaltet. Im Moment kannst du hier noch nichts abschicken.',
      pending: 'Das Formular ist noch nicht freigeschaltet. Deine Nachricht wurde nicht gesendet. Bitte versuch es später noch einmal.',
      ok: 'Danke! Deine Nachricht ist angekommen.',
      fail: 'Das hat leider nicht geklappt. Bitte versuch es später noch einmal.',
      privacy: 'Deine Angaben nutzen wir nur, um deine Nachricht zu bearbeiten. Das Formular übermittelt sie über Web3Forms.',
      privacyLink: 'Datenschutz',
    },
    home: {
      title: 'Zellingo: Jede Sprache ist ein Labor',
      description: 'Zellingo ist das Zuhause aller Sprachlabore unter einem Dach: Sprachwerk für Deutschkurse von A1 bis C1 und das kostenlose Sprach Café in Berlin und Cottbus.',
      h1: 'Jede Sprache ist ein Labor.',
      lede: 'Und Zellingo ist das Haus, in dem sie alle wohnen. Such dir das Labor aus, das zu dir passt.',
      hint: 'Scroll weiter: Das Wort wechselt die Schrift.',
      skipStage: 'Direkt zu den Laboren',
      sample: 'Probe',
      specimen: 'Ein Wort in neun Sprachen: „Haus“',
      guides: ['Versalhöhe', 'x-Höhe', 'Grundlinie'],
      glossSelf: 'das Haus · [haʊs]',
      gloss: 'Haus, Zuhause',
      intro: 'Ein Wort wie „Haus“ sieht überall anders aus und meint doch dasselbe. Mit dem Lernen ist es ähnlich: Manche brauchen einen Kurs mit Prüfung am Ende, andere einen Tisch im Café. Darum bekommt bei Zellingo jede Art zu lernen ihr eigenes Labor.',
      houseH2: 'Zwei Labore haben schon geöffnet.',
      houseP: 'Komm rein und schau dich um. Hinter jeder Tür wartet etwas anderes, und Ä, Ö, Ü und ß wohnen schon hier.',
      visit: 'Zu',
      freeH3: 'Noch frei.',
      freeP: 'Weitere Sprachen und Formate ziehen nach und nach als Labore ein.',
      freeLink: 'Labor wünschen',
      astra: { title: 'Üb ein Vorstellungsgespräch auf Deutsch.', text: 'Astra, eine virtuelle Tutorin, stellt dir drei Fragen für einen Job im Hotel. Kostenlos.', go: 'Gespräch starten' },
      yard: { h2: '30 Buchstaben, ein Haus.', p: 'Mehr braucht Deutsch nicht: 26 von A bis Z, dazu Ä, Ö, Ü und ß. Wirf sie ruhig durcheinander.', tidy: 'Alphabetisch aufräumen', drop: 'Durcheinanderwerfen' },
      chooser: {
        h2: 'Welches Labor?',
        p: 'Sag, was du vorhast. Ein Link bringt dich an die richtige Tür.',
        legend: 'Was hast du vor?',
        idle: 'Wähl links einen Satz, dann geht die Tür auf.',
        options: [
          { say: 'Ich brauche ein Deutsch-Zertifikat.', to: 'sprachwerk', answer: 'Dann ins Sprachwerk: Kurse von A1 bis C1, ausgerichtet auf die telc-Prüfung.', cta: 'Zu Sprachwerk' },
          { say: 'Ich will Deutsch Stufe für Stufe lernen.', to: 'sprachwerk', answer: 'Dann ins Sprachwerk: 40 Stunden je Teilstufe, unter der Woche mit 4 Stunden oder am Wochenende intensiv mit 6 Stunden pro Woche.', cta: 'Zu Sprachwerk' },
          { say: 'Ich will einfach reden.', to: 'sprachcafe', answer: 'Dann ins Sprach Café: kostenlos, von 17 bis 19 Uhr, in Berlin im Café Madame und in Cottbus im Cosmix.', cta: 'Zum Sprach Café' },
          { say: 'Ich weiß nicht, wo ich stehe.', to: 'test', answer: 'Dann zuerst zum Einstufungstest: zwölf kurze Fragen zeigen dir ungefähr dein Niveau. Eine Orientierung, kein offizieller Test.', cta: 'Zum Einstufungstest' },
          { say: 'Ich will eine andere Sprache lernen.', to: 'wish', answer: 'Dafür gibt es noch kein Labor. Sag uns, welche Sprache dir fehlt, dann wissen wir, was als Nächstes einzieht.', cta: 'Sprache wünschen' },
        ],
      },
      rooms: {
        languages: 'welche Sprache, welches Niveau',
        dates: 'die nächsten Treffen',
        test: 'zwölf Fragen zur Orientierung',
        play: 'der, die oder das?',
        teachers: 'die Menschen hinter den Laboren',
        journal: 'Nützliches zum Deutschlernen',
        contact: 'schreib uns',
      },
    },
    labs: {
      title: 'Labore: Sprachwerk und Sprach Café | Zellingo',
      description: 'Alle Sprachlabore von Zellingo im Überblick: Sprachwerk mit Deutschkursen von A1 bis C1 und das kostenlose Sprach Café in Berlin und Cottbus.',
      h1: 'Labore',
      lede: 'Jedes Labor probiert eine eigene Art aus, eine Sprache zu lernen. Zwei sind geöffnet, weitere ziehen ein.',
      index: 'Auf dieser Seite',
      open: 'geöffnet',
      visit: 'Zu',
      opensIn: 'öffnet die Seite des Labors',
      stairsAlt: 'Fünf Stufen von A1 bis C1',
      clockAlt: 'Zifferblatt: Das Sprach Café läuft von 17 bis 19 Uhr',
      places: 'Orte',
      wish: {
        name: 'Dein Labor',
        kind: 'Das nächste Labor',
        h2: 'Welches Labor fehlt dir?',
        p: 'Weitere Sprachen und Formate kommen als Labore dazu. Sag uns, welche Sprache du lernen möchtest oder welches Format dir fehlt.',
        what: 'Sprache oder Format',
        whatHint: 'Zum Beispiel: Türkisch am Abend, Deutsch für die Pflege',
        email: 'E-Mail (freiwillig)',
        emailHint: 'Nur wenn du eine Antwort möchtest.',
        send: 'Wunsch abschicken',
        privacy: 'Deine Angaben nutzen wir nur, um diesen Wunsch zu bearbeiten. Das Formular übermittelt sie über Web3Forms.',
        privacyLink: 'Datenschutz',
        notReady: 'Dieses Formular ist noch nicht freigeschaltet. Im Moment kannst du hier noch nichts abschicken.',
        pending: 'Das Formular ist noch nicht freigeschaltet. Dein Wunsch wurde nicht gesendet. Bitte versuch es später noch einmal.',
        ok: 'Danke! Dein Wunsch ist angekommen.',
        fail: 'Das hat leider nicht geklappt. Bitte versuch es später noch einmal.',
        subject: 'Zellingo: Wunsch für ein neues Labor',
      },
    },
  },
  en: {
    skip: 'Skip to content',
    footer: { tongues: 'Zellingo in more languages', line: 'Every language is a lab.', nav: 'Zellingo pages', legal: 'Legal', impressum: 'Legal notice', privacy: 'Privacy' },
    nav: { toExzellent: 'Go to Exzellent', label: 'Main navigation', home: 'Zellingo, to the home page', menu: 'Menu', other: 'Deutsch', otherLabel: 'Deutsch: Sprache wechseln',
      labs: 'Labs', languages: 'Languages', dates: 'Dates', test: 'Placement test', play: 'Play', teachers: 'Teachers', journal: 'Journal', contact: 'Contact' },
    form: {
      notReady: 'This form is not switched on yet. You cannot send anything here at the moment.',
      pending: 'This form is not switched on yet. Your message was not sent. Please try again later.',
      ok: 'Thank you! Your message has arrived.',
      fail: 'Sorry, that did not work. Please try again later.',
      privacy: 'We use what you enter only to handle your message. The form sends it through Web3Forms.',
      privacyLink: 'Privacy',
    },
    home: {
      title: 'Zellingo: every language is a lab',
      description: 'Zellingo is one home for many language labs: Sprachwerk for German courses from A1 to C1, and the free Sprach Café in Berlin and Cottbus.',
      h1: 'Every language is a lab.',
      lede: 'And Zellingo is the house they all live in. Pick the lab that suits you.',
      hint: 'Keep scrolling: the word changes script.',
      skipStage: 'Straight to the labs',
      sample: 'Sample',
      specimen: 'One word in nine languages: “house”',
      guides: ['cap height', 'x-height', 'baseline'],
      glossSelf: 'das Haus · house, home',
      gloss: 'house, home',
      intro: 'A word like “Haus” looks different everywhere and still means the same thing. Learning is a bit like that: some people need a course with an exam at the end, others need a table in a café. So at Zellingo every way of learning gets a lab of its own.',
      houseH2: 'Two labs are already open.',
      houseP: 'Come in and look around. Something different waits behind every door, and Ä, Ö, Ü and ß have already moved in.',
      visit: 'Go to',
      freeH3: 'Still free.',
      freeP: 'More languages and formats will move in as labs, one by one.',
      freeLink: 'Wish for a lab',
      astra: { title: 'Practise a job interview in German.', text: 'Astra, a virtual tutor, asks you three questions for a hotel job. Free of charge.', go: 'Start the interview' },
      yard: { h2: '30 letters, one house.', p: 'That is all German needs: 26 from A to Z, plus Ä, Ö, Ü and ß. Go on, throw them around.', tidy: 'Put them in order', drop: 'Throw them around' },
      chooser: {
        h2: 'Which lab?',
        p: 'Say what you are up to. One link takes you to the right door.',
        legend: 'What are you up to?',
        idle: 'Pick a sentence on the left and the door opens.',
        options: [
          { say: 'I need a German certificate.', to: 'sprachwerk', answer: 'Then Sprachwerk: courses from A1 to C1, built around the telc exam.', cta: 'Go to Sprachwerk' },
          { say: 'I want to learn German step by step.', to: 'sprachwerk', answer: 'Then Sprachwerk: 40 hours per sub-level, on weekdays at 4 hours a week or as a weekend intensive at 6 hours a week.', cta: 'Go to Sprachwerk' },
          { say: 'I just want to talk.', to: 'sprachcafe', answer: 'Then Sprach Café: free, from 17:00 to 19:00, in Berlin at Café Madame and in Cottbus at Cosmix.', cta: 'Go to Sprach Café' },
          { say: 'I do not know where I stand.', to: 'test', answer: 'Then start with the placement test: twelve short questions show you roughly where you are. A quick orientation, not an official test.', cta: 'Take the placement test' },
          { say: 'I want to learn a different language.', to: 'wish', answer: 'There is no lab for that yet. Tell us which language you are missing, so we know what moves in next.', cta: 'Wish for a language' },
        ],
      },
      rooms: {
        languages: 'which language, which level',
        dates: 'the next meetups',
        test: 'twelve questions for orientation',
        play: 'der, die or das?',
        teachers: 'the people behind the labs',
        journal: 'useful notes for learning German',
        contact: 'write to us',
      },
    },
    labs: {
      title: 'Labs: Sprachwerk and Sprach Café | Zellingo',
      description: 'Every Zellingo language lab at a glance: Sprachwerk with German courses from A1 to C1, and the free Sprach Café in Berlin and Cottbus.',
      h1: 'Labs',
      lede: 'Each lab tries its own way of learning a language. Two are open, more are moving in.',
      index: 'On this page',
      open: 'open',
      visit: 'Go to',
      opensIn: 'opens the lab’s own site',
      stairsAlt: 'Five steps from A1 to C1',
      clockAlt: 'Clock face: Sprach Café runs from 17:00 to 19:00',
      places: 'Places',
      wish: {
        name: 'Your lab',
        kind: 'The next lab',
        h2: 'Which lab is missing?',
        p: 'More languages and formats will be added as labs. Tell us which language you want to learn, or which format you are missing.',
        what: 'Language or format',
        whatHint: 'For example: Turkish in the evening, German for care work',
        email: 'Email (optional)',
        emailHint: 'Only if you would like a reply.',
        send: 'Send my wish',
        privacy: 'We use what you enter only to handle this wish. The form sends it through Web3Forms.',
        privacyLink: 'Privacy',
        notReady: 'This form is not switched on yet. You cannot send anything here at the moment.',
        pending: 'This form is not switched on yet. Your wish was not sent. Please try again later.',
        ok: 'Thank you! Your wish has arrived.',
        fail: 'Sorry, that did not work. Please try again later.',
        subject: 'Zellingo: wish for a new lab',
      },
    },
  },
} as const;
