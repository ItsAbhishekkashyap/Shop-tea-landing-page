"use client";

import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { brand, PhotoKey } from "@/config/brandData";
import Lightbox from "./Lightbox";

const LightboxContext = createContext<(key: PhotoKey) => void>(() => {});
export const useLightbox = () => useContext(LightboxContext);

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const [active, setActive] = useState<PhotoKey | null>(null);
  const [openNow, setOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ autoRaf: true, anchors: { offset: -64 } });
    lenis.current = instance;
    return () => instance.destroy();
  }, [reduce]);

  useEffect(() => {
    const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
    setOpenNow(hour >= brand.openHour && hour < brand.closeHour);
  }, []);

  useEffect(() => {
    if (active) lenis.current?.stop();
    else lenis.current?.start();
    document.body.style.overflow = active ? "hidden" : "";
  }, [active]);

  const close = useCallback(() => setActive(null), []);

  return (
    <LightboxContext.Provider value={setActive}>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/25 bg-wine/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <a href="#top" className="font-display text-xl font-semibold text-gold">{brand.name}</a>
          <nav className="hidden gap-7 text-sm text-ivory/85 md:flex">
            <a href="#story" className="hover:text-gold">Our Story</a>
            <a href="#menu" className="hover:text-gold">Menu</a>
            <a href="#booking" className="hover:text-gold">Event Booking</a>
          </nav>
          {openNow !== null && (
            <span className="flex items-center gap-2 text-right text-xs text-ivory/85 md:hidden lg:flex">
              <span className={`h-2 w-2 shrink-0 rounded-full ${openNow ? "bg-emerald-400" : "bg-red-400"}`} />
              {openNow ? "Abhi khula hai" : "Subah 5 baje"}
            </span>
          )}
        </div>
      </header>

      {children}

      <footer className="border-t-4 border-brass bg-wine px-4 pb-32 pt-14 text-center">
        <p className="font-display text-4xl text-gold">Chai bhi, pyaar bhi.</p>
        <p className="mt-4 text-ivory/80">{brand.location}</p>
        <p className="mt-1 font-mono text-sm tabular-nums text-ivory/80">Open daily {brand.hours}</p>
        <a href={`tel:${brand.phone}`} className="mt-3 inline-block font-mono text-lg tabular-nums text-ivory">{brand.phoneDisplay}</a>
        <p className="mt-6 text-xs text-ivory/80/60">Some cart images are illustrative renders. Final setup may differ slightly.</p>
        <p className="mt-2 text-xs text-ivory/70">© 2026 {brand.name}. All rights reserved.</p>
      </footer>

      <div className="fixed inset-x-3 z-40 mx-auto flex max-w-md gap-2 lg:left-auto lg:right-6 lg:mx-0 lg:w-96 rounded-full border border-gold/40 bg-wine/85 shadow-2xl p-2 backdrop-blur-xl" style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <a href={`tel:${brand.phone}`} className="btn-line flex-1 px-3 text-sm">Call Now</a>
        <a href="#booking" className="btn-gold flex-[1.6] px-3 text-sm">Book for Wedding/Party</a>
      </div>

      <Lightbox active={active} onChange={setActive} onClose={close} />
    </LightboxContext.Provider>
  );
}
