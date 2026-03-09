"use client";

import { places } from "@/lib/places";
import { MapPin } from "lucide-react";
import { Place } from "@/lib/places";

interface PlacesSidebarProps {
    activePlace: number | null;
    setActivePlace: (id: number | null) => void;
}

export default function PlacesSidebar({
    activePlace,
    setActivePlace,
}: PlacesSidebarProps) {
    return (
        <div className="w-90 border-r overflow-y-auto p-4 space-y-4">
            {places.map((place: Place) => (
                <div
                    key={place.id}
                    onMouseEnter={() => setActivePlace(place.id)}
                    onMouseLeave={() => setActivePlace(null)}
                    className={`p-4 rounded-xl border transition cursor-pointer
                            ${activePlace === place.id
                            ? "shadow-lg border-green-500"
                            : "hover:shadow-md"
                        }`}
                >
                    <h3 className="font-medium text-lg">{place.name}</h3>

                    <p className="text-sm text-gray-600 mt-1">{place.description}</p>

                    <div className="flex items-center justify-between mt-3 text-sm">
                        <div className="flex items-center gap-1 text-green-700">
                            <MapPin size={16} />
                            {place.distance}
                        </div>

                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs">
                            {place.tag}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}