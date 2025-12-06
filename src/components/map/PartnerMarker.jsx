import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { FaMapMarkerAlt } from "react-icons/fa";
import ReactDOMServer from "react-dom/server";

const goldIcon = L.divIcon({
  html: ReactDOMServer.renderToString(
    <FaMapMarkerAlt
      style={{
        color: "#D4AF37", // warna emas
        fontSize: "30px",
        filter: "drop-shadow(0 0 6px rgba(212, 175, 55, 0.3))",
      }}
    />
  ),
  className: "custom-gold-marker", // boleh kosong agar tidak ada default blue marker
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -35],
});

export default function PartnerMarker({ position, name, type }) {
  return (
    <Marker position={position} icon={goldIcon}>
      <Popup>
        <div className="font-primary text-gold text-lg">{name}</div>
        <div className="text-sm text-[--text-soft]">{type}</div>
      </Popup>
    </Marker>
  );
}
