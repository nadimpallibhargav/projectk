"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { LatLngExpression } from "leaflet";
import { places } from "@/lib/places";
import { Place } from "@/lib/places";

interface MapViewProps {
    activePlace: number | null;
    setActivePlace: (id: number | null) => void;
}

export default function MapView({
    activePlace,
    setActivePlace,
}: MapViewProps) {
    const center: LatLngExpression = [12.9171555, 77.653179];

    return (
        <div className="h-[70vh] w-full rounded-2xl overflow-hidden shadow-md">
            <MapContainer
                center={center}
                zoom={13}
                scrollWheelZoom
                className="h-full w-full"
            >
                <TileLayer
                    attribution="© OpenStreetMap"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {places.map((place: Place) => (
                    <Marker
                        key={place.id}
                        position={[place.lat, place.lng]}
                        eventHandlers={{
                            mouseover: () => setActivePlace(place.id),
                            mouseout: () => setActivePlace(null),
                        }}
                    >
                        <Popup>
                            <div className="space-y-1">
                                <h3
                                    className={`font-semibold ${activePlace === place.id ? "text-green-700" : ""
                                        }`}
                                >
                                    {place.name}
                                </h3>

                                <p className="text-sm text-gray-600">{place.description}</p>

                                <p className="text-xs text-green-700">{place.distance}</p>

                                <button className="mt-2 text-sm text-white bg-green-600 px-3 py-1 rounded-md">
                                    View
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}