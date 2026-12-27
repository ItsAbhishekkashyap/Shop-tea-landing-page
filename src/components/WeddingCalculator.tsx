"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { eventPackages, eventTypes, menu, whatsappLink } from "@/config/brandData";

const priced = menu.filter((m) => m.price !== null);
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function Rolling({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, inr);
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.45 });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

const roundOptions = [
  { id: "1x", label: "1× Standard", sub: "1 serving / guest", factor: 1 },
  { id: "1.5x", label: "1.5× Chai Lovers", sub: "Extra refill buffer", factor: 1.5 },
];

type Props = {
  picked: string[];
  setPicked: React.Dispatch<React.SetStateAction<string[]>>;
  activePackageId: string | null;
  onSelectPackageId: (id: string | null) => void;
};

export default function WeddingCalculator({
  picked,
  setPicked,
  activePackageId,
  onSelectPackageId,
}: Props) {
  const [guests, setGuests] = useState(200);
  const [event, setEvent] = useState(eventTypes[0]);
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [area, setArea] = useState<"Basti City" | "Outside Basti">("Basti City");
  const [rounds, setRounds] = useState(roundOptions[0]);
  const [copied, setCopied] = useState(false);

  const items = priced.filter((m) => picked.includes(m.id));
  const perGuestBase = items.reduce((sum, m) => sum + (m.price ?? 0), 0);
  const perGuest = perGuestBase * rounds.factor;
  const total = perGuest * guests;
  const guestLabel = guests >= 1000 ? "1,000+" : guests.toLocaleString("en-IN");
  const dateLabel = date ? date.split("-").reverse().join("/") : "abhi tay nahi";

  const selectedPkg = eventPackages.find((p) => p.id === activePackageId);

  const message = [
    "Namaste Golden Chai Dhaba! 🙏",
    `Mujhe ${event} ke liye live chai cart book karni hai.`,
    selectedPkg ? `Package: ${selectedPkg.name}` : "",
    `Date: ${dateLabel}`,
    `Guests: ${guestLabel} (${rounds.label})`,
    `Area: ${area}`,
    `Venue: ${venue.trim() || "confirm karunga"}`,
    `Menu: ${items.map((m) => m.name).join(", ") || "Aap suggest karein"}`,
    items.length ? `Website estimate (menu rate): ${inr(total)}` : "",
    "Please final quote aur availability share karein.",
  ]
    .filter(Boolean)
    .join("\n");

  const toggle = (id: string) => {
    onSelectPackageId(null);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const applyPreset = (pkgId: string) => {
    const pkg = eventPackages.find((p) => p.id === pkgId);
    if (!pkg) return;
    onSelectPackageId(pkg.id);
    setPicked(pkg.itemIds);
  };

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking"
      className="jaali relative overflow-hidden bg-[radial-gradient(95%_65%_at_50%_0%,#8f3138,#43111c_65%,#290810)] px-4 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="eyebrow-pill">Instant Event Estimate</span>
          <h2 className="foil mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Wedding &amp; Event Quote
          </h2>
          <p className="mt-3 text-sm text-ivory/80 sm:text-base">
            Mehmaan, package aur venue chuniye — apna andaza turant dekhiye aur seedhe
            WhatsApp par bhejiye.
          </p>
        </div>

        <div className="paper mt-10 space-y-7 p-5 sm:space-y-8 sm:p-8">
          {/* Quick 1-Tap Package Presets */}
          <div role="group" aria-label="Quick packages">
            <p className="mb-2.5 text-sm font-bold text-maroon sm:text-base">
              Quick Package <span className="font-normal text-ink/55">(1-tap preset)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {eventPackages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => applyPreset(pkg.id)}
                  aria-pressed={activePackageId === pkg.id}
                  className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition-all sm:text-sm ${
                    activePackageId === pkg.id
                      ? "border-gold bg-gradient-to-r from-goldsoft via-gold to-brass text-winedeep shadow"
                      : "border-maroon/25 bg-white/60 text-ink hover:border-maroon/60"
                  }`}
                >
                  {pkg.name}
                </button>
              ))}
            </div>
          </div>

          {/* Function type */}
          <div role="group" aria-label="Function type">
            <p className="mb-2.5 text-sm font-bold text-maroon sm:text-base">
              Kaunsa function hai?
            </p>
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEvent(e)}
                  aria-pressed={e === event}
                  className={`min-h-11 rounded-full border px-4 text-xs font-medium transition-all sm:text-sm ${
                    e === event
                      ? "border-maroon bg-maroon text-ivory shadow-sm"
                      : "border-maroon/25 bg-white/55 text-ink hover:border-maroon/55"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Guests Slider */}
          <label className="block">
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-bold text-maroon sm:text-base">
                Kitne mehmaan?
              </span>
              <span className="font-mono text-2xl font-bold tabular-nums text-maroon sm:text-3xl">
                {guestLabel}
              </span>
            </span>
            <input
              type="range"
              min={50}
              max={1000}
              step={10}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            />
            <span className="flex justify-between font-mono text-[11px] text-ink/50">
              <span>50</span>
              <span>250</span>
              <span>500</span>
              <span>750</span>
              <span>1,000+</span>
            </span>
          </label>

          {/* Serving Rounds */}
          <div role="group" aria-label="Serving rounds">
            <p className="mb-2.5 text-sm font-bold text-maroon sm:text-base">
              Serving rounds
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {roundOptions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRounds(r)}
                  aria-pressed={rounds.id === r.id}
                  className={`flex min-h-14 flex-col items-center justify-center rounded-2xl border px-3 py-2 text-center transition-all ${
                    rounds.id === r.id
                      ? "border-maroon bg-maroon text-ivory shadow-sm"
                      : "border-maroon/25 bg-white/60 text-ink hover:border-maroon/55"
                  }`}
                >
                  <span className="text-xs font-bold sm:text-sm">{r.label}</span>
                  <span
                    className={`text-[11px] ${rounds.id === r.id ? "text-ivory/80" : "text-ink/60"}`}
                  >
                    {r.sub}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div role="group" aria-label="Menu per guest">
            <p className="mb-2.5 text-sm font-bold text-maroon sm:text-base">
              Har mehmaan ko kya serve karein?{" "}
              <span className="font-normal text-ink/55">(tap to select)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {priced.map((m) => {
                const active = picked.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => toggle(m.id)}
                    aria-pressed={active}
                    className={`min-h-10 rounded-full border px-3.5 text-xs font-medium transition-all sm:min-h-11 sm:px-4 sm:text-sm ${
                      active
                        ? "border-maroon bg-maroon text-ivory shadow-sm"
                        : "border-maroon/25 bg-white/55 text-ink hover:border-maroon/55"
                    }`}
                  >
                    {active ? "✓ " : ""}
                    {m.name} <span className="font-mono tabular-nums opacity-85">₹{m.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date, Area & Venue Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold text-maroon">
                Function ki date
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="block min-h-12 w-full min-w-0 appearance-none rounded-xl border border-maroon/25 bg-white/80 px-4 text-sm text-ink"
              />
            </label>

            <div role="group" aria-label="Event area">
              <span className="mb-1.5 block text-sm font-bold text-maroon">Location area</span>
              <div className="grid grid-cols-2 gap-2">
                {(["Basti City", "Outside Basti"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setArea(opt)}
                    aria-pressed={area === opt}
                    className={`min-h-12 rounded-xl border px-2 text-xs font-semibold transition-all sm:text-sm ${
                      area === opt
                        ? "border-maroon bg-maroon text-ivory"
                        : "border-maroon/25 bg-white/80 text-ink hover:border-maroon/55"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-bold text-maroon">
                Venue / Marriage hall ka naam{" "}
                <span className="font-normal text-ink/55">(optional)</span>
              </span>
              <input
                type="text"
                placeholder="Jaise: Civil Lines Lawn, Hotel XYZ, ya ghar ka pata"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="block min-h-12 w-full min-w-0 rounded-xl border border-maroon/25 bg-white/80 px-4 text-sm text-ink placeholder:text-ink/40"
              />
            </label>
          </div>

          {/* Total Price Summary Card */}
          <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-b from-maroon via-wine to-winedeep p-6 text-center text-ivory shadow-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold/85">
              Andazan Kharcha (Menu Estimate)
            </p>
            <p className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-gold sm:text-5xl">
              <Rolling value={total} />
              {guests >= 1000 && "+"}
            </p>
            <p className="mt-2 font-mono text-xs tabular-nums text-ivory/85 sm:text-sm">
              {inr(perGuest)} / guest × {guestLabel} guests ({rounds.label})
            </p>
            <p className="mx-auto mt-3 max-w-md text-[11px] leading-relaxed text-ivory/70 sm:text-xs">
              Menu rate par andaza. Cart transport, staff &amp; setup charges distance ke
              hisaab se call par confirm honge.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-maroon flex-[1.7] text-sm sm:text-base"
            >
              Book on WhatsApp →
            </a>
            <button
              type="button"
              onClick={copyQuote}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-maroon/35 bg-white/80 px-5 text-sm font-semibold text-maroon transition-colors hover:border-maroon hover:bg-white active:scale-[0.98]"
            >
              {copied ? "✓ Quote Copied!" : "Copy Quote Summary"}
            </button>
          </div>

          <p className="text-center text-xs text-ink/65">
            Family WhatsApp group mein share karne ke liye &ldquo;Copy Quote&rdquo; dabayein
            • Date chhote advance se lock hoti hai.
          </p>
        </div>
      </div>
    </section>
  );
}
