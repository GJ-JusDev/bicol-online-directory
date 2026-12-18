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

export interface BicolProduct {
  id: number;
  name: string;
  province: BicolProvince;
  category: ProductCategory;
  price: string;
  rating: string;
  featured: boolean;
  icon: CraftIconKey;
  maker: string;
  whereToBuy: string;
  description: string;
}

export interface ShowcaseSlide {
  src: string;
  alt: string;
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    src: "/images/showcase-1.jpg",
    alt: "Bicol Artisan Dessert & Pili Treat",
  },
  {
    src: "/images/showcase-2.jpg",
    alt: "Bicolano Culinary & Café Showcase",
  },
  {
    src: "/images/showcase-3.jpg",
    alt: "Aguas Farm Heritage Architecture",
  },
  {
    src: "/images/showcase-4.jpg",
    alt: "Bicol Eco-Resort & Native Craft",
  },
  {
    src: "/images/showcase-5.jpg",
    alt: "Local Bicol Dining & Hospitality",
  },
];

export const CATEGORY_ICON_MAP: Record<ProductCategory, CraftIconKey> = {
  "Delicacies & Sweets": "pili",
  "Spicy & Condiments": "chili",
  "Abaca & Handicrafts": "abaca",
  "Beverages & Cacao": "cacao",
  "Skincare & Wellness": "oil",
};

export const THEME_SWATCHES = [
  { hex: "#022658", bgClass: "bg-[#022658] border border-white/30", textClass: "text-[#FBE6BF]" },
  { hex: "#EE7600", bgClass: "bg-[#EE7600]", textClass: "text-white" },
  { hex: "#F5A800", bgClass: "bg-[#F5A800]", textClass: "text-[#022658]" },
  { hex: "#FBE6BF", bgClass: "bg-[#FBE6BF]", textClass: "text-[#022658]" },
] as const;

export const INITIAL_BICOL_PRODUCTS: BicolProduct[] = [
  {
    id: 1,
    name: "Crispy Caramelized & Mazapan de Pili",
    province: "Albay",
    category: "Delicacies & Sweets",
    price: "₱160 – ₱480",
    rating: "4.9",
    featured: true,
    icon: "pili",
    maker: "Legazpi & Daraga Pili Confectioners",
    whereToBuy: "Albay Pasalubong Center, Legazpi City & Daraga Public Market",
    description:
      "Bicol’s iconic indigenous nut roasted to perfection and glazed with golden muscovado sugar, sea salt, or crafted into rich, melt-in-your-mouth Mazapan de Pili pastries.",
  },
  {
    id: 2,
    name: "Handwoven Abaca Bags & Homeware",
    province: "Catanduanes",
    category: "Abaca & Handicrafts",
    price: "₱350 – ₱2,400",
    rating: "4.9",
    featured: true,
    icon: "abaca",
    maker: "Virac & Camalig Abaca Weavers",
    whereToBuy: "Virac Craft Cooperatives (Catanduanes) & Camalig Heritage Shops (Albay)",
    description:
      "Known as the Abaca Capital of the Philippines, Bicol artisans weave durable, eco-friendly Manila hemp fibers into structured tote bags, placemats, lampshades, and slippers.",
  },
  {
    id: 3,
    name: "Bottled Laing, Pinangat & Bicol Express",
    province: "Albay",
    category: "Spicy & Condiments",
    price: "₱185 – ₱320",
    rating: "4.8",
    featured: true,
    icon: "jar",
    maker: "Camalig Heritage Kitchens",
    whereToBuy: "Camalig Town Proper, Legazpi Airport Shops & Naga Pasalubong Hubs",
    description:
      "Slow-simmered dried taro leaves and tender pork in rich coconut cream (gata) infused with shrimp paste and fiery Bicolano chilies, vacuum-sealed for travel-ready pasalubong.",
  },
  {
    id: 4,
    name: "Siling Labuyo Chili Paste & Spiced Sukang Bicol",
    province: "Albay",
    category: "Spicy & Condiments",
    price: "₱120 – ₱250",
    rating: "4.8",
    featured: false,
    icon: "chili",
    maker: "Mayon Foothills Spice Makers",
    whereToBuy: "Tabaco City, Guinobatan & Legazpi Weekend Markets",
    description:
      "Small-batch roasted bird’s eye chili paste blended with garlic, pili oil, and naturally fermented coconut sap vinegar delivering Bicol’s signature clean volcanic heat.",
  },
  {
    id: 5,
    name: "Handiong Sili Craft Beer",
    province: "Camarines Sur",
    category: "Beverages & Cacao",
    price: "₱140 – ₱780 (6-Pack)",
    rating: "4.7",
    featured: true,
    icon: "brew",
    maker: "Naga City Microbrewers",
    whereToBuy: "Magsaysay Avenue Craft Bars & Specialty Shops, Naga City",
    description:
      "Named after the Bicolano epic hero, this crisp golden ale is brewed in Naga City and infused with real siling labuyo for a warm, aromatic spicy finish.",
  },
  {
    id: 6,
    name: "Single-Origin Bicol Tablea & Dark Chocolate",
    province: "Albay",
    category: "Beverages & Cacao",
    price: "₱150 – ₱420",
    rating: "4.9",
    featured: false,
    icon: "cacao",
    maker: "Polangui & Malinao Cacao Growers",
    whereToBuy: "Legazpi Artisan Cafés & Albay Agri-Trade Centers",
    description:
      "Fermented and stone-ground cacao beans grown in volcanic soil, molded into pure tablea discs for traditional sikwate hot chocolate and 70% dark chocolate bars.",
  },
  {
    id: 7,
    name: "Pure Pili Nut Oil & Natural Wellness Soaps",
    province: "Sorsogon",
    category: "Skincare & Wellness",
    price: "₱220 – ₱890",
    rating: "4.9",
    featured: true,
    icon: "oil",
    maker: "Sorsogon Botanical & Pili Pulp Collective",
    whereToBuy: "Sorsogon City Pasalubong Center & Gubat Eco-Boutiques",
    description:
      "Cold-pressed from nutrient-dense pili pulp and kernels—richer in beta-carotene and Vitamin E than olive oil—formulated into facial oils, balms, and moisturizing soaps.",
  },
  {
    id: 8,
    name: "Tiwi Red Clay Pottery & Handforged Blades",
    province: "Albay",
    category: "Abaca & Handicrafts",
    price: "₱180 – ₱1,850",
    rating: "4.7",
    featured: false,
    icon: "pottery",
    maker: "Putsan Pottery Guild & Tabaco Cutlers",
    whereToBuy: "Barangay Putsan (Tiwi) & Cobo Blade Forges (Tabaco City)",
    description:
      "Centuries-old terracotta pots, decorative planters, and earthen stoves shaped from Tiwi’s mineral-rich clay alongside hand-hammered stainless steel bolos from Tabaco.",
  },
  {
    id: 9,
    name: "Paracale Handcrafted Fine Gold Filigree",
    province: "Camarines Norte",
    category: "Abaca & Handicrafts",
    price: "₱3,500 – ₱25,000+",
    rating: "5.0",
    featured: true,
    icon: "gold",
    maker: "Paracale Master Goldsmiths",
    whereToBuy: "Paracale Poblacion Jewelry Workshops & Daet Heritage Stores",
    description:
      "From Bicol’s historic 'Town of Gold,' skilled goldsmiths hand-twist delicate gold threads into heirloom tambourine necklaces, rings, and filigree earrings.",
  },
  {
    id: 10,
    name: "Masbate Carmelado & Molido Milk Sweets",
    province: "Masbate",
    category: "Delicacies & Sweets",
    price: "₱130 – ₱290",
    rating: "4.8",
    featured: false,
    icon: "pili",
    maker: "Masbate Cattle Ranch & Dairy Artisans",
    whereToBuy: "Masbate City Port Pasalubong Stalls & Milagros",
    description:
      "Rich, chewy milk pastillas (Carmelado) cooked slowly from fresh carabao’s milk sourced from Masbate’s famous cattle ranches, paired with sweet coconut-sweet potato Molido.",
  },
  {
    id: 11,
    name: "Sinantolan (Santol sa Gata) Gourmet Jars",
    province: "Camarines Sur",
    category: "Spicy & Condiments",
    price: "₱170 – ₱280",
    rating: "4.8",
    featured: false,
    icon: "jar",
    maker: "Iriga & Rinconada Home Canners",
    whereToBuy: "Iriga City Public Market & Naga City Pasalubong Centers",
    description:
      "Grated wild cottonfruit (santol) simmered in thick coconut milk, ginger, lemongrass, and red chilies—a tangy, savory-spicy Bicolano staple perfect with steamed rice.",
  },
  {
    id: 12,
    name: "Upcycled Bicol Folklore Plush ('Encantures')",
    province: "Camarines Sur",
    category: "Abaca & Handicrafts",
    price: "₱380 – ₱750",
    rating: "4.9",
    featured: false,
    icon: "plush",
    maker: "Naga Social Enterprise Sewers",
    whereToBuy: "Naga City Creative Hubs & Regional Trade Fairs",
    description:
      "Hand-stitched collectible plush toys inspired by Bicolano mythology and local wildlife, crafted from upcycled woven textiles by community mothers in Camarines Sur.",
  },
];
