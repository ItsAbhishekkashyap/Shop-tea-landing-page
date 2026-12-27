"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { jars, PhotoKey, photos, signatures } from "@/config/brandData";
import type { createCartScene } from "@/three/cartScene";
import { useLightbox } from "./SiteChrome";

const chapters: { time: string; title: string; text: string; shots: PhotoKey[] }[] = [
  { time: "Milie hamari cart se", title: "Ek Cup Chai Ki Royal Kahani", text: "Neeche scroll kijiye aur cart ke saath poora din bitaiye. Ungli se ghumakar har taraf se dekhiye.", shots: ["twilight"] },
  { time: "Subah 05:00", title: "The Live Hearth", text: "Basti jaagti hai aur ketli pehle se ubal rahi hoti hai. Saaf steel counter, har cup aapke saamne taaza.", shots: ["hearth"] },
  { time: "Subah 10:00", title: "The Glass Showcase", text: "Roshni mein saje jar, taazi bakery aur chai ke saath kuch karara.", shots: ["showcase"] },
  { time: "Shaam 04:00", title: "Signature Bites & Walnut Millwork", text: "Walnut panel, roshan emblem aur garma-garam nashta. Dish par tap kijiye.", shots: ["emblem", "menucard"] },
  { time: "Raat, aapka function", title: "Weddings, Baraat & Corporate Galas", text: "Poori cart aapke venue par aati hai. Sangeet, baraat ya office ka jashn, mehmaanon ke saamne live chai.", shots: ["evening", "daylight"] },
];

const skies = [
  "linear-gradient(180deg,#6d2230 0%,#b4563f 55%,#eab57c 100%)",
  "linear-gradient(180deg,#6b4a6e 0%,#e08f76 52%,#f8d9ae 100%)",
  "linear-gradient(180deg,#f8e9c8 0%,#eec584 55%,#c4844a 100%)",
  "linear-gradient(180deg,#8d3b2c 0%,#d5853c 55%,#f2c76c 100%)",
  "linear-gradient(180deg,#2d1442 0%,#6a1f3a 52%,#b4523a 100%)",
];

function Extras({ index }: { index: number }) {
  const [pick, setPick] = useState(0);
  if (index === 2)
    return (
      <ul className="flex flex-wrap gap-2">
        {jars.map((j) => (
          <li key={j.name} className="rounded-full border border-maroon/25 px-3 py-1 text-sm">{j.name}</li>
        ))}
      </ul>
    );
  if (index === 3) {
    const dish = signatures[pick];
    return (
      <div className="flex items-center gap-3">
        {signatures.map((d, i) => (
          <button key={d.id} type="button" onClick={() => setPick(i)} aria-pressed={i === pick} aria-label={d.name} className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 ${i === pick ? "border-maroon" : "border-brass/40"}`}>
            <img src={photos.emblem.src} alt="" className="absolute max-w-none" style={{ width: `${(2212 / d.crop.s) * 100}%`, left: `${(-d.crop.x / d.crop.s) * 100}%`, top: `${(-d.crop.y / d.crop.s) * 100}%` }} />
          </button>
        ))}
        <p className="min-w-0 text-sm leading-tight">
          <b className="block font-display text-lg">{dish.hindi}</b>
          <span className="font-mono tabular-nums">{dish.price}</span>
        </p>
      </div>
    );
  }
  if (index === 4) return <a href="#booking" className="btn-maroon">Apni date book karein</a>;
  return null;
}

export default function StoryChapters() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createCartScene> | null>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();
  const open = useLightbox();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  const sync = (p: number) => {
    const s = p * (chapters.length - 1);
    scene.current?.setStage(s);
    setActive(Math.round(s));
  };
  useMotionValueEvent(scrollYProgress, "change", sync);

  useEffect(() => {
    let cancelled = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("@/three/cartScene")
          .then((m) => {
            if (cancelled || !canvas.current) return;
            scene.current = m.createCartScene(canvas.current, !!reduce);
            sync(scrollYProgress.get());
          })
          .catch(() => setFailed(true));
      },
      { rootMargin: "100% 0px" },
    );
    if (section.current) near.observe(section.current);
    return () => {
      cancelled = true;
      near.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, [reduce]);

  const chapter = chapters[active];

  return (
    <section ref={section} id="story" className="relative h-[520svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden text-ink">
        {skies.map((sky, i) => (
          <motion.div key={sky} aria-hidden className="absolute inset-0" style={{ background: sky }} initial={false} animate={{ opacity: i <= active ? 1 : 0 }} transition={{ duration: 0.9 }} />
        ))}
        <motion.div aria-hidden className="absolute left-1/2 top-[12%] aspect-square w-[min(80vw,34rem)] rounded-full bg-[radial-gradient(circle,rgba(255,240,200,.75),transparent_68%)] lg:left-[68%]" initial={false} animate={{ opacity: active === 4 ? 0.3 : 1, x: "-50%", y: `${active * 3}%` }} />
        {failed ? (
          <img src={photos.twilight.src} alt={photos.twilight.alt} className="absolute inset-x-0 top-24 mx-auto w-full max-w-4xl" />
        ) : (
          <canvas ref={canvas} role="img" aria-label="3D model of the Golden Chai Dhaba cart" className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />
        )}

        <div className="pointer-events-none absolute inset-x-3 bottom-[5.75rem] lg:inset-y-0 lg:left-[max(2rem,calc(50%-36rem))] lg:right-auto lg:flex lg:w-[26rem] lg:items-center">
          <AnimatePresence mode="wait">
            <motion.article key={active} initial={{ opacity: 0, y: 30, rotateX: -18 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} style={{ transformPerspective: 900 }} className="paper pointer-events-auto mx-auto w-full max-w-md space-y-2.5 p-4 lg:space-y-4 lg:p-8">
              <p className="font-mono text-xs tabular-nums text-brassdark">{chapter.time}</p>
              <h2 className="font-display text-[1.7rem] font-bold leading-[1.05] text-maroon lg:text-5xl">{chapter.title}</h2>
              <p className="text-sm leading-relaxed lg:text-base">{chapter.text}</p>
              <Extras index={active} />
              <div className="flex flex-wrap gap-2">
                {chapter.shots.map((id) => (
                  <button key={id} type="button" onClick={() => open(id)} className="flex min-h-11 items-center gap-2 rounded-full border border-brass/50 py-1 pl-1 pr-3 text-xs font-semibold text-maroon">
                    <img src={photos[id].src} alt="" className="h-9 w-9 rounded-full object-cover" />
                    {id === "menucard" ? "Menu card" : id === "evening" ? "Raat ka setup" : id === "daylight" ? "Din ka setup" : "Photo dekhein"}
                  </button>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <ol aria-hidden className="absolute right-3 top-24 flex flex-col gap-2">
          {chapters.map((c, i) => (
            <li key={c.title} className={`w-1.5 rounded-full bg-white transition-opacity ${i === active ? "h-8" : "h-1.5 opacity-50"}`} />
          ))}
        </ol>
      </div>
    </section>
  );
}
