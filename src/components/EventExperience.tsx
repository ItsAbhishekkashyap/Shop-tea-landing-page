"use client";

import { motion } from "framer-motion";
import { eventPackages, EventPackage, galleryShots, menu, photos } from "@/config/brandData";
import { useLightbox } from "./SiteChrome";

const included = [
  {
    title: "Live Taazi Chai",
    text: "Har cup aapke mehmaanon ke saamne ubal kar garma-garam serve hota hai.",
    icon: (
      <path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4ZM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 4c-1 1.5 1 2.5 0 4M12 4c-1 1.5 1 2.5 0 4M4 21h14" />
    ),
  },
  {
    title: "Illuminated Royal Cart",
    text: "Walnut finish, warm LED lighting aur shining glass showcase — venue ka highlight.",
    icon: (
      <path d="M12 3l2.2 5.2L20 9l-4.2 3.8 1.2 5.7L12 15.6 7 18.5l1.2-5.7L4 9l5.8-.8L12 3Z" />
    ),
  },
  {
    title: "Clean Setup & Staff",
    text: "Stainless steel counter, dedicated serving staff aur poori hygiene ke saath service.",
    icon: (
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM9 12l2 2 4-4" />
    ),
  },
  {
    title: "Easy Venue Requirement",
    text: "Sirf 8 × 6 ft jagah aur 1 light point. Baaki burner, ketli aur safai hum sambhalte hain.",
    icon: (
      <path d="M3 10h18M7 15h2M12 15h5M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
    ),
  },
];

type Props = {
  activePackageId: string | null;
  onPickPackage: (pkg: EventPackage) => void;
};

export default function EventExperience({ activePackageId, onPickPackage }: Props) {
  const open = useLightbox();
  const priceMap = new Map(menu.map((m) => [m.id, m]));

  return (
    <section
      id="packages"
      className="jaali relative overflow-hidden bg-gradient-to-b from-winedeep via-wine to-[#330b14] px-4 py-20 text-ivory sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-[min(92vw,60rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(243,198,95,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Packages Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow-pill">Ready-Made Event Combos</span>
          <h2 className="foil mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
            Popular Event Packages
          </h2>
          <p className="mt-3 text-sm text-ivory/80 sm:text-base">
            Ek tap mein package chuniye — neeche quote calculator apne aap set ho jayega.
            Aap kabhi bhi items add ya remove kar sakte hain.
          </p>
        </div>

        {/* 3 Responsive Package Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
          {eventPackages.map((pkg, idx) => {
            const pkgItems = pkg.itemIds
              .map((id) => priceMap.get(id))
              .filter((x): x is NonNullable<typeof x> => Boolean(x));
            const perGuest = pkgItems.reduce((sum, m) => sum + (m.price ?? 0), 0);
            const isSelected = activePackageId === pkg.id;

            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col rounded-[1.75rem] p-6 transition-all duration-300 ${
                  pkg.featured
                    ? "border-2 border-gold bg-gradient-to-b from-[#6e212e] via-maroon to-winedeep shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85),0_0_40px_rgba(243,198,95,0.2)] md:-translate-y-2"
                    : "border border-gold/30 bg-winedeep/70 backdrop-blur-md hover:border-gold/60"
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-goldsoft via-gold to-brass px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-winedeep shadow-md">
                    ★ {pkg.badge}
                  </span>
                )}

                <div className="border-b border-gold/20 pb-5 text-center">
                  <p className="font-mono text-xs text-gold/85">{pkg.hindi}</p>
                  <h3 className="mt-1 font-display text-3xl font-bold text-ivory">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory/75 sm:text-sm">
                    {pkg.idealFor}
                  </p>
                  <div className="mt-4 flex items-baseline justify-center gap-1">
                    <span className="font-mono text-4xl font-bold tabular-nums text-gold">
                      ₹{perGuest}
                    </span>
                    <span className="text-xs text-ivory/75">/ guest*</span>
                  </div>
                </div>

                <ul className="my-5 flex-1 space-y-2.5 text-sm text-ivory/90">
                  {pkgItems.map((m) => (
                    <li key={m.id} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-xs text-gold">
                          ✓
                        </span>
                        <span>{m.name}</span>
                      </span>
                      <span className="font-mono text-xs tabular-nums text-gold/80">
                        ₹{m.price}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onPickPackage(pkg)}
                  className={pkg.featured ? "btn-gold w-full" : "btn-line w-full"}
                >
                  {isSelected ? "Selected — Edit Quote ↓" : "Use This Package →"}
                </button>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-ivory/65">
          *Per-guest base estimate based on menu rates (1 serving each). Customize items,
          rounds &amp; guest count in the calculator below.
        </p>

        {/* What's Included 4-pillar grid */}
        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold/85">
              Zero Tension Service
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold text-ivory sm:text-5xl">
              What&apos;s Included With Every Booking
            </h3>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((item) => (
              <div
                key={item.title}
                className="glass-royal flex flex-col items-start gap-3 p-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/40 bg-gold/15 text-gold">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {item.icon}
                  </svg>
                </span>
                <h4 className="font-display text-2xl font-bold leading-tight text-gold">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-ivory/80">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Clickable Cart Gallery Strip */}
        <div className="mt-20">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold/80">
                Closer Look
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold text-ivory sm:text-4xl">
                Cart &amp; Setup Gallery
              </h3>
            </div>
            <p className="text-xs text-ivory/70">Tap any photo for Full HD view</p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {galleryShots.map((shot) => (
              <button
                key={shot.key}
                type="button"
                onClick={() => open(shot.key)}
                className="group relative overflow-hidden rounded-2xl border border-gold/30 bg-winedeep text-left shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:border-gold/70"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photos[shot.key].src}
                    alt={photos[shot.key].alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 sm:p-3.5">
                  <p className="font-display text-base font-bold leading-tight text-gold sm:text-lg">
                    {shot.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ivory/70 sm:text-xs">{shot.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
