import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./index.css";

const vehicleIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png",
  iconSize: [35, 35],
});

export default function App() {
  const [route, setRoute] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Fetch dummy route data
  useEffect(() => {
    fetch("/dummy-route.json")
      .then((res) => res.json())
      .then((data) => setRoute(data));
  }, []);

  // Simulate movement
  useEffect(() => {
    if (route.length === 0 || !isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev < route.length - 1 ? prev + 1 : route.length - 1
      );
    }, 2000); // updates every 2 seconds
    return () => clearInterval(interval);
  }, [route, isPlaying]);

  if (route.length === 0) return <h2>Loading route...</h2>;

  const currentPosition = [
    route[currentIndex].latitude,
    route[currentIndex].longitude,
  ];

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "10px" }}>
        Vehicle Tracker 🚗
      </h2>

      <MapContainer
        center={currentPosition}
        zoom={16}
        scrollWheelZoom={true}
        className="leaflet-container"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        <Polyline
          positions={route.map((p) => [p.latitude, p.longitude])}
          color="blue"
        />

        <Marker position={currentPosition} icon={vehicleIcon}>
          <Popup>
            <b>Current Location</b>
            <br />
            Lat: {currentPosition[0].toFixed(5)} <br />
            Lng: {currentPosition[1].toFixed(5)}
          </Popup>
        </Marker>
      </MapContainer>

      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? "Pause ⏸️" : "Play ▶️"}
        </button>
        <p>
          Position: {currentIndex + 1}/{route.length}
        </p>
      </div>
    </div>
  );
}
