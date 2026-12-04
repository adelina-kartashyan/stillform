import type { ImageKey } from './images';
import { projects } from './projects';
import { categoryLabel } from './site';

export type EntryKind = 'project' | 'journal' | 'note' | 'material';

export const kinds: { value: EntryKind; label: string }[] = [
  { value: 'project', label: 'Projects' },
  { value: 'journal', label: 'Journal' },
  { value: 'note', label: 'Notes' },
  { value: 'material', label: 'Materials' },
];

export interface Entry {
  slug: string;
  title: string;
  kind: EntryKind;
  topic: string;
  year: number;
  image?: ImageKey;
  excerpt?: string;
  body?: string[];
  href: string;
}

/** Writing, notes and material studies. Projects are added automatically. */
const writing: Omit<Entry, 'href'>[] = [
  {
    slug: 'on-stillness',
    title: 'On stillness',
    kind: 'journal',
    topic: 'Essay · House of Stillness',
    year: 2025,
    image: 'forest-arches-warm',
    excerpt: 'Why the quietest rooms are often the hardest to design.',
    body: [
      'Stillness is not the absence of activity. It is the feeling that a space is holding you rather than asking something of you.',
      'At House of Stillness it comes from fewer materials, deeper thresholds and light that arrives indirectly, down the stair void and through the arches. Each decision removes a small noise until what remains feels inevitable.',
      'We have learned to judge a room not by how it photographs but by how long people choose to stay in it.',
    ],
  },
  {
    slug: 'one-shell-on-the-water',
    title: 'One shell on the water',
    kind: 'journal',
    topic: 'Process · Shore Retreat',
    year: 2025,
    image: 'shore-sketches',
    excerpt: 'Twenty sketches, one gesture: how the Shore Retreat roof found its curve.',
    body: [
      'The first sketches tried a symmetrical tent. It was too formal for the lake. Lifting one side and letting the other run out along the shore turned the roof into a single movement: sheltering at the gable, open along the water.',
      'Every later drawing — elevation, section, plan — was a test of that one line.',
    ],
  },
  {
    slug: 'a-palette-for-the-lake',
    title: 'A palette for the lake',
    kind: 'material',
    topic: 'Limestone, oak, brass',
    year: 2025,
    image: 'shore-materials',
    excerpt: 'Six materials chosen to warm in low light and weather slowly.',
    body: [
      'Limestone for the shell, oak inside, clear low-iron glass so the lake keeps its colour, smooth concrete underfoot, bouclé for the furniture and brushed brass for the few metal details.',
      'Nothing is coated or sealed. The palette is meant to darken and soften with the seasons, like the shore around it.',
    ],
  },
  {
    slug: 'drawn-before-built',
    title: 'Drawn before built',
    kind: 'note',
    topic: 'Sketchbook',
    year: 2024,
    image: 'clay-court-scheme',
    excerpt: 'Why every project on this site is shown twice.',
    body: [
      'Each project begins as a drawing of a single view, made before any plan. When the building is finished we photograph it from the same spot.',
      'Placing the two side by side keeps us honest: the idea should still be legible in the thing that was built.',
    ],
  },
  {
    slug: 'shade-in-the-desert',
    title: 'Shade in the desert',
    kind: 'note',
    topic: 'Climate · Waypoint Station',
    year: 2024,
    image: 'waypoint-canopy-scheme',
    excerpt: 'Angling a canopy to the afternoon sun on an empty road.',
    body: [
      'At Waypoint Station the canopy is tilted so the pumps and the café glass are in shade when the road is busiest, late in the afternoon. Its tip stays thin enough to read as a single line against the mountains.',
    ],
  },
  {
    slug: 'roofs-that-become-ground',
    title: 'Roofs that become ground',
    kind: 'material',
    topic: 'Lime render · Rammed earth',
    year: 2024,
    image: 'clay-court-warm',
    excerpt: 'Walls that rise out of the field rather than sit on it.',
    body: [
      'At Clay Court Pavilion a lime-rendered wall over rammed earth rises from the ground and curls around the court. The render is mixed with local soil so the wall carries the colour of the field it grows from.',
    ],
  },
];

export const entries: Entry[] = [
  ...projects.map<Entry>((p) => ({
    slug: p.slug,
    title: p.title,
    kind: 'project',
    topic: `${categoryLabel(p.category)} · ${p.city}`,
    year: p.year,
    image: p.cover,
    href: `/work/${p.slug}`,
  })),
  ...writing.map<Entry>((w) => ({ ...w, href: `/archive/${w.slug}` })),
].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

export const writingEntries = entries.filter((e) => e.kind !== 'project');
