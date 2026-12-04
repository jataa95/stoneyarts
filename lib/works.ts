export type Category = "paintings" | "wearables" | "studies";

export type WorkImage = {
  file: string; // filename in /public/works/{full,thumb}
  alt: string;
  w: number;
  h: number;
};

export type Work = {
  slug: string;
  title: string;
  category: Category;
  medium: string;
  blurb: string;
  accent: string; // frame / stage colour, picked from the work
  on: string; // text colour on the accent
  images: WorkImage[];
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "paintings", label: "Paintings" },
  { id: "wearables", label: "Wearables" },
  { id: "studies", label: "Studies" },
];

export const categoryLabel: Record<Category, string> = {
  paintings: "Paintings",
  wearables: "Wearables",
  studies: "Studies",
};

const P = (w: number, h: number) => ({ w, h });

export const works: Work[] = [
  {
    slug: "last-supper",
    title: "The Last Supper, Reimagined",
    category: "paintings",
    medium: "Painting on canvas",
    blurb:
      "A crowded, joyful retelling of the famous table: familiar faces, bold robes and a spread of local dishes on a pink cloth.",
    accent: "#c2465a",
    on: "#fff6ee",
    images: [
      { file: "last-supper", alt: "Painting of a long table scene with thirteen figures in bright robes", ...P(1800, 1350) },
      { file: "last-supper-gallery", alt: "The Last Supper painting hung in an ornate silver frame in a gallery", ...P(1120, 1404) },
      { file: "last-supper-detail", alt: "Detail of the central figures of The Last Supper painting", ...P(1350, 1800) },
    ],
  },
  {
    slug: "lagos-under-the-bridge",
    title: "Under the Bridge",
    category: "paintings",
    medium: "Painting on canvas",
    blurb:
      "Yellow buses, okadas, umbrellas and graffiti-covered pillars: the noise and rhythm of a busy city interchange.",
    accent: "#e9a90f",
    on: "#1b1203",
    images: [
      { file: "lagos-under-the-bridge", alt: "Painting of a busy city interchange with yellow buses beneath a flyover", ...P(1350, 1800) },
    ],
  },
  {
    slug: "symbol-of-hope",
    title: "Symbol of Hope",
    category: "paintings",
    medium: "Painting on canvas",
    blurb:
      "A portrait set in an open sky, surrounded by cherubs, a bronze head, a scroll and a yellow bus bound for somewhere better.",
    accent: "#4a8fd6",
    on: "#fff6ee",
    images: [
      { file: "symbol-of-hope", alt: "Portrait of a young man against a blue sky with angels, a bronze head and a yellow bus", ...P(1350, 1800) },
    ],
  },
  {
    slug: "struggle-survive",
    title: "Struggle / Survive",
    category: "paintings",
    medium: "Painting on canvas",
    blurb:
      "A figure adorned with horns and braids under two suns, the words ‘struggle’ and ‘survive’ carved into the ornaments.",
    accent: "#f2c40f",
    on: "#1d1402",
    images: [
      { file: "struggle-survive", alt: "Portrait of an adorned figure on a bright yellow background with two suns", ...P(1350, 1800) },
    ],
  },
  {
    slug: "heart-in-hands",
    title: "Heart in Hands",
    category: "paintings",
    medium: "Painting on canvas, framed",
    blurb:
      "Two pairs of hands, one painted blue, cradle an anatomical heart, with a small green shoot growing from it.",
    accent: "#3b7be0",
    on: "#fff6ee",
    images: [
      { file: "heart-in-hands-interior", alt: "Framed painting of hands holding a heart hung above a sideboard", ...P(1106, 1422) },
      { file: "heart-in-hands", alt: "Framed heart painting lying on sand in sunlight", ...P(1350, 1800) },
    ],
  },
  {
    slug: "mask-series",
    title: "Mask Series",
    category: "paintings",
    medium: "Painting on canvas, set of three",
    blurb:
      "Three carved-mask portraits on violet, pink and gold grounds, each flanked by small silhouetted dancers and guards.",
    accent: "#e04f7e",
    on: "#fff6ee",
    images: [
      { file: "mask-triptych", alt: "Three mask paintings laid side by side on red earth", ...P(1800, 1350) },
      { file: "pink-mask", alt: "Grey mask with red plume on a pink and maroon ground", ...P(1350, 1800) },
      { file: "pink-mask-interior", alt: "Pink mask painting framed in white on a dark living room wall", ...P(1156, 1360) },
      { file: "mask-diptych", alt: "Two mask paintings, one violet and one gold, on red earth", ...P(1350, 1800) },
    ],
  },
  {
    slug: "chainsaw-vest",
    title: "Stoney Artz Vest",
    category: "wearables",
    medium: "Hand-painted denim vest",
    blurb:
      "A one-of-one sleeveless denim piece: graffiti lettering across the yoke and a full-back action scene in reds and blacks.",
    accent: "#c8281f",
    on: "#fff6ee",
    images: [
      { file: "chainsaw-vest-back", alt: "Back of a hand-painted denim vest with Stoney Artz lettering and an action scene", ...P(1350, 1800) },
      { file: "chainsaw-vest-detail", alt: "Close-up of the hand-painted vest back", ...P(1350, 1800) },
      { file: "stoney-artz-vest-shoulder", alt: "Close-up of the Stoney Artz graffiti lettering on the vest yoke", ...P(1350, 1800) },
      { file: "vest-front", alt: "Front of the vest with painted chains and hand-lettered notes", ...P(1350, 1800) },
      { file: "vest-detail-blades", alt: "Detail of a crouching figure painted on the vest", ...P(1350, 1800) },
    ],
  },
  {
    slug: "hellspawn-denim",
    title: "Hellspawn Denim",
    category: "wearables",
    medium: "Hand-painted jeans",
    blurb: "Full-leg comic-style artwork in toxic green and burnt orange, wrapped in chains.",
    accent: "#5fbf2e",
    on: "#0d1a05",
    images: [
      { file: "hellspawn-denim", alt: "Black jeans painted with a comic antihero in green and orange", ...P(1350, 1800) },
    ],
  },
  {
    slug: "creed-denim",
    title: "Creed Denim",
    category: "wearables",
    medium: "Hand-painted jeans",
    blurb: "Boxing-inspired jeans: lightning-strike lettering down one leg, a fighter’s portrait down the other.",
    accent: "#2d8be0",
    on: "#fff6ee",
    images: [
      { file: "creed-denim", alt: "Blue jeans painted with CREED lettering and a boxer portrait", ...P(1259, 1800) },
    ],
  },
  {
    slug: "red-hood-denim",
    title: "Red Hood Denim",
    category: "wearables",
    medium: "Hand-painted jeans",
    blurb: "A storybook gone dark: a red-cloaked figure on one leg, a pack of snarling wolves on the other.",
    accent: "#a8141c",
    on: "#fff6ee",
    images: [
      { file: "red-hood-denim", alt: "Jeans painted with a red-hooded figure and black wolves", ...P(1350, 1800) },
    ],
  },
  {
    slug: "flaming-rider-denim",
    title: "Flaming Rider Denim",
    category: "wearables",
    medium: "Hand-painted jeans",
    blurb: "A burning skull rider in flat, graphic flames across black denim.",
    accent: "#ee6a18",
    on: "#1d0b02",
    images: [
      { file: "flaming-rider-denim", alt: "Black jeans painted with a flaming skull rider", ...P(1350, 1800) },
    ],
  },
  {
    slug: "crow-denim",
    title: "Crow Denim",
    category: "wearables",
    medium: "Hand-painted jeans",
    blurb: "Anime-inspired black denim with red-edged crows, feathers and a portrait in red and grey.",
    accent: "#8c1621",
    on: "#fff6ee",
    images: [
      { file: "crow-denim", alt: "Black jeans painted with crows and an anime-style portrait", ...P(1350, 1800) },
    ],
  },
  {
    slug: "joker-caps",
    title: "Joker Caps",
    category: "wearables",
    medium: "Hand-painted caps, pair",
    blurb: "Two caps, two takes on the same grin: one painted, one manic.",
    accent: "#3fa34a",
    on: "#06170a",
    images: [
      { file: "joker-caps", alt: "Two caps hand-painted with clown faces on a newspaper backdrop", ...P(1350, 1800) },
    ],
  },
  {
    slug: "mask-sketches",
    title: "Mask Studies",
    category: "studies",
    medium: "Pencil on canvas",
    blurb: "Underdrawings for the Mask Series: the first lines before colour.",
    accent: "#d6cdc0",
    on: "#161213",
    images: [
      { file: "mask-sketches", alt: "Two pencil underdrawings of mask portraits on canvas", ...P(1350, 1800) },
    ],
  },
];

export const featured = works.find((w) => w.slug === "mask-series")!;

export const isWide = (img: WorkImage) => img.w > img.h * 1.15;
export const isTall = (img: WorkImage) => img.h > img.w * 1.15;

export const full = (file: string) => `/works/full/${file}.jpg`;
export const thumb = (file: string) => `/works/thumb/${file}.jpg`;
