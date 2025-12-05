import SectionTitle from "../components/ui/SectionTitle";
import CustomMap from "../components/map/MapContainer";
import PartnerMarker from "../components/map/PartnerMarker";

export default function Partners() {
  return (
    <div className="pt-20">
      <SectionTitle
        title="Our Partners"
        subtitle="Trusted partners across Indonesia"
      />

      <div className="max-w-5xl mx-auto px-6">
        <CustomMap>
          <PartnerMarker position={[-6.2, 106.8]} name="Jakarta Partner" />
          <PartnerMarker position={[-7.8, 110.3]} name="Jogja Partner" />
        </CustomMap>
      </div>
    </div>
  );
}
