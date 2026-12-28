// The one enquiry form (Contact page) and the topics it can open with.
// Every "ask us" button on the site leads here, so nobody has to leave Zellingo to reach the team.
import { href, type Lang } from './i18n';
import site from './data/site.json';

/** key: used in the address (?topic=). team: what the team reads, always in English. */
export const topics = [
  { key: 'general', team: 'General question', de: 'Allgemeine Frage', en: 'General question' },
  { key: 'sprachwerk', team: 'Sprachwerk: courses and enrolment', de: 'Kurse und Anmeldung', en: 'Courses and enrolment' },
  { key: 'level', team: 'Placement: which level fits', de: 'Welches Niveau passt zu mir?', en: 'Which level suits me?' },
  { key: 'sprachcafe', team: 'Sprach Café: dates and seats', de: 'Termine und Plätze im Sprach Café', en: 'Sprach Café dates and seats' },
  { key: 'interview', team: 'Job interview practice', de: 'Üben für das Vorstellungsgespräch', en: 'Practising for a job interview' },
  { key: 'wish', team: 'Wish: another language or format', de: 'Eine andere Sprache wünschen', en: 'Wish for another language' },
  { key: 'site', team: 'This website', de: 'Diese Website', en: 'This website' },
] as const;
export type Topic = (typeof topics)[number]['key'];

/** The form with a topic already chosen, and the level or the day if there is one. */
export const askHref = (lang: Lang, topic: Topic, more: { level?: string; date?: string } = {}) =>
  href('contact', lang, `?${new URLSearchParams({ topic, ...more })}#contact-form`);

/** Where the form is sent. PUBLIC_FORMS_API points a test build somewhere else. */
export const formAddress = `${(import.meta.env.PUBLIC_FORMS_API || site.formsApi).replace(/\/$/, '')}/api/contact`;
