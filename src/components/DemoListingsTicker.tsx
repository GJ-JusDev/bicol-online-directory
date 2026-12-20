"use client";

import type { BicolProvince } from "@/data/products";

interface DemoTickerItem {
  label: string;
  province: BicolProvince;
  category: string;
}

const DEMO_TICKER_ITEMS: DemoTickerItem[] = [
  { label: "Balay sa Bikol · Daraga, Albay", province: "Albay", category: "Restaurants" },
  { label: "Pastry Haven Cafe · Daraga, Albay", province: "Albay", category: "Cafes & Bakeries" },
  { label: "Eza Ezel Souvenir Shop · Legazpi, Albay", province: "Albay", category: "Handicrafts & Pasalubong" },
  { label: "Tyche Boutique Hotel · Legazpi, Albay", province: "Albay", category: "Hotels & Stays" },
  { label: "Naga River Grill · Camarines Sur", province: "Camarines Sur", category: "Spicy & Condiments" },
  { label: "Virac Abaca Depot · Catanduanes", province: "Catanduanes", category: "Abaca & Handicrafts" },
  { label: "Paracale Gold Bench · Camarines Norte", province: "Camarines Norte", category: "Abaca & Handicrafts" },
  { label: "Sorsogon Pili Pantry · Sorsogon", province: "Sorsogon", category: "Delicacies & Sweets" },
  { label: "Masbate Ranch Dairy · Masbate", province: "Masbate", category: "Delicacies & Sweets" },
];

interface DemoListingsTickerProps {
  onSelectDemoItem: (item: DemoTickerItem) => void;
}

export function DemoListingsTicker({ onSelectDemoItem }: DemoListingsTickerProps) {
  return (
    <div
      role="region"
      aria-label="Demo listings ticker"
      className="w-full h-9 bg-[#091929] text-slate-200 border-t border-white/10 border-b border-[#022658] rounded-none overflow-hidden flex items-center"
    >
      <div className="animate-bicol-marquee whitespace-nowrap items-center">
        {[...DEMO_TICKER_ITEMS, ...DEMO_TICKER_ITEMS].map((item, idx) => {
          const isDuplicate = idx >= DEMO_TICKER_ITEMS.length;
          return (
            <button
              key={`${item.label}-${idx}`}
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              aria-hidden={isDuplicate ? true : undefined}
              onClick={() => onSelectDemoItem(item)}
              className="shrink-0 inline-flex items-center gap-2.5 px-5 py-1 text-xs font-medium tracking-wide text-slate-200 hover:text-white transition-colors cursor-pointer rounded-none border-r border-white/10 focus-visible:outline-1 focus-visible:outline-[#F5A800]"
            >
              <span>{item.label}</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">
                {item.category}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
