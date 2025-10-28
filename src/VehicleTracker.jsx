import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useState, useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const vehicleIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/744/744465.png',
  iconSize: [40, 40],
});

export default function VehicleTracker() {
  const route = [
    [13.0827, 80.2707], // Chennai
    [12.9716, 77.5946], // Bengaluru
    [11.0168, 76.9558], // Coimbatore
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % route.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>Hello Vehicle Tracker 🚗</h1>
      <MapContainer
        center={route[index]}
        zoom={6}
        style={{ height: '90vh', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={route[index]} icon={vehicleIcon}>
          <Popup>Vehicle is here 🚙</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
