"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { eventTypes, menu, whatsappLink } from "@/config/brandData";

const priced = menu.filter((m) => m.price !== null);
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function Rolling({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, inr);
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.5 });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

export default function WeddingCalculator() {
  const [guests, setGuests] = useState(200);
  const [event, setEvent] = useState(eventTypes[0]);
  const [date, setDate] = useState("");
  const [picked, setPicked] = useState<string[]>(["chai", "biscuit"]);

  const items = priced.filter((m) => picked.includes(m.id));
  const perGuest = items.reduce((sum, m) => sum + (m.price ?? 0), 0);
  const total = perGuest * guests;
  const guestLabel = guests >= 1000 ? "1,000+" : guests.toLocaleString("en-IN");
  const dateLabel = date ? date.split("-").reverse().join("/") : "abhi tay nahi";

  const message = [
    "Namaste Golden Chai Dhaba! 🙏",
    `Mujhe ${event} ke liye live chai cart book karni hai.`,
    `Date: ${dateLabel}`,
    `Guests: ${guestLabel}`,
    `Menu: ${items.map((m) => m.name).join(", ") || "Aap suggest karein"}`,
    items.length ? `Website estimate (menu rate): ${inr(total)}` : "",
    "Venue: ",
    "Please final quote share karein.",
  ].filter(Boolean).join("\n");

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <section id="booking" className="jaali relative bg-[radial-gradient(90%_60%_at_50%_0%,#8f3138,#43111c)] px-4 py-24"><div className="mx-auto max-w-3xl">
      <h2 className="foil text-center font-display text-5xl font-bold sm:text-7xl">Wedding & Event Quote</h2>
      <p className="mt-3 text-center text-ivory/80">Mehmaan aur menu chuniye, andaza turant dekhiye.</p>
      <div className="paper mt-10 space-y-8 p-5 sm:p-8">
        <div role="group" aria-label="Function type">
          <p className="mb-3 font-semibold">Kaunsa function hai?</p>
          <div className="flex flex-wrap gap-2">
            {eventTypes.map((e) => (
              <button key={e} type="button" onClick={() => setEvent(e)} aria-pressed={e === event} className={`min-h-11 rounded-full border px-4 text-sm ${e === event ? "border-maroon bg-maroon text-ivory" : "border-maroon/25 text-ink"}`}>{e}</button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="flex items-baseline justify-between">
            <span className="font-semibold">Mehmaan</span>
            <span className="font-mono text-3xl tabular-nums text-maroon">{guestLabel}</span>
          </span>
          <input type="range" min={50} max={1000} step={10} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
        </label>

        <div role="group" aria-label="Menu per guest">
          <p className="mb-3 font-semibold">Har mehmaan ko kya serve karein? <span className="font-normal text-ink/60">(ek serving)</span></p>
          <div className="flex flex-wrap gap-2">
            {priced.map((m) => (
              <button key={m.id} type="button" onClick={() => toggle(m.id)} aria-pressed={picked.includes(m.id)} className={`min-h-11 rounded-full border px-4 text-sm ${picked.includes(m.id) ? "border-maroon bg-maroon text-ivory" : "border-maroon/25 text-ink"}`}>
                {m.name} <span className="font-mono tabular-nums">₹{m.price}</span>
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-2 block font-semibold">Function ki date</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="block min-h-12 w-full min-w-0 appearance-none rounded-xl border border-maroon/25 bg-white/70 px-4 text-ink" />
        </label>

        <div className="rounded-2xl bg-gradient-to-b from-maroon to-wine p-5 text-center text-ivory">
          <p className="text-sm text-ivory/80">Andazan kharcha</p>
          <p className="mt-1 font-mono text-4xl tabular-nums text-gold sm:text-5xl"><Rolling value={total} />{guests >= 1000 && "+"}</p>
          <p className="mt-2 font-mono text-xs tabular-nums text-ivory/80">{inr(perGuest)} × {guestLabel} guests</p>
          <p className="mt-3 text-xs text-ivory/70">Menu rate par andaza. Cart transport, staff aur setup charges shamil nahi. Final quote call par confirm hoga.</p>
        </div>

        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-maroon w-full">Book on WhatsApp</a>
      </div>
    </div></section>
  );
}
