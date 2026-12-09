export type Lang = 'de' | 'en';

/** Join a path onto the deploy base (GitHub Pages serves under /zellingo until the domain is live). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

/** Path of a page in a given language. `page` is '' (home) or 'labs/'. */
export function pageUrl(lang: Lang, page = ''): string {
  return url((lang === 'en' ? 'en/' : '') + page);
}

/** Placeholder until the owner supplies a Web3Forms access key (see TODO-OWNER.md). */
export const WEB3FORMS_KEY = 'WEB3FORMS_ACCESS_KEY_PLACEHOLDER';
