export const BICOL_PROVINCES = [
  "Albay",
  "Camarines Sur",
  "Sorsogon",
  "Catanduanes",
  "Camarines Norte",
  "Masbate",
] as const;

export type BicolProvince = (typeof BICOL_PROVINCES)[number];

export const PRODUCT_CATEGORIES = [
  "Restaurants",
  "Hotels & Stays",
  "Handicrafts & Pasalubong",
  "Stores & Retail",
  "Cafes & Bakeries",
  "Delicacies & Sweets",
  "Spicy & Condiments",
  "Abaca & Handicrafts",
  "Beverages & Cacao",
  "Skincare & Wellness",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type CraftIconKey =
  | "pili"
  | "abaca"
  | "jar"
  | "chili"
  | "brew"
  | "cacao"
  | "oil"
  | "pottery"
  | "gold"
  | "plush";

export interface CatalogItem {
  id: string;
  name: string;
  price: string;
  description?: string;
  image?: string;
  isBestSeller?: boolean;
}

export interface BestSellerSummary {
  name: string;
  price: string;
  image?: string;
}

export interface BicolProduct {
  id: number;
  slug: string;
  name: string;
  province: BicolProvince;
  category: ProductCategory;
  price?: string;
  rating?: string;
  featured: boolean;
  icon: CraftIconKey;
  image?: string;
  address?: string;
  hours?: string;
  maker: string;
  whereToBuy: string;
  description: string;
  bestSeller: BestSellerSummary;
  catalog: CatalogItem[];
}

export interface ShowcaseSlide {
  src: string;
  alt: string;
}

export function slugifyStoreName(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    src: "/images/showcase-1.jpg",
    alt: "Pili sweets and pastries from Albay",
  },
  {
    src: "/images/showcase-2.jpg",
    alt: "Local Bicolano dishes and cafe spread",
  },
  {
    src: "/images/showcase-3.jpg",
    alt: "Aguas Farm grounds and architecture",
  },
  {
    src: "/images/showcase-4.jpg",
    alt: "Native craft and resort space in Bicol",
  },
  {
    src: "/images/showcase-5.jpg",
    alt: "Bicol dining table and local kitchen",
  },
];

export const CATEGORY_ICON_MAP: Record<ProductCategory, CraftIconKey> = {
  Restaurants: "jar",
  "Hotels & Stays": "abaca",
  "Handicrafts & Pasalubong": "abaca",
  "Stores & Retail": "pili",
  "Cafes & Bakeries": "cacao",
  "Delicacies & Sweets": "pili",
  "Spicy & Condiments": "chili",
  "Abaca & Handicrafts": "abaca",
  "Beverages & Cacao": "cacao",
  "Skincare & Wellness": "oil",
};

export const CATEGORY_IMAGE_MAP: Record<ProductCategory, string> = {
  Restaurants: "/images/showcase-5.jpg",
  "Hotels & Stays": "/images/showcase-3.jpg",
  "Handicrafts & Pasalubong": "/images/showcase-4.jpg",
  "Stores & Retail": "/images/showcase-3.jpg",
  "Cafes & Bakeries": "/images/showcase-2.jpg",
  "Delicacies & Sweets": "/images/showcase-1.jpg",
  "Spicy & Condiments": "/images/showcase-5.jpg",
  "Abaca & Handicrafts": "/images/showcase-4.jpg",
  "Beverages & Cacao": "/images/showcase-2.jpg",
  "Skincare & Wellness": "/images/showcase-3.jpg",
};

export const ALBAY_BUSINESS_LISTINGS: BicolProduct[] = [
  // Restaurants
  {
    id: 101,
    slug: "balay-sa-bikol",
    name: "Balay sa Bikol",
    province: "Albay",
    category: "Restaurants",
    featured: false,
    icon: "jar",
    image: "/images/albay/balay-sa-bikol.jpg",
    address: "Pag-asa St, Daraga, 4501 Albay",
    hours: "Mon–Sun, 9AM–9PM",
    maker: "Balay sa Bikol",
    whereToBuy: "Pag-asa St, Daraga, 4501 Albay",
    description: "Restaurant in Daraga, Albay.",
    bestSeller: { name: "Laing & Bicol Express Platter", price: "₱320", image: "/images/albay/balay-sa-bikol.jpg" },
    catalog: [
      { id: "101-1", name: "Laing & Bicol Express Platter", price: "₱320", description: "Slow-cooked taro leaves and pork in coconut cream.", isBestSeller: true },
      { id: "101-2", name: "Pinangat sa Gata", price: "₱210", description: "Wrapped taro leaves with shrimp and coconut milk." },
      { id: "101-3", name: "Sizzling Sinantolan", price: "₱240", description: "Grated santol cooked with chilies and pork bits." },
    ],
  },
  {
    id: 102,
    slug: "tong-yang-sm-city-legazpi",
    name: "Tong Yang | SM City Legazpi",
    province: "Albay",
    category: "Restaurants",
    featured: false,
    icon: "jar",
    image: "/images/albay/tong-yang-sm-city-legazpi.jpg",
    address: "3rd Floor, SM City Legazpi, Imelda Roces Ave, Legazpi Port District, Legazpi City, Albay",
    hours: "Mon–Sun, 11AM–9PM",
    maker: "Tong Yang",
    whereToBuy: "3rd Floor, SM City Legazpi, Legazpi City, Albay",
    description: "Restaurant at SM City Legazpi, Albay.",
    bestSeller: { name: "All-Day Grill & Shabu-Shabu Buffet", price: "₱688", image: "/images/albay/tong-yang-sm-city-legazpi.jpg" },
    catalog: [
      { id: "102-1", name: "All-Day Grill & Shabu-Shabu Buffet", price: "₱688", description: "Tabletop hotpot and smokeless grill buffet.", isBestSeller: true },
      { id: "102-2", name: "Weekend Dinner Buffet", price: "₱738", description: "Extended seafood and meat selection." },
    ],
  },
  {
    id: 103,
    slug: "the-spice-rack-food-house",
    name: "The Spice Rack Food House",
    province: "Albay",
    category: "Restaurants",
    featured: false,
    icon: "chili",
    image: "/images/albay/the-spice-rack-food-house.jpg",
    address: "141 Vinzons St, Old Albay District, Legazpi City, 4500 Albay",
    hours: "Mon–Sun, 10AM–10PM",
    maker: "The Spice Rack Food House",
    whereToBuy: "141 Vinzons St, Old Albay District, Legazpi City, 4500 Albay",
    description: "Food house in Old Albay District, Legazpi City.",
    bestSeller: { name: "Spicy Crispy Pork Kare-Kare", price: "₱295", image: "/images/albay/the-spice-rack-food-house.jpg" },
    catalog: [
      { id: "103-1", name: "Spicy Crispy Pork Kare-Kare", price: "₱295", description: "Crispy pork belly with peanut sauce and chili bagoong.", isBestSeller: true },
      { id: "103-2", name: "Bicol Express Rice Bowl", price: "₱165", description: "Single-serve spicy pork in coconut cream." },
      { id: "103-3", name: "Grilled Tuna Belly", price: "₱260", description: "Served with spiced vinegar dip." },
    ],
  },
  {
    id: 104,
    slug: "gigis-foodhaus",
    name: "GIGI'S FOODHAUS",
    province: "Albay",
    category: "Restaurants",
    featured: false,
    icon: "jar",
    image: "/images/albay/gigis-foodhaus.jpg",
    address: "4PWC+RQ8, Rizal St, Old Albay District, Daraga, 4500 Albay",
    hours: "Mon–Sun, 7AM–8PM",
    maker: "GIGI'S FOODHAUS",
    whereToBuy: "Rizal St, Old Albay District, Daraga, 4500 Albay",
    description: "Local eatery along Rizal St, Daraga, Albay.",
    bestSeller: { name: "Tapsilog & Longsilog Breakfast", price: "₱135", image: "/images/albay/gigis-foodhaus.jpg" },
    catalog: [
      { id: "104-1", name: "Tapsilog & Longsilog Breakfast", price: "₱135", description: "Served with garlic rice and fried egg.", isBestSeller: true },
      { id: "104-2", name: "Pork Sisig Meal", price: "₱150", description: "Chopped pork with calamansi and chili." },
      { id: "104-3", name: "Pancit Guisado Bilao", price: "₱450", description: "Good for 4–6 persons." },
    ],
  },
  {
    id: 105,
    slug: "sisa-restobar",
    name: "Sisa Restobar",
    province: "Albay",
    category: "Restaurants",
    featured: false,
    icon: "brew",
    image: "/images/albay/sisa-restobar.jpg",
    address: "2541 Lakandula Dr, Daraga, Albay",
    hours: "Mon–Thu 10AM–10PM, Fri–Sat 10AM–12AM, Sun 10AM–9PM",
    maker: "Sisa Restobar",
    whereToBuy: "2541 Lakandula Dr, Daraga, Albay",
    description: "Restobar on Lakandula Drive, Daraga, Albay.",
    bestSeller: { name: "Crispy Pata & Pulutan Platter", price: "₱590", image: "/images/albay/sisa-restobar.jpg" },
    catalog: [
      { id: "105-1", name: "Crispy Pata & Pulutan Platter", price: "₱590", description: "Deep-fried pork knuckle with soy-vinegar dip.", isBestSeller: true },
      { id: "105-2", name: "Sizzling Bulalo", price: "₱420", description: "Beef shank with mushroom gravy." },
      { id: "105-3", name: "Chili Garlic Wings (8 pcs)", price: "₱240", description: "Glazed with local siling labuyo." },
    ],
  },

  // Hotels & Stays
  {
    id: 106,
    slug: "nb-hotel",
    name: "N&B Hotel",
    province: "Albay",
    category: "Hotels & Stays",
    featured: false,
    icon: "abaca",
    image: "/images/albay/nb-hotel.jpg",
    address: "NBFA Building, Legazpi City, Albay",
    hours: "Unconfirmed",
    maker: "N&B Hotel",
    whereToBuy: "NBFA Building, Legazpi City, Albay",
    description: "Hotel stay in Legazpi City, Albay.",
    bestSeller: { name: "Standard Queen Room (Overnight)", price: "₱1,800", image: "/images/albay/nb-hotel.jpg" },
    catalog: [
      { id: "106-1", name: "Standard Queen Room (Overnight)", price: "₱1,800", description: "Air-conditioned room for 2 guests with Wi-Fi.", isBestSeller: true },
      { id: "106-2", name: "Twin Deluxe Room", price: "₱2,300", description: "Two single beds with private bath." },
    ],
  },
  {
    id: 107,
    slug: "mayon-loft-co-living",
    name: "Mayon Loft Co-Living",
    province: "Albay",
    category: "Hotels & Stays",
    featured: false,
    icon: "abaca",
    image: "/images/albay/mayon-loft-co-living.jpg",
    address: "DR Building, Purok 5, Brgy 42, Legazpi City",
    hours: "Unconfirmed",
    maker: "Mayon Loft Co-Living",
    whereToBuy: "DR Building, Purok 5, Brgy 42, Legazpi City",
    description: "Co-living stay in Brgy 42, Legazpi City.",
    bestSeller: { name: "Private Studio Loft (Monthly)", price: "₱9,500", image: "/images/albay/mayon-loft-co-living.jpg" },
    catalog: [
      { id: "107-1", name: "Private Studio Loft (Monthly)", price: "₱9,500", description: "Furnished studio with desk and shared kitchen access.", isBestSeller: true },
      { id: "107-2", name: "Short-Stay Loft (Per Night)", price: "₱1,250", description: "Nightly rate for solo travelers or remote workers." },
    ],
  },
  {
    id: 108,
    slug: "balay-by-jmb",
    name: "Balay by JMB",
    province: "Albay",
    category: "Hotels & Stays",
    featured: false,
    icon: "abaca",
    image: "/images/albay/balay-by-jmb.jpg",
    address: "4PWJ+2C2, Purok 7, Legazpi City, Albay",
    hours: "Unconfirmed",
    maker: "Balay by JMB",
    whereToBuy: "Purok 7, Legazpi City, Albay",
    description: "Lodging in Purok 7, Legazpi City, Albay.",
    bestSeller: { name: "Family Transient Suite", price: "₱2,400", image: "/images/albay/balay-by-jmb.jpg" },
    catalog: [
      { id: "108-1", name: "Family Transient Suite", price: "₱2,400", description: "Fits up to 4 guests with parking.", isBestSeller: true },
      { id: "108-2", name: "Couple Room", price: "₱1,500", description: "Private room for 2 guests." },
    ],
  },
  {
    id: 109,
    slug: "maranos-hometel",
    name: "Maraño's Hometel",
    province: "Albay",
    category: "Hotels & Stays",
    featured: false,
    icon: "abaca",
    image: "/images/albay/maranos-hometel.jpg",
    address: "Sunrise Subdivision, 0632 White St, Legazpi City, Albay",
    hours: "Unconfirmed",
    maker: "Maraño's Hometel",
    whereToBuy: "Sunrise Subdivision, 0632 White St, Legazpi City, Albay",
    description: "Hometel in Sunrise Subdivision, Legazpi City.",
    bestSeller: { name: "Hometel Standard Room", price: "₱1,650", image: "/images/albay/maranos-hometel.jpg" },
    catalog: [
      { id: "109-1", name: "Hometel Standard Room", price: "₱1,650", description: "Quiet residential stay near downtown Legazpi.", isBestSeller: true },
      { id: "109-2", name: "Barkada Room (4 Pax)", price: "₱2,800", description: "Two double beds with en-suite bath." },
    ],
  },
  {
    id: 110,
    slug: "tyche-boutique-hotel",
    name: "Tyche Boutique Hotel",
    province: "Albay",
    category: "Hotels & Stays",
    featured: false,
    icon: "abaca",
    image: "/images/albay/tyche-boutique-hotel.jpg",
    address: "Corner Gov. Forbes St & Rizal St, Legazpi City, 4500 Albay",
    hours: "Mon–Sun, Open 24 hours",
    maker: "Tyche Boutique Hotel",
    whereToBuy: "Corner Gov. Forbes St & Rizal St, Legazpi City, 4500 Albay",
    description: "Hotel at Gov. Forbes & Rizal St, Legazpi City.",
    bestSeller: { name: "Executive King Room", price: "₱3,200", image: "/images/albay/tyche-boutique-hotel.jpg" },
    catalog: [
      { id: "110-1", name: "Executive King Room", price: "₱3,200", description: "Includes plated breakfast for two.", isBestSeller: true },
      { id: "110-2", name: "Superior Twin Room", price: "₱2,650", description: "Two single beds with city view." },
    ],
  },

  // Handicrafts & Pasalubong
  {
    id: 111,
    slug: "pasalubong-center",
    name: "Pasalubong Center",
    province: "Albay",
    category: "Handicrafts & Pasalubong",
    featured: false,
    icon: "pili",
    image: "/images/albay/pasalubong-center.jpg",
    address: "4PVW+C97, Legazpi Port District, Legazpi City, Albay",
    hours: "Unconfirmed",
    maker: "Pasalubong Center",
    whereToBuy: "Legazpi Port District, Legazpi City, Albay",
    description: "Pasalubong shop in Legazpi Port District.",
    bestSeller: { name: "Assorted Pili Pasalubong Box", price: "₱350", image: "/images/albay/pasalubong-center.jpg" },
    catalog: [
      { id: "111-1", name: "Assorted Pili Pasalubong Box", price: "₱350", description: "Caramelized pili, pastillas, and tart sampler.", isBestSeller: true },
      { id: "111-2", name: "Abaca Coin Purse Set (3 pcs)", price: "₱180", description: "Woven abaca pouches in assorted colors." },
    ],
  },
  {
    id: 112,
    slug: "eza-ezel-souvenir-shop",
    name: "Eza Ezel Souvenir Shop",
    province: "Albay",
    category: "Handicrafts & Pasalubong",
    featured: false,
    icon: "abaca",
    image: "/images/albay/eza-ezel-souvenir-shop.jpg",
    address: "5P82+847 Cagsawa Ruins Park, Legazpi City, 4501 Albay",
    hours: "Mon–Sun, 7AM–5:30PM",
    maker: "Eza Ezel Souvenir Shop",
    whereToBuy: "Cagsawa Ruins Park, Legazpi City, 4501 Albay",
    description: "Souvenir and craft shop at Cagsawa Ruins Park.",
    bestSeller: { name: "Handwoven Abaca Hat & Tote", price: "₱420", image: "/images/albay/eza-ezel-souvenir-shop.jpg" },
    catalog: [
      { id: "112-1", name: "Handwoven Abaca Hat & Tote", price: "₱420", description: "Lightweight woven sun hat and matching bag.", isBestSeller: true },
      { id: "112-2", name: "Mayon Souvenir Keychain & Magnet", price: "₱75", description: "Wood and resin keepsakes." },
      { id: "112-3", name: "Roasted Salted Pili Pack (250g)", price: "₱220", description: "Vacuum-sealed pili kernels." },
    ],
  },
  {
    id: 113,
    slug: "nappa-food-craft-pasalubong",
    name: "NAPPA Food & Craft Pasalubong Center",
    province: "Albay",
    category: "Handicrafts & Pasalubong",
    featured: false,
    icon: "abaca",
    image: "/images/albay/nappa-food-craft-pasalubong.jpg",
    address: "5MHC+CVM, Camalig, Albay",
    hours: "Unconfirmed",
    maker: "NAPPA Food & Craft Pasalubong Center",
    whereToBuy: "Camalig, Albay",
    description: "Food and craft pasalubong store in Camalig, Albay.",
    bestSeller: { name: "Camalig Pinangat & Pili Bundle", price: "₱390", image: "/images/albay/nappa-food-craft-pasalubong.jpg" },
    catalog: [
      { id: "113-1", name: "Camalig Pinangat & Pili Bundle", price: "₱390", description: "Frozen or jarred pinangat paired with glazed pili.", isBestSeller: true },
      { id: "113-2", name: "Woven Placemat Set (4 pcs)", price: "₱320", description: "Natural abaca table mats." },
    ],
  },
  {
    id: 114,
    slug: "mercy-handicrafts-pilinut",
    name: "Mercy Handicrafts and Pilinut Delicacies",
    province: "Albay",
    category: "Handicrafts & Pasalubong",
    featured: false,
    icon: "pili",
    image: "/images/albay/mercy-handicrafts-pilinut.jpg",
    address: "Legazpi City Public Market, F. Imperial St, Bitano, Legazpi City, 4500 Albay",
    hours: "Mon–Sun, 7AM–8PM",
    maker: "Mercy Handicrafts and Pilinut Delicacies",
    whereToBuy: "Legazpi City Public Market, Bitano, Legazpi City",
    description: "Handicrafts and pili nut delicacies at Legazpi Public Market.",
    bestSeller: { name: "Crispy Sugar-Glazed Pili (500g)", price: "₱380", image: "/images/albay/mercy-handicrafts-pilinut.jpg" },
    catalog: [
      { id: "114-1", name: "Crispy Sugar-Glazed Pili (500g)", price: "₱380", description: "Freshly cooked muscovado pili nuts.", isBestSeller: true },
      { id: "114-2", name: "Pili Tart Box (12 pcs)", price: "₱190", description: "Shortcrust pastry filled with sweet pili." },
      { id: "114-3", name: "Abaca Market Basket", price: "₱280", description: "Braided abaca tote for groceries." },
    ],
  },
  {
    id: 115,
    slug: "magayon-pinangat-pasalubong",
    name: "Magayon Pinangat and Pasalubong Center",
    province: "Albay",
    category: "Handicrafts & Pasalubong",
    featured: false,
    icon: "jar",
    image: "/images/albay/magayon-pinangat-pasalubong.jpg",
    address: "Barangay 7, Camalig, 4502 Albay",
    hours: "Mon–Sun, 8AM–8PM",
    maker: "Magayon Pinangat and Pasalubong Center",
    whereToBuy: "Barangay 7, Camalig, 4502 Albay",
    description: "Pinangat and local pasalubong store in Camalig, Albay.",
    bestSeller: { name: "Spicy Camalig Pinangat (4-Pack)", price: "₱300", image: "/images/albay/magayon-pinangat-pasalubong.jpg" },
    catalog: [
      { id: "115-1", name: "Spicy Camalig Pinangat (4-Pack)", price: "₱300", description: "Travel-packed pinangat with extra siling labuyo.", isBestSeller: true },
      { id: "115-2", name: "Bottled Laing (250g)", price: "₱185", description: "Ready-to-heat dried taro leaves in gata." },
    ],
  },

  // Stores & Retail
  {
    id: 116,
    slug: "yashano-mall-legazpi",
    name: "Yashano Mall Legazpi",
    province: "Albay",
    category: "Stores & Retail",
    featured: false,
    icon: "pili",
    image: "/images/albay/yashano-mall-legazpi.jpg",
    address: "Terminal Road 1 Corner, F. Imperial St, Legazpi Port District, Legazpi City, Albay",
    hours: "Mon–Sun, 9:30AM–8PM",
    maker: "Yashano Mall Legazpi",
    whereToBuy: "Terminal Road 1 Corner, F. Imperial St, Legazpi City",
    description: "Shopping mall in Legazpi Port District, Albay.",
    bestSeller: { name: "Department Store & Supermarket Pass", price: "Retail", image: "/images/albay/yashano-mall-legazpi.jpg" },
    catalog: [
      { id: "116-1", name: "Department Store & Supermarket Pass", price: "Retail", description: "Groceries, apparel, and daily essentials near Legazpi Terminal.", isBestSeller: true },
      { id: "116-2", name: "Food Court & Local Stalls", price: "₱85 – ₱250", description: "Quick meals and snacks on the ground floor." },
    ],
  },
  {
    id: 117,
    slug: "ayala-malls-legazpi",
    name: "Ayala Malls Legazpi",
    province: "Albay",
    category: "Stores & Retail",
    featured: false,
    icon: "pili",
    image: "/images/albay/ayala-malls-legazpi.jpg",
    address: "Ayala Malls, Anchor 2 3/F, Legazpi City, 4500 Albay",
    hours: "Mon–Thu & Sun 10AM–8PM, Fri–Sat 11AM–8PM",
    maker: "Ayala Malls Legazpi",
    whereToBuy: "Legazpi City, 4500 Albay",
    description: "Retail and dining center in Legazpi City, Albay.",
    bestSeller: { name: "Regional Craft & Apparel Pop-Up", price: "₱250 – ₱1,500", image: "/images/albay/ayala-malls-legazpi.jpg" },
    catalog: [
      { id: "117-1", name: "Regional Craft & Apparel Pop-Up", price: "₱250 – ₱1,500", description: "Local Bicolano brands and gift booths.", isBestSeller: true },
      { id: "117-2", name: "Cinema & Dining Wing", price: "₱320+", description: "Movies, cafes, and family restaurants." },
    ],
  },
  {
    id: 118,
    slug: "pacific-mall-legazpi",
    name: "Pacific Mall",
    province: "Albay",
    category: "Stores & Retail",
    featured: false,
    icon: "pili",
    image: "/images/albay/pacific-mall-legazpi.jpg",
    address: "Landco Business Park, F. Imperial St, Legazpi Port District, Legazpi City, 4500 Albay",
    hours: "Mon–Sun, 10AM–9PM",
    maker: "Pacific Mall",
    whereToBuy: "Landco Business Park, F. Imperial St, Legazpi City",
    description: "Mall at Landco Business Park, Legazpi City.",
    bestSeller: { name: "Grocery & Home Essentials", price: "Retail", image: "/images/albay/pacific-mall-legazpi.jpg" },
    catalog: [
      { id: "118-1", name: "Grocery & Home Essentials", price: "Retail", description: "Supermarket, hardware, and electronics shops.", isBestSeller: true },
      { id: "118-2", name: "Local Pasalubong Kiosks", price: "₱120 – ₱450", description: "Pili sweets and snacks near the main entrance." },
    ],
  },
  {
    id: 119,
    slug: "sm-city-legazpi",
    name: "SM City Legazpi",
    province: "Albay",
    category: "Stores & Retail",
    featured: false,
    icon: "pili",
    image: "/images/albay/sm-city-legazpi.jpg",
    address: "Zone 9 Imelda Roces Ave, Legazpi City, 4500 Albay",
    hours: "Mon–Sun, 10AM–9PM",
    maker: "SM City Legazpi",
    whereToBuy: "Zone 9 Imelda Roces Ave, Legazpi City, 4500 Albay",
    description: "Shopping mall along Imelda Roces Ave, Legazpi City.",
    bestSeller: { name: "Kultura Bicolano Corner", price: "₱180 – ₱1,800", image: "/images/albay/sm-city-legazpi.jpg" },
    catalog: [
      { id: "119-1", name: "Kultura Bicolano Corner", price: "₱180 – ₱1,800", description: "Abaca bags, pili treats, and local apparel.", isBestSeller: true },
      { id: "119-2", name: "SM Supermarket & Foodhall", price: "Retail", description: "Full grocery and dining concourse." },
    ],
  },
  {
    id: 120,
    slug: "llenas-store",
    name: "Llena's Store",
    province: "Albay",
    category: "Stores & Retail",
    featured: false,
    icon: "pili",
    image: "/images/albay/llenas-store.jpg",
    address: "Purok 3, Tabon-tabon, Daraga, 4501 Albay",
    hours: "Mon–Sun, Open 24 hours",
    maker: "Llena's Store",
    whereToBuy: "Purok 3, Tabon-tabon, Daraga, 4501 Albay",
    description: "24-hour neighborhood store in Tabon-tabon, Daraga.",
    bestSeller: { name: "24/7 Pantry & Cold Drinks", price: "₱15 – ₱250", image: "/images/albay/llenas-store.jpg" },
    catalog: [
      { id: "120-1", name: "24/7 Pantry & Cold Drinks", price: "₱15 – ₱250", description: "Everyday rice, canned goods, snacks, and beverages.", isBestSeller: true },
      { id: "120-2", name: "Mobile Load & Essentials", price: "₱20+", description: "Prepaid top-ups and household items." },
    ],
  },

  // Cafes & Bakeries
  {
    id: 121,
    slug: "pastry-haven-cafe",
    name: "Pastry Haven Cafe",
    province: "Albay",
    category: "Cafes & Bakeries",
    featured: false,
    icon: "cacao",
    image: "/images/albay/pastry-haven-cafe.jpg",
    address: "Rizal St, Daraga, 4501 Albay",
    hours: "Mon–Sun, 9AM–9PM",
    maker: "Pastry Haven Cafe",
    whereToBuy: "Rizal St, Daraga, 4501 Albay",
    description: "Bakery and cafe on Rizal St, Daraga, Albay.",
    bestSeller: { name: "Pili Caramel Sans Rival Slice", price: "₱165", image: "/images/albay/pastry-haven-cafe.jpg" },
    catalog: [
      { id: "121-1", name: "Pili Caramel Sans Rival Slice", price: "₱165", description: "Layered meringue, buttercream, and roasted pili.", isBestSeller: true },
      { id: "121-2", name: "Iced Spanish Latte", price: "₱135", description: "Espresso with sweetened milk over ice." },
      { id: "121-3", name: "Box of 6 Ensaymada", price: "₱290", description: "Soft brioche topped with butter and cheese." },
    ],
  },
  {
    id: 122,
    slug: "kape-sa-harong-legazpi",
    name: "Kape sa Harong - Legazpi Branch",
    province: "Albay",
    category: "Cafes & Bakeries",
    featured: false,
    icon: "cacao",
    image: "/images/albay/kape-sa-harong-legazpi.jpg",
    address: "2nd Floor, Pecson Building, Cabangan, Legazpi City, Albay",
    hours: "Mon–Sun, 10AM–10PM",
    maker: "Kape sa Harong",
    whereToBuy: "2nd Floor, Pecson Building, Cabangan, Legazpi City",
    description: "Coffee shop in Cabangan, Legazpi City.",
    bestSeller: { name: "Harong Iced Sea Salt Latte", price: "₱145", image: "/images/albay/kape-sa-harong-legazpi.jpg" },
    catalog: [
      { id: "122-1", name: "Harong Iced Sea Salt Latte", price: "₱145", description: "Double espresso topped with salted cream foam.", isBestSeller: true },
      { id: "122-2", name: "Hot Tablea Mocha", price: "₱140", description: "Local Bicol cacao blended with espresso." },
      { id: "122-3", name: "Toasted Ham & Cheese Croissant", price: "₱155", description: "Flaky butter croissant served warm." },
    ],
  },
  {
    id: 123,
    slug: "cafe-fabrika",
    name: "Cafe Fabrika",
    province: "Albay",
    category: "Cafes & Bakeries",
    featured: false,
    icon: "cacao",
    image: "/images/albay/cafe-fabrika.jpg",
    address: "LG Paran Bldg, Daraga, Albay",
    hours: "Mon–Wed & Sat–Sun 7AM–9PM, Thu 9AM–9PM, Fri 7:30AM–9PM",
    maker: "Cafe Fabrika",
    whereToBuy: "LG Paran Bldg, Daraga, Albay",
    description: "Cafe at LG Paran Building, Daraga, Albay.",
    bestSeller: { name: "Fabrika Dirty Horchata", price: "₱150", image: "/images/albay/cafe-fabrika.jpg" },
    catalog: [
      { id: "123-1", name: "Fabrika Dirty Horchata", price: "₱150", description: "Cinnamon rice milk poured over espresso.", isBestSeller: true },
      { id: "123-2", name: "Garlic Longganisa Pasta", price: "₱215", description: "Albay-style longganisa in olive oil." },
    ],
  },
  {
    id: 124,
    slug: "better-batter-cafe",
    name: "Better Batter Cafe",
    province: "Albay",
    category: "Cafes & Bakeries",
    featured: false,
    icon: "cacao",
    image: "/images/albay/better-batter-cafe.jpg",
    address: "Purok 6 Rizal St, Cabangan West, Legazpi City, 4500 Albay",
    hours: "Mon–Sat 10AM–11PM, Sun 2PM–11PM",
    maker: "Better Batter Cafe",
    whereToBuy: "Purok 6 Rizal St, Cabangan West, Legazpi City",
    description: "Cafe and pastry shop in Cabangan West, Legazpi City.",
    bestSeller: { name: "Belgian Waffle & Fried Chicken", price: "₱230", image: "/images/albay/better-batter-cafe.jpg" },
    catalog: [
      { id: "124-1", name: "Belgian Waffle & Fried Chicken", price: "₱230", description: "Crisp buttermilk waffle with spiced honey.", isBestSeller: true },
      { id: "124-2", name: "Classic Burnt Basque Cheesecake", price: "₱175", description: "Baked daily in small batches." },
      { id: "124-3", name: "Iced Caramel Macchiato", price: "₱140", description: "Espresso with steamed milk and caramel." },
    ],
  },
  {
    id: 125,
    slug: "alea-chocolates-cafe",
    name: "Alea Chocolates Café",
    province: "Albay",
    category: "Cafes & Bakeries",
    featured: false,
    icon: "cacao",
    image: "/images/albay/alea-chocolates-cafe.jpg",
    address: "1F, J&P Building, 630 Barangay 17 Rizal St, Ilawod, Legazpi City, 4500 Albay",
    hours: "Mon & Wed–Sun 9AM–10PM, Tue 9AM–6PM",
    maker: "Alea Chocolates Café",
    whereToBuy: "J&P Building, Rizal St, Ilawod, Legazpi City",
    description: "Chocolate cafe in Ilawod, Legazpi City.",
    bestSeller: { name: "70% Bicol Dark Chocolate Sikwate", price: "₱160", image: "/images/albay/alea-chocolates-cafe.jpg" },
    catalog: [
      { id: "125-1", name: "70% Bicol Dark Chocolate Sikwate", price: "₱160", description: "Rich single-origin cacao drink made from Albay beans.", isBestSeller: true },
      { id: "125-2", name: "Pili & Dark Chocolate Bark (150g)", price: "₱240", description: "Roasted pili nuts folded into dark chocolate." },
      { id: "125-3", name: "Tablea Brownie Box (4 pcs)", price: "₱220", description: "Fudgy brownies baked with local tablea." },
    ],
  },
];

export const INITIAL_BICOL_PRODUCTS: BicolProduct[] = [
  {
    id: 1,
    slug: "legazpi-daraga-pili-confectioners",
    name: "Legazpi & Daraga Pili Confectioners",
    province: "Albay",
    category: "Delicacies & Sweets",
    price: "₱160 – ₱480",
    rating: "4.9",
    featured: true,
    icon: "pili",
    image: "/images/showcase-1.jpg",
    address: "Albay Pasalubong Center, Legazpi City & Daraga Public Market",
    hours: "Mon–Sun, 7AM–8PM",
    maker: "Legazpi & Daraga Pili Confectioners",
    whereToBuy: "Albay Pasalubong Center, Legazpi City & Daraga Public Market",
    description:
      "Roasted pili nuts glazed with muscovado sugar or sea salt, alongside boxed Mazapan de Pili pastries.",
    bestSeller: {
      name: "Crispy Caramelized & Mazapan de Pili",
      price: "₱160 – ₱480",
      image: "/images/showcase-1.jpg",
    },
    catalog: [
      { id: "1-1", name: "Crispy Caramelized & Mazapan de Pili", price: "₱160 – ₱480", description: "Muscovado-glazed pili nuts and boxed mazapan pastries.", isBestSeller: true },
      { id: "1-2", name: "Sea Salt Roasted Pili (300g)", price: "₱260", description: "Lightly salted whole pili kernels." },
      { id: "1-3", name: "Pili Pastillas Box (16 pcs)", price: "₱195", description: "Milk and toasted pili confection." },
    ],
  },
  {
    id: 2,
    slug: "virac-camalig-abaca-weavers",
    name: "Virac & Camalig Abaca Weavers",
    province: "Catanduanes",
    category: "Abaca & Handicrafts",
    price: "₱350 – ₱2,400",
    rating: "4.9",
    featured: true,
    icon: "abaca",
    image: "/images/showcase-4.jpg",
    address: "Virac Craft Cooperatives, Catanduanes",
    hours: "Mon–Sat, 8AM–6PM",
    maker: "Virac & Camalig Abaca Weavers",
    whereToBuy: "Virac Craft Cooperatives (Catanduanes) & Camalig Shops (Albay)",
    description:
      "Handwoven abaca tote bags, placemats, and home items made by weavers in Catanduanes.",
    bestSeller: {
      name: "Handwoven Abaca Bags & Homeware",
      price: "₱350 – ₱2,400",
      image: "/images/showcase-4.jpg",
    },
    catalog: [
      { id: "2-1", name: "Handwoven Abaca Bags & Homeware", price: "₱350 – ₱2,400", description: "Structured abaca totes, placemats, and lampshades.", isBestSeller: true },
      { id: "2-2", name: "Pinukpok Table Runner", price: "₱680", description: "Hand-beaten abaca fiber runner." },
      { id: "2-3", name: "Woven Abaca Slippers", price: "₱290", description: "Indoor woven house slippers." },
    ],
  },
  {
    id: 3,
    slug: "camalig-home-kitchens",
    name: "Camalig Home Kitchens",
    province: "Albay",
    category: "Spicy & Condiments",
    price: "₱185 – ₱320",
    rating: "4.8",
    featured: true,
    icon: "jar",
    image: "/images/showcase-5.jpg",
    address: "Camalig Town Proper, Albay",
    hours: "Mon–Sun, 8AM–7PM",
    maker: "Camalig Home Kitchens",
    whereToBuy: "Camalig Town Proper, Legazpi Airport Shops & Naga Pasalubong Hubs",
    description:
      "Dried taro leaves and pork simmered in coconut cream with shrimp paste and chilies, packed in travel jars.",
    bestSeller: {
      name: "Bottled Laing, Pinangat & Bicol Express",
      price: "₱185 – ₱320",
      image: "/images/showcase-5.jpg",
    },
    catalog: [
      { id: "3-1", name: "Bottled Laing, Pinangat & Bicol Express", price: "₱185 – ₱320", description: "Vacuum-sealed travel jars ready to heat.", isBestSeller: true },
      { id: "3-2", name: "Extra Spicy Laing Jar (350g)", price: "₱220", description: "With extra siling labuyo." },
    ],
  },
  {
    id: 4,
    slug: "mayon-foothills-spice-makers",
    name: "Mayon Foothills Spice Makers",
    province: "Albay",
    category: "Spicy & Condiments",
    price: "₱120 – ₱250",
    rating: "4.8",
    featured: false,
    icon: "chili",
    image: "/images/showcase-5.jpg",
    address: "Tabaco City & Guinobatan Weekend Markets, Albay",
    hours: "Mon–Sun, 8AM–6PM",
    maker: "Mayon Foothills Spice Makers",
    whereToBuy: "Tabaco City, Guinobatan & Legazpi Weekend Markets",
    description:
      "Small-batch bird's eye chili paste mixed with garlic, pili oil, and fermented coconut sap vinegar.",
    bestSeller: {
      name: "Siling Labuyo Chili Paste & Spiced Sukang Bicol",
      price: "₱120 – ₱250",
      image: "/images/showcase-5.jpg",
    },
    catalog: [
      { id: "4-1", name: "Siling Labuyo Chili Paste & Spiced Sukang Bicol", price: "₱120 – ₱250", description: "Roasted chili garlic paste and spiced coconut vinegar.", isBestSeller: true },
      { id: "4-2", name: "Pure Spiced Sukang Bicol (500ml)", price: "₱140", description: "Infused with chilies, garlic, and peppercorns." },
    ],
  },
  {
    id: 5,
    slug: "naga-city-microbrewers",
    name: "Naga City Microbrewers",
    province: "Camarines Sur",
    category: "Beverages & Cacao",
    price: "₱140 – ₱780",
    rating: "4.7",
    featured: true,
    icon: "brew",
    image: "/images/showcase-2.jpg",
    address: "Magsaysay Avenue, Naga City, Camarines Sur",
    hours: "Tue–Sun, 4PM–12AM",
    maker: "Naga City Microbrewers",
    whereToBuy: "Magsaysay Avenue Craft Bars & Specialty Shops, Naga City",
    description:
      "Golden ale brewed in Naga City with real siling labuyo for a warm, peppery finish.",
    bestSeller: {
      name: "Handiong Sili Craft Beer (6-Pack)",
      price: "₱780",
      image: "/images/showcase-2.jpg",
    },
    catalog: [
      { id: "5-1", name: "Handiong Sili Craft Beer (6-Pack)", price: "₱780", description: "Crisp golden ale brewed with siling labuyo.", isBestSeller: true },
      { id: "5-2", name: "Handiong Single Bottle (330ml)", price: "₱140", description: "Chilled single bottle." },
    ],
  },
  {
    id: 6,
    slug: "polangui-malinao-cacao-growers",
    name: "Polangui & Malinao Cacao Growers",
    province: "Albay",
    category: "Beverages & Cacao",
    price: "₱150 – ₱420",
    rating: "4.9",
    featured: false,
    icon: "cacao",
    image: "/images/showcase-2.jpg",
    address: "Polangui & Legazpi Agri-Trade Centers, Albay",
    hours: "Mon–Sat, 8AM–5PM",
    maker: "Polangui & Malinao Cacao Growers",
    whereToBuy: "Legazpi Cafes & Albay Agri-Trade Centers",
    description:
      "Stone-ground cacao molded into tablea discs for hot sikwate and 70% dark chocolate bars.",
    bestSeller: {
      name: "Single-Origin Bicol Tablea & Dark Chocolate",
      price: "₱150 – ₱420",
      image: "/images/showcase-2.jpg",
    },
    catalog: [
      { id: "6-1", name: "Single-Origin Bicol Tablea & Dark Chocolate", price: "₱150 – ₱420", description: "Pure cacao tablea discs for sikwate.", isBestSeller: true },
      { id: "6-2", name: "70% Dark Chocolate Bar (100g)", price: "₱180", description: "Stone-ground dark chocolate." },
    ],
  },
  {
    id: 7,
    slug: "sorsogon-botanical-pili-collective",
    name: "Sorsogon Botanical & Pili Pulp Collective",
    province: "Sorsogon",
    category: "Skincare & Wellness",
    price: "₱220 – ₱890",
    rating: "4.9",
    featured: true,
    icon: "oil",
    image: "/images/showcase-3.jpg",
    address: "Sorsogon City Pasalubong Center & Gubat, Sorsogon",
    hours: "Mon–Sun, 9AM–6PM",
    maker: "Sorsogon Botanical & Pili Pulp Collective",
    whereToBuy: "Sorsogon City Pasalubong Center & Gubat Eco-Boutiques",
    description:
      "Cold-pressed oil from pili pulp and kernels, bottled as facial oil, balms, and bar soaps.",
    bestSeller: {
      name: "Pure Pili Nut Oil & Natural Wellness Soaps",
      price: "₱220 – ₱890",
      image: "/images/showcase-3.jpg",
    },
    catalog: [
      { id: "7-1", name: "Pure Pili Nut Oil & Natural Wellness Soaps", price: "₱220 – ₱890", description: "Cold-pressed pili facial oil and moisturizing bar soaps.", isBestSeller: true },
      { id: "7-2", name: "Pili Lip & Skin Balm", price: "₱220", description: "Small-batch beeswax and pili oil balm." },
    ],
  },
  {
    id: 8,
    slug: "putsan-pottery-tabaco-cutlers",
    name: "Putsan Pottery Guild & Tabaco Cutlers",
    province: "Albay",
    category: "Abaca & Handicrafts",
    price: "₱180 – ₱1,850",
    rating: "4.7",
    featured: false,
    icon: "pottery",
    image: "/images/showcase-4.jpg",
    address: "Barangay Putsan, Tiwi & Cobo, Tabaco City, Albay",
    hours: "Mon–Sat, 8AM–5PM",
    maker: "Putsan Pottery Guild & Tabaco Cutlers",
    whereToBuy: "Barangay Putsan (Tiwi) & Cobo Blade Forges (Tabaco City)",
    description:
      "Clay pots, planters, and stoves from Tiwi, plus hand-forged steel bolos from Tabaco.",
    bestSeller: {
      name: "Tiwi Red Clay Pottery & Handforged Blades",
      price: "₱180 – ₱1,850",
      image: "/images/showcase-4.jpg",
    },
    catalog: [
      { id: "8-1", name: "Tiwi Red Clay Pottery & Handforged Blades", price: "₱180 – ₱1,850", description: "Terracotta planters, clay pots, and forged kitchen knives.", isBestSeller: true },
      { id: "8-2", name: "Clay Cooking Palayok", price: "₱280", description: "Traditional earthen cooking pot." },
    ],
  },
  {
    id: 9,
    slug: "paracale-goldsmiths",
    name: "Paracale Goldsmiths",
    province: "Camarines Norte",
    category: "Abaca & Handicrafts",
    price: "₱3,500 – ₱25,000+",
    rating: "5.0",
    featured: true,
    icon: "gold",
    image: "/images/showcase-4.jpg",
    address: "Paracale Poblacion, Camarines Norte",
    hours: "Mon–Sat, 9AM–5PM",
    maker: "Paracale Goldsmiths",
    whereToBuy: "Paracale Poblacion Jewelry Workshops & Daet Stores",
    description:
      "Gold filigree necklaces, rings, and earrings made by goldsmiths in Paracale.",
    bestSeller: {
      name: "Paracale Handcrafted Fine Gold Filigree",
      price: "₱3,500 – ₱25,000+",
      image: "/images/showcase-4.jpg",
    },
    catalog: [
      { id: "9-1", name: "Paracale Handcrafted Fine Gold Filigree", price: "₱3,500 – ₱25,000+", description: "Hand-twisted tambourine necklaces and filigree rings.", isBestSeller: true },
      { id: "9-2", name: "Filigree Drop Earrings", price: "₱4,200", description: "Lightweight gold filigree earrings." },
    ],
  },
  {
    id: 10,
    slug: "masbate-dairy-makers",
    name: "Masbate Dairy Makers",
    province: "Masbate",
    category: "Delicacies & Sweets",
    price: "₱130 – ₱290",
    rating: "4.8",
    featured: false,
    icon: "pili",
    image: "/images/showcase-1.jpg",
    address: "Masbate City Port Stalls & Milagros, Masbate",
    hours: "Mon–Sun, 7AM–7PM",
    maker: "Masbate Dairy Makers",
    whereToBuy: "Masbate City Port Pasalubong Stalls & Milagros",
    description:
      "Slow-cooked carabao milk pastillas (Carmelado) paired with sweet coconut-sweet potato Molido.",
    bestSeller: {
      name: "Masbate Carmelado & Molido Milk Sweets",
      price: "₱130 – ₱290",
      image: "/images/showcase-1.jpg",
    },
    catalog: [
      { id: "10-1", name: "Masbate Carmelado & Molido Milk Sweets", price: "₱130 – ₱290", description: "Carabao milk pastillas and sweet potato molido.", isBestSeller: true },
      { id: "10-2", name: "Carmelado Box (24 pcs)", price: "₱220", description: "Freshly packed milk sweets." },
    ],
  },
  {
    id: 11,
    slug: "iriga-rinconada-home-canners",
    name: "Iriga & Rinconada Home Canners",
    province: "Camarines Sur",
    category: "Spicy & Condiments",
    price: "₱170 – ₱280",
    rating: "4.8",
    featured: false,
    icon: "jar",
    image: "/images/showcase-5.jpg",
    address: "Iriga City Public Market, Camarines Sur",
    hours: "Mon–Sun, 7AM–6PM",
    maker: "Iriga & Rinconada Home Canners",
    whereToBuy: "Iriga City Public Market & Naga City Pasalubong Centers",
    description:
      "Grated santol cooked in coconut milk, ginger, lemongrass, and red chilies, jarred for easy reheating.",
    bestSeller: {
      name: "Sinantolan (Santol sa Gata) Gourmet Jars",
      price: "₱170 – ₱280",
      image: "/images/showcase-5.jpg",
    },
    catalog: [
      { id: "11-1", name: "Sinantolan (Santol sa Gata) Gourmet Jars", price: "₱170 – ₱280", description: "Simmered santol in gata with lemongrass and chili.", isBestSeller: true },
      { id: "11-2", name: "Mild Sinantolan Jar (250g)", price: "₱170", description: "Light spice level." },
    ],
  },
  {
    id: 12,
    slug: "naga-social-enterprise-sewers",
    name: "Naga Social Enterprise Sewers",
    province: "Camarines Sur",
    category: "Abaca & Handicrafts",
    price: "₱380 – ₱750",
    rating: "4.9",
    featured: false,
    icon: "plush",
    image: "/images/showcase-4.jpg",
    address: "Naga City Creative Hubs, Camarines Sur",
    hours: "Mon–Sat, 9AM–6PM",
    maker: "Naga Social Enterprise Sewers",
    whereToBuy: "Naga City Creative Hubs & Regional Trade Fairs",
    description:
      "Hand-stitched plush toys based on Bicol folklore and local wildlife, sewn from upcycled woven cloth.",
    bestSeller: {
      name: "Upcycled Bicol Folklore Plush ('Encantures')",
      price: "₱380 – ₱750",
      image: "/images/showcase-4.jpg",
    },
    catalog: [
      { id: "12-1", name: "Upcycled Bicol Folklore Plush ('Encantures')", price: "₱380 – ₱750", description: "Collectible plush toys made from upcycled textiles.", isBestSeller: true },
      { id: "12-2", name: "Mini Keychain Plush", price: "₱220", description: "Pocket-sized folklore character." },
    ],
  },
  ...ALBAY_BUSINESS_LISTINGS,
];

export function getStoreBySlug(slug: string): BicolProduct | undefined {
  return INITIAL_BICOL_PRODUCTS.find((item) => item.slug === slug);
}
