"use client";

import { useState } from "react";
import MapSection from "@/components/MapSection";
import PlacesSidebar from "@/components/PlacesSidebar";

export default function Home() {
  const [activePlace, setActivePlace] = useState<number | null>(null);

  return (
    <main className="h-screen flex flex-col">

      <header className="px-6 py-4 border-b">
        <h1 className="text-xl font-semibold text-center">Meditation Nearby</h1>
      </header>

      <div className="flex flex-1 overflow-hidden">

        <PlacesSidebar
          activePlace={activePlace}
          setActivePlace={setActivePlace}
        />

        <MapSection
          activePlace={activePlace}
          setActivePlace={setActivePlace}
        />

      </div>
    </main>
  );
}