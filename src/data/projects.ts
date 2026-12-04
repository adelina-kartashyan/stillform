import type { Category } from './site';
import type { ImageKey } from './images';

export type GalleryLayout = 'full' | 'large' | 'small' | 'tall' | 'third';

export interface Project {
  slug: string;
  title: string;
  type: string;
  category: Category;
  city: string;
  country: string;
  year: number;
  summary: string;
  /** The brief in one line: who it was for and what they needed. */
  brief: string;
  concept: string[];
  thinking: string[];
  /** Thumbnail on Work / Index (matches the image used for it on Home). */
  cover: ImageKey;
  /** Drawing revealed over the right half of the thumbnail on hover. */
  coverScheme?: ImageKey;
  /** Focal point for the thumbnail crop (CSS object-position). */
  coverFocus?: string;
  hero: ImageKey;
  /** Focal point for the hero crop. */
  heroFocus?: string;
  /** "Built / drawn" comparison on the project page. Defaults to cover + coverScheme. */
  compare?: { photo: ImageKey; drawing: ImageKey; focus?: string; caption?: string };
  /** Hand-drawn sheets shown in the Drawings chapter (instead of the generic plan/section). */
  sheets?: { image: ImageKey; caption: string }[];
  /** Material board shown full width in the Details chapter. */
  materialBoard?: ImageKey;
  /** Image for the Home carousel, when it differs from the hero. */
  carouselImage?: ImageKey;
  gallery: { image: ImageKey; layout: GalleryLayout; caption?: string }[];
  drawings: { kind: 'plan' | 'section'; caption: string }[];
  materials: string[];
  facts: { label: string; value: string }[];
  /** Relative width of the slide in the home carousel (Figma widths ÷ content width). */
  carouselWidth?: number;
}

export const projects: Project[] = [
  {
    slug: 'house-of-stillness',
    title: 'House of Stillness',
    type: 'Private residence',
    category: 'residential',
    city: 'Kyoto',
    country: 'Japan',
    year: 2025,
    summary: 'A tall family house on a forested slope in northern Kyoto, where every floor opens onto the trees through a deep arch.',
    brief: 'A family of four wanted a house on a narrow Kyoto plot that shuts out the street but never feels closed.',
    concept: [
      'The plot is narrow and steep, so the house grows upward rather than out. Four floors stack against the hillside, each one a single room behind a tall arch.',
      'Towards the road the walls are almost closed. Towards the forest every floor opens fully, and terraces step out between the trees.',
    ],
    thinking: [
      'Sections came before plans. We drew how far morning light could fall through the arches without direct sun reaching the rooms behind them.',
      'The palette stays narrow — concrete, cypress and lime — so the light moving through the trees does the work.',
    ],
    cover: 'stillness-front',
    coverScheme: 'stillness-drawn',
    coverFocus: '50% 55%',
    hero: 'stillness-front',
    heroFocus: '50% 55%',
    carouselImage: 'arched-terraces-drawn',
    compare: {
      photo: 'stillness-front',
      drawing: 'stillness-drawn',
      focus: '50% 55%',
      caption: 'The terrace room over the forest: as built, and as first drawn.',
    },
    gallery: [
      { image: 'stillness-inside', layout: 'full', caption: 'The living room under the arch, open to the dining terrace and the hills' },
      { image: 'stillness-balcony', layout: 'large', caption: 'The curved terrace at dawn, the forest falling away below' },
      { image: 'stillness-balcony-sketch', layout: 'large', caption: 'The same terrace, as first drawn' },
    ],
    sheets: [
      { image: 'stillness-sketch', caption: 'The terrace room on its curved arm, first sketch' },
      { image: 'stillness-studies', caption: 'The tower from the front and from above' },
    ],
    materialBoard: 'stillness-palette',
    drawings: [
      { kind: 'section', caption: 'Section A–A through the stair void' },
      { kind: 'plan', caption: 'Ground floor plan' },
    ],
    materials: ['Board-marked in-situ concrete', 'Hinoki cypress joinery', 'Lime plaster', 'Kyoto clay floor tiles', 'Patinated brass'],
    facts: [
      { label: 'Area', value: '312 m²' },
      { label: 'Status', value: 'Completed' },
      { label: 'Client', value: 'Private' },
      { label: 'Structure', value: 'Reinforced concrete' },
    ],
    carouselWidth: 0.152,
  },
  {
    slug: 'waypoint-station',
    title: 'Waypoint Station',
    type: 'Roadside station & café',
    category: 'commercial',
    city: 'Tabernas',
    country: 'Spain',
    year: 2024,
    summary: 'A charging stop and small café on an empty desert road, sheltered by one long cantilevered roof.',
    brief: 'A regional operator wanted a desert charging stop that travellers would choose to stop at, not just pass through.',
    concept: [
      'One curved plaster wall wraps the café and rises into a roof that reaches out over the chargers. From the road it reads as a single gesture against the mountains.',
      'Under the roof, a curved glass café opens to the desert: a counter, a low lounge and a few small tables facing the view while the car charges.',
    ],
    thinking: [
      'The roof was angled to the afternoon sun, so the chargers and the café glass stay in shade when the road is busiest. Its tip is kept thin enough to read as one line on the horizon.',
      'Inside, the furniture was drawn with the building. The lounge chair repeats the roof’s materials — oak, plain fabric, limestone — at the scale of a hand.',
    ],
    cover: 'waypoint-canopy-warm',
    coverScheme: 'waypoint-canopy-scheme',
    coverFocus: '50% 84%',
    hero: 'waypoint-front',
    heroFocus: '50% 72%',
    compare: {
      photo: 'waypoint-front',
      drawing: 'waypoint-drawn',
      focus: '50% 72%',
      caption: 'The road elevation: as built, and as first drawn.',
    },
    gallery: [
      { image: 'waypoint-interior', layout: 'full', caption: 'The café behind the curved glass, the desert and the mountains beyond' },
      { image: 'waypoint-aerial', layout: 'large', caption: 'From above: the roof sweeps out over the chargers and the forecourt' },
      { image: 'waypoint-side', layout: 'large', caption: 'The canopy tip reaching past the chargers in the morning light' },
    ],
    sheets: [
      { image: 'waypoint-sketches', caption: 'Elevation, section A–A, plan, axonometric and the roof-to-wall detail' },
      { image: 'waypoint-chair', caption: 'The café lounge chair: oak frame, fabric, limestone' },
    ],
    materialBoard: 'waypoint-materials',
    drawings: [
      { kind: 'plan', caption: 'Site and café plan' },
      { kind: 'section', caption: 'Section through canopy and café' },
    ],
    materials: ['Textured lime plaster', 'Natural oak', 'Curved low-iron glass', 'Polished concrete floor', 'Limestone'],
    facts: [
      { label: 'Area', value: '240 m²' },
      { label: 'Status', value: 'Completed' },
      { label: 'Client', value: 'Private' },
    ],
  },
  {
    slug: 'spiral-pavilion',
    title: 'Spiral Pavilion',
    type: 'Cultural pavilion',
    category: 'cultural',
    city: 'Berlin',
    country: 'Germany',
    year: 2024,
    summary: 'A temporary pavilion of looping white terraces, where the walk from the park to the top becomes the exhibition.',
    brief: 'An arts foundation wanted a pavilion where the walk up is the exhibition.',
    concept: [
      'Two looping terraces wind up from the park. Exhibits and a small reading room sit along their inner edge, so visitors move through the show as they climb.',
      'Inside, the ceiling spirals up to an open oculus. At the top the loop opens to the trees and the hills: a place to stop before walking back down.',
    ],
    thinking: [
      'We plotted the pacing of the exhibition against the slope of the terraces with the curators, from the first sketch. Two façade studies — a layered curve and a cut-out terrace — were drawn side by side before the layered curve was chosen.',
      'The pavilion is built from white GRC panels on a steel ring, so it can be taken down after three years and rebuilt elsewhere.',
    ],
    cover: 'loop-terrace-warm',
    coverScheme: 'loop-terrace-scheme',
    coverFocus: '70% 50%',
    hero: 'spiral-front',
    heroFocus: '50% 55%',
    carouselImage: 'loop-terrace-warm',
    compare: {
      photo: 'spiral-front',
      drawing: 'spiral-drawn',
      focus: '50% 55%',
      caption: 'The front from the steps: as built, and as first drawn.',
    },
    gallery: [
      { image: 'spiral-interior', layout: 'full', caption: 'The ceiling spirals up to the oculus; the reading room sits behind curved glass' },
      { image: 'spiral-aerial', layout: 'large', caption: 'From above: the terraces wind around the shell to the oculus' },
      { image: 'spiral-terrace', layout: 'large', caption: 'The upper terrace, the reading room glazed below' },
    ],
    sheets: [
      { image: 'spiral-studies', caption: 'Concept directions: the front, a layered curve and a cut-out terrace' },
      { image: 'spiral-sketch', caption: 'The chosen front, drawn with the whole pavilion in perspective' },
    ],
    materialBoard: 'spiral-materials',
    drawings: [
      { kind: 'section', caption: 'Section through ramp' },
      { kind: 'plan', caption: 'Roof plan' },
    ],
    materials: ['White GRC panels', 'Lime plaster', 'Travertine', 'Oak', 'Ribbed glass', 'Linen', 'Brushed brass'],
    facts: [
      { label: 'Area', value: '640 m²' },
      { label: 'Status', value: 'Completed' },
      { label: 'Client', value: 'Kunstverein Mitte' },
      { label: 'Duration', value: 'Temporary, 3 years' },
    ],
    carouselWidth: 0.124,
  },
  {
    slug: 'oculus-pavilion',
    title: 'Oculus Pavilion',
    type: 'Public pavilion',
    category: 'cultural',
    city: 'Lisbon',
    country: 'Portugal',
    year: 2023,
    summary: 'A single ribbon of concrete looped over an open square, framing one great oval of sky.',
    brief: 'The city wanted shade over an open square without building any walls.',
    concept: [
      'One continuous ribbon rises from the paving, twists once and loops back on itself. Where it lifts it frames an oval of sky; where it falls it shelters a long glazed hall.',
      'The square runs under and through the loop without a door or a wall, so the space stays open to the river breeze and to anyone passing.',
    ],
    thinking: [
      'The form was developed from a flat ring: twisted once, then lifted on one side until the hall fitted beneath it. The section was drawn early so the hall sits a step below the square.',
      'Sun studies set the size and tilt of the oculus: at noon in summer its shadow falls on the hall; in winter the light reaches the centre of the square.',
    ],
    cover: 'oculus-front',
    coverScheme: 'oculus-drawn',
    coverFocus: '50% 58%',
    hero: 'oculus-front',
    heroFocus: '50% 58%',
    carouselImage: 'oculus-ring-warm',
    compare: {
      photo: 'oculus-front',
      drawing: 'oculus-drawn',
      focus: '50% 58%',
      caption: 'The loop from the square: as built, and as first drawn.',
    },
    gallery: [
      { image: 'oculus-inside', layout: 'full', caption: 'Under the shell: the ribbon sweeps around the oval of sky' },
      { image: 'oculus-top', layout: 'full', caption: 'From above: the loop twists once, the hall tucked beneath it' },
      { image: 'oculus-sky', layout: 'full', caption: 'Looking up through the oculus, the hall reflected in the water' },
    ],
    sheets: [
      { image: 'oculus-sheet', caption: 'Front elevation, the loop from above, and a section through the hall' },
      { image: 'oculus-studies', caption: 'From a flat ring to a twisted loop, and the shell edge over the glass' },
    ],
    materialBoard: 'oculus-materials',
    drawings: [
      { kind: 'plan', caption: 'Plan of the square and hall' },
      { kind: 'section', caption: 'Section through the oculus' },
    ],
    materials: ['Textured white concrete shell', 'Limestone plaster', 'Light oak', 'Structural glass', 'Lioz limestone paving', 'Native planting'],
    facts: [
      { label: 'Area', value: '2,800 m²' },
      { label: 'Status', value: 'Completed' },
      { label: 'Client', value: 'City of Lisbon' },
    ],
    carouselWidth: 0.12,
  },
  {
    slug: 'clay-court-pavilion',
    title: 'Clay Court Pavilion',
    type: 'Tennis pavilion',
    category: 'hospitality',
    city: 'Val d’Orcia',
    country: 'Italy',
    year: 2024,
    summary: 'A single curved wall that gathers a clay court, a shaded arch and a place to sit above the open fields.',
    brief: 'A private estate wanted a tennis court that belongs to the hills instead of standing apart from them.',
    concept: [
      'One long lime-rendered wall rises from the terrace, curls around the clay court and lifts into a shaded arch lined with timber slats for changing and rest.',
      'Below the court, a low curved seat looks back over the clay and out to the hills, so players and guests share one view. Steps climb the wall’s outer side to the court.',
    ],
    thinking: [
      'The first sketches set three aims — a fluid form, a building that is part of the landscape, a place that feels private — and tested the wall in profile until it read as one continuous curve.',
      'Its height falls as it turns west, keeping the court in shade for evening play while leaving the view open. The render is mixed with soil from the estate, so the wall carries the colour of the fields.',
    ],
    cover: 'clay-court-front',
    coverScheme: 'clay-court-drawn',
    coverFocus: '50% 60%',
    hero: 'clay-court-front',
    heroFocus: '50% 60%',
    compare: {
      photo: 'clay-court-front',
      drawing: 'clay-court-drawn',
      focus: '50% 60%',
      caption: 'The wall and the court from the terrace: as built, and as first drawn.',
    },
    gallery: [
      { image: 'clay-court-inside', layout: 'full', caption: 'On the court: the timber-lined arch, the view opening to the hills' },
      { image: 'clay-court-top', layout: 'full', caption: 'The terrace seat facing the court, the steps rising beside it' },
    ],
    sheets: [
      { image: 'clay-court-concept', caption: 'Concept: fluid form, landscape integration, a continuous curve' },
      { image: 'clay-court-studies', caption: 'Elevation, the court from above, and the terrace in perspective' },
    ],
    materialBoard: 'clay-court-materials',
    drawings: [
      { kind: 'section', caption: 'Section through wall, arch and court' },
      { kind: 'plan', caption: 'Site plan' },
    ],
    materials: ['Textured lime plaster over rammed earth', 'Oak slat wall', 'Clay court surface', 'Stone steps and terrace', 'Woven outdoor upholstery'],
    facts: [
      { label: 'Area', value: '1,150 m²' },
      { label: 'Status', value: 'Completed' },
      { label: 'Client', value: 'Private estate' },
    ],
    carouselWidth: 0.13,
  },
  {
    slug: 'terrace-house',
    title: 'Terrace House',
    type: 'Lakeside residence',
    category: 'residential',
    city: 'Ticino',
    country: 'Switzerland',
    year: 2022,
    summary: 'A soft white house on the shore of Lake Lugano, two oval windows looking out over a terrace that steps down to the water.',
    brief: 'A family moving to Ticino wanted a house their children would recognise from the boat, and rooms that each look at the lake.',
    concept: [
      'The ground floor is one glazed room under a deep curved eave. It opens onto a terrace held out over the water on slender columns, with wide steps down to the shore.',
      'Above it, the living room sits inside a single plaster shell. Two oval windows frame the lake from inside, and a round rooflight brings light down to the middle of the room.',
    ],
    thinking: [
      'The first pencil sketch was drawn from the water, and the shape grew from there: a low, friendly profile the family named before it had a plan.',
      'The palette stays close to the shore — plaster, local stone, oak and glass — so a playful form still sits quietly against the hillside.',
    ],
    cover: 'terrace-front',
    coverScheme: 'terrace-drawn',
    coverFocus: '50% 50%',
    hero: 'terrace-front',
    heroFocus: '50% 50%',
    carouselImage: 'terrace-portrait',
    compare: {
      photo: 'terrace-front',
      drawing: 'terrace-drawn',
      focus: '50% 50%',
      caption: 'The house from the lake: as built, and as first drawn.',
    },
    gallery: [
      { image: 'terrace-inside', layout: 'full', caption: 'The upper room: the ceiling curves down between the two oval windows' },
      { image: 'terrace-top', layout: 'full', caption: 'From above: the rooflight, and the terrace held out over the water' },
    ],
    sheets: [
      { image: 'terrace-sketch', caption: 'The first sketch, drawn from the water' },
      { image: 'terrace-sheet', caption: 'The front, the roof from above and the side' },
    ],
    materialBoard: 'terrace-materials',
    drawings: [
      { kind: 'section', caption: 'Section through living room and roof' },
      { kind: 'plan', caption: 'Upper floor plan' },
    ],
    materials: ['White lime plaster shell', 'Local stone terrace and steps', 'Oak', 'Bronze-framed glazing', 'Linen'],
    facts: [
      { label: 'Area', value: '380 m²' },
      { label: 'Status', value: 'Completed' },
      { label: 'Client', value: 'Private' },
    ],
    carouselWidth: 0.143,
  },
  {
    slug: 'shore-retreat',
    title: 'Shore Retreat',
    type: 'Lakeside guest pavilion',
    category: 'hospitality',
    city: 'Lake Biwa',
    country: 'Japan',
    year: 2023,
    summary: 'A single limestone shell on a quiet lake: one guest room that rises to a point at the water and runs out along the shore.',
    brief: 'A small hotel group wanted one guest pavilion on a quiet lake: a single room that feels part of the shore.',
    concept: [
      'The retreat is one room under one roof. The shell rises steeply over a glazed living space, then falls away in a long, low wing along the water.',
      'From the lake it reads as a single line in the landscape. Inside, one tall window frames the water and the wooded hills beyond.',
    ],
    thinking: [
      'Twenty early sketches tested the shell. A symmetrical tent felt too formal; lifting one side and letting the other run along the shore made the roof one movement.',
      'The palette — limestone, oak, low-iron glass and a little brass — was chosen to warm in low morning light and to weather slowly.',
    ],
    cover: 'lake-chapel-warm',
    coverScheme: 'lake-chapel-scheme',
    coverFocus: '24% 62%',
    hero: 'lake-chapel-warm',
    heroFocus: '50% 62%',
    gallery: [
      { image: 'shore-interior', layout: 'full', caption: 'The living room under the shell, the lake framed by the glass' },
      { image: 'shore-aerial', layout: 'large', caption: 'From above: one shell lifted from a floating limestone platform' },
      { image: 'shore-front', layout: 'large', caption: 'The gable end across the lake, the living room lit from within' },
    ],
    sheets: [
      { image: 'shore-sketches', caption: 'Early sketches: testing the rise and the fall of the shell' },
      { image: 'shore-drawings', caption: 'Front and side views, roof, plan, section A–A and form development' },
    ],
    materialBoard: 'shore-materials',
    drawings: [
      { kind: 'section', caption: 'Section through the shell' },
      { kind: 'plan', caption: 'Ground plan' },
    ],
    materials: ['Limestone cladding', 'Oak', 'Clear low-iron glass', 'Smooth-finish concrete', 'Bouclé upholstery', 'Brushed brass'],
    facts: [
      { label: 'Area', value: '210 m²' },
      { label: 'Guest rooms', value: '1 suite' },
      { label: 'Status', value: 'Completed' },
    ],
  },
  {
    slug: 'dune-house',
    title: 'Dune House',
    type: 'Desert retreat',
    category: 'residential',
    city: 'Merzouga',
    country: 'Morocco',
    year: 2025,
    summary: 'A single sweeping shell set low among the dunes, opening a glass room to the evening light.',
    brief: 'A client who winters in the Sahara wanted a house that sits low in the sand and turns its back to the wind.',
    concept: [
      'The house is one continuous shell, closed and smooth to the prevailing wind and lifted open on its sheltered side. Beneath the lip, a curved glass room holds the kitchen, a table and a low sofa facing the dunes.',
      'An oval rooflight runs along the back of the shell, so the room is lit from above even when the glass is shaded.',
    ],
    thinking: [
      'Wind and sun studies shaped the shell: its back rises with the dune to shed sand, while the overhang is tuned so midday sun never reaches the glass.',
      'The palette was tested against the desert at four times of day — morning blue, noon sage, sunset and dusk — so the shell always reads as part of the sand.',
    ],
    cover: 'dune-cover',
    coverScheme: 'dune-cover-scheme',
    coverFocus: '50% 64%',
    hero: 'dune-front',
    heroFocus: '50% 60%',
    compare: {
      photo: 'dune-front',
      drawing: 'dune-drawn',
      focus: '50% 60%',
      caption: 'The glass room at sunset: as built, and as first drawn.',
    },
    gallery: [
      { image: 'dune-interior', layout: 'full', caption: 'The living room under the shell, the dunes beyond the curved glass' },
      { image: 'dune-aerial', layout: 'large', caption: 'From above: the oval rooflight and the platform open to the dunes' },
      { image: 'dune-cover', layout: 'large', caption: 'The shell turned to the sand, open on its sheltered side' },
    ],
    sheets: [
      { image: 'dune-sketches', caption: 'Early sketches: the shell in perspective, side, profile and roof' },
      { image: 'dune-drawings', caption: 'Perspective, elevations, plan and details of the rooflight and shell edge' },
    ],
    materialBoard: 'dune-palette',
    drawings: [
      { kind: 'plan', caption: 'Ground plan' },
      { kind: 'section', caption: 'Section through the shell' },
    ],
    materials: ['White glass-fibre concrete shell', 'Pale oak', 'Lime plaster', 'Curved low-iron glass', 'Oval rooflight', 'Bouclé upholstery'],
    facts: [
      { label: 'Area', value: '180 m²' },
      { label: 'Client', value: 'Private' },
      { label: 'Status', value: 'Completed' },
    ],
  },
  {
    slug: 'halo-lookout',
    title: 'Halo Lookout',
    type: 'Observation terrace',
    category: 'cultural',
    city: 'Lanzarote',
    country: 'Spain',
    year: 2022,
    summary: 'A thin disc of terrace balanced on the crest of a white dome, with a glazed room tucked under its rising edge.',
    brief: 'The island council wanted a lookout that adds nothing to the horizon but a single line.',
    concept: [
      'The dome holds a small visitor centre; the disc above it is for looking. It cantilevers well past the curve, so from the rail you see only sky and horizon.',
      'Under the roof, a ring of curved glass encloses one round room — a lounge and a table looking out over the hills, warm when the wind turns.',
    ],
    thinking: [
      'Sections tested how far the disc could reach before the dome disappeared from view. The final edge is kept as thin as possible so the terrace reads as a single line against the sky.',
    ],
    cover: 'halo-deck-warm',
    coverScheme: 'halo-deck-scheme',
    coverFocus: '50% 55%',
    hero: 'halo-front',
    heroFocus: '50% 55%',
    carouselImage: 'halo-deck-warm',
    compare: {
      photo: 'halo-front',
      drawing: 'halo-drawn',
      focus: '50% 55%',
      caption: 'The disc on the crest of the dome: as built, and as first drawn.',
    },
    gallery: [
      { image: 'halo-view', layout: 'full', caption: 'The glass room at sunrise, the hills and the lake below' },
      { image: 'halo-glass', layout: 'large', caption: 'Along the curved glass: the lounge and the table' },
      { image: 'halo-top', layout: 'large', caption: 'From above: the oval roof inside its ring of terrace' },
    ],
    sheets: [
      { image: 'halo-sheet', caption: 'Perspective, elevation, plan, section and the roof, glass and floor apart' },
      { image: 'halo-studies', caption: 'The glass room at sunrise, the elevation and a section into the hill' },
    ],
    materialBoard: 'halo-palette',
    drawings: [
      { kind: 'section', caption: 'Section through dome and terrace' },
      { kind: 'plan', caption: 'Terrace plan' },
    ],
    materials: ['White post-tensioned concrete', 'Lime plaster', 'Travertine', 'Oak', 'Curved structural glass', 'Fluted glass', 'Stainless steel rail'],
    facts: [
      { label: 'Area', value: '640 m²' },
      { label: 'Status', value: 'Completed' },
      { label: 'Client', value: 'Cabildo de Lanzarote' },
    ],
  },
];

/** Work page order: the featured project first, then a varied mix of types. */
export const workOrder = [
  'shore-retreat',
  'house-of-stillness',
  'clay-court-pavilion',
  'spiral-pavilion',
  'terrace-house',
  'waypoint-station',
  'halo-lookout',
  'oculus-pavilion',
  'dune-house',
];

/** Home carousel — five featured projects (client-supplied photography). */
export const carouselOrder = [
  'house-of-stillness',
  'spiral-pavilion',
  'oculus-pavilion',
  'halo-lookout',
  'terrace-house',
];

export const featuredSlug = 'shore-retreat';

export const getProject = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);
  return p;
};

export const ordered = (slugs: string[]) => slugs.map(getProject);
