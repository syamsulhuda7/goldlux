import { Marker, Popup } from "react-leaflet";

export default function PartnerMarker({ position, name }) {
  return (
    <Marker position={position}>
      <Popup>{name}</Popup>
    </Marker>
  );
}
