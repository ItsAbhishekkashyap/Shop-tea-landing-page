"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { brand, photos } from "@/config/brandData";
import { useLightbox } from "./SiteChrome";
import Toran from "./Toran";

const trustStats = [
  { value: "50 – 1,000+", label: "Guests Capacity" },
  { value: "100% Live", label: "Fresh Kulhad Chai" },
  { value: "Basti & Beyond", label: "Full Cart Setup" },
];

export default function HeroCart() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const open = useLightbox();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 1.06]);
  const tilt = useTransform(scrollYProgress, [0, 0.8], [0, reduce ? 0 : 12]);
  const px = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 120, damping: 18 });

  return (
    <section
      ref={ref}
      id="top"
      onPointerMove={(e) =>
        !reduce && e.pointerType === "mouse" && px.set((e.clientX / window.innerWidth - 0.5) * 9)
      }
      className="jaali relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(115%_85%_at_50%_40%,#ad493b_0%,#6b1f2a_48%,#3b0d17_82%,#290810_100%)] px-4 pb-28 pt-24 text-center sm:pb-24 lg:pb-12 lg:pt-24"
    >
      {/* Warm golden spotlight aura behind the cart */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[48%] h-[36rem] w-[min(96vw,64rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(243,198,95,0.22),transparent_68%)] blur-2xl"
      />

      <Toran />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mb-2.5 flex flex-col items-center gap-2 lg:mb-2"
      >
        <span className="eyebrow-pill">
          <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_#f3c65f]" />
          Live Chai Cart • Weddings &amp; Events
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.08 }}
        className="foil-shimmer relative font-display text-[clamp(2.85rem,12vw,5.4rem)] font-bold leading-[0.9] tracking-[-0.01em] lg:text-[clamp(3.2rem,8.8vh,5.4rem)]"
      >
        {brand.name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.16 }}
        className="relative mt-2.5 max-w-lg text-sm leading-relaxed text-ivory/90 sm:text-base lg:mt-2"
      >
        Aapki shaadi, baraat, party ya tyohaar mein hamari poori royal chai cart —
        garma-garam kulhad chai aur tawa snacks, live aapke venue par.
      </motion.p>

      {/* Hero Arch Photo Frame */}
      <div className="relative mt-5 w-full max-w-[min(45rem,56vh)] [perspective:1200px] lg:mt-4">
        <motion.button
          type="button"
          onClick={() => open("twilight")}
          aria-label="View the full cart photo in HD"
          style={{ rotateX: tilt, rotateY }}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18 }}
          className="frame group relative block w-full cursor-pointer"
        >
          <span className="relative block aspect-[4/3] overflow-hidden rounded-t-[42%_18%] rounded-b-xl sm:aspect-[16/9]">
            <motion.img
              src={photos.twilight.src}
              alt={photos.twilight.alt}
              fetchPriority="high"
              style={{ scale }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-winedeep/60 to-transparent"
            />
          </span>
          <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-brass/50 bg-ivory px-3.5 py-1 text-[11px] font-bold text-maroon shadow-lg transition-transform group-hover:scale-105 sm:px-4 sm:py-1.5 sm:text-xs">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
            </svg>
            Tap for Full HD
          </span>
        </motion.button>
      </div>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative mt-8 flex w-full max-w-md flex-col justify-center gap-2.5 sm:max-w-none sm:flex-row sm:gap-3 lg:mt-7"
      >
        <a href="#booking" className="btn-gold">
          Calculate Event Quote
          <span aria-hidden>→</span>
        </a>
        <a href="#packages" className="btn-line">
          View Packages
        </a>
      </motion.div>

      {/* Mobile-first 3-stat trust bar */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.4 }}
        className="relative mt-6 grid w-full max-w-2xl grid-cols-3 divide-x divide-gold/25 rounded-2xl border border-gold/25 bg-winedeep/45 px-2 py-2.5 backdrop-blur-md sm:px-6 sm:py-3 lg:mt-5"
      >
        {trustStats.map((stat) => (
          <div key={stat.label} className="px-1.5 text-center sm:px-3">
            <p className="font-display text-sm font-bold leading-tight text-gold sm:text-xl">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-ivory/75 sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>

      <p className="relative mt-3.5 text-xs text-ivory/75 sm:text-sm lg:mt-3">
        <a href="#location" className="underline decoration-gold/40 underline-offset-4 hover:text-gold">
          {brand.location}
        </a>{" "}
        • Daily {brand.hours}
      </p>
    </section>
  );
}
