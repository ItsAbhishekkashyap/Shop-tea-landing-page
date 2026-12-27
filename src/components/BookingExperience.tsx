"use client";

import { useState } from "react";
import { eventPackages, EventPackage } from "@/config/brandData";
import EventExperience from "./EventExperience";
import WeddingCalculator from "./WeddingCalculator";

export default function BookingExperience() {
  const [picked, setPicked] = useState<string[]>(["chai", "biscuit"]);
  const [activePackageId, setActivePackageId] = useState<string | null>(null);

  const handlePickPackage = (pkg: EventPackage) => {
    setPicked(pkg.itemIds);
    setActivePackageId(pkg.id);
    const target = document.getElementById("booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <EventExperience
        activePackageId={activePackageId}
        onPickPackage={handlePickPackage}
      />
      <WeddingCalculator
        picked={picked}
        setPicked={setPicked}
        activePackageId={activePackageId}
        onSelectPackageId={(id) => {
          setActivePackageId(id);
          if (id) {
            const found = eventPackages.find((p) => p.id === id);
            if (found) setPicked(found.itemIds);
          }
        }}
      />
    </>
  );
}
