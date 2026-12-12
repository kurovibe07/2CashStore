import { getSupabase } from "@/lib/supabase";
import type { Category, Catalogue, IconKey, Product } from "@/lib/types";

/**
 * Bundled catalogue used when no Supabase project is configured (or the
 * `products` table is empty / unreachable). Prices are in cents.
 */
export const SEED_PRODUCTS: Product[] = [
  {
    id: "seed-steam-50",
    slug: "steam-wallet-50",
    name: "Steam Wallet $50",
    brand: "Steam",
    category: "Gaming",
    summary: "Top up your Steam wallet and buy any game, DLC or in-game item.",
    description:
      "A $50 Steam Wallet code delivered to your inbox the moment checkout completes. Codes are region-flexible global keys and can be redeemed from the Steam client or the web store.",
    price: 4750,
    compareAtPrice: 5000,
    rating: 4.9,
    reviewCount: 2841,
    stock: 240,
    delivery: "instant",
    accent: "from-sky-500 to-indigo-600",
    icon: "gamepad",
    tags: ["steam", "wallet", "pc gaming"],
    featured: true,
  },
  {
    id: "seed-psn-50",
    slug: "playstation-store-50",
    name: "PlayStation Store $50",
    brand: "PlayStation",
    category: "Gaming",
    summary: "Credit for PS5 and PS4 games, add-ons and PlayStation Plus.",
    description:
      "Redeem this $50 PlayStation Store card on your PSN account to pick up new releases, season passes or extend PlayStation Plus. Delivered instantly after payment.",
    price: 4650,
    compareAtPrice: 5000,
    rating: 4.8,
    reviewCount: 1633,
    stock: 180,
    delivery: "instant",
    accent: "from-blue-600 to-cyan-500",
    icon: "gamepad",
    tags: ["playstation", "psn", "console"],
    featured: true,
  },
  {
    id: "seed-xbox-50",
    slug: "xbox-gift-card-50",
    name: "Xbox Gift Card $50",
    brand: "Xbox",
    category: "Gaming",
    summary: "Game Pass, titles and in-game currency for Xbox and PC.",
    description:
      "Spend your $50 Xbox credit on Game Pass Ultimate, first-party titles or in-game currency. Works on Xbox Series X|S, Xbox One and the PC Xbox app.",
    price: 4700,
    compareAtPrice: 5000,
    rating: 4.7,
    reviewCount: 1204,
    stock: 150,
    delivery: "instant",
    accent: "from-emerald-500 to-lime-500",
    icon: "gamepad",
    tags: ["xbox", "game pass", "console"],
    featured: false,
  },
  {
    id: "seed-nintendo-35",
    slug: "nintendo-eshop-35",
    name: "Nintendo eShop $35",
    brand: "Nintendo",
    category: "Gaming",
    summary: "Switch games, DLC and Nintendo Switch Online memberships.",
    description:
      "A $35 Nintendo eShop card for the Switch store. Redeem in the eShop app on your console or through the Nintendo Account website.",
    price: 3250,
    compareAtPrice: 3500,
    rating: 4.8,
    reviewCount: 902,
    stock: 120,
    delivery: "instant",
    accent: "from-red-500 to-orange-500",
    icon: "gamepad",
    tags: ["nintendo", "switch", "eshop"],
    featured: false,
  },
  {
    id: "seed-roblox-1700",
    slug: "roblox-robux-1700",
    name: "Roblox 1,700 Robux",
    brand: "Roblox",
    category: "Gaming",
    summary: "Robux bundle for avatar items, passes and experiences.",
    description:
      "1,700 Robux credited to your Roblox account. Perfect for premium avatar items, game passes and limited drops. Delivered as a redeemable code.",
    price: 1999,
    compareAtPrice: 2499,
    rating: 4.6,
    reviewCount: 5120,
    stock: 500,
    delivery: "instant",
    accent: "from-slate-700 to-rose-500",
    icon: "sparkles",
    tags: ["roblox", "robux", "avatar"],
    featured: true,
  },
  {
    id: "seed-vbucks-2800",
    slug: "fortnite-vbucks-2800",
    name: "Fortnite 2,800 V-Bucks",
    brand: "Fortnite",
    category: "Gaming",
    summary: "V-Bucks for the Item Shop, Battle Pass and cosmetics.",
    description:
      "2,800 V-Bucks for Fortnite. Redeem the code in-game to unlock the Battle Pass or the current Item Shop rotation.",
    price: 2299,
    compareAtPrice: 2799,
    rating: 4.5,
    reviewCount: 3388,
    stock: 320,
    delivery: "instant",
    accent: "from-violet-600 to-purple-500",
    icon: "sparkles",
    tags: ["fortnite", "vbucks", "battle royale"],
    featured: false,
  },
  {
    id: "seed-spotify-12",
    slug: "spotify-premium-12-months",
    name: "Spotify Premium — 12 Months",
    brand: "Spotify",
    category: "Streaming",
    summary: "A full year of ad-free music, offline listening and high quality.",
    description:
      "Twelve months of Spotify Premium for a single account. Activate on any country store, keep your playlists and download music for offline playback.",
    price: 9900,
    compareAtPrice: 11988,
    rating: 4.7,
    reviewCount: 2201,
    stock: 90,
    delivery: "instant",
    accent: "from-green-500 to-emerald-600",
    icon: "music",
    tags: ["spotify", "music", "premium"],
    featured: true,
  },
  {
    id: "seed-netflix-30",
    slug: "netflix-gift-card-30",
    name: "Netflix Gift Card $30",
    brand: "Netflix",
    category: "Streaming",
    summary: "Prepay a month or two of Netflix on any plan.",
    description:
      "A $30 Netflix gift card that applies to any subscription tier in your region. Redeem in your Netflix account settings and the balance stays on file.",
    price: 2850,
    compareAtPrice: 3000,
    rating: 4.6,
    reviewCount: 1420,
    stock: 110,
    delivery: "instant",
    accent: "from-red-600 to-rose-600",
    icon: "play",
    tags: ["netflix", "streaming", "gift card"],
    featured: false,
  },
  {
    id: "seed-discord-nitro",
    slug: "discord-nitro-1-month",
    name: "Discord Nitro — 1 Month",
    brand: "Discord",
    category: "Software",
    summary: "HD streaming, bigger uploads and custom emoji everywhere.",
    description:
      "One month of Discord Nitro: 1080p 60fps screen share, 500MB uploads, custom emoji and two Server Boosts. Redeem as a gift link on your Discord account.",
    price: 799,
    compareAtPrice: 999,
    rating: 4.4,
    reviewCount: 1890,
    stock: 260,
    delivery: "instant",
    accent: "from-indigo-500 to-blue-500",
    icon: "monitor",
    tags: ["discord", "nitro", "chat"],
    featured: false,
  },
  {
    id: "seed-google-play-25",
    slug: "google-play-25",
    name: "Google Play $25",
    brand: "Google Play",
    category: "Gift Cards",
    summary: "Apps, games, books and in-app purchases on Android.",
    description:
      "A $25 Google Play balance for apps, games, movies, books and in-app purchases. Redeem in the Play Store app on any Android device.",
    price: 2399,
    compareAtPrice: 2500,
    rating: 4.7,
    reviewCount: 2610,
    stock: 200,
    delivery: "instant",
    accent: "from-teal-500 to-cyan-600",
    icon: "gift",
    tags: ["google play", "android", "apps"],
    featured: false,
  },
  {
    id: "seed-amazon-100",
    slug: "amazon-gift-card-100",
    name: "Amazon Gift Card $100",
    brand: "Amazon",
    category: "Gift Cards",
    summary: "Anything on Amazon, delivered as a digital code.",
    description:
      "A $100 Amazon gift card for millions of products. The code arrives instantly and can be applied to your Amazon balance in one click.",
    price: 9650,
    compareAtPrice: 10000,
    rating: 4.9,
    reviewCount: 4102,
    stock: 75,
    delivery: "instant",
    accent: "from-amber-500 to-orange-600",
    icon: "gift",
    tags: ["amazon", "gift card", "shopping"],
    featured: true,
  },
  {
    id: "seed-canva-pro",
    slug: "canva-pro-1-year",
    name: "Canva Pro — 1 Year",
    brand: "Canva",
    category: "Software",
    summary: "Premium templates, brand kits and background remover.",
    description:
      "Twelve months of Canva Pro for one user: 100M+ premium assets, brand kits, Magic Studio tools and unlimited background removal.",
    price: 8900,
    compareAtPrice: 11999,
    rating: 4.5,
    reviewCount: 731,
    stock: 60,
    delivery: "email",
    accent: "from-fuchsia-500 to-violet-600",
    icon: "monitor",
    tags: ["canva", "design", "productivity"],
    featured: false,
  },
];

const CATEGORY_ORDER: Category[] = ["Gaming", "Streaming", "Software", "Gift Cards"];
const ICONS: IconKey[] = ["gamepad", "play", "monitor", "music", "gift", "sparkles"];

type Row = Record<string, unknown>;

function asNumber(value: unknown, fallback: number) {
  const parsed = typeof value === "string" ? Number(value) : value;
  return typeof parsed === "number" && Number.isFinite(parsed) ? parsed : fallback;
}

function asString(value: unknown, fallback: string) {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

function mapRow(row: Row): Product | null {
  const slug = asString(row.slug, "");
  const name = asString(row.name, "");
  if (!slug || !name) return null;

  const category = asString(row.category, "Gift Cards");
  const icon = asString(row.icon, "gift") as IconKey;
  const compareAt = row.compare_at_price ?? row.compareAtPrice;

  return {
    id: asString(row.id, slug),
    slug,
    name,
    brand: asString(row.brand, name),
    category: (CATEGORY_ORDER as string[]).includes(category)
      ? (category as Category)
      : "Gift Cards",
    summary: asString(row.summary, asString(row.description, "")),
    description: asString(row.description, asString(row.summary, "")),
    price: asNumber(row.price, asNumber(row.price_cents, 0)),
    compareAtPrice: compareAt === null || compareAt === undefined ? null : asNumber(compareAt, 0),
    rating: asNumber(row.rating, 4.5),
    reviewCount: asNumber(row.review_count ?? row.reviewCount, 0),
    stock: asNumber(row.stock, 0),
    delivery: row.delivery === "email" ? "email" : "instant",
    accent: asString(row.accent, "from-violet-500 to-indigo-600"),
    icon: ICONS.includes(icon) ? icon : "gift",
    tags: Array.isArray(row.tags) ? row.tags.filter((tag): tag is string => typeof tag === "string") : [],
    featured: Boolean(row.featured),
  };
}

function categoriesOf(products: Product[]) {
  const present = new Set(products.map((product) => product.category));
  const ordered = CATEGORY_ORDER.filter((category) => present.has(category));
  return ordered.length > 0 ? ordered : ["Gaming"];
}

type CacheEntry = { value: Catalogue; expires: number };
let cache: CacheEntry | null = null;
const CACHE_MS = 30_000;

/** Reads the catalogue from Supabase when configured, otherwise the seed data. */
export async function getCatalogue(): Promise<Catalogue> {
  if (cache && cache.expires > Date.now()) return cache.value;

  const supabase = getSupabase();
  if (supabase) {
    try {
      const { data, error } = await supabase.from("products").select("*").limit(200);
      if (!error && data && data.length > 0) {
        const products = data
          .map((row) => mapRow(row as Row))
          .filter((product): product is Product => product !== null)
          .sort((a, b) => a.name.localeCompare(b.name));

        if (products.length > 0) {
          const value: Catalogue = {
            products,
            source: "supabase",
            categories: categoriesOf(products),
          };
          cache = { value, expires: Date.now() + CACHE_MS };
          return value;
        }
      }
    } catch {
      // Fall through to the bundled catalogue below.
    }
  }

  const value: Catalogue = {
    products: [...SEED_PRODUCTS].sort((a, b) => a.name.localeCompare(b.name)),
    source: "seed",
    categories: categoriesOf(SEED_PRODUCTS),
  };
  cache = { value, expires: Date.now() + CACHE_MS };
  return value;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { products } = await getCatalogue();
  return products.find((product) => product.slug === slug) ?? null;
}

export function filterProducts(
  products: Product[],
  { query, category }: { query?: string; category?: string },
) {
  const needle = (query ?? "").trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory =
      !category || category === "all" || product.category === category;
    if (!matchesCategory) return false;
    if (!needle) return true;
    const haystack = [
      product.name,
      product.brand,
      product.category,
      product.summary,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}
