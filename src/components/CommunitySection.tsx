import Link from "next/link";

const DEFAULT_BENEFITS = [
  "Standard listing under your category and province",
  "Business name, location, contact details, and hours",
  "Basic tags and bookmarking for the Pasalubong List",
  "Verified badge after DTI/SEC and Mayor's Permit review",
];

const PREMIUM_BENEFITS = [
  "Listed higher in category and province search results",
  "Multiple photos, menu or product list, and PHP prices",
  "Direct inquiry, booking, and social media links",
  "Featured on the homepage and in regional promos",
];

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={`w-4 h-4 shrink-0 mt-0.5 ${className ?? "text-slate-400"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function CommunitySection() {
  return (
    <section
      aria-labelledby="community-heading"
      className="bg-slate-50 border-t border-slate-200 py-12 sm:py-16 w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="pb-6 border-b border-slate-200">
          <h2
            id="community-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f2942]"
          >
            List your business
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Customer accounts are free. Business owners in Albay, Camarines Sur, Sorsogon, Catanduanes, Camarines Norte, and Masbate can choose a free or paid listing.
          </p>
        </div>

        {/* 2-Column Plan Comparison Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Default Account */}
          <div className="rounded-md bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#0f2942]">Default Account</h3>
              <p className="mt-1 text-sm font-medium text-slate-500">Free</p>

              <ul className="mt-6 space-y-3">
                {DEFAULT_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckIcon className="text-slate-400" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100">
              <Link
                href="/pre-register?role=business&plan=default"
                className="w-full inline-flex items-center justify-center rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-semibold text-[#0f2942] transition-colors"
              >
                Register Default Account
              </Link>
            </div>
          </div>

          {/* Card 2: Premium Business Account */}
          <div className="rounded-md bg-white border border-slate-200 border-t-2 border-t-[#0f2942] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#0f2942]">
                Premium Business Account
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500">
                Paid plan · pricing announced at launch
              </p>

              <ul className="mt-6 space-y-3">
                {PREMIUM_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckIcon className="text-[#0f2942]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100">
              <Link
                href="/pre-register?role=business&plan=premium"
                className="w-full inline-flex items-center justify-center rounded-md bg-[#EE7600] hover:bg-[#d96b00] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Apply for Premium Plan
              </Link>
            </div>
          </div>
        </div>

        {/* Plain Non-Italic Footnote */}
        <p className="mt-6 text-xs sm:text-sm text-slate-500">
          These plans are for business owners only. Customer accounts are always free.
        </p>
      </div>
    </section>
  );
}
