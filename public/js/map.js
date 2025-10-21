

// const mapKey = mapToken;
// const locationName = locat;

async function initMap() {
const res = await fetch(`https://api.maptiler.com/geocoding/${encodeURIComponent(locationName)}.json?key=${mapKey}`);
const data = await res.json();

if (!data.features || data.features.length === 0) {
    document.getElementById("map").innerText = "Location not found.";
    return;
}

const [lng, lat] = data.features[0].geometry.coordinates;

const map = new maplibregl.Map({
    container: "map",
    style: `https://api.maptiler.com/maps/streets/style.json?key=${mapKey}`,
    center: [lng, lat],
    zoom: 11,
});

new maplibregl.Marker()
    .setLngLat([lng, lat])
    .setPopup(new maplibregl.Popup().setHTML(`<b>${locationName}</b>`))
    .addTo(map);
}

initMap();