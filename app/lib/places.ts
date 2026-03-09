export type Place = {
    id: number;
    name: string;
    description: string;
    lat: number;
    lng: number;
    distance: string;
    tag: string;
};

export const places: Place[] = [
    {
        id: 1,
        name: "Nethravathi Park",
        description: "Public park.",
        lat: 12.9171555,
        lng: 77.653179,
        distance: "1.2 km",
        tag: "park",
    },
];