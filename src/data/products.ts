export type VariantId = "double-set" | "double-comforter" | "single" | "piece";

export type ProductVariant = {
  id: VariantId;
  label: string;
  shortLabel: string;
  description: string;
  dimensions: string;
  mrp: number;
  price: number;
  skuSuffix: string;
};

/** Fixed India SKU pricing (blankets) — GST included, delivery extra */
export type ProductOffer = ProductVariant & {
  weight: string;
  bedSize: "double" | "single" | "baby";
  deliveryNote: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  designCode: string;
  /** Official collections from San Marco product sheet */
  collection: "Venice" | "Alberta" | "Tiffany" | "Plain" | "Print" | "Baby";
  category: "striped" | "floral" | "solid" | "plain" | "print" | "baby";
  tagline: string;
  description: string;
  colours: string;
  pattern: string;
  fabric: string;
  filling: string;
  features: string[];
  washCare: string;
  image: string;
  gallery: string[];
  /** When set, product sells as a single fixed-price SKU (blankets) */
  offer?: ProductOffer;
  featured?: boolean;
  newArrival?: boolean;
  bestseller?: boolean;
};

export const VARIANTS: ProductVariant[] = [
  {
    id: "double-set",
    label: "Double Bed Set",
    shortLabel: "Double Set",
    description: "Comforter + bed sheet & 2 pillow covers",
    dimensions: "Comforter 220 × 240 cm · Bedsheet & pillow covers included",
    mrp: 4999,
    price: 2399,
    skuSuffix: "DB-SET",
  },
  {
    id: "double-comforter",
    label: "Double Bed Comforter",
    shortLabel: "Double Comforter",
    description: "Comforter only — without bed sheet & pillow covers",
    dimensions: "Comforter 220 × 240 cm",
    mrp: 3999,
    price: 1499,
    skuSuffix: "DB",
  },
  {
    id: "single",
    label: "Single Bed Comforter",
    shortLabel: "Single",
    description: "Single bed comforter",
    dimensions: "Comforter 150 × 230 cm",
    mrp: 2999,
    price: 1299,
    skuSuffix: "SB",
  },
];

export const BRAND = {
  name: "San Marco",
  tagline: "Premium Bedding & Comforters",
  slogan: "Wrap Yourself in Everyday Luxury",
  email: "sanmarcofurnishings@gmail.com",
  phone: "+91 99929 29440",
  phoneAlt: "+91 90349 75500",
  whatsapp: "919992929440",
  marketedBy: "KARM BABA Ventures Pvt. Ltd.",
  address: "829, Sector-18, Panipat, Haryana 132103",
};

const sharedFeatures = [
  "Soft & Cozy microfibre loft",
  "Breathable premium poly-cotton shell",
  "Reversible two-tone finish",
  "All-season comfort",
  "Gift-ready reusable carry bag",
  "Made in India",
];

const blanketFeatures = [
  "Plush Mink / Raschel finish",
  "Dense, warm loft for Indian winters",
  "GST included in listed price",
  "Delivery charged extra at checkout",
  "Sold by KARM — Made in India",
  "2nd quality available on request",
];

function blanketOffer(opts: {
  label: string;
  weight: string;
  bedSize: ProductOffer["bedSize"];
  mrp: number;
  price: number;
  skuSuffix: string;
  dimensions: string;
}): ProductOffer {
  return {
    id: "piece",
    label: opts.label,
    shortLabel: opts.weight,
    description: `${opts.label} · per piece`,
    dimensions: opts.dimensions,
    mrp: opts.mrp,
    price: opts.price,
    skuSuffix: opts.skuSuffix,
    weight: opts.weight,
    bedSize: opts.bedSize,
    deliveryNote: "Inclusive of GST · Delivery extra",
  };
}

export const products: Product[] = [
  {
    id: "sm-ven-01",
    slug: "sunshine-teal-stripe",
    name: "Sunshine Teal Stripe",
    designCode: "NEW01",
    collection: "Venice",
    category: "striped",
    tagline: "Bold coastal stripes for a sunlit bedroom",
    description:
      "A contemporary striped comforter in mustard, teal, navy and cream — tailored for festive gifting and everyday elegance. Soft, lightweight loft that feels plush without the weight.",
    colours: "Yellow / Teal / Navy / Cream",
    pattern: "Bold horizontal stripes",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/sunshine-teal-stripe.jpg",
    gallery: [
      "/products/sunshine-teal-stripe.jpg",
      "/products/lifestyle-set-1.jpg",
      "/products/closeup-fabric.jpg",
      "/products/gift-bag.jpg",
    ],
    featured: true,
    newArrival: true,
    bestseller: true,
  },
  {
    id: "sm-tif-01",
    slug: "tiffany-peach-rust",
    name: "Tiffany Peach & Rust",
    designCode: "NEW02",
    collection: "Venice",
    category: "striped",
    tagline: "Warm peach and rust for intimate evenings",
    description:
      "Soft peach and rust tones layered into a refined striped story — ideal for guest rooms, bridal gifting and hospitality suites.",
    colours: "Peach / Rust / Cream",
    pattern: "Contemporary striped colour-block",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/tiffany-peach-rust.jpg",
    gallery: [
      "/products/tiffany-peach-rust.jpg",
      "/products/lifestyle-set-2.jpg",
      "/products/gift-bag.jpg",
    ],
    featured: true,
    newArrival: true,
  },
  {
    id: "sm-alb-01",
    slug: "grey-blossom",
    name: "Grey Blossom",
    designCode: "FL01",
    collection: "Alberta",
    category: "floral",
    tagline: "Quiet florals on cream for timeless calm",
    description:
      "Delicate grey-lavender blossoms across a cream ground, finished with a textured reverse. A serene floral for year-round sleep.",
    colours: "Cream / Lavender-grey floral, grey check reverse",
    pattern: "Lavender-grey floral vine",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/grey-blossom.jpg",
    gallery: ["/products/grey-blossom.jpg", "/products/gift-bag.jpg"],
    featured: true,
    bestseller: true,
  },
  {
    id: "sm-alb-02",
    slug: "rust-indigo-daisy",
    name: "Rust & Indigo Daisy",
    designCode: "FL02",
    collection: "Alberta",
    category: "floral",
    tagline: "Petals in rust and indigo for lively rooms",
    description:
      "A ditsy daisy print in rust, indigo and cream — cheerful yet polished, made for festive bedrooms and thoughtful corporate gifts.",
    colours: "Beige / Multicolour ditsy floral, beige damask reverse",
    pattern: "Red-blue-white ditsy floral",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/rust-indigo-daisy.jpg",
    gallery: ["/products/rust-indigo-daisy.jpg", "/products/gift-bag.jpg"],
    featured: true,
  },
  {
    id: "sm-alb-03",
    slug: "mocha-chevron-bloom",
    name: "Mocha Chevron Bloom",
    designCode: "FL03",
    collection: "Alberta",
    category: "floral",
    tagline: "Warm mocha florals with geometric reverse",
    description:
      "Brown rose-vine florals on cream with a geometric reverse — earthy luxury that layers beautifully with wood and brass interiors.",
    colours: "Cream / Brown floral, brown geometric reverse",
    pattern: "Brown rose-vine floral",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/mocha-chevron-bloom.jpg",
    gallery: ["/products/mocha-chevron-bloom.jpg", "/products/gift-bag.jpg"],
  },
  {
    id: "sm-alb-04",
    slug: "lavender-mist",
    name: "Lavender Mist",
    designCode: "FL04",
    collection: "Alberta",
    category: "floral",
    tagline: "Soft lavender vines for restful nights",
    description:
      "Misty lavender florals with a grey check reverse — a quiet, spa-like comforter designed for restorative sleep.",
    colours: "Cream / Lavender-grey floral, grey check reverse",
    pattern: "Lavender-grey floral vine",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/lavender-mist.jpg",
    gallery: ["/products/lavender-mist.jpg", "/products/gift-bag.jpg"],
  },
  {
    id: "sm-alb-05",
    slug: "rose-blush-garden",
    name: "Rose Blush Garden",
    designCode: "FL05",
    collection: "Alberta",
    category: "floral",
    tagline: "Blush daisies for romantic bedrooms",
    description:
      "Pink daisy florals on taupe with a pink check reverse — romantic, gift-ready, and soft enough for everyday use.",
    colours: "Pink / Taupe floral, pink check reverse",
    pattern: "Pink daisy floral on taupe",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/rose-blush-garden.jpg",
    gallery: ["/products/rose-blush-garden.jpg", "/products/gift-bag.jpg"],
    bestseller: true,
  },
  {
    id: "sm-alb-06",
    slug: "caramel-spring",
    name: "Caramel Spring",
    designCode: "FL06",
    collection: "Alberta",
    category: "floral",
    tagline: "Tan blossoms with a checkable reverse",
    description:
      "Tan floral blossoms with a brown check reverse — caramel warmth that suits both modern and classic homes.",
    colours: "Beige / Tan floral, brown check reverse",
    pattern: "Tan floral blossom print",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/caramel-spring.jpg",
    gallery: ["/products/caramel-spring.jpg", "/products/gift-bag.jpg"],
  },
  {
    id: "sm-sol-01",
    slug: "sage-green",
    name: "Sage Green",
    designCode: "SD01",
    collection: "Tiffany",
    category: "solid",
    tagline: "Two-tone sage for calm, curated spaces",
    description:
      "A reversible sage-to-forest solid comforter — understated luxury for those who prefer colour over print.",
    colours: "Sage / Forest Green",
    pattern: "Plain, two-tone reversible",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/sage-green.jpg",
    gallery: ["/products/sage-green.jpg", "/products/gift-bag.jpg"],
    featured: true,
  },
  {
    id: "sm-sol-02",
    slug: "mist-blue",
    name: "Mist Blue",
    designCode: "SD02",
    collection: "Tiffany",
    category: "solid",
    tagline: "Cool mist blue with a deeper reverse",
    description:
      "Sky-to-navy reversible comfort — crisp, hotel-like, and easy to style with white linens.",
    colours: "Sky Blue / Navy",
    pattern: "Plain, two-tone reversible",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/mist-blue.jpg",
    gallery: ["/products/mist-blue.jpg", "/products/gift-bag.jpg"],
  },
  {
    id: "sm-sol-03",
    slug: "latte-beige",
    name: "Latte Beige",
    designCode: "SD03",
    collection: "Tiffany",
    category: "solid",
    tagline: "Warm latte neutrals for quiet luxury",
    description:
      "Latte beige reversible solid — the versatile foundation piece for any San Marco bedroom edit.",
    colours: "Latte Beige / Warm Taupe",
    pattern: "Plain, two-tone reversible",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/latte-beige.jpg",
    gallery: ["/products/latte-beige.jpg", "/products/gift-bag.jpg"],
    bestseller: true,
  },
  {
    id: "sm-sol-04",
    slug: "blush-peach",
    name: "Blush Peach",
    designCode: "SD04",
    collection: "Tiffany",
    category: "solid",
    tagline: "Soft blush peach with rose reverse",
    description:
      "Blush-to-rose reversible comfort — gentle colour for bridal suites, guest rooms and soft modern homes.",
    colours: "Blush Pink / Rose",
    pattern: "Plain, two-tone reversible",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/blush-peach.jpg",
    gallery: ["/products/blush-peach.jpg", "/products/gift-bag.jpg"],
  },
  {
    id: "sm-sol-05",
    slug: "denim-blue",
    name: "Denim Blue",
    designCode: "SD05",
    collection: "Tiffany",
    category: "solid",
    tagline: "Deep denim blue with navy depth",
    description:
      "Denim-to-navy reversible solid — a confident classic that photographs beautifully and wears for years.",
    colours: "Denim Blue / Navy",
    pattern: "Plain, two-tone reversible",
    fabric: "Premium poly-cotton soft-finish shell",
    filling: "Hollow conjugated siliconised microfibre fill (~150 GSM)",
    features: sharedFeatures,
    washCare: "Gentle machine wash cold or dry clean. Mild detergent, no bleach, shade dry.",
    image: "/products/denim-blue.jpg",
    gallery: ["/products/denim-blue.jpg", "/products/gift-bag.jpg"],
  },

  // ——— Blankets (Tarun price list · GST incl. · delivery extra) ———
  {
    id: "sm-pln-love-5",
    slug: "love-plain-5kg",
    name: "Love Plain",
    designCode: "LP5",
    collection: "Plain",
    category: "plain",
    tagline: "Double bed · 5 kg double-ply warmth",
    description:
      "Our heaviest double-bed plain blanket — dense 5 kg double-ply loft for peak winter nights. Soft embossed Mink finish in rich, gift-ready colourways.",
    colours: "Assorted plain colourways",
    pattern: "Plain embossed geometric",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "5 kg double-ply blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/love-plain-5kg.jpg",
    gallery: [
      "/products/love-plain-5kg.jpg",
      "/products/plain-champagne.jpg",
      "/products/plain-olive.jpg",
      "/products/plain-orange.jpg",
    ],
    offer: blanketOffer({
      label: "Double Bed · Love Plain 5 kg",
      weight: "5 kg",
      bedSize: "double",
      mrp: 2999,
      price: 1999,
      skuSuffix: "LP-5KG",
      dimensions: "Double bed size · 5 kg double-ply",
    }),
    featured: true,
    newArrival: true,
    bestseller: true,
  },
  {
    id: "sm-prt-pleasure-5",
    slug: "pleasure-print-5kg",
    name: "Pleasure Print",
    designCode: "PP5",
    collection: "Print",
    category: "print",
    tagline: "Double bed · 5 kg statement print",
    description:
      "A bold double-bed print blanket at a full 5 kg — floral and geometric panels with a plush Mink hand-feel for festive bedrooms and winter gifting.",
    colours: "Multi print on deep grounds",
    pattern: "Print panel with decorative border",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "5 kg print blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/pleasure-print-5kg.jpg",
    gallery: [
      "/products/pleasure-print-5kg.jpg",
      "/products/print-grey-floral.jpg",
      "/products/kesari-print-3-8kg.jpg",
    ],
    offer: blanketOffer({
      label: "Double Bed · Pleasure Print 5 kg",
      weight: "5 kg",
      bedSize: "double",
      mrp: 2999,
      price: 1999,
      skuSuffix: "PP-5KG",
      dimensions: "Double bed size · 5 kg",
    }),
    featured: true,
    newArrival: true,
  },
  {
    id: "sm-prt-kesari-38",
    slug: "kesari-print-3-8kg",
    name: "Kesari Print",
    designCode: "KP38",
    collection: "Print",
    category: "print",
    tagline: "Double bed · 3.8 kg kesari print",
    description:
      "Warm kesari-inspired print on a plush 3.8 kg double-bed blanket — lighter than the 5 kg line, still substantial for North Indian winters.",
    colours: "Kesari / burgundy print story",
    pattern: "Floral-geometric print panel",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "3.8 kg print blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/kesari-print-3-8kg.jpg",
    gallery: ["/products/kesari-print-3-8kg.jpg", "/products/pleasure-print-5kg.jpg"],
    offer: blanketOffer({
      label: "Double Bed · Kesari Print 3.8 kg",
      weight: "3.8 kg",
      bedSize: "double",
      mrp: 2199,
      price: 1449,
      skuSuffix: "KP-3.8KG",
      dimensions: "Double bed size · 3.8 kg",
    }),
    featured: true,
    bestseller: true,
  },
  {
    id: "sm-pln-bindas-25",
    slug: "bindas-plain-2-5kg",
    name: "Bindas Plain",
    designCode: "BP25",
    collection: "Plain",
    category: "plain",
    tagline: "Double bed · 2.5 kg everyday plain",
    description:
      "A mid-weight 2.5 kg double-bed plain blanket — easy daily warmth with an embossed Mink texture in rich solid colourways.",
    colours: "Assorted plain colourways",
    pattern: "Plain embossed geometric",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "2.5 kg plain blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/bindas-plain-2-5kg.jpg",
    gallery: [
      "/products/bindas-plain-2-5kg.jpg",
      "/products/jio-plain-1-9kg.jpg",
      "/products/plain-olive.jpg",
    ],
    offer: blanketOffer({
      label: "Double Bed · Bindas Plain 2.5 kg",
      weight: "2.5 kg",
      bedSize: "double",
      mrp: 1499,
      price: 999,
      skuSuffix: "BP-2.5KG",
      dimensions: "Double bed size · 2.5 kg",
    }),
    newArrival: true,
    bestseller: true,
  },
  {
    id: "sm-prt-love-india-25",
    slug: "love-india-2-5kg",
    name: "Love India",
    designCode: "LI25",
    collection: "Print",
    category: "print",
    tagline: "Double bed · 2.5 kg India print",
    description:
      "A 2.5 kg double-bed print blanket with floral and geometric panels — festive colour for guest rooms and thoughtful gifting.",
    colours: "Multi print on navy / cream grounds",
    pattern: "India-inspired print panel",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "2.5 kg print blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/love-india-2-5kg.jpg",
    gallery: [
      "/products/love-india-2-5kg.jpg",
      "/products/print-grey-floral.jpg",
      "/products/pleasure-print-5kg.jpg",
    ],
    offer: blanketOffer({
      label: "Double Bed · Love India 2.5 kg",
      weight: "2.5 kg",
      bedSize: "double",
      mrp: 1499,
      price: 999,
      skuSuffix: "LI-2.5KG",
      dimensions: "Double bed size · 2.5 kg",
    }),
    featured: true,
  },
  {
    id: "sm-pln-jio-19",
    slug: "jio-plain-1-9kg",
    name: "Jio Plain",
    designCode: "JP19",
    collection: "Plain",
    category: "plain",
    tagline: "Double bed · 1.9 kg light plain",
    description:
      "Light 1.9 kg double-bed plain blanket — breathable winter layer for milder nights and AC rooms, with the same embossed Mink finish.",
    colours: "Assorted plain colourways",
    pattern: "Plain embossed geometric",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "1.9 kg plain blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/jio-plain-1-9kg.jpg",
    gallery: [
      "/products/jio-plain-1-9kg.jpg",
      "/products/bindas-plain-2-5kg.jpg",
      "/products/plain-orange.jpg",
    ],
    offer: blanketOffer({
      label: "Double Bed · Jio Plain 1.9 kg",
      weight: "1.9 kg",
      bedSize: "double",
      mrp: 1099,
      price: 699,
      skuSuffix: "JP-1.9KG",
      dimensions: "Double bed size · 1.9 kg",
    }),
    newArrival: true,
  },
  {
    id: "sm-pln-love-32",
    slug: "love-plain-3-2kg",
    name: "Love Plain Single",
    designCode: "LP32",
    collection: "Plain",
    category: "plain",
    tagline: "Single bed · 3.2 kg plain",
    description:
      "Single-bed Love Plain at 3.2 kg — substantial warmth for one sleeper, embossed Mink texture, gift-ready colourways.",
    colours: "Assorted plain colourways",
    pattern: "Plain embossed geometric",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "3.2 kg plain blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/love-plain-3-2kg.jpg",
    gallery: [
      "/products/love-plain-3-2kg.jpg",
      "/products/simba-plain-1-6kg.jpg",
      "/products/plain-champagne.jpg",
    ],
    offer: blanketOffer({
      label: "Single Bed · Love Plain 3.2 kg",
      weight: "3.2 kg",
      bedSize: "single",
      mrp: 1999,
      price: 1349,
      skuSuffix: "LP-3.2KG",
      dimensions: "Single bed size · 3.2 kg",
    }),
    featured: true,
  },
  {
    id: "sm-pln-simba-16",
    slug: "simba-plain-1-6kg",
    name: "Simba Plain",
    designCode: "SP16",
    collection: "Plain",
    category: "plain",
    tagline: "Single bed · 1.6 kg light plain",
    description:
      "Light 1.6 kg single-bed plain blanket — everyday comfort for hostels, kids’ rooms and milder climates.",
    colours: "Assorted plain colourways",
    pattern: "Plain embossed geometric",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "1.6 kg plain blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/simba-plain-1-6kg.jpg",
    gallery: [
      "/products/simba-plain-1-6kg.jpg",
      "/products/love-plain-3-2kg.jpg",
      "/products/plain-olive.jpg",
    ],
    offer: blanketOffer({
      label: "Single Bed · Simba Plain 1.6 kg",
      weight: "1.6 kg",
      bedSize: "single",
      mrp: 999,
      price: 649,
      skuSuffix: "SP-1.6KG",
      dimensions: "Single bed size · 1.6 kg",
    }),
    bestseller: true,
  },
  {
    id: "sm-prt-true-love-13",
    slug: "true-love-print-1-3kg",
    name: "True Love Print",
    designCode: "TL13",
    collection: "Print",
    category: "print",
    tagline: "Single bed · 1.3 kg romantic print",
    description:
      "A soft 1.3 kg single-bed print blanket with romantic floral motifs — ideal for gifting and lighter winter use.",
    colours: "Pink / magenta floral print",
    pattern: "Floral print panel",
    fabric: "Premium Mink / Raschel blanket fabric",
    filling: "1.3 kg print blanket (no separate fill)",
    features: blanketFeatures,
    washCare: "Gentle hand or machine wash cold. Mild detergent, no bleach, shade dry. Do not iron hot.",
    image: "/products/true-love-print-1-3kg.jpg",
    gallery: [
      "/products/true-love-print-1-3kg.jpg",
      "/products/print-palm.jpg",
      "/products/print-chevron.jpg",
    ],
    offer: blanketOffer({
      label: "Single Bed · True Love Print 1.3 kg",
      weight: "1.3 kg",
      bedSize: "single",
      mrp: 799,
      price: 499,
      skuSuffix: "TL-1.3KG",
      dimensions: "Single bed size · 1.3 kg",
    }),
    newArrival: true,
  },
  {
    id: "sm-baby-plain",
    slug: "baby-blanket-plain",
    name: "Baby Blanket Plain",
    designCode: "BB-PL",
    collection: "Baby",
    category: "baby",
    tagline: "Soft plain baby blanket",
    description:
      "A soft plain baby blanket for nurseries and naming ceremonies — gentle Mink hand-feel at an approachable price. GST included; delivery extra.",
    colours: "Assorted soft plains",
    pattern: "Plain",
    fabric: "Soft Mink baby blanket fabric",
    filling: "Lightweight baby blanket",
    features: [
      ...blanketFeatures.slice(0, 4),
      "Sized for cribs & prams",
      "Made in India",
    ],
    washCare: "Gentle hand wash cold preferred. Mild detergent, no bleach, shade dry.",
    image: "/products/baby-plain.jpg",
    gallery: ["/products/baby-plain.jpg", "/products/simba-plain-1-6kg.jpg"],
    offer: blanketOffer({
      label: "Baby Blanket · Plain",
      weight: "Baby",
      bedSize: "baby",
      mrp: 299,
      price: 120,
      skuSuffix: "BB-PLAIN",
      dimensions: "Baby / crib size · plain",
    }),
    newArrival: true,
    bestseller: true,
  },
  {
    id: "sm-baby-print",
    slug: "baby-blanket-print",
    name: "Baby Blanket Print",
    designCode: "BB-PR",
    collection: "Baby",
    category: "baby",
    tagline: "Soft print baby blanket",
    description:
      "A cheerful print baby blanket for gifting — soft Mink finish with playful colour. GST included; delivery extra.",
    colours: "Assorted baby prints",
    pattern: "Print",
    fabric: "Soft Mink baby blanket fabric",
    filling: "Lightweight baby blanket",
    features: [
      ...blanketFeatures.slice(0, 4),
      "Sized for cribs & prams",
      "Made in India",
    ],
    washCare: "Gentle hand wash cold preferred. Mild detergent, no bleach, shade dry.",
    image: "/products/baby-print.jpg",
    gallery: ["/products/baby-print.jpg", "/products/true-love-print-1-3kg.jpg"],
    offer: blanketOffer({
      label: "Baby Blanket · Print",
      weight: "Baby",
      bedSize: "baby",
      mrp: 399,
      price: 139,
      skuSuffix: "BB-PRINT",
      dimensions: "Baby / crib size · print",
    }),
    newArrival: true,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getVariant(id: VariantId) {
  return VARIANTS.find((v) => v.id === id) ?? VARIANTS[0];
}

/** India list price for cards / quick-add — fixed offer or default comforter set */
export function productListPrice(product: Product) {
  if (product.offer) {
    return { price: product.offer.price, mrp: product.offer.mrp, label: product.offer.shortLabel };
  }
  const v = VARIANTS[0];
  return { price: v.price, mrp: v.mrp, label: v.shortLabel };
}

export function productVariants(product: Product): ProductVariant[] {
  if (product.offer) return [product.offer];
  return VARIANTS;
}

export function relatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, limit);
}
