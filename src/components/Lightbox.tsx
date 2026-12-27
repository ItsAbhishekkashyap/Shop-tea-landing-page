"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PhotoKey, photos } from "@/config/brandData";

type Props = { active: PhotoKey | null; onChange: (k: PhotoKey) => void; onClose: () => void };

export default function Lightbox({ active, onChange, onClose }: Props) {
  const [zoom, setZoom] = useState(false);
  const keys = Object.keys(photos) as PhotoKey[];
  const step = (d: number) => active && onChange(keys[(keys.indexOf(active) + d + keys.length) % keys.length]);

  useEffect(() => setZoom(false), [active]);
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <AnimatePresence>
      {active && (
        <motion.div role="dialog" aria-modal="true" aria-label={photos[active].alt} data-lenis-prevent initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col bg-black/95">
          <div className="flex justify-end p-3">
            <button autoFocus onClick={onClose} className="btn-line">Close</button>
          </div>
          <div className={`flex min-h-0 flex-1 ${zoom ? "overflow-auto" : "items-center justify-center overflow-hidden"}`}>
            <img src={photos[active].full} alt={photos[active].alt} onClick={() => setZoom(!zoom)} className={zoom ? "m-auto w-[240%] max-w-none cursor-zoom-out self-start md:w-[160%]" : "max-h-full max-w-full cursor-zoom-in object-contain"} />
          </div>
          <div className="flex items-center justify-between gap-3 p-3">
            <button onClick={() => step(-1)} className="btn-line">Previous</button>
            <span className="text-center text-xs text-steel">Tap photo to {zoom ? "fit" : "zoom"}</span>
            <button onClick={() => step(1)} className="btn-line">Next</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
