// The sitemap: every page search engines are offered, at its full address. No dates and no priorities, as in solidev
// and voltio: a date would be the build's, not the day the page changed, and search engines ignore priorities.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { offeredToSearch, urlOf } from '../lib/links';

export const GET: APIRoute = async ({ site }) => {
  const pages = await getCollection('pages', ({ data }) => offeredToSearch(data.template));
  const addresses = pages.map(({ id }) => new URL(urlOf(id), site).href).sort();
  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...addresses.flatMap((address) => ['  <url>', `    <loc>${address}</loc>`, '  </url>']),
      '</urlset>',
      '',
    ].join('\n'),
  );
};
