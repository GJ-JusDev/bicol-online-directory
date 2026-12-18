import type { BicolProvince } from "@/data/products";

export interface BicolProvinceInfo {
  name: BicolProvince;
  tagline: string;
  capitalAndHubs: string[];
  specialties: string[];
  topIndustries: string[];
  overview: string;
}

export const BICOL_PROVINCE_DETAILS: BicolProvinceInfo[] = [
  {
    name: "Albay",
    tagline: "Land of Mayon & Culinary Heritage",
    capitalAndHubs: ["Legazpi City", "Daraga", "Camalig", "Tabaco", "Tiwi"],
    specialties: [
      "Caramelized & Mazapan de Pili",
      "Camalig Pinangat & Laing",
      "Tiwi Red Clay Pottery",
      "Tabaco Cutlery",
      "Bicol Tablea",
    ],
    topIndustries: [
      "Food & Delicacies",
      "Spicy & Condiments",
      "Pottery & Handforged Crafts",
      "Beverages & Cacao",
    ],
    overview:
      "Anchored by the iconic Mayon Volcano, Albay is Bicol's bustling commercial and culinary center—home to centuries-old pili confectioners in Daraga, heritage pinangat kitchens in Camalig, volcanic-clay potters in Tiwi, and master bladesmiths in Tabaco.",
  },
  {
    name: "Camarines Sur",
    tagline: "Heart of Bicol & Culinary Innovation",
    capitalAndHubs: ["Pili", "Naga City", "Iriga City", "Buhi", "Caramoan"],
    specialties: [
      "Handiong Sili Craft Beer",
      "Rinconada Sinantolan",
      "Buhi Handloom Weaving",
      "Kinalas & Local Delicacies",
    ],
    topIndustries: [
      "Beverages & Cacao",
      "Restaurant & Café",
      "Handicrafts & Weaving",
      "Agri-Products & Condiments",
    ],
    overview:
      "From the vibrant pilgrimage and university city of Naga to the Rinconada towns of Iriga and Buhi, Camarines Sur blends deep-rooted Bicolano traditions with modern craft breweries, handloom textiles, and gourmet regional flavors.",
  },
  {
    name: "Sorsogon",
    tagline: "Southern Gateway & Pili Botanical Hub",
    capitalAndHubs: ["Sorsogon City", "Gubat", "Bulusan", "Matnog", "Donsol"],
    specialties: [
      "Cold-Pressed Pili Nut Oil & Wellness Soaps",
      "Conserva",
      "Tinutungan na Bigas",
      "Eco-Tourism Crafts",
    ],
    topIndustries: [
      "Skincare & Wellness",
      "Eco-Tourism & Resorts",
      "Food & Delicacies",
      "Handicrafts",
    ],
    overview:
      "Situated at the southern tip of Luzon, Sorsogon is renowned for its lush pili orchards, cold-pressed botanical skincare collectives, surfing beaches in Gubat, whale shark eco-tourism in Donsol, and heritage sweets.",
  },
  {
    name: "Catanduanes",
    tagline: "Abaca Capital of the Philippines",
    capitalAndHubs: ["Virac", "Bato", "Baras", "Pandan"],
    specialties: [
      "Handwoven Abaca Bags & Homeware",
      "Pinukpok Abaca Textiles",
      "Fresh Seafood & Latik Delicacies",
    ],
    topIndustries: [
      "Abaca & Handicrafts",
      "Handloom Textiles",
      "Eco-Tourism",
      "Coastal Delicacies",
    ],
    overview:
      "Known as the Happy Island and the Abaca Capital of the Philippines, Catanduanes sustains generations of skilled weavers in Virac and neighboring municipalities who transform resilient Manila hemp into export-grade bags, textiles, and home decor.",
  },
  {
    name: "Camarines Norte",
    tagline: "Historic Town of Gold & Surfing Coast",
    capitalAndHubs: ["Daet", "Paracale", "Jose Panganiban", "Vinzons"],
    specialties: [
      "Paracale Handcrafted Fine Gold Filigree",
      "Formosa Queen Pineapple Products",
      "Daet Local Confections",
    ],
    topIndustries: [
      "Jewelry & Fine Crafts",
      "Agri-Products",
      "Food & Delicacies",
      "Coastal Tourism",
    ],
    overview:
      "Camarines Norte pairs centuries-old goldsmithing heritage in Paracale—famous for intricate hand-twisted tambourine filigree—with sweet Formosa pineapples and laid-back surf towns along Daet's Bagasbas coast.",
  },
  {
    name: "Masbate",
    tagline: "Rodeo Capital & Dairy Artisans",
    capitalAndHubs: ["Masbate City", "Milagros", "Aroroy", "Mandaon"],
    specialties: [
      "Masbate Carmelado (Carabao Milk Pastillas)",
      "Molido Sweets",
      "Dried Fish & Ranch Dairy Goods",
    ],
    topIndustries: [
      "Delicacies & Sweets",
      "Ranch & Dairy Produce",
      "Seafood & Coastal Goods",
      "Eco-Tourism",
    ],
    overview:
      "An island province celebrated for its rolling cattle ranches and annual Rodeo Festival, Masbate is famous across Region V for slow-cooked carabao milk carmelado, sweet molido confections, and abundant coastal delicacies.",
  },
];
