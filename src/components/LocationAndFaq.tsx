"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { brand, faqs } from "@/config/brandData";

export default function LocationAndFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openNow, setOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const hour = Number(
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        hourCycle: "h23",
        timeZone: "Asia/Kolkata",
      }).format(new Date()),
    );
    setOpenNow(hour >= brand.openHour && hour < brand.closeHour);
  }, []);

  return (
    <>
      {/* Visit Our Shop / Location Map Section */}
      <section
        id="location"
        className="jaali jaali-dark bg-ivory px-4 py-20 text-ink sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brass/50 bg-gold/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-maroon sm:text-xs">
              Visit &amp; Taste First
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-maroon sm:text-6xl">
              Find Us at Fuhara Chauraha
            </h2>
            <p className="mt-3 text-sm text-ink/75 sm:text-base">
              Pehle taste karein, phir book karein! Hamari permanent cart par roz aaiye
              aur wedding booking ki baat saamne baithkar karein.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Interactive Map Frame (OpenStreetMap pin — zero API key errors, easy swap) */}
            <div className="overflow-hidden rounded-[1.75rem] border-2 border-brass/70 bg-cream shadow-[0_24px_56px_-20px_rgba(67,17,28,0.28)] lg:col-span-7">
              <div className="relative h-72 w-full sm:h-96 lg:h-full lg:min-h-[26rem]">
                <iframe
                  title="Golden Chai Dhaba location at Fuhara Chauraha, Basti"
                  src={brand.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
                <a
                  href={brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-brass/60 bg-ivory/95 px-3.5 py-2 text-xs font-bold text-maroon shadow-lg backdrop-blur-sm transition-transform hover:scale-[1.03]"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-maroon" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Pin: Fuhara Chauraha • Open Maps
                </a>
              </div>
            </div>

            {/* Address & Service Area Card */}
            <div className="paper flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon text-gold shadow-md">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brassdark">
                      Main Cart Location
                    </p>
                    <h3 className="font-display text-2xl font-bold leading-tight text-maroon">
                      {brand.location}
                    </h3>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ink/80">{brand.address}</p>

                <div className="space-y-2 rounded-2xl border border-brass/30 bg-white/70 p-4 text-sm">
                  <p className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-ink/75">Status</span>
                    {openNow !== null ? (
                      <span className="flex items-center gap-1.5 font-semibold text-maroon">
                        <span
                          className={`h-2 w-2 rounded-full ${openNow ? "bg-emerald-500" : "bg-red-500"}`}
                        />
                        {openNow ? "Abhi Khula Hai" : "Subah 5 Baje"}
                      </span>
                    ) : (
                      <span className="text-ink/60">Open daily</span>
                    )}
                  </p>
                  <p className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-ink/75">Timings</span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-maroon sm:text-sm">
                      {brand.hours}
                    </span>
                  </p>
                  <p className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-ink/75">Booking Phone</span>
                    <a
                      href={`tel:${brand.phone}`}
                      className="font-mono text-xs font-bold tabular-nums text-maroon underline decoration-brass/50 underline-offset-4 sm:text-sm"
                    >
                      {brand.phoneDisplay}
                    </a>
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brassdark">
                    Areas We Serve for Events
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {brand.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-maroon/20 bg-white/70 px-3 py-1 text-xs font-medium text-ink/85"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-maroon flex-[1.4] text-sm"
                >
                  Open in Google Maps →
                </a>
                <a
                  href={`tel:${brand.phone}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-maroon/35 bg-white/75 px-4 text-sm font-semibold text-maroon transition-colors hover:border-maroon hover:bg-white"
                >
                  Call Cart
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick FAQs */}
      <section
        id="faq"
        className="bg-gradient-to-b from-winedeep to-wine px-4 py-20 text-ivory sm:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="eyebrow-pill">Quick Answers</span>
            <h2 className="foil mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-ivory/75 sm:text-base">
              Booking se pehle jo sawaal sabse zyada pooche jaate hain.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-gold/25 bg-winedeep/60 backdrop-blur-sm transition-colors hover:border-gold/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-lg font-semibold leading-snug text-ivory sm:text-xl">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 text-lg leading-none text-gold transition-transform duration-200 ${
                        isOpen ? "rotate-45 bg-gold/15" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-gold/15 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-ivory/80 sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
