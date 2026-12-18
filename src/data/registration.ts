import type { BicolProvince, ProductCategory } from "@/data/products";

export type RegistrationRole = "customer" | "business";

export type BusinessAccountPlan = "default" | "premium";

export const BUSINESS_PLAN_LABELS: Record<BusinessAccountPlan, string> = {
  default: "Default Account (Free Starter Listing)",
  premium: "Premium Business Account (Featured Growth Partner)",
};

export type BusinessKindId =
  | "food-delicacies"
  | "restaurant-cafe"
  | "handicrafts-weaving"
  | "jewelry-fine-crafts"
  | "agri-condiments"
  | "skincare-wellness-ecotourism";

export interface BusinessKindOption {
  id: BusinessKindId;
  label: string;
  subtypes: string[];
  recommendsFdaSanitary: boolean;
}

export const BUSINESS_KINDS: BusinessKindOption[] = [
  {
    id: "food-delicacies",
    label: "Food & Delicacies",
    subtypes: [
      "Pili Confectionery",
      "Pasalubong Shop",
      "Bakery/Pastries",
      "Cacao/Tablea Maker",
    ],
    recommendsFdaSanitary: true,
  },
  {
    id: "restaurant-cafe",
    label: "Restaurant & Café",
    subtypes: [
      "Full-Service Restaurant",
      "Local Eatery/Carinderia",
      "Specialty Coffee Shop",
      "Craft Brewery/Bar",
    ],
    recommendsFdaSanitary: true,
  },
  {
    id: "handicrafts-weaving",
    label: "Handicrafts & Weaving",
    subtypes: [
      "Abaca Weaver",
      "Pottery/Ceramics",
      "Woodcraft/Bamboo",
      "Handloom Textiles",
    ],
    recommendsFdaSanitary: false,
  },
  {
    id: "jewelry-fine-crafts",
    label: "Jewelry & Fine Crafts",
    subtypes: ["Paracale Goldsmith/Filigree", "Fashion Accessories"],
    recommendsFdaSanitary: false,
  },
  {
    id: "agri-condiments",
    label: "Agri-Products & Condiments",
    subtypes: [
      "Chili/Siling Labuyo Sauces",
      "Bottled Laing/Pinangat",
      "Organic Farm Produce",
    ],
    recommendsFdaSanitary: false,
  },
  {
    id: "skincare-wellness-ecotourism",
    label: "Skincare, Wellness & Eco-Tourism",
    subtypes: [
      "Pili Oil/Botanicals",
      "Resort/Farm Stay",
      "Souvenir Boutique",
    ],
    recommendsFdaSanitary: false,
  },
];

export type PermitDocKey = "dtiSec" | "mayorsPermit" | "bir2303" | "fdaSanitary";

export interface PermitDocumentInfo {
  key: PermitDocKey;
  title: string;
  subtitle: string;
  required: boolean;
}

export const PERMIT_DOCUMENTS: PermitDocumentInfo[] = [
  {
    key: "dtiSec",
    title: "DTI Business Name Registration OR SEC Certificate",
    subtitle: "DTI Certificate for Sole Proprietorship or SEC Registration for Partnership/Corporation",
    required: true,
  },
  {
    key: "mayorsPermit",
    title: "Mayor's Permit / Business Permit",
    subtitle: "Current LGU Municipal or City Business Permit",
    required: true,
  },
  {
    key: "bir2303",
    title: "BIR Certificate of Registration (Form 2303)",
    subtitle: "Bureau of Internal Revenue Certificate of Registration",
    required: true,
  },
  {
    key: "fdaSanitary",
    title: "FDA License to Operate (LTO) / Sanitary Permit",
    subtitle: "Optional general permit — strongly recommended for Food & Restaurant enterprises",
    required: false,
  },
];

export interface UploadedPermitFile {
  fileName: string;
  fileSize: number;
  fileType: string;
}

export interface CustomerRegistrationPayload {
  role: "customer";
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  province: BicolProvince;
  municipality: string;
  interests: ProductCategory[];
}

export interface BusinessRegistrationPayload {
  role: "business";
  accountPlan: BusinessAccountPlan;
  ownerName: string;
  email: string;
  mobile: string;
  businessName: string;
  businessKind: string;
  businessSubtypes: string[];
  province: BicolProvince;
  address: string;
  description: string;
  permits: Partial<Record<PermitDocKey, UploadedPermitFile>>;
}

export type PreRegistrationPayload =
  | CustomerRegistrationPayload
  | BusinessRegistrationPayload;

export interface RegistrationConfirmation {
  referenceId: string;
  role: RegistrationRole;
  roleLabel: string;
  accountPlan?: BusinessAccountPlan;
  submittedAt: string;
  applicantName: string;
  email: string;
  mobile: string;
  province: BicolProvince;
  summaryLines: { label: string; value: string }[];
  uploadedPermits: { title: string; fileName: string; fileSize: number }[];
}
