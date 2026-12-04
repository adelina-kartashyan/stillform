import type { IconName } from '@lib/tokens';

/**
 * Global site content — every piece of shared copy lives here so it can be
 * edited (or swapped for a CMS) without touching components.
 */
export const site = {
  name: 'Stillform',
  tagline: 'Architectural & spatial design',
  url: 'https://stillform.com',
  description:
    'STILLFORM is an architecture and interiors studio in Kyoto, Berlin and London, designing houses, hotels, cultural pavilions and commercial buildings — each one drawn from light outward.',
  philosophy: 'Spaces that hold a feeling',
  supporting: 'Architecture and interiors from Kyoto, Berlin and London, drawn from light outward.',

  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Studio', href: '/studio' },
    { label: 'Index', href: '/archive' },
    { label: 'Contact', href: '/contact' },
  ],

  cities: ['Kyoto', 'Berlin', 'London'],
  email: 'hello@stillform.com',
  phone: '+44 20 7654 8910',
  phoneHref: 'tel:+442076548910',

  socials: [
    { label: 'Instagram', href: 'https://instagram.com/stillform', icon: 'instagram' },
    { label: 'X', href: 'https://x.com/stillform', icon: 'x' },
  ] satisfies { label: string; href: string; icon: IconName }[],

  invite: {
    question: 'Have a project in mind?',
    cta: 'Start a conversation',
    /** Contact band picker: "I'm planning a …" → pre-selects the project type on /contact. */
    planning: [
      { value: 'residential', label: 'residence' },
      { value: 'hospitality', label: 'hotel' },
      { value: 'cultural', label: 'cultural space' },
      { value: 'commercial', label: 'commercial space' },
    ],
  },

  /** Set PUBLIC_FORM_ENDPOINT in .env (e.g. a Formspree or Netlify Forms URL). */
  formAction: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',

  // Placeholder studio details — replace with real addresses.
  studios: [
    { city: 'Kyoto', timeZone: 'Asia/Tokyo', lines: ['24 Shimogamo Izumikawa-cho', 'Sakyo-ku, Kyoto 606-0807', 'Japan'] },
    { city: 'Berlin', timeZone: 'Europe/Berlin', lines: ['Linienstraße 112', '10115 Berlin', 'Germany'] },
    { city: 'London', timeZone: 'Europe/London', lines: ['18 Hoxton Square', 'London N1 6NT', 'United Kingdom'] },
  ],
} as const;

export const categories = [
  { value: 'residential', label: 'Residential' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'cultural', label: 'Cultural' },
  { value: 'commercial', label: 'Commercial' },
] as const;

export type Category = (typeof categories)[number]['value'];

export const categoryLabel = (value: Category) =>
  categories.find((c) => c.value === value)?.label ?? value;
