import { motion } from "framer-motion";
import CustomMap from "../components/map/MapContainer";
import { Building2, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import PartnerMarker from "../components/map/PartnerMarker";

export default function Partners() {
  const { t } = useTranslation();

  const PARTNERS = [
    {
      name: "Jakarta Partner",
      city: "Jakarta",
      type: "Distributor Resmi",
      coords: [-6.2, 106.8],
    },
    {
      name: "Bandung Partner",
      city: "Bandung",
      type: "Retail & Display",
      coords: [-6.9, 107.6],
    },
    {
      name: "Surabaya Partner",
      city: "Surabaya",
      type: "Premium Retail",
      coords: [-7.25, 112.75],
    },
    {
      name: "Yogyakarta Partner",
      city: "Yogyakarta",
      type: "Showroom & Edukasi",
      coords: [-7.8, 110.3],
    },
    {
      name: "Medan Partner",
      city: "Medan",
      type: "Regional Distributor",
      coords: [3.59, 98.67],
    },
  ];

  return (
    <div className="pt-24 pb-32 bg-[--bg-main] min-h-screen">
      {/* HERO SECTION */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/about-bg.jpg')] bg-cover bg-center opacity-20"></div>

        <div className="relative max-w-6xl mx-auto px-6 py-28 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-primary text-gold drop-shadow-lg"
          >
            {t("partners.title")}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 text-lg max-w-3xl mx-auto text-soft/80 font-secondary"
          >
            {t("partners.subtitle")}
          </motion.p>
        </div>
      </div>
      {/* TITLE */}
      {/* <SectionTitle
        title={t("partners.title")}
        subtitle={t("partners.subtitle")}
      /> */}

      {/* GOLD DIVIDER */}
      <div className="w-32 h-1 mx-auto mt-4 mb-12 bg-gradient-to-r from-[--accent-gold-light] via-[--accent-gold] to-[--accent-gold-dark] rounded-full shadow-gold" />

      {/* MAP BLOCK */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <CustomMap>
          {PARTNERS.map((p, i) => (
            <PartnerMarker
              key={i}
              position={p.coords}
              name={p.name}
              type={p.type}
            />
          ))}
        </CustomMap>

        <p className="mt-6 text-center text-[--text-soft] text-lg">
          {t("partners.mapDescription")}
        </p>
      </div>

      {/* PARTNER LIST */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PARTNERS.map((p, i) => (
          <div
            key={i}
            className="
              bg-[--bg-secondary] 
              border border-[--accent-gold-dark] 
              rounded-2xl p-6 
              shadow-soft 
              hover:shadow-gold 
              transition-all duration-500 
              animate-fadeIn
            "
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-[--accent-gold]/20 border border-[--accent-gold]">
                <Building2 className="text-[--accent-gold] w-6 h-6" />
              </div>
              <h3 className="text-xl font-primary text-gold">{p.name}</h3>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-[--accent-gold]" />
              <span className="text-[--text-main] font-medium">{p.city}</span>
            </div>

            <p className="text-[--text-soft]">{p.type}</p>
          </div>
        ))}
      </div>

      {/* WHY PARTNER SECTION */}
      <div className="max-w-6xl mx-auto px-6 mt-24">
        <h2 className="text-3xl font-primary text-gold text-center mb-8">
          {t("partners.whyTitle")}
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {["quality", "support", "coverage"].map((key, i) => (
            <div
              key={i}
              className="
                bg-[--bg-secondary] border border-[--accent-gold-dark] 
                rounded-2xl p-8 text-center 
                shadow-soft hover:shadow-gold 
                transition-all duration-500 animate-fadeIn
              "
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <h3 className="text-xl font-primary text-gold mb-3">
                {t(`partners.why.${key}.title`)}
              </h3>
              <p className="text-[--text-soft] leading-relaxed">
                {t(`partners.why.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* COVERAGE MAP TITLE */}
      <div className="max-w-6xl mx-auto px-6 mt-24 text-center">
        <h2 className="text-3xl font-primary text-gold mb-4">
          {t("partners.coverageTitle")}
        </h2>
        <p className="text-[--text-soft] max-w-3xl mx-auto">
          {t("partners.coverageDesc")}
        </p>
      </div>
    </div>
  );
}
