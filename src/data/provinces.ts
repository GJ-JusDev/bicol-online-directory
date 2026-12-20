import type { BicolProvince } from "@/data/products";

export interface BicolProvinceInfo {
  name: BicolProvince;
  slug: string;
  psgcCode: string;
  center: [number, number];
  zoom: number;
  capitalAndHubs: string[];
  specialties: string[];
  topIndustries: string[];
  overview: string;
}

export const BICOL_PROVINCE_DETAILS: BicolProvinceInfo[] = [
  {
    name: "Albay",
    slug: "albay",
    psgcCode: "050500000",
    center: [13.1775, 123.528],
    zoom: 10,
    capitalAndHubs: ["Legazpi City", "Daraga", "Camalig", "Tabaco", "Tiwi"],
    specialties: [
      "Pili",
      "Pinangat & laing",
      "Tiwi clay pottery",
      "Tabaco cutlery",
      "Tablea",
    ],
    topIndustries: [
      "Food & Delicacies",
      "Spicy & Condiments",
      "Pottery & Blades",
      "Beverages & Cacao",
    ],
    overview:
      "Albay includes Legazpi City, Daraga, Camalig, Tabaco, and Tiwi. Local makers are known for pili confections, pinangat and laing jars, red clay pottery, hand-forged bolos, and stone-ground tablea.",
  },
  {
    name: "Camarines Sur",
    slug: "camarines-sur",
    psgcCode: "051700000",
    center: [13.525, 123.3486],
    zoom: 9,
    capitalAndHubs: ["Pili", "Naga City", "Iriga City", "Buhi", "Caramoan"],
    specialties: [
      "Sili craft beer",
      "Sinantolan",
      "Buhi handloom cloth",
      "Kinalas & local snacks",
    ],
    topIndustries: [
      "Beverages & Cacao",
      "Restaurants & Cafes",
      "Weaving & Crafts",
      "Condiments",
    ],
    overview:
      "Camarines Sur covers Naga City, Pili, Iriga, Buhi, and Caramoan. Shops and workshops here produce craft beer with siling labuyo, jarred sinantolan, woven textiles from Buhi, and everyday baked goods.",
  },
  {
    name: "Sorsogon",
    slug: "sorsogon",
    psgcCode: "056200000",
    center: [12.8755, 124.0],
    zoom: 10,
    capitalAndHubs: ["Sorsogon City", "Gubat", "Bulusan", "Matnog", "Donsol"],
    specialties: [
      "Pili nut oil & soaps",
      "Conserva",
      "Tinutungan na bigas",
      "Woven crafts",
    ],
    topIndustries: [
      "Skincare & Wellness",
      "Resorts & Stays",
      "Food & Delicacies",
      "Handicrafts",
    ],
    overview:
      "At the southern end of Bicol, Sorsogon connects Sorsogon City, Gubat, Bulusan, Matnog, and Donsol. Local producers press pili oil for skincare and soaps alongside traditional rice cakes and coastal stays.",
  },
  {
    name: "Catanduanes",
    slug: "catanduanes",
    psgcCode: "052000000",
    center: [13.8, 124.25],
    zoom: 10,
    capitalAndHubs: ["Virac", "Bato", "Baras", "Pandan"],
    specialties: [
      "Abaca bags & homeware",
      "Pinukpok cloth",
      "Seafood & latik sweets",
    ],
    topIndustries: [
      "Abaca & Handicrafts",
      "Handloom Textiles",
      "Coastal Stays",
      "Food & Delicacies",
    ],
    overview:
      "Catanduanes is the main abaca-producing province in Region V. Weavers in Virac, Bato, Baras, and Pandan turn Manila hemp fiber into tote bags, mats, lampshades, and pinukpok fabric.",
  },
  {
    name: "Camarines Norte",
    slug: "camarines-norte",
    psgcCode: "051600000",
    center: [14.139, 122.7633],
    zoom: 10,
    capitalAndHubs: ["Daet", "Paracale", "Jose Panganiban", "Vinzons"],
    specialties: [
      "Paracale gold filigree",
      "Formosa pineapple",
      "Daet baked goods",
    ],
    topIndustries: [
      "Jewelry & Fine Crafts",
      "Farm Produce",
      "Food & Delicacies",
      "Coastal Tourism",
    ],
    overview:
      "Camarines Norte includes Daet, Paracale, Jose Panganiban, and Vinzons. Paracale workshops make hand-twisted gold filigree jewelry, while farms around Daet grow sweet Formosa pineapples.",
  },
  {
    name: "Masbate",
    slug: "masbate",
    psgcCode: "054100000",
    center: [12.37, 123.62],
    zoom: 9,
    capitalAndHubs: ["Masbate City", "Milagros", "Aroroy", "Mandaon"],
    specialties: [
      "Caramelado pastillas",
      "Molido sweets",
      "Dried fish & dairy",
    ],
    topIndustries: [
      "Delicacies & Sweets",
      "Dairy & Ranch Goods",
      "Seafood",
      "Local Tourism",
    ],
    overview:
      "Masbate spans Masbate City, Milagros, Aroroy, and Mandaon. Dairy makers cook carabao milk into carmelado pastillas, alongside sweet potato molido and dried seafood from island ports.",
  },
];

export function getProvinceBySlug(slug: string): BicolProvinceInfo | undefined {
  return BICOL_PROVINCE_DETAILS.find((p) => p.slug === slug);
}
