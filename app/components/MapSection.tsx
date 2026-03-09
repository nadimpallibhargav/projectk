"use client";

import dynamic from "next/dynamic";

interface MapSectionProps {
    activePlace: number | null;
    setActivePlace: (id: number | null) => void;
}

const MapView = dynamic(() => import("@/components/MapView"), {
    ssr: false,
});

export default function MapSection(props: MapSectionProps) {
    return (
        <div className="flex-1">
            <MapView {...props} />
        </div>
    );
}