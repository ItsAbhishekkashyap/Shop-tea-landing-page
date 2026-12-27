"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { brand, photos } from "@/config/brandData";
import { useLightbox } from "./SiteChrome";
import Toran from "./Toran";

export default function HeroCart() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const open = useLightbox();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 1.06]);
  const tilt = useTransform(scrollYProgress, [0, 0.8], [0, reduce ? 0 : 14]);
  const px = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 120, damping: 18 });

  return (
    <section
      ref={ref}
      id="top"
      onPointerMove={(e) => !reduce && e.pointerType === "mouse" && px.set((e.clientX / window.innerWidth - 0.5) * 10)}
      className="jaali flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_50%_45%,#a8463a_0%,#6b1f2a_48%,#43111c_100%)] px-4 pb-28 pt-32 text-center lg:pt-36"
    >
      <Toran />
      <h1 className="foil font-display text-[clamp(3.2rem,14vw,7rem)] font-bold leading-[0.9] lg:text-[clamp(3rem,12vh,7rem)]">
        Golden Chai Dhaba
      </h1>
      <p className="mt-4 max-w-md text-ivory/90">Aapki shaadi, party ya tyohaar mein hamari poori chai cart, garma-garam.</p>
      <div className="mt-7 w-full max-w-[min(62rem,80vh)] [perspective:1200px]">
        <motion.button type="button" onClick={() => open("twilight")} aria-label="View the full cart photo in HD" style={{ rotateX: tilt, rotateY }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="frame relative block w-full">
          <span className="relative block aspect-[4/3] overflow-hidden rounded-t-[42%_18%] rounded-b-xl sm:aspect-video">
            <motion.img src={photos.twilight.src} alt={photos.twilight.alt} fetchPriority="high" style={{ scale }} className="h-full w-full object-cover" />
          </span>
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ivory px-4 py-1.5 text-xs font-semibold text-maroon shadow-lg">Tap for Full HD</span>
        </motion.button>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#booking" className="btn-gold">Get an event quote</a>
        <a href="#story" className="btn-line">3D mein dekhiye</a>
      </div>
      <p className="mt-5 text-sm text-ivory/75">{brand.location}. Roz {brand.hours}</p>
    </section>
  );
}
