// Every content file must have exactly the fields its template needs: `astro check` and the build stop if one is
// missing, or if a file has a field the schema does not know (a misspelt field would otherwise vanish without a word).
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sections } from './lib/sections';

// A link to a page, by its file name in src/content/pages/<lang>/ (index is the language's CV).
const pageLink = z.strictObject({ label: z.string(), page: z.string() });

// Every page: `key` is shared with its translation, so the language link can find the matching page.
const page = z.strictObject({ key: z.string(), title: z.string(), description: z.string() });

// The CV, section by section. `entries`, `periods` and `groups` have the ids from details.yaml, and the build stops if
// one is missing or unknown (lib/entries.ts).
const text = z.string();
const home = page.extend({
  template: z.literal('home'),
  hero: z.strictObject({ subtitle: text, texts: z.array(text).min(1), scroll: text }),
  source: text,
  work: z.strictObject({
    label: text,
    entries: z.record(text, z.strictObject({ period: text, role: text, text })),
  }),
  howIWork: z.strictObject({ label: text, points: z.array(z.strictObject({ title: text, text })).min(1) }),
  experience: z.strictObject({
    label: text,
    entries: z.record(text, z.strictObject({ period: text, role: text, text })),
  }),
  projects: z.strictObject({
    label: text,
    entries: z.record(text, z.strictObject({ status: text, ownership: text, text })),
  }),
  education: z.strictObject({ label: text, period: text, programme: text, certificates: text }),
  employment: z.strictObject({ label: text, periods: z.record(text, text) }),
  languages: z.strictObject({ label: text, entries: z.array(z.strictObject({ name: text, level: text })).min(1) }),
  skills: z.strictObject({ label: text, groups: z.record(text, text) }),
  about: z.strictObject({ label: text, texts: z.array(text).min(1) }),
  contact: z.strictObject({ label: text, title: text, email: text, phone: text }),
});

const privacy = page.extend({
  template: z.literal('privacy'),
  heading: z.string(),
  summary: z.strictObject({ lead: z.string(), text: z.string() }), // `lead` is in bold
  points: z.array(z.strictObject({ title: z.string(), texts: z.array(z.string()).min(1) })).min(1),
  updated: z.string(),
});

const notFound = page.extend({
  template: z.literal('not-found'),
  heading: z.string(),
  text: z.string(),
  link: pageLink,
});

const pages = defineCollection({
  loader: glob({ pattern: '{en,sv}/**/*.md', base: './src/content/pages' }),
  schema: z.discriminatedUnion('template', [home, privacy, notFound]),
});

// What every page in a language shares: the header, the menus and the footer.
const site = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/site' }),
  schema: z.strictObject({
    otherLanguage: z.string(), // what screen readers hear after "sv" or "en"
    home: z.string(), // what screen readers hear after "EA"
    theme: z.strictObject({ toDark: z.string(), toLight: z.string() }), // the light bulb, for screen readers
    menu: z.strictObject({
      button: z.string(),
      open: z.string(), // for screen readers, as the three below
      close: z.string(),
      phone: z.string(),
      side: z.string(),
      sections: z.record(z.enum(sections), z.string()),
    }),
    footer: z.strictObject({ privacy: pageLink }),
  }),
});

// Facts that are the same in both languages.
const tags = z.array(z.string()).min(1);
const named = z.strictObject({ id: z.string(), name: z.string() });
const project = named.extend({
  links: z.strictObject({ live: z.url().optional(), source: z.url().optional() }).optional(),
  tags,
});
const details = defineCollection({
  loader: file('src/content/details.yaml'),
  schema: z.strictObject({
    name: z.string(),
    email: z.email(),
    phone: z.string(),
    profiles: z.array(z.strictObject({ name: z.string(), url: z.url() })),
    keySkills: tags,
    work: z.array(project),
    experience: z.array(named),
    projects: z.array(project),
    school: z.string(),
    certificates: z.array(z.string()),
    employment: z.array(named),
    skills: z.array(z.strictObject({ id: z.string(), tags })),
  }),
});

export const collections = { pages, site, details };
