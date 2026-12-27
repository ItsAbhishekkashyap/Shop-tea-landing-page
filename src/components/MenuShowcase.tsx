"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { menu, menuTabs, MenuTab } from "@/config/brandData";

export default function MenuShowcase() {
  const [tab, setTab] = useState<MenuTab>(menuTabs[0]);
  return (
    <section id="menu" className="jaali jaali-dark bg-ivory px-4 py-24 text-ink">
      <div className="arch mx-auto max-w-3xl px-4 pb-8 pt-20 sm:px-10">
        <h2 className="text-center font-display text-5xl font-bold text-maroon sm:text-7xl">The Menu</h2>
        <p className="mt-2 text-center">Chai bhi, pyaar bhi. Dhaba ke seedhe rate.</p>
        <div className="mt-8 grid grid-cols-3 gap-1 rounded-full bg-maroon p-1.5">
          {menuTabs.map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} aria-pressed={t === tab} className={`relative min-h-14 rounded-full px-2 text-xs font-semibold leading-tight sm:text-sm ${t === tab ? "text-wine" : "text-ivory"}`}>
              {t === tab && <motion.span layoutId="menu-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-gradient-to-r from-gold to-brass" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ul key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-6 min-h-64">
            {menu.filter((m) => m.tab === tab).map((m) => (
              <li key={m.id} className="flex items-end gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold leading-tight">{m.name}</p>
                  <p className="text-sm text-ink/65">{m.hindi ? `${m.hindi}, ` : ""}{m.unit}</p>
                </div>
                <span aria-hidden className="mb-1.5 min-w-4 flex-1 border-b-2 border-dotted border-brass/60" />
                <p className="shrink-0 font-mono text-lg tabular-nums text-maroon">{m.price === null ? "Ask us" : `₹${m.price}`}</p>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
