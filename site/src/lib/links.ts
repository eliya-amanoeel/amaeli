// Where a page lives is decided in one place: its file in src/content/pages/<lang>/. These helpers turn that into URLs,
// so menus and links name pages by file name and never write a path of their own.
export type Lang = 'en' | 'sv';

/** The language of a page entry, from its folder: `sv/integritet` is Swedish. */
export function langOf(id: string): Lang {
  return id.split('/')[0] as Lang;
}

/** The route parameter for a page entry: `en/index` is the site root, `sv/integritet` is `sv/integritet`. */
export function routeOf(id: string): string | undefined {
  const [lang, ...rest] = id.split('/');
  const parts = [...(lang === 'en' ? [] : [lang]), ...rest.filter((part) => part !== 'index')];
  return parts.length ? parts.join('/') : undefined;
}

/** The English page for an address that does not exist. It is the only page built as a file, /404.html, by a route of
 *  its own (src/pages/404.astro). */
export const NOT_FOUND = 'en/404';

/** The URL of a page entry. Every other URL ends in a slash, like the built folders: `en/privacy` is /privacy/. */
export function urlOf(id: string): string {
  if (id === NOT_FOUND) return '/404.html';
  const route = routeOf(id);
  return route ? `/${route}/` : '/';
}

/** Whether search engines are offered a page: it is in the sitemap and names its page in the other language. Not the
 *  404 page, which shows at addresses that do not exist. */
export function offeredToSearch(template: string): boolean {
  return template !== 'not-found';
}

/** The URL of a page in a language, by its file name: href('sv', 'integritet') is /sv/integritet/. */
export function href(lang: Lang, page: string): string {
  return urlOf(`${lang}/${page}`);
}
