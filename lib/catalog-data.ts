// lib/catalog-data.ts
export interface MisoProduct {
  id: string;
  variantId: string;
  title: string;
  material: "S. Steel" | "Sterling Silver" | "Silver Coated" | "Accessory";
  price: number;
  pricePrefix?: string;
  badge?: string;
  section:
    | "accessories"
    | "most_wanted"
    | "pierce_free"
    | "bracelets"
    | "personality"
    | "whats_new";
  images: string[];
}

export interface MisoReel {
  id: string;
  tag: string;
  caption: string;
  productTitle: string;
  material: string;
  price: number;
  variantId: string;
  poster: string;
}

export interface CompleteLook {
  id: string;
  title: string;
  subtitle: string;
  heroImage: string;
  items: {
    variantId: string;
    productId: string;
    title: string;
    material: string;
    price: number;
    image: string;
    hotspotX: string;
    hotspotY: string;
  }[];
}

export const MISO_PRODUCTS: MisoProduct[] = [
  // Top Accessories Row
  {
    id: "acc-1",
    variantId: "var-acc-1",
    title: "COFFEE OR D*E CAP",
    material: "Accessory",
    price: 1220,
    section: "accessories",
    images: [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "acc-2",
    variantId: "var-acc-2",
    title: "MELT LIGHTER CASE",
    material: "Accessory",
    price: 1999,
    section: "accessories",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "acc-3",
    variantId: "var-acc-3",
    title: "MONEY CLIP #2",
    material: "Accessory",
    price: 520,
    section: "accessories",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "acc-4",
    variantId: "var-acc-4",
    title: "SOBER FLASK",
    material: "Accessory",
    price: 1020,
    section: "accessories",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    ],
  },

  // Most Wanted
  {
    id: "mw-1",
    variantId: "var-mw-1",
    title: "Block Chain Bracelet (Silver)",
    material: "S. Steel",
    price: 520,
    section: "most_wanted",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "mw-2",
    variantId: "var-mw-2",
    title: "Silver Ring Band",
    material: "S. Steel",
    price: 520,
    section: "most_wanted",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "mw-3",
    variantId: "var-mw-3",
    title: "Spiga Bracelet",
    material: "S. Steel",
    price: 620,
    section: "most_wanted",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "mw-4",
    variantId: "var-mw-4",
    title: "Flame Drop Necklace",
    material: "S. Steel",
    price: 1299,
    section: "most_wanted",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    ],
  },

  // Pierce-Free Cuffs
  {
    id: "pf-1",
    variantId: "var-pf-1",
    title: "Thorn Cuff",
    material: "S. Steel",
    price: 520,
    section: "pierce_free",
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "pf-2",
    variantId: "var-pf-2",
    title: "Silver Croissant Cuff",
    material: "Silver Coated",
    price: 599,
    section: "pierce_free",
    images: [
      "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "pf-3",
    variantId: "var-pf-3",
    title: "Criss Cross Cuff",
    material: "Silver Coated",
    price: 699,
    section: "pierce_free",
    images: [
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "pf-4",
    variantId: "var-pf-4",
    title: "Ear Cuff",
    material: "Sterling Silver",
    price: 820,
    badge: "925 SILVER",
    section: "pierce_free",
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80",
    ],
  },

  // Everyday Bracelets
  {
    id: "eb-1",
    variantId: "var-eb-1",
    title: "Block Chain Bracelet (Silver)",
    material: "S. Steel",
    price: 520,
    section: "bracelets",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "eb-2",
    variantId: "var-eb-2",
    title: "Micro Rope Bracelet (Golden)",
    material: "S. Steel",
    price: 720,
    section: "bracelets",
    images: [
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "eb-3",
    variantId: "var-eb-3",
    title: "Spiga Bracelet",
    material: "S. Steel",
    price: 620,
    section: "bracelets",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "eb-4",
    variantId: "var-eb-4",
    title: "Micro Circular Bracelet",
    material: "S. Steel",
    price: 520,
    section: "bracelets",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    ],
  },

  // Pick A Personality (925 Sterling Silver)
  {
    id: "pp-1",
    variantId: "var-pp-1",
    title: "Eagle Pendant",
    material: "Sterling Silver",
    price: 2320,
    pricePrefix: "From",
    badge: "925 SILVER",
    section: "personality",
    images: [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "pp-2",
    variantId: "var-pp-2",
    title: "Mountain Pendant",
    material: "Sterling Silver",
    price: 1720,
    pricePrefix: "From",
    badge: "925 SILVER",
    section: "personality",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "pp-3",
    variantId: "var-pp-3",
    title: "Waves Pendant",
    material: "Sterling Silver",
    price: 1720,
    pricePrefix: "From",
    badge: "925 SILVER",
    section: "personality",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "pp-4",
    variantId: "var-pp-4",
    title: "Noir Pendant",
    material: "Sterling Silver",
    price: 1999,
    pricePrefix: "From",
    badge: "925 SILVER",
    section: "personality",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    ],
  },

  // What's New
  {
    id: "wn-1",
    variantId: "var-wn-1",
    title: "Golden Anchor Bracelet",
    material: "S. Steel",
    price: 999,
    section: "whats_new",
    images: [
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "wn-2",
    variantId: "var-wn-2",
    title: "Thick Blocks Bracelet",
    material: "S. Steel",
    price: 999,
    section: "whats_new",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "wn-3",
    variantId: "var-wn-3",
    title: "Thick Anchor Bracelet",
    material: "S. Steel",
    price: 1099,
    section: "whats_new",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "wn-4",
    variantId: "var-wn-4",
    title: "Fleur De Lis Bracelet",
    material: "S. Steel",
    price: 699,
    section: "whats_new",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    ],
  },
];

// 10 Compact Vertical Reels
export const SHOP_THE_LOOK_REELS: MisoReel[] = [
  {
    id: "reel-1",
    tag: "925 LUXE",
    caption: "HANDCRAFTED IN 92.5% SILVER",
    productTitle: "Waves Pendant",
    material: "925 Sterling Silver",
    price: 1720,
    variantId: "var-pp-3",
    poster:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-2",
    tag: "BESTSELLER",
    caption: "HEAVY LAYERING CHAIN",
    productTitle: "Barbed Cross Pendant",
    material: "S. Steel",
    price: 1220,
    variantId: "var-mw-4",
    poster:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-3",
    tag: "PIERCE-FREE",
    caption: "NO PIERCING? NO PROBLEM",
    productTitle: "Arc Cuff",
    material: "S. Steel",
    price: 520,
    variantId: "var-pf-1",
    poster:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-4",
    tag: "STREETWEAR",
    caption: "DISTRESSED COTTON FIT",
    productTitle: "Coffee or d*e Cap",
    material: "Accessory",
    price: 1220,
    variantId: "var-acc-1",
    poster:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-5",
    tag: "925 SILVER",
    caption: "ICED ZIRCONIA DETAIL",
    productTitle: "Iced Cross Hoop",
    material: "925 Sterling Silver",
    price: 1220,
    variantId: "var-pf-4",
    poster:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-6",
    tag: "HARDWARE",
    caption: "CHROME SCULPTED ARMOR",
    productTitle: "Melt Lighter Case",
    material: "Accessory",
    price: 1999,
    variantId: "var-acc-2",
    poster:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-7",
    tag: "WRIST STACK",
    caption: "WATERPROOF DAILY WEAR",
    productTitle: "Block Chain Bracelet",
    material: "S. Steel",
    price: 520,
    variantId: "var-mw-1",
    poster:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-8",
    tag: "925 LUXE",
    caption: "GENERATIONAL WEALTH CODED",
    productTitle: "Eagle Pendant",
    material: "925 Sterling Silver",
    price: 2320,
    variantId: "var-pp-1",
    poster:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-9",
    tag: "RING STACK",
    caption: "MIRROR POLISHED BAND",
    productTitle: "Silver Ring Band",
    material: "S. Steel",
    price: 520,
    variantId: "var-mw-2",
    poster:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-10",
    tag: "GOLD TONE",
    caption: "18K PVD GOLDEN FINISH",
    productTitle: "Micro Rope Bracelet",
    material: "S. Steel",
    price: 720,
    variantId: "var-eb-2",
    poster:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=600&q=80",
  },
];

// Curated Multi-Product "Shop The Look" Editorial Fits
export const COMPLETE_LOOK_FITS: CompleteLook[] = [
  {
    id: "fit-1",
    title: "LOOK 01 // THE 925 SILVER STACK",
    subtitle: "Layered Sterling Silver Neckpiece + Wrist & Ear Cuff Combo",
    heroImage:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85",
    items: [
      {
        variantId: "var-pp-3",
        productId: "pp-3",
        title: "Waves Pendant",
        material: "925 Sterling Silver",
        price: 1720,
        image:
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80",
        hotspotX: "48%",
        hotspotY: "42%",
      },
      {
        variantId: "var-mw-1",
        productId: "mw-1",
        title: "Block Chain Bracelet",
        material: "S. Steel",
        price: 520,
        image:
          "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=400&q=80",
        hotspotX: "68%",
        hotspotY: "68%",
      },
      {
        variantId: "var-pf-4",
        productId: "pf-4",
        title: "Sterling Ear Cuff",
        material: "925 Sterling Silver",
        price: 820,
        image:
          "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=400&q=80",
        hotspotX: "32%",
        hotspotY: "25%",
      },
    ],
  },
  {
    id: "fit-2",
    title: "LOOK 02 // AFTERHOURS HARDWARE",
    subtitle: "Heavy Chrome Accessories + Flame Drop Statement Chain",
    heroImage:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
    items: [
      {
        variantId: "var-acc-2",
        productId: "acc-2",
        title: "Melt Lighter Case",
        material: "Chrome Hardware",
        price: 1999,
        image:
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80",
        hotspotX: "38%",
        hotspotY: "60%",
      },
      {
        variantId: "var-mw-4",
        productId: "mw-4",
        title: "Flame Drop Necklace",
        material: "S. Steel",
        price: 1299,
        image:
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80",
        hotspotX: "54%",
        hotspotY: "36%",
      },
      {
        variantId: "var-mw-2",
        productId: "mw-2",
        title: "Silver Ring Band",
        material: "S. Steel",
        price: 520,
        image:
          "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80",
        hotspotX: "64%",
        hotspotY: "76%",
      },
    ],
  },
];

export const HOMIE_REVIEWS = [
  {
    id: "rev-1",
    title: "Daily Driver",
    comment: "Golden Cube Chain never tarnishes even in the gym.",
    author: "Bonani Borgohain",
    item: "Golden Cube Chain",
  },
  {
    id: "rev-2",
    title: "Zero Piercing Needed",
    comment: "Cool af. Fits snug on the ear without pinching.",
    author: "Dax",
    item: "Gothic Punk Earring - Pierced",
  },
  {
    id: "rev-3",
    title: "Knotted Ring",
    comment: "My boyfriend loved the ring!! Packaging felt super luxury.",
    author: "Angeline Binu Mathew",
    item: "Knotted Ring",
  },
];
