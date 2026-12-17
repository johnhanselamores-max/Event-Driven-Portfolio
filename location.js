const locations = [
    {
        name: "Maluko Public Market",
        lat: 8.371855,
        lng: 124.954908,
        gif: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExb3Mxdmo3aGxiNDEzem4za2NhdmJjM2pub2Mzczd5MjU2c2JreGhjMCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3ornk4tU0US7fHeWNq/200.webp"
    },
    {
        name: "Maluko Barangay Hall",
        lat: 8.371737,
        lng: 124.955638,
        gif: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExdnh3a2loeXgzMHdjeDEwZTcwazVyZzNmeTBuZTJlcHo1dXhvc2pyaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/nfpa894JQNTqvJE0M7/giphy.webp"
    },
    {
        name: "Maluko Central Elementary High School",
        lat: 8.374057,
        lng: 124.953184,
        gif: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTh0dHV1dTR2dzVpYnczdHNneGZ3MmJpN3kwemY2bTRmeGFmazE2ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/1hXY6iNdTFpTW4je85/giphy.webp"
    },
    {
        name: "Maluko Covered Court",
        lat: 8.371764,
        lng: 124.955336,
        gif: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXF6dzlxZ3NldHQ5ZWZmMnBuMGN5NDlwaDlpY3Z3andtbWhrMW9iZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/iPg2OZbNXc7uM/giphy.webp"
    },
    {
        name: "St. Joseph Chapel, Maluko",
        lat: 8.371527,
        lng: 124.955946,
        gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExN25raGVoZDJhb240eGNieGtseWozMTJodGU4NnZhZGNyd2YxMWFpeCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/W2oKNVJi58juzNOp8I/200.webp"
    },
    {
        name: "Maluko National High School",
        lat: 8.375292,
        lng: 124.947875,
        gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExb215MHh3NXVsdjNwY3Y1MzNxOGpwY3BodGRxNnY1bWxqYXEyZGg3bSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/YEJCmIYd5YWCk/200.webp"
    },
    {
        name: "Maluko Public Cemetery",
        lat: 8.378148,
        lng: 124.954813,
        gif: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExenpzd2ZlM2pyZWxtb3p3ZGFkNjM0ZmF3MDJldndlY3R3ZWZuNWNuNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/9yjeerJn7PkLnqMNxo/giphy.webp"
    },
    {
        name: "Bagares Store",
        lat: 8.372314,
        lng: 124.955419,
        gif: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnZrYXJtM2ZmODNsZWF0M2puM2UzNGtsazFpenkxNWZpdmhxcTRiMCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/wkTqDgOILTHFK/200.webp"
    },
    {
        name: "Master Bakeshop",
        lat: 8.372060,
        lng: 124.952948,
        gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXZvdTlxemF1MjlwNmV3ajZmNzV1OHhjOXJwNHA5eW1kdmVhbmFndyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/YhdDaxpGGi3qo/200.webp"
    },
    {
        name: "La Musika KTV",
        lat: 8.372694,
        lng: 124.953799,
        gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExOWgyczIzaW0wM3o0M3VmZzV0YXY3aHVweXFvbmlrajd5N3FhaDU4NCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/0fJaAsVOAdyq4iWWFu/200.webp"
    }
];

const mapElement = document.getElementById("map");

if (mapElement && typeof L !== "undefined") {

    const map = L.map("map", {
        attributionControl: false
    });

    L.control.attribution({
        prefix: false
    }).addTo(map);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    const valid = locations.filter(place =>
        Number.isFinite(place.lat) &&
        Number.isFinite(place.lng)
    );

    valid.forEach(place => {

        // Create a GIF marker
        const customIcon = L.icon({
            iconUrl: place.gif,
            iconSize: [90, 90],
            iconAnchor: [45, 45],
            popupAnchor: [0, -45],
            className: "gif-marker"
        });

        const marker = L.marker(
            [place.lat, place.lng],
            { icon: customIcon }
        ).addTo(map);

        marker.bindPopup(`<h3>${place.name}</h3>`);

        marker.on("click", function () {
            map.flyTo(
                [place.lat, place.lng],
                18,
                {
                    animate: true,
                    duration: 1.5
                }
            );

            marker.openPopup();
        });

    });

    if (valid.length > 0) {
        map.fitBounds(
            L.latLngBounds(
                valid.map(place => [place.lat, place.lng])
            ),
            {
                padding: [25, 25],
                maxZoom: 14
            }
        );
    } else {
        map.setView([8.372, 124.954], 15);
    }
}