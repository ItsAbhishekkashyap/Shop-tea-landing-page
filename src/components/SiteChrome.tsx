"use client";

import Lenis from "lenis";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { brand, PhotoKey, whatsappLink } from "@/config/brandData";
import Lightbox from "./Lightbox";

const LightboxContext = createContext<(key: PhotoKey) => void>(() => {});
export const useLightbox = () => useContext(LightboxContext);

const navLinks = [
  { href: "#story", label: "3D Cart" },
  { href: "#menu", label: "Menu" },
  { href: "#packages", label: "Packages" },
  { href: "#booking", label: "Quote" },
  { href: "#location", label: "Location" },
];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const [active, setActive] = useState<PhotoKey | null>(null);
  const [openNow, setOpenNow] = useState<boolean | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ autoRaf: true, anchors: { offset: -64 } });
    lenis.current = instance;
    return () => instance.destroy();
  }, [reduce]);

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

  useEffect(() => {
    if (active || menuOpen) lenis.current?.stop();
    else lenis.current?.start();
    document.body.style.overflow = active || menuOpen ? "hidden" : "";
  }, [active, menuOpen]);

  const close = useCallback(() => setActive(null), []);
  const quickWa = whatsappLink(
    "Namaste Golden Chai Dhaba! Mujhe wedding / event chai cart ke baare mein jaankari chahiye.",
  );

  return (
    <LightboxContext.Provider value={setActive}>
      {/* Sticky Royal Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/25 bg-winedeep/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <img
              src="/icon.svg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full shadow-md ring-1 ring-gold/40"
            />
            <span className="truncate font-display text-lg font-bold tracking-wide text-gold sm:text-xl">
              {brand.name}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-ivory/85 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {openNow !== null && (
              <span className="hidden items-center gap-2 rounded-full border border-gold/25 bg-wine/70 px-3 py-1.5 text-xs font-medium text-ivory/90 sm:flex">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${openNow ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-red-400"}`}
                />
                {openNow ? "Abhi khula hai" : "Subah 5 baje"}
              </span>
            )}
            <a
              href="#booking"
              className="hidden rounded-full bg-gradient-to-r from-goldsoft to-gold px-4 py-2 text-xs font-bold text-winedeep shadow-md transition-transform hover:scale-[1.03] active:scale-95 lg:inline-flex"
            >
              Get Quote
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-wine/60 text-gold md:hidden"
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-gold/20 bg-winedeep/95 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex max-w-md flex-col gap-1 px-4 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium text-ivory/90 transition-colors hover:bg-wine hover:text-gold"
                  >
                    <span>{link.label}</span>
                    <span className="text-gold/60">→</span>
                  </a>
                ))}
                {openNow !== null && (
                  <div className="mt-2 flex items-center justify-between rounded-xl border border-gold/20 bg-wine/60 px-4 py-3 text-xs text-ivory/85">
                    <span className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${openNow ? "bg-emerald-400" : "bg-red-400"}`} />
                      {openNow ? "Abhi khula hai" : "Subah 5 baje"}
                    </span>
                    <span className="font-mono tabular-nums text-gold">{brand.hours}</span>
                  </div>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {children}

      {/* Premium Royal Multi-Column Footer */}
      <footer className="jaali relative overflow-hidden border-t-4 border-brass bg-gradient-to-b from-wine via-winedeep to-[#180408] px-4 pb-36 pt-16 text-ivory md:pb-28 md:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-56 w-[min(92vw,54rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(243,198,95,0.16),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-6xl">
          {/* Crest & Tagline */}
          <div className="flex flex-col items-center text-center">
            <img
              src="/icon.svg"
              alt="Golden Chai Dhaba emblem"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full shadow-glow ring-2 ring-gold/45"
            />
            <p className="foil mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              {brand.name}
            </p>
            <p className="mt-1 font-display text-xl italic text-ivory/85 sm:text-2xl">
              {brand.tagline}
            </p>
            <div className="mt-5 flex w-full max-w-md items-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/55" />
              <span className="h-2.5 w-2.5 rotate-45 bg-gold" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/55" />
            </div>
          </div>

          {/* Three Responsive Columns */}
          <div className="mt-12 grid gap-10 border-b border-gold/20 pb-12 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-3">
            {/* Brand pitch + quick contact buttons */}
            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-gold">
                Live Wedding &amp; Event Cart
              </h3>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-ivory/75 sm:mx-0">
                Shaadi, baraat, sangeet, birthday aur corporate events ke liye poori
                illuminated chai &amp; hot snacks cart — garma-garam aapke venue par.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1 sm:justify-start">
                <a href={`tel:${brand.phone}`} className="btn-line min-h-11 px-4 text-sm">
                  Call Now
                </a>
                <a
                  href={quickWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold min-h-11 px-4 text-sm"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-xl font-semibold text-gold">Quick Links</h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ivory/80 sm:grid-cols-1">
                <li><a href="#story" className="hover:text-gold">3D Cart Tour</a></li>
                <li><a href="#menu" className="hover:text-gold">Full Menu &amp; Rates</a></li>
                <li><a href="#packages" className="hover:text-gold">Event Packages</a></li>
                <li><a href="#booking" className="hover:text-gold">Price Calculator</a></li>
                <li><a href="#location" className="hover:text-gold">Location &amp; Map</a></li>
                <li><a href="#faq" className="hover:text-gold">FAQs</a></li>
              </ul>
            </div>

            {/* Visit Us */}
            <div className="space-y-3 sm:col-span-2 lg:col-span-1">
              <h3 className="font-display text-xl font-semibold text-gold">Visit Our Cart</h3>
              <p className="text-sm font-medium text-ivory/90">{brand.address}</p>
              <p className="flex items-center justify-center gap-2 font-mono text-sm tabular-nums text-ivory/80 sm:justify-start">
                {openNow !== null && (
                  <span
                    className={`h-2 w-2 rounded-full ${openNow ? "bg-emerald-400" : "bg-red-400"}`}
                  />
                )}
                Open daily {brand.hours}
              </p>
              <a
                href={`tel:${brand.phone}`}
                className="inline-block font-mono text-lg font-semibold tabular-nums text-gold hover:underline"
              >
                {brand.phoneDisplay}
              </a>
              <div>
                <a
                  href={brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-wine/70 px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Get Directions on Maps
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal / Note Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center text-xs text-ivory/60 sm:flex-row sm:text-left">
            <p>© 2026 {brand.name}. All rights reserved.</p>
            <p>Some cart images are illustrative renders. Final setup may differ slightly.</p>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Action Pill */}
      <div
        className="fixed inset-x-3 z-40 mx-auto flex max-w-md gap-2 rounded-full border border-gold/45 bg-winedeep/90 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:left-auto lg:right-6 lg:mx-0 lg:w-[23rem]"
        style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a href={`tel:${brand.phone}`} className="btn-line min-h-11 flex-1 px-3 text-xs sm:text-sm">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
          </svg>
          Call Now
        </a>
        <a href="#booking" className="btn-gold min-h-11 flex-[1.55] px-3 text-xs sm:text-sm">
          Book for Event
        </a>
      </div>

      <Lightbox active={active} onChange={setActive} onClose={close} />
    </LightboxContext.Provider>
  );
}
