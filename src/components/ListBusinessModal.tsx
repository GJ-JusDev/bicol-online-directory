"use client";

import { useState, type FormEvent } from "react";
import {
  BICOL_PROVINCES,
  CATEGORY_ICON_MAP,
  PRODUCT_CATEGORIES,
  slugifyStoreName,
  type BicolProduct,
  type BicolProvince,
  type ProductCategory,
} from "@/data/products";
import { ModalDialog } from "@/components/ModalDialog";

interface ListBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: BicolProduct) => void;
}

export function ListBusinessModal({
  isOpen,
  onClose,
  onAddProduct,
}: ListBusinessModalProps) {
  const [name, setName] = useState("");
  const [province, setProvince] = useState<BicolProvince>("Albay");
  const [category, setCategory] = useState<ProductCategory>("Delicacies & Sweets");
  const [price, setPrice] = useState("");
  const [maker, setMaker] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPrice = price.trim();
    const trimmedMaker = maker.trim();
    const trimmedDesc = description.trim();
    if (!trimmedName || !trimmedPrice || !trimmedMaker || !trimmedDesc) return;

    const id = Date.now();
    const newProduct: BicolProduct = {
      id,
      slug: `${slugifyStoreName(trimmedName) || "store"}-${id}`,
      name: trimmedName,
      province,
      category,
      price: trimmedPrice,
      rating: "5.0",
      featured: true,
      icon: CATEGORY_ICON_MAP[category] || "pili",
      maker: trimmedMaker,
      whereToBuy: `${province} Local Trade Centers & Direct Maker`,
      description: trimmedDesc,
      bestSeller: {
        name: trimmedName,
        price: trimmedPrice,
      },
      catalog: [
        {
          id: `${id}-1`,
          name: trimmedName,
          price: trimmedPrice,
          description: trimmedDesc,
          isBestSeller: true,
        },
      ],
    };

    onAddProduct(newProduct);
    setName("");
    setProvince("Albay");
    setCategory("Delicacies & Sweets");
    setPrice("");
    setMaker("");
    setDescription("");
  };

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="submit-modal-title"
      maxWidthClass="max-w-lg"
    >
      <div>
        <div className="bg-[#022658] px-6 py-4 flex items-center justify-between text-white">
          <div>
            <h1 id="submit-modal-title" className="text-lg font-extrabold">
              List a Bicol-Made Product
            </h1>
            <p className="text-xs text-[#FBE6BF]">
              Add a local artisan item or enterprise to the live directory
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close submit form"
            className="rounded-xl bg-white/10 hover:bg-white/20 p-2 text-white transition cursor-pointer shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[78dvh] overflow-y-auto">
          <div>
            <label
              htmlFor="new-name"
              className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1"
            >
              Product Name *
            </label>
            <input
              id="new-name"
              name="productName"
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Roasted Pili Brittle or Buhi Handloom Scarf"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:border-[#EE7600] focus:outline-none focus:ring-2 focus:ring-[#EE7600]/30"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="new-province"
                className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1"
              >
                Bicol Province *
              </label>
              <select
                id="new-province"
                name="province"
                required
                value={province}
                onChange={(e) => setProvince(e.target.value as BicolProvince)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-[#022658] focus:border-[#EE7600] focus:outline-none"
              >
                {BICOL_PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="new-category"
                className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1"
              >
                Category *
              </label>
              <select
                id="new-category"
                name="category"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-[#022658] focus:border-[#EE7600] focus:outline-none"
              >
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="new-price"
                className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1"
              >
                Price Range (PHP) *
              </label>
              <input
                id="new-price"
                name="priceRange"
                type="text"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g., ₱180 – ₱350"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:border-[#EE7600] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="new-maker"
                className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1"
              >
                Maker / Town *
              </label>
              <input
                id="new-maker"
                name="maker"
                type="text"
                required
                value={maker}
                onChange={(e) => setMaker(e.target.value)}
                placeholder="e.g., Daraga Local Artisans"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:border-[#EE7600] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="new-desc"
              className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1"
            >
              Short Description *
            </label>
            <textarea
              id="new-desc"
              name="description"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what makes this Bicol product special..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-base sm:text-sm text-[#022658] focus:border-[#EE7600] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2.5 text-sm font-semibold text-[#022658] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-5 py-2.5 text-sm font-bold text-white shadow-sm cursor-pointer"
            >
              Publish to Directory
            </button>
          </div>
        </form>
      </div>
    </ModalDialog>
  );
}
