import { places } from "@/lib/places";

export default function NearbyPlaces() {
    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {places.map((place) => (
                <div
                    key={place.id}
                    className="bg-green-50 p-4 rounded-xl shadow hover:shadow-lg transition"
                >
                    <h3 className="font-semibold text-lg">{place.name}</h3>

                    <p className="text-sm text-gray-600 mt-1">
                        {place.description}
                    </p>

                    <div className="flex justify-between items-center mt-3 text-sm">
                        <span className="text-green-700">{place.distance}</span>

                        <span className="bg-green-200 px-2 py-1 rounded-md text-xs">
                            {place.tag}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}
