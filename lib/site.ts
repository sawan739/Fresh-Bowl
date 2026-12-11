// Central business config. Override per-deployment values with env vars
// (see README) instead of editing code.

import { nutritionOf, type Nutrition, type Recipe } from "./nutrition";

export const BRAND = "Sawan Fresh Bowl";
export const CITY = "Itarsi";

/** WhatsApp number in international format, digits only (e.g. 919876543210). */
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "918120058863"
).replace(/\D/g, "");

/** Public origin of the deployed site, used for canonical URLs, sitemap and OG tags. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

export type ItemId =
  | "regular"
  | "premium"
  | "chaat"
  | "protein-oats"
  | "pb-banana-sandwich"
  | "sprouts"
  | "egg-bhurji"
  | "soya-chunks"
  | "paneer-capsicum"
  | "black-chickpea";

export type Category = "fruit" | "gym";

/** Indian food-labelling mark: veg (green) or egg (non-veg, brown). */
export type Diet = "veg" | "egg";

export type MenuItem = {
  id: ItemId;
  category: Category;
  diet: Diet;
  name: string;
  price: number;
  emoji: string;
  /**
   * Optional photo in /public/menu (e.g. "/menu/protein-oats.jpg").
   * Use a landscape photo at least 2000px wide; 3840px for full 4K sharpness.
   * Without one, the card shows the emoji.
   */
  image?: string;
  weight?: string;
  desc: string;
  /** Uncooked grams per serving; nutrition is calculated from this. */
  recipe: Recipe;
  /** Main vitamins and minerals, shown as "Rich in". */
  highlights: readonly string[];
  nutrition: Nutrition;
  tag: string;
  bg: string;
  tagColor: string;
};

export const CATEGORIES: readonly { id: Category; anchor: string; eyebrow: string; title: string; blurb: string }[] = [
  {
    id: "fruit",
    anchor: "fruit-bowls",
    eyebrow: "Fresh fruit",
    title: "Fruit bowls",
    blurb: "Cut fresh every morning. No added sugar.",
  },
  {
    id: "gym",
    anchor: "gym-meals",
    eyebrow: "Gym diet",
    title: "High-protein gym meals",
    blurb: "Filling, protein-rich meals cooked in pure clarified butter (ghee).",
  },
];

const MENU_INPUT: readonly Omit<MenuItem, "nutrition">[] = [
  {
    id: "regular",
    category: "fruit",
    diet: "veg",
    name: "Regular Bowl",
    price: 50,
    emoji: "🥗",
    weight: "250 g",
    desc: "Papaya, banana, apple, guava and pomegranate",
    recipe: [["papaya", 70], ["banana", 60], ["apple", 50], ["guava", 40], ["pomegranate", 30]],
    highlights: ["Vitamin C", "Vitamin A", "Potassium"],
    tag: "Bestseller",
    bg: "from-orange-100 to-amber-50",
    tagColor: "bg-orange-500",
  },
  {
    id: "premium",
    category: "fruit",
    diet: "veg",
    name: "Premium Bowl",
    price: 99,
    emoji: "🍇",
    weight: "350 g",
    desc: "Kiwi, grapes, pomegranate, dates and seasonal fruits",
    recipe: [["kiwi", 70], ["grapes", 80], ["pomegranate", 60], ["dates", 30], ["papaya", 60], ["apple", 50]],
    highlights: ["Vitamin C", "Vitamin K", "Potassium"],
    tag: "Premium",
    bg: "from-purple-100 to-pink-50",
    tagColor: "bg-purple-600",
  },
  {
    id: "chaat",
    category: "fruit",
    diet: "veg",
    name: "Fruit Chaat",
    price: 40,
    emoji: "🍋",
    weight: "200 g",
    desc: "Mixed fruits with chaat masala, black salt and lemon",
    recipe: [["banana", 50], ["apple", 50], ["papaya", 50], ["guava", 25], ["pomegranate", 20], ["lemonJuice", 5], ["spices", 2]],
    highlights: ["Vitamin C", "Potassium"],
    tag: "Tangy",
    bg: "from-lime-100 to-green-50",
    tagColor: "bg-green-600",
  },

  // ---- Gym diet meals (prices are placeholders: confirm before launch) ----
  {
    id: "protein-oats",
    category: "gym",
    diet: "veg",
    name: "Protein Oats Bowl",
    price: 99,
    emoji: "🥣",
    desc: "Chocolate oats topped with pomegranate, mixed seeds, dark chocolate and dry fruits",
    recipe: [["oats", 50], ["tonedMilk", 200], ["cocoaPowder", 5], ["pomegranate", 30], ["mixedSeeds", 15], ["darkChocolate", 10], ["almonds", 10], ["raisins", 5]],
    highlights: ["Iron", "Magnesium", "Omega-3", "Calcium"],
    tag: "Bestseller",
    bg: "from-amber-100 to-orange-50",
    tagColor: "bg-amber-700",
  },
  {
    id: "pb-banana-sandwich",
    category: "gym",
    diet: "veg",
    name: "Peanut Butter Banana Sandwich",
    price: 69,
    emoji: "🥪",
    desc: "Toasted in clarified butter (ghee) with peanut butter and fresh banana slices",
    recipe: [["wholeWheatBread", 60], ["peanutButter", 30], ["banana", 60], ["ghee", 5]],
    highlights: ["Vitamin E", "Niacin (B3)", "Potassium"],
    tag: "Energy boost",
    bg: "from-yellow-100 to-amber-50",
    tagColor: "bg-yellow-700",
  },
  {
    id: "sprouts",
    category: "gym",
    diet: "veg",
    name: "Mixed Sprouts Bowl",
    price: 49,
    emoji: "🌱",
    desc: "Sprouted moong and chana with onion, tomato, cucumber and lemon",
    recipe: [["moongDry", 30], ["blackChanaDry", 25], ["onion", 30], ["tomato", 40], ["cucumber", 40], ["lemonJuice", 5], ["spices", 2]],
    highlights: ["Folate", "Iron", "Vitamin C"],
    tag: "Light",
    bg: "from-green-100 to-lime-50",
    tagColor: "bg-green-700",
  },
  {
    id: "egg-bhurji",
    category: "gym",
    diet: "egg",
    name: "Khandwa-Style Egg Bhurji Bowl",
    price: 79,
    emoji: "🍳",
    desc: "Boiled eggs cooked bhurji-style in clarified butter with Khandwa-style spices",
    recipe: [["eggBoiled", 150], ["ghee", 10], ["onion", 40], ["tomato", 40], ["spices", 5]],
    highlights: ["Vitamin B12", "Vitamin D", "Selenium"],
    tag: "High protein",
    bg: "from-orange-100 to-yellow-50",
    tagColor: "bg-orange-600",
  },
  {
    id: "soya-chunks",
    category: "gym",
    diet: "veg",
    name: "Soya Chunks Bowl",
    price: 69,
    emoji: "🍲",
    desc: "Soya chunks sautéed in clarified butter with onion and spices",
    recipe: [["soyaChunksDry", 50], ["ghee", 10], ["onion", 40], ["tomato", 40], ["spices", 5]],
    highlights: ["Iron", "Calcium", "Magnesium"],
    tag: "High protein",
    bg: "from-stone-100 to-amber-50",
    tagColor: "bg-stone-700",
  },
  {
    id: "paneer-capsicum",
    category: "gym",
    diet: "veg",
    name: "Paneer Capsicum Bowl",
    price: 99,
    emoji: "🧀",
    desc: "Paneer, onion and capsicum sautéed in clarified butter",
    recipe: [["paneer", 100], ["ghee", 10], ["onion", 50], ["capsicum", 60], ["spices", 5]],
    highlights: ["Calcium", "Vitamin C", "Vitamin B12"],
    tag: "Premium",
    bg: "from-emerald-100 to-green-50",
    tagColor: "bg-emerald-700",
  },
  {
    id: "black-chickpea",
    category: "gym",
    diet: "veg",
    name: "Black Chickpea Bowl",
    price: 59,
    emoji: "🥘",
    desc: "Black chickpeas (kala chana) cooked in clarified butter with spices",
    recipe: [["blackChanaDry", 60], ["ghee", 10], ["onion", 30], ["tomato", 30], ["spices", 5]],
    highlights: ["Iron", "Folate", "Magnesium"],
    tag: "Fibre rich",
    bg: "from-rose-100 to-orange-50",
    tagColor: "bg-rose-700",
  },
];

export const MENU: readonly MenuItem[] = MENU_INPUT.map((item) => ({
  ...item,
  nutrition: nutritionOf(item.recipe),
}));

/** Zero quantity for every menu item; the starting cart. */
export const EMPTY_CART = Object.fromEntries(MENU.map((i) => [i.id, 0])) as Record<ItemId, number>;

export const DAYS = ["Saturday", "Sunday"] as const;
export const SLOTS = ["7–8 AM", "8–9 AM", "9–10 AM", "5–6 PM"] as const;

/** Delivery hours shown to customers; keep in sync with SLOTS. */
export const HOURS = "7:00–10:00 AM · 5:00–6:00 PM";
export const FIRST_DELIVERY = "7 AM";

export const STARTING_PRICE = Math.min(...MENU.map((i) => i.price));

const regularPrice = MENU.find((i) => i.id === "regular")!.price;
export const SUBSCRIPTION = {
  bowls: 4,
  price: 180,
  savings: 4 * regularPrice - 180,
};

/** Bowls (excluding chaat) needed to unlock the free-chaat launch offer. */
export const FREE_CHAAT_MIN_BOWLS = 2;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
