// Helpers for the journal collection: posts of one language, and the address of a post in both languages.
import { getCollection, type CollectionEntry } from 'astro:content';
import { href, postHref, type Lang } from './i18n';

export type Post = CollectionEntry<'journal'>;
export const postLang = (p: Post) => p.id.split('/')[0] as Lang;
export const postSlug = (p: Post) => p.id.split('/')[1];
export const formatDate = (d: Date, lang: Lang) => new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

export async function postsIn(lang: Lang) {
  const all = await getCollection('journal');
  return all.filter((p) => postLang(p) === lang).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title));
}
/** The address of this post in both languages. A post without a translation points to the other journal index. */
export async function alternates(post: Post): Promise<Record<Lang, string>> {
  const all = await getCollection('journal');
  const of = (lang: Lang) => {
    const twin = all.find((p) => p.data.key === post.data.key && postLang(p) === lang);
    return twin ? postHref(lang, postSlug(twin)) : undefined;
  };
  return { de: of('de') ?? href('journal', 'de'), en: of('en') ?? href('journal', 'en') };
}
