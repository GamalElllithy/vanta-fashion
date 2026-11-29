export type Cat = "women" | "men" | "streetwear" | "essentials";
export type Slot = "outerwear" | "top" | "bottom" | "extras";
export type Color = { name: string; hex: string; family: string; images: string[] };
export type Product = {
  id: string; slug: string; name: string; cat: Cat; slot: Slot; price: number; collection: 1 | 2 | 3;
  tagline: string; description: string; fabric: string[]; care: string[]; fit: string;
  colors: Color[]; sizes: string[]; soldOut: string[]; isNew?: boolean; trending?: boolean; sizeSet?: "apparel" | "one" | "shoe";
};
export const img = (n: string) => `${import.meta.env.BASE_URL}img/${n}.webp`;

export const COLLECTIONS = [
  { id: 1 as const, no: "001", name: "Oxblood Season", season: "Autumn / Winter 2025", launch: "September 2025", accent: "#B3243C", accentName: "Burgundy",
    cover: "03", story: "The first collection was built around one idea: a coat that does the talking. Heavy wool, cut long, in a red so dark it reads as black until the light moves. Everything else was designed to stand next to it quietly.",
    photos: ["03", "13", "26"] },
  { id: 2 as const, no: "002", name: "Voltage", season: "Spring / Summer 2026", launch: "March 2026", accent: "#2A56FF", accentName: "Electric Blue",
    cover: "40", story: "Collection 002 turned the volume up. Cleaner light, sharper tailoring and one electric blue that appears on a stitch, a lining or a whole jumpsuit. Made for cities in the first warm weeks of the year.",
    photos: ["40", "08", "31"] },
  { id: 3 as const, no: "003", name: "Acid Season", season: "Autumn / Winter 2026", launch: "November 2026", accent: "#C8F23A", accentName: "Acid Green",
    cover: "24", story: "The current drop. Street cuts meet formal fabric: puffers in signal colours, cargo trousers in wool, track jackets with a tailored shoulder. One acid green note runs through the whole collection.",
    photos: ["24", "05", "33"] },
];

const SZ = ["XS", "S", "M", "L", "XL"];
const mk = (p: Partial<Product> & Pick<Product, "id" | "name" | "cat" | "slot" | "price" | "collection" | "colors" | "tagline" | "fabric" | "fit">): Product => ({
  slug: p.id,
  description: `${p.tagline} Cut with a clean line and finished by hand in small runs.`,
  care: ["Dry clean or cold hand wash", "Do not tumble dry", "Iron on low heat, inside out", "Store on a wide hanger"],
  sizes: SZ, soldOut: [], ...p,
}) as Product;

export const PRODUCTS: Product[] = [
  mk({ id: "oxblood-wool-coat", name: "Oxblood Wool Coat", cat: "women", slot: "outerwear", price: 620, collection: 1, trending: true,
    tagline: "A long double-faced coat in the shade the whole collection is named after.", fit: "Relaxed, falls below the knee.",
    fabric: ["85% virgin wool", "15% cashmere", "Lining: 100% viscose"], soldOut: ["XS"],
    colors: [{ name: "Oxblood", hex: "#5B1020", family: "Red", images: [img("03"), img("13")] }, { name: "Midnight Check", hex: "#1F2A3C", family: "Blue", images: [img("13"), img("03")] }] }),
  mk({ id: "cloud-trench", name: "Cloud Trench", cat: "women", slot: "outerwear", price: 540, collection: 2, isNew: true,
    tagline: "A pale blue trench with a soft shoulder and a belt that stays out of the way.", fit: "Regular, mid-length.",
    fabric: ["100% organic cotton gabardine", "Lining: 100% cupro"], soldOut: ["XL"],
    colors: [{ name: "Cloud Blue", hex: "#9DB7D6", family: "Blue", images: [img("08")] }] }),
  mk({ id: "rouge-pleat-dress", name: "Rouge Pleat Dress", cat: "women", slot: "top", price: 360, collection: 2, trending: true,
    tagline: "A full pleated skirt, a fitted waist and a colour you notice from across a room.", fit: "Fitted at the waist, full skirt.",
    fabric: ["100% silk crepe"], soldOut: ["S", "XL"],
    colors: [{ name: "Rouge", hex: "#C21F2B", family: "Red", images: [img("25")] }] }),
  mk({ id: "amethyst-gown", name: "Amethyst Off-Shoulder Gown", cat: "women", slot: "top", price: 480, collection: 1,
    tagline: "Floor length with a sculpted neckline. The only piece of the season we make to order.", fit: "Fitted through the body.",
    fabric: ["92% polyester satin", "8% elastane"], soldOut: ["XS", "XL"],
    colors: [{ name: "Amethyst", hex: "#4A1A6B", family: "Purple", images: [img("34")] }] }),
  mk({ id: "halter-jumpsuit", name: "Voltage Halter Jumpsuit", cat: "women", slot: "top", price: 390, collection: 2, isNew: true,
    tagline: "One piece, one colour, wide leg. Our most photographed shape of the year.", fit: "Fitted bodice, wide leg.",
    fabric: ["70% viscose", "30% linen"], soldOut: [],
    colors: [{ name: "Peacock", hex: "#0E7C86", family: "Green", images: [img("40")] }] }),
  mk({ id: "chalk-ruffle-mini", name: "Chalk Ruffle Mini", cat: "women", slot: "top", price: 260, collection: 2,
    tagline: "Off the shoulder, light as paper. Made for stairs, terraces and wind.", fit: "Relaxed, above the knee.",
    fabric: ["100% cotton poplin"], soldOut: ["M"],
    colors: [{ name: "Chalk", hex: "#F1F0EC", family: "White", images: [img("31")] }] }),
  mk({ id: "rose-organza-blouse", name: "Rose Organza Blouse", cat: "women", slot: "top", price: 310, collection: 1,
    tagline: "Volume in the sleeve, nothing else. A blouse that works with denim or with a suit.", fit: "Oversized sleeve, regular body.",
    fabric: ["100% silk organza", "Lining: 100% cotton"], soldOut: ["XS"],
    colors: [{ name: "Rose Dust", hex: "#E5BFCB", family: "Pink", images: [img("32")] }] }),
  mk({ id: "wide-stripe-trouser", name: "Wide Stripe Trouser", cat: "women", slot: "bottom", price: 230, collection: 3, trending: true,
    tagline: "High waist, very wide leg and a black pinstripe that moves when you do.", fit: "High rise, wide leg.",
    fabric: ["65% polyester", "33% viscose", "2% elastane"], soldOut: ["XL"],
    colors: [{ name: "Ink Stripe", hex: "#111111", family: "Black", images: [img("05")] }] }),
  mk({ id: "chevron-knit", name: "Chevron Knit Sweater", cat: "women", slot: "top", price: 280, collection: 1,
    tagline: "A chunky knit with a camel and cream chevron that points the eye upward.", fit: "Relaxed, cropped length.",
    fabric: ["70% merino wool", "30% recycled cashmere"], soldOut: [],
    colors: [{ name: "Camel Cream", hex: "#B98B5E", family: "Brown", images: [img("30")] }] }),

  mk({ id: "midnight-suit", name: "Midnight Tailored Suit", cat: "men", slot: "top", price: 890, collection: 1, trending: true,
    tagline: "A two-piece in deep navy wool. Structured shoulder, soft canvas, no padding where you don't need it.", fit: "Slim, tailored.",
    fabric: ["100% Italian wool 140s", "Lining: 100% cupro"], soldOut: ["XS"],
    colors: [{ name: "Midnight", hex: "#14213D", family: "Blue", images: [img("26"), img("27")] }] }),
  mk({ id: "windowpane-three-piece", name: "Windowpane Three-Piece", cat: "men", slot: "top", price: 980, collection: 2,
    tagline: "Jacket, waistcoat and trouser in a blue windowpane check. Formal without the stiffness.", fit: "Slim, tailored.",
    fabric: ["98% wool", "2% silk"], soldOut: ["S", "XL"],
    colors: [{ name: "Blue Check", hex: "#2F4A7F", family: "Blue", images: [img("28")] }] }),
  mk({ id: "tan-moto", name: "Tan Moto Leather Jacket", cat: "men", slot: "outerwear", price: 740, collection: 1,
    tagline: "Lambskin that softens with every wear. Asymmetric zip, narrow collar.", fit: "Slim, cropped at the hip.",
    fabric: ["100% lambskin leather", "Lining: 100% cotton"], soldOut: ["XL"],
    colors: [{ name: "Tan", hex: "#9A5B34", family: "Brown", images: [img("16")] }] }),
  mk({ id: "black-biker", name: "Black Biker Jacket", cat: "men", slot: "outerwear", price: 790, collection: 3, isNew: true, trending: true,
    tagline: "The classic cut, rebuilt. Heavier hide, a quieter finish and silver hardware.", fit: "Regular.",
    fabric: ["100% calf leather", "Lining: 100% viscose"], soldOut: [],
    colors: [{ name: "Black", hex: "#111111", family: "Black", images: [img("38"), img("12")] }] }),
  mk({ id: "terracotta-bomber", name: "Terracotta Bomber", cat: "men", slot: "outerwear", price: 360, collection: 3,
    tagline: "A light bomber in a matte nylon the colour of dry clay.", fit: "Regular, rib hem.",
    fabric: ["100% recycled nylon", "Fill: 100% polyester"], soldOut: ["XS", "L"],
    colors: [{ name: "Terracotta", hex: "#B5705A", family: "Brown", images: [img("22")] }] }),

  mk({ id: "sun-track-set", name: "Sun Track Set", cat: "streetwear", slot: "top", price: 240, collection: 3, trending: true,
    tagline: "Hoodie and jogger in the same bright cotton fleece. Worn together or split.", fit: "Oversized, cropped hoodie.",
    fabric: ["80% organic cotton", "20% recycled polyester"], soldOut: ["XL"],
    colors: [{ name: "Sun", hex: "#F4C20D", family: "Yellow", images: [img("02")] }] }),
  mk({ id: "signal-puffer", name: "Signal Puffer", cat: "streetwear", slot: "outerwear", price: 420, collection: 3, isNew: true, trending: true,
    tagline: "A short puffer in high-visibility yellow with a matte shell and a deep hood.", fit: "Oversized, cropped.",
    fabric: ["100% recycled nylon", "Fill: 90% down, 10% feather"], soldOut: ["XS"],
    colors: [{ name: "Signal Yellow", hex: "#F2C500", family: "Yellow", images: [img("24")] }] }),
  mk({ id: "field-jacket", name: "Field Jacket", cat: "streetwear", slot: "outerwear", price: 330, collection: 3,
    tagline: "Four pockets, a drawcord waist and a washed olive finish.", fit: "Relaxed.",
    fabric: ["100% cotton twill"], soldOut: [],
    colors: [{ name: "Olive", hex: "#5B5B3A", family: "Green", images: [img("33")] }] }),
  mk({ id: "alarm-tee", name: "Alarm Graphic Tee", cat: "streetwear", slot: "top", price: 140, collection: 3,
    tagline: "Heavy jersey with a chest graphic in alarm red. Pairs with a black overshirt.", fit: "Boxy.",
    fabric: ["100% organic cotton, 260gsm"], soldOut: ["S"],
    colors: [{ name: "Alarm Red", hex: "#D11F2A", family: "Red", images: [img("07")] }] }),
  mk({ id: "cargo-jogger", name: "Night Cargo Jogger", cat: "streetwear", slot: "bottom", price: 190, collection: 3,
    tagline: "A tapered cargo in dark olive with a clean zip pocket and a ribbed cuff.", fit: "Tapered.",
    fabric: ["97% cotton", "3% elastane"], soldOut: ["XL"],
    colors: [{ name: "Night Olive", hex: "#2F3524", family: "Green", images: [img("37")] }] }),
  mk({ id: "archive-track-jacket", name: "Archive Track Jacket", cat: "streetwear", slot: "outerwear", price: 310, collection: 2,
    tagline: "A colour-blocked track jacket from the second collection, back in a short run.", fit: "Regular.",
    fabric: ["100% recycled polyester"], soldOut: ["XS", "S"],
    colors: [{ name: "Black Gold", hex: "#1B1B1B", family: "Black", images: [img("29")] }] }),
  mk({ id: "bone-tee", name: "Bone Graphic Tee", cat: "streetwear", slot: "top", price: 95, collection: 2,
    tagline: "Washed black jersey, a hand-drawn bone print on the chest.", fit: "Regular.",
    fabric: ["100% organic cotton, 220gsm"], soldOut: [],
    colors: [{ name: "Washed Black", hex: "#222222", family: "Black", images: [img("18")] }] }),

  mk({ id: "heavy-tee", name: "Heavyweight Tee", cat: "essentials", slot: "top", price: 75, collection: 3, trending: true,
    tagline: "The tee we wear every day. Dense cotton, a straight hem and a collar that holds.", fit: "Regular.",
    fabric: ["100% organic cotton, 240gsm"], soldOut: [],
    colors: [{ name: "Chalk", hex: "#F1F0EC", family: "White", images: [img("14"), img("11")] }, { name: "Ink", hex: "#111111", family: "Black", images: [img("35")] }] }),
  mk({ id: "colour-tee-pack", name: "Colour Tee Set (6)", cat: "essentials", slot: "top", price: 240, collection: 1,
    tagline: "Six heavyweight tees in the six colours of the first collection. Folded in a box.", fit: "Regular.",
    fabric: ["100% organic cotton, 220gsm"], soldOut: ["XS"],
    colors: [{ name: "Assorted", hex: "#7A1F2E", family: "Red", images: [img("36")] }] }),
  mk({ id: "moss-crew", name: "Moss Crew Tee", cat: "essentials", slot: "top", price: 80, collection: 2,
    tagline: "A garment-dyed tee in a muted moss green. Hangs well, folds flat.", fit: "Regular.",
    fabric: ["100% combed cotton, 200gsm"], soldOut: [],
    colors: [{ name: "Moss", hex: "#5C6B55", family: "Green", images: [img("20")] }] }),
  mk({ id: "rib-poncho", name: "Ribbed Cream Poncho", cat: "essentials", slot: "outerwear", price: 210, collection: 1,
    tagline: "An open-knit poncho with a fringe hem. One size fits over anything.", fit: "One size.",
    fabric: ["60% cotton", "40% acrylic"], soldOut: [], sizes: ["One size"],
    colors: [{ name: "Cream", hex: "#EDE6D3", family: "White", images: [img("15")] }] }),
  mk({ id: "everyday-sweatpant", name: "Everyday Sweatpant", cat: "essentials", slot: "bottom", price: 120, collection: 3,
    tagline: "A straight leg in teal brushed cotton with a deep side pocket.", fit: "Relaxed.",
    fabric: ["100% organic cotton fleece"], soldOut: ["XL"],
    colors: [{ name: "Teal", hex: "#4E7C86", family: "Blue", images: [img("39")] }] }),
  mk({ id: "rust-beanie-set", name: "Rust Beanie and Knit Set", cat: "essentials", slot: "extras", price: 130, collection: 1,
    tagline: "A ribbed beanie and a grey merino knit, sold together in a gift box.", fit: "One size.",
    fabric: ["100% merino wool"], soldOut: [], sizes: ["One size"],
    colors: [{ name: "Rust", hex: "#A3492B", family: "Brown", images: [img("19")] }] }),
  mk({ id: "court-sneaker", name: "Court Sneaker", cat: "essentials", slot: "extras", price: 210, collection: 2,
    tagline: "A white leather sneaker with a flat sole. The quiet end of the collection.", fit: "True to size.",
    fabric: ["Upper: 100% calf leather", "Sole: natural rubber"], soldOut: ["40", "46"], sizes: ["40", "41", "42", "43", "44", "45", "46"],
    colors: [{ name: "White", hex: "#F1F0EC", family: "White", images: [img("23")] }] }),
];

export const CATS: { id: Cat; label: string; img: string; blurb: string; pos?: string }[] = [
  { id: "women", label: "Women", img: img("08"), blurb: "Coats, dresses and quiet tailoring." },
  { id: "men", label: "Men", img: img("26"), blurb: "Suits, leather and clean outerwear." },
  { id: "streetwear", label: "Street Culture", img: img("24"), blurb: "Puffers, track sets and cargo." },
  { id: "essentials", label: "Essentials", img: img("14"), blurb: "Tees, knits and the basics." },
];

export const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s);
export const byId = bySlug;

export function completeTheLook(p: Product, n = 4): Product[] {
  const want: Slot[] = ["outerwear", "top", "bottom", "extras"];
  const out: Product[] = [];
  for (const slot of want) {
    if (slot === p.slot) continue;
    const pool = PRODUCTS.filter((x) => x.id !== p.id && x.slot === slot && (x.cat === p.cat || x.cat === "essentials" || x.cat === "streetwear" || p.cat === "streetwear"));
    if (!pool.length) continue;
    const start = p.id.length % pool.length;
    out.push(pool[start]);
    if (out.length >= n) break;
  }
  return out;
}

export type Look = { id: string; no: string; title: string; image: string; pos: string; note: string; hot: { id: string; x: number; y: number }[]; styled: string[] };
export const LOOKS: Look[] = [
  { id: "oxblood-hour", no: "01", title: "Oxblood Hour", image: img("03"), pos: "50% 30%", note: "The coat that named the season. Worn open, collar up.", hot: [{ id: "oxblood-wool-coat", x: 50, y: 66 }], styled: ["oxblood-wool-coat", "wide-stripe-trouser", "heavy-tee"] },
  { id: "milan-blue", no: "02", title: "Cloud Over Milan", image: img("08"), pos: "50% 50%", note: "A pale trench against old stone. Soft on purpose.", hot: [{ id: "cloud-trench", x: 40, y: 52 }], styled: ["cloud-trench", "heavy-tee", "court-sneaker"] },
  { id: "midnight-meeting", no: "03", title: "Midnight Meeting", image: img("26"), pos: "50% 25%", note: "Navy wool, a white shirt and nothing to prove.", hot: [{ id: "midnight-suit", x: 52, y: 50 }], styled: ["midnight-suit", "court-sneaker"] },
  { id: "studio-yellow", no: "04", title: "Studio Yellow", image: img("24"), pos: "50% 40%", note: "High-visibility yellow against matte black.", hot: [{ id: "signal-puffer", x: 38, y: 48 }], styled: ["signal-puffer", "cargo-jogger", "court-sneaker"] },
  { id: "neon-stripe", no: "05", title: "Neon Stripe", image: img("05"), pos: "50% 60%", note: "Pinstripe at full length, under teal light.", hot: [{ id: "wide-stripe-trouser", x: 55, y: 68 }], styled: ["wide-stripe-trouser", "bone-tee"] },
  { id: "brick-leather", no: "06", title: "Brick and Leather", image: img("38"), pos: "50% 45%", note: "A black biker against red brick. Some looks write themselves.", hot: [{ id: "black-biker", x: 45, y: 52 }], styled: ["black-biker", "heavy-tee", "cargo-jogger"] },
];

export const JOURNAL = [
  { slug: "why-oxblood", title: "Why we named a season after a colour", tag: "Collections", date: "12 September 2025", image: img("13"), read: "4 min",
    body: ["Oxblood is not red and it is not brown. It sits in the narrow gap between them, and under shop light it can pass for black. We spent four months looking for a version that kept its depth in daylight.", "The wool was dyed in three passes. The first two build the base, the third is dipped in a bath that adds the slight blue note you see on the lapel. It is slower and more expensive, and the difference is visible in a photograph.", "Every piece in the first collection follows from that coat. The trousers are cut to sit behind it, the knits are chosen to disappear under it. A colour can be a brief."] },
  { slug: "tailoring-without-stiffness", title: "Tailoring without the stiffness", tag: "Craft", date: "3 October 2025", image: img("27"), read: "5 min",
    body: ["A suit is a set of decisions about structure. Where does it hold you and where does it let go? Our answer is a soft canvas, a narrower shoulder and no padding in the chest.", "The jacket is cut so it hangs from the shoulder, not from the buttons. You can wear it open, sit in it for a whole meeting and still have it look right in the evening.", "We make the trousers with a slightly higher rise and a straight leg. It is a quiet silhouette, and it works with sneakers as well as with leather."] },
  { slug: "street-culture-and-fabric", title: "Street culture, formal fabric", tag: "Culture", date: "14 November 2026", image: img("24"), read: "4 min",
    body: ["Collection 003 started with a question: what happens when you cut a puffer from the same nylon that we use for rain coats, and cut a cargo pant from wool?", "The result is a set of pieces that are hard to place. They are not quite sport and not quite formal, and that is the point. We wanted clothes that move between a gallery opening and a bus stop.", "The acid green you see on the zip pulls and the label is the same shade across the collection. It is the only loud note, and it is meant to be small."] },
  { slug: "care-guide", title: "How to look after wool and leather", tag: "Care", date: "20 November 2026", image: img("10"), read: "3 min",
    body: ["Wool does not need washing as often as you think. Air it overnight, brush it in the direction of the weave and use a steamer for creases.", "Leather likes a little moisture. Twice a year, wipe it with a damp cloth and apply a thin layer of conditioner. Store it on a wide hanger, away from direct heat.", "Knits should be folded, never hung. If you must wash them, use cold water and dry flat."] },
  { slug: "building-a-wardrobe", title: "Ten pieces that make a wardrobe", tag: "Style", date: "25 November 2026", image: img("36"), read: "6 min",
    body: ["We do not believe in capsule wardrobes as a rule, but we do believe in repetition. The pieces you wear most are the ones that go with everything you own.", "Start with a good tee, a pair of trousers that fit and one coat you would be happy to wear for ten years. Add a knit, a jacket in leather or nylon and a pair of clean white sneakers.", "Everything after that is for fun. Buy the yellow puffer."] },
];

export const ARCHIVE_PIECES = (c: number) => PRODUCTS.filter((p) => p.collection === c);
export const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;
export const DROP_DATE = "2026-12-18T18:00:00+02:00";
export const FAMILY_HEX: Record<string, string> = { Black: "#111111", White: "#F1F0EC", Red: "#B3243C", Blue: "#2A56FF", Yellow: "#F2C500", Green: "#5C6B55", Brown: "#9A5B34", Purple: "#4A1A6B", Pink: "#E5BFCB" };
