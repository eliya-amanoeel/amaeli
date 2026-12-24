// The sections of the CV, in the order they stand on the page. A section's name is its place on the page (/#work), in
// both languages; its number is its place in this list.
export const sections = [
  'hero', 'work', 'how-i-work', 'experience', 'projects', 'education', 'employment', 'languages', 'skills', 'about',
  'contact',
] as const;

export type Section = (typeof sections)[number];

/** The section's number, as it is shown: `work` is 02. */
export const numberOf = (section: Section) => String(sections.indexOf(section) + 1).padStart(2, '0');
