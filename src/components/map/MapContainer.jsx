import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function CustomMap({ children }) {
  return (
    <div className="relative z-0 mt-20">
      <MapContainer
        center={[-2.5, 118]}
        zoom={5}
        scrollWheelZoom={false}
        className="w-full h-[400px] rounded-xl shadow relative z-0"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {children}
      </MapContainer>
    </div>
  );
}
