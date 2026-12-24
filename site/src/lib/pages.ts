import type { CollectionEntry } from 'astro:content';

type Page = CollectionEntry<'pages'>['data'];

/** The fields of a page file that uses the given template. */
export type PageData<T extends Page['template']> = Extract<Page, { template: T }>;
