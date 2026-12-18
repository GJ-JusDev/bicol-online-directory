import Link from "next/link";

const DEFAULT_BENEFITS = [
  "Standard listing in the Bicol Online Directory under your launch category",
  "Business name, province/town location, contact info & operating hours",
  "Basic product/service tags & customer bookmarking (Pasalubong List)",
  "Verified Bicol Business badge upon DTI/SEC & Mayor's Permit review",
];

const PREMIUM_BENEFITS = [
  'Priority top placement in category & province search results + "Oragon Pick" spotlight badge',
  "Full showcase gallery (multiple photos, menu/product catalog & PHP pricing)",
  "Direct customer inquiry, booking, and social/storefront links",
  "Featured rotation in the Hero Spotlight & regional promo campaigns",
];

export function CommunitySection() {
  return (
    <section
      aria-labelledby="community-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 w-full"
    >
      <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-white/70 shadow-xl p-6 sm:p-8 lg:p-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#022658] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide text-[#FBE6BF] shadow-xs mb-4">
            <span className="h-2 w-2 rounded-full bg-[#F5A800]" aria-hidden="true" />
            FOR BICOLANO ENTREPRENEURS &amp; LOCAL ENTERPRISES
          </div>

          <h2
            id="community-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#022658] leading-tight"
          >
            Be Part of Our Community — Grow Your Bicol Business Online
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-[#022658]/80 leading-relaxed">
            Whether you run a heritage pili shop, local restaurant, eco-resort, weaving cooperative, or artisan workshop in Albay, Camarines Sur, Sorsogon, Catanduanes, Camarines Norte, or Masbate—claim your digital storefront, reach tourists and local buyers across Region V, and get verified ahead of launch.
          </p>
        </div>

        {/* 2-Column Business Plan Comparison Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Default Account */}
          <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#FBE6BF] px-3 py-1 text-xs font-extrabold text-[#022658]">
                  Free Forever
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Starter Listing
                </span>
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-[#022658]">
                Default Account
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Essential online presence to get discovered by Bicolano shoppers and travelers.
              </p>

              <ul className="mt-6 space-y-3">
                {DEFAULT_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span
                      className="mt-0.5 h-5 w-5 rounded-full bg-[#FBE6BF] text-[#022658] flex items-center justify-center shrink-0 text-xs font-extrabold"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100">
              <Link
                href="/pre-register?role=business&plan=default"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#022658] hover:bg-[#033478] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition"
              >
                <span>Register Default Account</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Premium Business Account */}
          <div className="rounded-2xl bg-[#022658] text-white ring-2 ring-[#F5A800] shadow-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#EE7600] px-3 py-1 text-xs font-extrabold text-white">
                  Most Popular • Early Launch Perks
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5A800]">
                  Growth Partner
                </span>
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-white">
                Premium Business Account
              </h3>
              <p className="mt-1 text-sm text-[#FBE6BF]/90">
                Maximum visibility, rich product catalogs, and priority spotlight placement across Region V.
              </p>

              <ul className="mt-6 space-y-3">
                {PREMIUM_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-100">
                    <span
                      className="mt-0.5 h-5 w-5 rounded-full bg-[#F5A800] text-[#022658] flex items-center justify-center shrink-0 text-xs font-extrabold"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15">
              <Link
                href="/pre-register?role=business&plan=premium"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-5 py-3.5 text-sm font-bold text-white shadow-md transition"
              >
                <span>Apply for Premium Plan</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footnote */}
        <p className="mt-6 text-center text-xs sm:text-sm text-[#022658]/70 italic">
          Account plans apply exclusively to Business Owner registrations. Customer accounts are always 100% free.
        </p>
      </div>
    </section>
  );
}
