"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { menu, menuTabs, MenuTab } from "@/config/brandData";

export default function MenuShowcase() {
  const [tab, setTab] = useState<MenuTab>(menuTabs[0]);
  return (
    <section id="menu" className="jaali jaali-dark bg-ivory px-4 py-20 text-ink sm:py-24">
      <div className="arch mx-auto max-w-3xl px-4 pb-10 pt-16 sm:px-10 sm:pt-20">
        <div className="flex flex-col items-center text-center">
          <img
            src="/icon.svg"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full shadow-md ring-1 ring-brass/40"
          />
          <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brassdark">
            Freshly Brewed &amp; Hot Off The Tawa
          </p>
          <h2 className="mt-1 font-display text-5xl font-bold leading-none text-maroon sm:text-7xl">
            The Menu
          </h2>
          <p className="mt-2 text-sm text-ink/75 sm:text-base">
            Chai bhi, pyaar bhi. Dhaba ke seedhe aur imandaar rate.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-1 rounded-full bg-maroon p-1.5 shadow-inner">
          {menuTabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              aria-pressed={t === tab}
              className={`relative min-h-12 rounded-full px-1.5 text-[11px] font-semibold leading-tight transition-colors sm:min-h-14 sm:px-3 sm:text-sm ${
                t === tab ? "text-winedeep" : "text-ivory/90 hover:text-gold"
              }`}
            >
              {t === tab && (
                <motion.span
                  layoutId="menu-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-goldsoft via-gold to-brass shadow"
                />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="mt-6 min-h-64 divide-y divide-brass/15"
          >
            {menu
              .filter((m) => m.tab === tab)
              .map((m) => (
                <li key={m.id} className="flex items-end gap-2.5 py-3.5 sm:gap-3">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
                      <span>{m.name}</span>
                      {m.popular && (
                        <span className="rounded-full border border-brass/50 bg-gold/25 px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-maroon">
                          Best Seller
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-xs text-ink/65 sm:text-sm">
                      {m.hindi ? `${m.hindi} • ` : ""}
                      per {m.unit}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="mb-1.5 min-w-4 flex-1 border-b-2 border-dotted border-brass/50"
                  />
                  <p className="shrink-0 font-mono text-base font-semibold tabular-nums text-maroon sm:text-lg">
                    {m.price === null ? "On call" : `₹${m.price}`}
                  </p>
                </li>
              ))}
          </motion.ul>
        </AnimatePresence>

        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-brass/35 bg-cream/70 p-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs font-medium text-ink/80 sm:text-sm">
            Want these items served live at your wedding or party?
          </p>
          <a href="#booking" className="btn-maroon min-h-10 shrink-0 px-5 text-xs sm:text-sm">
            Calculate Event Cost →
          </a>
        </div>
      </div>
    </section>
  );
}
